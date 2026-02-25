const STEPS = [
  {
    step: "01",
    title: "Create your event",
    description:
      "Sign up, give your event a name, and MomentoHub generates a unique QR code and NFC-compatible URL in seconds.",
    icon: "✨",
  },
  {
    step: "02",
    title: "Share the code with guests",
    description:
      "Print the QR code on signage, display it on a screen, or program NFC tags. Guests scan and land directly on the upload portal.",
    icon: "📲",
  },
  {
    step: "03",
    title: "Guests upload from their phones",
    description:
      "The mobile-first upload form lets guests shoot directly from their camera or pick from their gallery. Name entry is all that's required.",
    icon: "📸",
  },
  {
    step: "04",
    title: "You moderate in real time",
    description:
      "Every upload lands in your admin queue. One tap to approve — it appears on the Live Wall instantly. Reject to delete without a trace.",
    icon: "⚡",
  },
  {
    step: "05",
    title: "Display on any screen",
    description:
      "Open the Live Wall URL on any browser — a TV, projector, or laptop. The masonry grid updates live as approved media flows in.",
    icon: "🖥️",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 px-4 sm:px-6 lg:px-8 bg-slate-900/40">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-violet-400 text-sm font-semibold uppercase tracking-widest">
            How It Works
          </span>
          <h2 className="mt-3 text-4xl sm:text-5xl font-bold text-white">
            Live in five minutes.
          </h2>
          <p className="mt-4 text-slate-400 text-lg max-w-xl mx-auto">
            No complex setup, no technical expertise required. MomentoHub is running
            before your guests finish their first drink.
          </p>
        </div>

        <div className="relative">
          {/* Connector line */}
          <div className="absolute left-8 top-8 bottom-8 w-px bg-gradient-to-b from-violet-500/60 via-violet-500/20 to-transparent hidden sm:block" />

          <div className="space-y-8">
            {STEPS.map((s, i) => (
              <div key={s.step} className="relative flex gap-6 sm:gap-8">
                {/* Step circle */}
                <div className="flex-shrink-0 w-16 h-16 rounded-full border-2 border-violet-500/60 bg-slate-900 flex flex-col items-center justify-center z-10">
                  <span className="text-violet-400 text-xs font-bold">{s.step}</span>
                  <span className="text-lg leading-none">{s.icon}</span>
                </div>

                {/* Content */}
                <div className="pt-3 pb-8">
                  <h3 className="text-white font-semibold text-xl mb-2">{s.title}</h3>
                  <p className="text-slate-400 leading-relaxed">{s.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
