import { Sparkles, Instagram, Facebook, Linkedin } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative border-t border-border bg-gradient-to-b from-transparent to-[oklch(0.1_0.03_265)] pt-16 pb-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <a href="#top" className="flex items-center gap-2">
              <div className="flex h-10 w-auto items-center justify-center">
                <img src="/src/assets/logo.png" alt="Brands Expansion Co." className="h-10 w-auto" />
              </div>
              <div className="font-display text-lg font-bold">
                Brands <span className="text-gradient">Expansion Co.</span>
              </div>
            </a>
            <p className="mt-4 max-w-sm text-sm text-muted-foreground">
              The digital partner for restaurants, cafés and local brands. We turn
              physical businesses into thriving online experiences.
            </p>
            <div className="mt-5 flex gap-3">
              {[Instagram, Facebook, Linkedin].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-secondary text-foreground transition-all hover:bg-gradient-primary hover:text-primary-foreground"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-3">
            <div className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              Quick Links
            </div>
            <ul className="mt-4 space-y-2 text-sm">
              {[
                { l: "About", h: "#about" },
                { l: "Process", h: "#process" },
                { l: "Our Work", h: "#work" },
                { l: "Packages", h: "#packages" },
                { l: "Contact", h: "#contact" },
              ].map((i) => (
                <li key={i.l}>
                  <a href={i.h} className="text-muted-foreground transition-colors hover:text-foreground">
                    {i.l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <div className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              Services
            </div>
            <ul className="mt-4 grid grid-cols-2 gap-2 text-sm">
              {[
                "Content Creation",
                "Reels & Video",
                "Paid Ads",
                "Web Development",
                "Branding",
                "Social Management",
              ].map((s) => (
                <li key={s}>
                  <a href="#services" className="text-muted-foreground transition-colors hover:text-foreground">
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row">
          <div>© {new Date().getFullYear()} Brands Expansion Co. All rights reserved.</div>
          <div className="flex gap-5">
            <a href="#" className="hover:text-foreground transition-colors">Privacy</a>
            <a href="#" className="hover:text-foreground transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
