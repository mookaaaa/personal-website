import Image from "next/image";
import PageHeader from "../components/PageHeader";

const storyBlocks = [
  {
    title: "Who I Am",
    detail:
      "I am a Texas A&M finance student interested in commodity markets, energy, metals, and the systems that move the world’s essential resources.",
  },
  {
    title: "Where I Come From",
    detail:
      "I have Australian, British, and American roots, with Texas shaping much of my ambition, work ethic, and professional direction.",
  },
  {
    title: "What Shaped Me",
    detail:
      "Travel, family, faith, education, leadership, and community involvement have all influenced how I see the world.",
  },
  {
    title: "Why I Think This Way",
    detail:
      "I naturally look beneath the surface—the supply chain behind a price, the institution behind a decision, the discipline behind a goal, and the story behind a person.",
  },
];

export default function StoryPage() {
  return (
    <main className="min-h-screen bg-[#f8fbf4] text-[#153224]">
      <PageHeader
        eyebrow="Origin and worldview"
        title="Story"
        intro="What makes me, me!"
      />

      <section className="mx-auto grid max-w-6xl gap-8 px-6 pb-16 sm:px-8 lg:grid-cols-[0.78fr_1.22fr] lg:px-10">
        <div className="overflow-hidden rounded-md shadow-sm">
          <Image
            src="/headshot-final.jpg"
            alt="Headshot of Caitlin Lanigan"
            width={1600}
            height={2400}
            className="aspect-[4/5] w-full object-cover object-center"
          />
        </div>
        <div className="grid gap-5">
          {storyBlocks.map((block) => (
            <article
              key={block.title}
              className="rounded-md border border-[#dbe8dc] bg-white p-6 shadow-sm"
            >
              <h2 className="text-2xl font-semibold text-[#0e2419]">
                {block.title}
              </h2>
              <p className="mt-4 text-base leading-7 text-[#5d7466]">
                {block.detail}
              </p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
