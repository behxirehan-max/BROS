import { motion } from "framer-motion";
import { ArrowRight, Star, Palette, Megaphone, Smartphone, Layers, Monitor } from "lucide-react";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-24 md:pt-40 md:pb-32">
      {/* Background layers */}
      <div className="absolute inset-0 bg-gradient-hero" />
      <div className="absolute inset-0 grid-bg" />
      <div className="pointer-events-none absolute -left-32 top-20 h-96 w-96 rounded-full bg-[var(--electric)] opacity-20 blur-3xl animate-blob" />
      <div className="pointer-events-none absolute -right-32 top-40 h-96 w-96 rounded-full bg-[var(--violet)] opacity-20 blur-3xl animate-blob [animation-delay:-6s]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.05 }}
              className="mt-6 font-display text-5xl font-bold leading-[1.05] tracking-tight md:text-6xl lg:text-7xl"
            >
              Taking <span className="text-gradient">Physical Businesses</span>
              <br />
              Into the Digital World
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="mt-6 max-w-xl text-lg text-muted-foreground"
            >
              We help restaurants and local brands grow online through content creation,
              social media marketing, ads, websites, and creative digital strategies.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <a
                href="#work"
                className="group inline-flex items-center gap-2 rounded-xl bg-gradient-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-glow transition-transform hover:scale-[1.03]"
              >
                View Our Work
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </motion.div>

            </div>

          {/* Animated Branding Graphic */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative mx-auto aspect-square w-full max-w-md flex items-center justify-center">
              {/* Spinning Orbital Rings */}
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                className="absolute w-72 h-72 rounded-full border border-[var(--electric)]/30 border-dashed"
              />
              <motion.div 
                animate={{ rotate: -360 }}
                transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                className="absolute w-96 h-96 rounded-full border border-[var(--violet)]/20"
              />
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                className="absolute w-56 h-56 rounded-full border border-[var(--ember)]/20 border-dotted"
              />

              {/* Core Branding Centerpiece */}
              <motion.div
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="relative z-10 w-52 h-52 rounded-[3rem] bg-gradient-primary shadow-glow flex flex-col items-center justify-center overflow-hidden"
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.4),transparent_50%)]" />
                <motion.div
                  animate={{ scale: [1, 1.15, 1], rotate: [0, 5, -5, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                >
                  <Palette className="w-20 h-20 text-primary-foreground drop-shadow-xl" />
                </motion.div>
                <span className="mt-4 font-display font-bold text-primary-foreground tracking-widest uppercase text-sm drop-shadow-md">
                  Branding
                </span>
              </motion.div>

              {/* Orbiting Icons */}
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute w-96 h-96 pointer-events-none"
              >
                <motion.div 
                  animate={{ rotate: -360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="absolute -top-4 left-1/2 -translate-x-1/2 w-16 h-16 rounded-2xl glass flex items-center justify-center shadow-elegant border border-[var(--electric)]/40 backdrop-blur-md"
                >
                  <Megaphone className="w-8 h-8 text-[var(--electric)]" />
                </motion.div>
              </motion.div>

              <motion.div 
                animate={{ rotate: -360 }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                className="absolute w-72 h-72 pointer-events-none"
              >
                <motion.div 
                  animate={{ rotate: 360 }}
                  transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                  className="absolute bottom-0 right-0 w-14 h-14 rounded-full glass flex items-center justify-center shadow-violet border border-[var(--violet)]/40 backdrop-blur-md"
                >
                  <Smartphone className="w-6 h-6 text-[var(--violet)]" />
                </motion.div>
              </motion.div>
              
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                className="absolute w-56 h-56 pointer-events-none"
              >
                <motion.div 
                  animate={{ rotate: -360 }}
                  transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                  className="absolute bottom-0 left-0 w-12 h-12 rounded-xl glass flex items-center justify-center shadow-glow border border-[var(--ember)]/40 backdrop-blur-md"
                >
                  <Layers className="w-5 h-5 text-[var(--ember)]" />
                </motion.div>
              </motion.div>

              <motion.div 
                animate={{ rotate: -360 }}
                transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
                className="absolute w-80 h-80 pointer-events-none"
              >
                <motion.div 
                  animate={{ rotate: 360 }}
                  transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
                  className="absolute top-1/4 -right-4 w-14 h-14 rounded-2xl glass flex items-center justify-center shadow-glow border border-emerald-500/40 backdrop-blur-md"
                >
                  <Monitor className="w-6 h-6 text-emerald-400" />
                </motion.div>
              </motion.div>

              {/* Floating Tags */}
              <motion.div 
                animate={{ y: [0, -10, 0], x: [0, 5, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="absolute -left-6 top-1/4 rounded-2xl glass px-5 py-2.5 shadow-glow border border-[var(--electric)]/20"
              >
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-[var(--electric)] animate-pulse" />
                  <div className="text-xs font-bold uppercase tracking-widest text-gradient">Visual Identity</div>
                </div>
              </motion.div>

              <motion.div 
                animate={{ y: [0, 15, 0], x: [0, -5, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
                className="absolute -right-10 bottom-1/3 rounded-2xl glass px-5 py-2.5 shadow-violet border border-[var(--violet)]/20"
              >
                <div className="flex items-center gap-2">
                  <div className="text-xs font-bold uppercase tracking-widest text-[var(--violet)]">Design System</div>
                  <div className="w-2 h-2 rounded-full bg-[var(--violet)] animate-pulse" />
                </div>
              </motion.div>

              <motion.div 
                animate={{ y: [0, -12, 0], x: [0, 8, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 1.0 }}
                className="absolute right-0 top-1/4 rounded-2xl glass px-5 py-2.5 shadow-glow border border-emerald-500/20 z-20"
              >
                <div className="flex items-center gap-2">
                  <div className="text-xs font-bold uppercase tracking-widest text-emerald-400">Web System</div>
                  <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

