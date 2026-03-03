export type FeaturedWork = {
  id: string;
  region: string;
  title: string;
  description: string;
  tags: string[];
  number: string;
  image: string;
  imageAlt: string;
  imageShellClassName: string;
};

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
};

export const featuredWorks: FeaturedWork[] = [
  {
    id: "titanx",
    region: "Sales Technology, US",
    title: "TitanX",
    description:
      "Sales intelligence platform delivering 300% higher connect rates with its AI Phone Intent Engine. Positioned through a results-first brand identity built on measurable ROI and credible authority.",
    tags: ["Branding", "Web Design", "Webflow Dev"],
    number: "54",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCQk4DB78AW3Lrs1qguhLRrDMRvSEeyd546yLNV5RNcBBla07Y-H7138lvSgETb77M8S2CAfX4CLbHKmB058xDnaF3DRejJbl6wNOD-Pi93fY8qZqA_X2KF10I8r4_C-Ov9l25G1qOZW3ebRJr5WUUPBTxjmmP7iPF9x0R41sqfwGmQRzGFJ_8UBH6WLnlCI94-gorX0WbSykmHJcThBCsUYLKOvdryhECpT2ELbPLrfQcL3QuysRiKpqWU6lwxC2m_TL9Nml5Ur4g",
    imageAlt: "TitanX dashboard interface",
    imageShellClassName: "bg-[#1a1a1a]",
  },
  {
    id: "metapic",
    region: "Technology, SE",
    title: "Metapic",
    description:
      "Europe's leading influencer marketing platform connecting creators with major brands through affiliate partnerships, trackable links, and campaign management.",
    tags: ["Branding", "Web Design", "Webflow Dev"],
    number: "49",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBmuos8iYrlGfwq-6oI_e86YAUBeQJAdZ9G_GT0qPB28_Dd_py3VjVopho0HaxvlS0QVQg2WpUTwP5xqAjNgMrlgIqmpp17vGtZdA32WLIkAX4cpgh2mLB0aFacNASYaglN0f9YTmuD_tjSoSe_IzlTsRo4Yd8EYu1Wvr6YkK1MlrzuLANJIgOUgFJkx6IlhGXUK0oz8_xAqcPdz8-wU_dcHp8J-1WGS8liXGs3gXRqHHOR232NrHxZPjW_TzMOg7Twkf3F7r9x03o",
    imageAlt: "Metapic mobile interface",
    imageShellClassName: "bg-[#fad2e1]",
  },
  {
    id: "qdt",
    region: "Technology, CA",
    title: "QDT",
    description:
      "Enterprise AI company offering quantum machine learning solutions, data lake technology, and predictive analytics for Fortune 500 organizations.",
    tags: ["Web Design", "Branding", "Webflow Dev"],
    number: "35",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDDWp2mvXfzCs6YjEN3wdoPBX2qbtUjt55TODqt9iRshUCT4-RFX1mR0OYHR0FHqLSHXkEgjMs92czkuDGGJIxrj4z5d-dGfi-CzIhBoBx_ya9GkHBbGorHutKkK6bH3BB17-4H6d2H2huiXBrRBpLzJmVYjMJdYFFmXJs0GXht1NPwx0W_kze8hNmCuAWC9snVzg7KI7SmQ3tcWH35NEH9uOb43lB0UJsZWP3f3mti8jxVIPyCK_WAnWZ_iTxW9NBLwsMwmoZJ5WQ",
    imageAlt: "QDT circuit pattern",
    imageShellClassName: "bg-[#253238]",
  },
];

export type ServiceItem = {
  title: string;
  category: string;
  description: string;
  tags: string[];
};

export const services: ServiceItem[] = [
  {
    title: "Shape",
    category: "[ 1. design ]",
    description: "We craft brand identities and digital experiences that stay true to the essence of your brand and business.",
    tags: ["branding", "visual design", "strategy", "webdesign"],
  },
  {
    title: "Build",
    category: "[ 2. no-code development ]",
    description: "Move fast and work smarter. Our custom, user-friendly low & no-code solutions reduce your time-to-market.",
    tags: ["development", "gsap", "webflow", "interaction design"],
  },
  {
    title: "Accelerate",
    category: "[ 3. no-code automations ]",
    description: "With our automations and integrations, we transform businesses so they can move more efficiently in today's digital world.",
    tags: ["ai", "automations", "agents", "n8n"],
  },
];

export type TechStack = {
  name: string;
  category: "web" | "mobile" | "game" | "devops";
  color: string;
};

export const techStacks: TechStack[] = [
  // Web Development
  { name: "React", category: "web", color: "#61DAFB" },
  { name: "Next.js", category: "web", color: "#ffffff" },
  { name: "Node.js", category: "web", color: "#339933" },
  { name: "Express", category: "web", color: "#ffffff" },
  { name: "MongoDB", category: "web", color: "#47A248" },
  { name: "PostgreSQL", category: "web", color: "#4169E1" },
  { name: "MySQL", category: "web", color: "#4479A1" },
  { name: "NestJS", category: "web", color: "#E0234E" },
  { name: "Nuxt.js", category: "web", color: "#00DC82" },
  { name: "GraphQL", category: "web", color: "#E10098" },
  { name: "TypeScript", category: "web", color: "#3178C6" },
  { name: "Tailwind", category: "web", color: "#06B6D4" },
  // Mobile
  { name: "React Native", category: "mobile", color: "#61DAFB" },
  { name: "Flutter", category: "mobile", color: "#02569B" },
  { name: "Swift", category: "mobile", color: "#F05138" },
  { name: "Kotlin", category: "mobile", color: "#7F52FF" },
  // Game Development
  { name: "Unity", category: "game", color: "#ffffff" },
  { name: "Godot", category: "game", color: "#478CBF" },
  { name: "Unreal", category: "game", color: "#ffffff" },
  { name: "C#", category: "game", color: "#512BD4" },
  // DevOps & Backend
  { name: "Python", category: "devops", color: "#3776AB" },
  { name: "Java", category: "devops", color: "#ED8B00" },
  { name: "Docker", category: "devops", color: "#2496ED" },
  { name: "Kubernetes", category: "devops", color: "#326CE5" },
  { name: "Azure", category: "devops", color: "#0078D4" },
  { name: "AWS", category: "devops", color: "#FF9900" },
  { name: "Nginx", category: "devops", color: "#009639" },
  { name: "Prometheus", category: "devops", color: "#E6522C" },
  { name: "Grafana", category: "devops", color: "#F46800" },
  { name: "Redis", category: "devops", color: "#DC382D" },
  { name: "Git", category: "devops", color: "#F05032" },
];

export const testimonials: Testimonial[] = [
  {
    quote:
      "Logarithm handled our full rebrand, website, and digital asset creation perfectly. Their team was proactive, detail-oriented, and genuinely invested in getting things right.",
    name: "Joseph Moreton",
    role: "Managing Director",
  },
  {
    quote:
      "Logarithm delivered a clean, fast, conversion-focused website for XIM that clarified our messaging and elevated the overall user experience.",
    name: "Taylor Scharman",
    role: "Founder",
  },
  {
    quote:
      "An incredibly talented UX/UI team, thoughtful collaboration, and laser-focused on creating an excellent user experience.",
    name: "Rei Celo",
    role: "CTO",
  },
  {
    quote:
      "Logarithm transformed our outdated site into a conversion machine. Their attention to motion and micro-interactions set them apart completely.",
    name: "Priya Mehta",
    role: "Head of Product",
  },
  {
    quote:
      "The branding they created for us captured exactly who we are. The process was collaborative, fast, and surprisingly fun.",
    name: "Marcus Osei",
    role: "Co-Founder",
  },
  {
    quote:
      "We came in with a vague idea, and Logarithm delivered a polished product with real strategic thinking built in. Couldn't ask for more.",
    name: "Sienna Vance",
    role: "CMO",
  },
];