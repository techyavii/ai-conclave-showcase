import { createFileRoute } from "@tanstack/react-router";
import { useReveal } from "@/hooks/use-reveal";
import { Navbar, Footer, Section, Eyebrow, Heading } from "@/components/site-chrome";

export const Route = createFileRoute("/conference")({
  head: () => ({
    meta: [
      { title: "Conference — AI Conclave 2027" },
      { name: "description", content: "Full conference schedule and details for AI Conclave 2027 — coming soon." },
    ],
  }),
  component: ConferencePage,
});

function ConferencePage() {
  useReveal();
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <Section className="pt-40 pb-28 text-center">
        <Eyebrow>Conference</Eyebrow>
        <Heading>
          Full Conference <span className="text-gradient">Details Coming Soon</span>
        </Heading>
        <p className="mt-6 max-w-2xl mx-auto text-lg text-muted-foreground">
          The detailed conference schedule, tracks and speaker line-up for AI
          Conclave 2027 will be published here shortly.
        </p>
        <a href="/" className="mt-10 inline-flex btn-hero btn-hero-hover">
          Back to Home
        </a>
      </Section>
      <Footer />
    </div>
  );
}
