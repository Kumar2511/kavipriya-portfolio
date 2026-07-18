// ============================================================
// portfolioData.js — Centralized configuration for Md Yusuf's Portfolio
// All external links, personal info, and content in one place.
// Update this file to change any content across the entire site.
// ============================================================

export const personalInfo = {
  name: "Kavipriya",
  firstName: "Kavi",
  brandName: "Kavi priya",
  title: "Digital Marketing, Executive",
  location: "Tambaram, India",
  phone: "+91 90425-51631",
  emails: {
    secondary: "kavi.official.49@gmail.com",
  },
  summary:
    "Digital Marketing Executive with hands-on experience in SEO, Meta Ads, Google Ads,and WordPress website development.",
  resumeUrl: "/kavipriya_Resume_2026.pdf",
};

export const socialLinks = {
  linkedin: "https://www.linkedin.com/in/kavi-priya-r-746a68286/",
  instagram: "https://www.instagram.com/_photato.kavi/",
};

export const heroContent = {
  greeting: "Hi, I'm Kavipriya",
  titleHighlight: "Digital Marketing Executive",
  subtitle:
    "Digital Marketing Executive with hands-on experience in SEO, Meta Ads, Google Ads, Social Media Marketing and  WordPress  website  development.",
  ctaPrimary: { text: "View My Work", href: "#projects" },
  ctaSecondary: {
    text: "Contact Me",
href: "mailto:kavi.official.49@gmail.com?subject=Hiring Inquiry – Portfolio&body=Hello Kavipriya,%0D%0A%0D%0AI came across your portfolio and would like to discuss an opportunity with you.%0D%0A%0D%0ALooking forward to hearing from you.%0D%0ABest Regards,",  },
  ctaResume: { text: "Download Resume", href: "/kavipriya_Resume_2026.pdf" },
};

export const aboutContent = {
  heading: "Hello!",
  bio: `Hi, my name is <span class="text-black text-xl font-black mx-1 tracking-wide uppercase">Kavipriya</span>,Digital Marketing Executive with hands-on experience in SEO, Meta Ads, Google Ads, Social Media Marketing
and WordPress website development.`,
};

export const skillsContent = {
  badge: "My Process",
  heading: "Here's how I turn brands into measurable growth",
  description:
    "I follow a structured digital marketing process focused on audience research, strategic planning, campaign execution, and continuous optimization to achieve measurable business results.",
  cards: [
    {
      number: "01",
      title: "Research",
      text: "Audience research, competitor analysis, keyword research, and market insights.",
    },
    {
      number: "02",
      title: "Strategy",
      text: "Campaign planning, content strategy, SEO, and social media planning.",
    },
    {
      number: "03",
      title: "Execute",
      text: "Google Ads, Meta Ads, SEO, email marketing, and social media campaigns.",
    },
    {
      number: "04",
      title: "Optimize",
      text: "Performance tracking, Google Analytics, A/B testing, reporting, and conversion optimization.",
    },
  ],
  endText: "Turning clicks into customers.!",
};

// Brand New Technical Skills Data
export const technicalSkills = {
  categories: [
    {
      title: "Digital Marketing",
      skills: [
        { name: "WordPress Development", level: 90 },
        { name: "SEO (On-Page)", level: 85 },
        { name: "Social Media Marketing", level: 75 },
        {name: "Content Strategy", level: 85}
      ]
    },
    {
      title: "Paid Advertising",
      skills: [
        { name: "Google Ads", level: 90 },
        { name: "Meta Ads (FB & IG)", level: 95 },
        { name: "Lead Generation", level: 90 },
        { name: "Performance Marketing", level: 92 }
      ]
    },
    {
      title: "Tools",
      skills: [
        { name: "Google Ads", level: 88 },
        { name: "Meta Ads Manager", level: 75 },
        { name: "Canva", level: 90 },
        { name: "Google Analytics", level: 70},
        { name: "WordPress Plugins", level: 88},
        { name: "SEOptimer", level: 75}
      ]
    },
    {
      title: "Additional Skills",
      skills: [
        { name: "Email Marketing", level: 88 },
        { name: "Content Creation & Strategy", level: 85 }
      ]
    },
    
    {
      title: "Soft Skills",
      skills: [
        { name: "Creative & Innovative Thinking", level: 88 },
        { name: "Strong Communication", level: 85 },
        { name: "Time Management & Prioritization", level: 86 },
        { name: "Fast Learner & Adaptable", level: 90 },
        { name: "Analytical & Problem-Solving", level: 84 },
        { name: "Detail-Oriented Approach", level: 87},
        { name: "Team Collaboration", level: 86},
        { name: "Ability to Handle Pressure", level: 88}
      ]
    }
  ]
};


// Brand New Leadership Data
export const leadershipList = [
 
  {
    title: "Production Associate",
    description:
      "Worked in manufacturing operations, supporting production processes while maintaining quality standards, efficiency, teamwork, and adherence to safety protocols. (You can replace this with your exact responsibilities later.)",
    role: "Foxconn Hon Hai Technology",
    badge: "June 2023 – Oct 2025"
  },
   {
    title: "Digital Marketing Intern",
    description:
      "Worked on Meta Ads, SEO, WordPress development, social media marketing, and content creation. Managed Meta Ads campaigns generating 90 calls at ₹55.10 cost-per-call with 1,29,364 impressions and 46,877 reach. Improved SEO performance with 690,000 impressions, 2,440 clicks, and a 65.87% engagement rate. Built and deployed WordPress websites (mahadevanlogistics.com & rerolrefinery.com), optimized on-page SEO, managed keyword strategies, created Canva ad creatives, maintained content calendars, and prepared weekly KPI reports covering CTR, CPC, CPL, and conversions.",
    role: "Why Global Services",
    badge: "Nov 2025 – May 2026"
  },

 
];

// Brand New Internships Data
export const internshipsList = [
  {
    organization: "Why Global Services",
    role: "Digital Marketing Intern",
    duration: "November 2025 - May 2026",
    tools: ["Google Ads", "Meta Ads Manager", "Canva", "WordPress Plugins"],
  },

];

// Brand New Soft Skills Data
export const softSkillsList = [
  { name: "Leadership", icon: "👑", desc: "Guiding teams, managing tasks, and driving project completion with shared vision." },
  { name: "Public Speaking", icon: "🎤", desc: "Confident stage presence, anchoring summits, and delivering articulate technical ideas." },
  { name: "Team Collaboration", icon: "🤝", desc: "Collaborating across fields, building racing carts, and engineering code in sync." },
  { name: "Communication", icon: "💬", desc: "Clear, concise, and structured interactions in both business and technical contexts." },
  { name: "Problem Solving", icon: "🧩", desc: "Breaking down complex engineering tasks into clean, logical, and modular pieces." },
  { name: "Adaptability", icon: "🌟", desc: "Quick to pick up new frameworks like FastAPI, Spring Boot, or automation tools like n8n." },
  { name: "Creativity", icon: "🎨", desc: "Blending cinematic aesthetics with software structure to build premium experiences." },
  { name: "Time Management", icon: "⏰", desc: "Balancing B.Tech studies, event hosting, and developing robust software platforms." }
];

export const projects = [
  {
    id: "foodmesh",
    number: "01",
    
    title: "Meta Ads - Healthcare Client (Lead Generation)",
    description:
      "Campaign 1 - Diabetes Traffic: 87 calls, Rs.55.10 cost-per-call, Rs.4,793.75 spend, 1,29,364 impressions, 46,877 reach, Campaign 2 - Footcare Traffic: 3 calls, Rs.79.47 cost-per-call, Rs.238.42 spend, 5,623 impressions, 4,895 reach,Handled audience targeting, Canva ad creatives, budget management, and performance optimization",
    techTags: [
      "React",
      "Next.js",
      "NestJS",
      "PostgreSQL",
      "Redis",
      "Kafka",
      "Elasticsearch",
      "Docker",
      "Kubernetes",
      "AWS",
    ],
    links: {
      demo: null,
    },
    isFlagship: true,
  },
  {
    id: "karigar",
    number: "02",
    badge: null,
    title: "WordPress Development - Mahadev Logistics and Rerol Refinery",
    description:
      " logistics and customs brokerage company website, fully indexed on Google,Built industrial fuel and oil re-refining business website, indexed with keyword-rich search snippets. Handled theme customization, plugin setup, content upload, SEO meta tags, and mobile-responsive design for both sites",
    techTags: ["React", "Node.js", "MongoDB", "Express", "REST API"],
    links: {
      frontendDemo: "https://mahadevanlogistics.com/",
      backendApi: "https://rerolrefinery.com/",
    },
    isFlagship: false,
  },
  {
    id: "sentiment-analysis",
    number: "03",
    badge: null,
    title: "SEO – Training Institute",
    description:
      "Analyzed SEO performance 690,000 impressions, 7.3 avg. position, 0.4% CTR, 11,000+ click gap identified,Identified key issues: low CTR, weak meta tags, no FAQ schema, limited backlinks,Improved SEO by optimizing meta titles & descriptions and implementing FAQ schema,Initiated backlink building and planned SEO-focused blog content,Organic Search: 2,514 users (48.8%), 3,387 sessions (52%), 15,101 events, 65.87% engagement rateTop page performance: IT Training page – 2,800 views, 1,400 active users, 33.7% bounce rate",
    techTags: ["React", "Node.js", "MongoDB", "n8n", "AI/ML", "REST API"],
    links: {
      demo: null,// Update when available
    },
    isFlagship: true,
  },
];

export const certificates = {
  featured: [
    {
      name: "AI-Powered Digital Marketing Certified",
      issuer: "WHY Tap",
      image: "/whytap-ai-digital-marketing.jpeg"
    }
  ]
};

export const education = {
  degree: "B.sc – Computer Science",
  institution: "EGS Pillay Arts & Science College, Nagapattinam",
  graduation: "2023",
};

export const footerContent = {
  taglines: [
    "Digital Marketing Executive ",
  ],
  credential: "B.sc Computer Science ",
  copyright: `© ${new Date().getFullYear()} KaviPriya | Built with React`,
};

// EmailJS Configuration
// Will read directly from environment variables in Vite (starting with VITE_)
export const emailjsConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || "YOUR_EMAILJS_SERVICE_ID",
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "YOUR_EMAILJS_TEMPLATE_ID",
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "YOUR_EMAILJS_PUBLIC_KEY",
};
