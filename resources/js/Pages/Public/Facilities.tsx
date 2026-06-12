import { Head, Link } from '@inertiajs/react';
import { useEffect } from 'react';
import { SiteFooter } from '@/Components/SiteFooter';
import { SiteHeader } from '@/Components/SiteHeader';
import {
    IconBasketball,
    IconLaptop,
    IconShield,
    IconTree,
} from '@/Components/SchoolIcons';
import type { FacilitiesContent } from '@/types/siteContent';

type IconComponent = (props: { className?: string }) => JSX.Element;

const iconMap: Record<string, IconComponent> = {
    shield: IconShield,
    laptop: IconLaptop,
    tree: IconTree,
    basketball: IconBasketball,
};

export default function Facilities({ content }: { content: FacilitiesContent }) {
    const { hero, facility_cards, feature_band } = content;

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="min-h-screen bg-cream text-slate-800">
            <Head title="Facilities" />
            <SiteHeader />

            <div className="font-display">
                <section className="border-b border-slate-200/60 bg-cream px-4 py-12 text-center sm:px-6 sm:py-16 lg:px-8">
                    <div className="mx-auto max-w-3xl">
                        <h1 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl md:text-5xl">
                            {hero.title}
                        </h1>
                        <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">{hero.subtitle}</p>
                    </div>
                </section>

                <section className="px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
                    <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 md:grid-cols-2 md:gap-8 lg:grid-cols-3">
                        {facility_cards.cards.map((card) => {
                            const src = card.image || card.image_url || '';
                            return (
                                <article
                                    key={card.title}
                                    className="flex min-h-0 min-w-0 flex-col overflow-hidden rounded-[1.75rem] border border-slate-200/90 bg-white shadow-card"
                                >
                                    <div className="relative aspect-[4/3] overflow-hidden rounded-t-[1.75rem]">
                                        {src ? (
                                            <img
                                                src={src}
                                                alt={card.alt}
                                                className={`absolute inset-0 h-full w-full object-cover ${card.image_class ?? ''}`}
                                                width={900}
                                                height={675}
                                            />
                                        ) : null}
                                    </div>
                                    <div className="flex flex-1 flex-col p-6 sm:p-7">
                                        <h2 className="text-xl font-bold text-navy">{card.title}</h2>
                                        <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600 sm:text-base">
                                            {card.desc}
                                        </p>
                                        <div className="mt-6 flex justify-center">
                                            <Link
                                                href={card.button_link}
                                                className="inline-flex w-full max-w-[220px] items-center justify-center rounded-full bg-brand-sky px-6 py-3 text-sm font-semibold text-white shadow-soft transition hover:bg-brand-sky-bright"
                                            >
                                                {card.button_label}
                                            </Link>
                                        </div>
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                </section>

                <section className="px-4 pb-16 sm:px-6 sm:pb-20 lg:px-8">
                    <div className="mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-navy p-6 text-white shadow-card sm:rounded-[2.25rem] sm:p-10 lg:grid lg:grid-cols-2 lg:items-center lg:gap-12 lg:p-12">
                        <div className="min-w-0">
                            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">
                                {feature_band.title}
                            </h2>
                            <p className="mt-4 text-sm leading-relaxed text-white/85 sm:text-base">
                                {feature_band.body}
                            </p>
                            <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
                                {feature_band.features.map(({ icon, label }) => {
                                    const Icon = iconMap[icon] ?? IconShield;
                                    return (
                                        <li
                                            key={label}
                                            className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3"
                                        >
                                            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-sky/25 text-brand-sky-bright">
                                                <Icon className="h-6 w-6" />
                                            </span>
                                            <span className="font-semibold text-white">{label}</span>
                                        </li>
                                    );
                                })}
                            </ul>
                        </div>
                        <div className="relative mt-8 min-h-[220px] overflow-hidden rounded-2xl ring-1 ring-white/10 lg:mt-0 lg:min-h-[320px]">
                            {feature_band.image ? (
                                <img
                                    src={feature_band.image}
                                    alt={feature_band.image_alt}
                                    className="absolute inset-0 h-full w-full object-cover"
                                    width={1200}
                                    height={800}
                                />
                            ) : null}
                        </div>
                    </div>
                </section>
            </div>

            <SiteFooter />
        </div>
    );
}
