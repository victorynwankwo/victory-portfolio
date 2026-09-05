import errandHiveImage from "../assets/errandhive.png";
import paymentImage from "../assets/payment .png";
import invoiceImage from "../assets/invoice.png";
import habitImage from "../assets/habit.png";
import chatApiImage from "../assets/chat-api.png";

export const skills = [
  { name: "Node.js", category: "Runtime" },
  { name: "TypeScript", category: "Language" },
  { name: "Express", category: "Framework" },
  { name: "MongoDB", category: "Database" },
  { name: "PostgreSQL", category: "Database" },
  { name: "React", category: "Interface" },
  { name: "REST APIs", category: "Architecture" },
  { name: "Git & GitHub", category: "Workflow" },
];
export const projects = [
  {
    number: "01",
    title: "ErrandHive",
    description:
      "ErrandHive is a peer-to-peer platform connecting people who need errands done with verified local runners. It simplifies everyday tasks through real-time matching, secure payments, and trusted profiles.",
    tags: ["React", "Context-Api"],
    image: errandHiveImage,
    link: "https://errand-hive.vercel.app/",
    accent: "lime",
  },
  {
    number: "02",
    title: "Invoice Management",
    description:
      "A responsive invoice management application with full CRUD flows, draft saving, status filtering, theme persistence, and accessible modal interactions backed by localStorage.",
    tags: ["React", "External CSS", "LocalStorage"],
    image: invoiceImage,
    link: "https://invoice-app-management-five.vercel.app/",
    accent: "blue",
  },
  {
    number: "03",
    title: "Habit Tracker",
    description:
      "A modern, responsive Habit Tracker Progressive Web App focused on clean UI/UX, modular architecture, and a scalable frontend structure.",
    tags: ["React", "TypeScript", "Tailwind CSS", "PWA"],
    image: habitImage,
    link: "https://habit-tracker-app-sandy-phi.vercel.app/",
    accent: "orange",
  },
  {
    number: "04",
    title: "Chat App Backend",
    description:
      "A real-time chat application backend with Socket.io for instant communication, Mongoose and MongoDB persistence, JWT and Bcrypt authentication, and interactive Swagger API documentation.",
    tags: ["Node.js", "TypeScript", "Express", "Socket.io", "MongoDB"],
    image: chatApiImage,
    link: "https://chat-app-backend-zyhh.onrender.com/api-docs/",
    accent: "lime",
  },
  {
    number: "05",
    title: "Payment API",
    description:
      "A secure payment backend service built with Node.js, Express, and MongoDB to process transactions through Paystack, with safe payment initialization and checkout verification.",
    tags: ["Node.js", "Express", "MongoDB", "Mongoose", "Paystack"],
    image: paymentImage,
    link: "https://payment-api-m45x.onrender.com/api-docs/",
    accent: "blue",
  },
];
