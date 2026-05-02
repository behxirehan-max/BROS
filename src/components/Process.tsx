import { motion } from "framer-motion";
import { Search, ClipboardList, Wand2, Rocket, LineChart } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const steps = [
  { icon: Search, title: "Business Audit", desc: "We study your brand, market, and current online footprint to find the biggest growth levers." },
  { icon: ClipboardList, title: "Content Planning", desc: "A monthly content calendar mapped to your goals — posts, reels, stories, ads, all aligned." },
  { icon: Wand2, title: "Design & Video Creation", desc: "Premium visuals shot and edited in-house, on-brand, on-trend, and ready to perform." },
  { icon: Rocket, title: "Campaign Launch", desc: "We schedule, publish, and ignite paid campaigns to turn impressions into real bookings." },
  { icon: LineChart, title: "Tracking & Growth", desc: "Weekly insights, monthly reports, and continuous optimization to compound your growth." },
];

export function Process() {
  return (
    <section id="process" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="How we work"
          title={
            <>
              A <span className="text-gradient">5-step system</span> that turns clicks into customers
            </>
          }
          description="No guesswork. Every project follows the same proven workflow — designed for speed, clarity and measurable growth."
        />

        <div className="relative mt-20">
          {/* Connecting line */}
          <div className="absolute left-0 right-0 top-8 hidden h-px bg-gradient-to-r from-transparent via-border to-transparent lg:block" />

          <div className="grid gap-6 lg:grid-cols-5">
            {steps.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="relative"
              >
                <div className="hover-lift relative rounded-3xl bg-gradient-card glass p-6">
                  <div className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-primary text-primary-foreground shadow-glow">
                    <s.icon className="h-6 w-6" />
                    <div className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full bg-background text-xs font-bold text-[var(--electric)] ring-2 ring-[var(--electric)]/40">
                      {i + 1}
                    </div>
                  </div>
                  <h3 className="mt-5 text-center font-display text-lg font-bold">{s.title}</h3>
                  <p className="mt-2 text-center text-sm text-muted-foreground">{s.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
