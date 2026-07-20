import PageHeader from "../../components/PageHeader";

const cause = {
  title: "Sky High for Kids",
  detail:
    "Sky High for Kids is the cause I care about most. It is a cause that feels deeply personal because it centers children and families facing fear, uncertainty, and medical hardship in a way that deserves more compassion and more support.",
  linkLabel: "Visit Sky High for Kids",
  linkHref: "https://skyhighforkids.org/",
  flyerLabel: "View the 2027 Evening of Impact flyer",
  flyerHref: "/2027%20Evening%20of%20Impact%20Flyer.pdf",
};

export default function CausesPage() {
  return (
    <main className="min-h-screen bg-[#f8fbf4] text-[#153224]">
      <PageHeader
        eyebrow="Impact and care"
        title="Causes I Care About"
        intro="One cause is especially close to me, and it deserves a clear place on this site."
      />

      <section className="border-t border-[#dbe8dc] bg-white px-6 py-14 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-4xl">
          <article className="rounded-md border border-[#dbe8dc] bg-[#f8fbf4] p-8 shadow-sm">
            <h2 className="text-2xl font-semibold text-[#0e2419]">
              {cause.title}
            </h2>
            <p className="mt-5 text-base leading-7 text-[#5d7466]">
              {cause.detail}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                className="rounded-full bg-[#153224] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#2f7b4e]"
                href={cause.linkHref}
                rel="noreferrer"
                target="_blank"
              >
                {cause.linkLabel}
              </a>
              <a
                className="rounded-full border border-[#b7d6bf] px-5 py-3 text-sm font-semibold text-[#153224] transition hover:border-[#153224]"
                href={cause.flyerHref}
              >
                {cause.flyerLabel}
              </a>
            </div>
          </article>
        </div>
      </section>
    </main>
  );
}
