import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Leaf } from 'lucide-react';

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [statusIndex, setStatusIndex] = useState(0);

  const statusMessages = [
    'Menghubungkan ke server Food Rescue...',
    'Memuat inventaris makanan mitra...',
    'Menghitung dampak emisi karbon hari ini...',
    'Mengoptimasi rute distribusi penyelamatan...',
    'Menyiapkan dasbor Green Bistro...',
  ];

  useEffect(() => {
    // Progress counter animation
    const startTime = performance.now();
    const duration = 2200; // 2.2 seconds total loading time

    const updateProgress = (now: number) => {
      const elapsed = now - startTime;
      const progressPercent = Math.min(100, (elapsed / duration) * 100);

      // Ease-out progress for organic feel
      const t = progressPercent / 100;
      const easedProgress = Math.round((t * (2 - t)) * 100);

      setProgress(easedProgress);

      // Change status message dynamically based on progress
      const newIndex = Math.min(
        statusMessages.length - 1,
        Math.floor((easedProgress / 100) * statusMessages.length)
      );
      setStatusIndex(newIndex);

      if (progressPercent < 100) {
        requestAnimationFrame(updateProgress);
      } else {
        setTimeout(() => {
          onComplete();
        }, 300); // Small delay for the final 100% to register visually
      }
    };

    requestAnimationFrame(updateProgress);
  }, [onComplete]);

  // Circular progress calculations
  const radius = 64;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  // Leaves configuration for background floating effect
  const leaves = [
    { id: 1, left: '10%', top: '20%', size: 'w-8 h-8', delay: 0, duration: 8, rotate: 45 },
    { id: 2, left: '85%', top: '15%', size: 'w-12 h-12', delay: 1, duration: 10, rotate: 120 },
    { id: 3, left: '75%', top: '75%', size: 'w-6 h-6', delay: 0.5, duration: 7, rotate: -30 },
    { id: 4, left: '15%', top: '80%', size: 'w-10 h-10', delay: 2, duration: 9, rotate: 85 },
    { id: 5, left: '50%', top: '85%', size: 'w-7 h-7', delay: 1.5, duration: 8, rotate: 15 },
  ];

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ 
        opacity: 0, 
        y: -40,
        transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } 
      }}
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-white dark:bg-neutral-950 select-none overflow-hidden"
    >
      {/* Background Glowing Orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-[45%] h-[45%] rounded-full bg-primary/5 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-primary/8 blur-[120px] pointer-events-none" />

      {/* Floating Organic Leaves */}
      {leaves.map((leaf) => (
        <motion.div
          key={leaf.id}
          className={`absolute text-primary/10 dark:text-primary/5 pointer-events-none ${leaf.size}`}
          style={{ left: leaf.left, top: leaf.top }}
          animate={{
            y: [0, -30, 0],
            rotate: [leaf.rotate, leaf.rotate + 20, leaf.rotate - 20, leaf.rotate],
            x: [0, 15, -15, 0],
          }}
          transition={{
            duration: leaf.duration,
            repeat: Infinity,
            delay: leaf.delay,
            ease: 'easeInOut',
          }}
        >
          <Leaf className="w-full h-full fill-current" />
        </motion.div>
      ))}

      {/* Main Container */}
      <div className="relative flex flex-col items-center justify-center max-w-md px-6 text-center">
        {/* Loader Logo & Circular Progress */}
        <div className="relative w-44 h-44 flex items-center justify-center mb-8">
          {/* Subtle Outer Glow */}
          <div className="absolute inset-0 rounded-full bg-primary/5 dark:bg-primary/10 blur-xl animate-pulse" />

          {/* SVG Progress Ring */}
          <svg className="w-full h-full transform -rotate-90">
            {/* Background Circle */}
            <circle
              cx="88"
              cy="88"
              r={radius}
              className="stroke-neutral-100 dark:stroke-neutral-800"
              strokeWidth="4"
              fill="transparent"
            />
            {/* Animated Progress Circle */}
            <motion.circle
              cx="88"
              cy="88"
              r={radius}
              className="stroke-primary"
              strokeWidth="5"
              fill="transparent"
              strokeDasharray={circumference}
              animate={{ strokeDashoffset }}
              transition={{ ease: 'easeOut', duration: 0.1 }}
              strokeLinecap="round"
            />
          </svg>

          {/* Central Pulsing Eco Leaf Icon */}
          <div className="absolute flex flex-col items-center justify-center">
            <motion.div
              animate={{
                scale: [0.95, 1.05, 0.95],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="w-16 h-16 rounded-full bg-primary/10 dark:bg-primary/20 flex items-center justify-center text-primary mb-1 shadow-inner"
            >
              <Leaf className="w-8 h-8 fill-primary/20" />
            </motion.div>
            
            {/* Real-time Percentage Indicator */}
            <span className="font-epilogue text-2xl font-bold text-primary tabular-nums">
              {progress}%
            </span>
          </div>
        </div>

        {/* Branding Title */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h2 className="font-epilogue text-2xl font-extrabold tracking-tight text-neutral-800 dark:text-neutral-100 mb-1">
            Mitra <span className="text-primary">Food Rescue</span>
          </h2>
          <p className="text-sm text-neutral-400 dark:text-neutral-500 font-medium tracking-wide uppercase mb-6">
            Penyelamat Makanan Mitra
          </p>
        </motion.div>

        {/* Dynamic Status Message Loader */}
        <div className="h-8 flex items-center justify-center overflow-hidden w-64 md:w-80">
          <AnimatePresence mode="wait">
            <motion.p
              key={statusIndex}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25, ease: 'easeInOut' }}
              className="text-sm text-neutral-600 dark:text-neutral-300 font-medium"
            >
              {statusMessages[statusIndex]}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* Mini progress line helper at the very bottom */}
        <div className="w-32 h-1 bg-neutral-100 dark:bg-neutral-800 rounded-full mt-4 overflow-hidden relative">
          <motion.div
            className="absolute left-0 top-0 bottom-0 bg-primary"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </motion.div>
  );
}
