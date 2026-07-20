import Image from "next/image";
import Link from "next/link";
import PageHeader from "../../components/PageHeader";

const proofCards = [
  {
    title: "Skiing",
    src: "/movement/ski.jpg",
    alt: "Caitlin skiing down a snowy mountain",
  },
  {
    title: "Triathlon",
    src: "/movement/triathlon.jpg",
    alt: "Caitlin exiting the swim portion of a triathlon",
  },
  {
    title: "Surfing",
    src: "/movement/surf.jpg",
    alt: "Caitlin carrying a surfboard down stairs toward the ocean",
  },
];

export default function MovementPage() {
  return (
    <main className="min-h-screen bg-[#f8fbf4] text-[#153224]">
      <PageHeader
        eyebrow="Training and routine"
        title="Movement"
        intro="I grew up moving. Since I was seven, I was swimming, biking, running, skiing, surfing, and training in some form. Fitness has never really felt like a hobby to me - it has always been part of how I build discipline, confidence, and momentum. Running, biking, swimming, lifting, skiing, surfing, training, recovering, starting over - movement has followed me through almost every version of myself. It has taught me that discipline is not just built for race days, fitness goals, or perfectly optimized routines. It is built in the ordinary days when no one is watching and you still choose to move."
      />

      <section className="mx-auto max-w-6xl px-6 pb-16 sm:px-8 lg:px-10">
        <section
          aria-labelledby="strava-title"
          className="overflow-hidden rounded-md border border-[#ef8f31]/30 bg-white shadow-sm"
        >
          <div className="grid lg:grid-cols-[0.95fr_1.05fr]">
            <div className="bg-[#fcf1e5] p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#c85f16]">
                Featured training log
              </p>
              <h2
                id="strava-title"
                className="mt-4 text-4xl font-semibold text-[#0e2419]"
              >
                Strava
              </h2>
              <p className="mt-5 text-base leading-7 text-[#6c563f] sm:text-lg sm:leading-8">
                My favorite orange app and probably the most accurate archive
                of my personality. Strava is where the miles, rides, swims,
                routes, questionable pacing decisions, and tiny digital trophies
                live.
              </p>
              <a
                className="mt-7 inline-flex rounded-full bg-[#fc4c02] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#d94402]"
                href="https://strava.app.link/CF5lABHpk4b"
                rel="noreferrer"
                target="_blank"
              >
                Follow me on Strava
              </a>
              <p className="mt-4 max-w-md text-sm leading-6 text-[#7b6650]">
                For runs, rides, swims, race prep, comeback seasons, and the
                occasional route that accidentally looks like abstract art.
              </p>
            </div>
            <div className="flex min-h-[320px] items-center justify-center bg-[linear-gradient(135deg,#153224_0%,#2f7b4e_55%,#fc4c02_100%)] p-8 text-white">
              <div className="w-full rounded-md border border-white/30 bg-white/10 p-6 backdrop-blur">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/75">
                  Current training block
                </p>
                <h3 className="mt-5 text-3xl font-semibold leading-tight">
                  Next up: Rose City Triathlon
                </h3>
                <p className="mt-4 text-base leading-7 text-white/80">
                  Right now, Strava is where the build lives: swim sessions,
                  bike miles, runs, recovery days, and the small decisions that
                  hopefully add up by race day.
                </p>
                <a
                  className="mt-5 inline-flex rounded-full border border-white/40 px-4 py-2 text-sm font-semibold text-white transition hover:border-white"
                  href="https://www.ettriathletes.com/rose-city-tri/"
                  rel="noreferrer"
                  target="_blank"
                >
                  Rose City Triathlon
                </a>
                <div className="mt-6 grid grid-cols-3 gap-3 text-center text-sm font-semibold">
                  <span className="rounded-md bg-white/15 p-3">Runs</span>
                  <span className="rounded-md bg-white/15 p-3">Rides</span>
                  <span className="rounded-md bg-white/15 p-3">Swims</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="proof-title" className="mt-14">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#2f7b4e]">
              Proof of Movement
            </p>
            <h2
              id="proof-title"
              className="mt-3 text-3xl font-semibold text-[#0e2419] sm:text-4xl"
            >
              Proof of Movement
            </h2>
          </div>

          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            {proofCards.map((card) => (
              <article
                key={card.title}
                className="overflow-hidden rounded-md border border-[#dbe8dc] bg-white shadow-sm"
              >
                <Image
                  src={card.src}
                  alt={card.alt}
                  width={900}
                  height={900}
                  className="aspect-[4/5] w-full object-cover"
                />
                <div className="p-5">
                  <h3 className="text-2xl font-semibold text-[#0e2419]">
                    {card.title}
                  </h3>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          aria-labelledby="discipline-title"
          className="mt-14 rounded-md border border-[#dbe8dc] bg-white p-8 shadow-sm"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#2f7b4e]">
            Discipline, Not Just Goals
          </p>
          <h2
            id="discipline-title"
            className="mt-3 text-3xl font-semibold text-[#0e2419] sm:text-4xl"
          >
            Discipline, Not Just Goals
          </h2>
          <p className="mt-5 max-w-3xl text-base leading-7 text-[#5d7466] sm:text-lg sm:leading-8">
            I have always been drawn to goals - races, distances, training
            blocks, numbers, finish lines. But the older I get, the more I
            think the real point of movement is not just proving you can do one
            hard thing. It is becoming the kind of person who keeps herself
            ready.
          </p>
          <blockquote className="mt-7 border-l-4 border-[#2f7b4e] pl-5 text-2xl font-semibold leading-snug text-[#153224]">
            Goals raise the ceiling. Routine protects the floor.
          </blockquote>
          <Link
            className="mt-7 inline-flex rounded-full border border-[#b7d6bf] px-5 py-3 text-sm font-semibold text-[#153224] transition hover:border-[#153224]"
            href="/passions/writing"
          >
            Read the essay
          </Link>
        </section>
      </section>
    </main>
  );
}
