import React, { useRef, useEffect, useState } from 'react';
import { motion, useInView, useMotionValue, useSpring } from 'framer-motion';

const AnimatedCounter: React.FC<{ value: number; suffix?: string }> = ({
  value,
  suffix = '',
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, {
    damping: 60,
    stiffness: 100,
  });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (isInView) {
      motionValue.set(value);
    }
  }, [motionValue, isInView, value]);

  useEffect(() => {
    const unsubscribe = springValue.on('change', (latest) => {
      setDisplayValue(Math.round(latest));
    });
    return () => unsubscribe();
  }, [springValue]);

  return (
    <span ref={ref}>
      {displayValue}
      {suffix}
    </span>
  );
};

const Stats: React.FC = () => {
  const stats = [
    {
      label: 'Joueurs en ligne',
      value: 247,
      suffix: '',
      icon: '👥',
      color: 'from-[#00C9FF] to-[#007BFF]',
    },
    {
      label: 'Métiers disponibles',
      value: 25,
      suffix: '+',
      icon: '💼',
      color: 'from-[#92FE9D] to-[#4CAF50]',
    },
    {
      label: 'Véhicules uniques',
      value: 150,
      suffix: '+',
      icon: '🚗',
      color: 'from-[#FF6F00] to-[#FF8F00]',
    },
    {
      label: 'Événements ce mois',
      value: 42,
      suffix: '',
      icon: '🎯',
      color: 'from-[#9C27B0] to-[#7B1FA2]',
    },
  ];

  return (
    <section
      id="statistiques"
      className="py-20 sm:py-24 lg:py-32 bg-black relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-[#00C9FF]/10 via-transparent to-[#92FE9D]/10" />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] bg-clip-text text-transparent">
            Statistiques du Serveur
          </h2>
          <p className="text-gray-400 text-lg sm:text-xl max-w-2xl mx-auto">
            Des chiffres qui parlent d'eux-mêmes
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="relative group"
            >
              <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-6 sm:p-8 border border-gray-700 hover:border-transparent transition-all duration-300 overflow-hidden">
                <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-20 transition-opacity duration-300`} />
                <div className="relative z-10">
                  <div className="text-4xl sm:text-5xl mb-4">{stat.icon}</div>
                  <div className={`text-4xl sm:text-5xl md:text-6xl font-bold mb-2 bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </div>
                  <div className="text-gray-400 text-sm sm:text-base">
                    {stat.label}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
