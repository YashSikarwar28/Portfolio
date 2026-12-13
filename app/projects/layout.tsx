import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ThemeSwitch, SiteFooter } from "../components/PortfolioControls";
export default function ProjectsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="column project-page">
      <nav aria-label="Project navigation">
        <Link href="/#projects">
          <ArrowLeft /> Yash Sikarwar
        </Link>
        <ThemeSwitch />
      </nav>
      {children}
      <SiteFooter />
    </div>
  );
}
