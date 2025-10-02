import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingParticles from './components/FloatingParticles';
import CursorTrail from './components/CursorTrail';
import RamBot from './components/RamBot';
import ResumeModal from './components/ResumeModal';
import { ResumeProvider, useResume } from './contexts/ResumeContext';

// App content component that uses the resume context
const AppContent: React.FC = () => {
  const { isModalOpen, closeModal, config } = useResume();

  return (
    <>
      <div className="min-h-screen animated-bg">
        <FloatingParticles />
        <CursorTrail />
        <Header />
        <main>
          <Hero />
          <About />
          <Experience />
          <Projects />
          <Skills />
          <Contact />
        </main>
        <Footer />
        <RamBot />
      </div>
      
      {/* Resume Modal */}
      <ResumeModal
        isOpen={isModalOpen}
        onClose={closeModal}
        config={config}
        showDownloadButton={true}
      />
    </>
  );
};

function App() {
  return (
    <ResumeProvider>
      <AppContent />
    </ResumeProvider>
  );
}

export default App;