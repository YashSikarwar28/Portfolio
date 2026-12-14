import ProjectGrid from "../components/ProjectGrid";
export const metadata = { title: "Projects · Yash Sikarwar" };
export default function ProjectsPage() {
  return (
    <>
      <header className="case-head">
        <h1>Projects</h1>
        <p>A closer look at what I built, how it works, and what I learned.</p>
      </header>
      <ProjectGrid />
    </>
  );
}
