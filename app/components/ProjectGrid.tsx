import Image from "next/image";
import Link from "next/link";
import { Github, ArrowUpRight } from "lucide-react";
import { projects, getProjectUrl, type Project } from "@/lib/project-data";
const highlights: Record<string, string[]> = {
  LucidDocs: ["Next.js", "LangChain", "Gemini"],
  VidTube: ["React", "Tailwind CSS", "REST APIs"],
  BookHeaven: ["React", "Node.js", "MongoDB"],
  RoadWatch: ["Python", "Streamlit", "GeoPandas"],
};

export function ProjectLinks({ project: p }: { project: Project }) {
  return (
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
      {p.links.howIBuilt && <a href={p.links.howIBuilt}>How I built it</a>}
      {p.links.pypi && <a href={p.links.pypi}>PyPI</a>}
    </div>
  );
}
export default function ProjectGrid() {
  return (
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
            {(highlights[p.title] ?? p.techStack.slice(0, 3)).map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
          <ProjectLinks project={p} />
        </article>
      ))}
    </div>
  );
}
