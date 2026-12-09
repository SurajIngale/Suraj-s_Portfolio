import { MotionConfig } from 'framer-motion';
import { useTheme } from './hooks/useTheme';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Hero } from './sections/Hero';
import { Highlights } from './sections/Highlights';
import { About } from './sections/About';
import { Projects } from './sections/Projects';
import { Experience } from './sections/Experience';
import { Skills } from './sections/Skills';
import { Workflow } from './sections/Workflow';
import { EngineeringHighlights } from './sections/EngineeringHighlights';
import { CurrentlyExploring } from './sections/CurrentlyExploring';
import { Education } from './sections/Education';
import { Contact } from './sections/Contact';

function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-canvas text-ink">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-xl focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white dark:focus:text-slate-950"
      >
        Skip to main content
      </a>

      <Navbar theme={theme} onToggleTheme={toggleTheme} />

      <main id="main-content">
        <Hero />
        <Highlights />
        <About />
        <Projects />
        <Experience />
        <Skills />
        <Workflow theme={theme} />
        <EngineeringHighlights />
        <CurrentlyExploring />
        <Education />
        <Contact />
      </main>

      <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
