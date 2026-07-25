import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type FC, type ReactNode } from "react";
import {
  Menu, X, Sparkles, Calendar, MapPin, Mail, Phone, ArrowRight, ArrowUpRight,
  Rocket, GraduationCap, Award, BookOpen, Package, Building2, Newspaper, Trophy, Lightbulb,
  Users, Globe2, Network, Presentation, Brain, Star, ChevronRight,
  Linkedin, Twitter, Instagram, Facebook, Youtube,
} from "lucide-react";
import { useReveal } from "@/hooks/use-reveal";

import heroBg from "@/assets/hero-ai.jpg";
import aboutImg from "@/assets/about-ai.jpg";
import nailoImg from "@/assets/nailo.jpg";
import speakerPh from "@/assets/speaker-placeholder.jpg";
import g1 from "@/assets/gallery-1.jpg";
import g2 from "@/assets/gallery-2.jpg";
import g3 from "@/assets/gallery-3.jpg";
import g4 from "@/assets/gallery-4.jpg";
import g5 from "@/assets/gallery-5.jpg";
import g6 from "@/assets/gallery-6.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AI Conclave 2027 — AI Literacy Summit | 28 March 2027" },
      { name: "description", content: "AI Conclave 2027 unites global universities, industry pioneers and innovators for an international summit on AI Literacy on 28th March 2027." },
      { property: "og:title", content: "AI Conclave 2027 — AI Literacy Summit" },
      { property: "og:description", content: "A premier international AI Literacy summit — speakers from Cardiff Metropolitan, Goldsmiths, Piraeus, USF, Leicester, Essex, MAHE and more." },
    ],
  }),
  component: Home,
});

/* ---------------- Data ---------------- */
const NAV = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Speakers", href: "#speakers" },
  { label: "Collaborations", href: "#collaborations" },
  { label: "Industry Partners", href: "#partners" },
  { label: "Nailo", href: "#nailo" },
  { label: "Events", href: "#events" },
  { label: "Contact", href: "#contact" },
];

const SPEAKERS = [
  { name: "Dr Ginu Rajan", designation: "Reader in Sensor Technologies, Cardiff School of Technologies", institution: "Cardiff Metropolitan University, UK", country: "UK" },
  { name: "George A. Tsihrintzis", designation: "University of Piraeus", institution: "Greece", country: "Greece" },
  { name: "Bhuvan Unhelkar", designation: "College of Business, University of South Florida", institution: "USA", country: "USA" },
  { name: "Dr. Utku Kose", designation: "Suleyman Demirel University", institution: "Turkey", country: "Turkey" },
  { name: "Zahid Akhtar, PhD", designation: "Department of Electrical and Computer Engineering, State University of New York Polytechnic Institute", institution: "USA", country: "USA" },
  { name: "Akshi Kumar", designation: "Goldsmiths, University of London", institution: "UK", country: "UK" },
  { name: "Veronica Greis Andia Flores", designation: "Director, INCUNALAB (Business Incubator), Universidad Nacional del Altiplano", institution: "Peru", country: "Peru" },
  { name: "Fred Torres Cruz", designation: "Researcher & Innovation/Technology Management Specialist, Parque Científico y Tecnológico, Universidad Nacional del Altiplano", institution: "Peru", country: "Peru" },
  { name: "Larisa Soldatova", designation: "Goldsmiths, University of London", institution: "UK", country: "UK" },
  { name: "Jennifer George", designation: "Goldsmiths, University of London", institution: "UK", country: "UK" },
  { name: "Marco Gillies", designation: "Goldsmiths, University of London", institution: "UK", country: "UK" },
  { name: "Dr Rajkumar Rathore", designation: "Senior Lecturer in Computer Science & Programme Director MSc Computing and IT, Cardiff School of Technologies", institution: "Cardiff Metropolitan University, UK", country: "UK" },
  { name: "Prof. Ali Kashif Bashir", designation: "Computer Networks and Cybersecurity", institution: "Manchester Metropolitan University, UK", country: "UK" },
  { name: "Yu-Dong Zhang", designation: "University of Leicester", institution: "LE1 7RH, UK", country: "UK" },
  { name: "Md Fashiar Rahman", designation: "THE UNIVERSITY OF TEXAS AT EL PASO", institution: "Texas, USA", country: "USA" },
  { name: "S.M. Atikur Rahman", designation: "THE UNIVERSITY OF TEXAS AT EL PASO", institution: "Texas, USA", country: "USA" },
  { name: "Jamie Ward", designation: "Goldsmiths, University of London", institution: "UK", country: "UK" },
  { name: "Prof. Martin Reed", designation: "University of Essex", institution: "UK", country: "UK" },
  { name: "Dr. Vishal Krishna Singh", designation: "University of Essex", institution: "UK", country: "UK" },
  { name: "Iulian Ciocoiu", designation: "Gheorghe Asachi Technical University of Iasi, Romania", institution: "Romania", country: "Romania" },
  { name: "Marius Hăgan", designation: "Gheorghe Asachi Technical University of Iasi, Romania", institution: "Romania", country: "Romania" },
  { name: "S. Sudhindra, Pro Vice Chancellor", designation: "MAHE Dubai, UAE", institution: "UAE", country: "UAE" },
  { name: "Balamurugan Balusamy", designation: "Manipal Academy of Higher Education, Dubai Campus", institution: "UAE", country: "UAE" },
];

const COLLABORATIONS = [
  "AFI", "AI Conclave",
  "Cardiff Metropolitan University", "Goldsmiths, University of London",
  "University of Piraeus", "University of South Florida",
  "Suleyman Demirel University", "SUNY Polytechnic Institute",
  "Universidad Nacional del Altiplano", "Manchester Metropolitan University",
  "University of Leicester", "University of Texas at El Paso",
  "University of Essex", "Gheorghe Asachi Technical University",
  "MAHE Dubai", "Manipal Academy of Higher Education",
];

const PARTNERS = [
  "IBM", "Microsoft", "Google", "NVIDIA", "Intel", "Oracle",
  "Accenture", "Deloitte", "TCS", "Infosys", "Wipro", "HCL",
  "Cognizant", "Capgemini", "Amazon Web Services", "Meta",
  "Adobe", "Salesforce", "Cisco", "Dell Technologies",
];

const EVENTS = [
  { title: "Startup & Innovation Showcase", icon: Rocket },
  { title: "AI Literacy Workshops", icon: GraduationCap },
  { title: "AI Literacy Global Awards", icon: Award },
  { title: "Book Launch", icon: BookOpen },
  { title: "Product Launch", icon: Package },
  { title: "Exhibitions", icon: Building2 },
  { title: "New Coverage", icon: Newspaper },
  { title: "Startup Pitch Competition", icon: Trophy },
  { title: "Patent & Innovation Showcase", icon: Lightbulb },
];

const WHY = [
  { icon: Users, title: "Global Community", desc: "Meet 1,000+ delegates from leading universities and enterprises across five continents." },
  { icon: Presentation, title: "World-Class Speakers", desc: "Learn directly from professors, researchers and industry leaders shaping the future of AI." },
  { icon: Network, title: "High-Impact Networking", desc: "Curated round-tables, receptions and matchmaking with investors, academia and enterprise." },
  { icon: Brain, title: "AI Literacy at Scale", desc: "Practical frameworks to bring AI literacy into classrooms, companies and communities." },
  { icon: Trophy, title: "Awards & Recognition", desc: "Celebrate excellence through the AI Literacy Global Awards and Nailo Award Ceremony." },
  { icon: Globe2, title: "International Exposure", desc: "Be seen by a global audience with press coverage, publications and media features." },
];

const GALLERY = [g1, g2, g3, g4, g5, g6];

/* ---------------- Page ---------------- */
function Home() {
  useReveal();
  return (
    <div id="home" className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navbar />
      <Hero />
      <About />
      <Speakers />
      <Collaborations />
      <Partners />
      <Nailo />
      <Events />
      <WhyAttend />
      <Gallery />
      <CTA />
      <Contact />
      <Footer />
    </div>
  );
}

/* ---------------- Navbar ---------------- */
function Navbar() {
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
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? "glass shadow-card" : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 sm:h-20 items-center justify-between">
          <a href="#home" className="flex items-center gap-2 shrink-0">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-gradient shadow-glow">
              <Sparkles className="h-5 w-5 text-white" />
            </span>
            <span className={`font-display text-lg font-bold tracking-tight ${scrolled ? "text-ink" : "text-white"}`}>
              AI Conclave <span className="text-gradient">2027</span>
            </span>
          </a>
          <nav className="hidden lg:flex items-center gap-7">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className={`text-sm font-medium transition-colors ${
                  scrolled ? "text-ink/80 hover:text-violet" : "text-white/85 hover:text-white"
                }`}
              >
                {n.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <a href="#contact" className="hidden sm:inline-flex btn-hero btn-hero-hover">
              Register Now <ArrowRight className="h-4 w-4" />
            </a>
            <button
              onClick={() => setOpen((v) => !v)}
              className={`lg:hidden grid h-10 w-10 place-items-center rounded-full ${scrolled ? "text-ink" : "text-white"}`}
              aria-label="Toggle menu"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>
      {open && (
        <div className="lg:hidden glass border-t border-white/40 animate-reveal">
          <div className="px-4 py-4 space-y-2">
            {NAV.map((n) => (
              <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2 text-ink/90 hover:bg-primary/5 hover:text-violet font-medium">
                {n.label}
              </a>
            ))}
            <a href="#contact" onClick={() => setOpen(false)} className="btn-hero btn-hero-hover w-full mt-2">
              Register Now
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

/* ---------------- Hero ---------------- */
function Hero() {
  return (
    <section className="relative min-h-[100svh] flex items-center bg-hero-gradient overflow-hidden pt-28 pb-20">
      {/* Background image */}
      <img
        src={heroBg}
        alt=""
        aria-hidden
        width={1920}
        height={1200}
        className="absolute inset-0 h-full w-full object-cover opacity-40 mix-blend-screen"
      />
      {/* Floating particles */}
      <Particles />
      {/* Grid glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,transparent_0,rgba(11,6,32,0.7)_100%)]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full grid lg:grid-cols-[1.15fr_1fr] gap-12 items-center">
        <div className="text-white animate-reveal">
          <span className="inline-flex items-center gap-2 rounded-full glass-dark px-4 py-1.5 text-xs sm:text-sm font-medium text-white/90">
            <Sparkles className="h-3.5 w-3.5 text-violet" />
            International AI Literacy Summit
          </span>
          <h1 className="mt-6 font-display text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold leading-[1.02] tracking-tight">
            AI Conclave <br />
            <span className="text-gradient">2027</span>
          </h1>
          <p className="mt-5 text-xl sm:text-2xl font-medium text-white/90">
            AI Literacy
          </p>
          <div className="mt-6 inline-flex items-center gap-2 rounded-full glass-dark px-5 py-2.5 text-white/95">
            <Calendar className="h-4 w-4 text-violet" />
            <span className="text-sm sm:text-base font-medium">28th March 2027</span>
          </div>
          <p className="mt-8 max-w-xl text-base sm:text-lg text-white/75 leading-relaxed">
            A landmark global gathering of professors, researchers, industry pioneers,
            innovators and students — advancing AI Literacy for the world of tomorrow.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a href="#contact" className="btn-hero btn-hero-hover">
              Register Now <ArrowRight className="h-4 w-4" />
            </a>
            <a href="#about" className="btn-ghost-light btn-ghost-light-hover">
              Explore More <ChevronRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="relative hidden lg:block">
          <div className="absolute -inset-8 bg-brand-gradient rounded-full blur-3xl opacity-40 animate-pulse-glow" />
          <div className="relative rounded-[2rem] overflow-hidden shadow-glow border border-white/20 animate-float">
            <img src={aboutImg} alt="AI neural brain illustration" width={1200} height={1200} className="w-full h-auto" />
          </div>
          <div className="absolute -top-6 -left-6 glass-dark rounded-2xl px-4 py-3 text-white animate-drift">
            <div className="text-2xl font-display font-bold text-gradient">50+</div>
            <div className="text-xs text-white/70">Global Speakers</div>
          </div>
          <div className="absolute -bottom-6 -right-6 glass-dark rounded-2xl px-4 py-3 text-white animate-float">
            <div className="text-2xl font-display font-bold text-gradient">1000+</div>
            <div className="text-xs text-white/70">Delegates</div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Particles() {
  const dots = Array.from({ length: 30 });
  return (
    <div className="absolute inset-0 pointer-events-none">
      {dots.map((_, i) => {
        const size = Math.random() * 6 + 2;
        const left = Math.random() * 100;
        const top = Math.random() * 100;
        const delay = Math.random() * 6;
        return (
          <span
            key={i}
            className="absolute rounded-full bg-white/70 blur-[1px] animate-pulse-glow"
            style={{
              width: size,
              height: size,
              left: `${left}%`,
              top: `${top}%`,
              animationDelay: `${delay}s`,
              boxShadow: "0 0 12px rgba(167,139,250,0.9)",
            }}
          />
        );
      })}
    </div>
  );
}

/* ---------------- Section wrappers ---------------- */
const Section: FC<{ id?: string; className?: string; children: ReactNode }> = ({ id, className = "", children }) => (
  <section id={id} className={`py-20 sm:py-28 ${className}`}>
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">{children}</div>
  </section>
);

const Eyebrow: FC<{ children: ReactNode }> = ({ children }) => (
  <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 text-violet px-4 py-1.5 text-xs font-semibold uppercase tracking-wider">
    <Sparkles className="h-3.5 w-3.5" /> {children}
  </span>
);

const Heading: FC<{ children: ReactNode; className?: string }> = ({ children, className = "" }) => (
  <h2 className={`mt-4 font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-ink ${className}`}>{children}</h2>
);

/* ---------------- About ---------------- */
function About() {
  return (
    <Section id="about" className="relative">
      <div className="grid lg:grid-cols-2 gap-14 items-center">
        <div className="reveal-left">
          <Eyebrow>About</Eyebrow>
          <Heading>The World's Premier <span className="text-gradient">AI Literacy</span> Summit</Heading>
          <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
            AI Conclave 2027 is a landmark international gathering that unites the brightest
            minds in artificial intelligence — professors, researchers, industry titans,
            innovators, startups and students — to champion AI Literacy for a rapidly
            transforming world.
          </p>
          <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
            Over a single, immersive day, delegates from more than 20 countries will
            explore cutting-edge research, launch new products, showcase startups,
            celebrate global awards and forge partnerships that shape the next decade
            of intelligent technology.
          </p>
          <div className="mt-8 grid grid-cols-3 gap-4">
            {[
              { k: "20+", v: "Countries" },
              { k: "50+", v: "Speakers" },
              { k: "9", v: "Signature Events" },
            ].map((s) => (
              <div key={s.k} className="rounded-2xl border border-primary/10 bg-white p-4 text-center shadow-card hover-lift">
                <div className="font-display text-3xl font-bold text-gradient">{s.k}</div>
                <div className="text-xs text-muted-foreground mt-1">{s.v}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="reveal-right relative">
          <div className="absolute -inset-10 bg-brand-gradient blur-3xl opacity-20 rounded-full" />
          <div className="relative rounded-[2rem] overflow-hidden shadow-card border border-primary/10">
            <img src={aboutImg} alt="AI neural network brain" loading="lazy" width={1200} height={1200} className="w-full h-auto hover:scale-105 transition-transform duration-700" />
          </div>
        </div>
      </div>
    </Section>
  );
}

/* ---------------- Speakers ---------------- */
function Speakers() {
  return (
    <Section id="speakers" className="bg-gradient-to-b from-white to-primary/5">
      <div className="text-center max-w-3xl mx-auto reveal">
        <Eyebrow>Previous Delegates & Speakers</Eyebrow>
        <Heading>Global Minds. <span className="text-gradient">One Stage.</span></Heading>
        <p className="mt-5 text-lg text-muted-foreground">
          A distinguished faculty of professors, researchers and innovators from the world's leading universities.
        </p>
      </div>
      <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {SPEAKERS.map((s, i) => (
          <div key={i} className="reveal card-premium p-6 flex flex-col items-center text-center" data-delay={i * 40}>
            <div className="relative">
              <div className="absolute inset-0 rounded-full bg-brand-gradient blur-md opacity-40" />
              <img
                src={speakerPh}
                alt={s.name}
                loading="lazy"
                width={600}
                height={600}
                className="relative h-24 w-24 rounded-full object-cover ring-4 ring-white shadow-glow"
              />
            </div>
            <h3 className="mt-5 font-display text-lg font-bold text-ink leading-tight">{s.name}</h3>
            <p className="mt-2 text-xs text-muted-foreground leading-relaxed">{s.designation}</p>
            <p className="mt-2 text-sm font-semibold text-violet">{s.institution}</p>
            <span className="mt-3 inline-flex items-center gap-1 rounded-full bg-primary/10 text-primary text-xs font-medium px-3 py-1">
              <Globe2 className="h-3 w-3" /> {s.country}
            </span>
          </div>
        ))}
      </div>
    </Section>
  );
}

/* ---------------- Collaborations ---------------- */
function Collaborations() {
  const doubled = [...COLLABORATIONS, ...COLLABORATIONS];
  return (
    <Section id="collaborations">
      <div className="text-center max-w-3xl mx-auto reveal">
        <Eyebrow>Previous Collaborations</Eyebrow>
        <Heading>Trusted by <span className="text-gradient">World-Class</span> Institutions</Heading>
      </div>
      <div className="mt-12 relative overflow-hidden reveal">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-background to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-background to-transparent z-10" />
        <div className="flex gap-6 animate-marquee">
          {doubled.map((c, i) => (
            <div key={i} className="shrink-0 min-w-[240px] card-premium px-6 py-6 flex items-center justify-center text-center">
              <span className="font-display font-semibold text-ink">{c}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-8 grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {COLLABORATIONS.slice(0, 8).map((c, i) => (
          <div key={i} className="reveal card-premium p-5 flex items-center justify-center text-center min-h-[90px]" data-delay={i * 60}>
            <span className="font-medium text-ink/80">{c}</span>
          </div>
        ))}
      </div>
    </Section>
  );
}

/* ---------------- Partners ---------------- */
function Partners() {
  return (
    <Section id="partners" className="bg-gradient-to-b from-primary/5 to-white">
      <div className="text-center max-w-3xl mx-auto reveal">
        <Eyebrow>Previous Industry Partners</Eyebrow>
        <Heading>Backed by <span className="text-gradient">Industry Leaders</span></Heading>
        <p className="mt-5 text-lg text-muted-foreground">
          Enterprises and innovators partnering to advance global AI literacy.
        </p>
      </div>
      <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {PARTNERS.map((p, i) => (
          <div key={i} className="reveal card-premium min-h-[100px] flex items-center justify-center p-4 text-center" data-delay={i * 30}>
            <span className="font-display font-semibold text-ink/85">{p}</span>
          </div>
        ))}
      </div>
    </Section>
  );
}

/* ---------------- Nailo ---------------- */
function Nailo() {
  const cards = [
    { title: "Collaboration with Goldsmith's University of London", icon: GraduationCap },
    { title: "Exam in December", icon: Calendar },
    { title: "Syllabus", icon: BookOpen },
    { title: "Alignment with NEP 2020", icon: Award },
  ];
  return (
    <Section id="nailo" className="relative overflow-hidden">
      <div className="absolute inset-0 bg-hero-gradient" />
      <Particles />
      <div className="relative">
        <div className="text-center max-w-3xl mx-auto reveal">
          <span className="inline-flex items-center gap-2 rounded-full glass-dark px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-white/90">
            <Sparkles className="h-3.5 w-3.5 text-violet" /> Nailo
          </span>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white">
            The <span className="text-gradient">Nailo</span> Initiative
          </h2>
          <p className="mt-5 text-lg text-white/75">
            A globally aligned AI literacy programme designed to prepare learners for the intelligent economy.
          </p>
        </div>

        <div className="mt-14 grid lg:grid-cols-[1.1fr_1fr] gap-10 items-center">
          <div className="reveal-left">
            <div className="rounded-[2rem] overflow-hidden shadow-glow border border-white/10">
              <img src={nailoImg} alt="Nailo AI literacy" loading="lazy" width={1400} height={1000} className="w-full h-auto" />
            </div>
          </div>
          <div className="reveal-right grid sm:grid-cols-2 gap-5">
            {cards.map((c, i) => (
              <div key={i} className="glass-dark rounded-2xl p-6 hover-lift group" data-delay={i * 80}>
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-brand-gradient shadow-glow">
                  <c.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold text-white leading-snug">{c.title}</h3>
              </div>
            ))}
          </div>
        </div>

        {/* Announcement */}
        <div className="mt-14 reveal">
          <div className="relative rounded-3xl overflow-hidden p-8 sm:p-10 bg-brand-gradient shadow-glow">
            <div className="absolute -top-16 -right-16 h-64 w-64 rounded-full bg-white/20 blur-3xl" />
            <div className="relative flex flex-col md:flex-row items-start md:items-center gap-6 justify-between">
              <div className="flex items-start gap-4">
                <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-white/20 backdrop-blur">
                  <Trophy className="h-7 w-7 text-white" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs uppercase tracking-widest text-white/80 font-semibold">Special Announcement</div>
                  <h3 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-white leading-tight">
                    Nailo Award Ceremony will be held during AI Conclave 2027
                  </h3>
                </div>
              </div>
              <a href="https://nailo.in" target="_blank" rel="noreferrer" className="shrink-0 btn-ghost-light btn-ghost-light-hover !bg-white/90 !text-primary !border-white">
                Explore More <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

/* ---------------- Events ---------------- */
function Events() {
  return (
    <Section id="events">
      <div className="text-center max-w-3xl mx-auto reveal">
        <Eyebrow>Events at AI Conclave</Eyebrow>
        <Heading>Nine Signature <span className="text-gradient">Experiences</span></Heading>
        <p className="mt-5 text-lg text-muted-foreground">
          From launches and showcases to global awards — a day designed for maximum impact.
        </p>
      </div>
      <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {EVENTS.map((e, i) => (
          <div key={i} className="reveal card-premium p-7 group relative overflow-hidden" data-delay={i * 60}>
            <div className="absolute top-0 right-0 h-32 w-32 rounded-full bg-brand-gradient blur-3xl opacity-0 group-hover:opacity-30 transition-opacity duration-500" />
            <div className="relative">
              <div className="grid h-14 w-14 place-items-center rounded-2xl bg-primary/10 group-hover:bg-brand-gradient transition-all duration-500 shadow-card">
                <e.icon className="h-7 w-7 text-violet group-hover:text-white transition-colors" />
              </div>
              <h3 className="mt-6 font-display text-xl font-bold text-ink">{e.title}</h3>
              <div className="mt-4 flex items-center gap-2 text-sm text-violet font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                Learn more <ArrowRight className="h-4 w-4" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

/* ---------------- Why Attend ---------------- */
function WhyAttend() {
  return (
    <Section className="bg-gradient-to-b from-white to-primary/5">
      <div className="text-center max-w-3xl mx-auto reveal">
        <Eyebrow>Why Attend</Eyebrow>
        <Heading>An Investment in <span className="text-gradient">Your Future</span></Heading>
        <p className="mt-5 text-lg text-muted-foreground">
          Six compelling reasons to be part of AI Conclave 2027.
        </p>
      </div>
      <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {WHY.map((w, i) => (
          <div key={i} className="reveal card-premium p-7" data-delay={i * 70}>
            <div className="grid h-12 w-12 place-items-center rounded-xl bg-brand-gradient shadow-glow">
              <w.icon className="h-6 w-6 text-white" />
            </div>
            <h3 className="mt-5 font-display text-xl font-bold text-ink">{w.title}</h3>
            <p className="mt-3 text-muted-foreground leading-relaxed">{w.desc}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

/* ---------------- Gallery ---------------- */
function Gallery() {
  return (
    <Section>
      <div className="text-center max-w-3xl mx-auto reveal">
        <Eyebrow>Gallery</Eyebrow>
        <Heading>Moments from <span className="text-gradient">the Stage</span></Heading>
      </div>
      <div className="mt-14 grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
        {GALLERY.map((img, i) => (
          <div
            key={i}
            className={`reveal relative overflow-hidden rounded-2xl shadow-card group ${
              i === 0 ? "md:col-span-2 md:row-span-2" : ""
            }`}
            data-delay={i * 60}
          >
            <img
              src={img}
              alt="Conference gallery"
              loading="lazy"
              width={1200}
              height={900}
              className="h-full w-full object-cover aspect-[4/3] transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
        ))}
      </div>
    </Section>
  );
}

/* ---------------- CTA ---------------- */
function CTA() {
  return (
    <Section className="relative overflow-hidden">
      <div className="relative rounded-[2rem] overflow-hidden reveal">
        <div className="absolute inset-0 bg-brand-gradient" />
        <Particles />
        <div className="absolute -top-20 -left-20 h-80 w-80 rounded-full bg-white/20 blur-3xl" />
        <div className="absolute -bottom-20 -right-20 h-80 w-80 rounded-full bg-violet/40 blur-3xl" />
        <div className="relative px-6 sm:px-12 py-16 sm:py-24 text-center text-white">
          <Star className="mx-auto h-8 w-8 text-white/80" />
          <h2 className="mt-4 font-display text-4xl sm:text-6xl font-bold tracking-tight">
            Join AI Conclave 2027
          </h2>
          <p className="mt-5 text-lg sm:text-xl text-white/85 max-w-2xl mx-auto">
            Be a part of the future of AI Literacy
          </p>
          <a href="#contact" className="mt-10 inline-flex items-center gap-2 rounded-full bg-white text-primary font-semibold px-8 py-4 shadow-glow hover:-translate-y-1 hover:shadow-2xl transition-all">
            Register Now <ArrowRight className="h-5 w-5" />
          </a>
        </div>
      </div>
    </Section>
  );
}

/* ---------------- Contact ---------------- */
function Contact() {
  return (
    <Section id="contact" className="bg-gradient-to-b from-primary/5 to-white">
      <div className="text-center max-w-3xl mx-auto reveal">
        <Eyebrow>Contact</Eyebrow>
        <Heading>Let's <span className="text-gradient">Connect</span></Heading>
      </div>
      <div className="mt-14 grid lg:grid-cols-[1fr_1.2fr] gap-10">
        <div className="reveal-left space-y-5">
          {[
            { icon: MapPin, label: "Location", value: "AI Conclave 2027 Venue, India" },
            { icon: Calendar, label: "Event Date", value: "28th March 2027" },
            { icon: Mail, label: "Email", value: "info@aiconclave2027.com" },
            { icon: Phone, label: "Phone", value: "+91 00000 00000" },
          ].map((c) => (
            <div key={c.label} className="card-premium p-5 flex items-start gap-4">
              <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-gradient shadow-glow">
                <c.icon className="h-5 w-5 text-white" />
              </div>
              <div className="min-w-0">
                <div className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">{c.label}</div>
                <div className="mt-1 font-medium text-ink">{c.value}</div>
              </div>
            </div>
          ))}
          <div className="rounded-2xl overflow-hidden border border-primary/10 shadow-card">
            <iframe
              title="Map"
              src="https://www.openstreetmap.org/export/embed.html?bbox=77.5%2C12.9%2C77.6%2C13.0&layer=mapnik"
              className="w-full h-64 border-0"
              loading="lazy"
            />
          </div>
        </div>

        <form
          className="reveal-right card-premium p-8 space-y-5"
          onSubmit={(e) => { e.preventDefault(); alert("Thanks — we'll be in touch shortly."); }}
        >
          <div className="grid sm:grid-cols-2 gap-5">
            <Field label="Full Name" placeholder="Jane Doe" />
            <Field label="Email" placeholder="you@company.com" type="email" />
          </div>
          <div className="grid sm:grid-cols-2 gap-5">
            <Field label="Phone" placeholder="+91 00000 00000" />
            <Field label="Organization" placeholder="Your institution" />
          </div>
          <div>
            <label className="text-sm font-semibold text-ink">Message</label>
            <textarea
              rows={5}
              placeholder="Tell us how you'd like to participate…"
              className="mt-2 w-full rounded-xl border border-primary/15 bg-white px-4 py-3 text-ink placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-violet transition"
            />
          </div>
          <button type="submit" className="btn-hero btn-hero-hover w-full">
            Send Message <ArrowRight className="h-4 w-4" />
          </button>
        </form>
      </div>
    </Section>
  );
}

const Field: FC<{ label: string; placeholder: string; type?: string }> = ({ label, placeholder, type = "text" }) => (
  <div>
    <label className="text-sm font-semibold text-ink">{label}</label>
    <input
      type={type}
      placeholder={placeholder}
      className="mt-2 w-full rounded-xl border border-primary/15 bg-white px-4 py-3 text-ink placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-violet transition"
    />
  </div>
);

/* ---------------- Footer ---------------- */
function Footer() {
  return (
    <footer className="relative bg-[#0b0620] text-white/80 pt-20 pb-10 overflow-hidden">
      <div className="absolute inset-0 bg-hero-gradient opacity-60" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-10">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-gradient shadow-glow">
                <Sparkles className="h-5 w-5 text-white" />
              </span>
              <span className="font-display text-xl font-bold text-white">AI Conclave <span className="text-gradient">2027</span></span>
            </div>
            <p className="mt-5 max-w-md text-white/70 leading-relaxed">
              A landmark international summit advancing AI Literacy for a global generation of learners, leaders and innovators.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {[Linkedin, Twitter, Instagram, Facebook, Youtube].map((I, i) => (
                <a key={i} href="#" aria-label="social" className="grid h-10 w-10 place-items-center rounded-full glass-dark hover:bg-brand-gradient transition-all hover:-translate-y-1">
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
                  <a href={n.href} className="text-white/70 hover:text-white transition-colors text-sm">{n.label}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-display text-white font-semibold">Get in Touch</h4>
            <ul className="mt-5 space-y-3 text-sm text-white/70">
              <li className="flex items-start gap-2"><Calendar className="h-4 w-4 mt-0.5 text-violet" /> 28th March 2027</li>
              <li className="flex items-start gap-2"><Mail className="h-4 w-4 mt-0.5 text-violet" /> info@aiconclave2027.com</li>
              <li className="flex items-start gap-2"><Phone className="h-4 w-4 mt-0.5 text-violet" /> +91 00000 00000</li>
            </ul>
          </div>
        </div>
        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-white/60">
          <p>© 2027 AI Conclave 2027. All rights reserved.</p>
          <p>Advancing AI Literacy Worldwide.</p>
        </div>
      </div>
    </footer>
  );
}
