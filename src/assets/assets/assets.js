//IMPORT ALL ICONS
import {
  FaLightbulb,
  FaPaintBrush,
  FaCode,
  FaReact,
  FaServer,
  FaMobileAlt,
  FaTools,
  FaNodeJs,
  FaStripe,
  FaVuejs,
  FaFire,
  FaDatabase,
  FaCloud,
  FaRobot
} from "react-icons/fa";
import { FaMicrosoft } from "react-icons/fa6";


//IMPORT ALL ASSETS
import profileImg from "./profile111.png";
import projectImg1 from "./project1.avif";
import projectImg2 from "./project2.avif";
import projectImg3 from "./project3.avif";
import projectImg4 from "./project4.avif";
import projectImg5 from "./project5.avif";
import projectImg6 from "./project6.avif";
import projectImg7 from "./profile.jpg";

import certificate1 from "./Certificate1.png";
import certificate2 from "./Certificate2.png";
import certificate3 from "./Certificate3.png";
import logo from "./logo.jpg";
import reactSvg from "./react.svg";


//EXPORT ASSETS OBJECT
export const assets = {
  profileImg,
  projectImg7,
  certificate1,
  certificate2,
  certificate3,
  logo,
  reactSvg,
};


//ABOUT INFO
export const aboutInfo = [
  {
    icon: FaLightbulb,
    title: "Innovative",
    description:
      "I love creating unique solutions to complex problems with cutting-edge technologies.",
    color: "text-purple",
  },
  {
    icon: FaPaintBrush,
    title: "Design Oriented",
    description:
      "Beautiful design and user experience are at the heart of everything I create.",
    color: "text-pink",
  },
  {
    icon: FaCode,
    title: "Clean Code",
    description:
      "I write maintainable, efficient code following best practices and modern patterns.",
    color: "text-blue",
  },
];


//SKILLS
export const skills = [
  {
    title: "Frontend Development",
    icon: FaReact,
    description:
      "Building responsive and interactive user interfaces with modern frameworks.",
    tags: ["React", "JavaScript", "EcmaScript_6+", "CSS", "HTML", "Tailwind", "Bootstrap"],
  },
  {
    title: "Microsoft Office",
    icon: FaMicrosoft,
    description: "Data Entry and expert in MS Excel, MS Word, MS Powerpoint.",
    tags: ["Microsoft Office", "MS Word", "MS Powerpoint"],
  },
  {
    title: "Tools & Technologies",
    icon: FaTools,
    description:
      "Essential tools and technologies I use in my development workflow.",
    tags: ["Git & GitHub", "Chrome", "Figma", "VS Code"],
  },
];


//PROJECTS 
export const projects = [
  {
    title: "E-Commerce Platform",
    description:
      "A full-featured online store with shopping cart, user authentication, and payment processing.",
    image: projectImg1,
    tech: ["React", "Node.js", "MongoDB", "Stripe"],
    icons: [FaReact, FaNodeJs, FaDatabase, FaStripe],
    demo: "https://rabbani978.github.io/StreamVibe/",
    code: "https://github.com/Rabbani978/StreamVibe",
  },
  {
    title: "Task Management App",
    description:
      "A productivity application with drag-and-drop functionality and real-time updates.",
    image: projectImg2,
    tech: ["Vue.js", "Firebase", "Tailwind CSS", "WebSockets"],
    icons: [FaVuejs, FaFire, FaCloud, FaDatabase],
    demo: "#",
    code: "#",
  },
  {
    title: "Fitness Tracker",
    description:
      "A mobile app for tracking workouts, nutrition, and health metrics.",
    image: projectImg3,
    tech: ["React Native", "GraphQL", "MySQL", "Chart.js"],
    icons: [FaReact, FaDatabase],
    demo: "#",
    code: "#",
  },
  {
    title: "Portfolio Website",
    description:
      "A personal portfolio to showcase projects, skills, and blogs with dark/light mode support.",
    image: projectImg4,
    tech: ["Next.js", "Tailwind CSS", "Framer Motion", "Markdown"],
    icons: [FaReact, FaCloud],
    demo: "#",
    code: "#",
  },
  {
    title: "Chat App",
    description:
      "A real-time chat application with group messaging, emojis, and file sharing.",
    image: projectImg5,
    tech: ["Socket.IO", "React", "Node.js", "MongoDB"],
    icons: [FaReact, FaNodeJs, FaDatabase],
    demo: "#",
    code: "#",
  },
  {
    title: "AI Image Generator",
    description:
      "Generate images using AI prompts powered by OpenAI's DALL·E model and Cloudinary.",
    image: projectImg6,
    tech: ["React", "OpenAI API", "Cloudinary", "Tailwind CSS"],
    icons: [FaRobot, FaReact, FaCloud],
    demo: "#",
    code: "#",
  },
];


//WORK DATA
export const workData = [
  {
    role: "Junior Frontend Developer",
    company: "European IT Solutions Institute (Interny)",
    duration: "2025 - Present",
    description:
      "Developed and maintained web applications for various clients, focusing on responsive design and performance optimization. Started my career building basic websites and gradually took on more complex projects as I expanded my skill set.",
    color: "purple",
  },
  {
    role: "Diploma in CST",
    company: "Thakurgaon Polytechnic Institute",
    duration: "2021 - 2025",
    description:
      "Throughout my diploma, I’ve maintained academic excellence. I’ve completed my diploma, focusing on real-world projects and practical knowledge.",
    color: "pink",
  },
  {
    role: "School Student",
    company: "Sher-e-Bangla-Nagar Govt. Boys' High School",
    duration: "2010 - 2020",
    description: "",
    color: "blue",
  },
];
