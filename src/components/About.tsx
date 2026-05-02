import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { UtensilsCrossed, Coffee, Scissors, Dumbbell, Stethoscope, Store, Sparkles } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const niches = [
  { icon: UtensilsCrossed, label: "Restaurants", delay: 0.1 },
  { icon: Coffee, label: "Cafés", delay: 0.2 },
  { icon: Scissors, label: "Salons", delay: 0.3 },
  { icon: Dumbbell, label: "Gyms", delay: 0.4 },
  { icon: Stethoscope, label: "Clinics", delay: 0.5 },
  { icon: Store, label: "Local Stores", delay: 0.6 },
];

export function About() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 25]);

  return (
    <section id="about" ref={containerRef} className="relative py-32 md:py-48 overflow-hidden">
      {/* Dynamic Background Elements */}
      <motion.div 
        style={{ y: y1, rotate }}
        className="absolute -left-20 top-20 h-96 w-96 rounded-full bg-gradient-to-br from-[var(--electric)]/20 to-transparent blur-[100px] pointer-events-none" 
      />
      <motion.div 
        style={{ y: y2, rotate: -rotate }}
        className="absolute -right-20 bottom-20 h-96 w-96 rounded-full bg-gradient-to-tr from-[var(--violet)]/20 to-transparent blur-[100px] pointer-events-none" 
      />
      
      {/* Floating particles/sparkles */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0 }}
            animate={{ 
              opacity: [0.2, 0.5, 0.2],
              y: [0, -40, 0],
              x: [0, 20, 0]
            }}
            transition={{ 
              duration: 5 + i, 
              repeat: Infinity,
              delay: i * 0.5 
            }}
            className="absolute text-[var(--electric)]/30"
            style={{ 
              top: `${20 + i * 15}%`, 
              left: `${10 + i * 20}%` 
            }}
          >
            <Sparkles size={16 + i * 4} />
          </motion.div>
        ))}
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About Brands Expansion Co."
          title={
            <>
              We build digital presence for{" "}
              <span className="text-gradient">real-world businesses</span>
            </>
          }
          description="From neighborhood cafés to thriving clinics, we partner with local brands to turn foot traffic into followers — and followers into loyal customers."
        />

        {/* Floating Niche Cards */}
        <div className="mt-20 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {niches.map((n, i) => (
            <motion.div
              key={n.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: n.delay }}
              whileHover={{ y: -10, scale: 1.05 }}
              className="relative"
            >
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ 
                  duration: 4, 
                  repeat: Infinity, 
                  ease: "easeInOut",
                  delay: i * 0.3 
                }}
                className="group flex flex-col items-center gap-4 rounded-3xl glass p-8 text-center transition-all duration-500 hover:shadow-glow hover:border-[var(--electric)]/30"
              >
                <div className="relative">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-primary text-primary-foreground shadow-glow transition-transform duration-500 group-hover:rotate-[360deg]">
                    <n.icon className="h-6 w-6" />
                  </div>
                  <div className="absolute -inset-2 rounded-2xl bg-[var(--electric)]/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <div className="text-sm font-bold tracking-tight">{n.label}</div>
              </motion.div>
            </motion.div>
          ))}
        </div>


      </div>
    </section>
  );
}

