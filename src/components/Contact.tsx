import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MessageCircle, Instagram, Facebook, Linkedin, Send, Phone } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const services = [
  "Content Creation",
  "Social Media Management",
  "Video & Reels",
  "Paid Ads",
  "Website Development",
  "POS Systems",
  "Web Portals",
  "Custom Software",
  "Branding",
  "Full Growth Package",
];

export function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [showWaNumbers, setShowWaNumbers] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    (e.currentTarget as HTMLFormElement).reset();
  };

  return (
    <section id="contact" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Let's talk"
          title={
            <>
              Ready to grow your <span className="text-gradient">local brand?</span>
            </>
          }
          description="Tell us about your business. You'll get a free strategy call within 24 hours."
        />

        <div className="mt-16 grid gap-8 lg:grid-cols-5">
          {/* Form */}
          <motion.form
            onSubmit={onSubmit}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl bg-gradient-card glass p-8 lg:col-span-3"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Your Name" name="name" placeholder="Maria Lopez" required />
              <Field label="Business Name" name="business" placeholder="Bella Vita Kitchen" required />
              <Field label="Phone Number" name="phone" type="tel" placeholder="+1 555 123 4567" />
              <Field label="Email" name="email" type="email" placeholder="hello@yourbrand.com" required />

              <div className="sm:col-span-2">
                <label className="mb-2 block text-xs font-medium uppercase tracking-widest text-muted-foreground">
                  Service Needed
                </label>
                <select
                  name="service"
                  required
                  defaultValue=""
                  className="w-full rounded-xl bg-secondary px-4 py-3 text-sm text-foreground outline-none ring-1 ring-border transition focus:ring-[var(--electric)]"
                >
                  <option value="" disabled>Select a service</option>
                  {services.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="mb-2 block text-xs font-medium uppercase tracking-widest text-muted-foreground">
                  Message
                </label>
                <textarea
                  name="message"
                  rows={4}
                  placeholder="Tell us about your business and goals…"
                  className="w-full resize-none rounded-xl bg-secondary px-4 py-3 text-sm text-foreground outline-none ring-1 ring-border transition placeholder:text-muted-foreground focus:ring-[var(--electric)]"
                />
              </div>
            </div>

            <button
              type="submit"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-glow transition-transform hover:scale-[1.01] sm:w-auto"
            >
              {submitted ? "Thanks — we'll be in touch!" : "Send Message"}
              <Send className="h-4 w-4" />
            </button>
          </motion.form>

          {/* Side info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-col gap-4 lg:col-span-2"
          >
            <div className="relative rounded-2xl bg-gradient-card glass p-5">
              <button
                type="button"
                onClick={() => setShowWaNumbers(!showWaNumbers)}
                className="hover-lift group flex w-full items-center gap-4 text-left"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#25D366]/15 text-[#25D366]">
                  <MessageCircle className="h-5 w-5" />
                </div>
                <div className="flex-1">
                  <div className="text-xs uppercase tracking-widest text-muted-foreground">
                    Chat on WhatsApp
                  </div>
                  <div className="font-semibold">Select a number</div>
                </div>
                <span className="text-sm font-semibold text-[#25D366] transition-transform" style={{ transform: showWaNumbers ? 'rotate(90deg)' : 'rotate(0deg)' }}>
                  →
                </span>
              </button>
              
              {showWaNumbers && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  className="mt-4 flex flex-col gap-3 border-t border-white/10 pt-4"
                >
                  <a href="https://wa.me/923184380277" target="_blank" rel="noreferrer" className="text-sm font-semibold hover:text-[#25D366] transition-colors flex items-center gap-2"><MessageCircle className="h-4 w-4"/> +92 318 4380277</a>
                  <a href="https://wa.me/923237121499" target="_blank" rel="noreferrer" className="text-sm font-semibold hover:text-[#25D366] transition-colors flex items-center gap-2"><MessageCircle className="h-4 w-4"/> +92 323 7121499</a>
                  <a href="https://wa.me/923286556600" target="_blank" rel="noreferrer" className="text-sm font-semibold hover:text-[#25D366] transition-colors flex items-center gap-2"><MessageCircle className="h-4 w-4"/> +92 328 6556600</a>
                </motion.div>
              )}
            </div>

            <div className="flex items-start gap-4 rounded-2xl bg-gradient-card glass p-5">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-primary text-primary-foreground shadow-glow shrink-0">
                <Mail className="h-5 w-5" />
              </div>
              <div className="flex-1 overflow-hidden">
                <div className="text-xs uppercase tracking-widest text-muted-foreground mb-1">
                  Email us
                </div>
                <a href="mailto:behzadrehan3@gmail.com" className="block font-semibold text-sm truncate hover:text-[var(--electric)] transition-colors">behzadrehan3@gmail.com</a>
                <a href="mailto:naqviali512149@gmail.com" className="block font-semibold text-sm truncate hover:text-[var(--electric)] transition-colors mt-1">naqviali512149@gmail.com</a>
              </div>
            </div>

            <div className="flex items-start gap-4 rounded-2xl bg-gradient-card glass p-5">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--violet)]/20 text-[var(--violet)] shrink-0">
                <Phone className="h-5 w-5" />
              </div>
              <div className="flex-1">
                <div className="text-xs uppercase tracking-widest text-muted-foreground mb-1">
                  Call us
                </div>
                <a href="tel:+923184380277" className="block font-semibold text-sm hover:text-[var(--violet)] transition-colors">+92 318 4380277</a>
                <a href="tel:+923237121499" className="block font-semibold text-sm hover:text-[var(--violet)] transition-colors mt-1">+92 323 7121499</a>
                <a href="tel:+923286556600" className="block font-semibold text-sm hover:text-[var(--violet)] transition-colors mt-1">+92 328 6556600</a>
              </div>
            </div>

            <div className="rounded-2xl bg-gradient-card glass p-5">
              <div className="text-xs uppercase tracking-widest text-muted-foreground">
                Follow us
              </div>
              <div className="mt-3 flex gap-3">
                {[
                  { Icon: Instagram, href: "#" },
                  { Icon: Facebook, href: "#" },
                  { Icon: Linkedin, href: "#" },
                ].map(({ Icon, href }, i) => (
                  <a
                    key={i}
                    href={href}
                    className="flex h-11 w-11 items-center justify-center rounded-xl bg-secondary text-foreground transition-all hover:bg-gradient-primary hover:text-primary-foreground hover:shadow-glow"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  required,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="mb-2 block text-xs font-medium uppercase tracking-widest text-muted-foreground">
        {label}
      </label>
      <input
        type={type}
        name={name}
        required={required}
        placeholder={placeholder}
        className="w-full rounded-xl bg-secondary px-4 py-3 text-sm text-foreground outline-none ring-1 ring-border transition placeholder:text-muted-foreground focus:ring-[var(--electric)]"
      />
    </div>
  );
}
