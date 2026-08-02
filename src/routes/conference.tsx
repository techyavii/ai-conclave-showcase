import { createFileRoute } from "@tanstack/react-router";
import {
  Calendar, MapPin, ArrowRight, Check, FileText, Award,
  Lightbulb, Mic, GraduationCap, Rocket, Trophy, Users, Handshake,
  BookOpen, Globe2, CreditCard, Landmark, Presentation,
} from "lucide-react";
import { useReveal } from "@/hooks/use-reveal";
import { Navbar, Footer, Section, Eyebrow, SingleLineHeading, ICON_TINTS } from "@/components/site-chrome";
import {
  Accordion, AccordionItem, AccordionTrigger, AccordionContent,
} from "@/components/ui/accordion";

export const Route = createFileRoute("/conference")({
  head: () => ({
    meta: [
      { title: "Conference — IAILC 2027 | AI Literacy Conclave 2027" },
      { name: "description", content: "International AI Literacy Conference (IAILC 2027): theme, objectives, call for papers, registration, publication, awards and advisory committee." },
    ],
  }),
  component: ConferencePage,
});

/* ---------------- Sub-nav ---------------- */
const SUBNAV = [
  { id: "conf-about", label: "About" },
  { id: "conf-objectives", label: "Objectives" },
  { id: "conf-highlights", label: "Highlights" },
  { id: "conf-dates", label: "Important Dates" },
  { id: "conf-cfp", label: "Call for Papers" },
  { id: "conf-registration", label: "Registration" },
  { id: "conf-publication", label: "Publication" },
  { id: "conf-awards", label: "Awards" },
  { id: "conf-advisory", label: "Advisory Committee" },
];

/* ---------------- Data ---------------- */
const HIGHLIGHTS = [
  {
    title: "Global Thought Leadership",
    icon: Mic,
    items: [
      "International Keynote Addresses by distinguished researchers, industry pioneersand policymakers",
      "Invited Talks from leading AI experts",
      "High-Level Panel Discussions and Fireside Chats",
      "Executive Roundtable on AI Policy, Governanceand Responsible AI",
    ],
  },
  {
    title: "Research & Academic Excellence",
    icon: FileText,
    items: [
      "Technical Paper Presentation Sessions",
      "Young Researchers Forum",
      "Research Poster Sessions",
      "Best Paper and Best Student Paper Competitions",
      "Publication and Proceedings Opportunities",
    ],
  },
  {
    title: "AI Literacy & Education",
    icon: GraduationCap,
    items: [
      "AI Literacy Conclave",
      "School Teachers' Innovation Forum",
      "Curriculum Development and Educational Innovation Sessions",
      "Hands-on Workshops for Educators and Learners",
    ],
  },
  {
    title: "Innovation & Industry",
    icon: Rocket,
    items: [
      "Industry Forum",
      "AI Startup Showcase",
      "Innovation and Technology Expo",
      "AI Product Demonstrations",
      "Patent and Innovation Showcase",
      "Industry–Academia Collaboration Forum",
      "Investor and Startup Networking",
    ],
  },
  {
    title: "Competitions & Challenges",
    icon: Trophy,
    items: [
      "AI Ideathon",
      "International AI Literacy Olympiad Award & Recognition",
      "AI Project and Prototype Exhibition",
      "Robotics and AI Demonstration Contest",
    ],
  },
  {
    title: "Training & Professional Development",
    icon: Lightbulb,
    items: [
      "Hands-on AI Workshops",
      "Generative AI Bootcamps",
      "AI Research and Scientific Writing Workshops",
    ],
  },
  {
    title: "Networking & Community",
    icon: Users,
    items: [
      "Women in AI Conclave",
      "Global Networking Reception",
      "Meet the Experts Sessions",
      "Collaboration and Partnership Meetings",
      "Innovation Awards and Closing Ceremony",
    ],
  },
  {
    title: "Exhibition & Experience Zone",
    icon: Presentation,
    items: [
      "AI Tools and Software Expo",
      "AI Books and Publications Exhibition",
      "Emerging Technologies Pavilion",
      "Startup Exhibition",
      "University and Research Showcase",
      "Career and Internship Opportunities",
      "Live Demonstrations of AI Solutions",
    ],
  },
];

const IMPORTANT_DATES = [
  { label: "Paper Submission Deadline", value: "30th November 2026" },
  { label: "Paper Acceptance Notification", value: "30th December 2026" },
  { label: "Paper Registration Deadline", value: "15th January 2027" },
  { label: "Conference Date", value: "21st March 2027 (Online)" },
  { label: "AI Literacy Conclave", value: "28th March 2027 — Radisson Blu, Dwarka, New Delhi (Tentative Venue). Only the best papers of IAILC 2027 will be invited to participate." },
];

const TRACKS = [
  {
    title: "Track 1: AI Literacy in School Education",
    description: "This track focuses on integrating Artificial Intelligence literacy into K–12 education to prepare students with essential AI knowledge, critical thinking, ethical awarenessand digital competencies.",
    topics: [
      "AI Literacy Frameworks for K–12 Education", "AI Curriculum Design and Development", "AI Awareness Programs",
      "AI Education Policies", "AI for Primary and Secondary Education", "Computational Thinking and AI",
      "AI-Based Learning Resources", "AI Learning Platforms", "AI for Personalized Learning",
      "Assessment of AI Literacy", "Responsible AI Education", "AI for STEM and STEAM Education",
      "AI Clubs and Student Engagement", "AI Teacher Professional Development", "Digital Citizenship and AI",
    ],
  },
  {
    title: "Track 2: Generative AI in Higher Education",
    description: "This track explores the transformative role of Generative AI in universities, colleges, technical institutionsand lifelong learning environments.",
    topics: [
      "ChatGPT and AI Teaching Assistants", "AI-Augmented Learning", "Personalized Learning Systems",
      "AI in Curriculum Design", "AI for Academic Advising", "AI-Based Assessment",
      "AI for Online and Hybrid Learning", "AI in Learning Management Systems", "AI for Student Success Analytics",
      "AI for Educational Content Generation", "AI in Virtual Laboratories", "AI-Based Tutoring Systems",
      "Ethical Use of Generative AI", "Academic Integrity and AI", "AI Adoption Strategies in Universities",
    ],
  },
  {
    title: "Track 3: Responsible AI and AI Ethics",
    description: "This track invites research on trustworthy, transparent, accountableand human-centered AI systems.",
    topics: [
      "Explainable AI (XAI)", "Fairness and Bias Mitigation", "Responsible AI Frameworks", "Ethical AI Design",
      "Human-Centered AI", "AI Transparency", "Trustworthy AI", "AI Safety", "Privacy-Preserving AI",
      "AI Accountability", "Algorithmic Fairness", "AI Risk Assessment", "Responsible Generative AI",
      "AI Ethics in Education and Healthcare", "International AI Ethics Standards",
    ],
  },
  {
    title: "Track 4: AI Governance and Public Policy",
    description: "This track addresses regulatory, legal, economicand policy perspectives for AI adoption across governments and organizations.",
    topics: [
      "AI Governance Models", "AI Regulations", "AI Policy Development", "AI Compliance", "Digital Sovereignty",
      "AI Standards", "AI Risk Governance", "Public Sector AI", "AI in Smart Governance",
      "International AI Regulations", "AI and Human Rights", "AI Procurement Policies", "National AI Strategies",
      "AI Readiness Assessment", "Public Trust in AI",
    ],
  },
  {
    title: "Track 5: AI for Research and Scientific Publishing",
    description: "This track focuses on AI applications that enhance scientific discovery, academic writing, scholarly communicationand research productivity.",
    topics: [
      "AI-Assisted Scientific Writing", "Literature Review Automation", "AI for Systematic Reviews",
      "Research Data Analysis", "AI for Statistical Computing", "AI in Academic Publishing",
      "Peer Review Automation", "AI Citation Analysis", "Knowledge Graphs", "Research Integrity",
      "AI for Grant Proposal Development", "AI Research Assistants", "AI in Digital Libraries",
      "Bibliometric Analysis", "AI for Open Science",
    ],
  },
  {
    title: "Track 6: AI Applications for Industry and Society",
    description: "This multidisciplinary track highlights practical AI applications addressing real-world challenges across diverse sectors.",
    groups: [
      { label: "Healthcare", items: ["Medical Imaging", "Clinical Decision Support", "Precision Medicine", "Telemedicine", "Drug Discovery", "Predictive Healthcare"] },
      { label: "Agriculture", items: ["Precision Agriculture", "Smart Irrigation", "Crop Disease Detection", "Yield Prediction", "Agricultural Robotics"] },
      { label: "Finance and Banking", items: ["Fraud Detection", "Credit Scoring", "Risk Analytics", "Algorithmic Trading", "FinTech Applications"] },
      { label: "Smart Cities", items: ["Intelligent Transportation", "Smart Infrastructure", "Urban Analytics", "Smart Energy Systems", "Public Safety"] },
      { label: "Cybersecurity", items: ["Threat Detection", "Malware Analysis", "Intrusion Detection", "Secure AI Systems", "Cyber Threat Intelligence"] },
      { label: "Manufacturing and Industry 5.0", items: ["Predictive Maintenance", "Digital Twins", "Industrial Robotics", "Quality Inspection", "Smart Factories"] },
      { label: "Climate Action", items: ["Climate Modeling", "Disaster Prediction", "Environmental Monitoring", "Sustainable Energy", "Carbon Footprint Analysis"] },
      { label: "Accessibility", items: ["AI for Persons with Disabilities", "Assistive Technologies", "Inclusive Interfaces", "Speech and Vision Assistance"] },
      { label: "Media and Journalism", items: ["AI Content Generation", "Fact Checking", "News Analytics", "Multimedia Intelligence", "Ethical AI in Journalism"] },
    ],
  },
  {
    title: "Track 7: AI and Robotics",
    description: "This track focuses on intelligent robotic systems and autonomous technologies.",
    topics: [
      "Autonomous Robots", "Humanoid Robotics", "Industrial Robotics", "Service Robots", "Swarm Intelligence",
      "Robot Learning", "Human–Robot Interaction", "Intelligent Control Systems", "Reinforcement Learning",
      "Autonomous Vehicles", "Drone Technologies", "Robotics in Healthcare", "Agricultural Robotics",
      "Collaborative Robots (Cobots)", "Edge AI for Robotics",
    ],
  },
  {
    title: "Track 8: Natural Language Processing, Large Language Models and Prompt Engineering",
    description: "This track covers advances in language technologies and foundation models.",
    topics: [
      "Large Language Models (LLMs)", "Small Language Models (SLMs)", "Prompt Engineering",
      "Retrieval-Augmented Generation (RAG)", "Conversational AI", "Machine Translation", "Text Mining",
      "Information Retrieval", "Question Answering", "Speech Recognition", "Sentiment Analysis", "AI Agents",
      "Knowledge Graphs", "Multimodal AI", "AI Content Generation",
    ],
  },
  {
    title: "Track 9: Computer Vision",
    description: "This track focuses on image understanding, visual intelligenceand multimodal perception.",
    topics: [
      "Image Processing", "Image Classification", "Object Detection", "Face Recognition", "Medical Imaging",
      "Satellite Image Analysis", "Video Analytics", "Scene Understanding", "Action Recognition",
      "Autonomous Vision Systems", "Vision Transformers", "Generative Vision Models", "Augmented Reality",
      "Remote Sensing", "Visual Inspection Systems",
    ],
  },
  {
    title: "Track 10: AI Entrepreneurship, Public Services and Social Innovation",
    description: "This track explores AI-driven innovation for businesses, governments, legal systemsand societal impact.",
    topics: [
      "AI Startups", "AI Business Models", "Technology Commercialization", "Innovation Management",
      "AI Incubation", "Venture Creation", "AI for Government Services", "Digital Governance",
      "AI in Public Administration", "AI in Legal Systems", "LegalTech", "AI for Social Good", "AI for NGOs",
      "Digital Literacy Programs", "Inclusive Digital Transformation",
    ],
  },
  {
    title: "Track 11: AI for Applied Sciences and Interdisciplinary Research",
    description: "This track encourages research demonstrating AI applications across scientific and engineering disciplines.",
    topics: [
      "AI in Physics", "AI in Chemistry", "AI in Biology", "Bioinformatics", "Materials Science",
      "Environmental Science", "Earth Observation", "Renewable Energy", "Water Resource Management",
      "Mechanical Engineering", "Civil Engineering", "Electrical Engineering", "Electronics Engineering",
      "Aerospace Engineering", "Digital Twins", "Scientific Simulation", "Computational Science",
      "Engineering Optimization", "Smart Materials", "Cross-Disciplinary AI Applications",
    ],
  },
  {
    title: "Track 12: AI Literacy in School Education and Classroom Innovation",
    description: "This dedicated education track invites school teachers, principals, curriculum developers, librariansand students to share innovative classroom practices and AI-enabled educational projects.",
    topics: [
      "AI-Integrated Lesson Plans", "Classroom Innovation", "AI-Based Teaching Methodologies",
      "School Research Projects", "Student Innovation Projects", "Robotics and Coding Activities", "AI Clubs",
      "STEM and STEAM Projects", "AI Literacy Assessment", "Responsible AI in Schools",
      "Inclusive Classroom Technologies", "Teacher Capacity Building", "AI Learning Resources",
      "Community AI Awareness Programs", "School Case Studies",
    ],
    submissionCategories: [
      "Classroom Innovation Papers", "Best Practice Papers", "School Research Papers",
      "Student Project Papers (submitted by teachers)", "Educational Case Studies", "Demonstration Papers",
      "Poster Papers", "Curriculum Development Papers",
    ],
    invitedFor: [
      "Oral Presentations", "Poster Presentations", "Live Demonstrations", "Innovation Exhibition",
      "Young AI Innovator Showcase",
    ],
  },
];

const REGISTRATION_FEES = [
  { category: "Research Scholar/Student from INDIA", early: "INR 2500", late: "INR 3000" },
  { category: "Academician from INDIA", early: "INR 3000", late: "INR 3500" },
  { category: "Industrial Participants from INDIA", early: "INR 3500", late: "INR 4000" },
  { category: "Foreigner Research Scholar/Student (Outside India)", early: "USD 100", late: "USD 125" },
  { category: "Foreigner Academician (Outside India)", early: "USD 125", late: "USD 150" },
  { category: "Foreigner Industrial Participant (Outside India)", early: "USD 150", late: "USD 175" },
];

/** Advisory Committee — previous speakers & delegates of AI Literacy Conclave, with affiliations. */
const ADVISORY_COMMITTEE = [
  { name: "Dr Ginu Rajan", affiliation: "Reader in Sensor Technologies, Cardiff School of Technologies, Cardiff Metropolitan University, UK" },
  { name: "George A. Tsihrintzis", affiliation: "University of Piraeus, Greece" },
  { name: "Bhuvan Unhelkar", affiliation: "College of Business, University of South Florida, USA" },
  { name: "Dr. Utku Kose", affiliation: "Suleyman Demirel University, Turkey" },
  { name: "Zahid Akhtar, PhD", affiliation: "Department of Electrical and Computer Engineering, State University of New York Polytechnic Institute, USA" },
  { name: "Akshi Kumar", affiliation: "Goldsmiths, University of London, UK" },
  { name: "Veronica Greis Andia Flores", affiliation: "Director, INCUNALAB (Business Incubator), Universidad Nacional del Altiplano, Peru" },
  { name: "Fred Torres Cruz", affiliation: "Researcher & Innovation/Technology Management Specialist, Parque Científico y Tecnológico, Universidad Nacional del Altiplano, Peru" },
  { name: "Larisa Soldatova", affiliation: "Goldsmiths, University of London, UK" },
  { name: "Jennifer George", affiliation: "Goldsmiths, University of London, UK" },
  { name: "Marco Gillies", affiliation: "Goldsmiths, University of London, UK" },
  { name: "Dr Rajkumar Rathore", affiliation: "Senior Lecturer in Computer Science & Programme Director MSc Computing and IT, Cardiff School of Technologies, Cardiff Metropolitan University, UK" },
  { name: "Prof. Ali Kashif Bashir", affiliation: "Computer Networks and Cybersecurity, Manchester Metropolitan University, UK" },
  { name: "Yu-Dong Zhang", affiliation: "University of Leicester, UK" },
  { name: "Md Fashiar Rahman", affiliation: "The University of Texas at El Paso, USA" },
  { name: "S.M. Atikur Rahman", affiliation: "The University of Texas at El Paso, USA" },
  { name: "Jamie Ward", affiliation: "Goldsmiths, University of London, UK" },
  { name: "Prof. Martin Reed", affiliation: "University of Essex, UK" },
  { name: "Dr. Vishal Krishna Singh", affiliation: "University of Essex, UK" },
  { name: "Iulian Ciocoiu", affiliation: "Gheorghe Asachi Technical University of Iasi, Romania" },
  { name: "Marius Hăgan", affiliation: "Gheorghe Asachi Technical University of Iasi, Romania" },
  { name: "S. Sudhindra", affiliation: "Pro Vice Chancellor, MAHE Dubai, UAE" },
  { name: "Balamurugan Balusamy", affiliation: "Manipal Academy of Higher Education, Dubai Campus, UAE" },
];

/* ---------------- Page ---------------- */
function ConferencePage() {
  useReveal();
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navbar />

      {/* Hero / Intro */}
      <Section className="pt-40 pb-16 text-center bg-gradient-to-b from-secondary/60 via-white to-white">
        <Eyebrow>Conference</Eyebrow>
        <SingleLineHeading>
          International AI Literacy Conference<span className="text-gradient"> (IAILC 2027)</span>
        </SingleLineHeading>
        <p className="mt-6 max-w-3xl mx-auto text-lg text-blue-950 font-bold">
          Theme: Empowering Society through AI Literacy, Responsible Innovation and Digital Transformation
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-5 py-2.5 text-ink shadow-card">
            <Calendar className="h-4 w-4 text-violet" />
            <span className="text-sm sm:text-base font-medium">21st March 2027 (Online Mode)</span>
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-5 py-2.5 text-ink shadow-card">
            <MapPin className="h-4 w-4 text-violet" />
            <span className="text-sm sm:text-base font-medium">AI Literacy Conclave: 28th March 2027 — Radisson Blu, Dwarka (Tentative Venue)</span>
          </span>
        </div>
        <p className="mt-4 max-w-2xl mx-auto text-sm text-muted-foreground">
          Best Papers will be invited to attend the AI Literacy Conclave on 28th March 2027.
        </p>

        {/* Sub-nav */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
          {SUBNAV.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="rounded-full border border-border bg-white px-4 py-1.5 text-xs sm:text-sm font-medium text-ink/70 hover:text-ink hover:border-primary/30 transition-colors"
            >
              {s.label}
            </a>
          ))}
        </div>
      </Section>

      {/* About */}
      <Section id="conf-about">
        <div className="max-w-3xl mx-auto reveal">
          <Eyebrow>About the Conference</Eyebrow>
          <SingleLineHeading className="text-3xl sm:text-4xl lg:text-4xl">
            A Global Platform for <span className="text-gradient">AI Literacy</span>
          </SingleLineHeading>
          <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
            The International AI Literacy Conference (IAILC 2027) is envisioned as a premier global
            platform dedicated to advancing Artificial Intelligence literacy across education, industry,
            government, healthcareand society. The conference aims to bring together researchers,
            educators, policymakers, technology leaders, entrepreneurs, studentsand innovators to
            explore the latest developments in AI education, responsible AI, digital transformationand
            future workforce development.
          </p>
          <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
            Unlike traditional AI conferences that primarily focus on algorithms and technical research,
            IAILC 2027 emphasizes AI literacy as a societal movement, ensuring that every individual—from
            school students to professionals and senior citizens—can understand, use, evaluateand
            benefit from AI responsibly.
          </p>
        </div>
      </Section>

      {/* Objectives */}
      <Section id="conf-objectives" className="bg-muted/40">
        <div className="max-w-3xl mx-auto reveal">
          <Eyebrow>Objectives</Eyebrow>
          <SingleLineHeading className="text-3xl sm:text-3xl lg:text-2xl">
            What IAILC 2027 <span className="text-gradient">Aims to Achieve</span>
          </SingleLineHeading>
          <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
            The International AI Literacy Conference (IAILC 2027) aims to promote universal AI literacy by
            fostering awareness, understandingand responsible adoption of Artificial Intelligence across
            education, industry, governmentand society. The conference seeks to facilitate discussions on
            innovative AI education frameworks, best practices for integrating AI into teaching and learning,
            and strategies for building an AI-ready workforce. It provides a multidisciplinary platform to
            explore responsible, ethical, transparentand trustworthy AI implementation while encouraging
            interdisciplinary research that addresses real-world challenges through AI-driven innovation.
          </p>
          <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
            IAILC 2027 will showcase cutting-edge AI technologies, research breakthroughsand practical
            solutions that contribute to sustainable development and societal well-being. The conference also
            aims to strengthen collaboration among researchers, educators, industry leaders, entrepreneurs,
            policymakersand government agencies to accelerate knowledge exchange and innovation. By
            supporting AI startups, promoting entrepreneurship, encouraging greater participation of women
            and underrepresented communities in AIand nurturing young researchers and future AI leaders,
            the conference aspires to build an inclusive global ecosystem that advances AI literacy,
            responsible innovationand digital transformation for the benefit of humanity.
          </p>
        </div>
      </Section>

      {/* Conference Highlights */}
      <Section id="conf-highlights">
        <div className="max-w-3xl mx-auto text-center reveal">
          <Eyebrow>Conference Highlights</Eyebrow>
          <SingleLineHeading className="text-3xl sm:text-4xl lg:text-4xl">
            A Vibrant, <span className="text-gradient">Immersive Experience</span>
          </SingleLineHeading>
          <p className="mt-5 text-lg text-muted-foreground">
            IAILC 2027 brings together academia, industry, government, educators, innovatorsand students
            from around the world — learning from renowned experts, presenting cutting-edge research,
            engaging in hands-on learningand building meaningful collaborations.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {HIGHLIGHTS.map((group, i) => (
            <div key={group.title} className="reveal card-premium p-6" data-delay={i * 40}>
              <div className={`grid h-11 w-11 place-items-center rounded-xl ${ICON_TINTS[i % ICON_TINTS.length]}`}>
                <group.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-ink leading-snug">{group.title}</h3>
              <ul className="mt-4 space-y-2">
                {group.items.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-ink/80">
                    <Check className="mt-0.5 h-4 w-4 text-violet shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      {/* Important Dates */}
      <Section id="conf-dates" className="bg-muted/40">
        <div className="max-w-3xl mx-auto text-center reveal">
          <Eyebrow>Important Dates</Eyebrow>
          <SingleLineHeading className="text-3xl sm:text-4xl lg:text-4xl">
            Key <span className="text-gradient">Deadlines</span>
          </SingleLineHeading>
        </div>
        <div className="mt-14 max-w-3xl mx-auto space-y-4">
          {IMPORTANT_DATES.map((d, i) => (
            <div key={d.label} className="reveal card-premium p-5 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6" data-delay={i * 50}>
              <div className={`grid h-10 w-10 shrink-0 place-items-center rounded-lg ${ICON_TINTS[i % ICON_TINTS.length]}`}>
                <Calendar className="h-5 w-5" />
              </div>
              <div className="sm:w-64 shrink-0 font-semibold text-ink">{d.label}</div>
              <div className="text-muted-foreground">{d.value}</div>
            </div>
          ))}
        </div>
      </Section>

      {/* Call for Papers */}
      <Section id="conf-cfp">
        <div className="max-w-3xl mx-auto text-center reveal">
          <Eyebrow>Call for Papers</Eyebrow>
          <SingleLineHeading className="text-3xl sm:text-4xl lg:text-4xl">
            12 Conference <span className="text-gradient">Tracks</span>
          </SingleLineHeading>
          <p className="mt-5 text-lg text-muted-foreground">
            IAILC 2027 invites cutting-edge research papers across the following 12 tracks. Paper length
            should be a minimum of 4 pages and a maximum of 8 pages, in the format prescribed by the
            conference.
          </p>
        </div>

        <div className="mt-14 max-w-4xl mx-auto reveal card-premium p-2 sm:p-4">
          <Accordion type="single" collapsible className="w-full">
            {TRACKS.map((track, i) => (
              <AccordionItem key={track.title} value={`track-${i}`} className="border-border px-3 sm:px-4">
                <AccordionTrigger className="text-base font-display font-semibold text-ink hover:no-underline">
                  {track.title}
                </AccordionTrigger>
                <AccordionContent>
                  <p className="text-muted-foreground leading-relaxed">{track.description}</p>

                  {track.topics && (
                    <>
                      <div className="mt-4 text-xs font-semibold uppercase tracking-wider text-ink/50">
                        Topics include (but are not limited to)
                      </div>
                      <ul className="mt-3 grid sm:grid-cols-2 gap-x-4 gap-y-2">
                        {track.topics.map((t) => (
                          <li key={t} className="flex items-start gap-2 text-sm text-ink/80">
                            <Check className="mt-0.5 h-3.5 w-3.5 text-violet shrink-0" />
                            {t}
                          </li>
                        ))}
                      </ul>
                    </>
                  )}

                  {track.groups && (
                    <div className="mt-4 space-y-4">
                      {track.groups.map((g) => (
                        <div key={g.label}>
                          <div className="text-xs font-semibold uppercase tracking-wider text-ink/50">{g.label}</div>
                          <ul className="mt-2 grid sm:grid-cols-2 gap-x-4 gap-y-2">
                            {g.items.map((t) => (
                              <li key={t} className="flex items-start gap-2 text-sm text-ink/80">
                                <Check className="mt-0.5 h-3.5 w-3.5 text-violet shrink-0" />
                                {t}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  )}

                  {track.submissionCategories && (
                    <>
                      <div className="mt-5 text-xs font-semibold uppercase tracking-wider text-ink/50">
                        Submission Categories
                      </div>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {track.submissionCategories.map((c) => (
                          <span key={c} className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1 text-xs font-medium text-ink/70">
                            <Check className="h-3 w-3 text-violet" /> {c}
                          </span>
                        ))}
                      </div>
                    </>
                  )}

                  {track.invitedFor && (
                    <>
                      <div className="mt-5 text-xs font-semibold uppercase tracking-wider text-ink/50">
                        Selected school projects may be invited for
                      </div>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {track.invitedFor.map((c) => (
                          <span key={c} className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1 text-xs font-medium text-ink/70">
                            <Check className="h-3 w-3 text-violet" /> {c}
                          </span>
                        ))}
                      </div>
                    </>
                  )}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </Section>

      {/* Registration */}
      <Section id="conf-registration" className="bg-muted/40">
        <div className="max-w-3xl mx-auto text-center reveal">
          <Eyebrow>Registration</Eyebrow>
          <SingleLineHeading className="text-3xl sm:text-4xl lg:text-4xl">
            Registration Fee for <span className="text-gradient">IAILC 2027</span>
          </SingleLineHeading>
          <p className="mt-5 text-lg text-muted-foreground">
            It is mandatory for at least one author of an accepted paper to register in order for the paper
            to appear in the proceedings and be included in the Technical Program. Fee includes listing the
            papers online in the International Journal/Conference Proceedings.
          </p>
          <p className="mt-3 text-sm text-muted-foreground">
            Kindly pay the registration fees through online transaction only and mail us the
            receipt/transaction number along with your paper ID and registered author ID card.
          </p>
        </div>

        <div className="mt-14 max-w-4xl mx-auto reveal card-premium p-2 sm:p-4 overflow-x-auto">
          <table className="w-full min-w-[640px] text-left border-collapse">
            <thead>
              <tr className="border-b border-border">
                <th className="p-4 text-sm font-semibold text-ink">Category</th>
                <th className="p-4 text-sm font-semibold text-ink">
                  Early Registration
                  <div className="text-xs font-normal text-muted-foreground">Before 15th December 2026</div>
                </th>
                <th className="p-4 text-sm font-semibold text-ink">
                  Late Registration
                  <div className="text-xs font-normal text-muted-foreground">After 15th December 2026</div>
                </th>
              </tr>
            </thead>
            <tbody>
              {REGISTRATION_FEES.map((row) => (
                <tr key={row.category} className="border-b border-border last:border-0">
                  <td className="p-4 text-sm text-ink/80">{row.category}</td>
                  <td className="p-4 text-sm font-semibold text-ink">{row.early}</td>
                  <td className="p-4 text-sm font-semibold text-ink">{row.late}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-8 max-w-4xl mx-auto reveal card-premium p-6 flex items-start gap-4">
          <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-amber-50 text-amber-600">
            <CreditCard className="h-5 w-5" />
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            For the Best Papers invited to attend the AI Literacy Conclave on 28th March 2027, a separate
            registration fee of <span className="font-semibold text-ink">Rs 1200 per participant</span> applies.
          </p>
        </div>
      </Section>

      {/* Publication */}
      <Section id="conf-publication">
        <div className="max-w-3xl mx-auto text-center reveal">
          <Eyebrow>Publication</Eyebrow>
          <SingleLineHeading className="text-3xl sm:text-4xl lg:text-4xl">
            Conference <span className="text-gradient">Proceedings</span>
          </SingleLineHeading>
          <div className="mt-10 reveal card-premium p-8 flex flex-col items-center gap-4 text-center">
            <div className="grid h-14 w-14 place-items-center rounded-2xl bg-brand-gradient shadow-glow">
              <BookOpen className="h-7 w-7 text-white" />
            </div>
            <p className="text-lg text-muted-foreground leading-relaxed">
              All accepted papers of IAILC 2027 will be published as proceedings by{" "}
              <span className="font-semibold text-ink">DMPedia Lecture Notes in Multidisciplinary Research</span>.
            </p>
          </div>
        </div>
      </Section>

      {/* Awards */}
      <Section id="conf-awards" className="bg-amber-50/40">
        <div className="max-w-3xl mx-auto text-center reveal">
          <Eyebrow>Awards</Eyebrow>
          <SingleLineHeading className="text-3xl sm:text-4xl lg:text-4xl">
            AI Literacy <span className="text-gradient">Awards</span>
          </SingleLineHeading>
          <div className="mt-10 reveal card-premium p-8 flex flex-col items-center gap-4 text-center">
            <div className="grid h-14 w-14 place-items-center rounded-2xl bg-amber-100 text-amber-600">
              <Award className="h-7 w-7" />
            </div>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Award categories and details for IAILC 2027 will be announced here shortly.
            </p>
          </div>
        </div>
      </Section>

      {/* Advisory Committee */}
      <Section id="conf-advisory">
        <div className="max-w-3xl mx-auto text-center reveal">
          <Eyebrow>Advisory Committee</Eyebrow>
          <SingleLineHeading className="text-3xl sm:text-4xl lg:text-4xl">
            Guided by <span className="text-gradient">Global Experts</span>
          </SingleLineHeading>
          <p className="mt-5 text-lg text-muted-foreground">
            Previous speakers and delegates of the AI Literacy Conclave, whose expertise and guidance shape IAILC 2027.
          </p>
        </div>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {ADVISORY_COMMITTEE.map((m, i) => (
            <div key={m.name} className="reveal card-premium p-5 flex items-start gap-3" data-delay={i * 20}>
              <div className={`grid h-10 w-10 shrink-0 place-items-center rounded-lg ${ICON_TINTS[i % ICON_TINTS.length]}`}>
                <Users className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <div className="font-semibold text-ink leading-snug">{m.name}</div>
                <div className="mt-1 text-xs text-muted-foreground leading-relaxed">{m.affiliation}</div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <Section>
        <div className="relative rounded-2xl overflow-hidden reveal bg-brand-gradient shadow-card">
          <div className="relative px-6 sm:px-12 py-16 sm:py-20 text-center text-white">
            <h2 className="font-display text-4xl sm:text-4xl font-bold tracking-tight">
              Be Part of IAILC 2027
            </h2>
            <p className="mt-5 text-lg sm:text-xl text-white/80 max-w-2xl mx-auto">
              Submit your research and join the global movement for AI literacy.
            </p>
            <a href="#conf-registration" className="mt-10 inline-flex items-center gap-2 rounded-full bg-white text-primary font-semibold px-8 py-4 hover:-translate-y-1 transition-transform">
              View Registration <ArrowRight className="h-5 w-5" />
            </a>
          </div>
        </div>
      </Section>

      <Footer />
    </div>
  );
}
