import PageHeader from "../../components/PageHeader";

const causes = [
  {
    title: "Childhood Cancer: Sky High for Kids & St. Jude",
    detail:
      "Childhood cancer is a cause close to my heart because there is something especially unfair about kids and families having to carry fear, treatment, uncertainty, and hope all at once.",
    links: "Charity links, flyers, and future fundraiser materials placeholder",
  },
  {
    title: "Mental Health & Suicide Loss Resources",
    detail:
      "Some causes become personal in a way that rearranges your sense of responsibility. This section will hold resources, reflections, and future projects connected to mental health, grief, and suicide loss support.",
    links: "Resource links and project notes placeholder",
  },
];

export default function CausesPage() {
  return (
    <main className="min-h-screen bg-[#f8fbf4] text-[#153224]">
      <PageHeader
        eyebrow="Impact and care"
        title="Causes I Care About"
        intro="Some causes become important because you read about them. Others become important because life makes them unable to ignore. This page is a space for the causes, charities, and projects I care about most - the ones tied to the kind of impact I hope to support with my time, work, and voice."
      />

      <section className="border-t border-[#dbe8dc] bg-white px-6 py-14 sm:px-8 lg:px-10">
        <div className="mx-auto grid max-w-6xl gap-5 md:grid-cols-2">
          {causes.map((cause) => (
            <article
              key={cause.title}
              className="rounded-md border border-[#dbe8dc] bg-[#f8fbf4] p-7 shadow-sm"
            >
              <h2 className="text-2xl font-semibold text-[#0e2419]">
                {cause.title}
              </h2>
              <p className="mt-5 text-base leading-7 text-[#5d7466]">
                {cause.detail}
              </p>
              <div className="mt-7 rounded-md border border-dashed border-[#b7d6bf] bg-white p-4 text-sm font-semibold text-[#496553]">
                {cause.links}
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
