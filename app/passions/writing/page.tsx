import Image from "next/image";
import Link from "next/link";
import SiteNav from "../../components/SiteNav";

const substackWelcomeUrl =
  "https://substack.com/@c8st8ks/note/p-189088392?utm_source=notes-share-action&r=3lqq2u";
const energyWondersUrl =
  "https://c8st8ks.substack.com/p/introducing-the-energy-wonders-of";

const outsideEssays = [
  {
    title: "Silver: Monetary Metal, Industrial Input, and Market Signal",
    category: "Metals / Markets",
    format: "Research Paper",
    description:
      "A paper exploring silver's role across precious metals, industrial demand, monetary psychology, and market structure.",
    relatedBook: "Mastering Gold and Silver Markets",
    relatedHref: "/passions/books#mastering-gold-and-silver-markets",
    button: "Read paper",
    href: "/papers/silver-analysis.pdf",
  },
  {
    title: "Rare Earths and the New Resource Nationalism",
    category: "Metals / Geopolitics",
    format: "Research Paper",
    description:
      "A paper on critical minerals, supply chains, industrial policy, and why rare earths are becoming a strategic power issue.",
    relatedBook: "Power Metal",
    relatedHref: "/passions/books#power-metal",
    button: "Read paper",
    href: "/papers/swarf-paper.docx",
  },
  {
    title: "Groupthink: How Smart Groups Make Bad Decisions",
    category: "Psychology / Leadership / Decision-Making",
    format: "Paper",
    description:
      "A paper exploring how capable groups can still make poor decisions when consensus, hierarchy, pressure, or fear of dissent override independent thinking.",
    relatedBook: "Groupthink",
    relatedHref: "/passions/books#groupthink",
    button: "Read paper",
    href: "/papers/groupthink-paper.pdf",
  },
  {
    title: "The Real Anthony Fauci: Institutions, Trust, and Public Health Power",
    category: "Health / Institutions",
    format: "Critical Reflection",
    description:
      "A critical reflection on institutional trust, media narratives, public health authority, and how people decide who to believe.",
    relatedBook: "The Real Anthony Fauci",
    relatedHref: "/passions/books#the-real-anthony-fauci",
    button: "Read reflection",
    href: "/papers/rfk.pdf",
  },
];

export default function WritingPage() {
  return (
    <main className="min-h-screen bg-[#f8fbf4] text-[#153224]">
      <header className="mx-auto max-w-6xl px-6 py-8 sm:px-8 lg:px-10">
        <SiteNav />
        <div className="grid gap-10 py-20 sm:py-28 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#2f7b4e]">
              Essays and notes
            </p>
            <h1 className="mt-5 text-6xl font-semibold leading-none text-[#0e2419] sm:text-7xl lg:text-8xl">
              Writing
            </h1>
            <p className="mt-8 max-w-3xl text-xl leading-9 text-[#496553] sm:text-2xl sm:leading-10">
              Writing has always been one of the ways I make sense of things.
              This page is a home for my essays, market notes, research papers,
              and longer-form thoughts - from Substack pieces to class projects
              to personal essays still becoming something bigger.
            </p>
          </div>
          <div className="overflow-hidden rounded-md border border-[#dbe8dc] bg-white shadow-sm">
            <Image
              src="/aggie-ring.jpg"
              alt="Caitlin showing her Aggie ring outside Kyle Field"
              width={1170}
              height={2048}
              className="aspect-[4/5] w-full object-cover object-center"
              priority
            />
          </div>
        </div>
      </header>

      <section
        aria-labelledby="substack-title"
        className="border-y border-[#dbe8dc] bg-white px-6 py-12 sm:px-8 lg:px-10"
      >
        <div className="mx-auto grid max-w-6xl overflow-hidden rounded-md border border-[#dbe8dc] bg-[#f8fbf4] shadow-sm lg:grid-cols-[0.92fr_1.08fr]">
          <div className="flex min-h-[360px] items-center justify-center bg-[#ff6719] p-8 text-white">
            <div className="w-full max-w-sm overflow-hidden rounded-md border border-white/35 bg-white p-4 text-center shadow-sm">
              <Image
                src="/cegl-seagull-logo.png"
                alt="CEGL seagull logo holding fries"
                width={760}
                height={760}
                className="aspect-square w-full object-contain"
                priority
              />
            </div>
          </div>
          <div className="p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#2f7b4e]">
              Featured Substack
            </p>
            <h2
              id="substack-title"
              className="mt-4 text-4xl font-semibold text-[#0e2419]"
            >
              Caits Takes (C8s T8ks)
            </h2>
            <p className="mt-3 text-lg font-semibold text-[#496553]">
              Essays, market notes, personal reflections, and recurring series.
            </p>
            <p className="mt-5 text-base leading-7 text-[#5d7466] sm:text-lg sm:leading-8">
              Caits Takes, also known as C8s T8ks, is where most of my
              public writing lives. CEGL, pronounced sea-gull, are my initials:
              market thoughts, personal essays, and whatever idea is currently
              taking up too much space in my brain.
            </p>
            <a
              className="mt-7 inline-flex rounded-full bg-[#153224] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#2f7b4e]"
              href={substackWelcomeUrl}
              rel="noreferrer"
              target="_blank"
            >
              Read my welcome note
            </a>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="featured-series-title"
        className="mx-auto max-w-6xl px-6 py-12 sm:px-8 lg:px-10"
      >
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#2f7b4e]">
          Featured Series
        </p>
        <div className="mt-6 rounded-md border border-[#dbe8dc] bg-white p-8 shadow-sm">
          <h2
            id="featured-series-title"
            className="text-3xl font-semibold text-[#0e2419] sm:text-4xl"
          >
            Energy Wonders of the World
          </h2>
          <p className="mt-5 max-w-3xl text-base leading-7 text-[#5d7466] sm:text-lg sm:leading-8">
            A recurring series exploring the physical systems, industrial
            achievements, and energy infrastructure that quietly hold
            civilization together. Each piece looks at an energy wonder through
            scale, scarcity, resilience, ingenuity, externalities, and long-term
            civilizational impact.
          </p>
          <a
            className="mt-7 inline-flex rounded-full border border-[#b7d6bf] px-5 py-3 text-sm font-semibold text-[#153224] transition hover:border-[#153224]"
            href={energyWondersUrl}
            rel="noreferrer"
            target="_blank"
          >
            Read the series
          </a>
        </div>
      </section>

      <section
        aria-labelledby="outside-substack-title"
        className="mx-auto max-w-6xl px-6 py-12 sm:px-8 lg:px-10"
      >
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#2f7b4e]">
            Essays Outside of Substack
          </p>
          <h2
            id="outside-substack-title"
            className="mt-3 text-3xl font-semibold text-[#0e2419] sm:text-4xl"
          >
            Essays Outside of Substack
          </h2>
          <p className="mt-4 text-base leading-7 text-[#496553]">
            Not everything I write starts as a Substack post. Some pieces begin
            as research papers, class projects, market write-ups, or personal
            essays that live outside the main feed. This section is for the
            longer work I still want to keep connected to my broader writing
            archive.
          </p>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {outsideEssays.map((piece) => (
            <article
              key={piece.title}
              className="flex min-h-[360px] flex-col rounded-md border border-[#dbe8dc] bg-white p-6 shadow-sm"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#2f7b4e]">
                  {piece.category}
                </p>
                <span className="rounded-full border border-[#b7d6bf] bg-[#eef5e8] px-3 py-1 text-xs font-semibold uppercase tracking-[0.1em] text-[#2f7b4e]">
                  {piece.format}
                </span>
              </div>
              <h3 className="mt-5 text-2xl font-semibold leading-tight text-[#0e2419]">
                {piece.title}
              </h3>
              <p className="mt-5 text-base leading-7 text-[#5d7466]">
                {piece.description}
              </p>
              <Link
                className="mt-5 text-sm font-semibold text-[#1f7a45] transition hover:text-[#153224]"
                href={piece.relatedHref}
              >
                Related book: {piece.relatedBook}
              </Link>
              <div className="mt-auto pt-6">
                <a
                  className="inline-flex rounded-full bg-[#153224] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#2f7b4e]"
                  href={piece.href}
                >
                  {piece.button}
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 border-t border-[#dbe8dc] pt-8">
          <Link
            className="text-sm font-semibold text-[#496553] transition hover:text-[#153224]"
            href="/passions/books"
          >
            Browse the books behind the writing
          </Link>
        </div>
      </section>
    </main>
  );
}
