import { motion } from 'framer-motion';

const experiences = [
  {
    company: 'VANGROVE',
    role: 'Web Development Intern',
    period: '2024',
    description: 'Worked on modern frontend technologies and real-world web projects focusing on user experience and responsive design.',
    skills: ['React', 'JavaScript', 'Tailwind']
  },
  {
    company: 'TECHNOHACKS',
    role: 'Data Analyst Intern',
    period: '2023 - 2024',
    description: 'Developed analytical models and dashboards to visualize complex datasets and drive decision-making processes.',
    skills: ['SQL', 'Power BI', 'Excel']
  }
];

const Experience = () => {
  return (
    <section className="relative min-h-screen w-full bg-midnight py-24 px-6 md:px-12 lg:px-24">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-7xl font-display font-bold uppercase mb-4">
            Journey <span className="text-accent">Log</span>
          </h2>
          <p className="text-text-muted text-lg font-sans uppercase tracking-widest">
            Experience & Learning
          </p>
        </motion.div>

        <div className="relative border-l-2 border-primary/20 ml-4 md:ml-8 space-y-24">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="relative pl-12"
            >
              {/* Timeline Marker */}
              <div className="absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-primary border-4 border-midnight shadow-[0_0_10px_rgba(37,99,235,0.8)]" />
              
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                <h3 className="text-3xl font-display font-bold text-white">{exp.company}</h3>
                <span className="text-accent font-mono font-bold tracking-widest">{exp.period}</span>
              </div>
              
              <p className="text-xl font-sans font-medium text-primary mb-6 uppercase tracking-wider">{exp.role}</p>
              
              <p className="text-text-muted text-lg font-sans leading-relaxed mb-8">
                {exp.description}
              </p>

              <div className="flex flex-wrap gap-3">
                {exp.skills.map(skill => (
                  <span key={skill} className="px-4 py-2 bg-surface border border-white/5 rounded-lg text-sm font-sans font-bold text-white uppercase tracking-tighter">
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
