import errandHiveImage from "../assets/errandhive.png";
import paymentImage from "../assets/payment .png";
import invoiceImage from "../assets/invoice.png";
import habitImage from "../assets/habit.png";
import chatApiImage from "../assets/chat-api.png";
import recalioImage from "../assets/recalio.png";

export type ProjectCategory = "Full-Stack" | "Frontend" | "Backend & APIs";

export type ProjectAccent = "cyan" | "indigo" | "emerald" | "amber";

export type ProjectItem = {
  number: string;
  title: string;
  category: ProjectCategory;
  description: string;
  highlights: string[];
  tags: string[];
  image: string;
  link: string;
  accent: ProjectAccent;
};

export const projectCategories: ("All" | ProjectCategory)[] = [
  "All",
  "Full-Stack",
  "Backend & APIs",
  "Frontend",
];

export const projectAccentStyles: Record<
  ProjectAccent,
  { spotlight: string; badge: string }
> = {
  cyan: {
    spotlight: "rgba(56, 189, 248, 0.2)",
    badge: "border-cyan-400/30 bg-cyan-400/10 text-cyan-200",
  },
  emerald: {
    spotlight: "rgba(52, 211, 153, 0.2)",
    badge: "border-emerald-400/30 bg-emerald-400/10 text-emerald-200",
  },
  indigo: {
    spotlight: "rgba(129, 140, 248, 0.2)",
    badge: "border-indigo-400/30 bg-indigo-400/10 text-indigo-200",
  },
  amber: {
    spotlight: "rgba(251, 191, 36, 0.18)",
    badge: "border-amber-400/30 bg-amber-400/10 text-amber-200",
  },
};

export const projects: ProjectItem[] = [
  {
    number: "01",
    title: "Recalio",
    category: "Full-Stack",
    description:
      "Recalio is an AI-powered EdTech platform that turns lecture notes, PDFs, and study materials into summaries, flashcards, quizzes, and personalized study plans.",
    highlights: [
      "Document processing turning PDFs and notes into summaries, flashcards, and quizzes",
      "Full-stack TypeScript build with React frontend and Express + PostgreSQL backend",
      "Personalized study plan generation",
    ],
    tags: ["React", "Node.js", "Express", "PostgreSQL", "TypeScript"],
    image: recalioImage,
    link: "https://recalio-one.vercel.app/",
    accent: "cyan",
  },
  {
    number: "02",
    title: "ErrandHive",
    category: "Frontend",
    description:
      "ErrandHive is a peer-to-peer platform connecting people who need errands done with verified local runners through real-time matching, secure payments, and trusted profiles.",
    highlights: [
      "Peer-to-peer task request and runner matching interface",
      "React Context state flow for active errands and profiles",
      "Responsive layout for quick task creation and tracking",
    ],
    tags: ["React", "Context-Api"],
    image: errandHiveImage,
    link: "https://errand-hive.vercel.app/",
    accent: "emerald",
  },
  {
    number: "03",
    title: "Chat App Backend",
    category: "Backend & APIs",
    description:
      "A real-time chat application backend with Socket.io for instant communication, Mongoose and MongoDB persistence, JWT and Bcrypt authentication, and interactive Swagger API documentation.",
    highlights: [
      "Real-time messaging powered by Socket.io",
      "JWT authentication and Bcrypt password hashing",
      "Interactive Swagger API documentation",
    ],
    tags: ["Node.js", "TypeScript", "Express", "Socket.io", "MongoDB"],
    image: chatApiImage,
    link: "https://chat-app-backend-zyhh.onrender.com/api-docs/",
    accent: "emerald",
  },
  {
    number: "04",
    title: "Payment API",
    category: "Backend & APIs",
    description:
      "A payment backend service built with Node.js, Express, and MongoDB to process transactions through Paystack, with payment initialization and checkout verification.",
    highlights: [
      "Paystack payment initialization and checkout verification",
      "MongoDB and Mongoose persistence for transaction records",
      "Documented endpoints via Swagger UI",
    ],
    tags: ["Node.js", "Express", "MongoDB", "Mongoose", "Paystack"],
    image: paymentImage,
    link: "https://payment-api-m45x.onrender.com/api-docs/",
    accent: "indigo",
  },
  {
    number: "05",
    title: "Invoice Management",
    category: "Frontend",
    description:
      "A responsive invoice management application with full CRUD flows, draft saving, status filtering, theme persistence, and accessible modal interactions backed by localStorage.",
    highlights: [
      "Create, edit, draft, mark-paid, and delete invoice workflows",
      "Status filtering and persisted theme preferences in localStorage",
      "Accessible modal interactions and responsive layouts",
    ],
    tags: ["React", "External CSS", "LocalStorage"],
    image: invoiceImage,
    link: "https://invoice-app-management-five.vercel.app/",
    accent: "cyan",
  },
  {
    number: "06",
    title: "Habit Tracker",
    category: "Frontend",
    description:
      "A responsive Habit Tracker Progressive Web App focused on clean UI/UX, modular architecture, and a scalable frontend structure.",
    highlights: [
      "Installable Progressive Web App with responsive layout",
      "Modular TypeScript components styled with Tailwind CSS",
      "Daily habit tracking and progress feedback",
    ],
    tags: ["React", "TypeScript", "Tailwind CSS", "PWA"],
    image: habitImage,
    link: "https://habit-tracker-app-sandy-phi.vercel.app/",
    accent: "amber",
  },
];
