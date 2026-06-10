import { useEffect, useState, type FormEvent } from "react";
import { ClientLink } from "../components/ClientLink";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";
import {
  IconMail,
  IconMapPin,
  IconMapUi,
  IconPhone,
  IconSend,
} from "../components/SchoolIcons";

const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Mshangano%2C+Songea%2C+Ruvuma%2C+Tanzania";

function ContactCard({
  icon: Icon,
  label,
  line1,
  line2,
}: {
  icon: typeof IconPhone;
  label: string;
  line1: string;
  line2: string;
}) {
  return (
    <div className="flex gap-4 rounded-2xl border border-slate-200/90 bg-white p-4 shadow-soft sm:p-5">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-sky/15 text-brand-sky">
        <Icon className="!h-6 !w-6 text-brand-sky" />
      </div>
      <div className="min-w-0">
        <p className="text-xs font-bold uppercase tracking-wider text-silver">{label}</p>
        <p className="mt-1 font-semibold text-navy">{line1}</p>
        <p className="mt-1 text-sm text-slate-600">{line2}</p>
      </div>
    </div>
  );
}

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  }

  return (
    <div className="min-h-screen bg-cream text-slate-800">
      <SiteHeader />

      <div className="font-display">
        <section className="border-b border-slate-200/60 bg-cream px-4 py-12 text-center sm:px-6 sm:py-14 lg:px-8">
          <div className="mx-auto max-w-2xl">
            <h1 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl md:text-5xl">Get in Touch</h1>
            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
              We want to hear from you. We are here to answer any questions you have about our classes, joining the
              school, or campus life.
            </p>
          </div>
        </section>

        <section className="px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-2 lg:items-start lg:gap-12">
            {/* Left column */}
            <div className="min-w-0 space-y-4">
              <ContactCard
                icon={IconPhone}
                label="Call us"
                line1="+255-769-119-201"
                line2="Mon – Fri, 8:00 AM – 4:00 PM"
              />
              <ContactCard
                icon={IconMail}
                label="Email us"
                line1="info@gracious.ac.tz"
                line2="We respond within 24 hours"
              />
              <ContactCard
                icon={IconMapPin}
                label="Visit us"
                line1="P.O. BOX 835, Songea"
                line2="Mshangano, Ruvuma, Tanzania"
              />

              <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-card">
                <div className="relative aspect-[16/10] w-full bg-teal-800/30">
                  <img
                    src="/map.png"
                    alt="Map of Mshangano, Songea area"
                    className="h-full w-full object-cover"
                    width={900}
                    height={560}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/50 to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <a
                      href={MAPS_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-semibold text-navy shadow-lg transition hover:bg-cream"
                    >
                      <IconMapUi className="h-5 w-5 text-brand-sky" />
                      Open in Google Maps
                    </a>
                  </div>
                </div>
                <p className="border-t border-slate-100 px-4 py-3 text-center text-xs text-slate-500">
                  Map opens to <span className="font-medium text-navy">Mshangano, Songea, Tanzania</span>
                </p>
              </div>
            </div>

            {/* Right column — form */}
            <div className="min-w-0 rounded-[1.75rem] border border-slate-200/90 bg-white p-6 shadow-card sm:p-8 lg:p-10">
              <h2 className="text-2xl font-bold text-navy sm:text-3xl">How can we help?</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
                Fill out this simple form and our team will get back to you shortly.
              </p>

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
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none ring-brand-sky/30 transition placeholder:text-slate-400 focus:border-brand-sky focus:ring-2"
                    />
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
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none ring-brand-sky/30 transition placeholder:text-slate-400 focus:border-brand-sky focus:ring-2"
                    />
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
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none ring-brand-sky/30 transition placeholder:text-slate-400 focus:border-brand-sky focus:ring-2"
                  />
                </div>
                <div>
                  <label htmlFor="contact-message" className="block text-sm font-semibold text-navy">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    placeholder="Write your message here..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="mt-2 w-full resize-y rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none ring-brand-sky/30 transition placeholder:text-slate-400 focus:border-brand-sky focus:ring-2"
                  />
                </div>

                <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-sky px-8 py-3.5 text-sm font-bold text-white shadow-lg shadow-brand-sky/25 transition hover:bg-brand-sky-bright sm:w-auto"
                  >
                    <IconSend className="text-white" />
                    Send message
                  </button>
                  <p className="text-center text-xs text-slate-500 sm:max-w-xs sm:text-right">
                    By clicking send, you agree to our{" "}
                    <ClientLink to="/" className="font-semibold text-brand-sky underline hover:text-navy">
                      Privacy policy
                    </ClientLink>
                    .
                  </p>
                </div>
                {sent ? (
                  <p className="rounded-xl bg-brand-sky/10 px-4 py-3 text-sm font-medium text-navy" role="status">
                    Thank you! This is a demo form — please call or email us so we can reply for real.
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
