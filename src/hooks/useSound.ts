"use client";
import React from "react";
import { useRef } from "react";


export function useSound(soundFile: string, volume: number = 0.6) {
  const audioRef = useRef<HTMLAudioElement | null>(null);



  React.useEffect(() => {
    audioRef.current = new Audio(soundFile);
    audioRef.current.volume = volume;
    audioRef.current.loop = true;
    
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, [soundFile, volume]);

  const play = () => {
    audioRef.current?.play();
  };

  const stop = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  };

  return { play, stop };
}