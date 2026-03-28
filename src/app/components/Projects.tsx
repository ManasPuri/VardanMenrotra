import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import { Building, Workflow, Droplets, FileText } from 'lucide-react';
import upyogLogo from '../../assets/Upyog.png';

export function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const projects = [
    {
      title: 'Municipal Finance Systems',
      category: 'Financial Governance',
      icon: Building,
      problem: 'Fragmented municipal accounting and finance systems across Indian cities leading to inefficiencies and lack of transparency.',
      action: 'Led the design and implementation of integrated digital municipal finance and accounting platforms with real-time tracking capabilities.',
      impact: 'Deployed across multiple cities, enabling transparent financial management and improving municipal revenue collection efficiency.',
      tags: ['Finance', 'Accounting', 'Municipal Systems'],
    },
    {
      title: 'UPYOG Platform Modules',
      category: 'Digital Governance',
      icon: Workflow,
      logo: upyogLogo,
      problem: 'Citizens facing difficulty accessing urban services due to fragmented systems and manual processes.',
      action: 'Developed and deployed multiple modules of the UPYOG platform (Urban Platform for deliverY of Online Governance) for seamless service delivery.',
      impact: 'Successfully implemented across 15+ states, digitizing urban services and improving citizen experience at scale.',
      tags: ['GovTech', 'Platform', 'Service Delivery'],
    },
    {
      title: 'Solid Waste Management Systems',
      category: 'Urban Services',
      icon: Droplets,
      problem: 'Inefficient waste collection and monitoring systems leading to environmental and operational challenges.',
      action: 'Designed comprehensive SWM digital solutions with vehicle tracking, route optimization, and citizen feedback mechanisms.',
      impact: 'Improved waste collection efficiency and established data-driven monitoring for 100+ cities analyzed.',
      tags: ['Urban Services', 'SWM', 'Sustainability'],
    },
    {
      title: 'National Policy Frameworks',
      category: 'Policy Development',
      icon: FileText,
      problem: 'Lack of standardized digital governance frameworks across states and urban bodies.',
      action: 'Developed national-level guidelines and policy frameworks for digital governance, FSM, and urban reforms.',
      impact: 'Created replicable frameworks adopted by multiple state governments, enabling consistent digital transformation.',
      tags: ['Policy', 'Guidelines', 'Standards'],
    },
  ];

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

  return (
    <section
      id="projects"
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
          <motion.div variants={itemVariants} className="space-y-4">
            <div className="inline-block">
              <span className="text-[#FF9933] text-sm tracking-[0.3em] uppercase">
                Key Work
              </span>
              <motion.div
                initial={{ width: 0 }}
                animate={isInView ? { width: '100%' } : { width: 0 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="h-0.5 bg-gradient-to-r from-[#138808] to-[#FF9933]"
              />
            </div>
            <h2 className="text-4xl md:text-6xl" style={{ fontWeight: 700 }}>
              Transformative Projects
            </h2>
          </motion.div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -10 }}
                className="group bg-card border border-border rounded-lg overflow-hidden hover:border-[#FF9933]/50 transition-all duration-300"
              >
                <div className="p-8 space-y-6">
                  {/* Header */}
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-[#FF9933]/10 rounded-lg">
                        <project.icon className="text-[#FF9933]" size={28} strokeWidth={1.5} />
                      </div>
                      {project.logo && (
                        <img src={project.logo} alt={project.title} className="h-12 object-contain" />
                      )}
                    </div>
                    <span className="px-3 py-1 bg-[#FF9933]/10 text-[#FF9933] text-xs rounded-full">
                      {project.category}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl text-foreground group-hover:text-[#FF9933] transition-colors" style={{ fontWeight: 600 }}>
                    {project.title}
                  </h3>

                  {/* Problem → Action → Impact */}
                  <div className="space-y-4">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-2 h-2 bg-red-500 rounded-full" />
                        <span className="text-sm text-muted-foreground uppercase tracking-wider" style={{ fontWeight: 600 }}>
                          Problem
                        </span>
                      </div>
                      <p className="text-card-foreground text-sm leading-relaxed">
                        {project.problem}
                      </p>
                    </div>

                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-2 h-2 bg-blue-500 rounded-full" />
                        <span className="text-sm text-muted-foreground uppercase tracking-wider" style={{ fontWeight: 600 }}>
                          Action
                        </span>
                      </div>
                      <p className="text-card-foreground text-sm leading-relaxed">
                        {project.action}
                      </p>
                    </div>

                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full" />
                        <span className="text-sm text-muted-foreground uppercase tracking-wider" style={{ fontWeight: 600 }}>
                          Impact
                        </span>
                      </div>
                      <p className="text-card-foreground text-sm leading-relaxed">
                        {project.impact}
                      </p>
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 pt-4 border-t border-border">
                    {project.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 bg-accent text-muted-foreground text-xs rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}