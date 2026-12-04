import { MotionConfig } from 'motion/react';
import { About } from './components/About';
import { Activities } from './components/Activities';
import { Certifications } from './components/Certifications';
import { Contact } from './components/Contact';
import { CoreBrains } from './components/CoreBrains';
import { Education } from './components/Education';
import { Experience } from './components/Experience';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F4F6FA] text-[#172130]">
        {/* Skip to Main Content link for keyboard navigation */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-[#0A1324] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>

        <Navbar />

        <main id="main-content">
          <Hero />
          <About />
          <Experience />
          <Skills />
          <Projects />
          <Certifications />
          <Education />
          <CoreBrains />
          <Activities />
          <Contact />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
