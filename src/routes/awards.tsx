import { createFileRoute } from "@tanstack/react-router";
import { AlertCircle, Award, CheckCircle, Target, Trophy, Users } from "lucide-react";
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
  { title: "AI Education Excellence Award", awards: [] },
  { title: "AI Innovation Award", awards: [] },
  { title: "AI Startup Excellence Award", awards: [] },
  { title: "AI Research Excellence Award", awards: [] },
  { title: "Women in AI Leadership Award", awards: [] },
  { title: "AI Educator of the Year", awards: [] },
  { title: "AI Industry Leadership Award", awards: [] },
  {
    title: "Academic Excellence & Leadership Awards",
    awards: [
      "Global Academic Legacy Award",
      "Academic Excellence Award in AI in Regulatory and Clinical Research",
      "Distinguished Teaching Excellence Award",
      "Academic Leadership Excellence Award",
      "Visionary Academic Leadership Award",
      "Scholar Mentorship Excellence Award (UG / PG / PhD)",
      "Innovative Teaching Practices Award",
      "Outstanding Academic Contributor Award",
      "Institutional Leadership Excellence Award (Principal / Director)",
      "Strategic Academic Governance Award",
      "Rising Star in Academia Award",
      "Future-Ready Curriculum Innovation Award",
      "Thought Leadership in Education Award",
      "Experiential Learning Excellence Award",
      "Equity & Inclusive Education Leadership Award",
      "Digital Teaching Champion Award",
      "NEP 2020 Implementation Excellence Award",
      "Global Classroom Leadership Award",
      "Outcome-Based Education Excellence Award",
    ],
  },
  {
    title: "Research, Innovation & Impact Awards",
    awards: [
      "Research Excellence & Innovation Award",
      "Early Career Research Distinction Award (Under 35)",
      "Doctoral Research Excellence Award",
      "Master's Research Merit Award",
      "Translational Research Innovation Award",
      "High-Impact Scholarly Contribution Award",
      "Global Research Partnership Award",
      "Convergent Science Excellence Award",
      "Cross-Domain Research Leadership Award",
      "Women Scholars Leadership Award",
      "Promising Researcher Recognition Award",
      "Research Mentorship Excellence Award",
      "Intellectual Property Achievement Award",
      "Societal Impact Research Award",
      "AI-Driven Research Excellence Award",
      "Sustainable Development Research Award",
      "Healthcare & Biomedical Research Excellence Award",
      "Strategic & Defense Research Excellence Award",
    ],
  },
  {
    title: "Innovation & Entrepreneurship Awards",
    awards: [
      "High-Growth Innovation Venture Award",
      "Breakthrough Innovation Leadership Award",
      "Social Transformation Excellence Award",
      "Entrepreneurial Ecosystem Excellence Award",
      "Emerging Tech Entrepreneur Award",
      "Women Entrepreneurship Excellence Award",
      "Innovation Catalyst in Education Award",
      "Student Venture Excellence Award",
      "Digital Learning Innovation Award",
      "Impact Entrepreneurship Award",
      "Sustainable Innovation Leadership Award",
      "Continuous Innovation Excellence Award",
      "DeepTech Innovation Award",
      "AI Start-Up of the Year Award",
      "HealthTech & BioTech Innovation Award",
      "FinTech Innovation Excellence Award",
    ],
  },
  {
    title: "Academia–Industry Synergy Awards",
    awards: [
      "Strategic Partnership Excellence Award",
      "Collaborative R&D Excellence Award",
      "Research Commercialization Excellence Award",
      "Joint IP & Product Innovation Award",
      "Workforce Readiness Excellence Award",
      "Experiential Industry Learning Excellence Award",
      "Industry Knowledge Integration Award",
      "Long-Term Industry Alliance Excellence Award",
      "Corporate Academic Mentor Excellence Award",
      "Live Industry Project Excellence Award",
      "Strategic Academic Advisory Impact Award",
      "Industry 5.0 Readiness Excellence Award",
      "Global Industry Engagement Award",
      "Corporate Skilling Leadership Award",
    ],
  },
  {
    title: "Institutional Distinction Awards",
    awards: [
      "Excellence in Higher Education Award",
      "Engineering Education Leadership Award",
      "Business Education Excellence Award",
      "Emerging University of Excellence Award",
      "Smart Campus Transformation Award",
      "Career Outcomes Excellence Award",
      "Community Engagement Excellence Award",
      "Startup & Research Friendly Campus Award",
      "Sustainable Campus Excellence Award",
      "Emerging Technology Leadership Center Award",
      "Alumni Relations & Impact Excellence Award",
      "Global Ranking Performance Excellence Award",
      "Research-Intensive University Award",
      "International Student Support Excellence Award",
    ],
  },
  {
    title: "Artificial Intelligence & Advanced Technologies Awards",
    awards: [
      "AI Innovation Leadership Award",
      "AI Research & Algorithmic Excellence Award",
      "Applied Artificial Intelligence Excellence Award",
      "Generative AI Innovation Award",
      "AI in Healthcare & Life Sciences Excellence Award",
      "AI in Finance & FinTech Innovation Award",
      "AI in Smart Cities & Governance Excellence Award",
      "Real-World Machine Learning Excellence Award",
      "Deep Learning & Neural Networks Excellence Award",
      "Computer Vision & Image Intelligence Award",
      "Natural Language Processing (NLP) Excellence Award",
      "Ethical & Responsible AI Leadership Award",
      "Trustworthy AI & Model Governance Excellence Award",
      "Explainable AI (XAI) Innovation Award",
      "AI for Social Good Excellence Award",
      "Autonomous Systems & Robotics AI Excellence Award",
      "Intelligent Decision Systems Excellence Award",
      "Edge AI & Embedded Intelligence Award",
      "AI-Powered Automation Excellence Award",
    ],
  },
  {
    title: "Cloud, Data & Digital Platforms Awards",
    awards: [
      "Cloud-Native Architecture Excellence Award",
      "Multi-Cloud & Hybrid Cloud Strategy Excellence Award",
      "Cloud Security & Compliance Leadership Award",
      "Cloud Migration & Modernization Champion Award",
      "Cloud Cost Optimization & FinOps Excellence Award",
      "Serverless Computing Innovation Award",
      "Cloud AI & Data Platform Excellence Award",
      "Database Performance & Scalability Excellence Award",
      "High-Availability & Disaster Recovery Excellence Award",
      "Big Data Engineering Achievement Award",
      "Real-Time Data Streaming & Analytics Excellence Award",
      "Data Lakehouse Architecture Excellence Award",
      "Data Security & Privacy Leadership Award",
      "Data Governance & Master Data Management Excellence Award",
      "Enterprise Data Integration Excellence Award",
      "Platform Engineering Excellence Award",
    ],
  },
  {
    title: "Manufacturing & Industry 4.0 Awards",
    awards: [
      "Smart Manufacturing Innovation Excellence Award",
      "Industry 4.0 Transformation Leadership Award",
      "Industrial Automation Leadership Award",
      "Robotics & Autonomous Manufacturing Excellence Award",
      "Digital Twin & IoT Manufacturing Excellence Award",
      "Predictive Maintenance & Asset Intelligence Award",
      "AI-Driven Quality Control Excellence Award",
      "Industrial Cybersecurity Excellence Award",
      "Smart Supply Chain & Logistics Innovation Award",
      "Energy-Efficient Manufacturing Excellence Award",
      "Additive Manufacturing (3D Printing) Innovation Award",
      "Human–Machine Collaboration Excellence Award",
    ],
  },
  {
    title: "Software & Enterprise Solutions Awards",
    awards: [
      "DevOps Transformation Excellence Award",
      "Agile & Scaled Agile Implementation Excellence Award",
      "Software Architecture Leadership Award",
      "Microservices & API Architecture Excellence Award",
      "Cloud-Native Application Development Excellence Award",
      "Secure Software Engineering Excellence Award",
      "High-Impact SaaS Product Excellence Award",
      "Enterprise Application Modernization Excellence Award",
      "Low-Code / No-Code Platform Innovation Award",
      "AI-Enabled Software Solutions Excellence Award",
      "Emerging Technology Solutions Excellence Award",
      "Blockchain-Based Software Innovation Award",
      "Quantum-Ready Software Architecture Award",
    ],
  },
  {
    title: "SAP Cloud & Enterprise Digital Transformation Awards",
    awards: [
      "SAP S/4HANA Cloud Innovation Excellence Award",
      "SAP Cloud Migration Excellence Award",
      "SAP Business Technology Platform Excellence Award",
      "SAP ERP Implementation Leadership Award",
      "SAP-Driven Business Process Optimization Excellence Award",
      "SAP Intelligent Enterprise Transformation Award",
      "SAP Analytics Cloud Excellence Award",
      "SAP Integration Suite Excellence Award",
      "SAP AI, ML & Joule Innovation Award",
      "SAP Industry Cloud Solutions Excellence Award",
      "SAP Digital Supply Chain Excellence Award",
      "SAP Finance Transformation Excellence Award",
      "SAP Human Capital Management (HCM) Excellence Award",
      "SAP Sustainability & Green Ledger Excellence Award",
    ],
  },
  {
    title: "Special Recognition Awards",
    awards: [
      "Flagship Innovation Project Award",
      "Global Teaching Ambassador Award",
      "Knowledge Dissemination Excellence Award",
      "International Partnership Leadership Award",
      "Student Success Leadership Award",
      "Sustainable Development Goals Impact Excellence Award",
    ],
  },
];

const SELECTION_STEPS = [
  {
    title: "Call for Nominations",
    description:
      "Peer, advisory, or self-nomination from individuals, teams, institutions, and organizations",
    timeline: "Ongoing",
  },
  {
    title: "Initial Screening",
    description: "Eligibility review and completeness verification",
    timeline: "2–3 Days",
  },
  {
    title: "Expert Committee Evaluation",
    description:
      "Comprehensive evaluation on innovation, impact, leadership, and global contribution",
    timeline: "10–12 Days",
  },
  {
    title: "Final Review & Approval",
    description: "Governance Council approval and ratification",
    timeline: "5–7 Days",
  },
];

const SELECTION_CRITERIA = [
  {
    criterion: "Original Contribution & Thought Leadership",
    focus: "Novel ideas, intellectual depth, advancement of knowledge",
  },
  {
    criterion: "Measurable Impact & Value Creation",
    focus: "Demonstrated outcomes and real-world relevance",
  },
  {
    criterion: "Technical Depth & Professional Excellence",
    focus: "Rigor, quality, and domain expertise",
  },
  {
    criterion: "Implementation Effectiveness",
    focus: "Practical execution, efficiency, reliability",
  },
  {
    criterion: "Leadership & Collaborative Approach",
    focus: "Team building, partnerships, mentorship",
  },
  {
    criterion: "Sustainability & Long-Term Relevance",
    focus: "Scalability, continuity, future readiness",
  },
  {
    criterion: "Ethical Conduct & Social Responsibility",
    focus: "Responsible innovation and societal sensitivity",
  },
];

const DETAILED_EVALUATION = [
  {
    title: "Preliminary Review & Eligibility Check",
    paragraphs: [
      "Each nomination undergoes an initial screening to verify eligibility, completeness, and relevance to the selected award category.",
      "Submissions lacking required documentation, failing eligibility norms, or falling outside the award scope will not proceed further.",
    ],
  },
  {
    title: "Expert Scrutiny & Evaluation",
    paragraphs: [
      "Eligible nominations are evaluated by an eminent jury of academicians, senior researchers, industry leaders, policy advisors, and global domain experts.",
      "Each criterion is evaluated independently to ensure a balanced assessment of academic merit, industry relevance, and societal value.",
    ],
  },
  {
    title: "Consolidation & Final Recommendation",
    paragraphs: [
      "Based on cumulative evaluations, a shortlist of high-ranking nominations is prepared. Scoring trends, expert observations, and supporting evidence are carefully reviewed during final consolidation.",
    ],
  },
  {
    title: "Final Approval & Ratification",
    paragraphs: [
      "Final selections are ratified by the Awards Steering Committee comprising senior academicians, industry veterans, and independent observers.",
      "Only nominations demonstrating exceptional merit, credibility, and sustained impact are approved. The committee reserves the right to withhold or reclassify awards if standards are unmet.",
    ],
  },
  {
    title: "Transparency & Integrity Assurance",
    paragraphs: [
      "The selection process follows strict principles of fairness, confidentiality, and conflict-of-interest management.",
      "Jury decisions are final and binding to preserve the prestige and integrity of the awards.",
    ],
  },
];

function AwardsPage() {
  useReveal();

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navbar />
      <Section className="pt-40 pb-16 bg-white">
        <div className="mx-auto max-w-4xl reveal">
          <Eyebrow>Awards &amp; Recognition</Eyebrow>
          <Heading>
            Call for <span className="text-gradient">Awards</span>
          </Heading>
          <p className="mt-5 text-xl font-medium text-ink">
            Excellence in Research &amp; Technology Awards
          </p>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-muted-foreground">
            Honoring researchers, academicians, and professionals who have demonstrated outstanding
            contributions in computational research, data analytics, and industrial applications.
            Awards will be conferred during the Valedictory Ceremony.
          </p>
        </div>
      </Section>

      <Section className="py-12 md:py-16 bg-amber-50/70">
        <div className="mx-auto max-w-3xl">
          <div className="grid gap-6 md:grid-cols-2">
            <article className="reveal rounded-2xl border border-ink/10 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-3 text-ink">
                <AlertCircle className="h-6 w-6 text-amber-600" />
                <h2 className="font-semibold">Last Date for Nomination</h2>
              </div>
              <p className="mt-5 text-2xl font-bold text-ink">20th Feb 2027</p>
            </article>
            <article className="reveal rounded-2xl border border-ink/10 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-3 text-ink">
                <CheckCircle className="h-6 w-6 text-amber-600" />
                <h2 className="font-semibold">Announcement of Results</h2>
              </div>
              <p className="mt-5 text-2xl font-bold text-ink">10th March 2027</p>
            </article>
          </div>
        </div>
      </Section>

      <Section className="py-12 md:py-16 bg-white">
        <div className="mx-auto max-w-5xl">
          <Heading>Selection Process Overview</Heading>
          <div className="mt-3 h-1 w-24 rounded-full bg-amber-500" />
          <p className="mt-6 max-w-3xl text-lg text-muted-foreground">
            A transparent, rigorous, and multi-stage evaluation framework ensures the highest
            standards of excellence and integrity.
          </p>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {SELECTION_STEPS.map((step) => (
              <article
                key={step.title}
                className="reveal rounded-2xl border border-ink/10 bg-amber-50/60 p-5"
              >
                <h3 className="font-semibold text-ink">{step.title}</h3>
                <p className="mt-2 text-sm font-semibold text-amber-700">{step.timeline}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </Section>

      <Section className="py-12 md:py-16 bg-amber-50/70">
        <div className="mx-auto max-w-5xl">
          <Heading>Selection Criteria Framework</Heading>
          <div className="mt-3 h-1 w-24 rounded-full bg-amber-500" />
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {SELECTION_CRITERIA.map((item) => (
              <article
                key={item.criterion}
                className="reveal rounded-2xl border border-ink/10 bg-white p-5"
              >
                <h3 className="font-semibold text-ink">{item.criterion}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{item.focus}</p>
              </article>
            ))}
          </div>
        </div>
      </Section>

      <Section className="py-12 md:py-16 bg-white">
        <div className="mx-auto max-w-4xl">
          <Heading>Call for Nominations</Heading>
          <div className="mt-3 h-1 w-24 rounded-full bg-amber-500" />
          <article className="reveal mt-10 rounded-2xl border border-ink/10 bg-amber-50/60 p-6 md:p-8">
            <div className="flex items-center gap-3">
              <Users className="h-6 w-6 text-amber-600" />
              <h3 className="text-xl font-semibold text-ink">Who Can Nominate?</h3>
            </div>
            <p className="mt-5 leading-relaxed text-muted-foreground">
              Nominations are invited from individual professionals, research teams, higher
              education institutions, innovation centers, start-ups, corporate units, and
              incubators.
            </p>
            <h4 className="mt-6 font-semibold text-ink">Nomination Sources:</h4>
            <ul className="mt-3 list-inside list-disc space-y-2 text-muted-foreground">
              <li>Self-nomination</li>
              <li>Peer or professional recommendation</li>
              <li>Institutional leadership</li>
              <li>Advisory Council recommendations</li>
            </ul>
            <p className="mt-5 leading-relaxed text-muted-foreground">
              <strong className="text-ink">Important:</strong> All nominations must be supported by
              verifiable documentation and evidence of contribution.
            </p>
          </article>
        </div>
      </Section>

      <Section className="py-12 md:py-16 bg-amber-50/70">
        <div className="mx-auto max-w-6xl">
          <Heading>Award Categories</Heading>
          <div className="mt-3 h-1 w-24 rounded-full bg-amber-500" />
          <div className="mt-10 flex flex-wrap justify-center gap-5">
            {AWARD_CATEGORIES.map((category, index) => (
              <article
                key={category.title}
                className="reveal card-premium relative w-full overflow-hidden border-t-4 border-t-amber-400 p-6 sm:w-[calc(50%-10px)] lg:w-[calc(33.333%-13.34px)]"
                data-delay={index * 60}
              >
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-amber-100 text-amber-600">
                  <Award className="h-6 w-6" />
                </div>
                <div className="mt-4 text-xs font-semibold uppercase tracking-wider text-ink/40">
                  AWARD CATEGORY
                </div>
                <h2 className="mt-1 text-lg font-semibold leading-snug text-ink">
                  {category.title}
                </h2>
                {category.awards.length > 0 && (
                  <ul className="mt-4 space-y-2 border-t border-ink/10 pt-4">
                    {category.awards.map((award) => (
                      <li
                        key={award}
                        className="flex gap-2 text-sm leading-relaxed text-muted-foreground"
                      >
                        <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-amber-500" />
                        <span>{award}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>
        </div>
      </Section>

      <Section className="py-12 md:py-16 bg-white">
        <div className="mx-auto max-w-4xl">
          <Heading>Detailed Evaluation Process</Heading>
          <div className="mt-3 h-1 w-24 rounded-full bg-amber-500" />
          <div className="mt-10 space-y-4">
            {DETAILED_EVALUATION.map((step) => (
              <details
                key={step.title}
                className="reveal rounded-2xl border border-ink/10 bg-amber-50/60 px-5 py-4"
              >
                <summary className="cursor-pointer font-semibold text-ink">{step.title}</summary>
                <div className="mt-4 space-y-3 text-sm leading-relaxed text-muted-foreground">
                  {step.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </details>
            ))}
          </div>
        </div>
      </Section>

      <Section className="py-12 md:py-16 bg-amber-50/70">
        <div className="mx-auto max-w-4xl">
          <Heading>Recognition and Benefits</Heading>
          <div className="mt-3 h-1 w-24 rounded-full bg-amber-500" />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <article className="reveal rounded-2xl border border-ink/10 bg-white p-6">
              <div className="flex items-center gap-3">
                <Trophy className="h-6 w-6 text-amber-600" />
                <h3 className="font-semibold text-ink">Official Recognition</h3>
              </div>
              <ul className="mt-5 space-y-2 text-sm text-muted-foreground">
                <li>✓ Official Certificate of Excellence</li>
                <li>✓ Commemorative Plaque</li>
                <li>✓ Public recognition during Valedictory Ceremony</li>
              </ul>
            </article>
            <article className="reveal rounded-2xl border border-ink/10 bg-white p-6">
              <div className="flex items-center gap-3">
                <Target className="h-6 w-6 text-amber-600" />
                <h3 className="font-semibold text-ink">Media &amp; Visibility</h3>
              </div>
              <ul className="mt-5 space-y-2 text-sm text-muted-foreground">
                <li>✓ Feature on website</li>
                <li>✓ Inclusion in proceedings</li>
                <li>✓ Media coverage and announcements</li>
              </ul>
            </article>
          </div>
        </div>
      </Section>

      <Section className="py-12 md:py-16 bg-white">
        <div className="mx-auto max-w-4xl">
          <Heading>Open Nominations</Heading>
          <div className="mt-3 h-1 w-24 rounded-full bg-amber-500" />
          <article className="reveal mt-10 rounded-2xl border border-ink/10 bg-amber-50/60 p-6 md:p-8">
            <h3 className="text-xl font-semibold text-ink">New Award Proposals</h3>
            <p className="mt-5 leading-relaxed text-muted-foreground">
              To encourage inclusivity and innovation, nominators may also propose new award
              categories not listed above. Such nominations should be justified with:
            </p>
            <ul className="mt-4 list-inside list-disc space-y-2 text-muted-foreground">
              <li>A clear description of the award theme or focus area</li>
              <li>Rationale for its relevance to AI Literacy Conclave 2027AI Literacy Conclave 2027 themes</li>
              <li>Evidence of achievement or contribution by the nominee</li>
            </ul>
            <p className="mt-5 leading-relaxed text-muted-foreground">
              All proposed awards will be reviewed and approved by the Awards Committee before
              formal recognition.
            </p>
          </article>
        </div>
      </Section>

      <Section className="border-t border-ink/10 py-12 text-center">
        <div className="mx-auto max-w-3xl">
          <Heading>Ready to Nominate?</Heading>
          <div className="mx-auto mt-3 h-1 w-24 rounded-full bg-amber-500" />
          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <a
              href="https://forms.gle/3RqYMXnVybNwZhQD6"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg bg-amber-600 px-8 py-3 font-semibold text-white transition hover:bg-amber-700"
            >
              Submit Nomination
            </a>
            <button
              type="button"
              className="rounded-lg border-2 border-amber-600 px-8 py-3 font-semibold text-amber-700 transition hover:bg-amber-50"
            >
              Download Guidelines
            </button>
          </div>
        </div>
      </Section>

      <Section className="border-t border-ink/10 bg-amber-50/70 py-8 text-center">
        <p className="text-sm text-muted-foreground">
          <strong className="text-ink">AI Literacy Conclave 2027AI Literacy Conclave 2027</strong> reaffirms its dedication to advancing
          innovation and collaboration in research and technology.
        </p>
      </Section>

      <Footer />
    </div>
  );
}
