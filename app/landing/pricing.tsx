"use client";
import Link from "next/link";
import { Check, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

const PLANS = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    description: "Perfect for one-off gatherings and testing the platform.",
    cta: "Get Started Free",
    ctaHref: "/sign-up",
    highlight: false,
    features: [
      "1 active event at a time",
      "Up to 500 guest uploads",
      "Images & videos (up to 50MB each)",
      "Live Wall display",
      "QR code generation",
      "Admin moderation queue",
      "Supabase-hosted storage (1 GB)",
      "Community support",
    ],
  },
  {
    name: "Pro",
    price: "$29",
    period: "per event",
    description: "For professional organizers who need scale and reliability.",
    cta: "Start Pro Event",
    ctaHref: "/sign-up?plan=pro",
    highlight: true,
    badge: "Most Popular",
    features: [
      "Unlimited active events",
      "Unlimited guest uploads",
      "Up to 200MB per file",
      "Priority moderation tools",
      "NFC tag support",
      "Custom branding & domain",
      "Export full media archive (ZIP)",
      "Trend analytics dashboard",
      "50 GB storage per event",
      "Email support",
    ],
  },
  {
    name: "Team",
    price: "$99",
    period: "per month",
    description: "For agencies and venues running events year-round.",
    cta: "Contact Sales",
    ctaHref: "mailto:hello@momentohub.app",
    highlight: false,
    features: [
      "Everything in Pro",
      "Unlimited events & uploads",
      "White-label (remove branding)",
      "Self-host / Docker deployment",
      "Dedicated Supabase project",
      "SSO via Clerk Organizations",
      "Webhook integrations",
      "500 GB storage included",
      "SLA + priority support",
      "Onboarding call",
    ],
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="py-24 px-4 sm:px-6 lg:px-8 bg-slate-950">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-violet-400 text-sm font-semibold uppercase tracking-widest">
            Pricing
          </span>
          <h2 className="mt-3 text-4xl sm:text-5xl font-bold text-white">
            Simple, transparent pricing.
          </h2>
          <p className="mt-4 text-slate-400 text-lg max-w-xl mx-auto">
            Start free. Scale when you need to. No per-seat fees, no hidden charges.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          {PLANS.map((plan) => (
            <div
              key={plan.name}
              className={cn(
                "relative rounded-2xl p-8 border transition-all",
                plan.highlight
                  ? "border-violet-500 bg-gradient-to-b from-violet-950/60 to-slate-900 shadow-xl shadow-violet-900/30 scale-[1.02]"
                  : "border-slate-700/60 bg-slate-900 hover:border-slate-600"
              )}
            >
              {plan.badge && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <span className="inline-flex items-center gap-1 px-3 py-1 bg-violet-600 text-white text-xs font-bold rounded-full shadow-lg">
                    <Zap className="w-3 h-3" />
                    {plan.badge}
                  </span>
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-white font-bold text-xl mb-1">{plan.name}</h3>
                <div className="flex items-end gap-1 mb-2">
                  <span className="text-4xl font-extrabold text-white">{plan.price}</span>
                  <span className="text-slate-400 text-sm pb-1">/ {plan.period}</span>
                </div>
                <p className="text-slate-400 text-sm">{plan.description}</p>
              </div>

              <Link
                href={plan.ctaHref}
                className={cn(
                  "block text-center py-3 rounded-xl font-semibold text-sm transition-all mb-8",
                  plan.highlight
                    ? "bg-violet-600 hover:bg-violet-500 text-white shadow-lg"
                    : "border border-slate-600 hover:border-slate-400 text-slate-300 hover:text-white"
                )}
              >
                {plan.cta}
              </Link>

              <ul className="space-y-3">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm">
                    <Check className="w-4 h-4 text-violet-400 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-300">{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
