import Link from "next/link";

const USE_CASES = [
  {
    emoji: "💍",
    title: "Weddings",
    description:
      "Replace the disposable camera table with a live wall. Every guest's perspective — candid dances, speeches, tearful hugs — collected and displayed in real time.",
    stat: "500+ uploads/evening avg.",
  },
  {
    emoji: "🏢",
    title: "Corporate Events",
    description:
      "Town halls, product launches, team off-sites. Give attendees a shared wall to capture the energy. Export curated media post-event for your marketing team.",
    stat: "Works behind corporate firewalls",
  },
  {
    emoji: "🎓",
    title: "Graduations & Galas",
    description:
      "Schools and universities run MomentoHub on a venue projector. Students upload, parents cheer, staff moderate — all from their existing phones.",
    stat: "No school IT setup required",
  },
  {
    emoji: "🎵",
    title: "Concerts & Festivals",
    description:
      "Run MomentoHub over a dedicated WiFi SSID. Fans upload clips from the crowd. Organizers curate highlights for the secondary display near the stage.",
    stat: "Handles 200+ concurrent uploads",
  },
  {
    emoji: "🏅",
    title: "Sports Events & Races",
    description:
      "Spectators capture finish-line moments, podium celebrations, and sideline action. The live wall replaces a photographer for smaller clubs and events.",
    stat: "Video + photo support",
  },
  {
    emoji: "🎂",
    title: "Private Parties",
    description:
      "Birthday parties, anniversaries, reunions. Print a QR code on the invitation. The live wall runs on a TV in the corner — guests love it.",
    stat: "Free tier covers most parties",
  },
];

export function UseCases() {
  return (
    <section id="use-cases" className="py-24 px-4 sm:px-6 lg:px-8 bg-slate-950">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-violet-400 text-sm font-semibold uppercase tracking-widest">
            Use Cases
          </span>
          <h2 className="mt-3 text-4xl sm:text-5xl font-bold text-white">
            Built for every kind of gathering.
          </h2>
          <p className="mt-4 text-slate-400 text-lg max-w-2xl mx-auto">
            From intimate birthday parties to multi-stage festivals — if people are
            together, MomentoHub makes the media come alive.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {USE_CASES.map((uc) => (
            <div
              key={uc.title}
              className="p-6 rounded-2xl border border-slate-700/50 bg-slate-900 hover:border-violet-500/30 hover:bg-slate-800/60 transition-all group"
            >
              <span className="text-4xl mb-4 block">{uc.emoji}</span>
              <h3 className="text-white font-bold text-xl mb-2 group-hover:text-violet-300 transition-colors">
                {uc.title}
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">{uc.description}</p>
              <span className="inline-block text-xs font-semibold text-violet-400 bg-violet-500/10 border border-violet-500/20 px-3 py-1 rounded-full">
                {uc.stat}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/sign-up"
            className="inline-flex items-center gap-2 px-8 py-4 bg-violet-600 hover:bg-violet-500 text-white font-semibold text-lg rounded-xl transition-all shadow-lg shadow-violet-900/40 hover:-translate-y-0.5"
          >
            Start Your First Event →
          </Link>
        </div>
      </div>
    </section>
  );
}
