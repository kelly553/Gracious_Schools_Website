import { Head, Link } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';

type AdminPage = {
    id: number;
    slug: string;
    title: string;
    is_published: boolean;
    updated_at: string | null;
    public_path: string;
};

export default function Index({ pages }: { pages: AdminPage[] }) {
    return (
        <AdminLayout title="Pages" header="Edit website content, lists and images">
            <Head title="Admin · Pages" />
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <table className="min-w-full divide-y divide-slate-200 text-sm">
                    <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
                        <tr>
                            <th className="px-6 py-3 text-left font-semibold">Page</th>
                            <th className="px-6 py-3 text-left font-semibold">Slug</th>
                            <th className="px-6 py-3 text-left font-semibold">Status</th>
                            <th className="px-6 py-3 text-left font-semibold">Updated</th>
                            <th className="px-6 py-3 text-right font-semibold">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {pages.map((p) => (
                            <tr key={p.id} className="hover:bg-slate-50/50">
                                <td className="px-6 py-4 font-semibold text-navy">{p.title}</td>
                                <td className="px-6 py-4 text-slate-500">
                                    <code className="rounded bg-slate-100 px-2 py-1 text-xs text-slate-700">
                                        {p.public_path}
                                    </code>
                                </td>
                                <td className="px-6 py-4">
                                    {p.is_published ? (
                                        <span className="inline-flex items-center rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                                            Published
                                        </span>
                                    ) : (
                                        <span className="inline-flex items-center rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">
                                            Draft
                                        </span>
                                    )}
                                </td>
                                <td className="px-6 py-4 text-slate-500">{p.updated_at}</td>
                                <td className="px-6 py-4 text-right">
                                    <Link
                                        href={`/admin/pages/${p.slug}/edit`}
                                        className="inline-flex rounded-full bg-brand-sky px-4 py-1.5 text-xs font-semibold text-white shadow hover:bg-brand-sky-bright"
                                    >
                                        Edit
                                    </Link>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </AdminLayout>
    );
}
