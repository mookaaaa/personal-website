import PageHeader from "../../components/PageHeader";

export default function MusicPage() {
  return (
    <main className="min-h-screen bg-[#f8fbf4] text-[#153224]">
      <PageHeader eyebrow="Personal music diary" title="Music" intro="" />

      <section className="mx-auto flex min-h-[50vh] max-w-4xl items-center justify-center px-6 pb-16 sm:px-8 lg:px-10">
        <div className="rounded-md border border-[#dbe8dc] bg-white p-10 text-center shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#2f7b4e]">
            Coming soon
          </p>
          <h2 className="mt-4 text-3xl font-semibold text-[#0e2419]">
            This page is under construction.
          </h2>
          <p className="mt-4 text-base leading-7 text-[#5d7466]">
            I will add the music content here soon.
          </p>
        </div>
      </section>
    </main>
  );
}
