import { motion } from 'framer-motion';
import { Award, CheckCircle } from 'lucide-react';

const certifications = [
  {
    title: 'Web Development',
    issuer: 'ISO-Recognized Internship',
    status: 'Certified',
    year: '2024'
  },
  {
    title: 'Data Analytics',
    issuer: 'Professional Certification',
    status: 'Certified',
    year: '2023'
  }
];

const Certifications = () => {
  return (
    <section className="relative min-h-[70vh] w-full bg-midnight py-24 px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5"
          >
            <Award size={48} className="text-primary mb-6" />
            <h2 className="text-5xl md:text-7xl font-display font-bold uppercase mb-8 leading-tight">
              Credentials <br /> <span className="text-accent italic">& Proof</span>
            </h2>
            <p className="text-text-muted text-lg font-sans leading-relaxed">
              Certified in Web Development through ISO-recognized internship programs, with hands-on experience in real-world projects and modern frontend technologies.
            </p>
          </motion.div>

          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-6">
            {certifications.map((cert, index) => (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                whileHover={{ scale: 1.05 }}
                className="bg-surface border border-white/5 p-8 rounded-2xl relative overflow-hidden group"
              >
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-30 transition-opacity">
                  <CheckCircle size={80} className="text-accent" />
                </div>
                
                <div className="relative z-10">
                  <span className="text-xs font-mono font-bold text-primary uppercase tracking-[0.3em] mb-4 block">
                    {cert.year}
                  </span>
                  <h3 className="text-2xl font-display font-bold text-white mb-2 uppercase">
                    {cert.title}
                  </h3>
                  <p className="text-text-muted font-sans text-sm mb-6">
                    {cert.issuer}
                  </p>
                  <div className="flex items-center gap-2 text-accent font-sans font-bold text-xs uppercase tracking-widest">
                    <CheckCircle size={14} /> {cert.status}
                  </div>
                </div>

                <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-accent scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500" />
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default Certifications;
