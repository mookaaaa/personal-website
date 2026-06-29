import PageHeader from "../../components/PageHeader";

const gallerySlots = [
  "England",
  "Australia",
  "Houston / Texas",
  "Texas A&M",
  "Europe study trip",
  "Family travel",
  "Beach days",
  "Mountain trips",
  "Cities I loved",
  "Future favorites",
  "Food, markets, and streets",
  "Tiny moments",
];

export default function TravelPage() {
  return (
    <main className="min-h-screen bg-[#f8fbf4] text-[#153224]">
      <PageHeader
        eyebrow="Photo gallery"
        title="Travel & Perspective"
        intro="Travel is a big part of who I am. I am Australian, was born in England, and have lived and moved through enough places that home has never felt like just one dot on a map. This gallery is for the countries, cities, trips, people, and small in-between moments that shaped how I see the world."
      />

      <section className="mx-auto max-w-6xl px-6 pb-16 sm:px-8 lg:px-10">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {gallerySlots.map((slot, index) => (
            <article
              key={slot}
              className={`flex min-h-[280px] flex-col justify-between rounded-md border border-dashed border-[#b7d6bf] bg-white p-6 shadow-sm ${
                index === 0 || index === 5 ? "lg:col-span-2" : ""
              }`}
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#2f7b4e]">
                  Photo placeholder
                </p>
                <h2 className="mt-5 text-2xl font-semibold text-[#0e2419]">
                  {slot}
                </h2>
              </div>
              <p className="mt-8 text-sm font-semibold text-[#819184]">
                Upload photo here
              </p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
