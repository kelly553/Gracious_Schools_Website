import { Link, usePage, router } from '@inertiajs/react';
import { useEffect, useState, type PropsWithChildren, type ReactNode } from 'react';
import type { PageProps } from '@/types';
import { LogoMark } from '@/Components/SchoolIcons';

const sidebarLinks = [
    { label: 'Dashboard', href: '/admin', match: (u: string) => u === '/admin' },
    { label: 'Pages', href: '/admin/pages', match: (u: string) => u.startsWith('/admin/pages') },
    { label: 'Media', href: '/admin/media', match: (u: string) => u.startsWith('/admin/media') },
    { label: 'Messages', href: '/admin/messages', match: (u: string) => u.startsWith('/admin/messages') },
];

export default function AdminLayout({
    title,
    header,
    children,
}: PropsWithChildren<{ title: string; header?: ReactNode }>) {
    const { props, url } = usePage<PageProps>();
    const user = props.auth.user;
    const flashSuccess = props.flash?.success;
    const flashError = props.flash?.error;
    const [flashOpen, setFlashOpen] = useState(false);

    useEffect(() => {
        if (flashSuccess || flashError) {
            setFlashOpen(true);
            const t = window.setTimeout(() => setFlashOpen(false), 4000);
            return () => window.clearTimeout(t);
        }
    }, [flashSuccess, flashError]);

    return (
        <div className="min-h-screen bg-slate-100 text-slate-800">
            <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col bg-navy text-white lg:flex">
                <div className="flex items-center gap-3 px-6 py-6">
                    <LogoMark className="h-10 w-10" src={props.site.logoUrl} />
                    <div className="leading-tight">
                        <p className="text-sm font-bold">{props.site.brand}</p>
                        <p className="text-xs text-white/60">Admin dashboard</p>
                    </div>
                </div>
                <nav className="flex-1 space-y-1 px-3">
                    {sidebarLinks.map((l) => {
                        const active = l.match(url || '');
                        return (
                            <Link
                                key={l.href}
                                href={l.href}
                                className={`block rounded-lg px-4 py-2.5 text-sm font-medium transition ${
                                    active
                                        ? 'bg-white/10 text-white'
                                        : 'text-white/75 hover:bg-white/5 hover:text-white'
                                }`}
                            >
                                {l.label}
                            </Link>
                        );
                    })}
                </nav>
                <div className="px-3 pb-6">
                    <div className="rounded-lg bg-white/5 px-4 py-3 text-xs">
                        <p className="font-semibold text-white">{user?.name}</p>
                        <p className="mt-0.5 text-white/60">{user?.email}</p>
                    </div>
                    <Link
                        href="/"
                        className="mt-3 block rounded-lg px-4 py-2 text-center text-xs font-semibold text-white/80 hover:text-white"
                    >
                        ← View public site
                    </Link>
                    <button
                        type="button"
                        onClick={() => router.post('/logout')}
                        className="mt-1 w-full rounded-lg px-4 py-2 text-center text-xs font-semibold text-white/80 hover:bg-white/5 hover:text-white"
                    >
                        Log out
                    </button>
                </div>
            </aside>

            <div className="lg:pl-64">
                <header className="border-b border-slate-200 bg-white">
                    <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-5">
                        <div className="min-w-0">
                            <h1 className="truncate text-xl font-bold text-navy sm:text-2xl">{title}</h1>
                            {header ? <div className="mt-1 text-sm text-slate-500">{header}</div> : null}
                        </div>
                    </div>
                </header>
                <main className="mx-auto max-w-7xl px-6 py-8">
                    {flashOpen && flashSuccess ? (
                        <div className="mb-6 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
                            {flashSuccess}
                        </div>
                    ) : null}
                    {flashOpen && flashError ? (
                        <div className="mb-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
                            {flashError}
                        </div>
                    ) : null}
                    {children}
                </main>
            </div>
        </div>
    );
}
