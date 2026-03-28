import { motion, useInView } from 'motion/react';
import { useRef, useState } from 'react';
import { ChevronRight } from 'lucide-react';
import nitconLogo from "../../assets/Nitcon.svg"
import financeMinistryLogo from '../../assets/ministryoffinance.svg';
import mohuaLogo from '../../assets/MOHUA.png';
import nudmLogo from '../../assets/Nudm.png';
import upGovLogo from '../../assets/UpSarkar.png';

export function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const experiences = [
    {
      role: 'Manager – Digital Governance',
      organization: 'NITCON Ltd',
      ministry: 'Ministry of Finance, Government of India',
      period: '2023 - Present',
      logo: nitconLogo,
      logoAlt: financeMinistryLogo,
      highlights: [
        'Leading digital governance initiatives for municipal finance and accounting systems',
        'Implementing UPYOG platform modules across multiple states',
        'Developing national guidelines for digital governance frameworks',
        'Managing cross-functional teams for large-scale government digital transformation',
      ],
    },
    {
      role: 'Program Associate',
      organization: 'National Urban Digital Mission (NUDM)',
      ministry: 'Ministry of Housing & Urban Affairs',
      period: '2022 - 2023',
      logo: nudmLogo,
      logoAlt: mohuaLogo,
      highlights: [
        'Contributed to national digital urban governance strategy',
        'Coordinated with state governments on UPYOG platform adoption',
        'Developed policy frameworks for urban digital services',
        'Facilitated capacity building programs for government officials',
      ],
    },
    {
      role: 'Cluster Manager',
      organization: 'Urban Development Department',
      ministry: 'Government of Uttar Pradesh',
      period: '2021 - 2022',
      logo: upGovLogo,
      logoAlt: upGovLogo,
      highlights: [
        'Managed urban development projects across multiple cities',
        'Implemented solid waste management systems',
        'Coordinated with municipal bodies on service delivery improvements',
        'Analyzed and optimized municipal operations and finance',
      ],
    },
    {
      role: 'Cluster Coordinator',
      organization: 'Panchayati Raj Department',
      ministry: 'Government of Uttar Pradesh',
      period: '2020 - 2021',
      logo: upGovLogo,
      logoAlt: upGovLogo,
      highlights: [
        'Coordinated rural governance and development initiatives',
        'Facilitated capacity building for panchayat representatives',
        'Implemented digital solutions for rural service delivery',
        'Monitored and evaluated program effectiveness',
      ],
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
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  };

  return (
    <section
      id="experience"
      ref={ref}
      className="relative min-h-screen flex items-center py-32 bg-background"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="space-y-16"
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="space-y-4">
            <div className="inline-block">
              <span className="text-[#FF9933] text-sm tracking-[0.3em] uppercase">
                Experience
              </span>
              <motion.div
                initial={{ width: 0 }}
                animate={isInView ? { width: '100%' } : { width: 0 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="h-0.5 bg-gradient-to-r from-[#FF9933] to-[#138808]"
              />
            </div>
            <h2 className="text-4xl md:text-6xl" style={{ fontWeight: 700 }}>
              Professional Journey
            </h2>
          </motion.div>

          {/* Timeline */}
          <div className="relative">
            {/* Vertical Line */}
            <motion.div
              initial={{ height: 0 }}
              animate={isInView ? { height: '100%' } : { height: 0 }}
              transition={{ delay: 0.5, duration: 1.5 }}
              className="absolute left-0 md:left-8 top-0 w-0.5 bg-gradient-to-b from-[#FF9933] via-white to-[#138808]"
            />

            <div className="space-y-8 relative">
              {experiences.map((exp, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="relative pl-8 md:pl-24"
                >
                  {/* Timeline Dot */}
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={isInView ? { scale: 1 } : { scale: 0 }}
                    transition={{ delay: 0.5 + index * 0.2, duration: 0.5 }}
                    className="absolute left-[-6px] md:left-[26px] top-8 w-4 h-4 bg-[#FF9933] rounded-full border-4 border-background"
                  />

                  {/* Experience Card */}
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    onClick={() => setExpandedIndex(expandedIndex === index ? null : index)}
                    className="bg-card border border-border rounded-lg p-8 cursor-pointer hover:border-[#FF9933]/50 transition-all duration-300"
                  >
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
                      {/* Left: Content */}
                      <div className="flex-1 space-y-3">
                        <div className="flex items-center gap-4 flex-wrap">
                          <h3 className="text-2xl text-foreground" style={{ fontWeight: 600 }}>
                            {exp.role}
                          </h3>
                          <span className="px-3 py-1 bg-[#FF9933]/10 text-[#FF9933] text-sm rounded-full">
                            {exp.period}
                          </span>
                        </div>
                        <div className="space-y-1">
                          <p className="text-lg text-card-foreground">{exp.organization}</p>
                          <p className="text-sm text-muted-foreground">{exp.ministry}</p>
                        </div>

                        {/* Expanded Highlights */}
                        <motion.div
                          initial={false}
                          animate={{
                            height: expandedIndex === index ? 'auto' : 0,
                            opacity: expandedIndex === index ? 1 : 0,
                          }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden"
                        >
                          <ul className="space-y-2 pt-4 mt-4 border-t border-border">
                            {exp.highlights.map((highlight, idx) => (
                              <li key={idx} className="flex items-start gap-3 text-muted-foreground">
                                <ChevronRight className="text-[#FF9933] mt-1 flex-shrink-0" size={16} />
                                <span>{highlight}</span>
                              </li>
                            ))}
                          </ul>
                        </motion.div>

                        <motion.button
                          className="flex items-center gap-2 text-[#FF9933] text-sm mt-4 hover:gap-3 transition-all"
                          style={{ fontWeight: 500 }}
                        >
                          {expandedIndex === index ? 'Show Less' : 'View Details'}
                          <ChevronRight
                            size={16}
                            className={`transition-transform ${
                              expandedIndex === index ? 'rotate-90' : ''
                            }`}
                          />
                        </motion.button>
                      </div>

                      {/* Right: Logos */}
                      <div className="flex md:flex-col items-center gap-4">
                        <div className="bg-accent p-4 rounded-lg border border-border">
                          <img
                            src={exp.logo}
                            alt={exp.organization}
                            className="w-20 h-20 object-contain"
                          />
                        </div>
                        {exp.logoAlt && (
                          <div className="bg-accent p-4 rounded-lg border border-border">
                            <img
                              src={exp.logoAlt}
                              alt={exp.ministry}
                              className="w-20 h-20 object-contain"
                            />
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}