import { Head, Link, router } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';

type Message = {
    id: number;
    name: string;
    email: string;
    subject: string;
    message: string;
    is_read: boolean;
    created_at: string;
};

type Paginated<T> = {
    data: T[];
    links: { url: string | null; label: string; active: boolean }[];
};

export default function Index({ messages }: { messages: Paginated<Message> }) {
    function markRead(id: number) {
        router.patch(`/admin/messages/${id}/read`, {}, { preserveScroll: true });
    }
    function remove(id: number) {
        if (!confirm('Delete this message?')) return;
        router.delete(`/admin/messages/${id}`, { preserveScroll: true });
    }

    return (
        <AdminLayout title="Messages" header="Contact form submissions">
            <Head title="Admin · Messages" />

            {messages.data.length === 0 ? (
                <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
                    <p className="text-sm text-slate-500">No contact messages yet.</p>
                </div>
            ) : (
                <div className="space-y-3">
                    {messages.data.map((m) => (
                        <article
                            key={m.id}
                            className={`rounded-2xl border bg-white p-5 shadow-sm ${
                                m.is_read ? 'border-slate-200' : 'border-brand-sky/40 bg-brand-sky/5'
                            }`}
                        >
                            <div className="flex flex-wrap items-start justify-between gap-3">
                                <div className="min-w-0">
                                    <p className="text-sm font-bold text-navy">
                                        {m.subject}
                                        {m.is_read ? null : (
                                            <span className="ml-2 inline-block rounded-full bg-brand-sky px-2 py-0.5 text-xs font-medium text-white">
                                                NEW
                                            </span>
                                        )}
                                    </p>
                                    <p className="mt-0.5 text-xs text-slate-500">
                                        {m.name} ·{' '}
                                        <a href={`mailto:${m.email}`} className="hover:text-brand-sky">
                                            {m.email}
                                        </a>{' '}
                                        · {m.created_at}
                                    </p>
                                </div>
                                <div className="flex gap-2">
                                    {m.is_read ? null : (
                                        <button
                                            type="button"
                                            onClick={() => markRead(m.id)}
                                            className="rounded-full border border-slate-200 px-3 py-1 text-xs font-semibold text-navy hover:bg-slate-50"
                                        >
                                            Mark read
                                        </button>
                                    )}
                                    <button
                                        type="button"
                                        onClick={() => remove(m.id)}
                                        className="rounded-full border border-red-200 px-3 py-1 text-xs font-semibold text-red-600 hover:bg-red-50"
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>
                            <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-slate-700">{m.message}</p>
                        </article>
                    ))}
                </div>
            )}

            {messages.links.length > 3 ? (
                <nav className="mt-6 flex flex-wrap gap-1 text-sm">
                    {messages.links.map((l, i) =>
                        l.url ? (
                            <Link
                                key={i}
                                href={l.url}
                                className={`rounded-lg px-3 py-1.5 ${
                                    l.active
                                        ? 'bg-navy text-white'
                                        : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                                }`}
                                dangerouslySetInnerHTML={{ __html: l.label }}
                            />
                        ) : (
                            <span
                                key={i}
                                className="rounded-lg px-3 py-1.5 text-slate-400"
                                dangerouslySetInnerHTML={{ __html: l.label }}
                            />
                        ),
                    )}
                </nav>
            ) : null}
        </AdminLayout>
    );
}
