import { Head, Link, usePage } from '@inertiajs/react';
import { useEffect } from 'react';
import { SiteFooter } from '@/Components/SiteFooter';
import { SiteHeader } from '@/Components/SiteHeader';
import {
    IconCheck,
    IconDocument,
    IconGradCap,
    IconMapPin,
} from '@/Components/SchoolIcons';
import type { LandingContent } from '@/types/siteContent';
import type { PageProps } from '@/types';

type LandingPageProps = PageProps<{ content: LandingContent }>;

export default function Landing({ content }: { content: LandingContent }) {
    const { url } = usePage<LandingPageProps>();

    useEffect(() => {
        const hashIdx = (url || '').indexOf('#');
        const hash = hashIdx === -1 ? '' : (url || '').slice(hashIdx);
        if (hash) {
            const id = hash.replace('#', '');
            window.setTimeout(
                () => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }),
                0,
            );
        }
    }, [url]);

    const { hero, about, academics, computer_lab, facilities_preview, admissions_cta } = content;

    return (
        <div id="top" className="min-h-screen bg-cream text-slate-800">
            <Head title="Home" />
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
                <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-2 lg:gap-14 lg:px-8 lg:py-24">
                    <div className="space-y-6">
                        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-sky-bright/90">
                            {hero.eyebrow}
                        </p>
                        <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-[2.75rem] xl:text-5xl">
                            {hero.title}
                        </h1>
                        <p className="max-w-xl text-lg text-white/80">{hero.body}</p>
                        <div className="flex flex-wrap gap-3">
                            <Link
                                href={hero.primary_cta_link}
                                className="inline-flex items-center justify-center rounded-full bg-brand-sky px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-sky/25 transition hover:bg-brand-sky-bright"
                            >
                                {hero.primary_cta_label}
                            </Link>
                            <Link
                                href={hero.secondary_cta_link}
                                className="inline-flex items-center justify-center rounded-full border border-white/70 bg-transparent px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                            >
                                {hero.secondary_cta_label}
                            </Link>
                        </div>
                    </div>
                    {hero.side_image ? (
                        <div className="relative">
                            <div className="overflow-hidden rounded-[2rem] shadow-2xl shadow-black/40 ring-1 ring-white/10 sm:rounded-[2.25rem]">
                                <img
                                    src={hero.side_image}
                                    alt={hero.side_image_alt}
                                    className="aspect-[4/3] w-full object-cover"
                                    width={1100}
                                    height={825}
                                />
                            </div>
                            <div className="absolute bottom-4 left-4 rounded-xl bg-brand-sky px-4 py-2 text-xs font-bold uppercase tracking-wide text-white shadow-lg">
                                {hero.badge_text}
                            </div>
                        </div>
                    ) : null}
                </div>
            </section>

            <section id="about" className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
                <div className="mx-auto max-w-6xl overflow-hidden rounded-[2rem] border border-slate-200/90 bg-white shadow-card sm:rounded-[2.25rem]">
                    <div className="grid lg:grid-cols-2">
                        <div className="space-y-6 p-8 sm:p-10 lg:p-12">
                            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-silver">
                                {about.eyebrow}
                            </p>
                            <h2 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl">
                                {about.title}
                            </h2>
                            <p className="text-slate-600">{about.body}</p>
                            <div className="space-y-4">
                                <div className="flex gap-4 rounded-2xl bg-cream p-4 shadow-inner ring-1 ring-slate-100">
                                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-sky/15 text-brand-sky">
                                        <IconDocument className="h-5 w-5" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-semibold text-navy">{about.reg_label}</p>
                                        <p className="text-sm text-slate-600">{about.reg_value}</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 rounded-2xl bg-cream p-4 shadow-inner ring-1 ring-slate-100">
                                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-sky/15 text-brand-sky">
                                        <IconMapPin className="h-5 w-5" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-semibold text-navy">{about.location_label}</p>
                                        <p className="text-sm text-slate-600">{about.location_value}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="relative min-h-[280px] lg:min-h-full">
                            {about.side_image ? (
                                <img
                                    src={about.side_image}
                                    alt={about.side_image_alt}
                                    className="absolute inset-0 h-full w-full object-cover"
                                    width={1000}
                                    height={750}
                                />
                            ) : null}
                            <div className="absolute inset-0 bg-gradient-to-tr from-navy/85 via-brand-sky/55 to-brand-sky/35" />
                            <div className="relative flex h-full min-h-[280px] flex-col items-center justify-center gap-3 p-10 text-center text-white lg:min-h-full">
                                <IconGradCap className="h-10 w-10 text-white drop-shadow" />
                                <p className="max-w-xs text-lg font-semibold leading-snug">{about.overlay_text}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section
                id="academics"
                className="border-t border-slate-200/60 bg-cream-soft px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
            >
                <div className="mx-auto max-w-6xl">
                    <div className="flex min-w-0 flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                        <div className="min-w-0 max-w-2xl space-y-3">
                            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-silver">
                                {academics.eyebrow}
                            </p>
                            <h2 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl">
                                {academics.title}
                            </h2>
                        </div>
                        <p className="min-w-0 max-w-xl text-slate-600 lg:text-right">{academics.intro}</p>
                    </div>
                    <div className="mt-12 grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-3 lg:gap-8">
                        {academics.cards.map((card) => (
                            <article
                                key={card.title}
                                className="flex min-h-0 min-w-0 flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-6 shadow-card sm:p-8"
                            >
                                <div className="mb-4 h-10 w-10 shrink-0 rounded-lg bg-brand-sky/20" aria-hidden />
                                <h3 className="text-lg font-bold text-navy">{card.title}</h3>
                                <p className="mt-2 min-w-0 flex-1 break-words text-sm leading-relaxed text-slate-600">
                                    {card.body}
                                </p>
                                <ul className="mt-6 min-w-0 space-y-4">
                                    {card.points.map((pt) => (
                                        <li
                                            key={pt}
                                            className="flex min-w-0 items-start gap-3 text-sm text-slate-700"
                                        >
                                            <IconCheck className="mt-0.5" />
                                            <span className="min-w-0 flex-1 break-words leading-relaxed">{pt}</span>
                                        </li>
                                    ))}
                                </ul>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            <section className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
                <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2 lg:gap-16">
                    <div className="order-2 lg:order-1">
                        <div className="overflow-hidden rounded-[2rem] shadow-card ring-1 ring-slate-100 sm:rounded-[2.25rem]">
                            <img
                                src={computer_lab.image || computer_lab.image_url || ''}
                                alt={computer_lab.image_alt}
                                className="aspect-[4/3] w-full object-cover"
                                width={1000}
                                height={750}
                            />
                        </div>
                    </div>
                    <div className="order-1 space-y-6 lg:order-2">
                        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-silver">
                            {computer_lab.eyebrow}
                        </p>
                        <h2 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl">
                            {computer_lab.title}
                        </h2>
                        <p className="text-slate-600">{computer_lab.body}</p>
                        <ul className="space-y-4">
                            {computer_lab.points.map((item) => (
                                <li key={item.title} className="flex gap-3">
                                    <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-sky/15">
                                        <span className="h-2.5 w-2.5 rounded-full bg-brand-sky" />
                                    </span>
                                    <div>
                                        <p className="font-semibold text-navy">{item.title}</p>
                                        <p className="text-sm text-slate-600">{item.text}</p>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>

            <section
                id="facilities"
                className="border-t border-slate-200/60 bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
            >
                <div className="mx-auto max-w-6xl text-center">
                    <h2 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl">
                        {facilities_preview.title}
                    </h2>
                    <p className="mx-auto mt-4 max-w-2xl text-slate-600">{facilities_preview.intro}</p>
                    <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {facilities_preview.cards.map((f) => (
                            <article
                                key={f.title}
                                className="overflow-hidden rounded-2xl bg-white text-left shadow-soft ring-1 ring-slate-100"
                            >
                                <div className="overflow-hidden rounded-t-2xl">
                                    {f.image ? (
                                        <img
                                            src={f.image}
                                            alt=""
                                            className="aspect-[4/3] w-full object-cover"
                                            width={800}
                                            height={600}
                                        />
                                    ) : null}
                                </div>
                                <div className="p-5">
                                    <h3 className="font-bold text-navy">{f.title}</h3>
                                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{f.desc}</p>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            <section id="admissions" className="px-4 pb-16 sm:px-6 sm:pb-20 lg:px-8 lg:pb-24">
                <div className="mx-auto max-w-6xl rounded-[2rem] bg-sky-100/80 px-6 py-14 text-center shadow-inner ring-1 ring-sky-200/60 sm:rounded-[2.25rem] sm:px-10 sm:py-16">
                    <h2 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl">{admissions_cta.title}</h2>
                    <p className="mx-auto mt-3 max-w-xl text-slate-600">{admissions_cta.body}</p>
                    <div className="mt-8 flex flex-wrap justify-center gap-3">
                        <a
                            href={admissions_cta.phone_link}
                            className="inline-flex min-w-[180px] items-center justify-center rounded-full bg-navy px-7 py-3 text-sm font-bold uppercase tracking-wide text-white transition hover:bg-navy-muted"
                        >
                            {admissions_cta.phone_label}
                        </a>
                        <Link
                            href={admissions_cta.cta_link}
                            className="inline-flex min-w-[180px] items-center justify-center rounded-full border-2 border-navy bg-white px-7 py-3 text-sm font-semibold text-navy transition hover:bg-navy/5"
                        >
                            {admissions_cta.cta_label}
                        </Link>
                    </div>
                </div>
            </section>

            <SiteFooter />
        </div>
    );
}
