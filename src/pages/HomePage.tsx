import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import Features from '../components/Features';
import Stats from '../components/Stats';
import Events from '../components/Events';
import Footer from '../components/Footer';

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      <Header />
      <main>
        <Hero />
        <Features />
        <Stats />
        <Events />
        <section
          id="rejoindre"
          className="py-20 sm:py-24 lg:py-32 bg-gradient-to-b from-black via-gray-900 to-black relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-[#00C9FF]/10 via-transparent to-[#92FE9D]/10" />
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] bg-clip-text text-transparent">
                Prêt à Rejoindre l'Aventure ?
              </h2>
              <p className="text-gray-400 text-lg sm:text-xl mb-8">
                Rejoignez notre communauté de joueurs passionnés et commencez
                votre histoire dès aujourd'hui.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="px-8 py-4 bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] text-black font-bold text-lg rounded-lg hover:shadow-2xl hover:shadow-[#00C9FF]/50 transition-all duration-300">
                  Rejoindre maintenant
                </button>
                <button className="px-8 py-4 bg-transparent border-2 border-[#00C9FF] text-[#00C9FF] font-bold text-lg rounded-lg hover:bg-[#00C9FF]/10 transition-all duration-300">
                  Voir les règles
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;
