import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

// Simple sound hook implementation for the standalone component
interface SoundConfig {
  src: string;
  volume: number;
  loop: boolean;
}

interface SoundInstance {
  audio: HTMLAudioElement;
  name: string;
}

const useSimpleSound = (soundOptions: Record<string, Omit<SoundConfig, 'src'> & { src?: string }>) => {
  const [loaded, setLoaded] = useState(false);
  const [soundInstances, setSoundInstances] = useState<SoundInstance[]>([]);

  useEffect(() => {
    // Check if sounds exist and are accessible
    setLoaded(true); // Simplified - in a real implementation, you'd check file existence
  }, []);

  const playSound = (soundName: string) => {
    if (soundOptions[soundName]?.src) {
      const audio = new Audio(soundOptions[soundName].src);
      audio.volume = soundOptions[soundName].volume || 0.5;
      audio.loop = soundOptions[soundName].loop || false;
      
      audio.play().catch(e => console.error("Error playing sound:", e));
      
      // Keep track of the audio instance
      setSoundInstances(prev => [...prev, { audio, name: soundName }]);
    }
  };

  const stopAllSounds = () => {
    soundInstances.forEach(instance => {
      instance.audio.pause();
      instance.audio.currentTime = 0;
    });
    setSoundInstances([]);
  };

  return { playSound, stopAllSounds, loaded };
};

interface LanternToggleProps {
  isOn?: boolean;
  defaultOn?: boolean;
  onToggle?: (isOn: boolean) => void;
  sounds?: {
    water?: string;
    birds?: string;
  };
  className?: string;
}

const StandaloneLanternToggle: React.FC<LanternToggleProps> = ({ 
  isOn: controlledIsOn, 
  defaultOn = false, 
  onToggle, 
  sounds = { water: '/sounds/water.mp3', birds: '/sounds/birds.mp3' },
  className = '' 
}) => {
  const [internalIsOn, setInternalIsOn] = useState(defaultOn);
  const isOn = controlledIsOn !== undefined ? controlledIsOn : internalIsOn;

  // Use internal state if uncontrolled, otherwise use controlled state
  const toggleLantern = () => {
    const newState = !isOn;
    if (controlledIsOn === undefined) {
      setInternalIsOn(newState);
    }
    onToggle?.(newState);
  };

  // Initialize sound hook with water and birds sounds
  const { playSound, stopAllSounds, loaded } = useSimpleSound({
    water: {
      src: sounds.water,
      volume: 0.6,
      loop: true
    },
    birds: {
      src: sounds.birds,
      volume: 0.4,
      loop: true
    }
  });

  const handleLanternClick = () => {
    if (!isOn) {
      // Play sounds when turning on (only if sounds are loaded)
      if (loaded) {
        playSound('water');
        playSound('birds');
      }
    } else {
      // Stop all sounds when turning off
      stopAllSounds();
    }
    // Call the parent function to handle the toggle
    toggleLantern();
  };

  return (
    <div
      className={`relative flex flex-col items-center justify-center p-3 sm:p-4 rounded-2xl shadow-md transition-colors duration-700 min-h-[300px] w-full max-w-xs ${className} ${
        isOn
          ? "bg-gradient-to-b from-black via-gray-900 to-black"
          : "bg-gradient-to-b from-sky-100 via-blue-50 to-white"
      }`}
    >
      {/* Stars (local, only inside card) */}
      {isOn && (
        <div className="absolute top-2 left-2 w-[90%] h-[40%] overflow-hidden">
          {Array.from({ length: 20 }).map((_, i) => (
            <motion.span
              key={i}
              className="absolute w-[2px] h-[2px] bg-white rounded-full"
              initial={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                opacity: 0,
              }}
              animate={{ opacity: [0, 1, 0] }}
              transition={{
                duration: Math.random() * 2 + 1,
                repeat: Infinity,
              }}
            />
          ))}
        </div>
      )}

      {/* Lantern hanging hook */}
      <div className="w-5 h-1 sm:w-6 h-1 rounded-t-full bg-gray-500 z-10" />
      <div className="w-[2px] h-8 sm:h-12 bg-gray-500 z-10" />

      {/* Lantern body */}
      <motion.div
        onClick={handleLanternClick}
        animate={{
          rotate: isOn ? [0, -2, 2, -1, 0] : 0, // softer swing
        }}
        transition={{
          duration: 4,
          repeat: isOn ? Infinity : 0,
          ease: "easeInOut",
        }}
        className={`relative w-16 h-24 sm:w-20 sm:h-28 md:w-24 md:h-32 lg:w-28 lg:h-36 xl:w-32 xl:h-40 rounded-full flex items-center justify-center cursor-pointer shadow-xl border-2 ${
          isOn
            ? "bg-gradient-to-b from-yellow-200 via-yellow-300 to-orange-400 border-yellow-300 shadow-yellow-500/50"
            : "bg-gray-400 border-gray-500 shadow-gray-600/40"
        }`}
      >
        <span className="text-xl sm:text-2xl md:text-3xl lg:text-4xl">{
          isOn ? "🌙" : "💡"
        }</span>

        {isOn && (
          <motion.div
            className="absolute inset-0 rounded-full bg-yellow-300 opacity-40 blur-xl sm:blur-2xl"
            animate={{ opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        )}
      </motion.div>

      {/* Label */}
      <p
        className={`mt-3 text-xs sm:text-sm md:text-base font-semibold ${
          isOn ? "text-yellow-200" : "text-gray-700"
        }`}
      >
        {isOn ? "✨ Lantern Lit ✨" : "Lantern Unlit"}
      </p>
      <p
        className={`mt-1 sm:mt-2 text-xs sm:text-sm italic ${
          isOn ? "text-purple-200" : "text-gray-500"
        }`}
      >
        {isOn
          ? "Glowing softly by the Han River…"
          : "Awaiting the first spark of light 🌙"}
      </p>
      
      {/* Sound status indicator */}
      {!loaded && (
        <p className="mt-2 text-xs text-red-500 animate-pulse">
          Sounds loading... Please wait
        </p>
      )}
    
      {/* Han River Full Reflection */}
      {isOn && (
        <motion.div
          className="absolute bottom-0 left-0 w-full h-1/3 sm:h-1/2 overflow-hidden pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          {/* Base glowing water gradient */}
          <div className="absolute inset-0 bg-gradient-to-b from-yellow-200/20 via-yellow-300/10 to-transparent blur-2xl sm:blur-3xl" />

          {/* Ripple bands */}
          {Array.from({ length: 8 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-full h-[1px] sm:h-[2px] bg-yellow-200/20"
              style={{ bottom: `${i * 16}px` }}
              animate={{ scaleX: [1, 1.1, 1], opacity: [0.15, 0.35, 0.15] }}
              transition={{
                duration: 3 + i * 0.4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          ))}

          {/* Subtle wave distortion */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-b from-transparent via-yellow-200/5 to-transparent"
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>
      )}
    </div>
  );
};

export default StandaloneLanternToggle;