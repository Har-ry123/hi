import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Send } from 'lucide-react';

interface Wish {
  id: number;
  text: string;
  color: string;
  rotation: number;
}

const colors = [
  'from-pink-300 to-pink-400',
  'from-red-300 to-red-400',
  'from-purple-300 to-pink-400',
  'from-yellow-200 to-pink-300',
  'from-orange-300 to-pink-400',
];

const WishBoard: React.FC = () => {
  const [wishes, setWishes] = useState<Wish[]>([
    {
      id: 1,
      text: "I wish for a thousand more moments like this",
      color: colors[0],
      rotation: -5
    },
    {
      id: 2,
      text: "Forever is not enough with you",
      color: colors[1],
      rotation: 3
    },
    {
      id: 3,
      text: "You make my dreams come true",
      color: colors[2],
      rotation: -3
    }
  ]);

  const [newWish, setNewWish] = useState('');

  const addWish = () => {
    if (newWish.trim()) {
      const wish: Wish = {
        id: Date.now(),
        text: newWish,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * 10 - 5,
      };
      setWishes([...wishes, wish]);
      setNewWish('');
    }
  };

  return (
    <section className="w-full py-12 px-4 bg-gradient-to-b from-pink-50 to-transparent">
      <motion.div
        className="max-w-5xl mx-auto"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="text-center mb-10">
          <h2 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-red-500 mb-2 flex items-center justify-center gap-2">
            <Heart size={32} className="text-red-500" fill="currentColor" />
            Wish Board
            <Heart size={32} className="text-red-500" fill="currentColor" />
          </h2>
          <p className="text-gray-600">Share your wishes and dreams with me ✨</p>
        </div>

        {/* Input Form */}
        <div className="flex gap-2 mb-10">
          <input
            type="text"
            value={newWish}
            onChange={(e) => setNewWish(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && addWish()}
            placeholder="Write a wish for us..."
            className="flex-1 px-4 py-3 rounded-full border-2 border-pink-300 focus:outline-none focus:border-pink-500 font-comic text-gray-700"
          />
          <motion.button
            onClick={addWish}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-gradient-to-r from-pink-500 to-red-500 text-white px-6 py-3 rounded-full font-bold flex items-center gap-2 hover:shadow-lg transition-shadow"
          >
            <Send size={20} />
            Send
          </motion.button>
        </div>

        {/* Wishes Display */}
        <div className="relative min-h-96 bg-white/50 rounded-2xl p-8 border-2 border-pink-200">
          {wishes.length === 0 ? (
            <div className="flex items-center justify-center h-96 text-center">
              <p className="text-gray-500 text-lg">No wishes yet. Be the first to make a wish! 💕</p>
            </div>
          ) : (
            <motion.div className="flex flex-wrap gap-4 justify-center">
              {wishes.map((wish) => (
                <motion.div
                  key={wish.id}
                  className={`bg-gradient-to-br ${wish.color} rounded-2xl p-4 w-48 shadow-lg border-2 border-white`}
                  initial={{ opacity: 0, scale: 0, rotate: wish.rotation }}
                  animate={{ opacity: 1, scale: 1, rotate: wish.rotation }}
                  transition={{ type: 'spring', stiffness: 100 }}
                  whileHover={{ scale: 1.05 }}
                >
                  <p className="font-comic text-gray-800 text-center leading-relaxed">
                    "{wish.text}"
                  </p>
                  <div className="flex justify-center mt-3 gap-1">
                    {[...Array(3)].map((_, i) => (
                      <Heart key={i} size={12} className="text-white" fill="white" />
                    ))}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </div>

        <div className="text-center mt-6 text-sm text-gray-600">
          {wishes.length} wish{wishes.length !== 1 ? 'es' : ''} on the board 💕
        </div>
      </motion.div>
    </section>
  );
};

export default WishBoard;
