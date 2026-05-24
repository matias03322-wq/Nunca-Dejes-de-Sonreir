import React, { useEffect, useRef, useState } from 'react';
import * as faceapi from 'face-api.js';
import { motion, AnimatePresence } from 'framer-motion';
import { Loader2, AlertCircle, Heart } from 'lucide-react';

const CDN_MODELS_URL = 'https://justadudewhohacks.github.io/face-api.js/models';

const ROMANTIC_PHRASES = {
  PRECIOSA: [
    "Sonríe hermosa 🌸",
    "Tu sonrisa ilumina todo ✨",
    "Qué bonita energía tienes 💖",
    "Muéstrame esa sonrisa preciosa 🌷",
    "Tu alegría hace magia 🌟",
    "Eres luz pura ✨",
    "Regálanos una sonrisa bella 💕",
    "Tu brillo es único 🌸",
    "Hoy te ves increíble ✨",
    "La felicidad te queda hermosa 💖",
    "Tu sonrisa transmite paz 🌷",
    "Qué linda vibra tienes 🌟",
    "Tu sonrisa merece ser admirada ✨",
    "Hay algo mágico en tu felicidad 💫",
    "Tu energía ilumina la pantalla 🌸",
    "Sonríe princesa ✨",
    "Tu sonrisa es arte 🎨",
    "El mundo se ve más bonito contigo 💖",
    "Cada sonrisa tuya ilumina corazones 🌷",
    "Eres un jardín lleno de luz 🌸"
  ],
  NEUTRAL: [
    "Tu sonrisa es única ✨",
    "La felicidad te queda bien 🌟",
    "Tu energía ilumina 💫",
    "Sonreír te hace increíble 😊",
    "Tu vibra es hermosa 🌸",
    "El mundo necesita más sonrisas como la tuya 💖",
    "Brillas naturalmente ✨",
    "Tu felicidad se siente 🌟",
    "Hay magia en tu sonrisa 💫",
    "Tu energía transmite paz 🌈",
    "Qué bonita vibra tienes ✨",
    "Tu sonrisa alegra el ambiente 🌸",
    "Tu felicidad ilumina todo 💖",
    "Tu esencia brilla 🌟",
    "Sonríe, el mundo mejora contigo ✨"
  ],
PRECIOSO: [
  "Sonríe campeón 😎",
  "Muéstrame esa mejor sonrisa 🔥",
  "Tu energía se siente fuerte ⚡",
  "Listo para brillar ✨",
  "Esa actitud está increíble 😎",
  "La confianza te queda bien 🔥",
  "Tu sonrisa transmite poder 💯",
  "Qué buena vibra tienes ✨",
  "Tu energía ilumina 🌟",
  "Sonríe crack 😎",
  "Tu actitud hace la diferencia 🔥",
  "La felicidad también se ve fuerte 💪",
  "Esa vibra positiva se nota ✨",
  "Hoy viniste a brillar 🌟",
  "Tu sonrisa tiene presencia 😎",
  "Se siente la buena energía 🔥",
  "El carisma está activado ✨",
  "Tu sonrisa inspira confianza 💯",
  "Sonríe legendario 😎",
  "Tu vibra está en otro nivel 🔥"
]
};

export default function CameraView({ mode, onSuccess }) {
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const canvasRef = useRef(null);
  const animationFrameRef = useRef(null);

  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [smileIntensity, setSmileIntensity] = useState(0); // 0 to 1

  // Text rotation
  useEffect(() => {
    setPhraseIndex(0); // Reset index on mode change
    const interval = setInterval(() => {
      setPhraseIndex(prev => (prev + 1) % ROMANTIC_PHRASES[mode].length);
    }, 4000);
    return () => clearInterval(interval);
  }, [mode]);

  useEffect(() => {
    let isMounted = true;
    let smileStartTime = null;

    const loadModelsAndStartCamera = async () => {
      try {
        setIsLoading(true);
        await Promise.all([
          faceapi.nets.tinyFaceDetector.loadFromUri(CDN_MODELS_URL),
          faceapi.nets.faceExpressionNet.loadFromUri(CDN_MODELS_URL)
        ]);

        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'user', width: { ideal: 1280 }, height: { ideal: 720 } },
          audio: false
        });

        if (videoRef.current && isMounted) {
          videoRef.current.srcObject = stream;
          streamRef.current = stream;
        }
        if (isMounted) setIsLoading(false);
      } catch (err) {
        console.error(err);
        if (isMounted) {
          setError('No pudimos acceder a tu cámara. Por favor, verifica los permisos.');
          setIsLoading(false);
        }
      }
    };

    loadModelsAndStartCamera();

    const capturePhoto = () => {
      if (!videoRef.current || !canvasRef.current) return null;
      const video = videoRef.current;
      const canvas = canvasRef.current;

      // Calculate aspect ratio for a square crop to match the circular view
      const size = Math.min(video.videoWidth, video.videoHeight);
      const startX = (video.videoWidth - size) / 2;
      const startY = (video.videoHeight - size) / 2;

      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext('2d');

      // Flip horizontally to match the mirrored video feed
      ctx.translate(size, 0);
      ctx.scale(-1, 1);

      ctx.drawImage(video, startX, startY, size, size, 0, 0, size, size);
      return canvas.toDataURL('image/jpeg', 0.9);
    };

    const detectSmile = async () => {
      if (!videoRef.current || videoRef.current.paused || videoRef.current.ended) {
        animationFrameRef.current = requestAnimationFrame(detectSmile);
        return;
      }

      const detections = await faceapi.detectSingleFace(
        videoRef.current,
        new faceapi.TinyFaceDetectorOptions()
      ).withFaceExpressions();

      if (detections && isMounted) {
        const happyScore = detections.expressions.happy;
        setSmileIntensity(happyScore);

        if (happyScore > 0.8) {
          if (!smileStartTime) {
            smileStartTime = Date.now();
          } else if (Date.now() - smileStartTime >= 1500) {
            // Smile held for over 1.5 seconds -> SUCCESS
            cancelAnimationFrame(animationFrameRef.current);
            const photoUrl = capturePhoto();

            // Stop camera
            if (streamRef.current) {
              streamRef.current.getTracks().forEach(track => track.stop());
            }
            onSuccess(photoUrl);
            return; // Stop loop
          }
        } else {
          smileStartTime = null;
        }
      } else if (isMounted) {
        setSmileIntensity(0);
        smileStartTime = null;
      }

      if (isMounted) {
        animationFrameRef.current = requestAnimationFrame(detectSmile);
      }
    };

    const handleVideoPlay = () => {
      animationFrameRef.current = requestAnimationFrame(detectSmile);
    };

    const videoEl = videoRef.current;
    if (videoEl) {
      videoEl.addEventListener('play', handleVideoPlay);
    }

    return () => {
      isMounted = false;
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
      if (videoEl) videoEl.removeEventListener('play', handleVideoPlay);
      if (streamRef.current) streamRef.current.getTracks().forEach(track => track.stop());
    };
  }, [onSuccess]);

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center p-8 bg-glass rounded-3xl text-center max-w-md">
        <AlertCircle className="w-16 h-16 text-red-500 mb-4" />
        <h2 className="text-2xl font-serif text-white mb-2">Permisos Denegados</h2>
        <p className="text-zinc-300 mb-8 font-sans leading-relaxed">{error}</p>
        <button
          onClick={() => window.location.reload()}
          className="px-8 py-3 bg-gradient-to-r from-luxury-magenta to-pink-600 text-white rounded-full font-semibold transition-all hover:scale-105 shadow-[0_0_15px_rgba(236,72,153,0.5)]"
        >
          Reintentar
        </button>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center px-4 pt-16">

      {/* Hidden canvas for capturing the photo */}
      <canvas ref={canvasRef} className="hidden" />

      {/* Romantic Phrases */}
      <div className="absolute top-12 left-0 right-0 h-32 flex items-center justify-center z-30 px-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={phraseIndex}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="text-center"
          >
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-serif text-luxury-cream text-glow-gold max-w-3xl leading-relaxed italic">
              "{ROMANTIC_PHRASES[mode][phraseIndex]}"
            </h2>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Camera Container */}
      <div className="relative flex flex-col items-center justify-center mt-16">

        {isLoading && (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-luxury-dark/50 backdrop-blur-md rounded-full border border-luxury-gold/30">
            <Loader2 className="w-10 h-10 text-luxury-gold animate-spin mb-3" />
            <p className="text-luxury-cream font-serif text-sm animate-pulse tracking-widest uppercase">Despertando la magia...</p>
          </div>
        )}

        {/* The Circular Camera Frame */}
        <div className="camera-frame w-72 h-72 md:w-96 md:h-96 rounded-full overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.8)] relative z-10 bg-black">
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className="w-full h-full object-cover scale-x-[-1]"
          />
        </div>

        {/* Dynamic Smile Meter */}
        <div className="mt-12 w-64 md:w-80 flex flex-col items-center gap-3">
          <div className="relative w-full h-2 bg-white/10 rounded-full overflow-hidden shadow-inner">
            <motion.div
              className="absolute top-0 left-0 h-full bg-gradient-to-r from-pink-500 via-pink-400 to-luxury-gold"
              initial={{ width: 0 }}
              animate={{ width: `${smileIntensity * 100}%` }}
              transition={{ ease: "linear", duration: 0.1 }}
              style={{
                boxShadow: smileIntensity > 0.5 ? '0 0 15px rgba(236,72,153,0.8)' : 'none'
              }}
            />
          </div>

          <motion.div
            animate={{
              scale: 1 + smileIntensity * 0.3,
              filter: `drop-shadow(0 0 ${smileIntensity * 15}px rgba(236,72,153,${smileIntensity}))`
            }}
            transition={{ ease: "linear", duration: 0.1 }}
          >
            <Heart
              className={`w-6 h-6 transition-colors duration-200 ${smileIntensity > 0.8 ? 'text-pink-400 fill-pink-400' : 'text-zinc-500'}`}
            />
          </motion.div>
        </div>

      </div>
    </div>
  );
}
