import { useState } from "react";
import { SceneCanvas } from "@/components/SceneCanvas";
import { Navbar } from "@/layout/Navbar";
import { Footer } from "@/layout/Footer";
import { Hero } from "@/sections/Hero";
import { About } from "@/sections/About";
import { Practice } from "@/sections/Practice";
import { Projects } from "@/sections/Projects";
import { Experience } from "@/sections/Experience";
import { Testimonials } from "@/sections/Testimonials";
import { Contact } from "@/sections/Contact";
import { movementIds } from "@/data/content";
import {
  useActiveSection,
  usePrefersReducedMotion,
  useScrollProgress,
} from "@/hooks/useInterface";

function App() {
  const activeId = useActiveSection(movementIds);
  const progress = useScrollProgress();
  const reducedMotion = usePrefersReducedMotion();
  const [focusedProject, setFocusedProject] = useState(-1);

  return (
    <div>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <div className="scene-layer" aria-hidden="true">
        <SceneCanvas
          activeId={activeId}
          reducedMotion={reducedMotion}
          focusedProject={focusedProject}
        />
      </div>
      <div className="scrim" aria-hidden="true" />
      <div className="vignette" aria-hidden="true" />

      <Navbar activeId={activeId} progress={progress} />

      <div className="page">
        <main id="main">
          <Hero />
          <About />
          <Practice />
          <Projects onFocusProject={setFocusedProject} />
          <Experience />
          <Testimonials />
          <Contact />
        </main>
        <Footer />
      </div>

      <div className="grain" aria-hidden="true" />
    </div>
  );
}

export default App;
