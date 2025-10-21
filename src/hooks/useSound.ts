import { useRef, useEffect, useState } from 'react';

interface SoundConfig {
  volume?: number;
  loop?: boolean;
}

interface UseSoundReturn {
  playSound: (soundName: string) => void;
  stopSound: (soundName: string) => void;
  stopAllSounds: () => void;
  loaded: boolean;
}

const useSound = (sounds: Record<string, { src: string; config?: SoundConfig }>): UseSoundReturn => {
  // Create refs for all audio elements
  const audioRefs = useRef<Record<string, HTMLAudioElement | null>>({});
  const [loaded, setLoaded] = useState(false);

  // Initialize audio elements
  useEffect(() => {
    const currentAudioRefs = audioRefs.current;
    let isMounted = true;
    
    // Create audio elements for each sound
    Object.keys(sounds).forEach(soundName => {
      const sound = sounds[soundName];
      
      // Create audio element and load it
      currentAudioRefs[soundName] = new Audio();
      const audio = currentAudioRefs[soundName]!;
      
      audio.src = sound.src;
      audio.volume = sound.config?.volume ?? 1;
      audio.loop = sound.config?.loop ?? false;
      
      // Preload the audio
      audio.preload = 'auto';
      
      // Mark as loaded when metadata is loaded
      audio.addEventListener('loadedmetadata', () => {
        if (isMounted) {
          setLoaded(true);
        }
      });
      
      // Load the audio file
      audio.load();
    });

    // Cleanup function to stop and remove all audio when component unmounts
    return () => {
      isMounted = false;
      Object.keys(currentAudioRefs).forEach(soundName => {
        if (currentAudioRefs[soundName]) {
          currentAudioRefs[soundName]!.pause();
          currentAudioRefs[soundName] = null;
        }
      });
    };
  }, [sounds]);

  const playSound = (soundName: string) => {
    const audio = audioRefs.current[soundName];
    if (audio) {
      // Reset to beginning
      audio.currentTime = 0;
      
      // Try to play the audio
      const playPromise = audio.play();
      
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            // Play success
            console.log(`Successfully played sound: ${soundName}`);
          })
          .catch(e => {
            // Autoplay was prevented by the browser
            console.warn(`Autoplay blocked for sound ${soundName}:`, e);
            // Show a user prompt to unmute if needed
            setLoaded(false);
          });
      }
    }
  };

  const stopSound = (soundName: string) => {
    const audio = audioRefs.current[soundName];
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
    }
  };

  const stopAllSounds = () => {
    Object.keys(audioRefs.current).forEach(soundName => {
      const audio = audioRefs.current[soundName];
      if (audio) {
        audio.pause();
        audio.currentTime = 0;
      }
    });
  };

  return {
    playSound,
    stopSound,
    stopAllSounds,
    loaded
  };
};

export default useSound;