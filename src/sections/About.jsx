import { motion } from 'framer-motion';

const About = () => {
  return (
    <section className="relative min-h-screen w-full bg-midnight py-24 px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24">
        
        {/* Left: Headline & Story (Magazine Style) */}
        <div className="lg:col-span-8">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl md:text-7xl font-display font-bold uppercase mb-12 leading-tight">
              My <span className="text-primary italic">Origin</span> <br /> Story
            </h2>
            
            <div className="space-y-8 text-lg md:text-xl text-text-muted font-sans leading-relaxed">
              <p className="first-letter:text-6xl first-letter:font-bold first-letter:text-primary first-letter:mr-3 first-letter:float-left">
                My interest in analytics started from curiosity about how businesses make decisions using data. During my B.Tech journey, I became passionate about identifying patterns, solving problems, and presenting meaningful insights through technology and analysis.
              </p>
              <p>
                I chose this field because it allows me to combine logic, creativity, and continuous learning while contributing to smarter and more efficient decision-making processes. Every dataset tells a story, and I see myself as the translator who turns those numbers into actionable strategies.
              </p>
            </div>
          </motion.div>

          {/* SVG Timeline */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-16 bg-surface p-8 rounded-2xl border border-white/5"
          >
            <h3 className="text-2xl font-display font-semibold mb-8 uppercase tracking-wider text-accent">Personal Journey</h3>
            <svg width="100%" height="150" viewBox="0 0 800 150" fill="none" xmlns="http://www.w3.org/2000/svg">
              <line x1="50" y1="75" x2="750" y2="75" stroke="#2563eb" strokeWidth="2" strokeDasharray="8 8" />
              
              {/* Point 1 */}
              <circle cx="100" cy="75" r="10" fill="#22d3ee" className="animate-pulse" />
              <text x="100" y="110" fill="#f8fafc" fontFamily="Inter" fontSize="14" textAnchor="middle">Curiosity</text>
              <text x="100" y="50" fill="#94a3b8" fontFamily="Inter" fontSize="12" textAnchor="middle">2021</text>

              {/* Point 2 */}
              <circle cx="400" cy="75" r="10" fill="#2563eb" />
              <text x="400" y="110" fill="#f8fafc" fontFamily="Inter" fontSize="14" textAnchor="middle">B.Tech Discovery</text>
              <text x="400" y="50" fill="#94a3b8" fontFamily="Inter" fontSize="12" textAnchor="middle">2023</text>

              {/* Point 3 */}
              <circle cx="700" cy="75" r="10" fill="#22d3ee" />
              <text x="700" y="110" fill="#f8fafc" fontFamily="Inter" fontSize="14" textAnchor="middle">Data Passion</text>
              <text x="700" y="50" fill="#94a3b8" fontFamily="Inter" fontSize="12" textAnchor="middle">2024</text>
            </svg>
          </motion.div>
        </div>

        {/* Right: Quick Facts Sidebar */}
        <div className="lg:col-span-4">
          <motion.aside
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="sticky top-24 space-y-12"
          >
            <div className="bg-primary/10 border-l-4 border-primary p-8 space-y-8">
              <h3 className="text-xl font-display font-bold uppercase tracking-widest text-primary">Quick Facts</h3>
              
              <div className="space-y-6">
                <div>
                  <p className="text-xs uppercase tracking-widest text-text-muted mb-1">Year I started coding</p>
                  <p className="text-xl font-sans font-bold">2024</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-text-muted mb-1">Languages I think in</p>
                  <p className="text-xl font-sans font-bold">English, Telugu, SQL Logic</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-text-muted mb-1">Currently learning</p>
                  <p className="text-xl font-sans font-bold text-accent">Power BI, Advanced SQL</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-text-muted mb-1">Based in</p>
                  <p className="text-xl font-sans font-bold">Andhra Pradesh, India</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-text-muted mb-1">Hobbies</p>
                  <p className="text-xl font-sans font-bold">Cooking, Pencil Art</p>
                </div>
              </div>
            </div>

            <div className="p-8 border border-white/5 bg-surface rounded-xl">
              <p className="text-lg italic font-sans text-text-muted">
                "Consistency and continuous learning create extraordinary results over time."
              </p>
            </div>
          </motion.aside>
        </div>

      </div>
    </section>
  );
};

export default About;
