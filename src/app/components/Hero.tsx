import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { ChevronDown } from "lucide-react";
import headshotImage from "../../assets/Headshot.jpeg";

export function Hero() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  const scrollToAbout = () => {
    const element = document.getElementById("about");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    // ✅ Fixed
    <section
      id="hero"
      ref={ref}
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-32 pb-16 md:pt-30 md:pb-20"
    >
      {/* Animated Background Grid */}
      <div className="absolute inset-0 opacity-20">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `linear-gradient(rgba(255, 153, 51, 0.1) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(19, 136, 8, 0.1) 1px, transparent 1px)`,
            backgroundSize: "50px 50px",
          }}
        />
      </div>

      {/* Animated gradient orbs with tricolor */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.15, 0.25, 0.15],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#FF9933]/20 rounded-full blur-3xl"
      />
      <motion.div
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.15, 0.25, 0.15],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#138808]/20 rounded-full blur-3xl"
      />
      <motion.div
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.1, 0.2, 0.1],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-amber-600/15 rounded-full blur-3xl"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 gap-12 items-center"
        >
          {/* Left: Text Content */}
          <div className="space-y-6 order-2 md:order-1">
            <motion.div variants={itemVariants} className="inline-block">
              <span className="px-4 py-2 mt-2 bg-[#FF9933]/10 border border-[#FF9933]/30 rounded-full text-[#FF9933] text-sm tracking-wider">
                Government Advisory
              </span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="text-4xl md:text-5xl lg:text-7xl leading-tight"
              style={{ fontWeight: 700 }}
            >
              Driving Digital
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF9933] to-[#FF9933]/70">
                Governance
              </span>{" "}
              &
              <br />
              Public Sector
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#138808] to-[#138808]/70">
                Transformation
              </span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-lg md:text-xl text-muted-foreground max-w-xl leading-relaxed"
            >
              Leading national-scale digital governance initiatives across
              ministries and state governments. Policy + Technology integration
              for systemic public sector reform.
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="flex flex-wrap gap-4 pt-4"
            >
              <button
                onClick={() => scrollToAbout()}
                className="px-8 py-4 bg-gradient-to-r from-[#FF9933] to-[#FF9933]/90 text-white hover:from-[#FF9933]/90 hover:to-[#FF9933]/80 transition-all duration-300 transform hover:scale-105 rounded-lg shadow-lg"
                style={{ fontWeight: 600 }}
              >
                View Work
              </button>
              <button
                onClick={() => {
                  const element = document.getElementById("contact");
                  if (element) element.scrollIntoView({ behavior: "smooth" });
                }}
                className="px-8 py-4 border-2 border-[#138808] text-[#138808] hover:bg-[#138808]/10 transition-all duration-300 rounded-lg"
                style={{ fontWeight: 600 }}
              >
                Get in Touch
              </button>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="flex items-center gap-6 pt-6 text-sm text-muted-foreground"
            >
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-[#FF9933] rounded-full animate-pulse" />
                <span>Based in New Delhi, India</span>
              </div>
            </motion.div>
          </div>

          {/* Right: Headshot Image */}
          <motion.div
            variants={itemVariants}
            className="relative order-1 md:order-2"
          >
            <motion.div
              animate={{
                y: [0, -20, 0],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative mx-auto max-w-md"
            >
              {/* Tricolor glow effect */}
              <div className="absolute -inset-4 bg-gradient-to-br from-[#FF9933]/30 via-white/10 to-[#138808]/30 rounded-2xl blur-2xl" />
              <img
                src={headshotImage}
                alt="Vardan Mehrotra"
                className="relative rounded-2xl shadow-2xl border border-white/10 w-full object-cover aspect-square md:aspect-auto"
              />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 cursor-pointer"
        onClick={scrollToAbout}
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center gap-2 text-gray-500"
        >
          <span className="text-sm tracking-wider">Scroll to explore</span>
          <ChevronDown size={24} />
        </motion.div>
      </motion.div>
    </section>
  );
}
