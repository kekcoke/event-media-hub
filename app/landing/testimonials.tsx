const TESTIMONIALS = [
  {
    name: "Sarah K.",
    role: "Wedding Planner, Vancouver BC",
    avatar: "SK",
    quote:
      "We replaced the photo booth with MomentoHub at our last three weddings. The live wall on the reception screen had guests addicted to uploading all night. Brilliant.",
  },
  {
    name: "Marcus T.",
    role: "Events Manager, TechNorth Conference",
    avatar: "MT",
    quote:
      "Our 800-person conference generated over 2,000 uploads in a single day. The admin approval queue made moderation feel effortless. Never going back to Google Drive.",
  },
  {
    name: "Priya N.",
    role: "Student Union President, UBC",
    avatar: "PN",
    quote:
      "Set it up in 10 minutes for our graduation gala. Parents were uploading, students were cheering when their photo hit the wall. It genuinely made the night.",
  },
  {
    name: "James O.",
    role: "Festival Director, Cascadia Sounds",
    avatar: "JO",
    quote:
      "We ran MomentoHub on a dedicated WiFi SSID across three stages. The live wall near merch became one of the most photographed spots of the weekend.",
  },
  {
    name: "Leila M.",
    role: "Corporate Communications, Stripe Canada",
    avatar: "LM",
    quote:
      "Used it for our all-hands. Employees loved seeing their candid shots on the big screen. The moderation controls meant nothing awkward slipped through.",
  },
  {
    name: "Dan R.",
    role: "Dad of the Birthday Kid",
    avatar: "DR",
    quote:
      "I printed the QR code on the party invites. By the end of the night we had 340 photos from all the relatives. Free tier handled it perfectly.",
  },
];

export function Testimonials() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-slate-900/40">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-violet-400 text-sm font-semibold uppercase tracking-widest">
            Testimonials
          </span>
          <h2 className="mt-3 text-4xl sm:text-5xl font-bold text-white">
            Loved by organizers.
          </h2>
        </div>

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-5">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.name}
              className="break-inside-avoid mb-5 p-6 rounded-2xl border border-slate-700/50 bg-slate-900"
            >
              <p className="text-slate-300 text-sm leading-relaxed mb-5">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-violet-700 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                  {t.avatar}
                </div>
                <div>
                  <p className="text-white text-sm font-semibold">{t.name}</p>
                  <p className="text-slate-500 text-xs">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
