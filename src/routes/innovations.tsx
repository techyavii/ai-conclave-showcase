import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, BookOpen, Bot, Lightbulb, Rocket } from "lucide-react";
import { useReveal } from "@/hooks/use-reveal";
import { Navbar, Footer, Section, Eyebrow, Heading } from "@/components/site-chrome";

const REGISTER_URL = "https://www.ailiteracyconclave.com/register";

const STARTUP_PARTICIPANTS = [
  "AI and technology startups",
  "Early-stage entrepreneurs and founders",
  "AI product developers and innovators",
  "Research teams and technology incubators",
  "EdTech companies and AI-enabled learning solution providers",
];

const EDUBOT_APPLICATIONS = [
  {
    title: "AI-Assisted Learning:",
    text: "Supporting learners in exploring concepts and accessing learning assistance.",
  },
  {
    title: "Teaching Support:",
    text: "Helping educators with selected teaching-related tasks and educational resources.",
  },
  {
    title: "Interactive Engagement:",
    text: "Enabling conversational interaction for learning and academic support.",
  },
  {
    title: "Personalised Learning Support:",
    text: "Exploring ways to adapt assistance to individual learning needs.",
  },
  {
    title: "AI Literacy & Digital Skills:",
    text: "Encouraging informed, effective, and responsible engagement with AI technologies.",
  },
];

const BOOK_TOPICS = [
  "Artificial Intelligence and Machine Learning",
  "Generative AI and Agentic AI",
  "AI Literacy and AI-Enabled Education",
  "Responsible AI, Ethics, and Governance",
  "AI Applications in Industry and Society",
  "Emerging Technologies, Innovation, and Entrepreneurship",
];

export const Route = createFileRoute("/innovations")({
  head: () => ({
    meta: [
      { title: "AI Innovations & Launch Arena | AI Literacy Conclave 2027" },
      {
        name: "description",
        content:
          "Discover. Innovate. Launch. Transform. Explore AI startups, product launches, the AI-based Edubot cum Teaching Assistant, and the AI Book Launch & Author Forum.",
      },
    ],
  }),
  component: InnovationsPage,
});

function InnovationsPage() {
  useReveal();

  return (
    <div className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <Navbar />

      <Section className="bg-gradient-to-b from-secondary/60 via-white to-white pt-40 text-center">
        <Eyebrow>A flagship innovation platform at AI Literacy Conclave 2027</Eyebrow>
        <Heading>
          AI Innovations <span className="text-gradient">&amp; Launch Arena</span>
        </Heading>
        <div className="mx-auto mt-5 text-center justify-center items-center text-xl font-semibold text-ink">
          Discover. Innovate. Launch. Transform.
        </div>
        <p className="mx-auto mt-8 max-w-4xl text-lg leading-relaxed text-muted-foreground">
          The AI Innovations segment of the <strong>AI Literacy Conclave</strong> brings together AI
          startups, entrepreneurs, technology developers, authors, educators, researchers, and
          industry leaders to showcase innovative solutions, introduce new products, and share ideas
          shaping the future of Artificial Intelligence.
        </p>
        <p className="mx-auto mt-4 max-w-4xl text-lg leading-relaxed text-muted-foreground">
          Designed to connect innovation with real-world applications, this platform will celebrate
          emerging AI technologies, encourage entrepreneurship, and promote the practical and
          responsible use of AI across education, research, business, and society.
        </p>
        <p className="mx-auto mt-4 max-w-4xl text-lg leading-relaxed text-muted-foreground">
          The programme features three key innovation verticals:{" "}
          <strong>
            AI Startup &amp; Innovation Showcase, AI Product Launch Arena, and AI Book Launch &amp;
            Author Forum.
          </strong>
        </p>
        <p className="mx-auto mt-8 inline-flex items-center gap-2 rounded-full bg-amber-50 px-5 py-3 font-semibold text-amber-800">
          <Bot className="h-5 w-5" />
          Here we will launch a AI-based Edubot cum Teaching Assistant
        </p>
      </Section>

      <Section id="startup-showcase" className="bg-muted/40">
        <InnovationSectionHeading
          icon={<Rocket className="h-6 w-6" />}
          title="1. AI Startup & Innovation Showcase"
          subtitle="Where AI Ideas Meet Real-World Challenges"
        />
        <div className="mx-auto mt-8 max-w-4xl reveal">
          <p className="text-lg leading-relaxed text-muted-foreground">
            The AI Startup &amp; Innovation Showcase provides a platform for AI startups,
            entrepreneurs, innovators, and technology teams to demonstrate their products,
            prototypes, platforms, and AI-powered solutions.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            The showcase aims to connect innovators with educational institutions, industry
            professionals, potential collaborators, and the wider AI ecosystem.
          </p>
          <h3 className="mt-8 font-display text-xl font-bold text-ink">Who can participate?</h3>
          <ul className="mt-4 list-disc space-y-2 pl-6 text-muted-foreground">
            {STARTUP_PARTICIPANTS.map((participant) => (
              <li key={participant}>{participant}</li>
            ))}
          </ul>
          <RegistrationLink />
        </div>
      </Section>

      <Section id="product-launch">
        <InnovationSectionHeading
          icon={<Lightbulb className="h-6 w-6" />}
          title="2. AI Product Launch Arena"
          subtitle="Introducing the Next Generation of AI-Powered Solutions"
        />
        <div className="mx-auto mt-8 max-w-4xl reveal">
          <p className="text-lg leading-relaxed text-muted-foreground">
            The AI Product Launch Arena offers a dedicated platform for unveiling new AI-based
            products, tools, platforms, applications, and technology solutions.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Startups, companies, research teams, and innovators are invited to introduce their
            products to an audience of educators, researchers, students, industry professionals, and
            technology enthusiasts.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            The arena aims to highlight how AI innovations can address real-world challenges,
            improve productivity, enhance learning experiences, and create new opportunities across
            sectors.
          </p>

          <div className="mt-10 rounded-2xl border border-amber-200 bg-amber-50/70 p-6 sm:p-8">
            <div className="flex items-center gap-3 text-amber-700">
              <Bot className="h-7 w-7 shrink-0" />
              <h3 className="font-display text-xl font-bold text-ink sm:text-2xl">
                Featured Launch: AI-Based Edubot cum Teaching Assistant
              </h3>
            </div>
            <p className="mt-5 text-muted-foreground">
              A major highlight of the AI Product Launch Arena will be the{" "}
              <strong>launch of an AI-based Edubot cum Teaching Assistant</strong>.
            </p>
            <p className="mt-4 text-muted-foreground">
              Designed to explore the potential of AI in education, the Edubot aims to support
              teaching and learning through intelligent assistance, interactive engagement, and
              AI-enabled educational support.
            </p>
            <p className="mt-4 text-muted-foreground">
              The proposed Edubot cum Teaching Assistant is envisioned as a technology-enabled
              educational companion that can assist educators and learners, support access to
              learning resources, and help create more interactive and engaging learning
              experiences.
            </p>
            <h4 className="mt-6 font-semibold text-ink">Potential application areas include:</h4>
            <ul className="mt-3 space-y-3 text-muted-foreground">
              {EDUBOT_APPLICATIONS.map((application) => (
                <li key={application.title}>
                  <strong className="text-ink">{application.title}</strong> {application.text}
                </li>
              ))}
            </ul>
          </div>
          <RegistrationLink />
        </div>
      </Section>

      <Section id="book-launch" className="bg-muted/40">
        <InnovationSectionHeading
          icon={<BookOpen className="h-6 w-6" />}
          title="3. AI Book Launch & Author Forum"
          subtitle="Sharing Knowledge. Inspiring Ideas. Shaping the Future."
        />
        <div className="mx-auto mt-8 max-w-4xl reveal">
          <p className="text-lg leading-relaxed text-muted-foreground">
            The AI Book Launch &amp; Author Forum celebrates authors, researchers, educators, and
            industry experts contributing to the growing body of knowledge on Artificial
            Intelligence and emerging technologies.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            The platform will provide opportunities to introduce new books, discuss emerging ideas,
            share research insights, and engage with readers, students, scholars, and professionals.
          </p>
          <h3 className="mt-8 font-display text-xl font-bold text-ink">
            The forum welcomes books and publications covering:
          </h3>
          <ul className="mt-4 list-disc space-y-2 pl-6 text-muted-foreground">
            {BOOK_TOPICS.map((topic) => (
              <li key={topic}>{topic}</li>
            ))}
          </ul>
          <RegistrationLink label="Register Now" />
        </div>
      </Section>
      <Footer />
    </div>
  );
}

function InnovationSectionHeading({
  icon,
  title,
  subtitle,
}: {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="mx-auto max-w-4xl text-center reveal">
      <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-amber-100 text-amber-700">
        {icon}
      </div>
      <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
        {title}
      </h2>
      <p className="mt-3 text-lg font-semibold text-muted-foreground">{subtitle}</p>
    </div>
  );
}

function RegistrationLink({ label = "Express Your Interest Now" }: { label?: string }) {
  return (
    <a
      href={REGISTER_URL}
      className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-white transition-transform hover:-translate-y-1"
    >
      {label}
      <ArrowRight className="h-5 w-5" />
    </a>
  );
}
