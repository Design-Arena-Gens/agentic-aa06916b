import Link from "next/link";

const services = [
  {
    title: "Brand Systems",
    description:
      "Naming, voice, visual identity, and guidelines that scale with your momentum.",
    items: ["Research & positioning", "Identity & collateral", "Launch toolkits"],
  },
  {
    title: "Digital Experiences",
    description:
      "Product storytelling and high-converting websites tailored to your launch window.",
    items: ["Experience strategy", "UX + UI design", "Webflow & Next.js build"],
  },
  {
    title: "Campaign Creative",
    description:
      "Multi-channel creative for ambitious product releases and fundraising milestones.",
    items: ["Campaign concepts", "Motion & CG", "Content production"],
  },
];

const caseStudies = [
  {
    name: "Northwind Biolabs",
    tagline: "Reframing biotech as human-first innovation",
    result: "3x inbound investor interest post-launch",
    gradient: "from-violet-500/45 via-fuchsia-400/25 to-slate-950/20",
  },
  {
    name: "Arclight Energy",
    tagline: "From commodity to climate-positive challenger",
    result: "42% lift in enterprise demo requests",
    gradient: "from-sky-400/40 via-cyan-300/20 to-slate-950/10",
  },
  {
    name: "Loop Commerce",
    tagline: "Omnichannel retail reimagined for the everyday shopper",
    result: "Global rollout across 18 markets",
    gradient: "from-rose-400/35 via-amber-300/30 to-slate-950/10",
  },
];

const testimonials = [
  {
    quote:
      "Varen translated a deeply technical product into a flagship story that our customers and investors could rally behind. Their team felt like an extension of ours.",
    author: "Sasha Liu",
    role: "VP Marketing, Northwind Biolabs",
  },
  {
    quote:
      "From brand strategy to launch campaign, they moved with speed without ever compromising craft. The impact on pipeline was instant.",
    author: "Devon Carver",
    role: "Co-founder, Arclight Energy",
  },
];

const process = [
  {
    phase: "01 · Discover",
    title: "Decode the signal",
    detail:
      "Work sessions with founders, customers, and stakeholders surface the sharpest narrative angles and whitespace.",
  },
  {
    phase: "02 · Design",
    title: "Prototype momentum",
    detail:
      "Visual identity, experience architecture, and motion explorations take shape rapidly with weekly prototyping loops.",
  },
  {
    phase: "03 · Deploy",
    title: "Launch with confidence",
    detail:
      "Go-to-market support, campaign creative, and enablement tools designed to keep teams shipping after launch day.",
  },
];

const stats = [
  { label: "Launches this year", value: "26" },
  { label: "Average timeline", value: "8 weeks" },
  { label: "Team footprint", value: "NYC · Berlin · Singapore" },
  { label: "Retention rate", value: "94%" },
];

const marqueeClients = [
  "Wavelength",
  "Arclight",
  "Halcyon",
  "Northwind",
  "Canopy",
  "Loop",
  "Everblue",
  "Refract",
];

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      <div className="grid-overlay" aria-hidden />
      <div className="absolute inset-x-16 top-24 h-[480px] rounded-full bg-violet-500/20 blur-3xl" />
      <div className="absolute right-10 top-10 h-32 w-32 rounded-full border border-violet-400/30" />

      <header className="relative mx-auto flex max-w-6xl flex-col gap-16 px-6 pb-24 pt-16 sm:px-10 lg:px-16">
        <nav className="flex items-center justify-between text-sm text-slate-300">
          <div className="flex items-center gap-3 font-medium text-slate-200">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-violet-500/30 font-semibold text-violet-100 ring-1 ring-violet-400/40">
              VC
            </span>
            Varen Creatives
          </div>
          <div className="hidden items-center gap-8 md:flex">
            <Link href="#services" className="transition hover:text-white">
              Services
            </Link>
            <Link href="#work" className="transition hover:text-white">
              Work
            </Link>
            <Link href="#process" className="transition hover:text-white">
              Process
            </Link>
            <Link href="#contact" className="transition hover:text-white">
              Contact
            </Link>
          </div>
          <Link
            href="#contact"
            className="rounded-full bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white ring-1 ring-white/20 transition hover:bg-white/20"
          >
            Start a project
          </Link>
        </nav>

        <div className="relative grid gap-12 lg:grid-cols-[3fr,2fr]">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-slate-200">
              Brand Studio · Digital Narrative
            </div>
            <h1 className="max-w-3xl text-pretty text-5xl font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl">
              We craft magnetic brands and experiences for founders with audacious visions.
            </h1>
            <p className="max-w-xl text-lg text-slate-300 sm:text-xl">
              Based in New York and building worldwide, Varen Creatives partners with
              venture-backed teams to articulate category-defining stories and launch
              digital experiences that perform on day one.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="#work"
                className="rounded-full bg-violet-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-500/40 transition hover:bg-violet-400"
              >
                View work
              </Link>
              <Link
                href="#services"
                className="rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white/80 transition hover:border-white/40 hover:text-white"
              >
                Explore services
              </Link>
            </div>
          </div>

          <div className="backdrop-panel relative flex flex-col justify-between gap-8 overflow-hidden rounded-3xl p-10">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(244,114,182,0.2),transparent),radial-gradient(circle_at_80%_30%,rgba(56,189,248,0.18),transparent)] opacity-80" />
            <div className="relative">
              <p className="text-sm uppercase tracking-[0.35em] text-slate-300/70">
                2024 Focus
              </p>
              <h2 className="mt-3 text-2xl font-semibold text-white">
                Venture launches, climate tech stories, AI product adoption.
              </h2>
            </div>
            <div className="relative grid grid-cols-2 gap-6 text-sm text-slate-200">
              {stats.map((item) => (
                <div key={item.label} className="rounded-2xl border border-white/10 p-4">
                  <p className="text-xs uppercase tracking-[0.24em] text-slate-400">
                    {item.label}
                  </p>
                  <p className="mt-1 text-lg font-semibold text-white">{item.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </header>

      <section className="relative border-y border-white/5 bg-white/5 py-10" aria-labelledby="client-marquee">
        <div className="mx-auto flex max-w-6xl items-center justify-between overflow-hidden px-6 sm:px-10 lg:px-16">
          <h2 id="client-marquee" className="text-xs uppercase tracking-[0.4em] text-slate-300">
            Trusted by founders from
          </h2>
          <div className="flex flex-1 items-center gap-12 overflow-hidden whitespace-nowrap text-sm text-slate-300/80">
            <div className="flex animate-[marquee_22s_linear_infinite] items-center gap-12">
              {marqueeClients.concat(marqueeClients).map((client, index) => (
                <span key={`${client}-${index}`} className="tracking-[0.2em] text-white/70">
                  {client}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="relative mx-auto max-w-6xl space-y-12 px-6 py-24 sm:px-10 lg:px-16">
        <div className="max-w-2xl space-y-4">
          <p className="text-xs uppercase tracking-[0.35em] text-violet-200/80">Services</p>
          <h2 className="text-4xl font-semibold text-white sm:text-5xl">
            Creative firepower for every chapter of your growth story.
          </h2>
          <p className="text-lg text-slate-300">
            We partner from first brief through rallying the launch team. Flexible pods blend
            strategy, design, motion, and code to deliver end-to-end production.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.title}
              className="group relative flex h-full flex-col rounded-3xl border border-white/10 bg-white/5 p-8 transition duration-300 hover:border-violet-400/60 hover:bg-white/10"
            >
              <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-violet-500/10 blur-2xl transition group-hover:bg-violet-500/25" />
              <h3 className="text-2xl font-semibold text-white">{service.title}</h3>
              <p className="mt-4 text-sm text-slate-300">{service.description}</p>
              <ul className="mt-6 space-y-3 text-sm text-slate-200">
                {service.items.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-1 inline-flex h-1.5 w-1.5 rounded-full bg-violet-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-8">
                <Link
                  href="#contact"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-violet-200 transition hover:text-white"
                >
                  Partner with us
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M4 12L12 4"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                    <path
                      d="M6.5 4H12V9.5"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="work" className="relative border-y border-white/5 bg-slate-900/40 py-24 backdrop-blur">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(79,70,229,0.18),transparent_55%),radial-gradient(circle_at_75%_65%,rgba(236,72,153,0.12),transparent_60%)]" />
        <div className="relative mx-auto max-w-6xl space-y-12 px-6 sm:px-10 lg:px-16">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl space-y-4">
              <p className="text-xs uppercase tracking-[0.35em] text-violet-200/80">Selected Work</p>
              <h2 className="text-4xl font-semibold text-white sm:text-5xl">
                Launch narratives engineered to unlock the next round.
              </h2>
            </div>
            <Link
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm font-semibold text-white/80 transition hover:border-white/40 hover:text-white"
            >
              Request case studies
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M4 12L12 4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <path
                  d="M6.5 4H12V9.5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            </Link>
          </div>

          <div className="grid gap-8 lg:grid-cols-3">
            {caseStudies.map((project) => (
              <article
                key={project.name}
                className="group relative flex flex-col gap-5 overflow-hidden rounded-3xl border border-white/10 bg-white/[0.07] p-6 transition hover:border-violet-300/60 hover:bg-white/10"
              >
                <div
                  className={`relative aspect-[4/3] overflow-hidden rounded-2xl bg-gradient-to-br ${project.gradient}`}
                >
                  <div className="absolute inset-0 flex items-end justify-between p-4">
                    <span className="text-xs uppercase tracking-[0.25em] text-white/70">
                      {project.name}
                    </span>
                    <span className="rounded-full bg-white/15 px-3 py-1 text-[11px] uppercase tracking-[0.3em] text-white/70">
                      Launch
                    </span>
                  </div>
                </div>
                <div className="space-y-3">
                  <p className="text-base text-slate-200">{project.tagline}</p>
                  <p className="text-sm font-semibold text-violet-200">{project.result}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="process" className="relative mx-auto max-w-6xl px-6 py-24 sm:px-10 lg:px-16">
        <div className="grid gap-16 lg:grid-cols-[1.2fr,1fr]">
          <div className="space-y-6">
            <p className="text-xs uppercase tracking-[0.35em] text-violet-200/80">Process</p>
            <h2 className="text-4xl font-semibold text-white sm:text-5xl">
              Designed to keep teams aligned and launches moving.
            </h2>
            <p className="text-lg text-slate-300">
              Weekly rituals, shared dashboards, and embedded enablement give leadership clear
              visibility while protecting time for deep creative work.
            </p>
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6 text-sm text-slate-200">
              <p className="font-semibold text-white">
                Not another agency, an embedded creative unit.
              </p>
              <p className="mt-2">
                We plug into the same tools you use, co-locate with your GTM team, and provide
                leadership with measurable progress checkpoints every Friday.
              </p>
            </div>
          </div>
          <div className="space-y-6">
            {process.map((step) => (
              <div
                key={step.phase}
                className="rounded-3xl border border-white/10 bg-white/5 p-6 transition hover:border-violet-300/50 hover:bg-white/10"
              >
                <p className="text-xs uppercase tracking-[0.3em] text-violet-200/80">{step.phase}</p>
                <h3 className="mt-3 text-2xl font-semibold text-white">{step.title}</h3>
                <p className="mt-3 text-sm text-slate-300">{step.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative border-y border-white/5 bg-white/5 py-24">
        <div className="mx-auto flex max-w-5xl flex-col gap-10 px-6 sm:px-10 lg:px-16">
          <div className="space-y-4">
            <p className="text-xs uppercase tracking-[0.35em] text-violet-200/80">Testimonials</p>
            <h2 className="text-4xl font-semibold text-white sm:text-5xl">
              Teams trust us when the next launch has to count.
            </h2>
          </div>
          <div className="grid gap-8 lg:grid-cols-2">
            {testimonials.map((testimonial) => (
              <blockquote
                key={testimonial.author}
                className="rounded-3xl border border-white/10 bg-white/5 p-8 text-sm text-slate-200"
              >
                <svg
                  width="32"
                  height="32"
                  viewBox="0 0 32 32"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="mb-5 text-violet-300"
                >
                  <path
                    d="M12.5 6.5C7.80558 8.2135 4.5 12.6495 4.5 17.75C4.5 21.2012 7.0371 24 10.125 24C12.4723 24 14.422 22.469 15.0625 20.3125C15.3844 19.24 15.5 18.1018 15.5 17V6.5H12.5ZM23 6.5C18.3056 8.2135 15 12.6495 15 17.75C15 21.2012 17.5371 24 20.625 24C22.9723 24 24.922 22.469 25.5625 20.3125C25.8844 19.24 26 18.1018 26 17V6.5H23Z"
                    fill="currentColor"
                  />
                </svg>
                <p className="text-lg text-white">{testimonial.quote}</p>
                <footer className="mt-6 text-sm font-semibold text-violet-200">
                  {testimonial.author}
                  <span className="ml-2 font-normal text-slate-400">· {testimonial.role}</span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <section
        id="contact"
        className="relative mx-auto max-w-5xl px-6 py-24 sm:px-10 lg:px-16"
      >
        <div className="relative overflow-hidden rounded-[2.5rem] border border-white/15 bg-gradient-to-br from-violet-600/50 via-indigo-600/40 to-slate-950/60 p-12 text-center shadow-2xl">
          <div className="absolute -right-24 top-20 h-64 w-64 rounded-full bg-sky-400/20 blur-3xl" />
          <h2 className="text-4xl font-semibold text-white sm:text-5xl">
            Ready to build the next category-defining story?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-slate-100/90">
            Share a few details about the launch timeline, milestones, and what success looks like.
            We respond within 48 hours with a tailored engagement plan.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-5 sm:flex-row">
            <Link
              href="mailto:hello@varencreatives.com"
              className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900 shadow-lg shadow-slate-900/20 transition hover:bg-slate-200"
            >
              hello@varencreatives.com
            </Link>
            <Link
              href="https://cal.com"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white/80 transition hover:border-white/50 hover:text-white"
            >
              Book chemistry call
            </Link>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/5 bg-black/60 py-12">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between sm:px-10 lg:px-16">
          <div className="flex items-center gap-3 text-slate-200">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-xs font-semibold text-white/80">
              VC
            </span>
            Varen Creatives © {new Date().getFullYear()}
          </div>
          <div className="flex gap-5">
            <Link href="https://instagram.com" className="transition hover:text-white">
              Instagram
            </Link>
            <Link href="https://linkedin.com" className="transition hover:text-white">
              LinkedIn
            </Link>
            <Link href="https://behance.net" className="transition hover:text-white">
              Behance
            </Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
