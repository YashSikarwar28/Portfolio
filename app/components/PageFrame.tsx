"use client";
import { usePathname } from "next/navigation";
import Sidebar from "./sidebar";
import Footer from "./footer";

export default function PageFrame({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  if (path === "/" || path === "/projects" || path.startsWith("/projects/"))
    return (
      <main className="folio">
        <div className="sky" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        {children}
      </main>
    );
  return (
    <>
      <Sidebar />
      <div className="pt-15 md:pt-8 pb-15 md:pb-0 w-full overflow-x-hidden">
        <main className="min-h-screen w-full">{children}</main>
        <Footer />
      </div>
    </>
  );
}
