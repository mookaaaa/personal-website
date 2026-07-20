import Link from "next/link";
import PageHeader from "../components/PageHeader";

const passionCards = [
  {
    title: "Writing",
    href: "/passions/writing",
  },
  {
    title: "Bookshelf",
    href: "/passions/books",
  },
  {
    title: "Movement",
    href: "/passions/movement",
  },
  {
    title: "Music",
    href: "/passions/music",
  },
  {
    title: "Causes",
    href: "/passions/causes",
  },
  {
    title: "Travel & Perspective",
    href: "/passions/travel",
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
              className="group flex min-h-[280px] items-center justify-center rounded-md border border-[#dbe8dc] bg-[#f8fbf4] p-6 text-center shadow-sm transition hover:-translate-y-0.5 hover:border-[#b7d6bf] hover:bg-white"
              href={card.href}
            >
              <h2 className="text-2xl font-semibold text-[#0e2419]">
                {card.title}
              </h2>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
