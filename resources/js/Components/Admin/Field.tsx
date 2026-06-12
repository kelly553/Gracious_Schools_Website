import type { ReactNode } from 'react';

export function FieldLabel({ label, hint }: { label: string; hint?: string }) {
    return (
        <div className="mb-1.5">
            <span className="text-sm font-semibold text-navy">{label}</span>
            {hint ? <span className="ml-2 text-xs text-slate-400">{hint}</span> : null}
        </div>
    );
}

export function FieldWrap({ children }: { children: ReactNode }) {
    return <div className="mb-4">{children}</div>;
}

export function TextField({
    label,
    value,
    onChange,
    hint,
    error,
    placeholder,
}: {
    label: string;
    value: string;
    onChange: (v: string) => void;
    hint?: string;
    error?: string;
    placeholder?: string;
}) {
    return (
        <FieldWrap>
            <FieldLabel label={label} hint={hint} />
            <input
                type="text"
                value={value ?? ''}
                onChange={(e) => onChange(e.target.value)}
                placeholder={placeholder}
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 outline-none ring-brand-sky/30 transition placeholder:text-slate-400 focus:border-brand-sky focus:ring-2"
            />
            {error ? <p className="mt-1 text-xs text-red-600">{error}</p> : null}
        </FieldWrap>
    );
}

export function TextareaField({
    label,
    value,
    onChange,
    hint,
    error,
    placeholder,
    rows = 3,
}: {
    label: string;
    value: string;
    onChange: (v: string) => void;
    hint?: string;
    error?: string;
    placeholder?: string;
    rows?: number;
}) {
    return (
        <FieldWrap>
            <FieldLabel label={label} hint={hint} />
            <textarea
                rows={rows}
                value={value ?? ''}
                onChange={(e) => onChange(e.target.value)}
                placeholder={placeholder}
                className="w-full resize-y rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 outline-none ring-brand-sky/30 transition placeholder:text-slate-400 focus:border-brand-sky focus:ring-2"
            />
            {error ? <p className="mt-1 text-xs text-red-600">{error}</p> : null}
        </FieldWrap>
    );
}
