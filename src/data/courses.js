export const COURSE_CATEGORIES = [
  { id: "All", label: "All Tracks" },
  { id: "Programming", label: "Programming" },
  { id: "Design", label: "Design" },
  { id: "Marketing", label: "Marketing" },
];

const TRACK_TEMPLATES = {
  Programming: {
    thumbnails: [
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1587620962725-abab7fe55159?auto=format&fit=crop&w=1200&q=80",
    ],
    topics: [
      "React & Frontend Architecture",
      "TypeScript Systems",
      "Node.js & REST APIs",
      "PostgreSQL & Query Tuning",
      "Docker & CI/CD Pipelines",
      "GraphQL Federation",
      "Next.js App Router",
      "Testing & QA Automation",
      "Redis Caching Patterns",
      "System Design Fundamentals",
      "Web Security & Auth",
      "Microservices Foundations",
      "React Native Mobile Apps",
      "Kubernetes Operations",
      "Compiler & AST Basics",
      "Edge Computing & Workers",
      "State Machines with XState",
      "Observability & Tracing",
      "Python Data Engineering",
      "Rust Systems Basics",
    ],
    outcomes: [
      "Architect modular and maintainable codebases",
      "Handle edge cases, errors, and async flows",
      "Profile and optimize runtime performance",
      "Ship production-ready engineering projects",
    ],
    curriculum: [
      "Core Mental Models & Setup",
      "Architecture & Patterns",
      "Data Flow & Integrations",
      "Testing & Hardening",
      "Production Capstone",
    ],
    instructors: [
      {
        name: "Tariq Al-Mansoor",
        role: "Senior Frontend Engineer",
        experience: "8 years of experience",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
        bio: "Tariq builds scalable React and TypeScript interfaces for SaaS and ed-tech teams.",
      },
      {
        name: "Layla Hassan",
        role: "Staff Backend Architect",
        experience: "10 years of experience",
        avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80",
        bio: "Layla designs high-throughput APIs, distributed queues, and resilient databases.",
      },
      {
        name: "Omar Farooq",
        role: "Principal DevOps Engineer",
        experience: "9 years of experience",
        avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80",
        bio: "Omar helps engineering teams automate deployments and monitor cloud infrastructure.",
      },
      {
        name: "Maya Khoury",
        role: "Lead Full-Stack Engineer",
        experience: "7 years of experience",
        avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80",
        bio: "Maya specializes in end-to-end product delivery, testing, and developer tooling.",
      },
    ],
  },
  Design: {
    thumbnails: [
      "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1545235617-9465d2a55698?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80",
    ],
    topics: [
      "UI/UX Design Systems & Figma",
      "Design Tokens & Multi-Brand UI",
      "Mobile App UX & Prototyping",
      "Typography & Editorial Grids",
      "Accessibility & WCAG Audits",
      "Interaction & Micro-Animations",
      "User Research & Journey Mapping",
      "Information Architecture",
      "B2B Dashboard UX",
      "Brand Identity Systems",
      "Iconography & Vector Craft",
      "Responsive RTL/LTR Layouts",
      "Usability Testing in Practice",
      "Design Handoff & Dev Mode",
      "Motion Principles for Product",
      "E-Commerce Checkout UX",
      "SaaS Onboarding Flows",
      "Color Theory & Contrast",
      "Wireframing to High-Fidelity",
      "Portfolio & Case Study Design",
    ],
    outcomes: [
      "Build reusable component and token libraries",
      "Design accessible interfaces across viewports",
      "Validate flows with structured user testing",
      "Deliver clear specs for engineering handoff",
    ],
    curriculum: [
      "Research & Problem Framing",
      "Tokens & Visual Foundations",
      "Component Variants & States",
      "Prototyping & Accessibility",
      "Design System Critique",
    ],
    instructors: [
      {
        name: "Nadia Haddad",
        role: "Principal Product Designer",
        experience: "9 years of experience",
        avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80",
        bio: "Nadia leads multi-brand design systems and conversion-focused product experiences.",
      },
      {
        name: "Salma Nassar",
        role: "UX Research Lead",
        experience: "7 years of experience",
        avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80",
        bio: "Salma runs qualitative studies and usability labs for consumer and enterprise apps.",
      },
      {
        name: "Karim Mansour",
        role: "Brand & Visual Director",
        experience: "11 years of experience",
        avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80",
        bio: "Karim crafts cohesive visual identities, typography systems, and launch campaigns.",
      },
      {
        name: "Hana Saleh",
        role: "Senior Interaction Designer",
        experience: "6 years of experience",
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
        bio: "Hana focuses on micro-interactions, motion choreography, and accessible controls.",
      },
    ],
  },
  Marketing: {
    thumbnails: [
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1533750349088-cd871a92f312?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1557838923-2985c318be48?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=1200&q=80",
    ],
    topics: [
      "Performance & Growth Marketing",
      "Social Media Marketing",
      "Technical SEO & Search Intent",
      "Conversion Rate Optimization",
      "Paid Search & PPC Strategy",
      "Lifecycle & Email Automation",
      "Content Engines & Editorial SEO",
      "Product-Led Growth Funnels",
      "Analytics & Attribution Modeling",
      "Creator & Affiliate Partnerships",
      "B2B Demand Generation",
      "App Store Optimization (ASO)",
      "Pricing & Packaging Experiments",
      "Retention & Churn Reduction",
      "Media Buying & Creative Testing",
      "Local & Multilingual SEO",
      "Community-Led Acquisition",
      "Launch Playbooks for SaaS",
      "Marketing Ops & CRM Setup",
      "Executive Growth Reporting",
    ],
    outcomes: [
      "Map full-funnel acquisition and retention loops",
      "Run disciplined CRO and creative experiments",
      "Audit technical SEO and attribution data",
      "Scale ROI with repeatable growth playbooks",
    ],
    curriculum: [
      "Audience & Positioning",
      "Channel & Funnel Architecture",
      "Experimentation & CRO",
      "Analytics & Attribution",
      "Growth Scaling Plan",
    ],
    instructors: [
      {
        name: "Rami Darwish",
        role: "Growth & Analytics Strategist",
        experience: "7 years of experience",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80",
        bio: "Rami helps digital products scale organic and paid acquisition with disciplined testing.",
      },
      {
        name: "Adam Kassem",
        role: "Social Media Strategist",
        experience: "6 years of experience",
        avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80",
        bio: "Adam manages social channels for growing brands and teaches creators how to build real communities.",
      },
      {
        name: "Dina Barakat",
        role: "Head of Lifecycle Marketing",
        experience: "8 years of experience",
        avatar: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=400&q=80",
        bio: "Dina builds onboarding sequences, retention campaigns, and cohort-driven CRM flows.",
      },
      {
        name: "Ziad Othman",
        role: "Technical SEO Consultant",
        experience: "9 years of experience",
        avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80",
        bio: "Ziad advises marketplaces and SaaS platforms on crawl architecture and organic growth.",
      },
    ],
  },
};

const LEVELS = ["Beginner", "Intermediate", "Advanced"];

function buildCourses() {
  const categories = ["Programming", "Design", "Marketing"];
  const list = [];

  for (let i = 0; i < 60; i += 1) {
    const id = i + 1;
    const category = categories[i % categories.length];
    const track = TRACK_TEMPLATES[category];
    const trackIndex = Math.floor(i / categories.length);
    const topic = track.topics[trackIndex % track.topics.length];
    const cohortTag =
      trackIndex >= track.topics.length
        ? ` — Cohort ${Math.floor(trackIndex / track.topics.length) + 1}`
        : "";
    const title = `${topic}${cohortTag}`;
    const slug = title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");

    const level = LEVELS[(i + trackIndex) % LEVELS.length];
    const durationWeeks = 3 + ((i * 2) % 7);
    const lessons = 18 + ((i * 3) % 28);
    const price = 39 + ((i * 11) % 121);
    const rating = Number((4.3 + ((i * 7) % 7) * 0.1).toFixed(1));
    const reviews = 320 + ((i * 137) % 2400);
    const students = 1800 + ((i * 940) % 16500);
    const instructor = track.instructors[i % track.instructors.length];
    const thumbnail = track.thumbnails[i % track.thumbnails.length];

    list.push({
      id,
      title,
      slug: `${slug}-${id}`,
      category,
      level,
      duration: `${durationWeeks} weeks`,
      lessons,
      price,
      rating: Math.min(rating, 5.0),
      reviews,
      students,
      featured: i < 6,
      thumbnail,
      shortDescription: `Practical ${category.toLowerCase()} training focused on ${topic.toLowerCase()} and real-world execution.`,
      description: `Master ${topic} through structured lessons, hands-on exercises, and production checklists tailored for ${level.toLowerCase()} learners inside Nexora.`,
      outcomes: track.outcomes,
      curriculum: track.curriculum,
      instructor,
    });
  }

  return list;
}

export const COURSES = buildCourses();

export function getCourseById(id) {
  const numericId = Number(id);
  return (
    COURSES.find(
      (course) =>
        course.id === numericId ||
        String(course.id) === String(id) ||
        course.slug === id
    ) ?? null
  );
}