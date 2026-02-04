import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

interface TimeData {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const CountdownTimer: React.FC = () => {
  const [timeData, setTimeData] = useState<TimeData>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const calculateTime = () => {
      // You can change this to any special date
      const targetDate = new Date('2026-02-14').getTime();
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference > 0) {
        setTimeData({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      }
    };

    calculateTime();
    const timer = setInterval(calculateTime, 1000);

    return () => clearInterval(timer);
  }, []);

  const TimeUnit = ({ value, label }: { value: number; label: string }) => (
    <motion.div
      className="flex flex-col items-center"
      initial={{ scale: 0.5, opacity: 0 }}
      whileInView={{ scale: 1, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <div className="bg-gradient-to-br from-pink-400 to-red-400 rounded-lg p-4 mb-2 shadow-lg min-w-20">
        <p className="text-white font-bold text-3xl tabular-nums">{String(value).padStart(2, '0')}</p>
      </div>
      <p className="text-gray-600 font-semibold text-sm">{label}</p>
    </motion.div>
  );

  return (
    <section className="w-full py-12 px-4">
      <motion.div
        className="max-w-4xl mx-auto"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="text-center mb-8">
          <h2 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-red-500 mb-2">
            Time Until Our Special Day 💕
          </h2>
          <p className="text-gray-600 text-lg">Valentine's Day Countdown</p>
        </div>

        <div className="flex justify-center gap-4 flex-wrap">
          <TimeUnit value={timeData.days} label="Days" />
          <TimeUnit value={timeData.hours} label="Hours" />
          <TimeUnit value={timeData.minutes} label="Minutes" />
          <TimeUnit value={timeData.seconds} label="Seconds" />
        </div>

        <motion.div
          className="flex justify-center gap-2 mt-6"
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          {[...Array(3)].map((_, i) => (
            <Heart key={i} className="text-red-500" size={24} fill="currentColor" />
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};

export default CountdownTimer;
