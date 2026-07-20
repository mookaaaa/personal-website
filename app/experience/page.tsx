import PageHeader from "../components/PageHeader";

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
    organization: "Titans of Investing",
    location: "College Station, Texas",
    role: "Titan Group XXXIX",
    dates: "January 2025 - Present",
    highlights: [
      "Selected for a leadership-focused investing program centered on global markets, ethics, business cycles, and long-term value creation.",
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
    organization: "Texas A&M Triathlon Team",
    location: "College Station, Texas",
    role: "Member / Athlete",
    dates: "April 2024 - Present",
    highlights: [
      "Balanced endurance training with academics, internships, leadership roles, and student investment responsibilities, demonstrating discipline and resilience.",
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
    organization: "Aggie Swim Club",
    location: "College Station, Texas / USA",
    role: "Swim Coach",
    dates: "January 2023 - Present",
    highlights: [
      "Developed and implemented training programs focused on improving technique, stroke placement, speed, and style.",
      "Wrote and structured practices for ages 3-15.",
    ],
  },
  {
    organization: "Gilbert Leadership Conference",
    location: "College Station, Texas / USA",
    role: "Delegate",
    dates: "August 2022",
    highlights: [
      "Prepared for an end-of-semester leadership conference in Dallas through leadership development, service, and peer networking.",
      "Built leadership qualities through involvement, character, service, and interaction with peers and mentors.",
    ],
  },
  {
    organization: "The Woodlands Swim Team",
    location: "Spring, Texas / USA",
    role: "Swim Coach",
    dates: "January 2022 - August 2022",
    highlights: [
      "Developed and implemented training programs focused on improving technique, stroke placement, speed, and style.",
      "Supervised class participants and enforced safety rules and regulations to prevent injury.",
      "Coordinated and taught swimming lessons to children aged 3 to 15 years.",
    ],
  },
  {
    organization: "Hand Me Up Shop",
    location: "Spring, Texas / USA",
    role: "Salesfloor Assistant",
    dates: "2021 & 2022",
    highlights: [
      "Created a welcoming environment for customers during their shopping experience.",
      "Assisted in sorting and displaying clothes and items on the salesfloor.",
    ],
  },
  {
    organization: "Kumon Math and Reading Center",
    location: "Spring, Texas / USA",
    role: "Tutor",
    dates: "March 2020 - August 2022",
    highlights: [
      "Worked and instructed students aged 3-16 with various math and reading assignments from basic math through calculus.",
      "Managed student profiles and books in a timely and organized manner.",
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

export default function ExperiencePage() {
  return (
    <main className="min-h-screen bg-[#f8fbf4] text-[#153224]">
      <PageHeader
        eyebrow="Professional background"
        title="Experience"
        intro="A concise list of the work, leadership, and project experiences that have shaped my direction."
      />

      <section className="border-t border-[#dbe8dc] bg-white px-6 py-14 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-6xl divide-y divide-[#dbe8dc] border-y border-[#dbe8dc]">
          {experiences.map((experience) => (
            <article
              key={`${experience.organization}-${experience.role}`}
              className="grid gap-5 bg-white py-6 md:grid-cols-[0.72fr_1.28fr]"
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#2f7b4e]">
                  {experience.dates}
                </p>
                <h2 className="mt-3 text-xl font-semibold text-[#153224]">
                  {experience.organization}
                </h2>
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
      </section>
    </main>
  );
}
