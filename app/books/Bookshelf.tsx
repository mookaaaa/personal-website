"use client";

import { useMemo, useState } from "react";

type Book = {
  slug: string;
  title: string;
  author: string;
  category: string;
  filter: string;
  rating: number | null;
  ratingLabel: string;
  importance: number;
  recency: number;
  note: string;
  badges?: string[];
  action?: {
    label: string;
    href: string;
  };
};

const filters = [
  "All",
  "Markets",
  "Metals",
  "Finance",
  "Fiction",
  "Philosophy",
  "Health",
  "Life",
  "Leadership",
  "Papers Available",
];

const sortOptions = [
  "Highest rated",
  "Most recent",
  "Most personally important",
  "By category",
  "Papers available",
];

const books: Book[] = [
  {
    slug: "the-world-for-sale",
    title: "The World for Sale",
    author: "Javier Blas and Jack Farchy",
    category: "Markets & Trading",
    filter: "Markets",
    rating: 10,
    ratingLabel: "10/10",
    importance: 10,
    recency: 18,
    note: "This book feels like required reading for anyone who wants to understand how the world actually moves: oil, metals, grain, sanctions, ships, terminals, and men with terrifyingly high risk tolerance. I read it during my trading-world era, and it made commodities feel less like a market and more like the backstage machinery of civilization.",
  },
  {
    slug: "metal-men",
    title: "Metal Men",
    author: "A. Craig Copetas",
    category: "Markets & Trading",
    filter: "Markets",
    rating: 9,
    ratingLabel: "9/10",
    importance: 8,
    recency: 17,
    note: "This is the kind of book that makes commodity trading feel like a mix of empire, crime novel, and global logistics exam. I liked it because it captures the old-school trader archetype: brilliant, morally complicated, aggressive, and operating in the gray areas where money, law, and power start overlapping.",
  },
  {
    slug: "hedge-hogs",
    title: "Hedge Hogs",
    author: "Barbara T. Dreyfuss",
    category: "Markets & Trading",
    filter: "Markets",
    rating: 9,
    ratingLabel: "9/10",
    importance: 8,
    recency: 16,
    note: "This one scratched the exact part of my brain that loves markets, ego, weather risk, and catastrophic position sizing. The Amaranth story is basically a reminder that being smart is not the same thing as being solvent.",
  },
  {
    slug: "trader-construction-kit",
    title: "Trader Construction Kit",
    author: "Joel Rubano",
    category: "Markets & Trading",
    filter: "Markets",
    rating: 8.5,
    ratingLabel: "8.5/10",
    importance: 7,
    recency: 15,
    note: "This book is less glamorous than the trader biographies, but probably more practically useful. It felt like a workbook for building the actual muscle: market structure, risk, trade construction, execution, and the discipline between having a view and surviving the view.",
  },
  {
    slug: "risk-is-an-asset",
    title: "Risk Is an Asset",
    author: "Wayne Penello and Andrew Furman",
    category: "Markets & Trading",
    filter: "Markets",
    rating: 8,
    ratingLabel: "8/10",
    importance: 7,
    recency: 14,
    note: "I liked this because it reframes risk as something to understand and use, not just something to hide from in a spreadsheet. It connects well with the way I think about trading: uncertainty is not the enemy, unmanaged exposure is.",
  },
  {
    slug: "mastering-gold-and-silver-markets",
    title: "Mastering Gold and Silver Markets",
    author: "Robert Gottlieb",
    category: "Markets & Trading",
    filter: "Markets",
    rating: 8.5,
    ratingLabel: "8.5/10",
    importance: 9,
    recency: 13,
    note: "This felt especially relevant because metals are the market corner I keep getting pulled toward. Gold and silver are never just commodities; they are psychology, history, currency distrust, and leverage wearing a shiny costume.",
    badges: ["Paper available"],
    action: {
      label: "Read my silver paper",
      href: "/papers/silver-analysis.pdf",
    },
  },
  {
    slug: "power-metal",
    title: "Power Metal",
    author: "Vince Beiser",
    category: "Metals & Mining",
    filter: "Metals",
    rating: 9,
    ratingLabel: "9/10",
    importance: 9,
    recency: 12,
    note: "This book made the energy transition feel less clean and more physical, which is exactly the point. I liked it because it gets at the uncomfortable truth that the future still has to be dug, processed, shipped, financed, permitted, and fought over.",
    badges: ["Paper available"],
    action: {
      label: "Read my SWARF paper",
      href: "/papers/swarf-paper.docx",
    },
  },
  {
    slug: "mining-is-dead-long-live-geopolitical-mining",
    title: "Mining Is Dead. Long Live Geopolitical Mining",
    author: "Marta Rivera and Eduardo Zamanillo",
    category: "Metals & Mining",
    filter: "Metals",
    rating: 8.5,
    ratingLabel: "8.5/10",
    importance: 9,
    recency: 11,
    note: "This book fit directly into my metals obsession because it treats mining as a strategic power issue, not just an extraction business. It helped frame critical minerals as the new geopolitical chessboard: sovereignty, supply chains, national security, and industrial policy all buried underground.",
  },
  {
    slug: "too-big-to-fail",
    title: "Too Big to Fail",
    author: "Andrew Ross Sorkin",
    category: "Finance & Crisis",
    filter: "Finance",
    rating: 9,
    ratingLabel: "9/10",
    importance: 8,
    recency: 10,
    note: "This reads like a thriller, except the villains are balance sheets, conference calls, and people realizing their models were fake comfort blankets. I loved how it shows that institutions are only as calm as the humans inside them, which is both reassuring and horrifying.",
  },
  {
    slug: "groupthink",
    title: "Groupthink",
    author: "Irving Janis",
    category: "Decision-Making & Leadership",
    filter: "Leadership",
    rating: 7.5,
    ratingLabel: "7.5/10",
    importance: 6,
    recency: 9,
    note: "This one made me think about how smart groups can still walk themselves into bad decisions because no one wants to be the difficult person in the room. It connects to finance, politics, and any team environment where alignment can quietly become intellectual laziness.",
    badges: ["Paper available"],
    action: {
      label: "Read my Groupthink paper",
      href: "/papers/groupthink-paper.pdf",
    },
  },
  {
    slug: "meditations",
    title: "Meditations",
    author: "Marcus Aurelius",
    category: "Philosophy & Systems",
    filter: "Philosophy",
    rating: 9.5,
    ratingLabel: "9.5/10",
    importance: 10,
    recency: 8,
    note: "This is one of those books that feels simple until you realize it is quietly asking you to stop being dramatic and govern yourself. I liked it because it makes discipline feel less like productivity-core and more like moral hygiene.",
  },
  {
    slug: "thomas-paine",
    title: "Thomas Paine",
    author: "Common Sense / Selected Writings",
    category: "Philosophy & Systems",
    filter: "Philosophy",
    rating: 8,
    ratingLabel: "8/10",
    importance: 7,
    recency: 7,
    note: "Reading Paine feels like being reminded that ideas can still have teeth. I liked the urgency of it, the sense that words are not just commentary, but instruments that can move people toward action.",
  },
  {
    slug: "the-serengeti-rules",
    title: "The Serengeti Rules",
    author: "Sean B. Carroll",
    category: "Philosophy & Systems",
    filter: "Philosophy",
    rating: 8,
    ratingLabel: "8/10",
    importance: 8,
    recency: 6,
    note: "This book made systems feel alive: predators, feedback loops, keystone species, and the hidden rules that keep everything from collapsing. I liked it because it gave me a better language for thinking about markets, ecosystems, health, and power structures as things regulated by invisible relationships.",
  },
  {
    slug: "looking-for-alaska",
    title: "Looking for Alaska",
    author: "John Green",
    category: "Fiction",
    filter: "Fiction",
    rating: 9,
    ratingLabel: "9/10",
    importance: 8,
    recency: 5,
    note: "This book hit me because it has such a distinct before-and-after structure, where the whole emotional weather of the story shifts and never fully goes back. I like books that understand that grief does not just change what happened; it changes the chapter headings of your life.",
  },
  {
    slug: "lonesome-dove",
    title: "Lonesome Dove",
    author: "Larry McMurtry",
    category: "Fiction",
    filter: "Fiction",
    rating: 10,
    ratingLabel: "10/10",
    importance: 10,
    recency: 4,
    note: "This is one of the best books I read this year because it feels huge without ever losing the small human details. It made me think about loyalty, masculinity, adventure, death, and the kind of people who keep moving because stopping would make them feel too much.",
  },
  {
    slug: "the-sun-also-rises",
    title: "The Sun Also Rises",
    author: "Ernest Hemingway",
    category: "Fiction",
    filter: "Fiction",
    rating: 8.5,
    ratingLabel: "8.5/10",
    importance: 7,
    recency: 3,
    note: "This book is basically a study in people trying to outrun their own emptiness with travel, alcohol, romance, and aesthetics. I liked it because beneath all the cool detachment, it is deeply sad in a way that feels very modern.",
  },
  {
    slug: "the-defining-decade",
    title: "The Defining Decade",
    author: "Meg Jay",
    category: "Life & Ambition",
    filter: "Life",
    rating: 9,
    ratingLabel: "9/10",
    importance: 9,
    recency: 2,
    note: "This book felt annoyingly relevant in the way good advice usually does. I liked it because it treats your twenties as consequential without making them feel doomed, which is a rare and useful balance.",
  },
  {
    slug: "good-energy",
    title: "Good Energy",
    author: "Casey Means",
    category: "Health & Institutions",
    filter: "Health",
    rating: 8,
    ratingLabel: "8/10",
    importance: 7,
    recency: 1,
    note: "This book made health feel less like a collection of hacks and more like an energy system, which obviously appealed to me. I liked the idea that how you sleep, eat, move, and regulate stress is not separate from ambition; it is the infrastructure underneath it.",
  },
  {
    slug: "the-real-anthony-fauci",
    title: "The Real Anthony Fauci",
    author: "Robert F. Kennedy Jr.",
    category: "Health & Institutions",
    filter: "Health",
    rating: null,
    ratingLabel: "TBD",
    importance: 6,
    recency: 0,
    note: "I would place this in a read-critically category because it is more controversial than a normal health or policy book. For me, the value was less about treating it as a final answer and more about thinking through institutional trust, public health power, media narratives, and who gets believed.",
    badges: ["Read critically", "Paper available"],
    action: {
      label: "Read my institutional trust reflection",
      href: "/papers/rfk.pdf",
    },
  },
];

export default function Bookshelf() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [sort, setSort] = useState("Highest rated");

  const visibleBooks = useMemo(() => {
    const filtered =
      activeFilter === "All"
        ? books
        : activeFilter === "Papers Available"
          ? books.filter((book) =>
              book.badges?.some((badge) =>
                ["Paper available", "Related paper"].includes(badge),
              ),
            )
          : books.filter((book) => book.filter === activeFilter);

    return [...filtered].sort((a, b) => {
      if (sort === "Papers available") {
        const aHasPaper = a.badges?.some((badge) =>
          ["Paper available", "Related paper"].includes(badge),
        );
        const bHasPaper = b.badges?.some((badge) =>
          ["Paper available", "Related paper"].includes(badge),
        );

        return Number(bHasPaper) - Number(aHasPaper) || b.recency - a.recency;
      }

      if (sort === "Most recent") {
        return b.recency - a.recency;
      }

      if (sort === "Most personally important") {
        return b.importance - a.importance || b.recency - a.recency;
      }

      if (sort === "By category") {
        return a.category.localeCompare(b.category) || b.recency - a.recency;
      }

      return (b.rating ?? -1) - (a.rating ?? -1) || b.importance - a.importance;
    });
  }, [activeFilter, sort]);

  return (
    <section aria-label="Book archive controls and list" className="mt-10">
      <div className="flex flex-col gap-5 border-y border-[#dbe8dc] py-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          {filters.map((filter) => (
            <button
              key={filter}
              className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
                activeFilter === filter
                  ? "border-[#153224] bg-[#153224] text-white"
                  : "border-[#b7d6bf] bg-white text-[#496553] hover:border-[#153224]"
              }`}
              type="button"
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>
        <label className="flex flex-col gap-2 text-sm font-semibold text-[#153224] sm:flex-row sm:items-center">
          Sort
          <select
            className="rounded-md border border-[#b7d6bf] bg-white px-3 py-2 text-sm font-medium text-[#153224]"
            value={sort}
            onChange={(event) => setSort(event.target.value)}
          >
            {sortOptions.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </label>
      </div>

      <div className="mt-8 grid gap-5 lg:grid-cols-2">
        {visibleBooks.map((book) => (
          <article
            key={book.title}
            id={book.slug}
            className="flex min-h-[320px] flex-col rounded-md border border-[#dbe8dc] bg-white p-6 shadow-sm"
          >
            <div className="flex items-start justify-between gap-4">
              <p className="rounded-full bg-[#eef5e8] px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-[#2f7b4e]">
                {book.category}
              </p>
              <p className="shrink-0 text-lg font-semibold text-[#153224]">
                {book.ratingLabel}
              </p>
            </div>
            <h2 className="mt-5 text-2xl font-semibold text-[#0e2419]">
              {book.title}
            </h2>
            <p className="mt-2 text-sm font-semibold text-[#496553]">
              {book.author}
            </p>
            <p className="mt-5 text-base leading-7 text-[#5d7466]">
              {book.note}
            </p>
            {book.badges ? (
              <div className="mt-5 flex flex-wrap gap-2">
                {book.badges.map((badge) => (
                  <span
                    key={badge}
                    className={`rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-[0.1em] ${
                      badge === "Read critically"
                        ? "border-[#d8b25b] bg-[#fff8e5] text-[#7a5b13]"
                        : "border-[#b7d6bf] bg-[#eef5e8] text-[#2f7b4e]"
                    }`}
                  >
                    {badge}
                  </span>
                ))}
              </div>
            ) : null}
            <div className="mt-auto pt-6">
              {book.action ? (
                <a
                  className="inline-flex rounded-full bg-[#153224] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#2f7b4e]"
                  href={book.action.href}
                >
                  {book.action.label}
                </a>
              ) : (
                <span className="inline-flex rounded-full border border-dashed border-[#b7d6bf] px-4 py-2 text-sm font-semibold text-[#496553]">
                  Related writing coming soon
                </span>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
