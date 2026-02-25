import { XCircle } from "lucide-react";

const PROBLEMS = [
  {
    icon: "📱",
    title: "Guests scatter photos across 10 different apps",
    description:
      "After every event, organizers spend days chasing photos from WhatsApp, iCloud shares, AirDrop, and Google Photos links — many never arrive.",
  },
  {
    icon: "🔗",
    title: "Shared drives create chaos",
    description:
      "Google Drive folders fill up with duplicates, wrong files, and videos that never finish uploading. No curation, no moderation, no order.",
  },
  {
    icon: "😶",
    title: "Guests disengage because they can't see their contributions",
    description:
      "When people upload but see nothing happen, they stop. A live, visible display is the difference between 20 uploads and 200.",
  },
  {
    icon: "💸",
    title: "Professional photo-sharing tools are expensive and overkill",
    description:
      "Event-specific platforms charge per-event or per-seat fees — pricing out smaller organizers who just need something that works.",
  },
];

export function Problem() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-slate-950">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-violet-400 text-sm font-semibold uppercase tracking-widest">
            The Problem
          </span>
          <h2 className="mt-3 text-4xl sm:text-5xl font-bold text-white">
            Event media is broken.
          </h2>
          <p className="mt-4 text-slate-400 text-lg max-w-2xl mx-auto">
            Collecting photos and videos from event guests is still a nightmare in 2026 —
            fragmented, chaotic, and invisible in the moment.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PROBLEMS.map((p) => (
            <div
              key={p.title}
              className="flex gap-5 p-6 rounded-2xl border border-red-900/30 bg-red-950/10 hover:bg-red-950/20 transition-colors"
            >
              <span className="text-3xl flex-shrink-0">{p.icon}</span>
              <div>
                <h3 className="text-white font-semibold text-lg mb-2 flex items-center gap-2">
                  <XCircle className="w-4 h-4 text-red-400 flex-shrink-0" />
                  {p.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed">{p.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
