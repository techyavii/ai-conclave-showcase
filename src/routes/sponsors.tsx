import { createFileRoute } from "@tanstack/react-router";
import {
  Handshake,
  Check,
  ArrowRight,
  Trophy,
  GraduationCap,
  Lightbulb,
  Rocket,
  Package,
  BookOpen,
  Globe2,
  Newspaper,
  Users,
  Building2,
  Presentation,
  Landmark,
} from "lucide-react";
import { useReveal } from "@/hooks/use-reveal";
import { Navbar, Footer, Section, Eyebrow, Heading, ICON_TINTS } from "@/components/site-chrome";

export const Route = createFileRoute("/sponsors")({
  head: () => ({
    meta: [
      { title: "Sponsors & Partners — AI Literacy Conclave 2027" },
      {
        name: "description",
        content:
          "Sponsorship opportunities and alliance partnerships for AI Literacy Conclave 2027.",
      },
    ],
  }),
  component: SponsorsPage,
});

const SPONSORSHIP_TIERS = [
  {
    name: "Title Sponsor",
    description: "Prominent association with the Conclave and its overall vision.",
    accent: "border-t-primary",
  },
  {
    name: "Powered By Sponsor",
    description: "Enhanced brand association across selected event activities.",
    accent: "border-t-indigo-600",
  },
  {
    name: "Powered By Partner",
    description: "Enhanced brand association across selected event activities.",
    accent: "border-t-indigo-600",
  },
  {
    name: "Platinum Sponsor",
    description: "High-visibility branding and engagement opportunities.",
    accent: "border-t-slate-400",
  },
  {
    name: "Gold Sponsor",
    description:
      "Brand visibility and participation opportunities across designated event platforms.",
    accent: "border-t-amber-400",
  },
  {
    name: "Silver Sponsor",
    description: "Opportunities to support AI literacy and connect with the event community.",
    accent: "border-t-gray-300",
  },
  { name: "Associate Sponsor", accent: "border-t-secondary" },
];

const PARTNER_CATEGORIES = [
  { name: "Education Partner", icon: GraduationCap },
  { name: "Technology Partner", icon: Package },
  { name: "Technology & AI Partner", icon: Package },
  { name: "Innovation Partner", icon: Lightbulb },
  { name: "Startup Partner", icon: Rocket },
  { name: "AI Product Partner", icon: Package },
  { name: "Knowledge Partner", icon: BookOpen },
  { name: "Education & Outreach Partner", icon: GraduationCap },
  { name: "Digital Partner", icon: Globe2 },
  { name: "Media Partner", icon: Newspaper },
  { name: "Hospitality Partner", icon: Building2 },
  { name: "Student Engagement Partner", icon: Users },
  { name: "Exhibition Partner", icon: Presentation },
];

const PARTNER_SEGMENTS = [
  {
    title: "Academic & Institutional Partners",
    icon: GraduationCap,
    paragraphs: [
      "Universities, colleges, research institutions, schools, and educational organisations are invited to collaborate with the Conclave through faculty participation, student engagement, speaker nominations, research exchange, educational initiatives, and AI literacy programmes.",
      "Academic partners can contribute to building awareness, strengthening AI competencies, and encouraging responsible AI adoption across educational communities.",
    ],
  },
  {
    title: "Industry & Corporate Partners",
    icon: Building2,
    paragraphs: [
      "Technology companies, corporate organisations, and industry leaders can participate by sharing expertise, supporting AI literacy initiatives, showcasing emerging technologies, contributing speakers, and connecting with students, researchers, educators, and innovators.",
      "We welcome partnerships that promote responsible AI adoption, workforce development, digital transformation, and industry–academia collaboration.",
    ],
  },
  {
    title: "AI Startup & Innovation Partners",
    icon: Rocket,
    paragraphs: [
      "AI startups, entrepreneurs, incubators, accelerators, and technology innovators are invited to participate in the AI Startup & Innovation Showcase, AI Product Launch Arena, and AI Expo & Technology Exhibition.",
      "Partnership opportunities may include product demonstrations, innovation showcases, founder talks, technology displays, and engagement with the wider AI ecosystem.",
    ],
  },
  {
    title: "Knowledge, Media & Outreach Partners",
    icon: Newspaper,
    paragraphs: [
      "We welcome collaboration with publishers, media organisations, professional associations, NGOs, educational networks, and community organisations interested in advancing AI literacy and promoting innovation.",
      "Partners may contribute through knowledge dissemination, media outreach, educational resources, community engagement, and collaborative initiatives.",
    ],
  },
];

const PARTNERSHIP_BENEFITS = [
  {
    title: "Visibility & Recognition:",
    description: "Strengthen your organisation's presence within the AI and education ecosystem.",
  },
  {
    title: "Innovation Showcase:",
    description: "Demonstrate AI products, technologies, and solutions.",
  },
  {
    title: "Thought Leadership:",
    description: "Contribute speakers, expert perspectives, and knowledge-sharing sessions.",
  },
  {
    title: "Talent Engagement:",
    description: "Connect with students, educators, researchers, and emerging professionals.",
  },
  {
    title: "Strategic Networking:",
    description: "Build relationships across academia, industry, startups, and research.",
  },
  {
    title: "Social Impact:",
    description:
      "Support AI literacy, responsible technology adoption, and future-ready capabilities.",
  },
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
    items: [
      "EdTech Partners",
      "AI Technology Partners",
      "Startup Ecosystem Partners",
      "Incubation Centres",
      "Innovation Hubs",
    ],
  },
  {
    title: "Community & Professional Bodies",
    icon: Users,
    items: [
      "Skill Development Organizations",
      "Professional Bodies",
      "Industry Associations",
      "CSR Partners",
      "Community Partners",
      "Media Partners",
      "Knowledge Partners",
    ],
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
          <Eyebrow>Sponsors &amp; Partners</Eyebrow>
          <Heading>
            Collaborate. Empower. <span className="text-gradient">Innovate.</span>
          </Heading>
          <h2 className="mt-5 font-display text-2xl font-bold text-ink sm:text-3xl">
            Building Partnerships for an AI-Literate Future
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            The <strong>AI Literacy Conclave</strong>, organised by AFI Edutech, welcomes sponsors,
            academic institutions, industry leaders, technology companies, AI startups, and
            ecosystem partners to join us in advancing AI literacy, responsible innovation, and
            future-ready skills.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            The Conclave aims to build a collaborative ecosystem connecting academia, industry,
            entrepreneurs, educators, researchers, and students to explore the transformative
            potential of Artificial Intelligence across education, research, business, and society.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Through strategic partnerships, we seek to create opportunities for knowledge exchange,
            technology demonstrations, innovation showcases, talent engagement, and meaningful
            collaboration.
          </p>
        </div>

        {/* Tiers */}
        <div className="mt-14">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-display text-2xl font-bold text-ink">Sponsorship Opportunities</h2>
            <p className="mt-3 text-muted-foreground">
              We invite organisations to explore sponsorship opportunities that align with their
              institutional priorities, business objectives, and commitment to AI literacy and
              innovation.
            </p>
          </div>
          <div className="text-xs font-semibold uppercase tracking-wider text-ink/50 text-center">
            Available sponsorship categories include:
          </div>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SPONSORSHIP_TIERS.map((tier) => (
              <div
                key={tier.name}
                className={`card-premium border-t-4 ${tier.accent} p-5 text-center`}
              >
                <div className="mx-auto grid h-11 w-11 place-items-center rounded-xl bg-amber-50 text-amber-600">
                  <Trophy className="h-5 w-5" />
                </div>
                <div className="mt-3 text-sm font-semibold text-ink leading-snug">{tier.name}</div>
                {"description" in tier && (
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {tier.description}
                  </p>
                )}
              </div>
            ))}
            <div className="card-premium border-t-4 border-t-teal-500 p-5 text-center">
              <div className="mx-auto grid h-11 w-11 place-items-center rounded-xl bg-teal-50 text-teal-600">
                <Lightbulb className="h-5 w-5" />
              </div>
              <div className="mt-3 text-sm font-semibold leading-snug text-ink">
                Technology &amp; AI Partner
              </div>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Showcase AI products, technological capabilities, and innovative solutions.
              </p>
            </div>
            <div className="card-premium border-t-4 border-t-blue-500 p-5 text-center">
              <div className="mx-auto grid h-11 w-11 place-items-center rounded-xl bg-blue-50 text-blue-600">
                <BookOpen className="h-5 w-5" />
              </div>
              <div className="mt-3 text-sm font-semibold leading-snug text-ink">
                Knowledge Partner
              </div>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Contribute expertise, learning resources, and knowledge-sharing initiatives.
              </p>
            </div>
            <div className="card-premium border-t-4 border-t-violet-500 p-5 text-center">
              <div className="mx-auto grid h-11 w-11 place-items-center rounded-xl bg-violet-50 text-violet-600">
                <GraduationCap className="h-5 w-5" />
              </div>
              <div className="mt-3 text-sm font-semibold leading-snug text-ink">
                Education &amp; Outreach Partner
              </div>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Support AI literacy initiatives for schools, colleges, educators, and students.
              </p>
            </div>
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
                <div
                  className={`grid h-10 w-10 shrink-0 place-items-center rounded-lg ${ICON_TINTS[i % ICON_TINTS.length]}`}
                >
                  <cat.icon className="h-5 w-5" />
                </div>
                <div className="text-sm font-semibold text-ink leading-snug">{cat.name}</div>
              </div>
            ))}
          </div>
        </div>

        <p className="mt-12 max-w-3xl mx-auto text-center text-muted-foreground leading-relaxed">
          Sponsors receive extensive brand visibility, speaking opportunities, exhibition space,
          networking access, digital promotions and engagement with a nationwide AI community.
        </p>
        <p className="mt-4 mx-auto max-w-3xl text-center text-muted-foreground leading-relaxed">
          Sponsorship benefits, branding entitlements, and participation opportunities will depend
          on the agreed partnership category and package.
        </p>
      </Section>

      <Section>
        <div className="mx-auto max-w-3xl text-center reveal">
          <Eyebrow>Partner With the Conclave</Eyebrow>
          <Heading className="text-3xl sm:text-4xl">
            Academic, Industry &amp; <span className="text-gradient">Innovation Partners</span>
          </Heading>
        </div>
        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          {PARTNER_SEGMENTS.map((segment, index) => (
            <article
              key={segment.title}
              className="reveal card-premium p-6 sm:p-8"
              data-delay={index * 50}
            >
              <div className="flex items-center gap-3">
                <div
                  className={`grid h-12 w-12 place-items-center rounded-xl ${ICON_TINTS[index % ICON_TINTS.length]}`}
                >
                  <segment.icon className="h-6 w-6" />
                </div>
                <h3 className="font-display text-lg font-bold text-ink">{segment.title}</h3>
              </div>
              {segment.paragraphs.map((paragraph) => (
                <p key={paragraph} className="mt-4 leading-relaxed text-muted-foreground">
                  {paragraph}
                </p>
              ))}
            </article>
          ))}
        </div>
      </Section>

      {/* Alliance Partners */}
      <Section className="bg-muted/40">
        <div className="max-w-3xl mx-auto text-center reveal">
          <Eyebrow>Strategic Alliances</Eyebrow>
          <Heading>
            Alliance <span className="text-gradient">Partners</span>
          </Heading>
          <p className="mt-5 text-lg text-muted-foreground">
            The AI Literacy Conclave 2027 welcomes strategic alliances with organizations committed
            to advancing AI literacy and innovation.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {ALLIANCE_GROUPS.map((group, i) => (
            <div key={group.title} className="card-premium p-7">
              <div className="flex items-center gap-3">
                <div
                  className={`grid h-12 w-12 place-items-center rounded-xl ${ICON_TINTS[i % ICON_TINTS.length]}`}
                >
                  <group.icon className="h-6 w-6" />
                </div>
                <h3 className="font-display text-lg font-bold text-ink">{group.title}</h3>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1 text-xs font-medium text-ink/70"
                  >
                    <Check className="h-3 w-3 text-violet" />
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <p className="mt-12 max-w-3xl mx-auto text-center text-muted-foreground leading-relaxed">
          Together, we aim to build an inclusive, collaborative and future-ready AI ecosystem that
          empowers learners, educators, innovators and organizations to lead in the age of
          Artificial Intelligence.
        </p>
      </Section>

      <Section className="bg-muted/40">
        <div className="mx-auto max-w-3xl text-center reveal">
          <Eyebrow>Partnership Benefits</Eyebrow>
          <Heading className="text-3xl sm:text-4xl">
            Why Partner with <span className="text-gradient">AI Literacy Conclave?</span>
          </Heading>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PARTNERSHIP_BENEFITS.map((benefit, index) => (
            <div key={benefit.title} className="reveal card-premium p-6" data-delay={index * 40}>
              <div
                className={`grid h-10 w-10 place-items-center rounded-lg ${ICON_TINTS[index % ICON_TINTS.length]}`}
              >
                <Check className="h-5 w-5" />
              </div>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                <strong className="text-ink">{benefit.title}</strong> {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <Section>
        <div className="relative overflow-hidden rounded-2xl bg-brand-gradient p-10 sm:p-14 text-center shadow-card">
          <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-white/10">
            <Handshake className="h-7 w-7 text-white" />
          </div>
          <h3 className="mt-6 font-display text-2xl sm:text-3xl font-bold text-white">
            Become a Sponsor or Partner
          </h3>
          <p className="mt-3 mx-auto max-w-3xl text-white/75">
            We invite organisations that share our vision of an AI-literate and innovation-driven
            society to explore sponsorship and partnership opportunities with the AI Literacy
            Conclave.
          </p>
          <p className="mx-auto mt-4 max-w-3xl text-white/75">
            Whether you are a university, corporate organisation, technology company, AI startup,
            publisher, or educational institution, we would welcome the opportunity to discuss how
            we can work together.
          </p>
          <a
            href="mailto:info@aiconclave2027.com"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-white text-primary font-semibold px-8 py-4 hover:-translate-y-1 transition-transform"
          >
            Get in Touch <ArrowRight className="h-5 w-5" />
          </a>
          <a
            href="https://www.ailiteracyconclave.com/register"
            className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/40 px-8 py-4 font-semibold text-white transition-colors hover:bg-white/10 sm:ml-3"
          >
            Express Your Interest Now <ArrowRight className="h-5 w-5" />
          </a>
        </div>
      </Section>

      <Footer />
    </div>
  );
}
