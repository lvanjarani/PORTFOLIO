import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Clock, BookOpen, Construction, Target } from 'lucide-react';

const Now = () => {
  const [time, setTime] = useState(new Date().toLocaleString());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date().toLocaleString());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-[60vh] w-full bg-midnight py-24 px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col md:flex-row items-baseline gap-4 mb-16"
        >
          <h2 className="text-5xl md:text-7xl font-display font-bold uppercase">
            The <span className="text-primary italic">Now</span> Page
          </h2>
          <div className="flex items-center gap-2 text-text-muted font-mono text-sm uppercase tracking-tighter">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            Live Update: {time}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <motion.div
            whileHover={{ y: -10 }}
            className="p-10 bg-surface border border-white/5 rounded-[2rem] space-y-6"
          >
            <Construction size={32} className="text-primary" />
            <h3 className="text-xs font-mono font-bold text-text-muted uppercase tracking-[0.4em]">Currently Building</h3>
            <p className="text-2xl font-display font-bold text-white uppercase leading-tight">
              Traffic <br /> Congestion <br /> Project
            </p>
          </motion.div>

          <motion.div
            whileHover={{ y: -10 }}
            className="p-10 bg-surface border border-white/5 rounded-[2rem] space-y-6"
          >
            <BookOpen size={32} className="text-accent" />
            <h3 className="text-xs font-mono font-bold text-text-muted uppercase tracking-[0.4em]">Currently Reading</h3>
            <p className="text-2xl font-display font-bold text-white uppercase leading-tight">
              Advanced <br /> Data Analyst <br /> Methodologies
            </p>
          </motion.div>

          <motion.div
            whileHover={{ y: -10 }}
            className="p-10 bg-surface border border-white/5 rounded-[2rem] space-y-6"
          >
            <Target size={32} className="text-primary" />
            <h3 className="text-xs font-mono font-bold text-text-muted uppercase tracking-[0.4em]">Currently Dreaming</h3>
            <p className="text-2xl font-display font-bold text-white uppercase leading-tight">
              Landing My <br /> First Role At <br /> A Tech Giant
            </p>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Now;
