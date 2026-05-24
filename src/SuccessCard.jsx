import React, { useEffect, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import html2canvas from 'html2canvas';
import { Download, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

const FINAL_MESSAGES = {
  PRECIOSA: [
    "“Querida sonrisa hermosa 🌸\n\nAcabas de iluminar este momento con una energía increíble.\nTu sonrisa transmite paz, alegría y una luz difícil de olvidar.\n\nNunca dejes de sonreír, porque personas como tú hacen el mundo más bonito ✨”",
    "“Hola preciosa 💖\n\nTu sonrisa tiene algo mágico.\nNo solo ilumina la pantalla… también transmite felicidad.\n\nSigue brillando así, porque tu energía es realmente especial 🌷”",
    "“Para la flor más bella 🌸\n\nHay sonrisas normales…\ny luego está la tuya.\n\nDulce, brillante y llena de vida ✨\n\nNunca pierdas esa luz tan bonita 💖”"
  ],
  PRECIOSO: [
    "“Campeón 😎\n\nTu sonrisa transmite seguridad, buena energía y mucha actitud.\n\nPersonas como tú iluminan cualquier lugar con su vibra positiva 🔥\n\nSigue brillando siempre ✨”",
    "“Crack total 💯\n\nLa cámara detectó algo poderoso:\nuna sonrisa auténtica.\n\nNunca pierdas esa energía que transmites 😎\nPorque realmente marca la diferencia ⚡”",
    "“Sonrisa legendaria detectada 🔥\n\nTu actitud y energía hacen que todo se vea mejor.\n\nSigue sonriendo así, porque transmites pura buena vibra ✨”"
  ],
  NEUTRAL: [
    "“Tu sonrisa es única ✨\n\nHay algo especial en la felicidad genuina…\ny la tuya acaba de iluminar este momento 🌟\n\nNunca dejes de compartir esa energía tan bonita 💫”",
    "“Hola 🌸\n\nTu sonrisa transmite tranquilidad, alegría y mucha luz.\n\nEl mundo necesita más personas que brillen como tú ✨”",
    "“Una sonrisa puede cambiarlo todo 💖\n\nY la tuya acaba de hacerlo.\n\nGracias por compartir este momento lleno de buena energía 🌟”"
  ]
};

export default function SuccessCard({ photoDataUrl, mode, onReset }) {
  const cardRef = useRef(null);
  const [isDownloading, setIsDownloading] = useState(false);
  
  // Select a random letter for the chosen mode once when component mounts
  const [message] = useState(() => {
    const options = FINAL_MESSAGES[mode] || FINAL_MESSAGES.NEUTRAL;
    return options[Math.floor(Math.random() * options.length)];
  });

  useEffect(() => {
    // Trigger luxurious gold and magenta confetti
    const duration = 4 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 100 };

    const randomInRange = (min, max) => Math.random() * (max - min) + min;

    const interval = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      
      confetti(Object.assign({}, defaults, { 
        particleCount, 
        colors: ['#d4af37', '#5c1042', '#f3e5ab', '#fdfbf7', '#ec4899'],
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } 
      }));
      confetti(Object.assign({}, defaults, { 
        particleCount, 
        colors: ['#d4af37', '#5c1042', '#f3e5ab', '#fdfbf7', '#ec4899'],
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } 
      }));
    }, 250);
    
    return () => clearInterval(interval);
  }, []);

  const handleDownload = async () => {
    if (!cardRef.current) return;
    try {
      setIsDownloading(true);
      const canvas = await html2canvas(cardRef.current, {
        backgroundColor: '#0f0412', // luxury-dark
        scale: 2, // high res
        useCORS: true,
        logging: false
      });
      
      const image = canvas.toDataURL('image/jpeg', 0.95);
      const link = document.createElement('a');
      link.href = image;
      link.download = 'mi-sonrisa-musa.jpg';
      link.click();
    } catch (err) {
      console.error('Failed to capture card', err);
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center p-4 max-h-screen overflow-y-auto w-full pt-12 pb-24">
      
      {/* The Printable Card */}
      <motion.div 
        ref={cardRef}
        initial={{ scale: 0.8, opacity: 0, y: 30 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 100, damping: 20 }}
        className="relative bg-luxury-dark border border-luxury-gold/40 p-8 rounded-[2rem] shadow-[0_20px_60px_rgba(0,0,0,0.8),0_0_40px_rgba(212,175,55,0.15)] flex flex-col items-center max-w-sm md:max-w-md w-full mb-8 z-30"
      >
        {/* Decorative background within card */}
        <div className="absolute inset-0 bg-gradient-to-b from-luxury-plum/30 to-transparent rounded-[2rem] pointer-events-none" />
        
        {/* Photo Frame */}
        <div className="relative w-48 h-48 md:w-56 md:h-56 rounded-full p-2 bg-gradient-to-tr from-luxury-gold via-yellow-200 to-luxury-gold shadow-2xl mb-8">
          <div className="w-full h-full rounded-full overflow-hidden border-4 border-luxury-dark bg-black">
            {photoDataUrl && (
              <img 
                src={photoDataUrl} 
                alt="Tu sonrisa capturada" 
                className="w-full h-full object-cover"
              />
            )}
          </div>
          
          {/* Sparkle icon overlapping the frame */}
          <div className="absolute -bottom-2 -right-2 bg-luxury-dark p-2 rounded-full border border-luxury-gold shadow-[0_0_15px_rgba(212,175,55,0.6)]">
            <Sparkles className="w-6 h-6 text-luxury-gold" />
          </div>
        </div>

        {/* Romantic Message */}
        <div className="text-center relative z-10 mt-2">
          <p className="font-serif text-lg md:text-xl text-luxury-cream text-glow-gold leading-relaxed italic whitespace-pre-wrap">
            {message}
          </p>
        </div>

        {/* Branding Footer on card */}
        <div className="mt-8 text-luxury-gold/60 font-sans text-sm tracking-[0.2em] uppercase">
          Smile Bloom
        </div>
      </motion.div>

      {/* Action Buttons (Not included in the downloaded image) */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.5 }}
        className="flex flex-col sm:flex-row gap-4 z-30 w-full max-w-md px-4"
      >
        <button
          onClick={handleDownload}
          disabled={isDownloading}
          className={`flex-1 flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-luxury-gold to-yellow-600 hover:from-yellow-500 hover:to-yellow-400 text-luxury-dark rounded-full font-bold text-lg transition-all shadow-[0_0_20px_rgba(212,175,55,0.4)] disabled:opacity-70 disabled:cursor-not-allowed`}
        >
          {isDownloading ? (
            <span className="animate-pulse">Guardando...</span>
          ) : (
            <>
              <Download className="w-5 h-5" />
              <span>💾 Guardar Recuerdo</span>
            </>
          )}
        </button>

        <button
          onClick={onReset}
          className="flex-1 flex items-center justify-center gap-2 px-6 py-4 bg-white/10 hover:bg-white/20 text-luxury-cream border border-white/20 rounded-full font-bold text-lg transition-all backdrop-blur-md"
        >
          <Sparkles className="w-5 h-5" />
          <span>✨ Volver a sonreír ✨</span>
        </button>
      </motion.div>

    </div>
  );
}
