import Image from "next/image";
import Link from "next/link";
import SiteNav from "./components/SiteNav";

const links = [
  {
    label: "Substack",
    title: "Writing",
    href: "/passions/writing",
    detail: "Essays, notes, and half-formed thoughts I want to keep working on.",
  },
  {
    label: "Strava",
    title: "Training",
    href: "https://strava.app.link/CF5lABHpk4b",
    detail: "Runs, rides, routes, and whatever gets me outside.",
    external: true,
  },
];

const books = [
  {
    title: "Markets & Trading",
    author: "The World for Sale",
    review:
      "A running archive of commodity markets, trading books, and the machinery behind civilization.",
  },
  {
    title: "Fiction",
    author: "Lonesome Dove",
    review:
      "Books on grief, loyalty, ambition, and the before-and-after moments that change a life.",
  },
  {
    title: "Life & Systems",
    author: "Meditations",
    review:
      "Notes on discipline, health, institutions, and becoming a steadier version of myself.",
  },
];

const experiences = [
  {
    organization: "ExxonMobil",
    location: "Houston, Texas",
    role: "Trading Intern, Software Development / Crude & Power Analytics",
    dates: "Summer 2026",
    highlights: [
      "Developing software tools and workflow improvements for crude trading analytics, market monitoring, and data organization.",
      "Supporting crude trading teams with technical projects that improve speed, visibility, and usability of market information.",
      "Collaborating across trading, analytics, and technology to translate commercial needs into practical technical solutions.",
    ],
  },
  {
    organization: "Shell Trading",
    location: "Houston, Texas",
    role: "Trading Floor Intern",
    dates: "January 2026 - May 2026",
    highlights: [
      "Built understanding of pricing, supply-demand fundamentals, and market positioning across power and environmental markets.",
      "Supported research and market analysis related to PJM power, renewable energy credits, and broader commercial trading strategies.",
      "Produced market commentary and trade idea analysis to communicate commercial insights clearly and quickly.",
    ],
  },
  {
    organization:
      "Adam C. Sinn '00 Center for Investment Management, Texas A&M University",
    location: "College Station, Texas",
    role: "Student Assistant / Teaching Assistant",
    dates: "August 2025 - Present",
    highlights: [
      "Support high-impact finance programs, student investment initiatives, and departmental operations.",
      "Coordinate Finance Department events for students, faculty, alumni, and industry guests.",
      "Meet with students to discuss finance program opportunities, recruiting pathways, and investment organizations.",
    ],
  },
  {
    organization: "Adam C. Sinn '00 Student Investment Fund / Hedge Fund Class",
    location: "College Station, Texas",
    role: "Chief Strategy Officer, Commodities / Former Chief Operating Officer",
    dates: "Spring 2025 - Present",
    highlights: [
      "Guide commodities market research, trade idea development, and strategic direction across energy and metals themes.",
      "Developed trade ideas across metals, crude oil, and power markets with emphasis on fundamentals, geopolitical risk, physical constraints, and positioning.",
      "Built metals research around silver, rare earths, domestic supply chains, and strategic mineral security.",
    ],
  },
  {
    organization: "Aggie Scholars of Finance",
    location: "College Station, Texas",
    role: "Vice President of Operations & Leadership Development",
    dates: "June 2024 - December 2025",
    highlights: [
      "Oversaw internal operations and leadership development initiatives supporting organizational growth and professional programming.",
      "Helped coordinate finance-focused events and speaker sessions connecting members with industry professionals.",
      "Mentored younger students interested in finance, investing, and recruiting pathways.",
    ],
  },
  {
    organization: "Aggie Engagement Center",
    location: "College Station, Texas",
    role: "Student Ambassador",
    dates: "February 2024 - May 2024",
    highlights: [
      "Contacted 1,000+ former Texas A&M students on behalf of The Association of Former Students.",
      "Provided institutional updates, secured $5,000 in donations, and maintained accurate alumni contact information.",
    ],
  },
  {
    organization: "Trading, Risk & Investment Program (TRIP)",
    location: "College Station, Texas",
    role: "Group XVII Member",
    dates: "November 2023 - Present",
    highlights: [
      "Selected for a multi-year program focused on physical and financial commodity trading, risk management, market analysis, and energy-sector internship placement.",
      "Built knowledge of crude, power, metals, and environmental markets through simulations, market research, professional development, and industry engagement.",
      "Pursued independent research in rare earth supply chains, silver market dislocations, and U.S. strategic mineral development.",
    ],
  },
  {
    organization: "Sky High for Kids",
    location: "Houston, Texas",
    role: "Activity Committee Member, Ladies Who Brunch / Clay Shoot Fundraising Initiatives",
    dates: "June 2023 - Present",
    highlights: [
      "Support fundraising and donor engagement initiatives benefiting pediatric cancer research and patient comfort programs.",
      "Help organize and promote fundraising events by engaging community members, donors, and energy industry professionals.",
      "Previously led a campaign that raised $20,000 in support of children with life-threatening conditions.",
    ],
  },
  {
    organization: "Northwestern Mutual",
    location: "Spring, Texas",
    role: "Summer Finance Intern",
    dates: "June 2023 - August 2023",
    highlights: [
      "Shadowed senior advisors in meetings with 10 clients, observing financial security assessment and tailored planning.",
      "Assisted in reviewing strategies related to portfolio growth, risk management, and personalized financial planning.",
    ],
  },
  {
    organization: "International Affairs Conference",
    location: "College Station, Texas",
    role: "Delegate",
    dates: "February 2023",
    highlights: [
      "Represented assigned country and policy interests in diplomacy, treaty-building, and international conflict simulations.",
      "Collaborated with teams to negotiate terms, build coalitions, and advance strategic objectives under time-sensitive conditions.",
    ],
  },
  {
    organization: "MACK Ranch Farm Stays",
    location: "Bedias, Texas",
    role: "Manager, Short-Term Rental Host",
    dates: "August 2020 - Present",
    highlights: [
      "Launched and executed a business plan for a short-term rental operation, overseeing renovation of three cabins over three years.",
      "Partnered with 6+ local businesses to promote local products, enhance guest experience, and drive additional revenue.",
    ],
  },
];

const skills = [
  "Commodity market research",
  "Crude, power, metals, and environmental markets",
  "Trade idea analysis",
  "Market commentary",
  "Risk management",
  "Supply-demand fundamentals",
  "Financial planning",
  "Portfolio growth analysis",
  "Event operations",
  "Fundraising and donor engagement",
  "Student mentorship",
  "English fluency",
  "Intermediate French",
];

const interests = [
  "Substack writing",
  "Metals and commodity markets",
  "Energy security",
  "Geopolitics and history",
  "Alpine skiing",
  "Water sports",
  "Endurance training",
  "Running 5Ks under 25 minutes",
  "90s alternative rock",
];

const places = [
  "England",
  "France",
  "Spain",
  "Italy",
  "Poland",
  "Thailand",
  "Australia",
  "New Zealand",
  "Canada",
  "Mexico",
  "Belgium",
  "China",
  "Singapore",
];

const nationalities = ["Australian", "British", "American"];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f8fbf4] text-[#153224]">
      <section className="relative isolate min-h-screen overflow-hidden">
        <Image
          src="/beekeeper.jpg"
          alt="Caitlin in beekeeping gear"
          width={1920}
          height={1080}
          priority
          className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#0e2419]/70 via-[#153224]/35 to-[#f8fbf4]" />

        <div className="mx-auto grid min-h-screen w-full max-w-6xl grid-cols-1 gap-10 px-6 py-8 sm:px-8 lg:grid-cols-[0.82fr_1.18fr] lg:px-10">
          <aside className="flex items-center lg:justify-start">
            <div className="w-full max-w-xs overflow-hidden rounded-md border border-white/25 bg-white/95 shadow-sm backdrop-blur sm:max-w-sm">
              <Image
                src="/headshotcaitlin.jpg"
                alt="Headshot of Caitlin Lanigan"
                width={1600}
                height={2400}
                priority
                className="aspect-[4/5] w-full object-cover object-center"
              />
              <div className="grid grid-cols-2 divide-x divide-[#d7e8dc] border-t border-[#d7e8dc]">
                <div className="p-5">
                  <p className="text-3xl font-semibold text-[#153224]">13</p>
                  <p className="mt-1 text-sm text-[#5d7466]">
                    countries listed
                  </p>
                </div>
                <div className="p-5">
                  <p className="text-3xl font-semibold text-[#153224]">3</p>
                  <p className="mt-1 text-sm text-[#5d7466]">reading notes</p>
                </div>
              </div>
            </div>
          </aside>

          <div className="flex flex-col justify-between gap-10">
          <SiteNav tone="light" />

          <div id="top" className="max-w-3xl py-6 lg:py-12">
            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.18em] text-white/80">
              Texas A&M finance | Commodity markets | Energy
            </p>
            <h1 className="text-5xl font-semibold leading-[1.02] text-white sm:text-6xl lg:text-7xl">
              Caitlin Lanigan
            </h1>
            <p className="mt-6 max-w-2xl text-xl leading-8 text-white/90 sm:text-2xl sm:leading-9">
              I am interested in trading, energy, metals, and the systems behind
              the markets. This is where I keep my work, writing, books, and
              travel notes.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                className="rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#153224] shadow-sm transition hover:bg-[#eef5e8]"
                href="/experience"
              >
                Experience
              </a>
              <a
                className="rounded-full border border-white/50 px-5 py-3 text-sm font-semibold text-white transition hover:border-white"
                href="/passions"
              >
                Passions
              </a>
            </div>
          </div>

          <section
            id="writing"
            aria-labelledby="writing-title"
            className="grid gap-3 border-t border-white/25 pt-5 sm:grid-cols-2"
          >
            {links.map((link) => {
              const card = (
                <>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#2f7b4e]">
                    {link.label}
                  </p>
                  <h2
                    id={
                      link.label === "Substack" ? "writing-title" : undefined
                    }
                    className="mt-3 text-xl font-semibold text-[#153224]"
                  >
                    {link.title}
                  </h2>
                  <p className="mt-3 text-sm leading-6 text-[#5d7466]">
                    {link.detail}
                  </p>
                  <span className="mt-5 inline-flex text-sm font-semibold text-[#1f7a45]">
                    Open
                  </span>
                </>
              );

              if (link.external) {
                return (
                  <a
                    key={link.label}
                    className="group rounded-md border border-white/20 bg-white/90 p-5 shadow-sm backdrop-blur transition hover:bg-white"
                    href={link.href}
                    rel="noreferrer"
                    target="_blank"
                  >
                    {card}
                  </a>
                );
              }

              return (
                <Link
                  key={link.label}
                  className="group rounded-md border border-white/20 bg-white/90 p-5 shadow-sm backdrop-blur transition hover:bg-white"
                  href={link.href}
                >
                  {card}
                </Link>
              );
            })}
          </section>
        </div>

        </div>
      </section>

      <section
        id="experience"
        aria-labelledby="experience-title"
        className="border-y border-[#dbe8dc] bg-white px-6 py-16 sm:px-8 lg:px-10"
      >
        <div className="mx-auto max-w-6xl">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#2f7b4e]">
              Experience
            </p>
            <h2
              id="experience-title"
              className="mt-3 text-3xl font-semibold text-[#0e2419] sm:text-4xl"
            >
              Work and leadership
            </h2>
            <p className="mt-4 text-base leading-7 text-[#496553]">
              Most recent first.
            </p>
          </div>

          <div className="mt-10 divide-y divide-[#dbe8dc] border-y border-[#dbe8dc]">
            {experiences.map((experience) => (
              <article
                key={`${experience.organization}-${experience.role}`}
                className="grid gap-5 bg-white py-6 md:grid-cols-[0.72fr_1.28fr]"
              >
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#2f7b4e]">
                    {experience.dates}
                  </p>
                  <h3 className="mt-3 text-xl font-semibold text-[#153224]">
                    {experience.organization}
                  </h3>
                  <p className="mt-2 text-base font-semibold text-[#496553]">
                    {experience.role}
                  </p>
                  <p className="mt-1 text-sm text-[#6b8174]">
                    {experience.location}
                  </p>
                </div>
                <ul className="space-y-3 text-sm leading-6 text-[#5d7466] sm:text-base sm:leading-7">
                  {experience.highlights.map((highlight) => (
                    <li key={highlight} className="flex gap-3">
                      <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2f7b4e]" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="skills"
        aria-labelledby="skills-title"
        className="px-6 py-16 sm:px-8 lg:px-10"
      >
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#2f7b4e]">
              Skills and interests
            </p>
            <h2
              id="skills-title"
              className="mt-3 text-3xl font-semibold text-[#0e2419] sm:text-4xl"
            >
              What I work on and what I like
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <h3 className="text-lg font-semibold text-[#153224]">Skills</h3>
              <div className="mt-4 flex flex-wrap gap-3">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-[#b7d6bf] bg-white px-4 py-2 text-sm font-medium text-[#153224]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-[#153224]">
                Interests
              </h3>
              <div className="mt-4 flex flex-wrap gap-3">
                {interests.map((interest) => (
                  <span
                    key={interest}
                    className="rounded-full border border-[#b7d6bf] bg-white px-4 py-2 text-sm font-medium text-[#153224]"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="books"
        aria-labelledby="books-title"
        className="border-y border-[#dbe8dc] bg-white px-6 py-16 sm:px-8 lg:px-10"
      >
        <div className="mx-auto max-w-6xl">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#2f7b4e]">
              Books
            </p>
            <h2
              id="books-title"
              className="mt-3 text-3xl font-semibold text-[#0e2419] sm:text-4xl"
            >
              Bookshelf
            </h2>
            <p className="mt-4 text-base leading-7 text-[#496553]">
              A personal archive of the books shaping how I think about
              markets, metals, health, grief, ambition, and systems.
            </p>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {books.map((book) => (
              <article
                key={book.title}
                className="rounded-md border border-[#dbe8dc] bg-[#f8fbf4] p-5"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#2f7b4e]">
                  {book.title}
                </p>
                <h3 className="mt-4 text-xl font-semibold text-[#153224]">
                  {book.author}
                </h3>
                <p className="mt-3 text-base leading-7 text-[#5d7466]">
                  {book.review}
                </p>
              </article>
            ))}
          </div>
          <Link
            className="mt-8 inline-flex rounded-full bg-[#153224] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#2f7b4e]"
            href="/passions/books"
          >
            Open the bookshelf
          </Link>
        </div>
      </section>

      <section
        id="places"
        aria-labelledby="places-title"
        className="px-6 py-16 sm:px-8 lg:px-10"
      >
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#2f7b4e]">
              Travel
            </p>
            <h2
              id="places-title"
              className="mt-3 text-3xl font-semibold text-[#0e2419] sm:text-4xl"
            >
              Places I have been
            </h2>
            <p className="mt-4 text-base leading-7 text-[#496553]">
              A running list for now. I want this section to eventually hold
              photos, favorite routes, and notes from each place.
            </p>
            <div className="mt-8 overflow-hidden rounded-md border border-[#dbe8dc] bg-white shadow-sm">
              <Image
                src="/sky.jpg"
                alt="Open sky landscape during travel"
                width={4284}
                height={5712}
                className="aspect-video w-full object-cover object-center"
              />
            </div>
          </div>
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-[#153224]">
                Nationalities
              </h3>
              <div className="mt-4 flex flex-wrap gap-3">
                {nationalities.map((nationality) => (
                  <span
                    key={nationality}
                    className="rounded-full border border-[#b7d6bf] bg-white px-4 py-2 text-sm font-medium text-[#153224]"
                  >
                    {nationality}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-[#153224]">
                Places traveled
              </h3>
              <div className="mt-4 flex flex-wrap gap-3">
                {places.map((place) => (
                  <span
                    key={place}
                    className="rounded-full border border-[#b7d6bf] bg-white px-4 py-2 text-sm font-medium text-[#153224]"
                  >
                    {place}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
