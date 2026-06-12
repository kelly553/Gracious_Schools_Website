import { Head, Link, useForm } from '@inertiajs/react';
import { useState } from 'react';
import AdminLayout from '@/Layouts/AdminLayout';
import SectionEditor from '@/Components/Admin/SectionEditor';

type AdminPage = {
    id: number;
    slug: string;
    title: string;
    meta_description: string | null;
    is_published: boolean;
    public_path: string;
};

type SectionPayload = {
    id: number;
    section_key: string;
    sort_order: number;
    data: Record<string, unknown>;
};

function humanizeKey(key: string): string {
    return key
        .split('_')
        .map((s) => s.charAt(0).toUpperCase() + s.slice(1))
        .join(' ');
}

export default function Edit({ page, sections }: { page: AdminPage; sections: SectionPayload[] }) {
    const [openSection, setOpenSection] = useState<string | null>(sections[0]?.section_key ?? null);

    const form = useForm({
        title: page.title,
        meta_description: page.meta_description ?? '',
        is_published: page.is_published,
        // Section data is dynamic JSON; Inertia serializes it through axios.
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        sections: sections.map((s) => ({ section_key: s.section_key, data: s.data })) as any,
    });

    function updateSection(sectionKey: string, nextData: Record<string, unknown>) {
        form.setData(
            'sections',
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            (form.data.sections as any[]).map((s) =>
                s.section_key === sectionKey ? { ...s, data: nextData } : s,
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            ) as any,
        );
    }

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        form.patch(`/admin/pages/${page.slug}`, {
            preserveScroll: true,
        });
    }

    return (
        <AdminLayout
            title={`Edit: ${page.title}`}
            header={
                <span>
                    Public URL:{' '}
                    <Link href={page.public_path} className="font-semibold text-brand-sky hover:text-brand-sky-bright">
                        {page.public_path}
                    </Link>
                </span>
            }
        >
            <Head title={`Edit ${page.title}`} />

            <form onSubmit={handleSubmit} className="space-y-6">
                {/* Page metadata */}
                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                    <h2 className="text-lg font-bold text-navy">Page settings</h2>
                    <div className="mt-4 grid gap-4 sm:grid-cols-2">
                        <div>
                            <label className="block text-sm font-semibold text-navy">Page title</label>
                            <input
                                type="text"
                                value={form.data.title}
                                onChange={(e) => form.setData('title', e.target.value)}
                                className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-brand-sky focus:ring-2 focus:ring-brand-sky/30"
                            />
                            {form.errors.title ? (
                                <p className="mt-1 text-xs text-red-600">{form.errors.title}</p>
                            ) : null}
                        </div>
                        <div className="flex items-end">
                            <label className="flex items-center gap-2 text-sm font-semibold text-navy">
                                <input
                                    type="checkbox"
                                    checked={form.data.is_published}
                                    onChange={(e) => form.setData('is_published', e.target.checked)}
                                    className="h-4 w-4 rounded border-slate-300 text-brand-sky focus:ring-brand-sky"
                                />
                                Published (visible on public site)
                            </label>
                        </div>
                        <div className="sm:col-span-2">
                            <label className="block text-sm font-semibold text-navy">Meta description</label>
                            <textarea
                                rows={2}
                                value={form.data.meta_description}
                                onChange={(e) => form.setData('meta_description', e.target.value)}
                                className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-brand-sky focus:ring-2 focus:ring-brand-sky/30"
                            />
                            {form.errors.meta_description ? (
                                <p className="mt-1 text-xs text-red-600">{form.errors.meta_description}</p>
                            ) : null}
                        </div>
                    </div>
                </div>

                {/* Sections */}
                <div className="space-y-3">
                    {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                    {(form.data.sections as any[]).map((section: { section_key: string; data: Record<string, unknown> }) => {
                        const isOpen = openSection === section.section_key;
                        return (
                            <div
                                key={section.section_key}
                                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
                            >
                                <button
                                    type="button"
                                    onClick={() =>
                                        setOpenSection(isOpen ? null : section.section_key)
                                    }
                                    className="flex w-full items-center justify-between gap-3 px-6 py-4 text-left transition hover:bg-slate-50"
                                >
                                    <div className="min-w-0">
                                        <p className="text-base font-bold text-navy">
                                            {humanizeKey(section.section_key)}
                                        </p>
                                        <p className="mt-0.5 text-xs text-slate-500">
                                            {Object.keys(section.data).filter((k) => !k.endsWith('_resolved_url')).length}{' '}
                                            fields
                                        </p>
                                    </div>
                                    <span className="text-slate-400">{isOpen ? '▾' : '▸'}</span>
                                </button>
                                {isOpen ? (
                                    <div className="border-t border-slate-100 px-6 py-5">
                                        <SectionEditor
                                            data={section.data}
                                            onChange={(next) => updateSection(section.section_key, next)}
                                        />
                                    </div>
                                ) : null}
                            </div>
                        );
                    })}
                </div>

                {/* Save bar */}
                <div className="sticky bottom-0 -mx-6 mt-6 border-t border-slate-200 bg-white/95 px-6 py-4 backdrop-blur">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                        <Link
                            href="/admin/pages"
                            className="text-sm font-semibold text-slate-500 hover:text-slate-800"
                        >
                            ← Back to pages
                        </Link>
                        <div className="flex gap-3">
                            <Link
                                href={page.public_path}
                                className="rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-navy hover:bg-slate-50"
                            >
                                Preview page
                            </Link>
                            <button
                                type="submit"
                                disabled={form.processing}
                                className="rounded-full bg-brand-sky px-6 py-2.5 text-sm font-bold text-white shadow hover:bg-brand-sky-bright disabled:opacity-60"
                            >
                                {form.processing ? 'Saving…' : 'Save changes'}
                            </button>
                        </div>
                    </div>
                </div>
            </form>
        </AdminLayout>
    );
}
