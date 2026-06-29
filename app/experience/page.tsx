import PageHeader from "../components/PageHeader";

const sections = [
  {
    title: "Education",
    items: [
      "Texas A&M University finance, with a focus on markets, commodities, leadership, and applied investment work.",
      "Trading, Risk & Investment Program member, building a foundation in physical and financial commodity markets.",
    ],
  },
  {
    title: "Work experience",
    items: [
      "ExxonMobil trading intern focused on software development, crude and power analytics, market monitoring, and workflow improvements.",
      "Shell Trading floor intern supporting PJM power, environmental markets, commercial research, and market commentary.",
      "Northwestern Mutual summer finance intern with exposure to client planning, portfolio growth, and risk conversations.",
    ],
  },
  {
    title: "Leadership",
    items: [
      "Chief Strategy Officer, Commodities for the Adam C. Sinn '00 Student Investment Fund / Hedge Fund Class.",
      "Vice President of Operations & Leadership Development for Aggie Scholars of Finance.",
      "Student Assistant / Teaching Assistant for the Adam C. Sinn '00 Center for Investment Management.",
    ],
  },
  {
    title: "Finance / trading / commodities",
    items: [
      "Research interests include crude, power, metals, environmental markets, supply-demand fundamentals, and geopolitical risk.",
      "Selected work has focused on silver, rare earths, domestic supply chains, and strategic mineral security.",
    ],
  },
  {
    title: "Projects",
    items: [
      "Built and supported tools for market information, data organization, and trading analytics workflows.",
      "Managed MACK Ranch Farm Stays, including renovation, guest experience, partnerships, and small-business operations.",
    ],
  },
  {
    title: "Research or selected work",
    items: [
      "Commodities research across metals, crude oil, power markets, and industrial policy.",
      "Market commentary and trade idea analysis designed to communicate commercial insight clearly and quickly.",
    ],
  },
];

const selectedResearch = [
  {
    title: "Silver: Monetary Metal, Industrial Input, and Market Signal",
    category: "Metals / Markets",
    href: "/papers/silver-analysis.pdf",
  },
  {
    title: "Rare Earths and the New Resource Nationalism",
    category: "Metals / Geopolitics",
    href: "/papers/swarf-paper.docx",
  },
  {
    title: "Groupthink: How Smart Groups Make Bad Decisions",
    category: "Leadership / Decision-Making",
    href: "/papers/groupthink-paper.pdf",
  },
];

export default function ExperiencePage() {
  return (
    <main className="min-h-screen bg-[#f8fbf4] text-[#153224]">
      <PageHeader
        eyebrow="Professional background"
        title="Experience"
        intro="A polished view of my academic, professional, and leadership background - still personal, but more focused on the work, research, teams, and markets that have shaped my direction."
      />

      <section className="border-t border-[#dbe8dc] bg-white px-6 py-14 sm:px-8 lg:px-10">
        <div className="mx-auto grid max-w-6xl gap-5 md:grid-cols-2">
          {sections.map((section) => (
            <article
              key={section.title}
              className="rounded-md border border-[#dbe8dc] bg-[#f8fbf4] p-6 shadow-sm"
            >
              <h2 className="text-2xl font-semibold text-[#0e2419]">
                {section.title}
              </h2>
              <ul className="mt-5 space-y-3 text-base leading-7 text-[#5d7466]">
                {section.items.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2f7b4e]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section
        aria-labelledby="selected-research-title"
        className="px-6 py-14 sm:px-8 lg:px-10"
      >
        <div className="mx-auto max-w-6xl">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#2f7b4e]">
              Selected Research
            </p>
            <h2
              id="selected-research-title"
              className="mt-3 text-3xl font-semibold text-[#0e2419] sm:text-4xl"
            >
              Research tied to markets, commodities, and leadership
            </h2>
            <p className="mt-4 text-base leading-7 text-[#496553]">
              A short professional shortlist of papers that strengthen my
              finance, commodities, markets, leadership, and research profile.
            </p>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {selectedResearch.map((paper) => (
              <article
                key={paper.title}
                className="flex min-h-[220px] flex-col rounded-md border border-[#dbe8dc] bg-white p-6 shadow-sm"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#2f7b4e]">
                  {paper.category}
                </p>
                <h3 className="mt-5 text-2xl font-semibold leading-tight text-[#0e2419]">
                  {paper.title}
                </h3>
                <a
                  className="mt-auto pt-6 text-sm font-semibold text-[#1f7a45] transition hover:text-[#153224]"
                  href={paper.href}
                >
                  Paper link placeholder
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
