import Image from "next/image";

const technicalSkills = [
  "VS Code",
  "Workflow automation",
  "Market monitoring tools",
  "Data organization",
  "Microsoft Excel",
  "PowerPoint",
  "Zema",
  "Snowflake",
  "Databricks",
];

const personalInterests = [
  "Substack writing",
  "Metals and physical commodity markets",
  "Geopolitics and history",
  "Alpine skiing",
  "Water safety instruction",
  "Endurance training",
  "Livestock farming",
  "Beekeeping",
  "Welding",
  "Independent travel to remote and culturally significant places",
  "90s/2000s alternative rock",
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f8fbf4] text-[#153224]">
      <section className="relative isolate min-h-screen overflow-hidden">
        <Image
          src="/skydivingbk.jpg"
          alt="Caitlin Lanigan in a skydiving setting"
          width={1920}
          height={1080}
          priority
          className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#0e2419]/70 via-[#153224]/35 to-[#f8fbf4]" />

        <div className="mx-auto flex min-h-screen w-full max-w-6xl flex-col justify-between px-6 py-8 sm:px-8 lg:px-10">
          <nav
            aria-label="Primary"
            className="flex flex-wrap items-center justify-end gap-4 text-sm font-medium text-white/90"
          >
            <a className="hover:text-white" href="/story">
              Story
            </a>
            <a className="hover:text-white" href="/experience">
              Experience
            </a>
            <a className="hover:text-white" href="/passions">
              Passions
            </a>
            <a className="hover:text-white" href="/contact">
              Contact
            </a>
          </nav>

          <div id="top" className="max-w-4xl py-6 lg:py-12">
            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.18em] text-white/80">
              Texas A&M Finance
            </p>
            <h1 className="max-w-[16ch] whitespace-nowrap text-4xl font-semibold leading-[1.02] text-white sm:text-5xl lg:text-6xl">
              Caitlin Eileen Gwynne Lanigan
            </h1>
            <p className="mt-8 max-w-2xl text-lg leading-8 text-white/90">
              A commodities enthusiast, energy obsessive, and increasingly competent coder. This is where I keep my market work, writing, reading, and notes from wherever curiosity takes me.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                className="rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#153224] shadow-sm transition hover:bg-[#eef5e8]"
                href="/story"
              >
                Read my story
              </a>
              <a
                className="rounded-full border border-white/50 px-5 py-3 text-sm font-semibold text-white transition hover:border-white"
                href="/experience"
              >
                View experience
              </a>
            </div>
          </div>
        </div>
      </section>

      <section
        id="skills"
        aria-labelledby="skills-title"
        className="px-6 py-16 sm:px-8 lg:px-10"
      >
        <div className="mx-auto max-w-6xl">
          <div className="rounded-md border border-[#dbe8dc] bg-white p-8 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#2f7b4e]">
              Skills and interests
            </p>
            <h2
              id="skills-title"
              className="mt-3 text-3xl font-semibold text-[#0e2419] sm:text-4xl"
            >
              What I work on and what I care about
            </h2>
            <div className="mt-8 grid gap-8 lg:grid-cols-2">
              <div>
                <h3 className="text-lg font-semibold text-[#153224]">Technical</h3>
                <ul className="mt-4 space-y-3 text-base leading-7 text-[#5d7466]">
                  {technicalSkills.map((skill) => (
                    <li key={skill} className="flex gap-3">
                      <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2f7b4e]" />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-[#153224]">
                  Personal
                </h3>
                <ul className="mt-4 space-y-3 text-base leading-7 text-[#5d7466]">
                  {personalInterests.map((interest) => (
                    <li key={interest} className="flex gap-3">
                      <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2f7b4e]" />
                      <span>{interest}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
