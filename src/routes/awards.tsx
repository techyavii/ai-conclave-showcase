import { createFileRoute } from "@tanstack/react-router";
import { Award } from "lucide-react";
import { useReveal } from "@/hooks/use-reveal";
import { Navbar, Footer, Section, Eyebrow, Heading } from "@/components/site-chrome";

export const Route = createFileRoute("/awards")({
  head: () => ({
    meta: [
      { title: "AI Literacy Global Awards" },
      {
        name: "description",
        content:
          "Recognizing outstanding contributions to AI education, innovation, research and societal impact.",
      },
    ],
  }),
  component: AwardsPage,
});

const AWARD_CATEGORIES = [
  "AI Education Excellence Award",
  "AI Innovation Award",
  "AI Startup Excellence Award",
  "AI Research Excellence Award",
  "Women in AI Leadership Award",
  "AI Educator of the Year",
  "AI Industry Leadership Award",
  "Academic Excellence & Leadership Awards",
  "Research, Innovation & Impact Awards",
  "Innovation & Entrepreneurship Awards",
  "Academia–Industry Synergy Awards",
  "Institutional Distinction Awards",
  "Artificial Intelligence & Advanced Technologies Awards",
  "Cloud, Data & Digital Platforms Awards",
  "Manufacturing & Industry 4.0 Awards",
  "Software & Enterprise Solutions Awards",
  "SAP Cloud & Enterprise Digital Transformation Awards",
  "Special Recognition Awards"
];


function AwardsPage() {
  useReveal();

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navbar />
      <Section className="pt-40 pb-16 bg-amber-50/40">
        <div className="mx-auto max-w-3xl text-center reveal">
          <Eyebrow>Awards &amp; Recognition</Eyebrow>
          <Heading>
            AI Literacy <span className="text-gradient">Global Awards</span>
          </Heading>
          <p className="mt-5 text-lg text-muted-foreground">
            Recognizing outstanding contributions to AI education, innovation, research and societal
            impact.
          </p>
        </div>

        <div className="mt-14 flex flex-wrap justify-center gap-5">
          {AWARD_CATEGORIES.map((award, index) => (
            <article
              key={award}
              className="reveal card-premium relative w-full overflow-hidden border-t-4 border-t-amber-400 p-6 sm:w-[calc(50%-10px)] lg:w-[calc(33.333%-13.34px)]"
              data-delay={index * 60}
            >
              <div className="grid h-12 w-12 place-items-center rounded-xl bg-amber-100 text-amber-600">
                <Award className="h-6 w-6" />
              </div>
              <div className="mt-4 text-xs font-semibold uppercase tracking-wider text-ink/40">
                AWARD CATEGORY
              </div>
              <h2 className="mt-1 text-lg font-semibold leading-snug text-ink">{award}</h2>
            </article>
          ))}
        </div>
      </Section>

      <Footer />
    </div>
  );
}
