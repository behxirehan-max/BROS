import { motion } from "framer-motion";
import { Quote, Star, Sparkles } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const testimonials = [
  {
    quote:
      "Within two months our reels were everywhere and the dining room was full on weekdays. Brands Expansion Co. gets restaurants in a way no agency we tried did.",
    name: "Marco Rinaldi",
    role: "Owner, Bella Vita Kitchen",
    initials: "MR",
    color: "from-[var(--ember)] to-[var(--violet)]",
    delay: 0.1,
  },
  {
    quote:
      "They rebranded our salon, ran our ads, and built a booking site — all in one quarter. New client requests tripled and we finally feel premium online.",
    name: "Aisha Karim",
    role: "Founder, Velvet Nails Bar",
    initials: "AK",
    color: "from-[var(--electric)] to-[var(--violet)]",
    delay: 0.2,
  },
  {
    quote:
      "Our gym membership grew 38% in 90 days. The content team actually shows up, films us, and ships work that looks like a big-city brand.",
    name: "David Chen",
    role: "Co-owner, FitForge Gym",
    initials: "DC",
    color: "from-[var(--violet)] to-[var(--electric)]",
    delay: 0.3,
  },
];

export function Testimonials() {
  return (
    <section className="relative py-32 md:py-48 overflow-hidden">
      {/* Dynamic Background Blurs */}
      <motion.div 
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.1, 0.2, 0.1]
        }}
        transition={{ duration: 10, repeat: Infinity }}
        className="absolute top-0 left-1/4 h-[400px] w-[400px] rounded-full bg-[var(--electric)] blur-[120px] pointer-events-none" 
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Client love"
          title={
            <>
              What local owners <span className="text-gradient">say about us</span>
            </>
          }
        />

        <div className="mt-20 grid gap-8 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: t.delay }}
              className="relative"
            >
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ 
                  duration: 5, 
                  repeat: Infinity, 
                  ease: "easeInOut",
                  delay: i * 0.6 
                }}
                className="group relative flex h-full flex-col rounded-[2.5rem] bg-gradient-card glass p-10 transition-all duration-500 hover:shadow-glow hover:border-[var(--electric)]/30"
              >
                <div className="absolute right-8 top-8 opacity-10 group-hover:opacity-20 transition-opacity">
                  <Quote className="h-12 w-12 text-[var(--electric)]" />
                </div>
                
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, k) => (
                    <Star key={k} className="h-4 w-4 fill-[var(--ember)] text-[var(--ember)]" />
                  ))}
                  <Sparkles size={14} className="ml-2 text-[var(--electric)]" />
                </div>
                
                <p className="mt-8 flex-1 text-lg italic leading-relaxed text-foreground/90 transition-colors group-hover:text-foreground">
                  "{t.quote}"
                </p>
                
                <div className="mt-10 flex items-center gap-4">
                  <div
                    className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${t.color} font-display text-xl font-bold text-primary-foreground shadow-glow transform group-hover:rotate-6 transition-transform duration-500`}
                  >
                    {t.initials}
                  </div>
                  <div>
                    <div className="font-display text-lg font-bold tracking-tight">{t.name}</div>
                    <div className="text-xs font-bold uppercase tracking-widest text-muted-foreground">{t.role}</div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

