import PageHeader from "../components/PageHeader";

const contactCards = [
  {
    title: "Email",
    detail: "clanigan26@tamu.edu",
    action: "Email me",
  },
  {
    title: "LinkedIn",
    detail: "https://www.linkedin.com/in/caitlin-lanigan-24a421250/",
    action: "Visit profile",
  },
];

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#f8fbf4] text-[#153224]">
      <PageHeader eyebrow="Get in touch" title="Contact" intro="" />

      <section className="mx-auto grid max-w-6xl gap-5 px-6 pb-16 sm:px-8 md:grid-cols-2 lg:px-10">
        {contactCards.map((card) => (
          <article
            key={card.title}
            className="rounded-md border border-[#dbe8dc] bg-white p-6 shadow-sm"
          >
            <h2 className="text-2xl font-semibold text-[#0e2419]">
              {card.title}
            </h2>
            <p className="mt-4 break-all text-base leading-7 text-[#5d7466]">
              {card.detail}
            </p>
            <a
              className="mt-6 inline-flex text-sm font-semibold text-[#1f7a45] transition hover:text-[#153224]"
              href={card.title === "Email" ? `mailto:${card.detail}` : card.detail}
              rel="noreferrer"
              target="_blank"
            >
              {card.action}
            </a>
          </article>
        ))}
      </section>
    </main>
  );
}
