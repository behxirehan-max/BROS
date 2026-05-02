import { motion } from "framer-motion";
import { MapPin, Lightbulb, Layers, Wallet, Target, Award } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const reasons = [
  { icon: MapPin, title: "Local business focused", desc: "We specialize in restaurants, cafés and neighborhood brands — not enterprise fluff." },
  { icon: Lightbulb, title: "Creative content ideas", desc: "Fresh concepts every month, built around your audience and your offers." },
  { icon: Layers, title: "Complete digital solution", desc: "Content, ads, websites, branding — one team, one brief, no chasing freelancers." },
  { icon: Wallet, title: "Affordable packages", desc: "Pricing scoped to small-business reality, with custom quotes that fit your goals." },
  { icon: Target, title: "Result-driven marketing", desc: "Every campaign tied to a number — bookings, orders, calls, revenue. Not vanity." },
  { icon: Award, title: "Professional design quality", desc: "Premium visuals that make your brand feel like the best on the block." },
];

export function WhyUs() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Why Brands Expansion Co."
          title={
            <>
              Built for local. <span className="text-gradient">Made to grow.</span>
            </>
          }
          description="Six reasons clients stay with us long after the first campaign launches."
        />

        <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {reasons.map((r, i) => (
            <motion.div
              key={r.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.07 }}
              className="hover-lift group flex gap-4 rounded-3xl bg-gradient-card glass p-6"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-primary text-primary-foreground shadow-glow transition-transform group-hover:rotate-6">
                <r.icon className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display text-lg font-bold">{r.title}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground">{r.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
