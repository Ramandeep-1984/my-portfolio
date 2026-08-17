import { useState } from "react";
import LoadingScreen from "./components/LoadingScreen";
import CustomCursor from "./components/CustomCursor";
import ScrollProgress from "./components/ScrollProgress";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Introduction from "./components/Introduction";
import About from "./components/About";
import PersonalStory from "./components/PersonalStory";
import Stats from "./components/Stats";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Hackathons from "./components/Hackathons";
import Certifications from "./components/Certifications";
import Education from "./components/Education";
import CurrentlyLearning from "./components/CurrentlyLearning";
import FutureVision from "./components/FutureVision";
import BeyondCode from "./components/BeyondCode";
import GitHubSection from "./components/GitHubSection";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Terminal from "./components/Terminal";
import CommandPalette from "./components/CommandPalette";
import EasterEgg from "./components/EasterEgg";
import SectionDivider from "./components/SectionDivider";

export default function App() {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="min-h-screen bg-bg-primary text-text-primary">
      <CustomCursor />
      <EasterEgg />
      <CommandPalette />

      {!loaded && <LoadingScreen onComplete={() => setLoaded(true)} />}

      {loaded && (
        <>
          <ScrollProgress />
          <Navbar />

          <main>
            <Hero />
            <Introduction />
            <SectionDivider />
            <About />
            <PersonalStory />
            <SectionDivider />
            <Stats />
            <SectionDivider />
            <Skills />
            <SectionDivider />
            <Projects />
            <SectionDivider />
            <Hackathons />
            <Certifications />
            <SectionDivider />
            <Education />
            <CurrentlyLearning />
            <SectionDivider />
            <FutureVision />
            <BeyondCode />
            <SectionDivider />
            <GitHubSection />
            <SectionDivider />
            <Contact />
          </main>

          <Footer />
          <Terminal />
        </>
      )}
    </div>
  );
}
