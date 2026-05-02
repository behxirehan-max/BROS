import { motion } from "framer-motion";
import {
  Camera,
  LayoutGrid,
  Film,
  Megaphone,
  Code2,
  MessageCircle,
  Palette,
  TrendingUp,
  Sparkles,
  Calculator,
  LayoutTemplate,
  Cpu
} from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const services = [
  {
    icon: Camera,
    title: "Content Creation",
    desc: "Scroll-stopping photos and stories shot on-site, designed to make your brand feel alive online.",
    delay: 0.1,
  },
  {
    icon: LayoutGrid,
    title: "Social Media Post Design",
    desc: "Cohesive feed designs that turn casual scrollers into curious customers and repeat visitors.",
    delay: 0.2,
  },
  {
    icon: Film,
    title: "Video Editing & Reels",
    desc: "Trend-savvy reels and shorts edited for reach — punchy cuts, clean motion, and your brand voice.",
    delay: 0.3,
  },
  {
    icon: Megaphone,
    title: "Paid Ads Campaigns",
    desc: "Meta, Google and TikTok ads engineered for ROI, with creative tested weekly to keep results high.",
    delay: 0.4,
  },
  {
    icon: Code2,
    title: "Website Development",
    desc: "Lightning-fast websites and landing pages built to convert lookers into bookings and orders.",
    delay: 0.5,
  },
  {
    icon: MessageCircle,
    title: "Social Media Management",
    desc: "Daily posting, replies, and community care — handled by humans who actually love your brand.",
    delay: 0.6,
  },
  {
    icon: Palette,
    title: "Branding & Creative Ideas",
    desc: "Logos, palettes, voice and visual systems that make your local business feel unmistakably premium.",
    delay: 0.7,
  },
  {
    icon: TrendingUp,
    title: "Business Growth Strategy",
    desc: "Data-driven roadmaps to scale revenue — content, ads, retention and offers that compound monthly.",
    delay: 0.8,
  },
  {
    icon: Calculator,
    title: "POS Systems",
    desc: "Streamline your retail or restaurant operations with our robust, cloud-based Point of Sale systems.",
    delay: 0.9,
  },
  {
    icon: LayoutTemplate,
    title: "Web Portals",
    desc: "Secure, custom-built client and admin portals to manage your data, users, and workflows efficiently.",
    delay: 1.0,
  },
  {
    icon: Cpu,
    title: "Custom Software",
    desc: "Tailor-made software solutions designed to automate your unique business processes and scale operations.",
    delay: 1.1,
  },
];

export function Services() {
  return (
    <section id="services" className="relative py-32 md:py-48 overflow-hidden">
      {/* Animated Background Orbs */}
      <motion.div 
        animate={{ 
          scale: [1, 1.2, 1],
          x: [0, 50, 0],
          y: [0, -30, 0] 
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        className="absolute top-1/4 right-0 h-96 w-96 rounded-full bg-[var(--electric)]/10 blur-[100px] pointer-events-none" 
      />
      <motion.div 
        animate={{ 
          scale: [1, 1.3, 1],
          x: [0, -60, 0],
          y: [0, 40, 0] 
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-1/4 left-0 h-96 w-96 rounded-full bg-[var(--violet)]/10 blur-[100px] pointer-events-none" 
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="What we do"
          title={
            <>
              A complete <span className="text-gradient">digital toolkit</span>
              <br />
              under one roof
            </>
          }
          description="From the first photo to the final ad click — every service you need to grow online."
        />

        <div className="mt-20 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: s.delay }}
              className="relative"
            >
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ 
                  duration: 5, 
                  repeat: Infinity, 
                  ease: "easeInOut",
                  delay: i * 0.4 
                }}
                className="group relative h-full overflow-hidden rounded-[2.5rem] bg-gradient-card glass p-8 transition-all duration-500 hover:shadow-glow hover:border-[var(--electric)]/30"
              >
                <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-gradient-primary opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-40" />
                
                <div className="relative mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-primary text-primary-foreground shadow-glow group-hover:scale-110 transition-transform duration-500">
                  <s.icon className="h-6 w-6" />
                </div>
                
                <h3 className="relative font-display text-xl font-bold tracking-tight">{s.title}</h3>
                <p className="relative mt-3 text-sm leading-relaxed text-muted-foreground transition-colors group-hover:text-foreground/80">
                  {s.desc}
                </p>
                
                <div className="mt-6 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[var(--electric)] opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500">
                  <Sparkles size={12} />
                  Learn More
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

