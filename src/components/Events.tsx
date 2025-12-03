import React from 'react';
import { motion } from 'framer-motion';

const Events: React.FC = () => {
  const events = [
    {
      title: 'Tournoi de Course',
      date: '15 Mars 2024',
      time: '20h00',
      description:
        'Participez au grand tournoi de course automobile. Des prix incroyables à gagner !',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
      status: 'À venir',
    },
    {
      title: 'Mission Spéciale',
      date: '18 Mars 2024',
      time: '19h00',
      description:
        'Une mission exclusive pour les membres actifs. Coopération et stratégie requises.',
      image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&q=80',
      status: 'À venir',
    },
    {
      title: 'Soirée Communautaire',
      date: '22 Mars 2024',
      time: '21h00',
      description:
        'Rejoignez-nous pour une soirée détente avec des mini-jeux et des récompenses.',
      image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&q=80',
      status: 'À venir',
    },
  ];

  return (
    <section
      id="evenements"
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
            Événements à Venir
          </h2>
          <p className="text-gray-400 text-lg sm:text-xl max-w-2xl mx-auto">
            Ne manquez pas les prochains événements communautaires
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {events.map((event, index) => (
            <motion.div
              key={event.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ y: -10 }}
              className="group relative"
            >
              <div className="relative overflow-hidden rounded-2xl bg-gray-800/50 backdrop-blur-sm border border-gray-700 hover:border-[#00C9FF]/50 transition-all duration-300 h-full flex flex-col">
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent" />
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.2 + 0.3 }}
                    className="absolute top-4 left-4 px-3 py-1 bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] text-black text-sm font-bold rounded-full"
                  >
                    {event.status}
                  </motion.div>
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-[#00C9FF] transition-colors">
                    {event.title}
                  </h3>
                  <div className="flex items-center gap-4 text-gray-400 text-sm mb-4">
                    <span className="flex items-center gap-1">
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                        />
                      </svg>
                      {event.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                      {event.time}
                    </span>
                  </div>
                  <p className="text-gray-400 mb-6 flex-1">{event.description}</p>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full px-4 py-2 bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] text-black font-bold rounded-lg hover:shadow-lg hover:shadow-[#00C9FF]/50 transition-all duration-300"
                  >
                    S'inscrire
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Events;
