import PageHeader from "../components/PageHeader";

const contactCards = [
  {
    title: "Email",
    detail: "Add preferred email address here.",
    action: "Email placeholder",
  },
  {
    title: "Substack",
    detail: "Essays, market notes, and longer-form thoughts live here.",
    action: "Substack link placeholder",
  },
  {
    title: "LinkedIn",
    detail: "Professional background, recruiting, and work updates.",
    action: "LinkedIn link placeholder",
  },
];

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#f8fbf4] text-[#153224]">
      <PageHeader
        eyebrow="Get in touch"
        title="Contact"
        intro="A simple place for the links and contact details I want people to use. The exact URLs can be dropped in later without changing the structure."
      />

      <section className="mx-auto grid max-w-6xl gap-5 px-6 pb-16 sm:px-8 md:grid-cols-3 lg:px-10">
        {contactCards.map((card) => (
          <article
            key={card.title}
            className="rounded-md border border-[#dbe8dc] bg-white p-6 shadow-sm"
          >
            <h2 className="text-2xl font-semibold text-[#0e2419]">
              {card.title}
            </h2>
            <p className="mt-4 text-base leading-7 text-[#5d7466]">
              {card.detail}
            </p>
            <p className="mt-6 text-sm font-semibold text-[#1f7a45]">
              {card.action}
            </p>
          </article>
        ))}
      </section>
    </main>
  );
}
