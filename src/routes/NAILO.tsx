import {
  ArrowUpRight,
  Award,
  BookOpen,
  Calendar,
  Check,
  GraduationCap,
  Sparkles,
  Trophy
} from "lucide-react";

import nailoImg from "@/assets/NAILO_LOGO.png";
import nepImg from "@/assets/NEP_Alignment.png";

function Particles() {
  const dots = Array.from({ length: 26 });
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

function Nailo() {
  const infoCards = [
    {
      title: "Academic Collaborator",
      value: "Goldsmiths, University of London",
      icon: GraduationCap,
    },
    {
      title: "Examination Date",
      value: "20 December 2026",
      icon: Calendar,
    },
    {
      title: "Aligned With",
      value: "National Education Policy (NEP) 2020",
      icon: Award,
    },
    {
      title: "Award Ceremony",
      value: "AI Literacy Conclave 2027",
      icon: Trophy,
    },
  ];

  const junior = [
    "Computational Logic & Reasoning",
    "AI & Technology Awareness",
    "Creativity & Prompt Thinking",
    "Achiever's Section",
  ];

  const senior = [
    "Computational Thinking & Algorithmic Logic",
    "Applied Artificial Intelligence",
    "AI Ethics & Responsible Technology",
    "Achiever's Section",
  ];

  return (
    <section id="nailo" className="py-20 sm:py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-hero-gradient" />

      <Particles />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center reveal">
          <span className="inline-flex items-center gap-2 rounded-full glass-dark px-4 py-2 text-xs font-semibold uppercase tracking-widest text-white/90">
            <Sparkles className="h-4 w-4 text-violet" />
            National AI Literacy Olympiad
          </span>

          <h2 className="mt-5 font-display text-5xl font-bold text-white sm:text-6xl">
            The <span className="text-gradient">NAILO</span> Initiative
          </h2>

          <p className="mt-6 text-lg leading-8 text-white/75">
            The National AI Literacy Olympiad (NAILO) is an AI literacy
            initiative that empowers students with computational thinking,
            artificial intelligence awareness, responsible AI practicesand
            future-ready skills. The programme is academically collaborated
            with <strong>Goldsmiths, University of London</strong> and aligns
            with the vision of India's <strong>National Education Policy
            (NEP) 2020</strong>.
          </p>
        </div>

        {/* Hero */}
        <div className="mt-16 grid items-center gap-10 lg:grid-cols-[1.1fr_1fr]">
          <div className="reveal-left">
            <div className="overflow-hidden rounded-[2rem] border border-white/10 shadow-glow">
              <img
                src={nailoImg}
                alt="NAILO"
                className="w-full object-cover"
              />
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 reveal-right">
            {infoCards.map((card, index) => (
              <div
                key={index}
                className="glass-dark rounded-3xl p-6 hover-lift"
              >
                <div className="grid h-14 w-14 place-items-center rounded-2xl bg-brand-gradient shadow-glow">
                  <card.icon className="h-7 w-7 text-white" />
                </div>

                <h3 className="mt-5 text-lg font-semibold text-white">
                  {card.title}
                </h3>

                <p className="mt-2 text-white/70">{card.value}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Syllabus */}
        <div className="mt-24 reveal">
          <div className="text-center">
            <h3 className="font-display text-4xl font-bold text-white">
              Olympiad Syllabus
            </h3>

            <p className="mt-3 text-white/70">
              Designed to develop AI literacy, computational thinking and
              responsible innovation.
            </p>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            {/* Junior */}
            <div className="glass-dark rounded-3xl p-8">
              <div className="flex items-center gap-3">
                <BookOpen className="h-8 w-8 text-violet" />

                <h4 className="text-2xl font-bold text-white">
                  Junior Olympiad
                </h4>
              </div>

              <div className="mt-8 space-y-5">
                {junior.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 p-4"
                  >
                    <Check className="mt-0.5 h-5 w-5 text-violet shrink-0" />

                    <div>
                      <div className="text-sm text-white/50">
                        Section {String.fromCharCode(65 + index)}
                      </div>

                      <div className="font-medium text-white">{item}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Senior */}
            <div className="glass-dark rounded-3xl p-8">
              <div className="flex items-center gap-3">
                <BookOpen className="h-8 w-8 text-violet" />

                <h4 className="text-2xl font-bold text-white">
                  Senior Olympiad
                </h4>
              </div>

              <div className="mt-8 space-y-5">
                {senior.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 p-4"
                  >
                    <Check className="mt-0.5 h-5 w-5 text-violet shrink-0" />

                    <div>
                      <div className="text-sm text-white/50">
                        Section {String.fromCharCode(65 + index)}
                      </div>

                      <div className="font-medium text-white">{item}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* NEP */}
        <div className="mt-24 reveal">
          <div className="text-center">
            <h3 className="font-display text-4xl font-bold text-white">
              NAILO & NEP 2020
            </h3>

            <p className="mt-4 max-w-3xl mx-auto text-white/70">
              NAILO directly supports the objectives of India's National
              Education Policy 2020 by promoting AI literacy, critical
              thinking, innovation, ethics, multidisciplinary learning,
              technology integrationand career readiness.
            </p>
          </div>

          <div className="mt-10 overflow-hidden rounded-3xl border border-white/10 bg-white shadow-glow">
            <img
              src={nepImg}
              alt="NAILO supports NEP 2020"
              className="w-full"
            />
          </div>
        </div>

        {/* Award Banner */}
        <div className="mt-24 reveal">
          <div className="relative overflow-hidden rounded-[2rem] bg-brand-gradient p-10 shadow-glow">
            <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/20 blur-3xl" />

            <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex gap-5">
                <div className="grid h-16 w-16 place-items-center rounded-2xl bg-white/20">
                  <Trophy className="h-8 w-8 text-white" />
                </div>

                <div>
                  <div className="text-sm uppercase tracking-widest text-white/80">
                    Special Announcement
                  </div>

                  <h3 className="mt-2 text-3xl font-bold text-white">
                    NAILO Award Ceremony
                  </h3>

                  <p className="mt-3 max-w-2xl text-white/85">
                    Winners of the National AI Literacy Olympiad will be
                    felicitated during <strong>AI Literacy Conclave 2027</strong>,
                    celebrating excellence in Artificial Intelligence,
                    innovation and computational thinking.
                  </p>
                </div>
              </div>

              <a
                href="https://www.nailolympiad.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost-light flex items-center gap-2 !bg-white !text-primary"
              >
                Explore Official Website
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Nailo;
