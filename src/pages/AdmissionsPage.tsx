import { ClientLink } from "../components/ClientLink";
import { SiteHeader } from "../components/SiteHeader";
import {
  IconBanknote,
  IconCalendar,
  IconDownload,
  IconGradCap,
  IconInfo,
  IconCheckSmall,
  LogoMark,
} from "../components/SchoolIcons";
import { siteNavLinks } from "../navConfig";

const openGrades = ["KG 1 & 2", "Grade 1", "Grade 2", "Grade 3", "Grade 5"];

const upcomingEvents = [
  { month: "OCT", day: "15", title: "Open house day", desc: "Visit the school, meet teachers, and ask questions." },
  { month: "NOV", day: "02", title: "New term starts", desc: "First day back for all classes after the break." },
];

export default function AdmissionsPage() {
  return (
    <div className="min-h-screen bg-cream font-display text-slate-800">
      <SiteHeader />

      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-navy text-white">
        <img
          src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1800&q=80"
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-35"
          width={1800}
          height={1000}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy/95 via-navy/85 to-navy/70" />
        <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 md:py-24 lg:px-8">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">Join Our School</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/90 md:text-xl">
            We are happy to welcome new students to Gracious Schools. Our process is simple and we help you every step of
            the way.
          </p>
        </div>
      </section>

      {/* Main + sidebar */}
      <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid min-w-0 gap-8 lg:grid-cols-[1fr_minmax(280px,340px)] lg:items-start lg:gap-10">
          {/* Left column */}
          <div className="min-w-0 space-y-8">
            {/* New places */}
            <article className="overflow-hidden rounded-[1.75rem] border border-slate-200/90 bg-white p-6 shadow-card sm:p-8">
              <div className="flex items-start gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-sky/15 text-brand-sky">
                  <IconGradCap className="h-6 w-6" />
                </span>
                <div className="min-w-0">
                  <h2 className="text-xl font-bold text-navy sm:text-2xl">New places for students</h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
                    We still have room for transfer students in the classes below. Please call us early if you are
                    interested.
                  </p>
                </div>
              </div>
              <div className="mt-6 grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2">
                {openGrades.map((g) => (
                  <div
                    key={g}
                    className="flex min-w-0 items-center gap-2 rounded-xl border border-slate-200 bg-cream/60 px-3 py-3 sm:px-4"
                  >
                    <IconCheckSmall />
                    <span className="min-w-0 break-words text-sm font-semibold text-navy sm:text-base">{g}</span>
                  </div>
                ))}
              </div>
            </article>

            {/* School fees */}
            <article className="overflow-hidden rounded-[1.75rem] border border-slate-200/90 bg-white p-6 shadow-card sm:p-8">
              <div className="flex items-start gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-sky/15 text-brand-sky">
                  <IconBanknote className="h-6 w-6" />
                </span>
                <div className="min-w-0">
                  <h2 className="text-xl font-bold text-navy sm:text-2xl">School fees</h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
                    Our fees are set so that more families can afford them. You do not need to pay everything at once.
                    You can pay in <strong className="font-semibold text-navy">small parts (installments)</strong>{" "}
                    during the term, as long as you keep to the plan we agree together.
                  </p>
                </div>
              </div>
              <div className="mt-6 flex gap-3 rounded-2xl border border-slate-200 bg-cream/50 p-4">
                <IconInfo className="mt-0.5 h-5 w-5 shrink-0 text-slate-500" />
                <p className="text-sm leading-relaxed text-slate-600">
                  For the latest fee list and payment dates, please contact the finance office. We will explain every
                  line in simple language.
                </p>
              </div>
            </article>

            {/* CTA box */}
            <div className="rounded-[1.75rem] bg-brand-sky px-6 py-10 text-center shadow-lg shadow-brand-sky/25 sm:px-10 sm:py-12">
              <h2 className="text-2xl font-bold text-navy sm:text-3xl">Ready to begin?</h2>
              <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-navy/90 sm:text-base">
                Download the application form, fill it in, and bring it to the school office. If you need help, call us
                and we will guide you.
              </p>
              <a
                href="/application-form.txt"
                download="Gracious-Schools-application-form.txt"
                className="mx-auto mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-3.5 text-sm font-bold text-navy shadow-md transition hover:bg-cream"
              >
                <IconDownload className="h-5 w-5" />
                Download application form
              </a>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="min-w-0 space-y-6">
            <div className="overflow-hidden rounded-[1.75rem] bg-navy p-6 text-white shadow-card sm:p-7">
              <div className="flex items-center gap-2 text-white">
                <IconCalendar className="h-6 w-6 text-brand-sky-bright" />
                <h2 className="text-lg font-bold">Important dates</h2>
              </div>

              <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-brand-sky-bright">Registration hours</p>
                <p className="mt-1 text-sm text-white/80">Monday to Friday</p>
                <p className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">8:00 AM – 2:00 PM</p>
              </div>

              <div className="mt-8">
                <p className="text-xs font-semibold uppercase tracking-wider text-brand-sky-bright">Upcoming events</p>
                <ul className="mt-4 space-y-4">
                  {upcomingEvents.map((ev) => (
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
                “The staff made registration easy for us. Our child felt welcome from day one.”
                <footer className="mt-2 not-italic text-xs font-semibold text-brand-sky-bright">— A happy parent</footer>
              </blockquote>
            </div>
          </aside>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-navy text-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-12">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <LogoMark className="h-11 w-11" />
                <p className="text-lg font-bold">Gracious Schools</p>
              </div>
              <p className="text-sm leading-relaxed text-white/75">
                English medium pre and primary in Mshangano, Songea. We care about every child and keep fees fair for
                families.
              </p>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-sky-bright">Quick links</p>
              <ul className="mt-4 space-y-2 text-sm text-white/80">
                {siteNavLinks.map((l) => (
                  <li key={l.to}>
                    <ClientLink to={l.to} className="transition hover:text-white">
                      {l.labelLine2 ? `${l.label} ${l.labelLine2}` : l.label}
                    </ClientLink>
                  </li>
                ))}
                <li>
                  <ClientLink to="/" className="transition hover:text-white">
                    Privacy policy
                  </ClientLink>
                </li>
                <li>
                  <ClientLink to="/" className="transition hover:text-white">
                    Terms of use
                  </ClientLink>
                </li>
              </ul>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-sky-bright">Contact us</p>
              <p className="mt-4 text-sm leading-relaxed text-white/80">
                P.O. BOX 835, Songea
                <br />
                Mshangano, Tanzania
              </p>
              <p className="mt-4">
                <a href="tel:+255769119201" className="text-sm font-semibold text-white hover:text-brand-sky-bright">
                  +255-769-119-201
                </a>
              </p>
              <p className="mt-2">
                <a
                  href="mailto:info@graciousschool.ac.tz"
                  className="text-sm font-semibold text-brand-sky-bright hover:text-white"
                >
                  info@graciousschool.ac.tz
                </a>
              </p>
            </div>
          </div>
          <div className="mt-12 border-t border-white/10 pt-8 text-center text-xs text-white/55">
            © {new Date().getFullYear()} Gracious Schools. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
