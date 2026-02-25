import Link from "next/link";
import { ArrowRight, Zap } from "lucide-react";

export function CallToAction() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-slate-950">
      <div className="max-w-4xl mx-auto">
        <div className="relative rounded-3xl overflow-hidden border border-violet-500/30 bg-gradient-to-br from-violet-950/80 via-slate-900 to-indigo-950/60 p-12 sm:p-16 text-center shadow-2xl shadow-violet-900/20">
          {/* Background glows */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-40 bg-violet-600/20 blur-3xl rounded-full pointer-events-none" />
          <div className="absolute bottom-0 right-1/4 w-64 h-32 bg-indigo-600/15 blur-2xl rounded-full pointer-events-none" />

          <div className="relative z-10">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-violet-500/15 border border-violet-500/30 text-violet-300 text-xs font-semibold rounded-full mb-6">
              <Zap className="w-3 h-3" />
              No credit card required
            </span>

            <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-5 tracking-tight">
              Your next event deserves
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-indigo-400">
                a live wall.
              </span>
            </h2>

            <p className="text-slate-300 text-lg max-w-xl mx-auto mb-10 leading-relaxed">
              Set up in under five minutes. Share a QR code. Watch your guests turn
              the evening into a shared, living gallery — in real time.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/sign-up"
                className="group inline-flex items-center gap-2 px-8 py-4 bg-violet-600 hover:bg-violet-500 text-white font-bold text-lg rounded-xl transition-all shadow-lg shadow-violet-900/50 hover:-translate-y-0.5"
              >
                Get Started Free
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/sign-up?plan=pro"
                className="inline-flex items-center gap-2 px-8 py-4 border border-slate-600 hover:border-violet-400/60 text-slate-300 hover:text-white font-semibold text-lg rounded-xl transition-colors"
              >
                View Pro Plans
              </Link>
            </div>

            <p className="mt-6 text-slate-500 text-sm">
              500 free uploads · No app install for guests · Cancel anytime
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
