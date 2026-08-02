import { createFileRoute } from "@tanstack/react-router";
import { type FC } from "react";
import {
  Calendar, MapPin, Mail, Phone, ArrowRight,
  Rocket, GraduationCap, Award, BookOpen, Package, Building2, Newspaper, Trophy, Lightbulb, Landmark,
  Users, Globe2, Network, Presentation, ChevronRight,
  Check,
} from "lucide-react";
import { useReveal } from "@/hooks/use-reveal";
import { NAV, ICON_TINTS, Section, Eyebrow, Heading, Navbar, Footer } from "@/components/site-chrome";

import aboutImg from "@/assets/about-ai.jpg";
import heroBg from "@/assets/bg.png";
import speakerPh from "@/assets/speaker-placeholder.jpg";
import g1 from "@/assets/gallery-1.jpg";
import g2 from "@/assets/gallery-2.jpg";
import g3 from "@/assets/gallery-3.jpg";
import g4 from "@/assets/gallery-4.jpg";
import g5 from "@/assets/gallery-5.jpg";
import g6 from "@/assets/gallery-6.jpg";
import nailoImg from "@/assets/NAILO_LOGO.png";
import flagUK from "@/assets/flags/gb.png";
import flagUSA from "@/assets/flags/us.png";
import flagGreece from "@/assets/flags/gr.png";
import flagTurkey from "@/assets/flags/tr.png";
import flagPeru from "@/assets/flags/pe.png";
import flagRomania from "@/assets/flags/ro.png";
import flagUAE from "@/assets/flags/ae.png";


export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AI Conclave 2027 — AI Literacy Summit | 28 March 2027" },
      { name: "description", content: "AI Conclave 2027 unites global universities, industry pioneers and innovators for an international conclave on AI Literacy on 28th March 2027." },
      { property: "og:title", content: "AI Conclave 2027 — AI Literacy Summit" },
      { property: "og:description", content: "A premier international AI Literacy conclave — speakers from Cardiff Metropolitan, Goldsmiths, Piraeus, USF, Leicester, Essex, MAHE and more." },
    ],
  }),
  component: Home,
});

/* ---------------- Data ---------------- */
const delegateImage = (filename: string) => `/delegates/${filename}`;

const SPEAKERS = [
  { name: "Dr Ginu Rajan", designation: "Reader in Sensor Technologies, Cardiff School of Technologies", institution: "Cardiff Metropolitan University, UK", country: "UK", image: delegateImage("Ginu.jpeg") },
  { name: "George A. Tsihrintzis", designation: "University of Piraeus", institution: "Greece", country: "Greece", image: delegateImage("GeorgeSir.jpeg") },
  { name: "Bhuvan Unhelkar", designation: "College of Business, University of South Florida", institution: "USA", country: "USA", image: delegateImage("bhuvan_unhelkar.jpeg") },
  { name: "Dr. Utku Kose", designation: "Suleyman Demirel University", institution: "Turkey", country: "Turkey", image: delegateImage("Utku_Kose.jpeg") },
  { name: "Zahid Akhtar, PhD", designation: "Department of Electrical and Computer Engineering, State University of New York Polytechnic Institute", institution: "USA", country: "USA", image: delegateImage("Zahid-Akhtar.webp") },
  { name: "Akshi Kumar", designation: "Goldsmiths, University of London", institution: "UK", country: "UK", image: delegateImage("akshi.jpeg") },
  { name: "Veronica Greis Andia Flores", designation: "Director, INCUNALAB (Business Incubator), Universidad Nacional del Altiplano", institution: "Peru", country: "Peru", image: delegateImage("veronica.jpeg") },
  { name: "Fred Torres Cruz", designation: "Researcher & Innovation/Technology Management Specialist, Parque Científico y Tecnológico, Universidad Nacional del Altiplano", institution: "Peru", country: "Peru", image: delegateImage("fred.jpeg") },
  { name: "Larisa Soldatova", designation: "Goldsmiths, University of London", institution: "UK", country: "UK" },
  { name: "Jennifer George", designation: "Goldsmiths, University of London", institution: "UK", country: "UK", image: delegateImage("Jennifer_George.jpeg") },
  { name: "Marco Gillies", designation: "Goldsmiths, University of London", institution: "UK", country: "UK", image: delegateImage("Marc_Gillies.jpeg") },
  { name: "Dr Rajkumar Rathore", designation: "Senior Lecturer in Computer Science & Programme Director MSc Computing and IT, Cardiff School of Technologies", institution: "Cardiff Metropolitan University, UK", country: "UK", image: delegateImage("Rajkumar.jpeg") },
  { name: "Prof. Ali Kashif Bashir", designation: "Computer Networks and Cybersecurity", institution: "Manchester Metropolitan University, UK", country: "UK", image: delegateImage("Ali_Kashif_Bashir.jpeg") },
  { name: "Yu-Dong Zhang", designation: "University of Leicester", institution: "LE1 7RH, UK", country: "UK", image: delegateImage("Yu-Dong.jpeg") },
  { name: "Md Fashiar Rahman", designation: "THE UNIVERSITY OF TEXAS AT EL PASO", institution: "Texas, USA", country: "USA", image: delegateImage("Fashiar_Rahman.jpeg") },
  { name: "S.M. Atikur Rahman", designation: "THE UNIVERSITY OF TEXAS AT EL PASO", institution: "Texas, USA", country: "USA", image: delegateImage("Atikur_Rahman.jpeg") },
  { name: "Jamie Ward", designation: "Goldsmiths, University of London", institution: "UK", country: "UK", image: delegateImage("Jamie_Ward.jpeg") },
  { name: "Prof. Martin Reed", designation: "University of Essex", institution: "UK", country: "UK", image: delegateImage("Martin_Reed.jpeg") },
  { name: "Dr. Vishal Krishna Singh", designation: "University of Essex", institution: "UK", country: "UK", image: delegateImage("Vishal_Singh.jpg") },
  { name: "Iulian Ciocoiu", designation: "Gheorghe Asachi Technical University of Iasi, Romania", institution: "Romania", country: "Romania", image: delegateImage("Iulian_Ciocoiu.jpeg") },
  { name: "Marius Hăgan", designation: "Gheorghe Asachi Technical University of Iasi, Romania", institution: "Romania", country: "Romania", image: delegateImage("Marius_Hagan.jpeg") },
  { name: "S. Sudhindra, Pro Vice Chancellor", designation: "MAHE Dubai, UAE", institution: "UAE", country: "UAE", image: delegateImage("S_Sudhindra.png") },
  { name: "Balamurugan Balusamy", designation: "Manipal Academy of Higher Education, Dubai Campus", institution: "UAE", country: "UAE", image: delegateImage("Balamurugan_Balusamy.webp") },
];


export const experts = [
  { name: "Amazon", category: "Tech", logo: "/logos/amazon.png" },
  { name: "Amazon Web Services (AWS)", category: "Cloud", logo: "/logos/aws.png" },
  { name: "Microsoft", category: "Tech", logo: "/logos/microsoft.png" },
  { name: "Cisco Systems", category: "Networking", logo: "/logos/cisco.png" },
  { name: "Tata Consultancy Services (TCS)", category: "IT Services", logo: "/logos/tcs.png" },
  { name: "Infosys Limited", category: "IT Services", logo: "/logos/infosys.png" },
  { name: "Cognizant", category: "IT Services", logo: "/logos/cognizant.png" },
  { name: "Capgemini", category: "Consulting", logo: "/logos/capgemini.png" },
  { name: "Accenture PLC", category: "Consulting", logo: "/logos/accenture.png" },
  { name: "ServiceNow", category: "Cloud", logo: "/logos/servicenow.png" },
  { name: "Moody’s Analytics", category: "Finance", logo: "/logos/moodys.png" },
  { name: "Moody’s", category: "Finance", logo: "/logos/moodys.png" },
  { name: "Expedia Group", category: "Travel", logo: "/logos/expedia.png" },
  { name: "General Motors", category: "Automotive", logo: "/logos/gm.png" },
  { name: "Meta", category: "Tech", logo: "/logos/meta.png" },
  { name: "PayPal Inc.", category: "Fintech", logo: "/logos/paypal.png" },
  { name: "Comcast Corporation", category: "Telecom", logo: "/logos/comcast.png" },
  { name: "Capital One", category: "Finance", logo: "/logos/capitalone.png" },
  { name: "Bank of America", category: "Finance", logo: "/logos/bankofamerica.png" },
  { name: "Citi", category: "Finance", logo: "/logos/citi.png" },
  { name: "ADP (Automatic Data Processing, Inc.)", category: "Enterprise", logo: "/logos/adp.png" },
  { name: "Raymond James & Associates", category: "Finance", logo: "/logos/raymondjames.png" },
  { name: "Pearson Education Inc", category: "Education", logo: "/logos/pearson.png" },
  { name: "AMD", category: "Semiconductor", logo: "/logos/amd.png" },
  { name: "Snowflake", category: "Data", logo: "/logos/snowflake.png" },
  { name: "DocuSign", category: "SaaS", logo: "/logos/docusign.png" },
  { name: "Nordstrom", category: "Retail", logo: "/logos/nordstrom.png" },
  { name: "Mastercard International", category: "Fintech", logo: "/logos/mastercard.png" },
  { name: "T-Mobile USA", category: "Telecom", logo: "/logos/tmobile.png" },
  { name: "Dell Technologies", category: "Hardware", logo: "/logos/dell.png" },
  { name: "Intuit", category: "Fintech", logo: "/logos/intuit.png" },
  { name: "Amdocs", category: "Telecom", logo: "/logos/amdocs.png" },
  { name: "CVS Aetna", category: "Healthcare", logo: "/logos/cvs.png" },
  { name: "Cigna Healthcare", category: "Healthcare", logo: "/logos/cigna.png" },
  { name: "Elevance Health", category: "Healthcare", logo: "/logos/elevance.png" },
  { name: "Allymar Health", category: "Healthcare", logo: "/logos/allymar.png" },
  { name: "Optum Service Inc. (UHG)", category: "Healthcare", logo: "/logos/optum.png" },
  { name: "USAA", category: "Finance", logo: "/logos/usaa.png" },
  { name: "Western Alliance Bank", category: "Finance", logo: "/logos/westernalliance.png" },
  { name: "WaFd Bank", category: "Finance", logo: "/logos/wafd.png" },
  { name: "Marriott International", category: "Hospitality", logo: "/logos/marriott.png" },
  { name: "Munich Reinsurance", category: "Insurance", logo: "/logos/munichre.png" },
  { name: "Brightspring Health Services", category: "Healthcare", logo: "/logos/brightspring.png" },
  { name: "Rewards Network", category: "Fintech", logo: "/logos/rewardsnetwork.png" },
  { name: "Climatec", category: "Engineering", logo: "/logos/climatec.png" },
  { name: "Bosch", category: "Engineering", logo: "/logos/bosch.png" },
  { name: "Coforge", category: "IT Services", logo: "/logos/coforge.png" },
  { name: "Synechron Inc.", category: "Consulting", logo: "/logos/synechron.png" },
  { name: "Anaqua Inc", category: "SaaS", logo: "/logos/anaqua.png" },
  { name: "Sparient Inc.", category: "Consulting", logo: "/logos/sparient.png" },
  { name: "YASH Technologies Inc.", category: "IT Services", logo: "/logos/yash.png" },
  { name: "Broadridge Financials", category: "Fintech", logo: "/logos/broadridge.png" },
  { name: "Upshop", category: "Retail Tech", logo: "/logos/upshop.png" },
  { name: "BDO Digital", category: "Consulting", logo: "/logos/bdo.png" },
  { name: "Grey Orange", category: "Robotics", logo: "/logos/greyorange.png" },
  { name: "Box Inc", category: "Cloud", logo: "/logos/box.png" },
  { name: "Artnet Worldwide Corporation", category: "Art Tech", logo: "/logos/artnet.png" },
  { name: "Steven Madden Ltd.", category: "Retail", logo: "/logos/stevemadden.png" },
  { name: "Axalta Coating Systems LLC", category: "Manufacturing", logo: "/logos/axalta.png" },
  { name: "O.C. Tanner", category: "Enterprise", logo: "/logos/octanner.png" },
  { name: "Marelli North America", category: "Automotive", logo: "/logos/marelli.png" }
];

const HACKATHON_COLLABORATORS = [
  { name: "Cardiff Metropolitan University", logo: "/hackathon-collaborators/cardiff.png" },
  { name: "Suleyman Demirel University", logo: "/hackathon-collaborators/demirel.jpeg" },
  { name: "DNTU", logo: "/hackathon-collaborators/DNTU.jpg" },
  { name: "INCUNA", logo: "/hackathon-collaborators/INCUNA.jpeg" },
  { name: "University of Leicester", logo: "/hackathon-collaborators/leicester.png" },
  { name: "MAHE", logo: "/hackathon-collaborators/MAHE.png" },
  { name: "Manchester Metropolitan University", logo: "/hackathon-collaborators/manchester.png" },
  { name: "University of Piraeus", logo: "/hackathon-collaborators/piraeus.jpeg" },
  { name: "UOPI", logo: "/hackathon-collaborators/uopi.jpg" },
  { name: "SUNY Polytechnic Institute", logo: "/hackathon-collaborators/suny.jpg" },
  { name: "Universidad Nacional del Altiplano", logo: "/hackathon-collaborators/UNAP.jpeg" },
  { name: "University of London", logo: "/hackathon-collaborators/UniversityOfLondon.png" },
  { name: "University of South Florida", logo: "/hackathon-collaborators/USouthFlorida-green-logo.png" },
  { name: "University of Texas at El Paso", logo: "/hackathon-collaborators/utep.jpeg" },
  { name: "UT Georgia", logo: "/hackathon-collaborators/UTGA.jpg" },
];

const EVENTS = [
  { title: "Startup & Innovation Showcase", icon: Rocket },
  { title: "AI Literacy Workshops", icon: GraduationCap },
  { title: "AI Literacy Global Awards", icon: Award },
  { title: "Book Launch", icon: BookOpen },
  { title: "Product Launch", icon: Package },
  { title: "Exhibitions", icon: Building2 },
  { title: "New Coverage", icon: Newspaper },
  { title: "Startup Pitch Competition", icon: Trophy },
  { title: "Patent & Innovation Showcase", icon: Lightbulb },
];

const WHY = [
  { icon: Presentation, title: "Engage with Leading AI Experts", desc: "Learn from globally recognized AI researchers, educators, policymakers and technology leaders through keynote sessions, panel discussions and expert talks." },
  { icon: GraduationCap, title: "Exclusive Opportunities for Students", desc: "Students gain exposure to AI careers, emerging technologies, innovation showcases, competitions, mentorship opportunities and interactions with leading experts." },
  { icon: Network, title: "Collaborations Between Industry and Academia", desc: "Build strategic partnerships that accelerate innovation, research, internships, curriculum development, product adoption and talent development." },
  { icon: Users, title: "High-Impact Networking with Industry Leaders", desc: "Connect with decision-makers, founders, investors, educators, researchers and policymakers to explore collaborations, partnerships and new business opportunities." },
  { icon: Lightbulb, title: "Discover Emerging AI Innovations", desc: "Experience cutting-edge AI products, startup solutions, research breakthroughs and next-generation technologies from across the AI ecosystem." },
  { icon: Building2, title: "Showcase Your Organization", desc: "Promote your products, services, research, innovations or institutional initiatives before a highly engaged audience of AI professionals and decision-makers." },
  { icon: Trophy, title: "Recognition and Visibility", desc: "Gain national recognition through prestigious awards, speaking opportunities, exhibitions and strategic partnerships." },
];

const WHO_SHOULD_ATTEND = [
  {
    title: "Academia",
    icon: GraduationCap,
    items: ["School Leaders", "Principals", "Teachers", "Faculty Members", "Researchers", "Universities", "Colleges", "Training Institutions"],
  },
  {
    title: "Students",
    icon: Users,
    items: ["School Students", "Undergraduate Students", "Postgraduate Students", "Doctoral Scholars", "AI Enthusiasts"],
  },
  {
    title: "Industry",
    icon: Building2,
    items: ["Technology Companies", "AI Solution Providers", "Product Companies", "IT Organizations", "Corporate Innovation Teams", "HR and Learning Leaders"],
  },
  {
    title: "Startup Ecosystem",
    icon: Rocket,
    items: ["AI Startups", "Entrepreneurs", "Incubators", "Accelerators", "Investors", "Venture Capital Firms"],
  },
  {
    title: "Government & Public Sector",
    icon: Landmark,
    items: ["Policymakers", "Government Departments", "Skill Development Agencies", "Innovation Missions"],
  },
  {
    title: "Others",
    icon: Network,
    items: ["NGOs", "Publishers", "EdTech Companies", "AI Communities", "Consultants", "International Delegates"],
  },
];

const GALLERY = [g1, g2, g3, g4, g5, g6];

const SPEAKER_COUNTRIES = [
  { name: "United Kingdom", flag: flagUK },
  { name: "United States", flag: flagUSA },
  { name: "Greece", flag: flagGreece },
  { name: "Turkey", flag: flagTurkey },
  { name: "Peru", flag: flagPeru },
  { name: "Romania", flag: flagRomania },
  { name: "UAE", flag: flagUAE },
];

const VERTICALS = [
  {
    title: "International AI Literacy Conference (AILC 2027)",
    icon: Presentation,
    description: "A national conference dedicated to advancing AI literacy, AI education, responsible AI and future-ready learning.",
    itemsLabel: "Featuring",
    items: [
      "Global Thought Leadership",
      "Research & Academic Excellence",
      "AI Literacy & Education",
      "Innovation & Industry",
      "Competitions & Challenges",
      "Training & Professional Development",
      "Networking & Community",
      "Exhibition & Experience Zone",
      "Distinguished Keynote Speakers",
      "Research Presentations",
    ],
  },
  {
    title: "AI Product Launch Arena",
    icon: Package,
    description: "An exclusive platform for organizations to unveil:",
    items: [
      "AI-powered products",
      "Educational AI platforms",
      "AI software and applications",
      "AI hardware innovations",
      "AI learning solutions",
      "AI research tools",
      "AI-enabled educational technologies",
    ],
    closing: "Launch your innovation before educators, enterprises, investors, researchers and technology leaders.",
  },
  {
    title: "AI Startup & Innovation Showcase",
    icon: Rocket,
    description: "An exhibition dedicated to emerging AI startups and innovators.",
    itemsLabel: "Highlights include",
    items: [
      "AI Startup Showcase",
      "Innovation Demonstrations",
      "Prototype Presentations",
      "Student Innovation Pavilion",
      "Incubated Startup Showcase",
      "University Innovation Projects",
      "AI Entrepreneurship Zone",
      "Investor Connect Opportunities",
    ],
  },
  {
    title: "AI Book Launch & Author Forum",
    icon: BookOpen,
    description: "Celebrate knowledge creation through AI. Authors, researchers, educators and publishers can launch:",
    items: [
      "AI Books",
      "Research Publications",
      "Educational Resources",
      "AI Curriculum",
      "White Papers",
      "AI Frameworks",
      "Industry Reports",
    ],
    closing: "Meet readers, researchers, educators and industry experts while discussing the future of AI education and innovation.",
  },
  {
    title: "AI Expo & Technology Exhibition",
    icon: Building2,
    description: "A dedicated exhibition space for:",
    items: [
      "AI Companies",
      "EdTech Organizations",
      "Technology Providers",
      "Universities",
      "Research Labs",
      "Startups",
      "Government Agencies",
      "Innovation Centers",
      "AI Tool Developers",
      "AI Hardware Providers",
    ],
    closing: "Exhibitors can showcase their latest innovations, products, services and research to a highly targeted audience.",
  },
  {
    title: "Invited Talks & Open Knowledge Platform",
    icon: Network,
    description: "An open platform designed for sharing transformative ideas and experiences. Invited speakers may include:",
    items: [
      "AI Researchers",
      "Industry Leaders",
      "Entrepreneurs",
      "Policymakers",
      "Education Leaders",
      "Startup Founders",
      "Investors",
      "AI Practitioners",
      "International Experts",
    ],
    closing: "Topics may range from breakthrough technologies and responsible AI to education reform, entrepreneurship and the future of work.",
  },
];

const AWARD_CATEGORIES = [
  "AI Education Excellence Award",
  "AI Innovation Award",
  "AI Startup Excellence Award",
  "AI Research Excellence Award",
  "Women in AI Leadership Award",
  "AI Educator of the Year",
  "AI Industry Leadership Award",
];

/* ---------------- Page ---------------- */
function Home() {
  useReveal();
  return (
    <div id="home" className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navbar />
      <Hero />
      <About />
      <Speakers />
      <Collaborations />
      <SignatureVerticals />
      <AwardsShowcase />
      <WhoShouldAttend />
      <WhyAttend />
      {/* <Partners /> */}
      <Nailo />
      <Events />
      {/* <Gallery /> */}
      <CTA />
      {/* <Contact /> */}
      <Footer />
    </div>
  );
}

/* ---------------- Hero ---------------- */
function Hero() {
  return (
    <section className="relative min-h-[100svh] flex items-center overflow-hidden pt-28 pb-20">
      <img
        src={heroBg}
        alt="A teacher and students exploring AI literacy in the classroom"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-white via-white/90 to-white/50" />
      <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-3xl animate-reveal">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-4 py-1.5 text-xs sm:text-sm font-medium text-ink/80 shadow-card">
            International AI Literacy Summit
          </span>
          <h1 className="mt-6 font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.05] tracking-tight text-ink">
            <span className="text-gradient">AI Literacy Conclave 2027</span>
          </h1>
          <p className="mt-5 text-lg sm:text-xl font-medium text-ink/70">
            AI Literacy for All: Empowering Minds, Enabling Futures
          </p>
          <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-border bg-white px-5 py-2.5 text-ink shadow-card">
            <Calendar className="h-4 w-4 text-violet" />
            <span className="text-sm sm:text-base font-medium">28th March 2027</span>
          </div>
          <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-border bg-white px-5 py-2.5 text-ink shadow-card">
            <MapPin className="h-4 w-4 text-violet" />
            <span className="text-sm sm:text-base font-medium">Radisson Blu, Dwarka, New Delhi (Tentative Venue)</span>
          </div>
          <p className="mt-8 max-w-xl text-base sm:text-lg text-muted-foreground leading-relaxed">
            Artificial Intelligence is reshaping every aspect of modern life — from
            education, healthcare, finance and governance to manufacturing, agriculture,
            creativity and scientific research. As AI becomes a foundational technology
            of the future, AI literacy is no longer optional — it is an essential life skill.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a href="#contact" className="btn-hero btn-hero-hover">
              Register Now <ArrowRight className="h-4 w-4" />
            </a>
            <a href="#about" className="btn-ghost-navy">
              Explore More <ChevronRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- About ---------------- */
function About() {
  return (
    <Section id="about" className="relative">
      <div className="grid lg:grid-cols-2 gap-14 items-center">
        <div className="reveal-left">
          <Eyebrow>About</Eyebrow>
          <Heading>The World's Premier <span className="text-gradient">AI Literacy</span> Conclave</Heading>
          <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
            The AI Literacy Conclave 2027 is a premier national platform dedicated to
            advancing AI awareness, AI literacy, responsible AI adoption, innovation,
            entrepreneurship and collaboration among academia, industry, government,
            startups and the education ecosystem.
          </p>
          <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
            Bringing together educators, researchers, policymakers, AI professionals,
            students, startups, technology companies and innovators, the conclave serves
            as a dynamic ecosystem where ideas transform into collaborations and
            innovations create meaningful societal impact.
          </p>
          <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
            The conclave also hosts the prestigious National AI Literacy Olympiad
            (NAILO) Awards & Recognition Ceremony, celebrating excellence in AI
            literacy, education, innovation and institutional leadership.
          </p>
          <div className="mt-8 grid grid-cols-3 gap-4">
            {[
              { k: "20+", v: "Countries" },
              { k: "50+", v: "Speakers" },
              { k: "9", v: "Signature Events" },
            ].map((s) => (
              <div key={s.k} className="rounded-2xl border border-primary/10 bg-white p-4 text-center shadow-card hover-lift">
                <div className="font-display text-3xl font-bold text-gradient">{s.k}</div>
                <div className="text-xs text-muted-foreground mt-1">{s.v}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="reveal-right relative">
          <div className="absolute -inset-10 bg-brand-gradient blur-3xl opacity-20 rounded-full" />
          <div className="relative rounded-[2rem] overflow-hidden shadow-card border border-primary/10">
            <img src={aboutImg} alt="AI neural network brain" loading="lazy" width={1200} height={1200} className="w-full h-auto hover:scale-105 transition-transform duration-700" />
          </div>
        </div>
      </div>
    </Section>
  );
}

/* ---------------- Speakers ---------------- */
function Speakers() {
  return (
    <Section id="speakers" className="bg-gradient-to-b from-white to-primary/5">
      <div className="text-center max-w-3xl mx-auto reveal">
        <Eyebrow>Previous Delegates & Speakers</Eyebrow>
        <Heading>Global <span className="text-gradient"> Leading Experts</span> from Our Past Events</Heading>
      </div>

      <div className="mt-14 grid lg:grid-cols-[0.9fr_1.1fr] gap-10 items-center">
        <div className="reveal-left">
          <div className="rounded-2xl overflow-hidden border border-border shadow-card">
            <img
              src="/AI_Conclave_Collage.png"
              alt="Highlights and moments from past AI Conclave events"
              loading="lazy"
              className="w-full h-auto object-cover"
            />
          </div>
        </div>

        <div className="reveal-right">
          
          <div className="text-xs font-semibold uppercase tracking-wider text-ink/50">
            Speakers &amp; delegates joined us from
          </div>
          <div className="mt-5 grid grid-cols-3 sm:grid-cols-4 gap-4">
            {SPEAKER_COUNTRIES.map((c) => (
              <div key={c.name} className="card-premium flex flex-col items-center gap-2 p-3">
                <img
                  src={c.flag}
                  alt={`${c.name} flag`}
                  loading="lazy"
                  className="h-9 w-14 rounded object-cover border border-border shadow-card"
                />
                <span className="text-xs font-medium text-ink/70 text-center leading-tight">{c.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* <div className="mt-20 grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {SPEAKERS.map((s, i) => (
          <div key={i} className="reveal card-premium p-6 flex flex-col items-center text-center" data-delay={i * 40}>
            <div className="relative">
              <div className="absolute inset-0 rounded-full bg-brand-gradient blur-md opacity-40" />
              <img
                src={s.image ?? speakerPh}
                alt={s.name}
                loading="lazy"
                width={600}
                height={600}
                className="relative h-28 w-28 sm:h-32 sm:w-32 rounded-full object-cover ring-4 ring-white shadow-glow"
              />
            </div>
            <h3 className="mt-5 font-display text-lg font-bold text-ink leading-tight">{s.name}</h3>
            <p className="mt-2 text-xs text-muted-foreground leading-relaxed">{s.designation}</p>
            <p className="mt-2 text-sm font-semibold text-violet">{s.institution}</p>
            <span className="mt-3 inline-flex items-center gap-1 rounded-full bg-primary/10 text-primary text-xs font-medium px-3 py-1">
              <Globe2 className="h-3 w-3" /> {s.country}
            </span>
          </div>
        ))}
      </div> */}
    </Section>
  );
}

/* ---------------- Collaborations ---------------- */
function Collaborations() {
  return (
    <Section id="collaborations">
      <div className="max-w-3xl mx-auto text-center reveal">
        <Eyebrow>Previous Collaborations</Eyebrow>

        <Heading>
          Trusted by{" "}
          <span className="text-gradient">World-Class</span> Institutions
        </Heading>

        <p className="mt-4 text-muted-foreground">
          Proud to have collaborated with leading organizations, universities,
          and technology partners across hackathons, conferences, and research
          initiatives.
        </p>
      </div>

      <div className="mt-14 reveal">
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {HACKATHON_COLLABORATORS.map((c, index) => (
            <div
              key={index}
              className="card-premium group flex h-36 flex-col items-center justify-center rounded-2xl p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              <img
                src={c.logo}
                alt={c.name}
                className="mb-4 h-12 w-auto object-contain transition-transform duration-300 group-hover:scale-110"
              />

              <span className="text-center font-display font-semibold text-ink">
                {c.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

/* ---------------- Signature Verticals ---------------- */
function SignatureVerticals() {
  return (
    <Section id="verticals" className="bg-muted/40">
      <div className="max-w-3xl mx-auto text-center reveal">
        <Eyebrow>Signature Verticals</Eyebrow>
        <Heading>
          Six Tracks. <span className="text-gradient">One Conclave.</span>
        </Heading>
        <p className="mt-4 text-lg text-muted-foreground">
          A multi-track programme spanning conference sessions, product launches,
          startup showcases, publishing, exhibitions and open knowledge sharing.
        </p>
      </div>

      <div className="mt-14 grid gap-6 lg:grid-cols-2">
        {VERTICALS.map((v, i) => (
          <div key={v.title} className="reveal card-premium p-7 sm:p-8" data-delay={i * 60}>
            <div className={`grid h-12 w-12 place-items-center rounded-xl ${ICON_TINTS[i % ICON_TINTS.length]}`}>
              <v.icon className="h-6 w-6" />
            </div>
            <h3 className="mt-5 font-display text-xl font-bold text-ink leading-snug">{v.title}</h3>
            <p className="mt-3 text-muted-foreground leading-relaxed">{v.description}</p>

            {v.itemsLabel && (
              <div className="mt-4 text-xs font-semibold uppercase tracking-wider text-ink/50">{v.itemsLabel}</div>
            )}
            <ul className="mt-3 grid sm:grid-cols-2 gap-x-4 gap-y-2">
              {v.items.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-ink/80">
                  <Check className="mt-0.5 h-4 w-4 text-violet shrink-0" />
                  {item}
                </li>
              ))}
            </ul>

            {v.closing && (
              <p className="mt-5 text-sm text-muted-foreground italic leading-relaxed border-t border-border pt-4">
                {v.closing}
              </p>
            )}
          </div>
        ))}
      </div>
    </Section>
  );
}

/* ---------------- Awards Showcase ---------------- */
function AwardsShowcase() {
  return (
    <Section id="awards" className="bg-amber-50/40">
      <div className="mx-auto max-w-3xl text-center reveal">
        <Eyebrow>Awards &amp; Recognition</Eyebrow>
        <Heading>
          AI Literacy <span className="text-gradient">Global Awards</span>
        </Heading>
        <p className="mt-5 text-lg text-muted-foreground">
          Recognizing outstanding contributions to AI education, innovation, research and societal impact.
        </p>
      </div>

      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {AWARD_CATEGORIES.map((award, i) => (
          <div
            key={award}
            className="reveal card-premium relative overflow-hidden border-t-4 border-t-amber-400 p-6"
            data-delay={i * 60}
          >
            <div className="grid h-12 w-12 place-items-center rounded-xl bg-amber-100 text-amber-600">
              <Award className="h-6 w-6" />
            </div>
            <div className="mt-4 text-xs font-semibold uppercase tracking-wider text-ink/40">Award Category</div>
            <h3 className="mt-1 text-lg font-semibold text-ink leading-snug">{award}</h3>
          </div>
        ))}
      </div>
    </Section>
  );
}

/* ---------------- Who Should Attend ---------------- */
function WhoShouldAttend() {
  return (
    <Section id="who-should-attend">
      <div className="max-w-3xl mx-auto text-center reveal">
        <Eyebrow>Who Should Attend?</Eyebrow>
        <Heading>
          Built for the <span className="text-gradient">Entire AI Ecosystem</span>
        </Heading>
        <p className="mt-4 text-lg text-muted-foreground">
          The conclave welcomes participants from across the AI ecosystem.
        </p>
      </div>

      <div className="mt-14 grid lg:grid-cols-[0.9fr_1.1fr] gap-12 items-center">
        <div className="reveal-left relative lg:sticky lg:top-28">
          <div className="relative rounded-2xl overflow-hidden shadow-card border border-border">
            <img src={g1} alt="Delegates at AI Conclave" loading="lazy" width={1200} height={900} className="w-full h-auto object-cover" />
          </div>
        </div>

        <div className="reveal-right grid sm:grid-cols-2 gap-5">
          {WHO_SHOULD_ATTEND.map((group, i) => (
            <div key={group.title} className="card-premium p-6">
              <div className="flex items-center gap-3">
                <div className={`grid h-10 w-10 shrink-0 place-items-center rounded-lg ${ICON_TINTS[i % ICON_TINTS.length]}`}>
                  <group.icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-base font-bold text-ink">{group.title}</h3>
              </div>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <span key={item} className="rounded-full bg-secondary px-2.5 py-1 text-xs text-ink/70">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

/* ---------------- Partners ---------------- */
function Partners() {
  return (
    <Section id="partners" className="bg-gradient-to-b from-primary/5 to-white">
      <div className="text-center max-w-3xl mx-auto reveal">
        <Eyebrow>Previous Industry Partners</Eyebrow>
        <Heading>Backed by <span className="text-gradient">Industry Leaders</span></Heading>
        <p className="mt-5 text-lg text-muted-foreground">
          Enterprises and innovators partnering to advance global AI literacy.
        </p>
      </div>
      <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {experts.map((collab, i) => (
          <div key={i} className="reveal flex-col card-premium min-h-[120px] flex items-center justify-center p-4 text-center" data-delay={i * 30}>
            <img
              src={collab.logo}
              alt={collab.name}
              loading="lazy"
              onError={(e) => {
                // fallback to a collaborator logo if the intended logo is missing
                try {
                  const el = e.currentTarget as HTMLImageElement;
                  el.onerror = null;
                  el.src = HACKATHON_COLLABORATORS[i % HACKATHON_COLLABORATORS.length].logo;
                } catch (err) {
                  /* ignore */
                }
              }}
              className="max-h-16 object-contain"
            />
            <div className="mt-2 text-sm font-medium text-ink">{collab.name}</div>
          </div>
        ))}
      </div>
    </Section>
  );
}

/* ---------------- Nailo ---------------- */
// function Nailo() {
//   const cards = [
//     { title: "Collaboration with Goldsmith's University of London", icon: GraduationCap },
//     { title: "Exam in December", icon: Calendar },
//     { title: "Syllabus", icon: BookOpen },
//     { title: "Alignment with NEP 2020", icon: Award },
//   ];
//   return (
//     <Section id="nailo" className="relative overflow-hidden">
//       <div className="absolute inset-0 bg-hero-gradient" />
//       <Particles />
//       <div className="relative">
//         <div className="text-center max-w-3xl mx-auto reveal">
//           <span className="inline-flex items-center gap-2 rounded-full glass-dark px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-white/90">
//             <Sparkles className="h-3.5 w-3.5 text-violet" /> Nailo
//           </span>
//           <h2 className="mt-4 font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white">
//             The <span className="text-gradient">Nailo</span> Initiative
//           </h2>
//           <p className="mt-5 text-lg text-white/75">
//             A globally aligned AI literacy programme designed to prepare learners for the intelligent economy.
//           </p>
//         </div>

//         <div className="mt-14 grid lg:grid-cols-[1.1fr_1fr] gap-10 items-center">
//           <div className="reveal-left">
//             <div className="rounded-[2rem] overflow-hidden shadow-glow border border-white/10">
//               <img src={nailoImg} alt="Nailo AI literacy" loading="lazy" width={1400} height={1000} className="w-full h-auto" />
//             </div>
//           </div>
//           <div className="reveal-right grid sm:grid-cols-2 gap-5">
//             {cards.map((c, i) => (
//               <div key={i} className="glass-dark rounded-2xl p-6 hover-lift group" data-delay={i * 80}>
//                 <div className="grid h-12 w-12 place-items-center rounded-xl bg-brand-gradient shadow-glow">
//                   <c.icon className="h-6 w-6 text-white" />
//                 </div>
//                 <h3 className="mt-5 font-display text-lg font-semibold text-white leading-snug">{c.title}</h3>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Announcement */}
//         <div className="mt-14 reveal">
//           <div className="relative rounded-3xl overflow-hidden p-8 sm:p-10 bg-brand-gradient shadow-glow">
//             <div className="absolute -top-16 -right-16 h-64 w-64 rounded-full bg-white/20 blur-3xl" />
//             <div className="relative flex flex-col md:flex-row items-start md:items-center gap-6 justify-between">
//               <div className="flex items-start gap-4">
//                 <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-white/20 backdrop-blur">
//                   <Trophy className="h-7 w-7 text-white" />
//                 </div>
//                 <div className="min-w-0">
//                   <div className="text-xs uppercase tracking-widest text-white/80 font-semibold">Special Announcement</div>
//                   <h3 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-white leading-tight">
//                     Nailo Award Ceremony will be held during AI Conclave 2027
//                   </h3>
//                 </div>
//               </div>
//               <a href="https://nailo.in" target="_blank" rel="noreferrer" className="shrink-0 btn-ghost-light btn-ghost-light-hover !bg-white/90 !text-primary !border-white">
//                 Explore More <ArrowUpRight className="h-4 w-4" />
//               </a>
//             </div>
//           </div>
//         </div>
//       </div>
//     </Section>
//   );
// }

const NAILO_RECOGNITION = [
  {
    title: "Meritorious Student Awards",
    icon: GraduationCap,
    items: ["National Toppers", "Rank Holders", "Top 10% Achievers"],
  },
  {
    title: "NAILO Partner School Awards",
    icon: Building2,
    items: ["Best Participation Award", "National Excellence Award", "Academic Excellence Award"],
  },
  {
    title: "School Leaders & Educators",
    icon: Presentation,
    items: ["Visionary Principal Award", "Outstanding Coordinator Award"],
  },
];

function Nailo() {
  return (
    <section id="nailo" className="py-20 sm:py-28 relative bg-muted/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center reveal">
          <Eyebrow>National AI Literacy Olympiad</Eyebrow>

          <h2 className="mt-4 font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-ink">
            NAILO <span className="text-gradient">Awards & Recognition Ceremony</span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            The AI Literacy Conclave 2027 proudly hosts the prestigious National AI
            Literacy Olympiad (NAILO) Awards Ceremony, honouring exceptional
            achievements in AI literacy across schools nationwide.
          </p>
        </div>

        <div className="mt-16 grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="reveal-left">
            <div className="overflow-hidden rounded-2xl border border-border bg-white shadow-card p-10">
              <img src={nailoImg} alt="NAILO" className="w-full object-contain" />
            </div>
          </div>

          <div className="reveal-right">
            <div className="text-xs font-semibold uppercase tracking-wider text-ink/50">
              Recognition will be presented to
            </div>

            <div className="mt-4 space-y-5">
              {NAILO_RECOGNITION.map((group, index) => (
                <div key={group.title} className="card-premium p-6">
                  <div className="flex items-center gap-3">
                    <div className={`grid h-11 w-11 shrink-0 place-items-center rounded-lg ${ICON_TINTS[index % ICON_TINTS.length]}`}>
                      <group.icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-lg font-semibold text-ink">{group.title}</h3>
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
          </div>
        </div>

        <p className="mt-14 max-w-3xl mx-auto text-center text-muted-foreground reveal">
          The ceremony celebrates schools, educators and students driving AI
          literacy and future-ready education across the country.
        </p>
      </div>
    </section>
  );
}

/* ---------------- Events ---------------- */
function Events() {
  return (
    <Section id="events">
      <div className="text-center max-w-3xl mx-auto reveal">
        <Eyebrow>Events at AI Conclave</Eyebrow>
        <Heading>Nine Signature <span className="text-gradient">Experiences</span></Heading>
        <p className="mt-5 text-lg text-muted-foreground">
          From launches and showcases to global awards — a day designed for maximum impact.
        </p>
      </div>
      <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {EVENTS.map((e, i) => (
          <div key={i} className="reveal card-premium p-7" data-delay={i * 60}>
            <div className={`grid h-14 w-14 place-items-center rounded-xl ${ICON_TINTS[i % ICON_TINTS.length]}`}>
              <e.icon className="h-7 w-7" />
            </div>
            <h3 className="mt-6 font-display text-xl font-bold text-ink">{e.title}</h3>
            <div className="mt-4 flex items-center gap-2 text-sm text-violet font-medium">
              Learn more <ArrowRight className="h-4 w-4" />
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

/* ---------------- Why Attend ---------------- */
function WhyAttend() {
  return (
    <Section className="bg-muted/40">
      <div className="text-center max-w-3xl mx-auto reveal">
        <Eyebrow>Why Attend</Eyebrow>
        <Heading>An Investment in <span className="text-gradient">Your Future</span></Heading>
        <p className="mt-5 text-lg text-muted-foreground">
          Seven compelling reasons to be part of AI Conclave 2027.
        </p>
      </div>
      <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {WHY.map((w, i) => (
          <div key={i} className="reveal card-premium p-7" data-delay={i * 70}>
            <div className={`grid h-12 w-12 place-items-center rounded-xl ${ICON_TINTS[i % ICON_TINTS.length]}`}>
              <w.icon className="h-6 w-6" />
            </div>
            <h3 className="mt-5 font-display text-xl font-bold text-ink">{w.title}</h3>
            <p className="mt-3 text-muted-foreground leading-relaxed">{w.desc}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

/* ---------------- Gallery ---------------- */
// function Gallery() {
//   return (
//     <Section>
//       <div className="text-center max-w-3xl mx-auto reveal">
//         <Eyebrow>Gallery</Eyebrow>
//         <Heading>Moments from <span className="text-gradient">the Stage</span></Heading>
//       </div>
//       <div className="mt-14 grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
//         {GALLERY.map((img, i) => (
//           <div
//             key={i}
//             className={`reveal relative overflow-hidden rounded-2xl shadow-card group ${
//               i === 0 ? "md:col-span-2 md:row-span-2" : ""
//             }`}
//             data-delay={i * 60}
//           >
//             <img
//               src={img}
//               alt="Conference gallery"
//               loading="lazy"
//               width={1200}
//               height={900}
//               className="h-full w-full object-cover aspect-[4/3] transition-transform duration-700 group-hover:scale-110"
//             />
//             <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
//           </div>
//         ))}
//       </div>
//     </Section>
//   );
// }

/* ---------------- CTA ---------------- */
function CTA() {
  return (
    <Section>
      <div className="relative rounded-2xl overflow-hidden reveal bg-brand-gradient shadow-card">
        <div className="relative px-6 sm:px-12 py-16 sm:py-20 text-center text-white">
          <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight">
            Join AI Conclave 2027
          </h2>
          <p className="mt-5 text-lg sm:text-xl text-white/80 max-w-2xl mx-auto">
            Be a part of the future of AI Literacy
          </p>
          <a href="#contact" className="mt-10 inline-flex items-center gap-2 rounded-full bg-white text-primary font-semibold px-8 py-4 hover:-translate-y-1 transition-transform">
            Register Now <ArrowRight className="h-5 w-5" />
          </a>
        </div>
      </div>
    </Section>
  );
}

/* ---------------- Contact ---------------- */
// function Contact() {
//   return (
//     <Section id="contact" className="bg-gradient-to-b from-primary/5 to-white">
//       <div className="text-center max-w-3xl mx-auto reveal">
//         <Eyebrow>Contact</Eyebrow>
//         <Heading>Let's <span className="text-gradient">Connect</span></Heading>
//       </div>
//       <div className="mt-14 grid lg:grid-cols-[1fr_1.2fr] gap-10">
//         <div className="reveal-left space-y-5">
//           {[
//             { icon: MapPin, label: "Location", value: "AI Conclave 2027 Venue, India" },
//             { icon: Calendar, label: "Event Date", value: "28th March 2027" },
//             { icon: Mail, label: "Email", value: "info@aiconclave2027.com" },
//             { icon: Phone, label: "Phone", value: "+91 00000 00000" },
//           ].map((c) => (
//             <div key={c.label} className="card-premium p-5 flex items-start gap-4">
//               <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-gradient shadow-glow">
//                 <c.icon className="h-5 w-5 text-white" />
//               </div>
//               <div className="min-w-0">
//                 <div className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">{c.label}</div>
//                 <div className="mt-1 font-medium text-ink">{c.value}</div>
//               </div>
//             </div>
//           ))}
//           <div className="rounded-2xl overflow-hidden border border-primary/10 shadow-card">
//             <iframe
//               title="Map"
//               src="https://www.openstreetmap.org/export/embed.html?bbox=77.5%2C12.9%2C77.6%2C13.0&layer=mapnik"
//               className="w-full h-64 border-0"
//               loading="lazy"
//             />
//           </div>
//         </div>

//         <form
//           className="reveal-right card-premium p-8 space-y-5"
//           onSubmit={(e) => { e.preventDefault(); alert("Thanks — we'll be in touch shortly."); }}
//         >
//           <div className="grid sm:grid-cols-2 gap-5">
//             <Field label="Full Name" placeholder="Jane Doe" />
//             <Field label="Email" placeholder="you@company.com" type="email" />
//           </div>
//           <div className="grid sm:grid-cols-2 gap-5">
//             <Field label="Phone" placeholder="+91 00000 00000" />
//             <Field label="Organization" placeholder="Your institution" />
//           </div>
//           <div>
//             <label className="text-sm font-semibold text-ink">Message</label>
//             <textarea
//               rows={5}
//               placeholder="Tell us how you'd like to participate…"
//               className="mt-2 w-full rounded-xl border border-primary/15 bg-white px-4 py-3 text-ink placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-violet transition"
//             />
//           </div>
//           <button type="submit" className="btn-hero btn-hero-hover w-full">
//             Send Message <ArrowRight className="h-4 w-4" />
//           </button>
//         </form>
//       </div>
//     </Section>
//   );
// }

const Field: FC<{ label: string; placeholder: string; type?: string }> = ({ label, placeholder, type = "text" }) => (
  <div>
    <label className="text-sm font-semibold text-ink">{label}</label>
    <input
      type={type}
      placeholder={placeholder}
      className="mt-2 w-full rounded-xl border border-primary/15 bg-white px-4 py-3 text-ink placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-violet transition"
    />
  </div>
);

