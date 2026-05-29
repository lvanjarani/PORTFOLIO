import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

const GithubIcon = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
);

const projects = [
  {
    title: 'WEATHER APP',
    subtitle: 'Real-Time Weather Analytics Dashboard',
    tech: ['HTML', 'CSS', 'JS'],
    live: 'https://stackblitz.com/github/lvanjarani/PROJECT-WEATHER',
    code: 'https://github.com/lvanjarani/PROJECT-WEATHER.git',
    color: '#2563eb',
    illustration: (
      <svg viewBox="0 0 200 200" className="w-full h-full">
        <circle cx="100" cy="80" r="30" fill="#fbbf24" fillOpacity="0.2" className="animate-pulse" />
        <path d="M60 120 Q100 80 140 120" stroke="#2563eb" strokeWidth="4" fill="none" />
        <path d="M50 140 Q100 100 150 140" stroke="#22d3ee" strokeWidth="4" fill="none" />
        <circle cx="80" cy="140" r="3" fill="#fff" />
        <circle cx="120" cy="145" r="3" fill="#fff" />
        <circle cx="100" cy="155" r="3" fill="#fff" />
      </svg>
    )
  },
  {
    title: 'COUNT DOWN TIMER',
    subtitle: 'Minimal Productivity Timer',
    tech: ['HTML', 'CSS'],
    live: 'https://stackblitz.com/github/lvanjarani/COUNT-DOWN-TIMER',
    code: 'https://github.com/lvanjarani/COUNT-DOWN-TIMER.git',
    color: '#22d3ee',
    illustration: (
      <svg viewBox="0 0 200 200" className="w-full h-full">
        <circle cx="100" cy="100" r="70" stroke="#22d3ee" strokeWidth="2" strokeDasharray="10 5" />
        <motion.line 
          x1="100" y1="100" x2="100" y2="40" 
          stroke="#2563eb" strokeWidth="4" strokeLinecap="round"
          animate={{ rotate: 360 }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          style={{ originX: "100px", originY: "100px" }}
        />
        <motion.line 
          x1="100" y1="100" x2="150" y2="100" 
          stroke="#22d3ee" strokeWidth="2" strokeLinecap="round"
          animate={{ rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          style={{ originX: "100px", originY: "100px" }}
        />
        <circle cx="100" cy="100" r="5" fill="#fff" />
      </svg>
    )
  }
];

const Projects = () => {
  return (
    <section className="relative min-h-screen w-full bg-midnight py-24 px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <h2 className="text-5xl md:text-7xl font-display font-bold uppercase mb-4">
            Selected <span className="text-primary italic">Works</span>
          </h2>
          <p className="text-text-muted text-lg max-w-xl font-sans uppercase tracking-widest">
            What I've Built
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              whileHover={{ y: -10 }}
              className="group relative bg-surface border border-white/5 p-8 rounded-3xl overflow-hidden"
            >
              {/* Background Illustration */}
              <div className="absolute top-0 right-0 w-64 h-64 opacity-10 group-hover:opacity-20 transition-opacity duration-500 -mr-16 -mt-16">
                {project.illustration}
              </div>

              <div className="relative z-10">
                <div className="mb-8">
                  <h3 className="text-3xl font-display font-bold text-white mb-2">{project.title}</h3>
                  <p className="text-accent font-sans font-medium">{project.subtitle}</p>
                </div>

                <div className="flex flex-wrap gap-2 mb-12">
                  {project.tech.map(t => (
                    <span key={t} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs font-mono text-text-muted uppercase">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex gap-6">
                  <a 
                    href={project.live} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-white hover:text-accent transition-colors duration-300 font-sans font-bold uppercase text-sm tracking-widest"
                  >
                    Live <ExternalLink size={16} />
                  </a>
                  <a 
                    href={project.code} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-white hover:text-primary transition-colors duration-300 font-sans font-bold uppercase text-sm tracking-widest"
                  >
                    Code <GithubIcon size={16} />
                  </a>
                </div>
              </div>

              {/* Hover Decoration */}
              <div 
                className="absolute bottom-0 left-0 h-1 w-0 group-hover:w-full transition-all duration-500"
                style={{ backgroundColor: project.color }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
