import { useState, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const categories = [
  "Restaurant Campaigns",
  "Social Media Posts",
  "Reels & Videos",
  "Website Projects",
  "Branding Designs",
] as const;

type Category = (typeof categories)[number];

const work: Record<Category, { title: string; subtitle: string; gradient: string; emoji: string }[]> = {
  "Restaurant Campaigns": [
    { title: "Bella Vita Kitchen", subtitle: "Summer menu launch — 312% reach", gradient: "from-[var(--ember)] to-[var(--violet)]", emoji: "🍝" },
    { title: "Sakura Ramen House", subtitle: "Grand opening campaign", gradient: "from-[var(--violet)] to-[var(--electric)]", emoji: "🍜" },
    { title: "Coastline Grill", subtitle: "Weekend brunch boost", gradient: "from-[var(--electric)] to-[var(--ember)]", emoji: "🥂" },
  ],
  "Social Media Posts": [
    { title: "Olive & Oak Café", subtitle: "Monthly feed redesign", gradient: "from-[var(--electric)] to-[var(--violet)]", emoji: "☕" },
    { title: "Studio Lumière", subtitle: "Carousel ad series", gradient: "from-[var(--violet)] to-[var(--ember)]", emoji: "💄" },
    { title: "FitForge Gym", subtitle: "Weekly motivation grid", gradient: "from-[var(--ember)] to-[var(--electric)]", emoji: "💪" },
  ],
  "Reels & Videos": [
    { title: "Nordic Bistro", subtitle: "Behind-the-scenes reel — 1.2M views", gradient: "from-[var(--violet)] to-[var(--electric)]", emoji: "🎬" },
    { title: "Roast & Co", subtitle: "ASMR coffee series", gradient: "from-[var(--ember)] to-[var(--violet)]", emoji: "🎥" },
    { title: "Urban Cuts Salon", subtitle: "Transformation shorts", gradient: "from-[var(--electric)] to-[var(--violet)]", emoji: "✂️" },
  ],
  "Website Projects": [
    { title: "Mama Rosa's", subtitle: "Online ordering site", gradient: "from-[var(--electric)] to-[var(--ember)]", emoji: "🌐" },
    { title: "PureSmile Clinic", subtitle: "Booking-first redesign", gradient: "from-[var(--violet)] to-[var(--electric)]", emoji: "🦷" },
    { title: "The Local Loaf", subtitle: "Bakery storefront", gradient: "from-[var(--ember)] to-[var(--violet)]", emoji: "🥐" },
  ],
  "Branding Designs": [
    { title: "Harbor & Hops", subtitle: "Full identity system", gradient: "from-[var(--violet)] to-[var(--ember)]", emoji: "🍺" },
    { title: "Botanic Studio", subtitle: "Logo + packaging", gradient: "from-[var(--electric)] to-[var(--violet)]", emoji: "🌿" },
    { title: "Velvet Nails Bar", subtitle: "Rebrand & menu cards", gradient: "from-[var(--ember)] to-[var(--electric)]", emoji: "💅" },
  ],
};

export function Portfolio() {
  const [active, setActive] = useState<Category>(categories[0]);
  const [index, setIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 80]);

  const items = work[active];
  const next = () => setIndex((i) => (i + 1) % items.length);
  const prev = () => setIndex((i) => (i - 1 + items.length) % items.length);

  const select = (c: Category) => {
    setActive(c);
    setIndex(0);
  };

  return (
    <section id="work" ref={sectionRef} className="relative py-32 md:py-48 overflow-hidden">
      {/* Dynamic Background Elements */}
      <motion.div 
        style={{ y: y1 }}
        className="absolute -left-20 top-40 h-[500px] w-[500px] rounded-full bg-[var(--electric)]/10 blur-[120px] pointer-events-none" 
      />
      <motion.div 
        style={{ y: y2 }}
        className="absolute -right-20 bottom-40 h-[500px] w-[500px] rounded-full bg-[var(--violet)]/10 blur-[120px] pointer-events-none" 
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Selected work"
          title={
            <>
              Real campaigns. <span className="text-gradient">Real growth.</span>
            </>
          }
          description="A glimpse at recent projects across restaurants, cafés and local brands."
        />

        {/* Tabs with Enhanced Animation */}
        <div className="mt-16 flex flex-wrap justify-center gap-3">
          {categories.map((c) => (
            <motion.button
              key={c}
              onClick={() => select(c)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`relative rounded-2xl px-6 py-3 text-sm font-bold transition-all duration-300 ${
                active === c
                  ? "bg-gradient-primary text-primary-foreground shadow-glow"
                  : "glass text-muted-foreground hover:text-foreground"
              }`}
            >
              {active === c && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute inset-0 rounded-2xl bg-gradient-primary shadow-glow"
                  transition={{ type: "spring", bounce: 0.3, duration: 0.6 }}
                />
              )}
              <span className="relative z-10">{c}</span>
            </motion.button>
          ))}
        </div>

        {/* Carousel with Floating Effect */}
        <div className="relative mt-20">
          <div className="grid gap-8 md:grid-cols-3">
            <AnimatePresence mode="wait">
              {items.map((item, i) => (
                <motion.div
                  key={`${active}-${item.title}`}
                  initial={{ opacity: 0, scale: 0.9, y: 30 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: -20 }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="relative group"
                >
                  <motion.div
                    animate={{ y: [0, -10, 0] }}
                    transition={{ 
                      duration: 6, 
                      repeat: Infinity, 
                      ease: "easeInOut",
                      delay: i * 0.5 
                    }}
                    className={`relative overflow-hidden rounded-[2.5rem] glass transition-all duration-500 group-hover:shadow-glow group-hover:border-[var(--electric)]/30 ${
                      i === index ? "md:ring-2 md:ring-[var(--electric)]/30" : ""
                    }`}
                  >
                    <div
                      className={`relative aspect-[4/5] bg-gradient-to-br ${item.gradient} flex items-center justify-center overflow-hidden`}
                    >
                      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.25),transparent_50%)]" />
                      <div className="absolute inset-0 grid-bg opacity-20" />
                      
                      <motion.div 
                        animate={{ rotate: [0, 5, 0, -5, 0] }}
                        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                        className="relative text-8xl drop-shadow-2xl transition-transform duration-700 group-hover:scale-110"
                      >
                        {item.emoji}
                      </motion.div>
                      
                      <div className="absolute bottom-5 left-5 rounded-full glass px-4 py-1.5 text-[11px] font-bold uppercase tracking-widest">
                        {active}
                      </div>
                    </div>
                    
                    <div className="p-8">
                      <div className="flex items-center justify-between">
                        <h3 className="font-display text-xl font-bold">{item.title}</h3>
                        <Sparkles size={16} className="text-[var(--electric)] opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                      <p className="mt-2 text-sm text-muted-foreground leading-relaxed transition-colors group-hover:text-foreground/80">
                        {item.subtitle}
                      </p>
                    </div>
                  </motion.div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Mobile Arrows with Glassmorphism */}
          <div className="mt-10 flex items-center justify-center gap-4 md:hidden">
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={prev}
              className="flex h-12 w-12 items-center justify-center rounded-2xl glass hover:bg-secondary transition-colors"
              aria-label="Previous"
            >
              <ChevronLeft className="h-6 w-6" />
            </motion.button>
            <div className="text-sm font-bold tracking-widest text-muted-foreground">
              {index + 1} <span className="mx-1 text-muted-foreground/30">/</span> {items.length}
            </div>
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={next}
              className="flex h-12 w-12 items-center justify-center rounded-2xl glass hover:bg-secondary transition-colors"
              aria-label="Next"
            >
              <ChevronRight className="h-6 w-6" />
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
}

