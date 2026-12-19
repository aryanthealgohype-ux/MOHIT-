import { MotionProvider } from "@/components/MotionProvider";
import Contact from "@/components/Contact";
import Experience from "@/components/Experience";
import Faq from "@/components/Faq";
import Hero from "@/components/Hero";
import Intro from "@/components/Intro";
import Music from "@/components/Music";
import Nav from "@/components/Nav";
import Services from "@/components/Services";
import Splash from "@/components/Splash";
import Biography from "@/components/Biography";
import { Projects, Stats, Tools, Universe } from "@/components/Sections";
import Vision from "@/components/Vision";
import Work from "@/components/Work";
import { jsonLd } from "@/lib/seo";

export default function Page() {
  return (
    <MotionProvider>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-ivory focus:px-4 focus:py-2">
        Skip to content
      </a>
      <noscript>
        <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
      </noscript>
      <Splash />
      <Nav />
      <Music />
      <main id="main">
        <Hero />
        <Intro />
        <Work />
        <Services />
        <Experience />
        <Projects />
        <Tools />
        <Universe />
        <Biography />
        <Stats />
        <Vision />
        <Faq />
        <Contact />
      </main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </MotionProvider>
  );
}
