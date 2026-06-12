import axios from 'axios';
import { useRef, useState } from 'react';
import { FieldLabel, FieldWrap } from './Field';

type UploadResponse = {
    id: number;
    path: string;
    url: string;
};

export default function ImageField({
    label,
    value,
    resolvedUrl,
    onChange,
    hint,
}: {
    label: string;
    /** Storage path (e.g. "seed/students.png") OR a full http(s) URL OR a `/storage/...` path. */
    value: string | null;
    /** Pre-resolved URL from the server (for paths we couldn't resolve client-side). */
    resolvedUrl?: string | null;
    onChange: (value: string | null, resolvedUrl: string | null) => void;
    hint?: string;
}) {
    const inputRef = useRef<HTMLInputElement | null>(null);
    const [uploading, setUploading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const preview = displayUrl(value, resolvedUrl);

    async function handleFile(file: File) {
        setError(null);
        setUploading(true);
        try {
            const form = new FormData();
            form.append('file', file);
            const { data } = await axios.post<UploadResponse>('/admin/media', form);
            onChange(data.path, data.url);
        } catch (e: unknown) {
            const msg =
                axios.isAxiosError(e) && e.response?.data?.message
                    ? e.response.data.message
                    : 'Upload failed. Make sure the file is an image under 8 MB.';
            setError(msg);
        } finally {
            setUploading(false);
            if (inputRef.current) inputRef.current.value = '';
        }
    }

    return (
        <FieldWrap>
            <FieldLabel label={label} hint={hint ?? 'PNG / JPG, up to 8 MB'} />
            <div className="flex items-start gap-4">
                <div className="h-24 w-32 shrink-0 overflow-hidden rounded-lg border border-slate-200 bg-slate-50">
                    {preview ? (
                        <img src={preview} alt="" className="h-full w-full object-cover" />
                    ) : (
                        <div className="flex h-full w-full items-center justify-center text-xs text-slate-400">
                            No image
                        </div>
                    )}
                </div>
                <div className="min-w-0 flex-1">
                    <input
                        ref={inputRef}
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                            const f = e.target.files?.[0];
                            if (f) handleFile(f);
                        }}
                    />
                    <div className="flex flex-wrap gap-2">
                        <button
                            type="button"
                            onClick={() => inputRef.current?.click()}
                            disabled={uploading}
                            className="inline-flex items-center rounded-full bg-navy px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-navy-muted disabled:opacity-60"
                        >
                            {uploading ? 'Uploading…' : preview ? 'Replace image' : 'Upload image'}
                        </button>
                        {preview ? (
                            <button
                                type="button"
                                onClick={() => onChange(null, null)}
                                className="inline-flex items-center rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                            >
                                Remove
                            </button>
                        ) : null}
                    </div>
                    {value ? (
                        <p className="mt-2 break-all text-xs text-slate-500">{value}</p>
                    ) : null}
                    {error ? <p className="mt-2 text-xs text-red-600">{error}</p> : null}
                </div>
            </div>
        </FieldWrap>
    );
}

function displayUrl(value: string | null, resolvedUrl?: string | null): string | null {
    if (resolvedUrl) return resolvedUrl;
    if (!value) return null;
    if (value.startsWith('http://') || value.startsWith('https://') || value.startsWith('/')) {
        return value;
    }
    return '/storage/' + value;
}
