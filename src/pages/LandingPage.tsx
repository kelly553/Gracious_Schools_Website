import { useEffect, useSyncExternalStore } from "react";
import { ClientLink } from "../components/ClientLink";
import { SiteHeader } from "../components/SiteHeader";
import { IconCheck, IconDocument, IconGradCap, IconMapPin, LogoMark } from "../components/SchoolIcons";
import { siteNavLinks } from "../navConfig";
import { getHash, getPathname, subscribeToHistory } from "../navigation";

const academicCards = [
  {
    title: "Reading, writing & maths",
    body: "We teach the important basics in a clear, step-by-step way. Your child gets time to ask questions and practice until they feel sure.",
    points: ["Small steps from pre-primary to primary", "We check often how your child is doing so we can help early"],
  },
  {
    title: "Teachers who care",
    body: "Our teachers know each child by name. They listen, encourage, and work with you when your child needs extra help.",
    points: ["Teachers keep learning new skills", "Extra help in small groups when it helps most"],
  },
  {
    title: "Good habits & values",
    body: "We help children learn to be kind, honest, and respectful. We celebrate good choices every day at school.",
    points: ["We praise children for trying and for being good friends", "We stay in touch with you about your child's goals"],
  },
];

const computerPoints = [
  {
    title: "A new computer lab is on the way",
    text: "We are getting a computer lab ready at school. Soon every child will have time to learn in the lab.",
  },
  {
    title: "Every child will learn computer skills",
    text: "We want all children to feel comfortable with a computer—not only some. Lessons will fit each age group.",
  },
  {
    title: "Safe, simple lessons",
    text: "Children will learn basics like typing, opening school programs, and staying safe online, with a teacher nearby.",
  },
];

const facilities = [
  {
    title: "Bright classrooms",
    desc: "Clean rooms with space to sit, listen, work in groups, and focus on the lesson.",
    img: "https://images.unsplash.com/photo-1580582932707-520aed937a7e?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Safe school buses",
    desc: "We have safe school buses that run on time. They pick children up in the morning and drop them home after school.",
    img: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Play & sports",
    desc: "Places to run, play, and move so children stay active, make friends, and enjoy break time.",
    img: "https://images.unsplash.com/photo-1540471541656-46a5383e7a4f?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Library & quiet reading",
    desc: "A calm room for story time, reading books, and quiet work when children need a peaceful space.",
    img: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=800&q=80",
  },
];

export default function LandingPage() {
  const pathname = useSyncExternalStore(subscribeToHistory, getPathname, () => "/");
  const hash = useSyncExternalStore(subscribeToHistory, getHash, () => "");

  useEffect(() => {
    if (pathname === "/" && hash) {
      const id = hash.replace("#", "");
      window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }), 0);
    }
  }, [hash, pathname]);

  return (
    <div id="top" className="min-h-screen bg-cream text-slate-800">
      <SiteHeader />

      <section className="bg-navy text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-2 lg:gap-14 lg:px-8 lg:py-24">
          <div className="space-y-6">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-sky-bright/90">
              English Medium · Pre & Primary · Mshangano, Songea
            </p>
            <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-[2.75rem] xl:text-5xl">
              A warm school where your child can learn and grow.
            </h1>
            <p className="max-w-xl text-lg text-white/80">
              We are happy to welcome your family. We teach with care, keep fees fair, and you can pay in small parts over
              time if that helps you.
            </p>
            <div className="flex flex-wrap gap-3">
              <ClientLink
                to="/admissions"
                className="inline-flex items-center justify-center rounded-full bg-brand-sky px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-sky/25 transition hover:bg-brand-sky-bright"
              >
                Join our school
              </ClientLink>
              <ClientLink
                to="/#facilities"
                className="inline-flex items-center justify-center rounded-full border border-white/70 bg-transparent px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                See our school
              </ClientLink>
            </div>
          </div>
          <div className="relative">
            <div className="overflow-hidden rounded-[2rem] shadow-2xl shadow-black/40 ring-1 ring-white/10 sm:rounded-[2.25rem]">
              <img
                src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1100&q=80"
                alt="Children learning in class"
                className="aspect-[4/3] w-full object-cover"
                width={1100}
                height={825}
              />
            </div>
            <div className="absolute bottom-4 left-4 rounded-xl bg-brand-sky px-4 py-2 text-xs font-bold uppercase tracking-wide text-white shadow-lg">
              100% pass rate
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-6xl overflow-hidden rounded-[2rem] border border-slate-200/90 bg-white shadow-card sm:rounded-[2.25rem]">
          <div className="grid lg:grid-cols-2">
            <div className="space-y-6 p-8 sm:p-10 lg:p-12">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-silver">About us</p>
              <h2 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl">
                A registered school in a quiet part of Mshangano
              </h2>
              <p className="text-slate-600">
                We are a registered English medium school in a calm area of Mshangano, Songea. That quiet setting helps
                children listen and learn. Our fees are set so more families can afford them, and you may pay in small
                amounts over time instead of all at once.
              </p>
              <div className="space-y-4">
                <div className="flex gap-4 rounded-2xl bg-cream p-4 shadow-inner ring-1 ring-slate-100">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-sky/15 text-brand-sky">
                    <IconDocument className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-navy">Registration number</p>
                    <p className="text-sm text-slate-600">Registered school: EM.17456</p>
                  </div>
                </div>
                <div className="flex gap-4 rounded-2xl bg-cream p-4 shadow-inner ring-1 ring-slate-100">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-sky/15 text-brand-sky">
                    <IconMapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-navy">Where we are</p>
                    <p className="text-sm text-slate-600">Mshangano, Songea — English medium pre and primary</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative min-h-[280px] lg:min-h-full">
              <img
                src="https://images.unsplash.com/photo-1529390079861-591de354faf5?auto=format&fit=crop&w=1000&q=80"
                alt="Children working together"
                className="absolute inset-0 h-full w-full object-cover"
                width={1000}
                height={750}
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-navy/85 via-brand-sky/55 to-brand-sky/35" />
              <div className="relative flex h-full min-h-[280px] flex-col items-center justify-center gap-3 p-10 text-center text-white lg:min-h-full">
                <IconGradCap className="h-10 w-10 text-white drop-shadow" />
                <p className="max-w-xs text-lg font-semibold leading-snug">We care about quality teaching for every child</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="academics" className="border-t border-slate-200/60 bg-cream-soft px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="flex min-w-0 flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="min-w-0 max-w-2xl space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-silver">Helping your child succeed</p>
              <h2 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl">
                We teach the whole child—not only books
              </h2>
            </div>
            <p className="min-w-0 max-w-xl text-slate-600 lg:text-right">
              We plan lessons clearly, add fun activities, and talk with you often. We want each child to feel proud,
              safe, and ready for the next class.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-3 lg:gap-8">
            {academicCards.map((card) => (
              <article
                key={card.title}
                className="flex min-h-0 min-w-0 flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-6 shadow-card sm:p-8"
              >
                <div className="mb-4 h-10 w-10 shrink-0 rounded-lg bg-brand-sky/20" aria-hidden />
                <h3 className="text-lg font-bold text-navy">{card.title}</h3>
                <p className="mt-2 min-w-0 flex-1 break-words text-sm leading-relaxed text-slate-600">{card.body}</p>
                <ul className="mt-6 min-w-0 space-y-4">
                  {card.points.map((pt) => (
                    <li key={pt} className="flex min-w-0 items-start gap-3 text-sm text-slate-700">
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
                src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1000&q=80"
                alt="Room where the computer lab will be"
                className="aspect-[4/3] w-full object-cover"
                width={1000}
                height={750}
              />
            </div>
          </div>
          <div className="order-1 space-y-6 lg:order-2">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-silver">Computers for every child</p>
            <h2 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl">Our computer lab is getting ready</h2>
            <p className="text-slate-600">
              We are setting up a computer lab so all children—not only some—can learn how to use a computer at school.
              A teacher will always be with them. We start with simple skills and build up step by step.
            </p>
            <ul className="space-y-4">
              {computerPoints.map((item) => (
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

      <section id="facilities" className="border-t border-slate-200/60 bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-6xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl">Our school spaces</h2>
          <p className="mx-auto mt-4 max-w-2xl text-slate-600">
            Your child will use bright classrooms, safe buses that arrive on time, and places to play. We keep the school
            tidy so children feel comfortable every day.
          </p>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {facilities.map((f) => (
              <article
                key={f.title}
                className="overflow-hidden rounded-2xl bg-white text-left shadow-soft ring-1 ring-slate-100"
              >
                <div className="overflow-hidden rounded-t-2xl">
                  <img src={f.img} alt="" className="aspect-[4/3] w-full object-cover" width={800} height={600} />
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
          <h2 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl">Would you like your child to study here?</h2>
          <p className="mx-auto mt-3 max-w-xl text-slate-600">
            Call or visit us. We can show you around, answer questions about fees and payment plans, and help you apply
            when you are ready.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href="tel:+255769119201"
              className="inline-flex min-w-[180px] items-center justify-center rounded-full bg-navy px-7 py-3 text-sm font-bold uppercase tracking-wide text-white transition hover:bg-navy-muted"
            >
              Call us to enroll
            </a>
            <ClientLink
              to="/admissions"
              className="inline-flex min-w-[180px] items-center justify-center rounded-full border-2 border-navy bg-white px-7 py-3 text-sm font-semibold text-navy transition hover:bg-navy/5"
            >
              Admissions page
            </ClientLink>
          </div>
        </div>
      </section>

      <footer id="contact" className="bg-navy text-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <LogoMark className="h-11 w-11" />
                <p className="text-lg font-bold">Gracious Schools</p>
              </div>
              <p className="text-sm leading-relaxed text-white/75">
                We teach pre-primary and primary in English. We want every child to feel safe, happy, and part of our
                school family in Mshangano, Songea.
              </p>
              <div className="rounded-2xl border border-white/15 bg-white/5 p-4">
                <p className="text-xs font-bold uppercase tracking-[0.15em] text-brand-sky-bright">Call us</p>
                <a
                  href="tel:+255769119201"
                  className="mt-1 block text-lg font-semibold text-white hover:text-brand-sky-bright"
                >
                  +255-769-119-201
                </a>
                <p className="mt-3 text-xs font-bold uppercase tracking-[0.15em] text-brand-sky-bright">Postal address</p>
                <p className="mt-1 text-sm font-medium text-white/90">P.O. BOX 835, Songea</p>
              </div>
              <div className="flex gap-3">
                {["facebook", "instagram", "youtube"].map((s) => (
                  <ClientLink
                    key={s}
                    to="/"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/5 text-xs font-semibold uppercase text-white/80 transition hover:bg-white/10"
                    aria-label={s}
                  >
                    {s[0]}
                  </ClientLink>
                ))}
              </div>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-sky-bright">Page links</p>
              <ul className="mt-4 space-y-2 text-sm text-white/80">
                {siteNavLinks.map((l) => (
                  <li key={l.to}>
                    <ClientLink to={l.to} className="transition hover:text-white">
                      {l.labelLine2 ? `${l.label} ${l.labelLine2}` : l.label}
                    </ClientLink>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-sky-bright">Policies</p>
              <ul className="mt-4 space-y-2 text-sm text-white/80">
                <li>
                  <ClientLink to="/" className="transition hover:text-white">
                    Privacy policy
                  </ClientLink>
                </li>
                <li>
                  <ClientLink to="/" className="transition hover:text-white">
                    Keeping children safe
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
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-sky-bright">Visit us</p>
              <p className="mt-4 text-sm leading-relaxed text-white/80">
                Gracious Schools
                <br />
                Mshangano, Songea
                <br />
                Tanzania
                <br />
                <span className="text-white/60">Registered: EM.17456</span>
              </p>
              <p className="mt-4 text-sm text-white/80">
                Phone:{" "}
                <a href="tel:+255769119201" className="font-semibold text-white hover:text-brand-sky-bright">
                  +255-769-119-201
                </a>
              </p>
              <p className="mt-2 text-sm text-white/80">
                Mail: <span className="font-medium text-white/90">P.O. BOX 835, Songea</span>
              </p>
              <p className="mt-2 text-sm text-white/80">
                Email:{" "}
                <a
                  href="mailto:info@graciousschool.ac.tz"
                  className="font-semibold text-brand-sky-bright hover:text-white"
                >
                  info@graciousschool.ac.tz
                </a>
              </p>
            </div>
          </div>
          <div className="mt-12 border-t border-white/10 pt-8 text-center text-xs text-white/55">
            © {new Date().getFullYear()} Gracious Schools. Thank you for visiting our page.
          </div>
        </div>
      </footer>
    </div>
  );
}
