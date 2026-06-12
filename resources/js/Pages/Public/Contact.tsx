import { Head, Link, useForm, usePage } from '@inertiajs/react';
import { useEffect, type FormEvent } from 'react';
import { SiteFooter } from '@/Components/SiteFooter';
import { SiteHeader } from '@/Components/SiteHeader';
import {
    IconMail,
    IconMapPin,
    IconMapUi,
    IconPhone,
    IconSend,
} from '@/Components/SchoolIcons';
import type { ContactContent, ContactInfoCard } from '@/types/siteContent';
import type { PageProps } from '@/types';

type IconComponent = (props: { className?: string }) => JSX.Element;

const iconMap: Record<string, IconComponent> = {
    phone: IconPhone,
    mail: IconMail,
    map_pin: IconMapPin,
};

function ContactCard({ card }: { card: ContactInfoCard }) {
    const Icon = iconMap[card.icon] ?? IconPhone;
    return (
        <div className="flex gap-4 rounded-2xl border border-slate-200/90 bg-white p-4 shadow-soft sm:p-5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-sky/15 text-brand-sky">
                <Icon className="!h-6 !w-6 text-brand-sky" />
            </div>
            <div className="min-w-0">
                <p className="text-xs font-bold uppercase tracking-wider text-silver">{card.label}</p>
                <p className="mt-1 font-semibold text-navy">{card.line1}</p>
                <p className="mt-1 text-sm text-slate-600">{card.line2}</p>
            </div>
        </div>
    );
}

export default function Contact({ content }: { content: ContactContent }) {
    const { hero, contact_info, map, form } = content;
    const { props } = usePage<PageProps>();
    const flashSuccess = props.flash?.success;

    const submission = useForm({
        name: '',
        email: '',
        subject: '',
        message: '',
    });

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    useEffect(() => {
        if (flashSuccess) {
            submission.reset();
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [flashSuccess]);

    function handleSubmit(e: FormEvent) {
        e.preventDefault();
        submission.post('/contact', {
            preserveScroll: true,
        });
    }

    return (
        <div className="min-h-screen bg-cream text-slate-800">
            <Head title="Contact" />
            <SiteHeader />

            <div className="font-display">
                <section className="border-b border-slate-200/60 bg-cream px-4 py-12 text-center sm:px-6 sm:py-14 lg:px-8">
                    <div className="mx-auto max-w-2xl">
                        <h1 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl md:text-5xl">
                            {hero.title}
                        </h1>
                        <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">{hero.subtitle}</p>
                    </div>
                </section>

                <section className="px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
                    <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-2 lg:items-start lg:gap-12">
                        <div className="min-w-0 space-y-4">
                            {contact_info.cards.map((card) => (
                                <ContactCard key={card.label} card={card} />
                            ))}

                            <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-card">
                                <div className="relative aspect-[16/10] w-full bg-teal-800/30">
                                    {map.image ? (
                                        <img
                                            src={map.image}
                                            alt={map.image_alt}
                                            className="h-full w-full object-cover"
                                            width={900}
                                            height={560}
                                        />
                                    ) : null}
                                    <div className="absolute inset-0 bg-gradient-to-t from-navy/50 to-transparent" />
                                    <div className="absolute bottom-4 left-4">
                                        <a
                                            href={map.maps_url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-semibold text-navy shadow-lg transition hover:bg-cream"
                                        >
                                            <IconMapUi className="h-5 w-5 text-brand-sky" />
                                            {map.link_label}
                                        </a>
                                    </div>
                                </div>
                                <p className="border-t border-slate-100 px-4 py-3 text-center text-xs text-slate-500">
                                    {map.caption_prefix}{' '}
                                    <span className="font-medium text-navy">{map.caption_place}</span>
                                </p>
                            </div>
                        </div>

                        <div className="min-w-0 rounded-[1.75rem] border border-slate-200/90 bg-white p-6 shadow-card sm:p-8 lg:p-10">
                            <h2 className="text-2xl font-bold text-navy sm:text-3xl">{form.title}</h2>
                            <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">{form.body}</p>

                            <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
                                <div className="grid gap-5 sm:grid-cols-2">
                                    <div>
                                        <label htmlFor="contact-name" className="block text-sm font-semibold text-navy">
                                            Full name
                                        </label>
                                        <input
                                            id="contact-name"
                                            type="text"
                                            autoComplete="name"
                                            placeholder="What's your name?"
                                            value={submission.data.name}
                                            onChange={(e) => submission.setData('name', e.target.value)}
                                            className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none ring-brand-sky/30 transition placeholder:text-slate-400 focus:border-brand-sky focus:ring-2"
                                        />
                                        {submission.errors.name ? (
                                            <p className="mt-1 text-xs text-red-600">{submission.errors.name}</p>
                                        ) : null}
                                    </div>
                                    <div>
                                        <label htmlFor="contact-email" className="block text-sm font-semibold text-navy">
                                            Email address
                                        </label>
                                        <input
                                            id="contact-email"
                                            type="email"
                                            autoComplete="email"
                                            placeholder="name@example.com"
                                            value={submission.data.email}
                                            onChange={(e) => submission.setData('email', e.target.value)}
                                            className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none ring-brand-sky/30 transition placeholder:text-slate-400 focus:border-brand-sky focus:ring-2"
                                        />
                                        {submission.errors.email ? (
                                            <p className="mt-1 text-xs text-red-600">{submission.errors.email}</p>
                                        ) : null}
                                    </div>
                                </div>
                                <div>
                                    <label htmlFor="contact-subject" className="block text-sm font-semibold text-navy">
                                        Subject
                                    </label>
                                    <input
                                        id="contact-subject"
                                        type="text"
                                        placeholder="Admission inquiry"
                                        value={submission.data.subject}
                                        onChange={(e) => submission.setData('subject', e.target.value)}
                                        className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none ring-brand-sky/30 transition placeholder:text-slate-400 focus:border-brand-sky focus:ring-2"
                                    />
                                    {submission.errors.subject ? (
                                        <p className="mt-1 text-xs text-red-600">{submission.errors.subject}</p>
                                    ) : null}
                                </div>
                                <div>
                                    <label htmlFor="contact-message" className="block text-sm font-semibold text-navy">
                                        Message
                                    </label>
                                    <textarea
                                        id="contact-message"
                                        rows={5}
                                        placeholder="Write your message here..."
                                        value={submission.data.message}
                                        onChange={(e) => submission.setData('message', e.target.value)}
                                        className="mt-2 w-full resize-y rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none ring-brand-sky/30 transition placeholder:text-slate-400 focus:border-brand-sky focus:ring-2"
                                    />
                                    {submission.errors.message ? (
                                        <p className="mt-1 text-xs text-red-600">{submission.errors.message}</p>
                                    ) : null}
                                </div>

                                <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
                                    <button
                                        type="submit"
                                        disabled={submission.processing}
                                        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-sky px-8 py-3.5 text-sm font-bold text-white shadow-lg shadow-brand-sky/25 transition hover:bg-brand-sky-bright disabled:opacity-60 sm:w-auto"
                                    >
                                        <IconSend className="text-white" />
                                        {form.submit_label}
                                    </button>
                                    <p className="text-center text-xs text-slate-500 sm:max-w-xs sm:text-right">
                                        By clicking send, you agree to our{' '}
                                        <Link href="/" className="font-semibold text-brand-sky underline hover:text-navy">
                                            Privacy policy
                                        </Link>
                                        .
                                    </p>
                                </div>
                                {flashSuccess ? (
                                    <p
                                        className="rounded-xl bg-brand-sky/10 px-4 py-3 text-sm font-medium text-navy"
                                        role="status"
                                    >
                                        {flashSuccess}
                                    </p>
                                ) : null}
                            </form>
                        </div>
                    </div>
                </section>
            </div>

            <SiteFooter />
        </div>
    );
}
