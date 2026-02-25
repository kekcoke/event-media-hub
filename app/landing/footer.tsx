import Link from "next/link";
import { Camera, Github, Twitter } from "lucide-react";

const FOOTER_LINKS = {
  Product: [
    { label: "Features",     href: "#features"     },
    { label: "Use Cases",    href: "#use-cases"    },
    { label: "Pricing",      href: "#pricing"      },
    { label: "How It Works", href: "#how-it-works" },
    { label: "Changelog",    href: "/changelog"    },
  ],
  Developers: [
    { label: "Documentation",  href: "/docs"       },
    { label: "API Reference",  href: "/docs/api"   },
    { label: "GitHub",         href: "https://github.com/yourorg/event-media-hub" },
    { label: "Self-Hosting",   href: "/docs/self-host" },
    { label: "Status",         href: "/status"     },
  ],
  Company: [
    { label: "About",          href: "/about"      },
    { label: "Blog",           href: "/blog"       },
    { label: "Contact",        href: "/contact"    },
    { label: "Privacy Policy", href: "/privacy"    },
    { label: "Terms of Service", href: "/terms"    },
  ],
};

export function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Top row */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link href="/" className="inline-flex items-center gap-2 font-bold text-xl mb-4">
              <span className="p-1.5 bg-violet-600 rounded-lg">
                <Camera className="w-5 h-5 text-white" />
              </span>
              <span className="text-white">
                Momento<span className="text-violet-400">Hub</span>
              </span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Real-time event media sharing. Guests upload, you moderate,
              the wall comes alive — no app required.
            </p>
            <div className="flex gap-3">
              <a
                href="https://github.com/yourorg/event-media-hub"
                className="p-2 rounded-lg border border-slate-700 text-slate-400 hover:text-white hover:border-slate-500 transition-colors"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="https://twitter.com/momentohub"
                className="p-2 rounded-lg border border-slate-700 text-slate-400 hover:text-white hover:border-slate-500 transition-colors"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter / X"
              >
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(FOOTER_LINKS).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-white text-sm font-semibold mb-4">{category}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-slate-400 hover:text-white text-sm transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom row */}
        <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm">
            © {new Date().getFullYear()} MomentoHub. All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-slate-500 text-xs">
            <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
            All systems operational
          </div>
        </div>
      </div>
    </footer>
  );
}
