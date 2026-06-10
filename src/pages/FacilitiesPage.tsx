import { useEffect } from "react";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";
import { ClientLink } from "../components/ClientLink";
import {
  IconBasketball,
  IconLaptop,
  IconShield,
  IconTree,
} from "../components/SchoolIcons";

const facilityCards = [
  {
    title: "School Bus",
    desc: "Safe and reliable bus service to pick up and drop off your child every day.",
    img: "/bus.png",
    alt: "Gracious Schools bus picking up students",
  },
  {
    title: "Computer Room",
    desc: "A modern room where kids learn how to use computers and technology for the future.",
    img: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=900&q=80",
    alt: "Students in a computer room",
  },
  {
    title: "Our School Campus",
    desc: "A quiet and beautiful place for children to focus and learn in a natural setting.",
    img: "/students.png",
    alt: "Gracious Schools students on campus",
    imageClassName: "scale-[1.35] object-[center_42%]",
  },
];

const featureItems = [
  { icon: IconShield, label: "Safe School" },
  { icon: IconLaptop, label: "Modern Tools" },
  { icon: IconTree, label: "Clean & Green" },
  { icon: IconBasketball, label: "Fun Sports" },
];

export default function FacilitiesPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-cream text-slate-800">
      <SiteHeader />

      <div className="font-display">
        {/* Intro */}
        <section className="border-b border-slate-200/60 bg-cream px-4 py-12 text-center sm:px-6 sm:py-16 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <h1 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl md:text-5xl">Our School Facilities</h1>
            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
              We have a safe and friendly school where children can learn and grow with everything they need.
            </p>
          </div>
        </section>

        {/* Facility cards */}
        <section className="px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 md:grid-cols-2 md:gap-8 lg:grid-cols-3">
            {facilityCards.map((card) => (
              <article
                key={card.title}
                className="flex min-h-0 min-w-0 flex-col overflow-hidden rounded-[1.75rem] border border-slate-200/90 bg-white shadow-card"
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-t-[1.75rem]">
                  <img
                    src={card.img}
                    alt={card.alt}
                    className={`absolute inset-0 h-full w-full object-cover ${"imageClassName" in card ? card.imageClassName ?? "" : ""}`}
                    width={900}
                    height={675}
                  />
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <h2 className="text-xl font-bold text-navy">{card.title}</h2>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600 sm:text-base">{card.desc}</p>
                  <div className="mt-6 flex justify-center">
                    <ClientLink
                      to="/contact"
                      className="inline-flex w-full max-w-[220px] items-center justify-center rounded-full bg-brand-sky px-6 py-3 text-sm font-semibold text-white shadow-soft transition hover:bg-brand-sky-bright"
                    >
                      See More →
                    </ClientLink>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Navy feature band */}
        <section className="px-4 pb-16 sm:px-6 sm:pb-20 lg:px-8">
          <div className="mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-navy p-6 text-white shadow-card sm:rounded-[2.25rem] sm:p-10 lg:grid lg:grid-cols-2 lg:items-center lg:gap-12 lg:p-12">
            <div className="min-w-0">
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">A Great Place to Grow</h2>
              <p className="mt-4 text-sm leading-relaxed text-white/85 sm:text-base">
                Our school is a calm place where children feel safe. We keep the grounds clean, we care for the plants
                around the school, and we make sure learning spaces are bright and tidy every day.
              </p>
              <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
                {featureItems.map(({ icon: Icon, label }) => (
                  <li key={label} className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-sky/25 text-brand-sky-bright">
                      <Icon className="h-6 w-6" />
                    </span>
                    <span className="font-semibold text-white">{label}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative mt-8 min-h-[220px] overflow-hidden rounded-2xl ring-1 ring-white/10 lg:mt-0 lg:min-h-[320px]">
              <img
                src="/grounds.png"
                alt="Gracious Schools grounds and outdoor spaces"
                className="absolute inset-0 h-full w-full object-cover"
                width={1200}
                height={800}
              />
            </div>
          </div>
        </section>
      </div>

      <SiteFooter />
    </div>
  );
}
