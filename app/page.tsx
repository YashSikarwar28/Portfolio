import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Award,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from "lucide-react";
import {
  SiLeetcode,
  SiJavascript,
  SiTypescript,
  SiPython,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiRedux,
  SiBootstrap,
  SiNodedotjs,
  SiExpress,
  SiPrisma,
  SiMongodb,
  SiPostgresql,
  SiMysql,
  SiLangchain,
  SiLanggraph,
} from "react-icons/si";
import { FaJava } from "react-icons/fa";
import { TbApi, TbBrain } from "react-icons/tb";
import { projects, getProjectUrl } from "@/lib/project-data";
import { tools } from "@/lib/tools";
import {
  Index,
  ThemeSwitch,
  Activity,
  SiteFooter,
} from "./components/PortfolioControls";

const highlights: Record<string, string[]> = {
  LucidDocs: ["Next.js", "LangChain", "Gemini"],
  VidTube: ["React", "Tailwind CSS", "REST APIs"],
  BookHeaven: ["React", "Node.js", "MongoDB"],
  RoadWatch: ["Python", "Streamlit", "GeoPandas"],
};
const certificates: { name: string; url?: string }[] = [
  { name: "Full-Stack Web Development" },
  { name: "Data Structures and Algorithms" },
  { name: "Cloud Computing Fundamentals" },
  { name: "Introduction to Generative AI" },
];
const github = "https://github.com/YashSikarwar28";
export default function Home() {
  return (
    <div className="folio">
      <div className="meadow">
        <Image
          src="/meadow.webp"
          alt=""
          width={1600}
          height={533}
          priority
          unoptimized
        />
      </div>
      <div className="column">
        <Index />
        <header className="identity">
          <Image
            src="/portrait.webp"
            alt=""
            width={78}
            height={78}
            unoptimized
            priority
          />
          <div>
            <h1>Yash Sikarwar</h1>
            <p>
              <MapPin /> Chennai, India
            </p>
          </div>
          <ThemeSwitch />
        </header>
        <section id="about">
          <h2>About</h2>
          <ul>
            <li>
              I’m a computer science undergraduate and full-stack developer.
            </li>
            <li>
              I build web apps with React, Next.js, Node.js, MongoDB and
              PostgreSQL.
            </li>
            <li>
              I’m exploring generative AI and contributing to open source.
            </li>
          </ul>
        </section>
        <section id="contact">
          <h2>Contact</h2>
          <div className="pills contacts">
            <a href={github}>
              <Github />
              GitHub
            </a>
            <a href="https://www.linkedin.com/in/yash-sikarwar-sist/">
              <Linkedin />
              LinkedIn
            </a>
            <a href="mailto:yashsikarwar028@gmail.com">
              <Mail />
              Email
            </a>
            <a href="https://leetcode.com/u/Yash-Sikarwar/">
              <SiLeetcode />
              LeetCode
            </a>
          </div>
        </section>
        <section id="projects">
          <h2>
            Projects
            <Link href="/projects">
              {String(projects.length).padStart(2, "0")} projects
            </Link>
          </h2>
          <div className="work-grid">
            {projects.map((p) => (
              <article key={p.id}>
                <Link href={getProjectUrl(p)}>
                  <Image
                    src={p.image}
                    width={615}
                    height={300}
                    sizes="(max-width: 640px) 95vw, 305px"
                    alt=""
                  />
                  <h3>{p.title}</h3>
                </Link>
                <p>{p.description}</p>
                <div className="tags">
                  {(highlights[p.title] ?? p.techStack.slice(0, 3)).map(
                    (tag) => (
                      <span key={tag}>{tag}</span>
                    ),
                  )}
                </div>
                <div className="pills">
                  {p.links.github && (
                    <a
                      aria-label={p.title + " GitHub"}
                      href={p.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Github />
                      GitHub
                    </a>
                  )}
                  {p.links.visit && (
                    <a
                      aria-label={p.title + " Live"}
                      href={p.links.visit}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ArrowUpRight />
                      Live
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>
        <section id="github">
          <h2>
            GitHub Activity<a href={github}>@YashSikarwar28</a>
          </h2>
          <Activity />
          <a className="profile-link" href={github}>
            View GitHub profile <ArrowUpRight />
          </a>
        </section>
        <section id="skills">
          <h2>Skills</h2>
          <div className="skill-group">
            <h3>Languages</h3>
            <div className="pills">
              <span>
                <FaJava />
                Java
              </span>
              <span>
                <SiJavascript />
                JavaScript
              </span>
              <span>
                <SiTypescript />
                TypeScript
              </span>
              <span>
                <SiPython />
                Python
              </span>
            </div>
          </div>
          <div className="skill-group">
            <h3>Frontend</h3>
            <div className="pills">
              <span>
                <SiReact />
                React
              </span>
              <span>
                <SiNextdotjs />
                Next.js
              </span>
              <span>
                <SiTailwindcss />
                Tailwind CSS
              </span>
              <span>
                <SiRedux />
                Redux
              </span>
              <span>
                <SiBootstrap />
                Bootstrap
              </span>
            </div>
          </div>
          <div className="skill-group">
            <h3>Backend</h3>
            <div className="pills">
              <span>
                <SiNodedotjs />
                Node.js
              </span>
              <span>
                <SiExpress />
                Express.js
              </span>
              <span>
                <TbApi />
                REST APIs
              </span>
              <span>
                <SiPrisma />
                Prisma
              </span>
            </div>
          </div>
          <div className="skill-group">
            <h3>Databases</h3>
            <div className="pills">
              <span>
                <SiMongodb />
                MongoDB
              </span>
              <span>
                <SiPostgresql />
                PostgreSQL
              </span>
              <span>
                <SiMysql />
                MySQL
              </span>
            </div>
          </div>
          <div className="skill-group">
            <h3>In progress</h3>
            <div className="pills">
              <span>
                <SiLangchain />
                LangChain
              </span>
              <span>
                <TbBrain />
                Gen AI
              </span>
              <span>
                <SiLanggraph />
                LangGraph
              </span>
            </div>
          </div>
        </section>
        <section id="education">
          <h2>Education</h2>
          <div className="college">
            <h3>Sathyabama Institute of Science and Technology</h3>
            <span>2024 – 2028</span>
            <p>B.E. Computer Science · Chennai, India</p>
            <strong>CGPA 8.66</strong>
          </div>
        </section>
        <section id="certifications">
          <h2>
            Certifications
            {certificates.some((c) => !c.url) && <small>Sample entries</small>}
          </h2>
          {certificates.map((c) => (
            <div className="credential" key={c.name}>
              <Award />
              {c.url ? <a href={c.url}>{c.name} ↗</a> : c.name}
            </div>
          ))}
        </section>
        <section id="tools">
          <h2>Tools</h2>
          <div className="pills tool-list">
            {tools.map((t) => (
              <a
                href={t.href}
                key={t.name}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Image alt="" src={t.icon} width={17} height={17} />
                {t.name}
              </a>
            ))}
          </div>
        </section>
        <SiteFooter />
      </div>
    </div>
  );
}
