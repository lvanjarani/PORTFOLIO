import { motion } from 'framer-motion';
import { Mail, Phone, Download, ArrowUpRight } from 'lucide-react';

const GithubIcon = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
);

const LinkedinIcon = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const Contact = () => {
  return (
    <section className="relative min-h-screen w-full bg-midnight py-24 px-6 md:px-12 lg:px-24 flex flex-col justify-between">
      
      <div className="max-w-7xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center md:text-left mb-32"
        >
          <h2 className="text-6xl md:text-9xl font-display font-bold uppercase tracking-tighter leading-none text-white mb-12">
            Let's Build <br /> <span className="text-primary italic">Something</span>
          </h2>
          
          <div className="flex flex-col md:flex-row gap-12 md:gap-24 items-center">
            <motion.a 
              href="mailto:likhithavanjarani121@gmail.com"
              whileHover={{ scale: 1.05 }}
              className="text-2xl md:text-4xl font-display font-bold text-accent border-b-2 border-accent/20 pb-2 flex items-center gap-4 group"
            >
              likhithavanjarani121@gmail.com
              <ArrowUpRight className="group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform duration-300" />
            </motion.a>

            <div className="flex gap-8">
              <a href="https://www.linkedin.com/in/likhitha-vanjarani-04l40287/" target="_blank" rel="noreferrer" className="text-white hover:text-primary transition-colors">
                <LinkedinIcon size={32} />
              </a>
              <a href="https://github.com/lvanjarani" target="_blank" rel="noreferrer" className="text-white hover:text-accent transition-colors">
                <GithubIcon size={32} />
              </a>
              <a href="tel:7780362759" className="text-white hover:text-primary transition-colors">
                <Phone size={32} />
              </a>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-end">
          <div className="space-y-8">
            <p className="text-text-muted text-xl font-sans max-w-md">
              Currently open for Junior Data Analyst roles at <span className="text-white font-bold">Infosys, TCS, or Wipro</span>. Let's talk data.
            </p>
            
            {/* Custom SVG Resume Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group relative flex items-center gap-4 px-8 py-4 bg-primary text-white font-display font-bold uppercase tracking-widest rounded-full overflow-hidden"
            >
              <span className="relative z-10">Download Resume</span>
              <Download size={20} className="relative z-10" />
              <div className="absolute inset-0 bg-accent translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              <svg className="absolute inset-0 w-full h-full opacity-20 pointer-events-none">
                <pattern id="btnPattern" x="0" y="0" width="10" height="10" patternUnits="userSpaceOnUse">
                  <path d="M 10 0 L 0 0 0 10" fill="none" stroke="white" strokeWidth="0.5"/>
                </pattern>
                <rect width="100%" height="100%" fill="url(#btnPattern)" />
              </svg>
            </motion.button>
          </div>

          <div className="text-right">
            <p className="text-xs font-mono text-white/20 uppercase tracking-[1em]">
              Designed & Built by Likhitha © 2024
            </p>
          </div>
        </div>
      </div>

    </section>
  );
};

export default Contact;
