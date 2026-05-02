import { motion } from "framer-motion";
import { Quote, Sparkles } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import hammadImage from "../assets/hammad.png";
import leader2Image from "../assets/leader2.png";

const leaders = [
  {
    name: "Syed Muhammad Ali Naqvi",
    role: "Chairman and Director",
    image: hammadImage,
    quote: "Our mission is to bridge the gap between physical potential and digital reality, ensuring every local brand has a voice that resonates globally.",
  },
  {
    name: "M. Behzad Iqbal Rehan",
    role: "Executive Director & CEO",
    image: leader2Image,
    quote: "Digital growth isn't just about numbers; it's about storytelling. We help businesses tell their stories in a way that builds community.",
  },
];

export function Leadership() {
  return (
    <section id="leadership" className="relative py-32 md:py-48 overflow-hidden">
      {/* Dynamic Background Accents */}
      <motion.div 
        animate={{ 
          scale: [1, 1.1, 1],
          opacity: [0.1, 0.15, 0.1]
        }}
        transition={{ duration: 12, repeat: Infinity }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full pointer-events-none"
      >
        <div className="absolute top-0 left-0 h-[500px] w-[500px] rounded-full bg-[var(--electric)] opacity-20 blur-[120px]" />
        <div className="absolute bottom-0 right-0 h-[500px] w-[500px] rounded-full bg-[var(--violet)] opacity-20 blur-[120px]" />
      </motion.div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="The Minds Behind The Vision"
          title={
            <>
              Leadership that <span className="text-gradient">drives results</span>
            </>
          }
          description="Meet the visionaries who are redefining how local businesses grow."
        />

        <div className="mt-24 grid gap-12 md:grid-cols-2">
          {leaders.map((leader, i) => (
            <motion.div
              key={leader.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.3 }}
              className="relative group h-full [perspective:1000px]"
            >
              <motion.div
                animate={{ y: [0, -10, 0] }}
                whileHover={{ rotateX: 2, rotateY: -2, scale: 1.02, z: 20 }}
                transition={{ 
                  duration: 6, 
                  repeat: Infinity, 
                  ease: "easeInOut",
                  delay: i * 0.8,
                  // for hover transitions, override duration
                  rotateX: { duration: 0.4 },
                  rotateY: { duration: 0.4 },
                  scale: { duration: 0.4 },
                  z: { duration: 0.4 }
                }}
                className="relative h-full flex flex-col overflow-visible rounded-[3rem] glass p-10 md:p-12 transition-all duration-500 hover:shadow-2xl hover:shadow-[var(--electric)]/20 border border-white/5 hover:border-[var(--electric)]/30 [transform-style:preserve-3d]"
              >
                <div className="grid gap-10 lg:grid-cols-2 items-center flex-1">
                  {/* Image wrapper with Floating effect */}
                  <div className="relative [transform-style:preserve-3d] [transform:translateZ(10px)]">
                    <motion.div 
                      whileHover={{ scale: 1.05, rotateZ: 2 }}
                      className="aspect-[4/5] overflow-hidden rounded-3xl ring-1 ring-white/10 shadow-elegant"
                    >
                      <img
                        src={leader.image}
                        alt={leader.name}
                        className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-110"
                      />
                    </motion.div>
                    <div className="absolute -bottom-6 -right-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-primary text-primary-foreground shadow-glow transform group-hover:rotate-12 transition-transform duration-500 [transform:translateZ(20px)]">
                      <Quote className="h-6 w-6" />
                    </div>
                  </div>

                  {/* Text content */}
                  <div className="flex flex-col h-full justify-center [transform:translateZ(10px)]">
                    <div>
                      <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[var(--electric)] ring-1 ring-primary/20">
                        <Sparkles size={12} />
                        {leader.role}
                      </div>
                      <h3 className="mt-6 font-display text-4xl font-bold tracking-tight">{leader.name}</h3>
                    </div>
                    <div className="mt-8 relative flex-1">
                      <p className="relative z-10 text-xl italic text-muted-foreground leading-relaxed transition-colors group-hover:text-foreground/90">
                        "{leader.quote}"
                      </p>
                    </div>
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

