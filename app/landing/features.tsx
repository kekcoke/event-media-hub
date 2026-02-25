import {
  QrCode, Tv2, ShieldCheck, Zap, BarChart2, Smartphone, Globe, Lock,
} from "lucide-react";

const FEATURES = [
  {
    icon: QrCode,
    title: "QR & NFC Entry",
    description:
      "Print a QR code or tap an NFC tag — guests land directly on the upload page. Zero app installs, zero account creation required.",
    badge: "Guest-first",
  },
  {
    icon: Tv2,
    title: "Live Wall Display",
    description:
      "A real-time masonry grid that updates the moment media is approved. Designed to run full-screen on venue displays and TVs.",
    badge: "Real-time",
  },
  {
    icon: ShieldCheck,
    title: "Built-in Moderation",
    description:
      "Every upload passes magic-byte validation and an admin approval queue before hitting the wall. Inappropriate content never goes live.",
    badge: "Secure",
  },
  {
    icon: Zap,
    title: "Instant Uploads",
    description:
      "Optimized multipart uploader handles images and videos up to 50MB. Progress feedback keeps guests engaged throughout.",
    badge: "Fast",
  },
  {
    icon: BarChart2,
    title: "Trend Scoring",
    description:
      "Media ranked by recency and likes. The most-loved content floats to the top of the wall automatically.",
    badge: "Smart",
  },
  {
    icon: Smartphone,
    title: "Mobile-First Design",
    description:
      "Upload form built for phone cameras — tap to capture, drag-and-drop preview, one-button submit. Works on iOS and Android.",
    badge: "Responsive",
  },
  {
    icon: Globe,
    title: "Cloud-Native & Edge Ready",
    description:
      "Deploy to Vercel for global CDN delivery, or run fully on-premises with Docker for venues with strict network policies.",
    badge: "Flexible",
  },
  {
    icon: Lock,
    title: "Role-Based Access",
    description:
      "Clerked admin routes protect your command center. Guests interact anonymously while organizers control everything from a dashboard.",
    badge: "Auth",
  },
];

export function Features() {
  return (
    <section id="features" className="py-24 px-4 sm:px-6 lg:px-8 bg-slate-900/40">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-violet-400 text-sm font-semibold uppercase tracking-widest">
            Features
          </span>
          <h2 className="mt-3 text-4xl sm:text-5xl font-bold text-white">
            Everything you need for event media.
          </h2>
          <p className="mt-4 text-slate-400 text-lg max-w-2xl mx-auto">
            From guest upload to live display, MomentoHub handles the full pipeline
            so you can focus on running a great event.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {FEATURES.map((f) => {
            const Icon = f.icon;
            return (
              <div
                key={f.title}
                className="group relative p-6 rounded-2xl border border-slate-700/50 bg-slate-900 hover:border-violet-500/50 hover:bg-slate-800/80 transition-all duration-300"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="p-2.5 rounded-xl bg-violet-600/15 group-hover:bg-violet-600/25 transition-colors">
                    <Icon className="w-5 h-5 text-violet-400" />
                  </div>
                  <span className="text-xs font-medium text-violet-400 bg-violet-500/10 px-2 py-0.5 rounded-full">
                    {f.badge}
                  </span>
                </div>
                <h3 className="text-white font-semibold mb-2">{f.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{f.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
