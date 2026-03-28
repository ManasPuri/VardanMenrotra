import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import { Award, GraduationCap } from 'lucide-react';
import idcLogo from '../../assets/IDC.png';

export function Certifications() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const certifications = [
    {
      title: 'UNFCCC Climate Change Certification',
      issuer: 'United Nations Framework Convention on Climate Change',
      year: '2023',
      category: 'Climate & Environment',
    },
    {
      title: 'UN Staff College Certification',
      issuer: 'United Nations System Staff College',
      year: '2023',
      category: 'International Development',
    },
    {
      title: 'NISM Certification',
      issuer: 'National Institute of Securities Markets',
      year: '2022',
      category: 'Finance & Markets',
    },
    {
      title: 'Advanced GovTech Training',
      issuer: 'Indian Development Center',
      year: '2022',
      category: 'Digital Governance',
      logo: idcLogo,
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  return (
    <section
      id="certifications"
      ref={ref}
      className="relative min-h-screen flex items-center py-32 bg-card"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="space-y-16"
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="space-y-4 text-center">
            <div className="inline-block">
              <span className="text-[#FF9933] text-sm tracking-[0.3em] uppercase">
                Recognition
              </span>
              <motion.div
                initial={{ width: 0 }}
                animate={isInView ? { width: '100%' } : { width: 0 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="h-0.5 bg-gradient-to-r from-[#FF9933] to-[#138808]"
              />
            </div>
            <h2 className="text-4xl md:text-6xl" style={{ fontWeight: 700 }}>
              Certifications & Training
            </h2>
          </motion.div>

          {/* Certifications Grid */}
          <div className="grid md:grid-cols-2 gap-6">
            {certifications.map((cert, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-card border border-border rounded-lg p-8 hover:border-[#FF9933]/50 transition-all duration-300"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    {cert.logo ? (
                      <img src={cert.logo} alt={cert.issuer} className="w-12 h-12 object-contain" />
                    ) : (
                      <div className="p-2 bg-[#FF9933]/10 rounded-lg">
                        <Award className="text-[#FF9933]" size={24} />
                      </div>
                    )}
                  </div>
                  <span className="px-3 py-1 bg-[#FF9933]/10 text-[#FF9933] text-sm rounded-full">
                    {cert.year}
                  </span>
                </div>

                <h3 className="text-xl text-foreground mb-2" style={{ fontWeight: 600 }}>
                  {cert.title}
                </h3>
                <p className="text-muted-foreground mb-3">{cert.issuer}</p>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <GraduationCap size={16} />
                  <span>{cert.category}</span>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Additional Training Info */}
          <motion.div
            variants={itemVariants}
            className="bg-accent border border-border rounded-lg p-8 text-center"
          >
            <h3 className="text-2xl mb-4 text-[#FF9933]" style={{ fontWeight: 600 }}>
              Continuous Professional Development
            </h3>
            <p className="text-card-foreground max-w-3xl mx-auto leading-relaxed">
              Committed to staying at the forefront of digital governance, public policy, and
              government technology through ongoing professional development, international
              certifications, and engagement with leading institutions in the field.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}