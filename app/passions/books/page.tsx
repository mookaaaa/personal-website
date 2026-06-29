import PageHeader from "../../components/PageHeader";
import Bookshelf from "../../books/Bookshelf";

export default function PassionBooksPage() {
  return (
    <main className="min-h-screen bg-[#f8fbf4] text-[#153224]">
      <PageHeader
        eyebrow="Reading archive"
        title="Bookshelf"
        intro="During my time in Titans, I was told that the most successful people are prolific readers. Naturally, I made it a personal challenge. This is my running archive of the books I have read over the last 12 months - the ones I ranked, underlined, argued with, wrote papers on, or made part of my personality for at least a week."
      />
      <div className="mx-auto max-w-6xl px-6 pb-16 sm:px-8 lg:px-10">
        <Bookshelf />
      </div>
    </main>
  );
}
