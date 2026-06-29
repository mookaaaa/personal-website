import PageHeader from "../../components/PageHeader";

const moods = [
  {
    title: "Divorced Dad Rock",
    detail:
      "For the songs that make me feel like I own a grill, have unresolved feelings, and need to drive a truck down a highway at sunset.",
  },
  {
    title: "Electronic Beats",
    detail:
      "For running, working, locking in, walking through airports, and pretending I am in a movie montage.",
  },
  {
    title: "Hispanic / Latin Music",
    detail:
      "For the music that instantly changes the energy of a room and makes everything feel more alive.",
  },
  {
    title: "Country",
    detail:
      "For Texas, long drives, summer nights, and the occasional emotional spiral disguised as patriotism.",
  },
  {
    title: "Sad Girl Classics",
    detail:
      "For when the drama needs a soundtrack and I need to stare out a window like I am in a music video.",
  },
  {
    title: "Travel Songs",
    detail:
      "For airports, trains, road trips, and those weird in-between moments when you are not fully where you were or where you are going yet.",
  },
];

const memories = [
  {
    song: "Placeholder song",
    artist: "Artist",
    season: "City, summer, race, trip, or version of me",
    note: "A future note about why this song attached itself to a specific season of life.",
  },
  {
    song: "Placeholder song",
    artist: "Artist",
    season: "Airport / train / long drive",
    note: "A space for songs that became less about the track and more about where I was when I loved it.",
  },
];

export default function MusicPage() {
  return (
    <main className="min-h-screen bg-[#f8fbf4] text-[#153224]">
      <PageHeader
        eyebrow="Personal music diary"
        title="Music"
        intro="Music is one of the easiest ways to track the eras of my life: what I overplayed, what got me through a run, what made a drive feel cinematic, and what somehow explains my personality better than I can."
      />

      <section className="mx-auto max-w-6xl px-6 pb-16 sm:px-8 lg:px-10">
        <a
          className="inline-flex rounded-full bg-[#153224] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#2f7b4e]"
          href="#spotify-profile-placeholder"
        >
          Spotify profile placeholder
        </a>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {moods.map((mood) => (
            <article
              key={mood.title}
              className="flex min-h-[250px] flex-col rounded-md border border-[#dbe8dc] bg-white p-6 shadow-sm"
            >
              <div className="flex h-20 items-center justify-center rounded-md border border-dashed border-[#b7d6bf] bg-[#eef5e8] text-xs font-semibold uppercase tracking-[0.14em] text-[#2f7b4e]">
                Cover art
              </div>
              <h2 className="mt-5 text-2xl font-semibold text-[#0e2419]">
                {mood.title}
              </h2>
              <p className="mt-4 text-base leading-7 text-[#5d7466]">
                {mood.detail}
              </p>
              <span className="mt-auto pt-6 text-sm font-semibold text-[#1f7a45]">
                Spotify playlist link placeholder
              </span>
            </article>
          ))}
        </div>

        <section className="mt-14 border-t border-[#dbe8dc] pt-10">
          <h2 className="text-3xl font-semibold text-[#0e2419]">
            Songs Attached to Seasons of Life
          </h2>
          <p className="mt-4 max-w-3xl text-base leading-7 text-[#496553]">
            Some songs are less about the song itself and more about where you
            were when you first loved it. This section is for the songs that
            became attached to a season, a city, a person, a trip, a run, a
            summer, or a version of myself I do not want to forget.
          </p>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {memories.map((entry) => (
              <article
                key={entry.season}
                className="rounded-md border border-[#dbe8dc] bg-white p-6 shadow-sm"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#2f7b4e]">
                  {entry.season}
                </p>
                <h3 className="mt-4 text-2xl font-semibold text-[#0e2419]">
                  {entry.song}
                </h3>
                <p className="mt-2 text-sm font-semibold text-[#496553]">
                  {entry.artist}
                </p>
                <p className="mt-4 text-base leading-7 text-[#5d7466]">
                  {entry.note}
                </p>
                <p className="mt-5 text-sm font-semibold text-[#1f7a45]">
                  Spotify song link placeholder
                </p>
              </article>
            ))}
          </div>
          <p className="mt-8 text-base font-semibold text-[#153224]">
            My Spotify probably explains my personality better than I can.
          </p>
        </section>
      </section>
    </main>
  );
}
