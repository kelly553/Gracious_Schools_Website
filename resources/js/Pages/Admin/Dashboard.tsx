import { Head, Link } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';

type Stats = {
    pages: number;
    sections: number;
    media: number;
    unread_messages: number;
    total_messages: number;
};

type RecentMessage = {
    id: number;
    name: string;
    subject: string;
    email: string;
    created_at: string | null;
    is_read: boolean;
};

export default function Dashboard({
    stats,
    recent_messages,
}: {
    stats: Stats;
    recent_messages: RecentMessage[];
}) {
    const cards = [
        { label: 'Pages', value: stats.pages, link: '/admin/pages' },
        { label: 'Sections', value: stats.sections, link: '/admin/pages' },
        { label: 'Media files', value: stats.media, link: '/admin/media' },
        {
            label: 'Unread messages',
            value: stats.unread_messages,
            total: stats.total_messages,
            link: '/admin/messages',
        },
    ];

    return (
        <AdminLayout title="Dashboard" header="Manage your school website">
            <Head title="Admin Dashboard" />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {cards.map((c) => (
                    <Link
                        key={c.label}
                        href={c.link}
                        className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-brand-sky/40 hover:shadow"
                    >
                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">{c.label}</p>
                        <p className="mt-2 text-3xl font-bold text-navy">
                            {c.value}
                            {typeof c.total === 'number' ? (
                                <span className="ml-1 text-sm font-medium text-slate-400">/ {c.total}</span>
                            ) : null}
                        </p>
                    </Link>
                ))}
            </div>

            <section className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex items-center justify-between">
                    <h2 className="text-lg font-bold text-navy">Recent messages</h2>
                    <Link
                        href="/admin/messages"
                        className="text-sm font-semibold text-brand-sky hover:text-brand-sky-bright"
                    >
                        View all →
                    </Link>
                </div>
                {recent_messages.length === 0 ? (
                    <p className="mt-4 text-sm text-slate-500">No messages yet.</p>
                ) : (
                    <ul className="mt-4 divide-y divide-slate-100">
                        {recent_messages.map((m) => (
                            <li key={m.id} className="flex items-center justify-between gap-3 py-3">
                                <div className="min-w-0">
                                    <p className="truncate text-sm font-semibold text-navy">
                                        {m.subject}
                                        {m.is_read ? null : (
                                            <span className="ml-2 inline-block rounded-full bg-brand-sky/15 px-2 py-0.5 text-xs font-medium text-brand-sky">
                                                NEW
                                            </span>
                                        )}
                                    </p>
                                    <p className="truncate text-xs text-slate-500">
                                        {m.name} · {m.email}
                                    </p>
                                </div>
                                <p className="shrink-0 text-xs text-slate-400">{m.created_at}</p>
                            </li>
                        ))}
                    </ul>
                )}
            </section>

            <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="text-lg font-bold text-navy">Manage pages</h2>
                <p className="mt-2 text-sm text-slate-600">
                    Edit any page on the website — text, lists, cards and images can all be updated.
                </p>
                <Link
                    href="/admin/pages"
                    className="mt-4 inline-flex rounded-full bg-brand-sky px-5 py-2.5 text-sm font-semibold text-white shadow hover:bg-brand-sky-bright"
                >
                    Open pages →
                </Link>
            </section>
        </AdminLayout>
    );
}
