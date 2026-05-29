import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const traits = [
  {
    name: 'COMMUNICATION',
    description: 'Bridging technical data with business logic through clear storytelling.',
    illustration: (
      <svg viewBox="0 0 100 100" className="w-20 h-20">
        <motion.path 
          d="M20 50 Q50 20 80 50 T140 50" 
          stroke="#22d3ee" strokeWidth="2" fill="none"
          animate={{ strokeDashoffset: [0, 100] }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          style={{ strokeDasharray: "10 5" }}
        />
        <circle cx="20" cy="50" r="4" fill="#2563eb" />
        <circle cx="80" cy="50" r="4" fill="#22d3ee" />
      </svg>
    )
  },
  {
    name: 'TIME-MANAGEMENT',
    description: 'Disciplined approach to deadlines and project milestones.',
    illustration: (
      <svg viewBox="0 0 100 100" className="w-20 h-20">
        <circle cx="50" cy="50" r="30" stroke="#2563eb" strokeWidth="2" fill="none" />
        <motion.line 
          x1="50" y1="50" x2="50" y2="30" stroke="#22d3ee" strokeWidth="3" strokeLinecap="round"
          animate={{ rotate: 360 }}
          transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
          style={{ originX: "50px", originY: "50px" }}
        />
        <motion.line 
          x1="50" y1="50" x2="65" y2="50" stroke="#2563eb" strokeWidth="2" strokeLinecap="round"
          animate={{ rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          style={{ originX: "50px", originY: "50px" }}
        />
      </svg>
    )
  },
  {
    name: 'ACTIVE LEARNING',
    description: 'Continuous growth mindset, always exploring new analytical tools.',
    illustration: (
      <svg viewBox="0 0 100 100" className="w-20 h-20">
        <motion.rect 
          x="30" y="30" width="40" height="40" stroke="#22d3ee" strokeWidth="2" fill="none"
          animate={{ rotate: 180, scale: [1, 1.2, 1] }}
          transition={{ duration: 3, repeat: Infinity }}
        />
        <motion.circle 
          cx="50" cy="50" r="10" fill="#2563eb"
          animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </svg>
    )
  }
];

const Edges = () => {
  return (
    <section className="relative min-h-screen w-full bg-midnight py-24 px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto space-y-32">
        
        {/* Intra-Personal: Traits */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl md:text-7xl font-display font-bold uppercase mb-4">
              Human <span className="text-primary italic">Edge</span>
            </h2>
            <p className="text-text-muted text-lg font-sans uppercase tracking-widest">
              Beyond Technicality
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {traits.map((trait, index) => (
              <motion.div
                key={trait.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className="bg-surface border border-white/5 p-10 rounded-3xl flex flex-col items-center text-center group hover:border-primary/30 transition-colors duration-500"
              >
                <div className="mb-8">
                  {trait.illustration}
                </div>
                <h3 className="text-2xl font-display font-bold text-white mb-4 uppercase tracking-tighter group-hover:text-accent transition-colors duration-300">
                  {trait.name}
                </h3>
                <p className="text-text-muted font-sans leading-relaxed">
                  {trait.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Inter-Personal: Testimonials */}
        <div className="bg-primary/5 rounded-[4rem] p-12 md:p-24 border border-primary/10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <Quote size={64} className="text-accent mb-8 opacity-50" />
              <h2 className="text-4xl md:text-6xl font-display font-bold uppercase mb-8 leading-tight">
                Collaboration <br /> <span className="text-primary italic">& Impact</span>
              </h2>
            </motion.div>

            <div className="space-y-12">
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative"
              >
                <p className="text-xl md:text-2xl font-sans italic text-white/90 leading-relaxed mb-6">
                  "Brings a thoughtful and analytical approach to every task while maintaining excellent collaboration within the team."
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-[1px] bg-accent" />
                  <p className="text-accent font-sans font-bold uppercase tracking-widest text-sm">Team Perspective</p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="relative"
              >
                <p className="text-xl md:text-2xl font-sans italic text-white/90 leading-relaxed mb-6">
                  "A creative problem solver with strong communication skills and a continuous learning mindset."
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-[1px] bg-primary" />
                  <p className="text-primary font-sans font-bold uppercase tracking-widest text-sm">— Team Lead</p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Edges;
