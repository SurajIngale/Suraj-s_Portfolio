import { useTheme } from './hooks/useTheme';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Hero } from './sections/Hero';
import { Presentation } from './sections/Presentation';
import { RobotShowcase } from './sections/RobotShowcase';
import { Features } from './sections/Features';
import { HowItWorks } from './sections/HowItWorks';
import { Pricing } from './sections/Pricing';
import { Download } from './sections/Download';
import { BootIntro } from './components/BootIntro';
import { ProblemSolution } from './sections/ProblemSolution';
import { FutureEnhancements } from './sections/FutureEnhancements';
import { BusinessModel } from './sections/BusinessModel';
import { useState } from 'react';

function App() {
  const { theme, toggleTheme } = useTheme();
  const [showIntro, setShowIntro] = useState(true);

  return (
    <div className="min-h-screen bg-white dark:bg-slate-900 transition-colors">
      {showIntro && <BootIntro onComplete={() => setShowIntro(false)} />}
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <main>
        <Hero />
        <RobotShowcase />
        <Presentation />
        <BusinessModel />
        <ProblemSolution />
        <FutureEnhancements />
        <Features />
        <HowItWorks />
        <Pricing />
        <Download />
      </main>
      <Footer />
    </div>
  );
}

export default App;
