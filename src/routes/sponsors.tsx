import { createFileRoute } from "@tanstack/react-router";
import {
  Handshake, Check, ArrowRight, Trophy,
  GraduationCap, Lightbulb, Rocket, Package, BookOpen, Globe2, Newspaper, Users, Building2, Presentation, Landmark,
} from "lucide-react";
import { useReveal } from "@/hooks/use-reveal";
import { Navbar, Footer, Section, Eyebrow, Heading, ICON_TINTS } from "@/components/site-chrome";

export const Route = createFileRoute("/sponsors")({
  head: () => ({
    meta: [
      { title: "Sponsors & Partners — AI Literacy Conclave 2027" },
      { name: "description", content: "Sponsorship opportunities and alliance partnerships for AI Literacy Conclave 2027." },
    ],
  }),
  component: SponsorsPage,
});

const SPONSORSHIP_TIERS = [
  { name: "Title Sponsor", accent: "border-t-primary" },
  { name: "Powered By Partner", accent: "border-t-indigo-600" },
  { name: "Platinum Sponsor", accent: "border-t-slate-400" },
  { name: "Gold Sponsor", accent: "border-t-amber-400" },
  { name: "Silver Sponsor", accent: "border-t-gray-300" },
  { name: "Associate Sponsor", accent: "border-t-secondary" },
];

const PARTNER_CATEGORIES = [
  { name: "Education Partner", icon: GraduationCap },
  { name: "Technology Partner", icon: Package },
  { name: "Innovation Partner", icon: Lightbulb },
  { name: "Startup Partner", icon: Rocket },
  { name: "AI Product Partner", icon: Package },
  { name: "Knowledge Partner", icon: BookOpen },
  { name: "Digital Partner", icon: Globe2 },
  { name: "Media Partner", icon: Newspaper },
  { name: "Hospitality Partner", icon: Building2 },
  { name: "Student Engagement Partner", icon: Users },
  { name: "Exhibition Partner", icon: Presentation },
];

const ALLIANCE_GROUPS = [
  {
    title: "Academic & Research",
    icon: GraduationCap,
    items: ["Academic Partners", "University Partners", "Research Partners"],
  },
  {
    title: "Government & Industry",
    icon: Landmark,
    items: ["Industry Partners", "Government Partners", "International Collaborators"],
  },
  {
    title: "Innovation Ecosystem",
    icon: Rocket,
    items: ["EdTech Partners", "AI Technology Partners", "Startup Ecosystem Partners", "Incubation Centres", "Innovation Hubs"],
  },
  {
    title: "Community & Professional Bodies",
    icon: Users,
    items: ["Skill Development Organizations", "Professional Bodies", "Industry Associations", "CSR Partners", "Community Partners", "Media Partners", "Knowledge Partners"],
  },
];

function SponsorsPage() {
  useReveal();
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      {/* Sponsorship Opportunities */}
      <Section className="pt-40 pb-20 bg-gradient-to-b from-secondary/60 via-white to-white">
        <div className="max-w-3xl mx-auto text-center reveal">
          <Eyebrow>Partner With Us</Eyebrow>
          <Heading>
            Sponsorship <span className="text-gradient">Opportunities</span>
          </Heading>
          <p className="mt-5 text-lg text-muted-foreground">
            Partner with one of India's leading AI education and innovation platforms.
          </p>
        </div>

        {/* Tiers */}
        <div className="mt-14">
          <div className="text-xs font-semibold uppercase tracking-wider text-ink/50 text-center">
            Sponsorship Tiers
          </div>
          <div className="mt-5 grid gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {SPONSORSHIP_TIERS.map((tier) => (
              <div key={tier.name} className={`card-premium border-t-4 ${tier.accent} p-5 text-center`}>
                <div className="mx-auto grid h-11 w-11 place-items-center rounded-xl bg-amber-50 text-amber-600">
                  <Trophy className="h-5 w-5" />
                </div>
                <div className="mt-3 text-sm font-semibold text-ink leading-snug">{tier.name}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Partner categories */}
        <div className="mt-14">
          <div className="text-xs font-semibold uppercase tracking-wider text-ink/50 text-center">
            Partner Categories
          </div>
          <div className="mt-5 grid gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {PARTNER_CATEGORIES.map((cat, i) => (
              <div key={cat.name} className="card-premium p-5 flex items-center gap-3">
                <div className={`grid h-10 w-10 shrink-0 place-items-center rounded-lg ${ICON_TINTS[i % ICON_TINTS.length]}`}>
                  <cat.icon className="h-5 w-5" />
                </div>
                <div className="text-sm font-semibold text-ink leading-snug">{cat.name}</div>
              </div>
            ))}
          </div>
        </div>

        <p className="mt-12 max-w-3xl mx-auto text-center text-muted-foreground leading-relaxed">
          Sponsors receive extensive brand visibility, speaking opportunities,
          exhibition space, networking access, digital promotions and engagement
          with a nationwide AI community.
        </p>
      </Section>

      {/* Alliance Partners */}
      <Section className="bg-muted/40">
        <div className="max-w-3xl mx-auto text-center reveal">
          <Eyebrow>Strategic Alliances</Eyebrow>
          <Heading>
            Alliance <span className="text-gradient">Partners</span>
          </Heading>
          <p className="mt-5 text-lg text-muted-foreground">
            The AI Literacy Conclave 2027 welcomes strategic alliances with
            organizations committed to advancing AI literacy and innovation.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {ALLIANCE_GROUPS.map((group, i) => (
            <div key={group.title} className="card-premium p-7">
              <div className="flex items-center gap-3">
                <div className={`grid h-12 w-12 place-items-center rounded-xl ${ICON_TINTS[i % ICON_TINTS.length]}`}>
                  <group.icon className="h-6 w-6" />
                </div>
                <h3 className="font-display text-lg font-bold text-ink">{group.title}</h3>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span key={item} className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1 text-xs font-medium text-ink/70">
                    <Check className="h-3 w-3 text-violet" />
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <p className="mt-12 max-w-3xl mx-auto text-center text-muted-foreground leading-relaxed">
          Together, we aim to build an inclusive, collaborative and future-ready
          AI ecosystem that empowers learners, educators, innovators and
          organizations to lead in the age of Artificial Intelligence.
        </p>
      </Section>

      {/* CTA */}
      <Section>
        <div className="relative overflow-hidden rounded-2xl bg-brand-gradient p-10 sm:p-14 text-center shadow-card">
          <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-white/10">
            <Handshake className="h-7 w-7 text-white" />
          </div>
          <h3 className="mt-6 font-display text-2xl sm:text-3xl font-bold text-white">
            Become a Sponsor or Alliance Partner
          </h3>
          <p className="mt-3 max-w-xl mx-auto text-white/75">
            Get in touch with our partnerships team to discuss the right fit for your organization.
          </p>
          <a
            href="mailto:info@aiconclave2027.com"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-white text-primary font-semibold px-8 py-4 hover:-translate-y-1 transition-transform"
          >
            Get in Touch <ArrowRight className="h-5 w-5" />
          </a>
        </div>
      </Section>

      <Footer />
    </div>
  );
}
