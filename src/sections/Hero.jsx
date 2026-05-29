import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';

const Hero = () => {
  const avatarRef = useRef(null);
  const gridRef = useRef(null);

  useEffect(() => {
    // GSAP animation for the abstract avatar
    if (avatarRef.current) {
      gsap.to(avatarRef.current.querySelectorAll('rect, circle, path'), {
        duration: 4,
        rotation: 360,
        repeat: -1,
        ease: "none",
        transformOrigin: "center center",
        stagger: {
          each: 0.5,
          from: "random"
        }
      });
    }

    // Grid distortion effect
    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;
      const xPos = (clientX / window.innerWidth - 0.5) * 20;
      const yPos = (clientY / window.innerHeight - 0.5) * 20;
      
      gsap.to(gridRef.current, {
        duration: 0.5,
        x: xPos,
        y: yPos,
        ease: "power2.out"
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden px-6">
      {/* Background Grid */}
      <div 
        ref={gridRef}
        className="absolute inset-0 z-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(to right, #2563eb 1px, transparent 1px), 
                           linear-gradient(to bottom, #2563eb 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }}
      />

      {/* Content */}
      <div className="z-10 text-center flex flex-col items-center">
        {/* Custom SVG Avatar - The Analyst */}
        <motion.div 
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12"
        >
          <svg 
            ref={avatarRef}
            width="200" 
            height="200" 
            viewBox="0 0 200 200" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg"
            className="drop-shadow-[0_0_15px_rgba(34,211,238,0.5)]"
          >
            {/* Geometric Analytical Elements */}
            <rect x="40" y="40" width="120" height="120" stroke="#2563eb" strokeWidth="1" strokeDasharray="4 4" />
            <circle cx="100" cy="100" r="60" stroke="#22d3ee" strokeWidth="2" />
            <path d="M40 100H160" stroke="#2563eb" strokeWidth="0.5" />
            <path d="M100 40V160" stroke="#2563eb" strokeWidth="0.5" />
            <rect x="85" y="85" width="30" height="30" fill="#22d3ee" fillOpacity="0.2" stroke="#22d3ee" strokeWidth="1" />
            <path d="M70 70L130 130" stroke="#22d3ee" strokeWidth="1" />
            <path d="M130 70L70 130" stroke="#22d3ee" strokeWidth="1" />
          </svg>
        </motion.div>

        <motion.h1 
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="text-6xl md:text-8xl lg:text-9xl font-display font-bold uppercase tracking-tighter leading-none text-white mb-6"
        >
          Likhitha <br /> <span className="text-primary">Vanjarani</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="max-w-2xl"
        >
          <p className="text-xl md:text-2xl text-accent font-sans font-medium mb-2 uppercase tracking-widest">
            Career-Focused Junior Analyst
          </p>
          <p className="text-text-muted text-lg font-sans">
            Transforming Data into Meaningful Insights
          </p>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ 
          duration: 1, 
          delay: 2, 
          repeat: Infinity, 
          repeatType: "reverse" 
        }}
        className="absolute bottom-10 z-10 flex flex-col items-center"
      >
        <div className="w-[1px] h-12 bg-accent mb-2" />
        <ChevronDown size={24} className="text-accent" />
      </motion.div>
    </section>
  );
};

export default Hero;
