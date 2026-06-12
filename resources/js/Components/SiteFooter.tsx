import { Link, usePage } from '@inertiajs/react';
import type { PageProps } from '@/types';
import { IconGlobe, IconMapPin, IconPhone, LogoMark } from './SchoolIcons';

type SiteFooterProps = {
    /** Anchor id for deep links (e.g. `contact` when used on the home page). */
    id?: string;
};

const socialLinks = [
    { label: 'Facebook', href: '#', text: 'f' },
    { label: 'Instagram', href: '#', text: 'in' },
    { label: 'YouTube', href: '#', text: '▶' },
] as const;

export function SiteFooter({ id = 'contact' }: SiteFooterProps) {
    const { props } = usePage<PageProps>();
    const { site } = props;

    return (
        <footer id={id} className="bg-navy text-white">
            <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
                <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-12">
                    <div className="space-y-4">
                        <div className="flex items-center gap-3">
                            <LogoMark className="h-11 w-11" src={site.logoUrl} />
                            <p className="text-lg font-bold">{site.brand}</p>
                        </div>
                        <p className="text-sm leading-relaxed text-white/80">
                            We provide quality education and help every child do their best in a caring English medium
                            school.
                        </p>
                        <div className="flex gap-3">
                            {socialLinks.map((s) => (
                                <a
                                    key={s.label}
                                    href={s.href}
                                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/5 text-xs font-semibold text-white/90 transition hover:border-brand-sky-bright/50 hover:bg-white/10 hover:text-white"
                                    aria-label={s.label}
                                >
                                    {s.text}
                                </a>
                            ))}
                        </div>
                    </div>

                    <div>
                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-sky-bright">Quick links</p>
                        <ul className="mt-4 space-y-2 text-sm text-white/80">
                            <li>
                                <Link href="/" className="transition hover:text-white">
                                    Privacy Policy
                                </Link>
                            </li>
                            <li>
                                <Link href="/" className="transition hover:text-white">
                                    Terms of Service
                                </Link>
                            </li>
                            <li>
                                <Link href="/facilities" className="transition hover:text-white">
                                    Campus Map
                                </Link>
                            </li>
                            <li>
                                <Link href="/" className="transition hover:text-white">
                                    Staff Portal
                                </Link>
                            </li>
                        </ul>
                    </div>

                    <div className="min-w-0">
                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-sky-bright">Our presence</p>
                        <ul className="mt-4 flex flex-col gap-3">
                            <li className="flex min-w-0 items-center gap-3">
                                <IconGlobe className="text-brand-sky-bright" />
                                <a
                                    href="https://www.gracious.ac.tz"
                                    className="min-w-0 break-words text-sm text-white/90 underline-offset-2 hover:text-brand-sky-bright hover:underline"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    www.gracious.ac.tz
                                </a>
                            </li>
                            <li className="flex min-w-0 items-center gap-3">
                                <IconPhone className="text-brand-sky-bright" />
                                <a
                                    href="tel:+255769119201"
                                    className="whitespace-nowrap text-sm font-medium text-white/90 hover:text-brand-sky-bright"
                                >
                                    +255-769-119-201
                                </a>
                            </li>
                            <li className="flex min-w-0 items-start gap-3">
                                <IconMapPin className="mt-0.5 text-brand-sky-bright" />
                                <span className="text-sm leading-relaxed text-white/90">
                                    P.O. BOX 835, Songea - Ruvuma, Tanzania.
                                </span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="mt-12 border-t border-white/10 pt-8 text-center text-xs leading-relaxed text-white/50">
                    © {new Date().getFullYear()} {site.brand} English Medium Pre and Primary School. All rights reserved.
                </div>
            </div>
        </footer>
    );
}
