import type { ComponentType } from "react";
import {
  SiAntdesign,
  SiApollographql,
  SiAxios,
  SiBootstrap,
  SiCss,
  SiExpress,
  SiFirebase,
  SiFramer,
  SiGit,
  SiGithub,
  SiGraphql,
  SiGreensock,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiMongoose,
  SiNextdotjs,
  SiNginx,
  SiNodedotjs,
  SiNpm,
  SiPostman,
  SiReact,
  SiRedux,
  SiSass,
  SiTailwindcss,
} from "react-icons/si";
import { FaAws, FaDatabase, FaServer, FaShieldAlt } from "react-icons/fa";

interface IconEntry {
  Icon: ComponentType<{ className?: string }>;
  color: string;
}

const iconMap: Record<string, IconEntry> = {
  "React.js": { Icon: SiReact, color: "text-[#61DAFB]" },
  "Next.js": { Icon: SiNextdotjs, color: "text-gray-900 dark:text-white" },
  "JavaScript (ES6+)": { Icon: SiJavascript, color: "text-[#F7DF1E]" },
  JavaScript: { Icon: SiJavascript, color: "text-[#F7DF1E]" },
  HTML5: { Icon: SiHtml5, color: "text-[#E34F26]" },
  CSS3: { Icon: SiCss, color: "text-[#1572B6]" },
  "Tailwind CSS": { Icon: SiTailwindcss, color: "text-[#06B6D4]" },
  "Redux Toolkit": { Icon: SiRedux, color: "text-[#764ABC]" },
  Redux: { Icon: SiRedux, color: "text-[#764ABC]" },
  GSAP: { Icon: SiGreensock, color: "text-[#88CE02]" },
  "Framer Motion": { Icon: SiFramer, color: "text-[#0055FF]" },
  "Node.js": { Icon: SiNodedotjs, color: "text-[#339933]" },
  "Express.js": { Icon: SiExpress, color: "text-gray-700 dark:text-gray-200" },
  MongoDB: { Icon: SiMongodb, color: "text-[#47A248]" },
  Mongoose: { Icon: SiMongoose, color: "text-[#880000] dark:text-[#E57373]" },
  SQL: { Icon: FaDatabase, color: "text-indigo-500" },
  Git: { Icon: SiGit, color: "text-[#F05032]" },
  GitHub: { Icon: SiGithub, color: "text-gray-900 dark:text-white" },
  "AWS EC2": { Icon: FaAws, color: "text-[#FF9900]" },
  Nginx: { Icon: SiNginx, color: "text-[#009639]" },
  Postman: { Icon: SiPostman, color: "text-[#FF6C37]" },
  npm: { Icon: SiNpm, color: "text-[#CB3837]" },
  Firebase: { Icon: SiFirebase, color: "text-[#FFCA28]" },
  "Apollo Client": { Icon: SiApollographql, color: "text-[#311C87] dark:text-[#A78BFA]" },
  GraphQL: { Icon: SiGraphql, color: "text-[#E10098]" },
  Axios: { Icon: SiAxios, color: "text-[#5A29E4]" },
  Sass: { Icon: SiSass, color: "text-[#CC6699]" },
  Bootstrap: { Icon: SiBootstrap, color: "text-[#7952B3]" },
  "Ant Design": { Icon: SiAntdesign, color: "text-[#0170FE]" },
  "REST API Development and Integration": { Icon: FaServer, color: "text-indigo-400" },
  "Authentication and Authorization": { Icon: FaShieldAlt, color: "text-pink-400" },
  "Role-Based Access Control": { Icon: FaShieldAlt, color: "text-indigo-400" },
};

export default function TechBadge({ name }: { name: string }) {
  const entry = iconMap[name];
  const Icon = entry?.Icon;

  return (
    <span className="inline-flex items-center gap-1.5 rounded-md bg-gray-100 px-2.5 py-1 font-mono text-xs text-gray-800 dark:bg-white/5 dark:text-gray-200">
      {Icon && <Icon className={`h-3.5 w-3.5 shrink-0 ${entry.color}`} />}
      <span>{name}</span>
    </span>
  );
}
