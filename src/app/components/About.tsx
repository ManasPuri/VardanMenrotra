import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import { Building2, Users, Lightbulb } from 'lucide-react';

export function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  };

  const pillars = [
    {
      icon: Building2,
      title: 'Policy + Technology Bridge',
      description: 'Integrating government policy frameworks with cutting-edge digital platforms to drive systemic reform.',
    },
    {
      icon: Users,
      title: 'National-Level Impact',
      description: 'Working across 15+ states and union territories, collaborating with key ministries on transformative initiatives.',
    },
    {
      icon: Lightbulb,
      title: 'Systems Thinking',
      description: 'Designing and implementing comprehensive digital governance solutions for complex urban and municipal challenges.',
    },
  ];

  return (
    <section
      id="about"
      ref={ref}
      className="relative py-24 overflow-hidden bg-card"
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
                About
              </span>
              <motion.div
                initial={{ width: 0 }}
                animate={isInView ? { width: '100%' } : { width: 0 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="h-0.5 bg-gradient-to-r from-[#FF9933] via-white to-[#138808]"
              />
            </div>
            <h2 className="text-4xl md:text-6xl" style={{ fontWeight: 700 }}>
              Digital Governance Leader
            </h2>
          </motion.div>

          {/* About Content */}
          <motion.div variants={itemVariants} className="grid md:grid-cols-2 gap-12 items-start">
            <div className="space-y-6">
              <p className="text-xl text-card-foreground leading-relaxed">
                Vardan Mehrotra is a seasoned GovTech professional specializing in digital governance, 
                municipal finance, and public sector transformation at scale.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                With extensive experience across multiple government ministries including the Ministry of Finance, 
                Ministry of Housing and Urban Affairs, and state-level departments, Vardan has led the implementation 
                of critical digital platforms and policy frameworks that serve millions of citizens.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                His work spans the entire spectrum of urban governance—from solid waste management systems 
                to municipal accounting platforms—with a focus on building sustainable, scalable solutions 
                for India's rapidly evolving digital governance landscape.
              </p>
            </div>

            <div className="space-y-8">
              <div className="bg-accent border border-[#FF9933]/20 p-8 rounded-lg">
                <h3 className="text-xl mb-4 text-[#FF9933]" style={{ fontWeight: 600 }}>
                  Core Expertise
                </h3>
                <ul className="space-y-3 text-card-foreground">
                  <li className="flex items-start gap-3">
                    <span className="text-[#FF9933] mt-1">•</span>
                    <span>GovTech Platform Implementation (UPYOG)</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[#FF9933] mt-1">•</span>
                    <span>Municipal Finance & Accounting Systems</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[#FF9933] mt-1">•</span>
                    <span>Urban Services (SWM, Water, FSM)</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[#FF9933] mt-1">•</span>
                    <span>National Policy Framework Development</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[#FF9933] mt-1">•</span>
                    <span>Capacity Building & Government Training</span>
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>

          {/* Three Pillars */}
          <motion.div variants={itemVariants} className="grid md:grid-cols-3 gap-8 pt-8">
            {pillars.map((pillar, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -10, transition: { duration: 0.3 } }}
                className="bg-accent/50 border border-border p-8 rounded-lg backdrop-blur-sm hover:border-[#FF9933]/50 transition-colors duration-300"
              >
                <pillar.icon className="text-[#FF9933] mb-4" size={40} strokeWidth={1.5} />
                <h4 className="text-xl mb-3" style={{ fontWeight: 600 }}>
                  {pillar.title}
                </h4>
                <p className="text-muted-foreground leading-relaxed">
                  {pillar.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}