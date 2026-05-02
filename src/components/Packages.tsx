import { motion } from "framer-motion";
import { Check, Sparkles, Plus } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const tiers = [
  {
    name: "Digital Marketing Package",
    tagline: "Complete monthly content solution",
    price: "PKR 60,000",
    subtext: "PER MONTH",
    features: [
      "18 Social Media Posts",
      "8 Video Content (Reels/Promos)",
      "Professionally written captions & hashtags",
      "Monthly content planning & strategy",
      "Branding consistency across platforms",
      "Revisions included",
    ],
    featured: true,
  },
  {
    name: "Add-On Services",
    tagline: "Scale your package as needed",
    price: "Custom",
    subtext: "PRICING BASED ON SCOPE",
    features: [
      "Extra Social Media Post (+PKR 1,000/post)",
      "Extra Standard Video (+PKR 3,000/video)",
      "Advanced AI/Motion Video (+PKR 5,000/video)",
      "Website Development (Custom Quote)",
      "Paid Ads Management (Custom Quote)",
    ],
    featured: false,
  },
];

export function Packages() {
  return (
    <section id="packages" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Pricing"
          title={
            <>
              Transparent pricing, <span className="text-gradient">real results</span>
            </>
          }
          description="A complete, integrated digital solution tailored to your business combining creativity, strategy, and technical expertise."
        />

        <div className="mt-16 grid gap-6 lg:grid-cols-2 max-w-5xl mx-auto">
          {tiers.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className={`hover-lift relative flex flex-col rounded-3xl p-8 ${
                t.featured
                  ? "bg-gradient-primary text-primary-foreground shadow-glow ring-1 ring-white/20"
                  : "bg-gradient-card glass"
              }`}
            >
              {t.featured && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-background px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-[var(--electric)] ring-1 ring-[var(--electric)]/40">
                  <span className="inline-flex items-center gap-1">
                    <Sparkles className="h-3 w-3" /> Full Content Support
                  </span>
                </div>
              )}
              <div>
                <div className="font-display text-2xl font-bold">{t.name}</div>
                <div
                  className={`mt-1 text-sm ${
                    t.featured ? "text-primary-foreground/80" : "text-muted-foreground"
                  }`}
                >
                  {t.tagline}
                </div>
              </div>

              <div className="mt-6 font-display text-4xl font-bold">
                {t.price}
              </div>
              <div
                className={`mt-1 text-xs uppercase tracking-widest ${
                  t.featured ? "text-primary-foreground/70" : "text-muted-foreground"
                }`}
              >
                {t.subtext}
              </div>

              <ul className="mt-8 flex-1 space-y-3">
                {t.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm">
                    <span
                      className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                        t.featured
                          ? "bg-white/20"
                          : "bg-gradient-primary text-primary-foreground"
                      }`}
                    >
                      {t.featured ? <Check className="h-3 w-3" /> : <Plus className="h-3 w-3" />}
                    </span>
                    <span className={t.featured ? "" : "text-foreground"}>{f}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={`mt-8 inline-flex items-center justify-center rounded-xl px-5 py-3 text-sm font-semibold transition-transform hover:scale-[1.02] ${
                  t.featured
                    ? "bg-background text-foreground"
                    : "bg-gradient-primary text-primary-foreground shadow-glow"
                }`}
              >
                {t.featured ? "Start Growing Today" : "Request Add-On"}
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
