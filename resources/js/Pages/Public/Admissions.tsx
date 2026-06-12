import { Head } from '@inertiajs/react';
import { SiteFooter } from '@/Components/SiteFooter';
import { SiteHeader } from '@/Components/SiteHeader';
import {
    IconBanknote,
    IconCalendar,
    IconCheckSmall,
    IconDownload,
    IconGradCap,
    IconInfo,
} from '@/Components/SchoolIcons';
import type { AdmissionsContent } from '@/types/siteContent';

export default function Admissions({ content }: { content: AdmissionsContent }) {
    const { hero, new_places, school_fees, cta_box, sidebar } = content;

    return (
        <div className="min-h-screen bg-cream font-display text-slate-800">
            <Head title="Admissions" />
            <SiteHeader />

            <section className="relative isolate overflow-hidden bg-navy text-white">
                {hero.background_image ? (
                    <img
                        src={hero.background_image}
                        alt=""
                        aria-hidden
                        className="absolute inset-0 h-full w-full object-cover opacity-35"
                        width={1800}
                        height={1000}
                    />
                ) : null}
                <div className="absolute inset-0 bg-gradient-to-r from-navy/95 via-navy/85 to-navy/70" />
                <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 md:py-24 lg:px-8">
                    <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">{hero.title}</h1>
                    <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/90 md:text-xl">
                        {hero.subtitle}
                    </p>
                </div>
            </section>

            <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
                <div className="grid min-w-0 gap-8 lg:grid-cols-[1fr_minmax(280px,340px)] lg:items-start lg:gap-10">
                    <div className="min-w-0 space-y-8">
                        <article className="overflow-hidden rounded-[1.75rem] border border-slate-200/90 bg-white p-6 shadow-card sm:p-8">
                            <div className="flex items-start gap-3">
                                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-sky/15 text-brand-sky">
                                    <IconGradCap className="h-6 w-6" />
                                </span>
                                <div className="min-w-0">
                                    <h2 className="text-xl font-bold text-navy sm:text-2xl">{new_places.title}</h2>
                                    <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
                                        {new_places.body}
                                    </p>
                                </div>
                            </div>
                            <div className="mt-6 grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2">
                                {new_places.open_grades.map((g) => (
                                    <div
                                        key={g}
                                        className="flex min-w-0 items-center gap-2 rounded-xl border border-slate-200 bg-cream/60 px-3 py-3 sm:px-4"
                                    >
                                        <IconCheckSmall />
                                        <span className="min-w-0 break-words text-sm font-semibold text-navy sm:text-base">
                                            {g}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </article>

                        <article className="overflow-hidden rounded-[1.75rem] border border-slate-200/90 bg-white p-6 shadow-card sm:p-8">
                            <div className="flex items-start gap-3">
                                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-sky/15 text-brand-sky">
                                    <IconBanknote className="h-6 w-6" />
                                </span>
                                <div className="min-w-0">
                                    <h2 className="text-xl font-bold text-navy sm:text-2xl">{school_fees.title}</h2>
                                    <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
                                        {school_fees.body}
                                    </p>
                                </div>
                            </div>
                            <div className="mt-6 flex gap-3 rounded-2xl border border-slate-200 bg-cream/50 p-4">
                                <IconInfo className="mt-0.5 h-5 w-5 shrink-0 text-slate-500" />
                                <p className="text-sm leading-relaxed text-slate-600">{school_fees.info_box}</p>
                            </div>
                        </article>

                        <div className="rounded-[1.75rem] bg-brand-sky px-6 py-10 text-center shadow-lg shadow-brand-sky/25 sm:px-10 sm:py-12">
                            <h2 className="text-2xl font-bold text-navy sm:text-3xl">{cta_box.title}</h2>
                            <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-navy/90 sm:text-base">
                                {cta_box.body}
                            </p>
                            <a
                                href={cta_box.application_form_url}
                                download={cta_box.application_form_filename}
                                className="mx-auto mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-3.5 text-sm font-bold text-navy shadow-md transition hover:bg-cream"
                            >
                                <IconDownload className="h-5 w-5" />
                                {cta_box.button_label}
                            </a>
                        </div>
                    </div>

                    <aside className="min-w-0 space-y-6">
                        <div className="overflow-hidden rounded-[1.75rem] bg-navy p-6 text-white shadow-card sm:p-7">
                            <div className="flex items-center gap-2 text-white">
                                <IconCalendar className="h-6 w-6 text-brand-sky-bright" />
                                <h2 className="text-lg font-bold">Important dates</h2>
                            </div>

                            <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-4">
                                <p className="text-xs font-semibold uppercase tracking-wider text-brand-sky-bright">
                                    {sidebar.reg_hours_label}
                                </p>
                                <p className="mt-1 text-sm text-white/80">{sidebar.reg_hours_days}</p>
                                <p className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
                                    {sidebar.reg_hours_time}
                                </p>
                            </div>

                            <div className="mt-8">
                                <p className="text-xs font-semibold uppercase tracking-wider text-brand-sky-bright">
                                    {sidebar.events_label}
                                </p>
                                <ul className="mt-4 space-y-4">
                                    {sidebar.events.map((ev) => (
                                        <li key={ev.title} className="flex gap-3">
                                            <div className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-lg bg-brand-sky text-center leading-none text-navy">
                                                <span className="text-[10px] font-bold uppercase">{ev.month}</span>
                                                <span className="text-lg font-bold">{ev.day}</span>
                                            </div>
                                            <div className="min-w-0">
                                                <p className="font-semibold text-white">{ev.title}</p>
                                                <p className="mt-1 text-sm leading-relaxed text-white/75">{ev.desc}</p>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <blockquote className="mt-8 border-t border-white/10 pt-6 text-sm italic leading-relaxed text-white/80">
                                “{sidebar.quote_text}”
                                <footer className="mt-2 not-italic text-xs font-semibold text-brand-sky-bright">
                                    {sidebar.quote_author}
                                </footer>
                            </blockquote>
                        </div>
                    </aside>
                </div>
            </main>

            <SiteFooter />
        </div>
    );
}
