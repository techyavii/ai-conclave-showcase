import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Calendar, GraduationCap, Mic, Rocket } from "lucide-react";
import { useReveal } from "@/hooks/use-reveal";
import { Navbar, Footer, Section, Eyebrow, SingleLineHeading } from "@/components/site-chrome";

export const Route = createFileRoute("/conference")({
  head: () => ({
    meta: [
      { title: "AI Literacy Conference 2026" },
      {
        name: "description",
        content: "Advancing AI Literacy Through Research, Innovation & Collaboration",
      },
    ],
  }),
  component: ConferencePage,
});

// /* ---------------- Sub-nav ---------------- */
// const SUBNAV = [
//   { id: "conf-about", label: "About" },
//   { id: "conf-objectives", label: "Objectives" },
//   { id: "conf-highlights", label: "Highlights" },
//   { id: "conf-dates", label: "Important Dates" },
//   { id: "conf-cfp", label: "Call for Papers" },
//   { id: "conf-registration", label: "Registration" },
//   { id: "conf-publication", label: "Publication" },
//   { id: "conf-awards", label: "Awards" },
//   { id: "conf-advisory", label: "Advisory Committee" },
// ];
//
// /* ---------------- Data ---------------- */
// const HIGHLIGHTS = [
//   {
//     title: "Global Thought Leadership",
//     icon: Mic,
//     items: [
//       "International Keynote Addresses by distinguished researchers, industry pioneersand policymakers",
//       "Invited Talks from leading AI experts",
//       "High-Level Panel Discussions and Fireside Chats",
//       "Executive Roundtable on AI Policy, Governanceand Responsible AI",
//     ],
//   },
//   {
//     title: "Research & Academic Excellence",
//     icon: FileText,
//     items: [
//       "Technical Paper Presentation Sessions",
//       "Young Researchers Forum",
//       "Research Poster Sessions",
//       "Best Paper and Best Student Paper Competitions",
//       "Publication and Proceedings Opportunities",
//     ],
//   },
//   {
//     title: "AI Literacy & Education",
//     icon: GraduationCap,
//     items: [
//       "AI Literacy Conclave",
//       "School Teachers' Innovation Forum",
//       "Curriculum Development and Educational Innovation Sessions",
//       "Hands-on Workshops for Educators and Learners",
//     ],
//   },
//   {
//     title: "Innovation & Industry",
//     icon: Rocket,
//     items: [
//       "Industry Forum",
//       "AI Startup Showcase",
//       "Innovation and Technology Expo",
//       "AI Product Demonstrations",
//       "Patent and Innovation Showcase",
//       "Industry–Academia Collaboration Forum",
//       "Investor and Startup Networking",
//     ],
//   },
//   {
//     title: "Competitions & Challenges",
//     icon: Trophy,
//     items: [
//       "AI Ideathon",
//       "International AI Literacy Olympiad Award & Recognition",
//       "AI Project and Prototype Exhibition",
//       "Robotics and AI Demonstration Contest",
//     ],
//   },
//   {
//     title: "Training & Professional Development",
//     icon: Lightbulb,
//     items: [
//       "Hands-on AI Workshops",
//       "Generative AI Bootcamps",
//       "AI Research and Scientific Writing Workshops",
//     ],
//   },
//   {
//     title: "Networking & Community",
//     icon: Users,
//     items: [
//       "Women in AI Conclave",
//       "Global Networking Reception",
//       "Meet the Experts Sessions",
//       "Collaboration and Partnership Meetings",
//       "Innovation Awards and Closing Ceremony",
//     ],
//   },
//   {
//     title: "Exhibition & Experience Zone",
//     icon: Presentation,
//     items: [
//       "AI Tools and Software Expo",
//       "AI Books and Publications Exhibition",
//       "Emerging Technologies Pavilion",
//       "Startup Exhibition",
//       "University and Research Showcase",
//       "Career and Internship Opportunities",
//       "Live Demonstrations of AI Solutions",
//     ],
//   },
// ];
//
// const IMPORTANT_DATES = [
//   { label: "Paper Submission Deadline", value: "30th November 2026" },
//   { label: "Paper Acceptance Notification", value: "30th December 2026" },
//   { label: "Paper Registration Deadline", value: "15th January 2027" },
//   { label: "Conference Date", value: "21st March 2027 (Online)" },
//   { label: "AI Literacy Conclave", value: "28th March 2027 — Radisson Blu, Dwarka, New Delhi (Tentative Venue). Only the best papers of IAILC 2027 will be invited to participate." },
// ];
//
// const TRACKS = [
//   {
//     title: "Track 1: AI Literacy in School Education",
//     description: "This track focuses on integrating Artificial Intelligence literacy into K–12 education to prepare students with essential AI knowledge, critical thinking, ethical awarenessand digital competencies.",
//     topics: [
//       "AI Literacy Frameworks for K–12 Education", "AI Curriculum Design and Development", "AI Awareness Programs",
//       "AI Education Policies", "AI for Primary and Secondary Education", "Computational Thinking and AI",
//       "AI-Based Learning Resources", "AI Learning Platforms", "AI for Personalized Learning",
//       "Assessment of AI Literacy", "Responsible AI Education", "AI for STEM and STEAM Education",
//       "AI Clubs and Student Engagement", "AI Teacher Professional Development", "Digital Citizenship and AI",
//     ],
//   },
//   {
//     title: "Track 2: Generative AI in Higher Education",
//     description: "This track explores the transformative role of Generative AI in universities, colleges, technical institutionsand lifelong learning environments.",
//     topics: [
//       "ChatGPT and AI Teaching Assistants", "AI-Augmented Learning", "Personalized Learning Systems",
//       "AI in Curriculum Design", "AI for Academic Advising", "AI-Based Assessment",
//       "AI for Online and Hybrid Learning", "AI in Learning Management Systems", "AI for Student Success Analytics",
//       "AI for Educational Content Generation", "AI in Virtual Laboratories", "AI-Based Tutoring Systems",
//       "Ethical Use of Generative AI", "Academic Integrity and AI", "AI Adoption Strategies in Universities",
//     ],
//   },
//   {
//     title: "Track 3: Responsible AI and AI Ethics",
//     description: "This track invites research on trustworthy, transparent, accountableand human-centered AI systems.",
//     topics: [
//       "Explainable AI (XAI)", "Fairness and Bias Mitigation", "Responsible AI Frameworks", "Ethical AI Design",
//       "Human-Centered AI", "AI Transparency", "Trustworthy AI", "AI Safety", "Privacy-Preserving AI",
//       "AI Accountability", "Algorithmic Fairness", "AI Risk Assessment", "Responsible Generative AI",
//       "AI Ethics in Education and Healthcare", "International AI Ethics Standards",
//     ],
//   },
//   {
//     title: "Track 4: AI Governance and Public Policy",
//     description: "This track addresses regulatory, legal, economicand policy perspectives for AI adoption across governments and organizations.",
//     topics: [
//       "AI Governance Models", "AI Regulations", "AI Policy Development", "AI Compliance", "Digital Sovereignty",
//       "AI Standards", "AI Risk Governance", "Public Sector AI", "AI in Smart Governance",
//       "International AI Regulations", "AI and Human Rights", "AI Procurement Policies", "National AI Strategies",
//       "AI Readiness Assessment", "Public Trust in AI",
//     ],
//   },
//   {
//     title: "Track 5: AI for Research and Scientific Publishing",
//     description: "This track focuses on AI applications that enhance scientific discovery, academic writing, scholarly communicationand research productivity.",
//     topics: [
//       "AI-Assisted Scientific Writing", "Literature Review Automation", "AI for Systematic Reviews",
//       "Research Data Analysis", "AI for Statistical Computing", "AI in Academic Publishing",
//       "Peer Review Automation", "AI Citation Analysis", "Knowledge Graphs", "Research Integrity",
//       "AI for Grant Proposal Development", "AI Research Assistants", "AI in Digital Libraries",
//       "Bibliometric Analysis", "AI for Open Science",
//     ],
//   },
//   {
//     title: "Track 6: AI Applications for Industry and Society",
//     description: "This multidisciplinary track highlights practical AI applications addressing real-world challenges across diverse sectors.",
//     groups: [
//       { label: "Healthcare", items: ["Medical Imaging", "Clinical Decision Support", "Precision Medicine", "Telemedicine", "Drug Discovery", "Predictive Healthcare"] },
//       { label: "Agriculture", items: ["Precision Agriculture", "Smart Irrigation", "Crop Disease Detection", "Yield Prediction", "Agricultural Robotics"] },
//       { label: "Finance and Banking", items: ["Fraud Detection", "Credit Scoring", "Risk Analytics", "Algorithmic Trading", "FinTech Applications"] },
//       { label: "Smart Cities", items: ["Intelligent Transportation", "Smart Infrastructure", "Urban Analytics", "Smart Energy Systems", "Public Safety"] },
//       { label: "Cybersecurity", items: ["Threat Detection", "Malware Analysis", "Intrusion Detection", "Secure AI Systems", "Cyber Threat Intelligence"] },
//       { label: "Manufacturing and Industry 5.0", items: ["Predictive Maintenance", "Digital Twins", "Industrial Robotics", "Quality Inspection", "Smart Factories"] },
//       { label: "Climate Action", items: ["Climate Modeling", "Disaster Prediction", "Environmental Monitoring", "Sustainable Energy", "Carbon Footprint Analysis"] },
//       { label: "Accessibility", items: ["AI for Persons with Disabilities", "Assistive Technologies", "Inclusive Interfaces", "Speech and Vision Assistance"] },
//       { label: "Media and Journalism", items: ["AI Content Generation", "Fact Checking", "News Analytics", "Multimedia Intelligence", "Ethical AI in Journalism"] },
//     ],
//   },
//   {
//     title: "Track 7: AI and Robotics",
//     description: "This track focuses on intelligent robotic systems and autonomous technologies.",
//     topics: [
//       "Autonomous Robots", "Humanoid Robotics", "Industrial Robotics", "Service Robots", "Swarm Intelligence",
//       "Robot Learning", "Human–Robot Interaction", "Intelligent Control Systems", "Reinforcement Learning",
//       "Autonomous Vehicles", "Drone Technologies", "Robotics in Healthcare", "Agricultural Robotics",
//       "Collaborative Robots (Cobots)", "Edge AI for Robotics",
//     ],
//   },
//   {
//     title: "Track 8: Natural Language Processing, Large Language Models and Prompt Engineering",
//     description: "This track covers advances in language technologies and foundation models.",
//     topics: [
//       "Large Language Models (LLMs)", "Small Language Models (SLMs)", "Prompt Engineering",
//       "Retrieval-Augmented Generation (RAG)", "Conversational AI", "Machine Translation", "Text Mining",
//       "Information Retrieval", "Question Answering", "Speech Recognition", "Sentiment Analysis", "AI Agents",
//       "Knowledge Graphs", "Multimodal AI", "AI Content Generation",
//     ],
//   },
//   {
//     title: "Track 9: Computer Vision",
//     description: "This track focuses on image understanding, visual intelligenceand multimodal perception.",
//     topics: [
//       "Image Processing", "Image Classification", "Object Detection", "Face Recognition", "Medical Imaging",
//       "Satellite Image Analysis", "Video Analytics", "Scene Understanding", "Action Recognition",
//       "Autonomous Vision Systems", "Vision Transformers", "Generative Vision Models", "Augmented Reality",
//       "Remote Sensing", "Visual Inspection Systems",
//     ],
//   },
//   {
//     title: "Track 10: AI Entrepreneurship, Public Services and Social Innovation",
//     description: "This track explores AI-driven innovation for businesses, governments, legal systemsand societal impact.",
//     topics: [
//       "AI Startups", "AI Business Models", "Technology Commercialization", "Innovation Management",
//       "AI Incubation", "Venture Creation", "AI for Government Services", "Digital Governance",
//       "AI in Public Administration", "AI in Legal Systems", "LegalTech", "AI for Social Good", "AI for NGOs",
//       "Digital Literacy Programs", "Inclusive Digital Transformation",
//     ],
//   },
//   {
//     title: "Track 11: AI for Applied Sciences and Interdisciplinary Research",
//     description: "This track encourages research demonstrating AI applications across scientific and engineering disciplines.",
//     topics: [
//       "AI in Physics", "AI in Chemistry", "AI in Biology", "Bioinformatics", "Materials Science",
//       "Environmental Science", "Earth Observation", "Renewable Energy", "Water Resource Management",
//       "Mechanical Engineering", "Civil Engineering", "Electrical Engineering", "Electronics Engineering",
//       "Aerospace Engineering", "Digital Twins", "Scientific Simulation", "Computational Science",
//       "Engineering Optimization", "Smart Materials", "Cross-Disciplinary AI Applications",
//     ],
//   },
//   {
//     title: "Track 12: AI Literacy in School Education and Classroom Innovation",
//     description: "This dedicated education track invites school teachers, principals, curriculum developers, librariansand students to share innovative classroom practices and AI-enabled educational projects.",
//     topics: [
//       "AI-Integrated Lesson Plans", "Classroom Innovation", "AI-Based Teaching Methodologies",
//       "School Research Projects", "Student Innovation Projects", "Robotics and Coding Activities", "AI Clubs",
//       "STEM and STEAM Projects", "AI Literacy Assessment", "Responsible AI in Schools",
//       "Inclusive Classroom Technologies", "Teacher Capacity Building", "AI Learning Resources",
//       "Community AI Awareness Programs", "School Case Studies",
//     ],
//     submissionCategories: [
//       "Classroom Innovation Papers", "Best Practice Papers", "School Research Papers",
//       "Student Project Papers (submitted by teachers)", "Educational Case Studies", "Demonstration Papers",
//       "Poster Papers", "Curriculum Development Papers",
//     ],
//     invitedFor: [
//       "Oral Presentations", "Poster Presentations", "Live Demonstrations", "Innovation Exhibition",
//       "Young AI Innovator Showcase",
//     ],
//   },
// ];
//
// const REGISTRATION_FEES = [
//   { category: "Research Scholar/Student from INDIA", early: "INR 2500", late: "INR 3000" },
//   { category: "Academician from INDIA", early: "INR 3000", late: "INR 3500" },
//   { category: "Industrial Participants from INDIA", early: "INR 3500", late: "INR 4000" },
//   { category: "Foreigner Research Scholar/Student (Outside India)", early: "USD 100", late: "USD 125" },
//   { category: "Foreigner Academician (Outside India)", early: "USD 125", late: "USD 150" },
//   { category: "Foreigner Industrial Participant (Outside India)", early: "USD 150", late: "USD 175" },
// ];
//
// /** Advisory Committee — previous speakers & delegates of AI Literacy Conclave, with affiliations. */
// const ADVISORY_COMMITTEE = [
//   { name: "Dr Ginu Rajan", affiliation: "Reader in Sensor Technologies, Cardiff School of Technologies, Cardiff Metropolitan University, UK" },
//   { name: "George A. Tsihrintzis", affiliation: "University of Piraeus, Greece" },
//   { name: "Bhuvan Unhelkar", affiliation: "College of Business, University of South Florida, USA" },
//   { name: "Dr. Utku Kose", affiliation: "Suleyman Demirel University, Turkey" },
//   { name: "Zahid Akhtar, PhD", affiliation: "Department of Electrical and Computer Engineering, State University of New York Polytechnic Institute, USA" },
//   { name: "Akshi Kumar", affiliation: "Goldsmiths, University of London, UK" },
//   { name: "Veronica Greis Andia Flores", affiliation: "Director, INCUNALAB (Business Incubator), Universidad Nacional del Altiplano, Peru" },
//   { name: "Fred Torres Cruz", affiliation: "Researcher & Innovation/Technology Management Specialist, Parque Científico y Tecnológico, Universidad Nacional del Altiplano, Peru" },
//   { name: "Larisa Soldatova", affiliation: "Goldsmiths, University of London, UK" },
//   { name: "Jennifer George", affiliation: "Goldsmiths, University of London, UK" },
//   { name: "Marco Gillies", affiliation: "Goldsmiths, University of London, UK" },
//   { name: "Dr Rajkumar Rathore", affiliation: "Senior Lecturer in Computer Science & Programme Director MSc Computing and IT, Cardiff School of Technologies, Cardiff Metropolitan University, UK" },
//   { name: "Prof. Ali Kashif Bashir", affiliation: "Computer Networks and Cybersecurity, Manchester Metropolitan University, UK" },
//   { name: "Yu-Dong Zhang", affiliation: "University of Leicester, UK" },
//   { name: "Md Fashiar Rahman", affiliation: "The University of Texas at El Paso, USA" },
//   { name: "S.M. Atikur Rahman", affiliation: "The University of Texas at El Paso, USA" },
//   { name: "Jamie Ward", affiliation: "Goldsmiths, University of London, UK" },
//   { name: "Prof. Martin Reed", affiliation: "University of Essex, UK" },
//   { name: "Dr. Vishal Krishna Singh", affiliation: "University of Essex, UK" },
//   { name: "Iulian Ciocoiu", affiliation: "Gheorghe Asachi Technical University of Iasi, Romania" },
//   { name: "Marius Hăgan", affiliation: "Gheorghe Asachi Technical University of Iasi, Romania" },
//   { name: "S. Sudhindra", affiliation: "Pro Vice Chancellor, MAHE Dubai, UAE" },
//   { name: "Balamurugan Balusamy", affiliation: "Manipal Academy of Higher Education, Dubai Campus, UAE" },
// ];
//
//
// ---------------- Page ----------------
function ConferencePage() {
  useReveal();
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navbar />

      <Section className="pt-40 pb-16 text-center bg-gradient-to-b from-secondary/60 via-white to-white">
        <Eyebrow>Part of AI Literacy Conclave | Organised by AFI Edutech</Eyebrow>
        <SingleLineHeading className="text-4xl sm:text-5xl">
          AI Literacy Conference 2026
        </SingleLineHeading>
        <p className="mt-6 max-w-3xl mx-auto text-lg text-blue-950 font-bold">
          Advancing AI Literacy Through Research, Innovation &amp; Collaboration
        </p>
      </Section>

      <Section id="conf-about">
        <div className="max-w-3xl mx-auto reveal">
          <Eyebrow>About the Conference</Eyebrow>
          <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
            The <strong>AI Literacy Conference 2026</strong>, held as part of the AI Literacy
            Conclave, aims to bring together academic experts, researchers, industry leaders, AI
            professionals, startup founders, entrepreneurs, and technology innovators to explore the
            evolving role of Artificial Intelligence in education, research, business, and society.
          </p>
          <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
            As AI becomes increasingly integrated into everyday life and professional practice, AI
            literacy is essential for understanding AI capabilities, evaluating its limitations,
            applying it effectively, and promoting ethical and responsible use.
          </p>
          <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
            The conference will provide a collaborative platform for sharing knowledge, exchanging
            practical experiences, discussing emerging developments, and strengthening connections
            between academia, industry, and the AI startup ecosystem.
          </p>
          <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
            We warmly invite distinguished speakers from{" "}
            <strong>academia, industry, and AI startups</strong> to contribute their expertise and
            perspectives to the conference programme.
          </p>
        </div>
      </Section>

      <Section id="conf-speakers" className="bg-muted/40">
        <div className="max-w-3xl mx-auto reveal">
          <Eyebrow>Call for Speakers</Eyebrow>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink">
            Share Your Expertise. Inspire Innovation. Advance AI Literacy.
          </h2>
          <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
            The AI Literacy Conference 2026 invites expressions of interest from professors,
            researchers, corporate leaders, AI practitioners, startup founders, entrepreneurs, and
            subject-matter experts who wish to contribute to discussions on AI literacy and the
            responsible adoption of Artificial Intelligence.
          </p>
          <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
            We welcome speakers who can offer research insights, practical industry experiences,
            innovative solutions, and forward-looking perspectives on the opportunities and
            challenges of AI.
          </p>

          <h3 className="mt-10 font-display text-xl font-bold text-ink">
            Who Can Apply as a Speaker?
          </h3>
          <div className="mt-6 space-y-8">
            <SpeakerCategory
              icon={<GraduationCap className="h-5 w-5" />}
              title="1. Academia & Research"
              introduction="We invite professors, faculty members, researchers, academic leaders, and scholars to share their expertise on:"
              topics={[
                "AI literacy in higher education and schools",
                "AI-enabled teaching, learning, and assessment",
                "Research advances in Artificial Intelligence and emerging technologies",
                "Responsible AI, ethics, privacy, and governance",
                "AI-based interdisciplinary research and innovation",
                "Developing AI competencies and future-ready graduates",
              ]}
            />
            <SpeakerCategory
              icon={<Mic className="h-5 w-5" />}
              title="2. Industry & Corporate Professionals"
              introduction="We welcome industry leaders, technology executives, AI professionals, consultants, and corporate innovators to share practical perspectives on:"
              topics={[
                "AI adoption and digital transformation",
                "Enterprise AI applications and intelligent automation",
                "Generative AI and AI-powered business solutions",
                "Responsible AI implementation and governance",
                "AI workforce development and professional skills",
                "Industry–academia collaboration and innovation",
              ]}
            />
            <SpeakerCategory
              icon={<Rocket className="h-5 w-5" />}
              title="3. AI Startups, Founders & Entrepreneurs"
              introduction="We invite AI startup founders, entrepreneurs, product developers, and technology innovators to present their experiences and solutions relating to:"
              topics={[
                "AI startup journeys and entrepreneurial challenges",
                "Developing and commercialising AI-powered products",
                "Real-world applications of AI and emerging technologies",
                "Generative AI tools, platforms, and intelligent agents",
                "Responsible AI innovation and trustworthy AI solutions",
                "Scaling AI ventures and building sustainable AI ecosystems",
              ]}
            />
          </div>

          <h3 className="mt-12 font-display text-xl font-bold text-ink">
            Speaker Participation Opportunities
          </h3>
          <p className="mt-4 text-muted-foreground">
            Interested experts may express their interest in contributing through:
          </p>
          <ul className="mt-4 space-y-3 text-muted-foreground">
            <li>
              <strong>Keynote Addresses:</strong> Share strategic perspectives and visionary
              insights on the future of AI.
            </li>
            <li>
              <strong>Invited Talks:</strong> Present expertise, experiences, and emerging
              developments in AI.
            </li>
            <li>
              <strong>Panel Discussions:</strong> Exchange views with experts from academia,
              industry, and startups.
            </li>
            <li>
              <strong>Workshops & Demonstrations:</strong> Offer practical learning experiences and
              showcase AI applications.
            </li>
            <li>
              <strong>Startup Talks & Product Showcases:</strong> Present innovative AI solutions
              and entrepreneurial experiences.
            </li>
          </ul>
          <p className="mt-4 text-muted-foreground">
            Speaker participation will be coordinated by the organising team, subject to programme
            requirements and confirmation.
          </p>

          <h3 className="mt-12 font-display text-xl font-bold text-ink">
            Why Participate as a Speaker?
          </h3>
          <p className="mt-4 text-muted-foreground">The conference offers an opportunity to:</p>
          <ul className="mt-4 list-disc space-y-2 pl-6 text-muted-foreground">
            <li>Share expertise with a multidisciplinary AI community.</li>
            <li>Contribute to discussions on AI literacy and responsible AI adoption.</li>
            <li>
              Connect with academic institutions, industry professionals, and AI entrepreneurs.
            </li>
            <li>
              Showcase research, professional experience, innovative ideas, and practical solutions.
            </li>
            <li>
              Explore opportunities for collaboration, knowledge exchange, and future initiatives.
            </li>
            <li>Inspire students, educators, researchers, and emerging AI professionals.</li>
          </ul>
        </div>
      </Section>

      <Section id="conf-dates" className="bg-muted/40">
        <div className="max-w-3xl mx-auto reveal">
          <Eyebrow>Key Deadlines</Eyebrow>
          <div className="mt-6 space-y-4">
            <div className="flex items-center gap-3 text-ink">
              <Calendar className="h-5 w-5 text-violet" />
              <strong>Registration Deadline</strong>
              <span className="text-muted-foreground">15th January 2027</span>
            </div>
            <div className="flex items-center gap-3 text-ink">
              <Calendar className="h-5 w-5 text-violet" />
              <strong>Conference Date</strong>
              <span className="text-muted-foreground">28th March 2027 (Hybrid)</span>
            </div>
          </div>
        </div>
      </Section>

      <Section id="conf-registration">
        <div className="max-w-3xl mx-auto text-center reveal">
          <SingleLineHeading className="text-3xl sm:text-4xl lg:text-4xl">
            Registration Fee for <span className="text-gradient">IAILC 2027</span>
          </SingleLineHeading>
          <p className="mt-5 text-lg text-muted-foreground">
            Kindly pay the registration fees through online transaction only and mail us the
            receipt/transaction number.
          </p>
        </div>

        <div className="mt-10 max-w-4xl mx-auto reveal card-premium p-2 sm:p-4 overflow-x-auto">
          <table className="w-full min-w-[640px] text-left border-collapse">
            <thead>
              <tr className="border-b border-border">
                <th className="p-4 text-sm font-semibold text-ink">Category</th>
                <th className="p-4 text-sm font-semibold text-ink">
                  Early Registration
                  <div className="text-xs font-normal text-muted-foreground">
                    Before 15th December 2026
                  </div>
                </th>
                <th className="p-4 text-sm font-semibold text-ink">
                  Late Registration
                  <div className="text-xs font-normal text-muted-foreground">
                    After 15th December 2026
                  </div>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-border">
                <td className="p-4 text-sm text-ink/80">Academician from INDIA</td>
                <td className="p-4 text-sm font-semibold text-ink">INR 10000</td>
                <td className="p-4 text-sm font-semibold text-ink">INR 12000</td>
              </tr>
              <tr className="border-b border-border">
                <td className="p-4 text-sm text-ink/80">Industrial Participants from INDIA</td>
                <td className="p-4 text-sm font-semibold text-ink">INR 15000</td>
                <td className="p-4 text-sm font-semibold text-ink">INR 18000</td>
              </tr>
              <tr className="border-b border-border">
                <td className="p-4 text-sm text-ink/80">Foreigner Academician (Outside India)</td>
                <td className="p-4 text-sm font-semibold text-ink">USD 200</td>
                <td className="p-4 text-sm font-semibold text-ink">USD 250</td>
              </tr>
              <tr>
                <td className="p-4 text-sm text-ink/80">
                  Foreigner Industrial Participant (Outside India)
                </td>
                <td className="p-4 text-sm font-semibold text-ink">USD 250</td>
                <td className="p-4 text-sm font-semibold text-ink">USD 300</td>
              </tr>
            </tbody>
          </table>
        </div>
      </Section>

      <Section>
        <div className="relative rounded-2xl overflow-hidden reveal bg-brand-gradient shadow-card">
          <div className="relative px-6 sm:px-12 py-16 sm:py-20 text-center text-white">
            <h2 className="font-display text-4xl sm:text-4xl font-bold tracking-tight">
              Express Your Interest as a Speaker Now
            </h2>
            <a
              href="https://www.ailiteracyconclave.com/register"
              className="mt-10 inline-flex items-center gap-2 rounded-full bg-white text-primary font-semibold px-8 py-4 hover:-translate-y-1 transition-transform"
            >
              Register Now <ArrowRight className="h-5 w-5" />
            </a>
          </div>
        </div>
      </Section>

      <Footer />
    </div>
  );
}

function SpeakerCategory({
  icon,
  title,
  introduction,
  topics,
}: {
  icon: React.ReactNode;
  title: string;
  introduction: string;
  topics: string[];
}) {
  return (
    <div className="card-premium p-6">
      <div className="flex items-center gap-3">
        <span className="text-violet">{icon}</span>
        <h4 className="font-display text-lg font-bold text-ink">{title}</h4>
      </div>
      <p className="mt-4 text-muted-foreground">{introduction}</p>
      <ul className="mt-3 list-disc space-y-2 pl-6 text-muted-foreground">
        {topics.map((topic) => (
          <li key={topic}>{topic}</li>
        ))}
      </ul>
    </div>
  );
}
