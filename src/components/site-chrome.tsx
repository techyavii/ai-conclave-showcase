import { useEffect, useLayoutEffect, useRef, useState, type FC, type ReactNode } from "react";
import {
  Menu, X, ArrowRight, Mail,
  Linkedin, Twitter, Instagram, Facebook, Youtube,
} from "lucide-react";

export const NAV = [
  { label: "Home", href: "/" },
  { label: "About", href: "/#about" },
  { label: "Conference", href: "/conference" },
  { label: "Awards", href: "/awards" },
  { label: "Innovation", href: "/innovations" },
  { label: "Exhibitions", href: "/exhibitions" },
  // { label: "NAILO Awards", href: "/#nailo" },
  { label: "Sponsor & Partners", href: "/sponsors" },
];

export const ICON_TINTS = [
  "bg-amber-50 text-amber-600",
  "bg-blue-50 text-blue-600",
  "bg-slate-100 text-slate-600",
  "bg-teal-50 text-teal-600",
];

export const Section: FC<{ id?: string; className?: string; children: ReactNode }> = ({ id, className = "", children }) => (
  <section id={id} className={`py-20 sm:py-20 ${className}`}>
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">{children}</div>
  </section>
);

export const Eyebrow: FC<{ children: ReactNode }> = ({ children }) => (
  <span className="inline-flex items-center gap-2 rounded-full bg-secondary text-ink/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider">
    {children}
  </span>
);

export const Heading: FC<{ children: ReactNode; className?: string }> = ({ children, className = "" }) => (
  <h2 className={`mt-4 font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-ink ${className}`}>{children}</h2>
);

/** Like Heading, but shrinks its font size (via ResizeObserver) so the text
 * always stays on a single line, no matter the viewport width or copy length. */
export const SingleLineHeading: FC<{ children: ReactNode; className?: string }> = ({ children, className = "" }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useLayoutEffect(() => {
    const container = containerRef.current;
    const heading = headingRef.current;
    if (!container || !heading) return;

    const fit = () => {
      heading.style.fontSize = "";
      const containerWidth = container.clientWidth;
      const naturalWidth = heading.scrollWidth;
      if (containerWidth > 0 && naturalWidth > containerWidth) {
        const baseSize = parseFloat(getComputedStyle(heading).fontSize);
        heading.style.fontSize = `${(baseSize * containerWidth) / naturalWidth}px`;
      }
    };

    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(container);
    return () => ro.disconnect();
  }, [children]);

  return (
    <div ref={containerRef} className="w-full">
      <h2
        ref={headingRef}
        className={`mt-4 font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-ink whitespace-nowrap ${className}`}
      >
        {children}
      </h2>
    </div>
  );
};

/** For nav links that point at a hash on the home page ("/#about"): if we're
 * already on the home page, smooth-scroll instead of doing a full navigation. */
function handleAnchorNav(e: React.MouseEvent<HTMLAnchorElement>, href: string) {
  const hashIndex = href.indexOf("#");
  if (hashIndex === -1) return;
  const path = href.slice(0, hashIndex) || "/";
  const hash = href.slice(hashIndex + 1);
  const onHome = window.location.pathname === "/";
  if (path === "/" && onHome) {
    e.preventDefault();
    document.getElementById(hash)?.scrollIntoView({ behavior: "smooth" });
    window.history.pushState(null, "", `/#${hash}`);
  }
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header
      className={`sticky top-0 inset-x-0 z-50 border-b transition-all duration-300 ${
        scrolled ? "glass shadow-card border-border" : "bg-white/70 backdrop-blur-sm border-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 sm:h-20 items-center justify-between">
          <a href="/" className="flex items-center gap-2.5 shrink-0">
            <img src="/logo.png" alt="AI Literacy Conclave logo" className="h-9 w-9 object-contain rounded-lg" />
            <span className="font-display text-lg font-bold tracking-tight text-ink">
              AI Literacy Conclave <span className="text-gradient">2027</span>
            </span>
          </a>
          <nav className="hidden lg:flex items-center gap-7">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                onClick={(e) => handleAnchorNav(e, n.href)}
                className="text-sm font-medium text-ink/70 hover:text-ink transition-colors"
              >
                {n.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <a href="/register" className="hidden sm:inline-flex btn-hero btn-hero-hover">
              Register Now <ArrowRight className="h-4 w-4" />
            </a>
            <button
              onClick={() => setOpen((v) => !v)}
              className="lg:hidden grid h-10 w-10 place-items-center rounded-full text-ink"
              aria-label="Toggle menu"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>
      {open && (
        <div className="lg:hidden glass border-t border-border animate-reveal">
          <div className="px-4 py-4 space-y-2">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                onClick={(e) => { handleAnchorNav(e, n.href); setOpen(false); }}
                className="block rounded-lg px-3 py-2 text-ink/90 hover:bg-secondary hover:text-ink font-medium"
              >
                {n.label}
              </a>
            ))}
            <a
              href="/register"
              onClick={() => setOpen(false)}
              className="btn-hero btn-hero-hover w-full mt-2"
            >
              Register Now
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

export function Footer() {
  return (
    <footer className="bg-primary text-white/80 pt-20 pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-10">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5">
              <img src="/logo.png" alt="AI Literacy Conclave logo" className="h-9 w-9 object-contain rounded-lg bg-white/10" />
              <span className="font-display text-xl font-bold text-white">AI Literacy Conclave <span className="text-gradient">2027</span></span>
            </div>
            <p className="mt-5 max-w-md text-white/70 leading-relaxed">
              A landmark international conclave advancing AI Literacy for a global generation of learners, leaders and innovators.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-white/50">Organized by</span>
              <img src="/AFI_Logo.jpeg" alt="AFI Edutech logo" className="h-8 w-8 object-contain rounded-lg bg-white/10" />
              <span className="text-sm font-medium text-white/80">AFI Edutech</span>
            </div>
            <div className="mt-6 flex items-center gap-3">
              {[Linkedin, Twitter, Instagram, Facebook, Youtube].map((I, i) => (
                <a key={i} href="#" aria-label="social" className="grid h-10 w-10 place-items-center rounded-full bg-white/10 hover:bg-white/20 transition-colors">
                  <I className="h-4 w-4 text-white" />
                </a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-display text-white font-semibold">Quick Links</h4>
            <ul className="mt-5 space-y-2.5">
              {NAV.map((n) => (
                <li key={n.href}>
                  <a href={n.href} onClick={(e) => handleAnchorNav(e, n.href)} className="text-white/70 hover:text-white transition-colors text-sm">{n.label}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-display text-white font-semibold">Contact</h4>
            <ul className="mt-5 space-y-2.5">
              <li>
                <a
                  href="mailto:info@ailiteracyconclave.com"
                  className="flex items-center gap-2 text-white/70 hover:text-white transition-colors text-sm break-all"
                >
                  <Mail className="h-4 w-4 shrink-0" />
                  info@ailiteracyconclave.com
                </a>
              </li>
              <li>
                <a
                  href="mailto:afiedutech@gmail.com"
                  className="flex items-center gap-2 text-white/70 hover:text-white transition-colors text-sm break-all"
                >
                  <Mail className="h-4 w-4 shrink-0" />
                  afiedutech@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-white/60">
          <p>© 2027 AI Literacy Conclave 2027. All rights reserved.</p>
          <p>Advancing AI Literacy Worldwide.</p>
        </div>
      </div>
    </footer>
  );
}
