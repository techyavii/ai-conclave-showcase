import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  Building2,
  GraduationCap,
  Lightbulb,
  MonitorPlay,
  Rocket,
  ScanEye,
} from "lucide-react";
import { useReveal } from "@/hooks/use-reveal";
import { Navbar, Footer, Section, Eyebrow, Heading } from "@/components/site-chrome";

const REGISTER_URL = "https://www.ailiteracyconclave.com/register";

const EXHIBITION_HIGHLIGHTS = [
  {
    title: "AI & Emerging Technologies Expo",
    icon: Lightbulb,
    description:
      "Explore AI-powered products, intelligent systems, Generative AI applications, Agentic AI solutions, robotics, automation, computer vision, data analytics, and other emerging technologies.",
  },
  {
    title: "EdTech & AI in Education",
    icon: GraduationCap,
    description:
      "Discover AI-enabled educational platforms, intelligent tutoring systems, digital learning solutions, educational robotics, and tools designed to support teaching, learning, and academic engagement.",
  },
  {
    title: "Industry & Enterprise Technology",
    icon: Building2,
    description:
      "Experience technology solutions addressing real-world challenges in business operations, smart manufacturing, healthcare, cybersecurity, sustainability, and digital transformation.",
  },
  {
    title: "Startup & Innovation Stalls",
    icon: Rocket,
    description:
      "Explore innovative products, prototypes, and demonstrations from AI startups, entrepreneurs, and technology developers working on emerging challenges and opportunities.",
  },
  {
    title: "Academic & Research Demonstrations",
    icon: ScanEye,
    description:
      "Discover research prototypes, institutional innovations, applied AI projects, and technology demonstrations developed by universities, laboratories, and research teams.",
  },
  {
    title: "Live Demonstrations & Interactive Experiences",
    icon: MonitorPlay,
    description:
      "Engage with innovative technologies through product demonstrations, interactive displays, hands-on experiences, and expert interactions.",
  },
];

export const Route = createFileRoute("/exhibitions")({
  head: () => ({
    meta: [
      { title: "AI Expo & Technology Exhibition | AI Literacy Conclave" },
      {
        name: "description",
        content:
          "Experience Innovation. Explore Technology. Discover What's Next. Explore the AI Expo & Technology Exhibition at the AI Literacy Conclave.",
      },
    ],
  }),
  component: ExhibitionsPage,
});

function ExhibitionsPage() {
  useReveal();

  return (
    <div className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <Navbar />

      <Section className="bg-gradient-to-b from-secondary/60 via-white to-white pt-40 text-center">
        <Eyebrow>AI Literacy Conclave</Eyebrow>
        <Heading>
          AI Expo <span className="text-gradient">&amp; Technology Exhibition</span>
        </Heading>
        <p className="mx-auto mt-5 max-w-3xl text-xl font-semibold text-ink">
          Experience Innovation. Explore Technology. Discover What&apos;s Next.
        </p>
        <div className="mx-auto mt-8 max-w-4xl space-y-4 text-left text-lg leading-relaxed text-muted-foreground">
          <p>
            The <strong>AI Expo &amp; Technology Exhibition</strong> at the AI Literacy Conclave
            provides a dedicated platform for showcasing Artificial Intelligence solutions, emerging
            technologies, innovative products, and practical applications transforming education,
            research, industry, and society.
          </p>
          <p>
            The exhibition will bring together AI companies, technology providers, startups,
            academic institutions, research organisations, EdTech innovators, and technology
            enthusiasts to demonstrate their solutions, exchange knowledge, and explore
            opportunities for collaboration.
          </p>
        </div>
      </Section>

      <Section className="bg-muted/40">
        <div className="mx-auto max-w-3xl text-center reveal">
          <Eyebrow>Explore the Exhibition</Eyebrow>
          <Heading className="text-3xl sm:text-4xl">
            Exhibition <span className="text-gradient">Highlights</span>
          </Heading>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {EXHIBITION_HIGHLIGHTS.map((highlight, index) => (
            <article
              key={highlight.title}
              className="reveal card-premium p-6"
              data-delay={index * 50}
            >
              <div className="grid h-12 w-12 place-items-center rounded-xl bg-amber-50 text-amber-600">
                <highlight.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 font-display text-lg font-bold leading-snug text-ink">
                {highlight.title}
              </h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{highlight.description}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section>
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-primary text-white shadow-card reveal">
          <div className="absolute -right-24 -top-32 h-96 w-96 rounded-full bg-white/5 blur-3xl" />
          <div className="relative grid gap-10 p-7 sm:p-10 lg:grid-cols-[1fr_0.85fr] lg:items-center lg:gap-14 lg:p-14">
            <div>
              <Eyebrow>Exhibitor Participation</Eyebrow>
              <h2 className="mt-6 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                Who Can Exhibit?
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-white/75">
                We invite participation from:
              </p>
              <a
                href={REGISTER_URL}
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-primary transition-transform hover:-translate-y-1"
              >
                Express Your Interest Now
                <ArrowRight className="h-5 w-5" />
              </a>
            </div>

            <div className="rounded-2xl border border-white/15 bg-white/10 p-6 backdrop-blur-sm sm:p-8">
              <div className="grid h-12 w-12 place-items-center rounded-xl bg-white/10 text-amber-200">
                <Building2 className="h-6 w-6" />
              </div>
              <p className="mt-6 text-xs font-semibold uppercase tracking-[0.18em] text-white/55">
                Exhibitor Category
              </p>
              <p className="mt-2 font-display text-xl font-semibold leading-snug sm:text-2xl">
                AI companies and technology
              </p>
            </div>
          </div>
        </div>
      </Section>
      <Footer />
    </div>
  );
}
