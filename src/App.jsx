import React, { useEffect, useState } from 'react';
import Loader from './components/Loader.jsx';
import Nav from './components/Nav.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Hobbies from './components/Hobbies.jsx';
import Work from './components/Work.jsx';
import Experience from './components/Experience.jsx';
import Skills from './components/Skills.jsx';
import Services from './components/Services.jsx';
import Education from './components/Education.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import ToTopButton from './components/ToTopButton.jsx';

export default function App() {
  const [heroStart, setHeroStart] = useState(false);

  useEffect(() => {
    document.body.style.overflow = heroStart ? '' : 'hidden';
  }, [heroStart]);

  return (
    <div className="bg-bg text-ink font-sans leading-[1.65] relative min-h-screen overflow-x-hidden">
      <div className="fixed inset-0 pointer-events-none z-[150] scanlines-bg" />
      <Loader onDone={() => setHeroStart(true)} />
      <Nav />
      <main className="max-w-[1120px] mx-auto px-8 max-md:px-5">
        <Hero start={heroStart} />
        <About />
        <Hobbies />
        <Work />
        <Experience />
        <Skills />
        <Services />
        <Education />
        <Contact />
      </main>
      <Footer />
      <ToTopButton />
    </div>
  );
}
