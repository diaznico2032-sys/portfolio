import fs from "node:fs";
import path from "node:path";
import AsciiMatrixBackground from "@/components/AsciiMatrixBackground";
import Footer from "@/components/Footer";
import PageBody from "@/components/PageBody";
import SiteHeader from "@/components/SiteHeader";
import { SiteProvider } from "@/components/SiteProvider";
import { site } from "@/lib/content";

export default function Home() {
  // Resolved at build time: the resume button only links to a file that actually exists.
  const resumeHref = fs.existsSync(path.join(process.cwd(), "public", site.resumeFile)) ? `/${site.resumeFile}` : null;

  return (
    <SiteProvider resumeHref={resumeHref}>
      <AsciiMatrixBackground />
      <div className="relative z-10">
        <SiteHeader />
        <main>
          <PageBody />
        </main>
        <Footer />
      </div>
    </SiteProvider>
  );
}
