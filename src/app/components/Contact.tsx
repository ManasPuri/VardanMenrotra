import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import { Mail, Linkedin, MapPin } from 'lucide-react';

export function Contact() {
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
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  };

  return (
    <section
      id="contact"
      ref={ref}
      className="relative py-24 overflow-hidden bg-card"
    >
      <div className="max-w-4xl mx-auto px-6 lg:px-8 w-full">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="space-y-16"
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center space-y-4">
            <div className="inline-block">
              <span className="text-[#FF9933] text-sm tracking-[0.3em] uppercase">
                Get in Touch
              </span>
              <motion.div
                initial={{ width: 0 }}
                animate={isInView ? { width: '100%' } : { width: 0 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="h-0.5 bg-gradient-to-r from-[#FF9933] via-white to-[#138808]"
              />
            </div>
            <h2 className="text-4xl md:text-6xl" style={{ fontWeight: 700 }}>
              Let's Connect
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Open to discussions on digital governance, policy frameworks, and government
              technology initiatives.
            </p>
          </motion.div>

          {/* Contact Options */}
          <motion.div
            variants={containerVariants}
            className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto"
          >
            {/* Email */}
            <motion.a
              variants={itemVariants}
              href="mailto:mehrotravardan@gmail.com"
              whileHover={{ y: -10, scale: 1.05 }}
              className="group bg-accent border border-border rounded-lg p-8 text-center hover:border-[#FF9933]/50 transition-all duration-300"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-[#FF9933]/10 rounded-full mb-4 group-hover:scale-110 transition-transform">
                <Mail className="text-[#FF9933]" size={28} strokeWidth={1.5} />
              </div>
              <h3 className="text-xl text-foreground mb-2" style={{ fontWeight: 600 }}>
                Email
              </h3>
              <p className="text-muted-foreground break-all">vardan.mehrotra@gmail.com</p>
            </motion.a>

            {/* LinkedIn */}
            <motion.a
              variants={itemVariants}
              href="https://www.linkedin.com/in/vardan-mehrotra-baa5121b9/"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -10, scale: 1.05 }}
              className="group bg-accent border border-border rounded-lg p-8 text-center hover:border-[#FF9933]/50 transition-all duration-300"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-[#FF9933]/10 rounded-full mb-4 group-hover:scale-110 transition-transform">
                <Linkedin className="text-[#FF9933]" size={28} strokeWidth={1.5} />
              </div>
              <h3 className="text-xl text-foreground mb-2" style={{ fontWeight: 600 }}>
                LinkedIn
              </h3>
              <p className="text-muted-foreground">Connect professionally</p>
            </motion.a>

            {/* Location */}
            <motion.div
              variants={itemVariants}
              whileHover={{ y: -10, scale: 1.05 }}
              className="group bg-accent border border-border rounded-lg p-8 text-center hover:border-[#FF9933]/50 transition-all duration-300"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-[#FF9933]/10 rounded-full mb-4 group-hover:scale-110 transition-transform">
                <MapPin className="text-[#FF9933]" size={28} strokeWidth={1.5} />
              </div>
              <h3 className="text-xl text-foreground mb-2" style={{ fontWeight: 600 }}>
                Location
              </h3>
              <p className="text-muted-foreground">New Delhi, India</p>
            </motion.div>
          </motion.div>

          {/* Professional Statement */}
          <motion.div
            variants={itemVariants}
            className="bg-accent border border-[#FF9933]/30 rounded-lg p-12 text-center max-w-4xl mx-auto"
          >
            <p className="text-xl text-card-foreground leading-relaxed">
              Available for consultations on{' '}
              <span className="text-[#FF9933]" style={{ fontWeight: 600 }}>
                digital governance strategy
              </span>
              ,{' '}
              <span className="text-[#FF9933]" style={{ fontWeight: 600 }}>
                GovTech implementation
              </span>
              , and{' '}
              <span className="text-[#FF9933]" style={{ fontWeight: 600 }}>
                public sector transformation
              </span>{' '}
              initiatives at national and state levels.
            </p>
          </motion.div>

          {/* Footer */}
          <motion.div
            variants={itemVariants}
            className="text-center pt-16 border-t border-border"
          >
            <p className="text-muted-foreground text-sm">
              © 2026 Vardan Mehrotra. Digital Governance | GovTech | Policy
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}