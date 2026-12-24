// Edit this file to change the hero content. Replace the placeholder projects with your real ones.

export const company = {
  name: "COWEBD",
  email: "tautumhare@gmail.com", // replace with your real email
};

// Replace the handles and links with your real accounts.
export const socials = [
  { label: "LinkedIn", handle: "Tausif Khan", href: "https://www.linkedin.com/in/tausif-khan-bb1a10352/" },
  { label: "Twitter", handle: "@your_twitter", href: "https://twitter.com/your_twitter" },
  { label: "Instagram", handle: "@your_instagram", href: "https://www.instagram.com/your_instagram" },
];

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export const services = [
  "Web development",
  "Application development",
  "Internal workflow software",
];

// Content for the Services section cards. Edit the wording and features to match what you offer.
export const serviceCards = [
  {
    label: "For your online presence",
    title: "Web development",
    description:
      "Fast, responsive websites that present your business well and bring in customers.",
    features: [
      "Business and portfolio websites",
      "Online stores",
      "Landing pages and web portals",
      "Works on every screen size",
      "Fast loading and SEO-ready",
    ],
  },
  {
    label: "For your customers",
    title: "Application development",
    description:
      "Mobile and web applications built around your users, from first design to launch.",
    features: [
      "Android and iOS apps",
      "Cross-platform apps",
      "Web applications and dashboards",
      "API and third-party integrations",
      "Launch support and updates",
    ],
  },
  {
    label: "For your team",
    title: "Internal workflow software",
    description:
      "Custom tools that fit how your team already works and remove repeated manual steps.",
    features: [
      "Personalized CRM for sales and customers",
      "ERP for operations, stock and billing",
      "Automation of internal workflows",
      "Reports and live dashboards",
      "Connects with your existing tools",
    ],
  },
];

// The four client projects, in the order they appear in the bento grid and in the description panel.
// Replace every link.href below with your real live site or GitHub URL.
export const projects = [
  {
    title: "Elite Game Zone",
    span: "wide" as "wide" | "narrow",
    order: 1, // position of the card in the Projects grid (1 to 4)
    category: "Booking system",
    tagline: "Gaming zone management system",
    image: "/images/game-zone.jpg",
    imagePosition: "center top",
    status: null as string | null,
    link: { type: "live", href: "https://gamezone-one-umber.vercel.app/" },
    description:
      "Built for a game zone business in Sejbahar, Raipur. The owner needed an online booking system with slot booking, so we built that together with a management and analytics system that records the zone's sales.",
  },
  {
    title: "Gupta Capitals",
    span: "narrow" as "wide" | "narrow",
    order: 2, // position of the card in the Projects grid (1 to 4)
    category: "Tenant app",
    tagline: "Tenant management app",
    image: "/images/gupta-capitals.jpg",
    imagePosition: "center top",
    status: null as string | null,
    link: { type: "live", href: "https://gupta-cap.vercel.app/" },
    description:
      "A management app for Gupta Capitals, a real estate business in Raipur. Users can track their payment history, including payments made through Paytm and other services, and the app handles tenant management.",
  },
  {
    title: "NTC",
    span: "narrow" as "wide" | "narrow",
    order: 3, // position of the card in the Projects grid (1 to 4)
    category: "Question bank ERP",
    tagline: "Question bank and previous year question storage",
    image: "/images/ntc.jpg",
    imagePosition: "center center",
    status: null as string | null,
    link: { type: "github", href: "https://github.com/tausif-lab/NTC" },
    description:
      "Built for a coaching institute and deployed locally on their own system. It gives them one central place to create question banks and to store and retrieve their question books. We added embeddings to search for similar questions, and indexing to make retrieval fast.",
  },
  {
    title: "Tech Cafe",
    span: "wide" as "wide" | "narrow",
    order: 4, // position of the card in the Projects grid (1 to 4)
    category: "Ordering system",
    tagline: "Live food pre-ordering system",
    image: "/images/tech-cafe.jpg",
    imagePosition: "center top",
    status: "In progress" as string | null,
    link: { type: "live", href: "https://tech-cafe-o336.vercel.app/" },
    description:
      "We are building this with the cafe at Chhattisgarh Institute of Technology, Raipur. Students pre-order their food, which reduces the crowd at the counter during the lunch break. The owner gets a CRM dashboard with detailed analytics, and can take and cancel orders from it.",
  },
];

export const projectsNote =
  "Across all four projects we also added push notifications and email through Resend.";

// Used by the footer. Replace with your real details.
export const contact = {
  email: "tautumhare@gmail.com",
  socials: [
    { label: "LinkedIn", handle: "Tausif Khan", href: "https://www.linkedin.com/in/tausif-khan-bb1a10352/" },
    { label: "Twitter", handle: "@TausifKhan37073", href: "https://x.com/TausifKhan37073" },
    { label: "Instagram", handle: "@co.webd", href: "https://www.instagram.com/co.webd?fqnt=OHB5enpseXoybDJn&utm_source=qr" },
  ],
};