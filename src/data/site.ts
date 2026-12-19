export const profile = {
  name: "Akshob Dhira",
  wordmark: "akshob dhira",
  role: "AI Product Builder & Automation | GTM Associate",
  email: "akshobdhiraofficial@gmail.com",
  startup: "https://cyraksh.vercel.app/",
  resume: "/Akshob_Dhira_Resume.pdf", // drop the PDF into public/ with this name
  linkedin: "https://www.linkedin.com/in/akshobdhira/",
  socials: [
    { name: "GitHub", url: "https://github.com/akshobdhira" },
    { name: "LinkedIn", url: "https://www.linkedin.com/in/akshobdhira/" },
    { name: "Medium", url: "https://medium.com/@akshobdhira" },
    { name: "YouTube", url: "https://www.youtube.com/channel/UCtU-BJsYxAkhPmeWtb4ZELQ" },
  ],
};

export const menu = [
  { href: "#top", label: "Home" },
  { href: "#skills", label: "Skills" },
  { href: "#work", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#youtube", label: "Videos" },
  { href: "#articles", label: "Articles" },
  { href: "#contact", label: "Contact" },
];

export const skills = [
  { title: "Growth", icon: "growth", blurb: "Running marketing that reaches the right people and proves what it brings back." },
  { title: "Systems", icon: "systems", blurb: "Building tools and automation that take repeat work off your team's plate." },
  { title: "Product", icon: "product", blurb: "Developing software and AI shaped around how your business actually runs." },
  { title: "Insight", icon: "insight", blurb: "Turning data into clear answers on what's working, what isn't, and what to do next." },
  { title: "Security", icon: "security", blurb: "Finding the holes before someone else does, then helping close them." },
];

// Ticker rows. Edit the names here.
export const buildTools = ["Python", "TypeScript", "Next.js", "React", "Vite", "Tailwind CSS", "Supabase", "PostgreSQL", "FastAPI", "Gemini API", "Google ADK", "LangChain", "OpenAI Agents SDK", "n8n", "Firebase", "Streamlit", "Git & GitHub"];
export const growTools = ["Performance Marketing", "Meta Ads", "Google Ads", "Google Analytics", "Lead Qualification", "Prospect Segmentation", "Sales Funnel Design", "Lead Management", "Needs Analysis", "Buyer Objection Mapping", "Competitive Analysis", "Customer Feedback Analysis", "Email Nurture Sequences", "Power BI", "Tableau"];

export type Project = {
  title: string;
  description: string;
  image: string; // 4:3 artwork, shown uncropped in the card
  href?: string;
};

export const projects: Project[] = [
  { title: "Cclarity", description: "AI career and academic companion that turns parents' concerns into a clear 12-week action plan.", image: "/projects-clarity.webp", href: "https://cclarity.in" },
  { title: "Academic ERP", description: "A role-based academic platform to manage tasks, delegations and placement training, with explainable risk assessment.", image: "/projects-academic-erp.webp" },
  { title: "Academic Diagnostic Matrix", description: "A structured diagnostic platform to evaluate student readiness, find learning gaps and drive targeted interventions.", image: "/projects-diagnostic-matrix.webp", href: "https://marko-delta.vercel.app/" },
  { title: "Immpact", description: "A parenting influence assessment platform to help parents shape their child's education and career.", image: "/projects-immpact.webp", href: "https://immpact.in" },
];

export const experience: { role: string; org: string; when: string; body?: string }[] = [
  { role: "AI Product Builder & GTM Associate", org: "Client work", when: "Current", body: "Helping businesses grow, from the marketing that finds customers to the software behind it. Products shipped live for paying clients." },
  { role: "Software Research Intern", org: "IIT Madras Research Park (AMTDC)", when: "Jun – Jul 2024", body: "Built a modular 3D visualization system in Python that turned complex engineering models into interactive views. Handed over independently within two months." },
  { role: "Web Pentester & Bug Bounty Hunter", org: "Cyraksh · Freelance", when: "Earlier", body: "Found vulnerabilities in web applications before attackers did." },
  { role: "Recruiter", org: "VENPA Global Technologies", when: "Earlier", body: "Learned the tech market and customer conversations first-hand." },
  { role: "B.Tech, Computer Science (AI/ML)", org: "Alliance University", when: "Final year" },
];
