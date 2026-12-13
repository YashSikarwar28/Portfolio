import Image from "next/image";
import { notFound } from "next/navigation";
import { getAllProjectSlugs, getProjectBySlug } from "@/lib/project-data";
import { ProjectLinks } from "@/app/components/ProjectGrid";
interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}
export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();
  return (
    <>
      <header className="case-head">
        <h1>{project.title}</h1>
        <p>{project.description}</p>
        <ProjectLinks project={project} />
      </header>
      <Image
        className="case-image"
        src={project.image}
        alt={project.title + " interface"}
        width={1250}
        height={610}
        sizes="(max-width:670px) 96vw, 630px"
        priority
      />
      <section>
        <h2>
          Overview <small>{project.status}</small>
        </h2>
        <p>{project.detailedDescription}</p>
        <div className="tags">
          {project.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
      </section>
      <section>
        <h2>Tech stack</h2>
        <div className="pills">
          {project.techStack.map((name) => (
            <span key={name}>{name}</span>
          ))}
        </div>
      </section>
      <section>
        <h2>Key features</h2>
        <ul>
          {project.features.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>
      <section>
        <h2>What I learned</h2>
        <ul>
          {project.learningOutcomes.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>
    </>
  );
}
export async function generateStaticParams() {
  return getAllProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: "Project not found" };
  }
  return {
    title: `${project.title} - Yash Sikarwar`,
    description: project.description,
    openGraph: {
      title: project.title,
      description: project.description,
      images: [
        {
          url: project.image,
          alt: project.title,
        },
      ],
    },
  };
}
