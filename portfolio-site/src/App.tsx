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

function App() {
  return (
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
  );
}

export default App;