import { createFileRoute } from "@tanstack/react-router";

import { useReveal } from "@/hooks/use-reveal";
import { Navbar, Footer, Section, Eyebrow, Heading } from "@/components/site-chrome";
import { RegistrationForm } from "@/components/registration-form";

export const Route = createFileRoute("/register")({
  head: () => ({
    meta: [
      { title: "Register — AI Literacy Conclave 2027" },
      {
        name: "description",
        content:
          "Register your interest in AI Literacy Conclave 2027 — choose the signature vertical you'd like to be part of.",
      },
    ],
  }),
  component: RegisterPage,
});

function RegisterPage() {
  useReveal();
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navbar />

      <Section className="pt-40 pb-16 text-center bg-gradient-to-b from-secondary/60 via-white to-white">
        <Eyebrow>Registration</Eyebrow>
        <Heading>
          Let's <span className="text-gradient">Connect</span>
        </Heading>
        <p className="mt-6 max-w-2xl mx-auto text-lg text-muted-foreground">
          Register your interest in AI Literacy Conclave 2027 and let us know which signature
          vertical you'd like to be part of.
        </p>
      </Section>

      <Section className="pt-0 pb-12">
        <div className="max-w-3xl mx-auto reveal">
          <RegistrationForm />
        </div>
      </Section>

      <Footer />
    </div>
  );
}
