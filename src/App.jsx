/**
 * 🎨 DESIGN TOUR: Likhitha Vanjarani Portfolio
 * -------------------------------------------
 * This portfolio follows a "Swiss Modernist" archetype—focusing on stark typography, 
 * asymmetric grids, and an analytical "Midnight Blue" color palette.
 * 
 * 🚀 KEY FEATURES:
 * - SMOOTH SCROLL: Lenis is used for that cinematic, high-end feel.
 * - MOTION: Framer Motion handles the entrance animations (fade-and-rise), 
 *   while GSAP powers the more complex geometric SVG rotations in the Hero.
 * - DATA ANALYST VIBE: The "Arsenal" section uses a custom radar chart, 
 *   and the "Now" page includes live-updating timestamps to show precision.
 * - EASTER EGG: Double-click the footer text for a hidden analytical insight.
 */

import { useEffect, useState } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';
import Layout from './components/Layout';
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import Experience from './sections/Experience';
import Edges from './sections/Edges';
import Certifications from './sections/Certifications';
import Now from './sections/Now';
import Contact from './sections/Contact';

const CustomCursor = () => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 700 };
  const cursorX = useSpring(mouseX, springConfig);
  const cursorY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const moveMouse = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener('mousemove', moveMouse);
    return () => window.removeEventListener('mousemove', moveMouse);
  }, [mouseX, mouseY]);

  return (
    <motion.div
      className="fixed top-0 left-0 w-8 h-8 border-2 border-accent rounded-full pointer-events-none z-[9999] mix-blend-difference hidden md:block"
      style={{
        x: cursorX,
        y: cursorY,
        translateX: '-50%',
        translateY: '-50%',
      }}
    />
  );
};

const EasterEgg = () => {
  const [active, setActive] = useState(false);
  
  // Konami code or secret sequence could go here, 
  // but for now, let's use a hidden hover on the footer text
  return (
    <div 
      className="fixed bottom-4 right-4 z-50 cursor-help opacity-0 hover:opacity-100 transition-opacity"
      onDoubleClick={() => setActive(true)}
    >
      <p className="text-[10px] text-accent font-mono uppercase tracking-[0.2em]">Hidden Insight</p>
      {active && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          className="absolute bottom-10 right-0 bg-primary p-4 rounded-xl w-64 shadow-2xl border border-white/20"
        >
          <p className="text-white text-xs font-sans leading-relaxed">
            "The goal isn't just to find patterns in data, but to find the truth behind the noise." 📊
          </p>
          <button onClick={() => setActive(false)} className="mt-2 text-[10px] underline">Close</button>
        </motion.div>
      )}
    </div>
  );
};

function App() {
  return (
    <Layout>
      <CustomCursor />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Edges />
      <Certifications />
      <Now />
      <Contact />
      <EasterEgg />
    </Layout>
  );
}

export default App;
