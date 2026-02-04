import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Heart, BookOpen, PlusCircle, Trash2, Star } from 'lucide-react';

interface Memory {
  id: number;
  title: string;
  date: string;
  content: string;
  emoji: string;
  isFavorite?: boolean;
  rating?: number;
}

interface FloatingHeart {
  id: number;
  x: number;
  y: number;
  emoji: string;
}

const MemoryBook: React.FC = () => {
  const [memories, setMemories] = useState<Memory[]>([
    {
      id: 1,
      title: "First Kiss",
      date: "2024-06-15",
      content: "That magical moment when our lips first touched... Time stood still and the world disappeared around us.",
      emoji: "💋",
      isFavorite: true,
      rating: 5
    },
    {
      id: 2,
      title: "Road Trip Adventure",
      date: "2024-08-20",
      content: "Endless hours on the road, singing our favorite songs, laughing until our sides hurt, and creating memories that will last forever.",
      emoji: "🚗",
      isFavorite: false,
      rating: 5
    },
    {
      id: 3,
      title: "Rainy Day Cuddles",
      date: "2024-10-10",
      content: "Nothing beats staying in bed all day while it rains outside, wrapped in your arms, watching movies and just enjoying your presence.",
      emoji: "🌧️",
      isFavorite: false,
      rating: 4
    }
  ]);

  const [newMemory, setNewMemory] = useState({
    title: '',
    date: '',
    content: '',
    emoji: '💕'
  });

  const [showForm, setShowForm] = useState(false);
  const [floatingHearts, setFloatingHearts] = useState<FloatingHeart[]>([]);
  const heartIdRef = useRef(0);

  const emojis = ['💕', '💑', '🌹', '✨', '🎂', '🎁', '🌙', '⭐', '🎵', '🏖️'];

  const addMemory = () => {
    if (newMemory.title && newMemory.date && newMemory.content) {
      const memory: Memory = {
        id: Date.now(),
        ...newMemory,
        isFavorite: false,
        rating: 0
      };
      setMemories([memory, ...memories]);
      setNewMemory({ title: '', date: '', content: '', emoji: '💕' });
      setShowForm(false);
      
      // Create confetti hearts on memory addition
      createConfettiHearts();
    }
  };

  const deleteMemory = (id: number) => {
    setMemories(memories.filter(m => m.id !== id));
  };

  const toggleFavorite = (id: number) => {
    setMemories(memories.map(m => 
      m.id === id ? { ...m, isFavorite: !m.isFavorite } : m
    ));
  };

  const setRating = (id: number, rating: number) => {
    setMemories(memories.map(m => 
      m.id === id ? { ...m, rating } : m
    ));
  };

  const createConfettiHearts = () => {
    const heartEmojis = ['💕', '💖', '💗', '💓', '💞', '✨', '🌹'];
    const newHearts: FloatingHeart[] = Array.from({ length: 15 }, (_, i) => ({
      id: heartIdRef.current++,
      x: Math.random() * 100,
      y: -10,
      emoji: heartEmojis[Math.floor(Math.random() * heartEmojis.length)]
    }));
    
    setFloatingHearts(prev => [...prev, ...newHearts]);
    
    // Remove hearts after animation
    setTimeout(() => {
      setFloatingHearts(prev => 
        prev.filter(h => !newHearts.find(nh => nh.id === h.id))
      );
    }, 3000);
  };

  const handleMemoryClick = (e: React.MouseEvent<HTMLDivElement>, memoryId: number) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const heartEmojis = ['💕', '💖', '💗', '💓', '💞', '✨'];
    
    // Create hearts blowing out from click point
    const newHearts: FloatingHeart[] = Array.from({ length: 12 }, (_, i) => {
      const angle = (i / 12) * Math.PI * 2;
      const distance = 50;
      return {
        id: heartIdRef.current++,
        x: ((e.clientX - rect.left) / rect.width) * 100,
        y: ((e.clientY - rect.top) / rect.height) * 100,
        emoji: heartEmojis[Math.floor(Math.random() * heartEmojis.length)]
      };
    });
    
    setFloatingHearts(prev => [...prev, ...newHearts]);
    
    // Remove hearts after animation
    setTimeout(() => {
      setFloatingHearts(prev => 
        prev.filter(h => !newHearts.find(nh => nh.id === h.id))
      );
    }, 2500);
  };

  return (
    <section className="w-full py-12 px-4 bg-white relative overflow-hidden">
      {/* Floating Hearts Animation */}
      {floatingHearts.map((heart) => (
        <motion.div
          key={heart.id}
          className="fixed pointer-events-none text-3xl md:text-4xl"
          initial={{ 
            opacity: 1,
            x: `${heart.x}%`,
            y: `${heart.y}%`,
            scale: 1,
            rotate: 0
          }}
          animate={{ 
            opacity: 0,
            y: '-100%',
            scale: 0,
            rotate: 360,
            x: `${heart.x + (Math.random() - 0.5) * 40}%`
          }}
          transition={{ 
            duration: 2.5,
            ease: "easeOut"
          }}
        >
          {heart.emoji}
        </motion.div>
      ))}

      <motion.div
        className="max-w-4xl mx-auto"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="text-center mb-10">
          <div className="flex items-center justify-center gap-3 mb-4">
            <BookOpen className="text-pink-500" size={32} />
            <h2 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-red-500">
              Our Memory Book
            </h2>
            <Heart className="text-red-500" size={32} fill="currentColor" />
          </div>
          <p className="text-gray-600">Cherish every moment we've shared together. Click memories to celebrate them! 🎉</p>
        </div>

        {/* Add Memory Button */}
        <div className="flex justify-center mb-8">
          <motion.button
            onClick={() => setShowForm(!showForm)}
            className="flex items-center gap-2 bg-gradient-to-r from-pink-500 to-red-500 text-white px-6 py-3 rounded-full font-bold hover:shadow-lg transition-shadow"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <PlusCircle size={20} />
            Add New Memory
          </motion.button>
        </div>

        {/* Add Memory Form */}
        {showForm && (
          <motion.div
            className="bg-pink-50 rounded-2xl p-6 mb-8 border-2 border-pink-200"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
          >
            <div className="space-y-4">
              <input
                type="text"
                placeholder="Memory Title"
                value={newMemory.title}
                onChange={(e) => setNewMemory({ ...newMemory, title: e.target.value })}
                className="w-full px-4 py-2 border-2 border-pink-300 rounded-lg focus:outline-none focus:border-pink-500"
              />
              
              <input
                type="date"
                value={newMemory.date}
                onChange={(e) => setNewMemory({ ...newMemory, date: e.target.value })}
                className="w-full px-4 py-2 border-2 border-pink-300 rounded-lg focus:outline-none focus:border-pink-500"
              />

              <textarea
                placeholder="Tell me about this beautiful memory..."
                value={newMemory.content}
                onChange={(e) => setNewMemory({ ...newMemory, content: e.target.value })}
                className="w-full px-4 py-2 border-2 border-pink-300 rounded-lg focus:outline-none focus:border-pink-500 resize-none h-24"
              />

              <div className="flex gap-2 flex-wrap">
                {emojis.map((emoji) => (
                  <button
                    key={emoji}
                    onClick={() => setNewMemory({ ...newMemory, emoji })}
                    className={`text-2xl p-2 rounded-lg transition-all ${
                      newMemory.emoji === emoji ? 'bg-pink-400 scale-125' : 'bg-white hover:bg-pink-100'
                    }`}
                  >
                    {emoji}
                  </button>
                ))}
              </div>

              <div className="flex gap-3">
                <button
                  onClick={addMemory}
                  className="flex-1 bg-pink-500 text-white py-2 rounded-lg font-bold hover:bg-pink-600 transition-colors"
                >
                  Save Memory ✨
                </button>
                <button
                  onClick={() => setShowForm(false)}
                  className="flex-1 bg-gray-300 text-gray-800 py-2 rounded-lg font-bold hover:bg-gray-400 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {/* Memories List */}
        <div className="space-y-4">
          {memories.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No memories yet. Start adding your beautiful moments! 💕</p>
            </div>
          ) : (
            memories.map((memory, idx) => (
              <motion.div
                key={memory.id}
                className="bg-gradient-to-r from-pink-100 to-red-100 rounded-xl p-6 border-2 border-pink-200 hover:shadow-lg transition-shadow relative overflow-hidden cursor-pointer group"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                onClick={(e) => handleMemoryClick(e, memory.id)}
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-start gap-4">
                    <motion.span 
                      className="text-4xl group-hover:scale-125 transition-transform origin-center"
                      whileHover={{ rotate: 10, scale: 1.3 }}
                    >
                      {memory.emoji}
                    </motion.span>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-800">{memory.title}</h3>
                      <p className="text-gray-600 text-sm">{new Date(memory.date).toLocaleDateString('en-US', { 
                        year: 'numeric', 
                        month: 'long', 
                        day: 'numeric' 
                      })}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <motion.button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleFavorite(memory.id);
                        createConfettiHearts();
                      }}
                      whileHover={{ scale: 1.2 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <Heart 
                        size={24} 
                        className={memory.isFavorite ? "text-red-500" : "text-gray-400"}
                        fill={memory.isFavorite ? "currentColor" : "none"}
                      />
                    </motion.button>
                    <motion.button
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteMemory(memory.id);
                      }}
                      whileHover={{ scale: 1.1, rotate: 10 }}
                      whileTap={{ scale: 0.9 }}
                      className="text-red-500 hover:text-red-700 transition-colors"
                    >
                      <Trash2 size={20} />
                    </motion.button>
                  </div>
                </div>

                <p className="text-gray-700 leading-relaxed mb-4">{memory.content}</p>

                {/* Star Rating */}
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-600">How special:</span>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <motion.button
                        key={star}
                        onClick={(e) => {
                          e.stopPropagation();
                          setRating(memory.id, star);
                        }}
                        whileHover={{ scale: 1.2 }}
                        whileTap={{ scale: 0.9 }}
                        className="transition-colors"
                      >
                        <Star
                          size={18}
                          className={star <= (memory.rating || 0) ? "text-yellow-400" : "text-gray-300"}
                          fill={star <= (memory.rating || 0) ? "currentColor" : "none"}
                        />
                      </motion.button>
                    ))}
                  </div>
                </div>

                {/* Hover hint */}
                <motion.div 
                  className="absolute top-2 right-2 bg-white/90 px-3 py-1 rounded-full text-xs font-semibold text-pink-600 opacity-0 group-hover:opacity-100 transition-opacity"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                >
                  Click to celebrate! 🎉
                </motion.div>
              </motion.div>
            ))
          )}
        </div>
      </motion.div>
    </section>
  );
};

export default MemoryBook;
