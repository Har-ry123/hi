import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, ChevronRight, Sparkles } from 'lucide-react';

const quotes = [
  {
    text: "You make my heart skip a beat every single day.",
    author: "From Me, With Love 💕"
  },
  {
    text: "In your eyes, I found my home, my peace, and my forever.",
    author: "Your Soulmate ✨"
  },
  {
    text: "Every moment with you feels like a beautiful dream I never want to wake up from.",
    author: "Your Love 💫"
  },
  {
    text: "You're not just my boyfriend, you're my best friend, my adventure, my everything.",
    author: "Forever Yours 🌹"
  },
  {
    text: "I love the way you look at me like I'm your entire world.",
    author: "Your Admirer 💖"
  },
  {
    text: "With you, I've learned that love is even more magical than I ever imagined.",
    author: "Your Heart 💝"
  },
];

const LoveQuotes: React.FC = () => {
  const [currentQuote, setCurrentQuote] = useState(0);

  const nextQuote = () => {
    setCurrentQuote((prev) => (prev + 1) % quotes.length);
  };

  const previousQuote = () => {
    setCurrentQuote((prev) => (prev - 1 + quotes.length) % quotes.length);
  };

  return (
    <section className="w-full py-12 px-4 bg-gradient-to-b from-transparent to-pink-50">
      <motion.div
        className="max-w-3xl mx-auto"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="text-center mb-8">
          <h2 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-red-500 mb-2 flex items-center justify-center gap-2">
            <Sparkles size={32} className="text-yellow-400" />
            Love Quotes For You
            <Sparkles size={32} className="text-yellow-400" />
          </h2>
        </div>

        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentQuote}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-2xl shadow-xl p-8 border-2 border-pink-200"
            >
              <div className="flex justify-center mb-4">
                <Heart className="text-red-500" size={32} fill="currentColor" />
              </div>
              
              <p className="text-2xl font-comic text-gray-800 text-center mb-6">
                "{quotes[currentQuote].text}"
              </p>
              
              <p className="text-right text-gray-600 font-semibold italic">
                - {quotes[currentQuote].author}
              </p>

              <div className="flex justify-center gap-4 mt-8">
                <button
                  onClick={previousQuote}
                  className="bg-pink-400 hover:bg-pink-500 text-white px-6 py-2 rounded-full font-bold transition-colors"
                >
                  ← Previous
                </button>
                
                <div className="flex gap-2 items-center">
                  {quotes.map((_, idx) => (
                    <motion.div
                      key={idx}
                      className={`h-2 rounded-full ${idx === currentQuote ? 'bg-red-500' : 'bg-gray-300'}`}
                      animate={{ width: idx === currentQuote ? 24 : 8 }}
                      transition={{ duration: 0.3 }}
                    />
                  ))}
                </div>

                <button
                  onClick={nextQuote}
                  className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-full font-bold transition-colors flex items-center gap-2"
                >
                  Next <ChevronRight size={20} />
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.div>
    </section>
  );
};

export default LoveQuotes;
