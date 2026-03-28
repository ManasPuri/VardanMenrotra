import { motion, useInView, useMotionValue, useSpring } from 'motion/react';
import { useRef, useEffect } from 'react';
import { MapPin, Building, FileCheck, Users } from 'lucide-react';

export function ImpactMetrics() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const metrics = [
    {
      icon: MapPin,
      value: 15,
      suffix: '+',
      label: 'States & Union Territories',
      description: 'Collaborated across India',
    },
    {
      icon: Building,
      value: 100,
      suffix: '+',
      label: 'Cities Analyzed',
      description: 'Urban systems assessment',
    },
    {
      icon: FileCheck,
      value: 25,
      suffix: '+',
      label: 'National Frameworks',
      description: 'Policy guidelines developed',
    },
    {
      icon: Users,
      value: 50,
      suffix: '+',
      label: 'Training Programs',
      description: 'Capacity building delivered',
    },
  ];

  return (
    <section
      id="impact"
      ref={ref}
      className="relative min-h-screen flex items-center py-32 bg-background"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle, rgba(212, 175, 55, 0.3) 1px, transparent 1px)`,
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full relative z-10">
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-16"
        >
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8 }}
            className="text-center space-y-4"
          >
            <div className="inline-block">
              <span className="text-[#FF9933] text-sm tracking-[0.3em] uppercase">
                Government Impact
              </span>
              <motion.div
                initial={{ width: 0 }}
                animate={isInView ? { width: '100%' } : { width: 0 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="h-0.5 bg-gradient-to-r from-[#FF9933] via-white to-[#138808] mt-2 mx-auto"
              />
            </div>
            <h2 className="text-4xl md:text-6xl" style={{ fontWeight: 700 }}>
              National Scale Impact
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Driving digital transformation across India's governance landscape
            </p>
          </motion.div>

          {/* Metrics Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {metrics.map((metric, index) => (
              <MetricCard
                key={index}
                metric={metric}
                index={index}
                isInView={isInView}
              />
            ))}
          </div>

          {/* Additional Impact Statement */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="bg-accent border border-[#FF9933]/30 rounded-lg p-12 text-center"
          >
            <p className="text-2xl text-card-foreground leading-relaxed max-w-4xl mx-auto">
              Contributing to India's digital governance evolution through systematic implementation
              of technology-driven solutions that serve{' '}
              <span className="text-[#FF9933]" style={{ fontWeight: 600 }}>
                millions of citizens
              </span>{' '}
              and strengthen{' '}
              <span className="text-[#FF9933]" style={{ fontWeight: 600 }}>
                public institutions
              </span>
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

interface MetricCardProps {
  metric: {
    icon: any;
    value: number;
    suffix: string;
    label: string;
    description: string;
  };
  index: number;
  isInView: boolean;
}

function MetricCard({ metric, index, isInView }: MetricCardProps) {
  const countMotionValue = useMotionValue(0);
  const count = useSpring(countMotionValue, { stiffness: 50, damping: 20 });
  const displayCount = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (isInView) {
      countMotionValue.set(metric.value);
    }
  }, [isInView, countMotionValue, metric.value]);

  useEffect(() => {
    const unsubscribe = count.on('change', (latest) => {
      if (displayCount.current) {
        displayCount.current.textContent = Math.floor(latest).toString();
      }
    });
    return unsubscribe;
  }, [count]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ delay: 0.2 + index * 0.15, duration: 0.8 }}
      whileHover={{ y: -10, scale: 1.05 }}
      className="bg-card border border-border rounded-lg p-8 text-center hover:border-[#FF9933]/50 transition-all duration-300"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={isInView ? { scale: 1 } : { scale: 0 }}
        transition={{ delay: 0.4 + index * 0.15, duration: 0.5, type: 'spring' }}
        className="inline-flex items-center justify-center w-16 h-16 bg-[#FF9933]/10 rounded-full mb-6"
      >
        <metric.icon className="text-[#FF9933]" size={32} strokeWidth={1.5} />
      </motion.div>

      <div className="space-y-3">
        <div className="text-5xl text-[#FF9933]" style={{ fontWeight: 700 }}>
          <span ref={displayCount}>0</span>
          <span>{metric.suffix}</span>
        </div>
        <h3 className="text-xl text-foreground" style={{ fontWeight: 600 }}>
          {metric.label}
        </h3>
        <p className="text-sm text-muted-foreground">{metric.description}</p>
      </div>
    </motion.div>
  );
}