import ProjectGrid from "../components/ProjectGrid";
export const metadata = { title: "Projects · Yash Sikarwar" };
export default function ProjectsPage() {
  return (
    <>
      <header className="case-head">
        <h1>Projects</h1>
        <p>
          Things I’ve built while exploring full-stack development and AI. Open
          a project to see how it works and what I learned.
        </p>
      </header>
      <ProjectGrid />
    </>
  );
}
