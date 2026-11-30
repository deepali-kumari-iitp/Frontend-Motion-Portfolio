import { useEffect, useState } from "react";
import { PortfolioScene } from "./components/scene/PortfolioScene";
import { Atmosphere, ProgressBar } from "./components/Chrome";
import { Cursor } from "./components/Cursor";
import { Nav } from "./components/Nav";
import { Intro } from "./components/Intro";
import { SceneHUD } from "./components/SceneHUD";
import { Footer } from "./components/Footer";
import { Hero } from "./components/sections/Hero";
import { Marquee } from "./components/sections/Marquee";
import { About } from "./components/sections/About";
import { Skills } from "./components/sections/Skills";
import { Work } from "./components/sections/Work";
import { Experience } from "./components/sections/Experience";
import { Recognition } from "./components/sections/Recognition";
import { Contact } from "./components/sections/Contact";
import { useSmoothScroll, lenisRef } from "./hooks/useSmoothScroll";
import { CHAMBERS, sceneState } from "./lib/scene-state";

export default function App() {
  const [introDone, setIntroDone] = useState(false);
  const [exploreMode, setExploreMode] = useState(false);

  useSmoothScroll(true);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    sceneState.exploreMode = exploreMode;
  }, [exploreMode]);

  // Hold page scrolling still during opening sequence or full-screen 3D exploration.
  useEffect(() => {
    if (introDone && !exploreMode) {
      document.body.style.overflow = "";
      lenisRef.current?.start();
      return;
    }

    document.body.style.overflow = "hidden";
    lenisRef.current?.stop();
    const retry = window.setTimeout(() => lenisRef.current?.stop(), 120);

    return () => {
      window.clearTimeout(retry);
    };
  }, [introDone, exploreMode]);

  const openExploreFromCurrent = () => {
    const idx = CHAMBERS.findIndex((c) => c.id === sceneState.section);
    sceneState.exploreChamberIndex = idx >= 0 ? idx : 0;
    setExploreMode(true);
  };

  return (
    <>
      <PortfolioScene exploreMode={exploreMode} />
      <Atmosphere />
      <ProgressBar />
      <Cursor />

      <a href="#main" className="skip-link">
        Skip to content
      </a>

      <Nav hidden={exploreMode} />

      <div
        className={`transition-opacity duration-500 ${exploreMode ? "pointer-events-none opacity-0" : "opacity-100"
          }`}
      >
        <main id="main" className="relative z-10">
          <Hero ready={introDone} onExplore3D={openExploreFromCurrent} />
          <Marquee />
          <About />
          <Skills />
          <Work />
          <Experience />
          <Recognition />
          <Contact />
        </main>

        <Footer />
      </div>

      {introDone && (
        <SceneHUD exploreMode={exploreMode} onToggleExplore={setExploreMode} />
      )}

      {!introDone && <Intro onDone={() => setIntroDone(true)} />}
    </>
  );
}
