import Link from "next/link";
import PageHeader from "../components/PageHeader";

const passionCards = [
  {
    title: "Writing",
    href: "/passions/writing",
    detail:
      "Substack, Cait's Takes, Energy Wonders of the World, essays, market thoughts, and personal writing.",
    marker: "Essay desk",
  },
  {
    title: "Bookshelf",
    href: "/passions/books",
    detail:
      "Book rankings, recent reads, notes, categories, and the short blurbs that explain why each book stuck.",
    marker: "Reading archive",
  },
  {
    title: "Movement",
    href: "/passions/movement",
    detail:
      "Strava, running, biking, swimming, lifting, races, training, and discipline as a way of staying grounded.",
    marker: "Training log",
  },
  {
    title: "Music",
    href: "/passions/music",
    detail:
      "Favorite albums, playlists, overplayed songs, and a music taste that refuses to be one clean category.",
    marker: "Spotify corner",
  },
  {
    title: "Causes",
    href: "/passions/causes",
    detail:
      "Sky High for Kids, St. Jude, childhood cancer, mental health, suicide loss resources, and future charity projects.",
    marker: "Impact notes",
  },
  {
    title: "Travel & Perspective",
    href: "/passions/travel",
    detail:
      "Places I have lived, studied, and traveled, and how those experiences shaped the way I see systems and people.",
    marker: "Worldview map",
  },
];

export default function PassionsPage() {
  return (
    <main className="min-h-screen bg-[#f8fbf4] text-[#153224]">
      <PageHeader
        eyebrow="Personal hub"
        title="Passions"
        intro="Passions are the things I keep returning to - the books I underline, the essays I write, the miles I log, the music I overplay, the causes I care about, and the places that changed how I see the world. This section is less about a polished resume and more about the recurring themes that make me, me."
      />

      <section className="border-t border-[#dbe8dc] bg-white px-6 py-14 sm:px-8 lg:px-10">
        <div className="mx-auto grid max-w-6xl gap-5 md:grid-cols-2 lg:grid-cols-3">
          {passionCards.map((card) => (
            <Link
              key={card.title}
              className="group flex min-h-[280px] flex-col rounded-md border border-[#dbe8dc] bg-[#f8fbf4] p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-[#b7d6bf] hover:bg-white"
              href={card.href}
            >
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#2f7b4e]">
                {card.marker}
              </p>
              <h2 className="mt-5 text-2xl font-semibold text-[#0e2419]">
                {card.title}
              </h2>
              <p className="mt-4 text-base leading-7 text-[#5d7466]">
                {card.detail}
              </p>
              <span className="mt-auto pt-6 text-sm font-semibold text-[#1f7a45]">
                Open page
              </span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
