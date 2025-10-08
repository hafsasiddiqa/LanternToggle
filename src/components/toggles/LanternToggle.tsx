"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { Inter } from "next/font/google";
import { useSound } from "@/hooks/useSound";

// Font
const inter = Inter({ subsets: ["latin"], weight: ["400", "600"] });

const LanternToggle: React.FC = () => {
  const [isOn, setIsOn] = useState(false);

  // Lantern water sound
  const { play: playWater, stop: stopWater } = useSound("/sounds/water.mp3", 0.6);
  // Ambient background music
  const { play: playMusic, stop: stopMusic } = useSound("/sounds/birds.mp3", 0.4);

  const handleLanternClick = () => {
    setIsOn((prev) => {
      const newState = !prev;
      if (newState) {
        playWater();
        playMusic();
      } else {
        stopWater();
        stopMusic();
      }
      return newState;
    });
  };

  return (
    <div
      className={`relative flex flex-col items-center justify-center p-4 rounded-2xl shadow-md transition-colors duration-700 ${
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
      <div className="w-6 h-1 rounded-t-full bg-gray-500 z-10" />
      <div className="w-[2px] h-12 bg-gray-500 z-10" />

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
        className={`relative w-20 h-28 sm:w-28 sm:h-36 md:w-32 md:h-40 rounded-full flex items-center justify-center cursor-pointer shadow-xl border-2 ${
          isOn
            ? "bg-gradient-to-b from-yellow-200 via-yellow-300 to-orange-400 border-yellow-300 shadow-yellow-500/50"
            : "bg-gray-400 border-gray-500 shadow-gray-600/40"
        }`}
      >
        <span className="text-2xl sm:text-3xl">{isOn ? "🌙" : "💡"}</span>

        {isOn && (
          <motion.div
            className="absolute inset-0 rounded-full bg-yellow-300 opacity-40 blur-2xl"
            animate={{ opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        )}
      </motion.div>

      {/* Label */}
      <p
        className={`${inter.className} mt-3 text-sm sm:text-base font-semibold ${
          isOn ? "text-yellow-200" : "text-gray-700"
        }`}
      >
        {isOn ? "✨ Lantern Lit ✨" : "Lantern Unlit"}
      </p>
      <p
        className={`${inter.className} mt-2 text-sm italic ${
          isOn ? "text-purple-200" : "text-gray-500"
        }`}
      >
        {isOn
          ? "Glowing softly by the Han River…"
          : "Awaiting the first spark of light 🌙"}
      </p>
    
    {/* Han River Full Reflection */}
{isOn && (
  <motion.div
    className="absolute bottom-0 left-0 w-full h-1/2 overflow-hidden pointer-events-none"
    initial={{ opacity: 0 }}
    animate={{ opacity: [0.3, 0.6, 0.4] }}
    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
  >
    {/* Base glowing water gradient */}
    <div className="absolute inset-0 bg-gradient-to-b from-yellow-200/20 via-yellow-300/10 to-transparent blur-3xl" />

    {/* Ripple bands */}
    {Array.from({ length: 12 }).map((_, i) => (
      <motion.div
        key={i}
        className="absolute w-full h-[2px] bg-yellow-200/20"
        style={{ bottom: `${i * 20}px` }}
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
      animate={{ y: [0, 10, 0] }}
      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
    />
  </motion.div>
)}

    </div>
    
);
};

    

export default LanternToggle;
