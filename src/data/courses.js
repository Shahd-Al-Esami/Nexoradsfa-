export const COURSE_CATEGORIES = [
  { id: "All", label: "All Tracks" },
  { id: "Programming", label: "Programming" },
  { id: "Design", label: "Design" },
  { id: "Marketing", label: "Marketing" },
];

export const COURSES = [
  {
    id: 1,
    title: "Modern React & Frontend Architecture",
    slug: "modern-react-frontend-architecture",
    category: "Programming",
    level: "Intermediate",
    duration: "6 weeks",
    lessons: 34,
    price: 79,
    rating: 4.9,
    reviews: 1840,
    students: 12400,
    featured: true,
    thumbnail: "/images/courses/react-architecture.jpg",
    previewVideo: "https://www.youtube.com/embed/bMknfKXIFA8",
    shortDescription:
      "Design scalable React interfaces with hooks, routing, state architecture, and smooth motion.",
    description:
      "Move beyond basic components and learn how to structure real-world React applications. You will master derived state, client-side routing, accessible UI patterns, performance profiling, and GSAP transitions.",
    outcomes: [
      "Structure modular React apps with clean hooks",
      "Handle routing, empty states, and edge cases",
      "Optimize rendering and layout stability",
      "Ship a production-ready frontend portfolio",
    ],
    curriculum: [
      "Component Architecture & Hooks",
      "Routing & Data Flow",
      "Tailwind & GSAP Choreography",
      "Performance & Debugging",
      "Capstone Project",
    ],
    videos: [
      { id: "v1-1", title: "Course Overview & Mental Model", duration: "08:40", url: "https://www.youtube.com/embed/bMknfKXIFA8" },
      { id: "v1-2", title: "Derived State vs useEffect", duration: "14:25", url: "https://www.youtube.com/embed/bMknfKXIFA8" },
    ],
    instructor: {
      name: "Tariq Al-Mansoor",
      role: "Senior Frontend Engineer",
      experience: "8 years of experience",
      bio: "Tariq builds scalable React and TypeScript interfaces for SaaS and ed-tech teams.",
    },
  },
  {
    id: 2,
    title: "UI/UX Design Systems & Figma Mastery",
    slug: "ui-ux-design-systems-figma-mastery",
    category: "Design",
    level: "Beginner",
    duration: "5 weeks",
    lessons: 28,
    price: 65,
    rating: 4.8,
    reviews: 1290,
    students: 9600,
    featured: true,
    thumbnail: "/images/courses/figma-systems.jpg",
    previewVideo: "https://www.youtube.com/embed/FTFaQWZBqQ8",
    shortDescription:
      "Build tokens, responsive auto-layout components, and developer-ready Figma systems.",
    description:
      "Create consistent product interfaces from the ground up. You will define color and typography scales, build variant-driven components, support RTL and LTR layouts, and hand off clean specs.",
    outcomes: [
      "Build semantic color and spacing tokens",
      "Design responsive RTL and LTR components",
      "Prototype realistic user flows",
      "Deliver clean developer handoff specs",
    ],
    curriculum: [
      "Visual Hierarchy & Tokens",
      "Auto-Layout & Variants",
      "Interactive Prototyping",
      "Accessibility & Contrast",
      "Design System Audit",
    ],
    videos: [
      { id: "v2-1", title: "Anatomy of a Design System", duration: "10:15", url: "https://www.youtube.com/embed/FTFaQWZBqQ8" },
      { id: "v2-2", title: "Tokens & Dark/Space Themes", duration: "16:05", url: "https://www.youtube.com/embed/FTFaQWZBqQ8" },
    ],
    instructor: {
      name: "Nadia Haddad",
      role: "Principal Product Designer",
      experience: "9 years of experience",
      bio: "Nadia leads multi-brand design systems and conversion-focused product experiences.",
    },
  },
  {
    id: 3,
    title: "Performance & Growth Marketing",
    slug: "performance-growth-marketing",
    category: "Marketing",
    level: "Intermediate",
    duration: "4 weeks",
    lessons: 24,
    price: 59,
    rating: 4.7,
    reviews: 960,
    students: 6850,
    featured: true,
    thumbnail: "/images/courses/growth-marketing.jpg",
    previewVideo: "",
    shortDescription:
      "Combine technical SEO, landing page CRO, and funnel analytics to scale acquisition.",
    description:
      "Learn how modern growth teams acquire and retain users systematically. You will audit search metadata, run landing page experiments, and interpret conversion metrics without guesswork.",
    outcomes: [
      "Audit SEO tags, canonicals, and intent",
      "Improve landing page conversion rates",
      "Structure paid creative experiments",
      "Read funnel and retention metrics",
    ],
    curriculum: [
      "Growth Loops & Positioning",
      "Technical SEO Foundations",
      "Landing Page CRO",
      "Paid Acquisition Testing",
      "Analytics & Attribution",
    ],
    videos: [
      { id: "v3-1", title: "Mapping the Acquisition Funnel", duration: "09:50", url: "/videos/courses/growth-intro.mp4" },
    ],
    instructor: {
      name: "Rami Darwish",
      role: "Growth & Analytics Strategist",
      experience: "7 years of experience",
      bio: "Rami helps digital products scale organic and paid acquisition with disciplined testing.",
    },
  },
  {
    id: 10,
    title: "Social Media Marketing",
    slug: "social-media-marketing",
    category: "Marketing",
    level: "Beginner",
    duration: "4 weeks",
    lessons: 22,
    price: 39,
    rating: 4.5,
    reviews: 930,
    students: 7100,
    featured: false,
    thumbnail: "/images/courses/social-media-marketing.jpg",
    previewVideo: "",
    shortDescription:
      "Grow an engaged audience and turn followers into customers across major platforms.",
    description:
      "Build a social media presence that works. You will learn platform strategy, content creation, community management, and how to track what matters.",
    outcomes: [
      "Choose the right platforms",
      "Create scroll-stopping content",
      "Manage an online community",
      "Track engagement and growth",
    ],
    curriculum: [
      "Social Media Strategy",
      "Content Creation",
      "Community Management",
      "Paid Social Basics",
      "Analytics",
    ],
    videos: [
      { id: "v10-1", title: "Choosing Channels & Content Pillars", duration: "11:20", url: "/videos/courses/social-intro.mp4" },
    ],
    instructor: {
      name: "Adam Kassem",
      role: "Social Media Strategist",
      experience: "6 years of experience",
      bio: "Adam manages social channels for growing brands and teaches creators how to build real communities.",
    },
  },
];

export function getCourseById(id) {
  const numericId = Number(id);
  return (
    COURSES.find(
      (course) => course.id === numericId || String(course.id) === String(id) || course.slug === id
    ) ?? null
  );
}