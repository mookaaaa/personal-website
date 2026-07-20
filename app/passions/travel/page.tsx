import Image from "next/image";
import PageHeader from "../../components/PageHeader";

const photos = [
  { src: "/fish.jpg", alt: "Fish" },
  { src: "/skydiving23.jpg", alt: "Skydiving" },
  { src: "/hike1.jpg", alt: "Hike" },
  { src: "/tailgate.jpg", alt: "Tailgate" },
  { src: "/welding.jpg", alt: "Welding" },
  { src: "/dolomites.jpg", alt: "Dolomites" },
  { src: "/beekeeping.jpg", alt: "Beekeeping" },
];

export default function TravelPage() {
  return (
    <main className="min-h-screen bg-[#f8fbf4] text-[#153224]">
      <PageHeader eyebrow="Photo gallery" title="Travel" intro="" />

      <section className="mx-auto max-w-6xl px-6 pb-16 sm:px-8 lg:px-10">
        <div className="grid gap-5 md:grid-cols-2">
          {photos.map((photo) => (
            <article
              key={photo.src}
              className="overflow-hidden rounded-md border border-[#dbe8dc] bg-white p-2 shadow-sm"
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                width={1600}
                height={1200}
                className="aspect-[4/3] w-full object-cover object-center"
              />
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
