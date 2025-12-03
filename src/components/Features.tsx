import React from 'react';
import { motion } from 'framer-motion';

const Features: React.FC = () => {
  const features = [
    {
      title: 'Personnages Personnalisables',
      description:
        'Créez votre personnage unique avec un système de personnalisation avancé. Choisissez votre métier, votre apparence et forgez votre identité dans le monde RP.',
      icon: '👤',
      image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800&q=80',
      gradient: 'from-[#00C9FF] to-[#007BFF]',
    },
    {
      title: 'Économie Dynamique',
      description:
        'Participez à une économie vivante avec un système de gains et de dépenses réaliste. Travaillez, investissez et construisez votre empire financier.',
      icon: '💰',
      image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&q=80',
      gradient: 'from-[#92FE9D] to-[#4CAF50]',
    },
    {
      title: 'Événements Communautaires',
      description:
        'Rejoignez des événements réguliers organisés par la communauté. Tournois, courses, missions spéciales et bien plus encore vous attendent.',
      icon: '🎉',
      image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&q=80',
      gradient: 'from-[#FF6F00] to-[#FF8F00]',
    },
  ];

  return (
    <section
      id="fonctionnalites"
      className="py-20 sm:py-24 lg:py-32 bg-gradient-to-b from-black via-gray-900 to-black"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] bg-clip-text text-transparent">
            Fonctionnalités Principales
          </h2>
          <p className="text-gray-400 text-lg sm:text-xl max-w-2xl mx-auto">
            Découvrez les fonctionnalités qui font de notre serveur une
            expérience unique
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ y: -10 }}
              className="group relative"
            >
              <div className="relative overflow-hidden rounded-2xl bg-gray-800/50 backdrop-blur-sm border border-gray-700 hover:border-[#00C9FF]/50 transition-all duration-300">
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={feature.image}
                    alt={feature.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent`} />
                  <div className="absolute top-4 right-4 text-5xl">
                    {feature.icon}
                  </div>
                </div>
                <div className="p-6 sm:p-8">
                  <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-[#00C9FF] transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-gray-400 leading-relaxed">
                    {feature.description}
                  </p>
                  <motion.div
                    className={`mt-6 h-1 bg-gradient-to-r ${feature.gradient} rounded-full`}
                    initial={{ width: 0 }}
                    whileInView={{ width: '100%' }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: index * 0.2 + 0.3 }}
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
