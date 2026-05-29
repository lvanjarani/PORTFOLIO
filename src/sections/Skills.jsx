import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

const skills = [
  { name: 'SQL', level: 4, category: 'Languages' },
  { name: 'Power BI', level: 4, category: 'Tools' },
  { name: 'Excel', level: 4, category: 'Tools' },
  { name: 'Python', level: 3, category: 'Languages' },
  { name: 'Problem Solving', level: 5, category: 'Soft Skills' },
  { name: 'Communication', level: 4, category: 'Soft Skills' },
  { name: 'Analytical Thinking', level: 5, category: 'Soft Skills' },
];

const Skills = () => {
  const [hoveredSkill, setHoveredSkill] = useState(null);

  const radius = 150;
  const centerX = 200;
  const centerY = 200;

  const getCoordinates = (index, total, level) => {
    const angle = (Math.PI * 2 * index) / total - Math.PI / 2;
    const r = (level / 5) * radius;
    return {
      x: centerX + r * Math.cos(angle),
      y: centerY + r * Math.sin(angle),
    };
  };

  const points = skills.map((s, i) => {
    const coords = getCoordinates(i, skills.length, s.level);
    return `${coords.x},${coords.y}`;
  }).join(' ');

  const gridPoints = [1, 2, 3, 4, 5].map((level) => {
    return skills.map((_, i) => {
      const coords = getCoordinates(i, skills.length, level);
      return `${coords.x},${coords.y}`;
    }).join(' ');
  });

  return (
    <section className="relative min-h-screen w-full bg-midnight py-24 px-6 md:px-12 lg:px-24 flex flex-col items-center">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-center mb-16"
      >
        <h2 className="text-5xl md:text-7xl font-display font-bold uppercase mb-4">
          My <span className="text-accent">Arsenal</span>
        </h2>
        <p className="text-text-muted text-lg max-w-xl mx-auto font-sans">
          A visualization of my technical proficiency and analytical capabilities.
        </p>
      </motion.div>

      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* Radar Chart */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="relative flex justify-center"
        >
          <svg width="400" height="400" viewBox="0 0 400 400" className="overflow-visible">
            {/* Background Grids */}
            {gridPoints.map((gp, i) => (
              <polygon
                key={i}
                points={gp}
                fill="none"
                stroke="white"
                strokeOpacity="0.05"
                strokeWidth="1"
              />
            ))}
            
            {/* Axis Lines */}
            {skills.map((_, i) => {
              const coords = getCoordinates(i, skills.length, 5);
              return (
                <line
                  key={i}
                  x1={centerX}
                  y1={centerY}
                  x2={coords.x}
                  y2={coords.y}
                  stroke="white"
                  strokeOpacity="0.05"
                  strokeWidth="1"
                />
              );
            })}

            {/* Skill Area */}
            <motion.polygon
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 0.6 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, delay: 0.5 }}
              points={points}
              fill="url(#skillGradient)"
              stroke="#22d3ee"
              strokeWidth="2"
            />
            
            <defs>
              <linearGradient id="skillGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#2563eb" />
                <stop offset="100%" stopColor="#22d3ee" />
              </linearGradient>
            </defs>

            {/* Interaction Points */}
            {skills.map((s, i) => {
              const coords = getCoordinates(i, skills.length, s.level);
              return (
                <g 
                  key={i} 
                  onMouseEnter={() => setHoveredSkill(s)}
                  onMouseLeave={() => setHoveredSkill(null)}
                  className="cursor-pointer group"
                >
                  <circle
                    cx={coords.x}
                    cy={coords.y}
                    r="6"
                    fill={hoveredSkill?.name === s.name ? "#22d3ee" : "#2563eb"}
                    className="transition-colors duration-300"
                  />
                  <text
                    x={getCoordinates(i, skills.length, 5.8).x}
                    y={getCoordinates(i, skills.length, 5.8).y}
                    fill={hoveredSkill?.name === s.name ? "#22d3ee" : "#94a3b8"}
                    fontSize="12"
                    fontWeight="600"
                    textAnchor="middle"
                    className="font-sans uppercase tracking-tighter transition-colors duration-300"
                  >
                    {s.name}
                  </text>
                </g>
              );
            })}
          </svg>

          {/* Hover Reveal Proficiency */}
          {hoveredSkill && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none"
            >
              <p className="text-4xl font-display font-bold text-white">{hoveredSkill.level}/5</p>
              <p className="text-xs uppercase tracking-widest text-accent">{hoveredSkill.category}</p>
            </motion.div>
          )}
        </motion.div>

        {/* Categories List */}
        <div className="space-y-12">
          {['Languages', 'Tools', 'Soft Skills'].map((cat) => (
            <div key={cat}>
              <h3 className="text-sm uppercase tracking-widest text-primary mb-6 font-bold">{cat}</h3>
              <div className="grid grid-cols-2 gap-4">
                {skills.filter(s => s.category === cat).map((s) => (
                  <motion.div
                    key={s.name}
                    whileHover={{ x: 10 }}
                    className="p-4 border border-white/5 bg-surface rounded-lg flex items-center justify-between"
                  >
                    <span className="font-sans font-medium">{s.name}</span>
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map((i) => (
                        <div 
                          key={i} 
                          className={`w-2 h-2 rounded-full ${i <= s.level ? 'bg-accent' : 'bg-white/10'}`} 
                        />
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Skills;
