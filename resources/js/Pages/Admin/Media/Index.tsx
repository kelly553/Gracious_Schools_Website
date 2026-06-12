import { Head, router } from '@inertiajs/react';
import axios from 'axios';
import { useRef, useState } from 'react';
import AdminLayout from '@/Layouts/AdminLayout';

type MediaItem = {
    id: number;
    path: string;
    url: string;
    original_name: string;
    mime: string;
    size: number;
    alt_text: string | null;
    created_at: string;
};

function formatBytes(n: number): string {
    if (n < 1024) return `${n} B`;
    if (n < 1024 * 1024) return `${(n / 1024).toFixed(0)} KB`;
    return `${(n / (1024 * 1024)).toFixed(1)} MB`;
}

export default function Index({ media }: { media: MediaItem[] }) {
    const fileInput = useRef<HTMLInputElement | null>(null);
    const [uploading, setUploading] = useState(false);

    async function upload(file: File) {
        setUploading(true);
        try {
            const form = new FormData();
            form.append('file', file);
            await axios.post('/admin/media', form);
            router.reload({ only: ['media'] });
        } finally {
            setUploading(false);
            if (fileInput.current) fileInput.current.value = '';
        }
    }

    function remove(id: number) {
        if (!confirm('Delete this image? It will disappear from any pages that use it.')) return;
        router.delete(`/admin/media/${id}`, { preserveScroll: true });
    }

    return (
        <AdminLayout title="Media library" header="Images used across the website">
            <Head title="Admin · Media" />

            <div className="mb-6 flex flex-wrap items-center gap-3">
                <input
                    ref={fileInput}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (f) upload(f);
                    }}
                />
                <button
                    type="button"
                    onClick={() => fileInput.current?.click()}
                    disabled={uploading}
                    className="rounded-full bg-brand-sky px-5 py-2.5 text-sm font-bold text-white shadow hover:bg-brand-sky-bright disabled:opacity-60"
                >
                    {uploading ? 'Uploading…' : 'Upload image'}
                </button>
                <p className="text-xs text-slate-500">PNG / JPG / WEBP, up to 8 MB</p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {media.map((m) => (
                    <div
                        key={m.id}
                        className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
                    >
                        <div className="aspect-[4/3] bg-slate-50">
                            <img src={m.url} alt={m.alt_text ?? ''} className="h-full w-full object-cover" />
                        </div>
                        <div className="p-3">
                            <p className="truncate text-sm font-semibold text-navy" title={m.original_name}>
                                {m.original_name}
                            </p>
                            <p className="mt-0.5 text-xs text-slate-500">
                                {formatBytes(m.size)} · {m.created_at}
                            </p>
                            <p className="mt-1 break-all font-mono text-[10px] text-slate-400">{m.path}</p>
                            <div className="mt-2 flex justify-end">
                                <button
                                    type="button"
                                    onClick={() => remove(m.id)}
                                    className="rounded-full border border-red-200 px-3 py-1 text-xs font-semibold text-red-600 hover:bg-red-50"
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </AdminLayout>
    );
}
