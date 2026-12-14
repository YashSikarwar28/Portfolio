import Image from "next/image";
import ProjectGrid from "./components/ProjectGrid";
import { Activity } from "./components/PortfolioControls";
import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import {
  SiAnthropic,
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

import { tools } from "@/lib/tools";
import { Index, ThemeSwitch, SiteFooter } from "./components/PortfolioControls";

const certificates = [
  {
    issuer: "Oracle",
    name: "Agentic AI Certified Foundations Associate",
    logo: "oracle",
    url: "https://catalog-education.oracle.com/pls/certview/sharebadge?id=45AF90D4BFCB0E31D279F67CA66C1D5B438A10DBC13DA32C08F3E810424070D6",
  },
  {
    issuer: "McKinsey.org",
    name: "McKinsey.org Forward Program",
    logo: "/issuers/mckinsey.svg",
    url: "https://www.credly.com/badges/176e09ed-93b4-4c10-84c9-514ccd4d679d/public_url",
  },
  {
    issuer: "Anthropic",
    name: "Introduction to agent skills",
    logo: null,
    url: "https://verify.skilljar.com/c/7gnetb8aqk3c",
  },
  {
    issuer: "IBM SkillsBuild",
    name: "Retrieval-Augmented Generation for Enhanced AI Outputs",
    logo: "/issuers/ibm.svg",
    url: "https://www.credly.com/badges/a738cd12-7591-41f7-9478-ff15652e77a9/public_url",
  },
];
const github = "https://github.com/YashSikarwar28";
export default function Home() {
  return (
    <>
      <div className="meadow">
        <Image
          src="/meadow.webp"
          draggable={false}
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
            draggable={false}
            alt=""
            width={78}
            height={78}
            unoptimized
            priority
          />
          <div>
            <h1>Yash Sikarwar</h1>
            <p>Chennai, India</p>
          </div>
          <ThemeSwitch />
        </header>
        <section id="about" aria-label="About">
          <ul>
            <li>
              <strong>Hey, I’m Yash.</strong> I build fast web applications,
              reliable backends, and practical AI-powered tools.
            </li>
            <li>
              I’ve built and deployed full-stack applications from scratch,
              handling authentication, database design, and OCR/AI pipelines.
            </li>
            <li>
              Beyond my projects, I contribute to open source, practice DSA in
              Java, and build tools that solve everyday problems.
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
          <h2>Projects</h2>
          <ProjectGrid />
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
          </div>
        </section>
        <section id="certifications">
          <h2>Certifications</h2>
          {certificates.map((c) => (
            <a
              className="credential"
              key={c.url}
              href={c.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="issuer-logo" aria-hidden="true">
                {c.logo === "oracle" ? (
                  <svg viewBox="0 0 40 40" aria-hidden="true">
                    <rect x="3" y="10" width="34" height="20" rx="10"
                      fill="none" stroke="#C74634" strokeWidth="5" />
                  </svg>
                ) : c.logo ? (
                  <Image
                    src={c.logo}
                    alt=""
                    width={28}
                    height={28}
                    style={{ objectFit: "contain" }}
                    unoptimized
                  />
                ) : (
                  <SiAnthropic />
                )}
              </span>
              <span>
                {c.name}
                <small>{c.issuer}</small>
              </span>
              <ArrowUpRight aria-hidden="true" />
            </a>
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
    </>
  );
}

