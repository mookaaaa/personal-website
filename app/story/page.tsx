import Image from "next/image";
import PageHeader from "../components/PageHeader";

const storyBlocks = [
  {
    title: "Who I am",
    detail:
      "I am a Texas A&M finance student drawn to commodity markets, energy systems, metals, and the people and institutions that move real things through the world.",
  },
  {
    title: "Where I come from",
    detail:
      "My background is a mix of Australian, British, and American identity, with Texas as the place where a lot of my ambition, work ethic, and professional direction became more concrete.",
  },
  {
    title: "What shaped me",
    detail:
      "Travel, family, loss, school, trading floors, student leadership, fundraising work, and the habit of paying attention to how systems behave under pressure.",
  },
  {
    title: "Why I think this way",
    detail:
      "I tend to look for the structure underneath the visible thing: the supply chain behind a price, the institution behind a decision, the routine behind a goal, and the story behind a person.",
  },
];

export default function StoryPage() {
  return (
    <main className="min-h-screen bg-[#f8fbf4] text-[#153224]">
      <PageHeader
        eyebrow="Origin and worldview"
        title="Story"
        intro="This is the page for who I am, where I come from, what shaped me, and why I think the way I do. The hobbies live under Passions; this page is more about the through-line."
      />

      <section className="mx-auto grid max-w-6xl gap-8 px-6 pb-16 sm:px-8 lg:grid-cols-[0.78fr_1.22fr] lg:px-10">
        <div className="overflow-hidden rounded-md border border-[#dbe8dc] bg-white shadow-sm">
          <Image
            src="/headshotcaitlin.jpg"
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
