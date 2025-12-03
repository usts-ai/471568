import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  const socialLinks = [
    { name: 'Discord', icon: '💬', href: '#' },
    { name: 'Twitter', icon: '🐦', href: '#' },
    { name: 'YouTube', icon: '📺', href: '#' },
    { name: 'Twitch', icon: '🎮', href: '#' },
  ];

  const footerLinks = {
    Serveur: [
      { label: 'À propos', href: '#' },
      { label: 'Règles', href: '#' },
      { label: 'Staff', href: '#' },
      { label: 'Support', href: '#' },
    ],
    Communauté: [
      { label: 'Forum', href: '#' },
      { label: 'Discord', href: '#' },
      { label: 'Événements', href: '#evenements' },
      { label: 'Boutique', href: '#' },
    ],
    Légal: [
      { label: 'Mentions légales', href: '#' },
      { label: 'CGU', href: '#' },
      { label: 'Confidentialité', href: '#' },
      { label: 'Cookies', href: '#' },
    ],
  };

  return (
    <footer className="bg-black border-t border-gray-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12 mb-12">
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mb-6"
            >
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-[#00C9FF] to-[#92FE9D] rounded-lg flex items-center justify-center">
                  <span className="text-black font-bold text-xl">GTA</span>
                </div>
                <span className="text-white font-bold text-xl">Serveur RP</span>
              </div>
              <p className="text-gray-400 mb-6 max-w-md">
                Rejoignez une communauté passionnée de jeu de rôle et créez
                votre propre histoire dans un monde virtuel riche et dynamique.
              </p>
              <div className="flex space-x-4">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={social.name}
                    href={social.href}
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1, duration: 0.3 }}
                    whileHover={{ scale: 1.2, y: -5 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-12 h-12 bg-gray-800 hover:bg-gradient-to-br hover:from-[#00C9FF] hover:to-[#92FE9D] rounded-lg flex items-center justify-center text-xl transition-all duration-300 cursor-pointer"
                    aria-label={social.name}
                  >
                    {social.icon}
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </div>

          {Object.entries(footerLinks).map(([category, links], categoryIndex) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
            >
              <h3 className="text-white font-bold text-lg mb-4">{category}</h3>
              <ul className="space-y-3">
                {links.map((link, linkIndex) => (
                  <li key={link.label}>
                    <motion.a
                      href={link.href}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        delay: categoryIndex * 0.1 + linkIndex * 0.05,
                        duration: 0.3,
                      }}
                      whileHover={{ x: 5, color: '#00C9FF' }}
                      className="text-gray-400 hover:text-[#00C9FF] transition-colors duration-300 block"
                    >
                      {link.label}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="border-t border-gray-800 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4"
        >
          <p className="text-gray-400 text-sm text-center sm:text-left">
            © 2024 Serveur RP GTA. Tous droits réservés.
          </p>
          <div className="flex items-center gap-2 text-gray-400 text-sm">
            <span>Fait avec</span>
            <motion.span
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
              className="text-red-500"
            >
              ❤️
            </motion.span>
            <span>par la communauté</span>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
