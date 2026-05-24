import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Flower2, Star, Flame } from 'lucide-react';
import CameraView from './CameraView';
import SuccessCard from './SuccessCard';

const MODES = {
  PRECIOSA: { id: 'PRECIOSA', icon: Flower2, label: 'PRECIOSA', color: 'pink' },
  NEUTRAL: { id: 'NEUTRAL', icon: Star, label: 'NEUTRAL', color: 'gold' },
  PRECIOSO: { id: 'PRECIOSO', icon: Flame, label: 'PRECIOSO', color: 'orange' }
};

const BackgroundParticles = () => {
  const particles = Array.from({ length: 25 });
  return (
    <div className="particles-container">
      {particles.map((_, i) => (
        <div
          key={i}
          className="absolute rounded-full bg-white opacity-20"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            width: `${Math.random() * 4 + 1}px`,
            height: `${Math.random() * 4 + 1}px`,
            boxShadow: Math.random() > 0.5 ? '0 0 10px 2px rgba(255,255,255,0.5)' : 'none',
            animation: `float-${['slow', 'medium', 'fast'][Math.floor(Math.random() * 3)]} ${Math.random() * 3 + 3}s ease-in-out infinite`,
            animationDelay: `${Math.random() * 5}s`
          }}
        />
      ))}
    </div>
  );
};

export default function App() {
  const [appState, setAppState] = useState('CAMERA'); // 'CAMERA' or 'SUCCESS'
  const [activeMode, setActiveMode] = useState(MODES.PRECIOSA.id);
  const [capturedPhoto, setCapturedPhoto] = useState(null);

  const handleSuccess = (photoDataUrl) => {
    setCapturedPhoto(photoDataUrl);
    setAppState('SUCCESS');
  };

  const handleReset = () => {
    setCapturedPhoto(null);
    setAppState('CAMERA');
  };

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-luxury-dark via-luxury-plum to-luxury-magenta overflow-hidden flex flex-col items-center justify-center font-sans text-luxury-cream">

      {/* Dynamic luxury background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-luxury-magenta/20 via-transparent to-transparent opacity-60" />
      <BackgroundParticles />

      <AnimatePresence mode="wait">
        {appState === 'CAMERA' && (
          <motion.div
            key="camera-view"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="w-full h-full flex items-center justify-center absolute inset-0 z-10"
          >
            <CameraView mode={activeMode} onSuccess={handleSuccess} />

            {/* Mode Selection Panel */}
            <div className="absolute bottom-8 right-8 z-50 flex flex-col md:flex-row gap-2 bg-glass p-3 rounded-3xl md:rounded-full">
              {Object.values(MODES).map((mode) => {
                const Icon = mode.icon;
                const isActive = activeMode === mode.id;
                return (
                  <button
                    key={mode.id}
                    onClick={() => setActiveMode(mode.id)}
                    className={`relative flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-500 ease-out ${isActive ? 'bg-white/20 scale-105' : 'hover:bg-white/10'
                      }`}
                  >
                    {isActive && (
                      <div className="absolute inset-0 rounded-full border border-pink-400/60 animate-pulse-glow-pink" />
                    )}
                    <Icon className={`w-5 h-5 ${isActive ? 'text-pink-300 drop-shadow-[0_0_8px_rgba(244,114,182,0.8)]' : 'text-zinc-400'}`} />
                    <span className={`text-sm font-medium ${isActive ? 'text-luxury-cream' : 'text-zinc-400'}`}>
                      {mode.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}

        {appState === 'SUCCESS' && (
          <motion.div
            key="success-view"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="w-full h-full flex items-center justify-center absolute inset-0 z-20"
          >
            <SuccessCard photoDataUrl={capturedPhoto} mode={activeMode} onReset={handleReset} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
