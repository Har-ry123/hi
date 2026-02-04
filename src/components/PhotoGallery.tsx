import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, X, ChevronLeft, ChevronRight } from 'lucide-react';

interface Photo {
  id: number;
  title: string;
  emoji: string;
  description: string;
  color: string;
}

const photos: Photo[] = [
  {
    id: 1,
    title: "First Date",
    emoji: "💑",
    description: "The day we started our beautiful journey together",
    color: "from-pink-400 to-pink-600"
  },
  {
    id: 2,
    title: "Adventures Together",
    emoji: "🌍",
    description: "Exploring the world, hand in hand",
    color: "from-purple-400 to-pink-600"
  },
  {
    id: 3,
    title: "Cozy Moments",
    emoji: "☕",
    description: "Simple moments that mean everything",
    color: "from-yellow-400 to-orange-600"
  },
  {
    id: 4,
    title: "Laughter & Joy",
    emoji: "😂",
    description: "You make my heart laugh with joy",
    color: "from-red-400 to-pink-600"
  },
  {
    id: 5,
    title: "Sunset Together",
    emoji: "🌅",
    description: "Watching beautiful moments with you",
    color: "from-orange-400 to-red-600"
  },
  {
    id: 6,
    title: "Forever & Always",
    emoji: "💕",
    description: "Building our forever, one moment at a time",
    color: "from-pink-500 to-red-500"
  },
];

const PhotoGallery: React.FC = () => {
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + photos.length) % photos.length);
    setSelectedPhoto(photos[(currentIndex - 1 + photos.length) % photos.length]);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % photos.length);
    setSelectedPhoto(photos[(currentIndex + 1) % photos.length]);
  };

  return (
    <section className="w-full py-12 px-4 bg-gradient-to-b from-pink-50 to-transparent">
      <motion.div
        className="max-w-6xl mx-auto"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-red-500 mb-2">
            Our Beautiful Memories 📸
          </h2>
          <p className="text-gray-600">Click on any memory to view it</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {photos.map((photo, idx) => (
            <motion.div
              key={photo.id}
              className={`cursor-pointer relative h-40 rounded-xl overflow-hidden shadow-lg bg-gradient-to-br ${photo.color}`}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              onClick={() => {
                setSelectedPhoto(photo);
                setCurrentIndex(idx);
              }}
              whileHover={{ scale: 1.05 }}
            >
              <div className="w-full h-full flex flex-col items-center justify-center text-white p-4 hover:bg-black/10 transition-colors">
                <span className="text-5xl mb-2">{photo.emoji}</span>
                <p className="text-center font-bold text-sm">{photo.title}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPhoto(null)}
          >
            <motion.div
              className={`bg-gradient-to-br ${selectedPhoto.color} rounded-2xl shadow-2xl p-8 max-w-md w-full`}
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.5, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedPhoto(null)}
                className="absolute top-4 right-4 bg-white rounded-full p-2 hover:bg-gray-100"
              >
                <X size={24} className="text-gray-800" />
              </button>

              <div className="text-center">
                <div className="text-7xl mb-4">{selectedPhoto.emoji}</div>
                <h3 className="text-3xl font-bold text-white mb-3">{selectedPhoto.title}</h3>
                <p className="text-white text-lg mb-6 leading-relaxed">{selectedPhoto.description}</p>

                <div className="flex justify-between items-center gap-4 mt-8">
                  <button
                    onClick={handlePrevious}
                    className="bg-white/30 hover:bg-white/50 text-white p-2 rounded-full transition-colors"
                  >
                    <ChevronLeft size={24} />
                  </button>

                  <div className="text-white font-bold">
                    {currentIndex + 1} / {photos.length}
                  </div>

                  <button
                    onClick={handleNext}
                    className="bg-white/30 hover:bg-white/50 text-white p-2 rounded-full transition-colors"
                  >
                    <ChevronRight size={24} />
                  </button>
                </div>

                <motion.div
                  className="flex justify-center gap-1 mt-4"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  {photos.map((_, idx) => (
                    <div
                      key={idx}
                      className={`h-2 rounded-full transition-all ${
                        idx === currentIndex ? 'bg-white w-6' : 'bg-white/40 w-2'
                      }`}
                    />
                  ))}
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default PhotoGallery;
