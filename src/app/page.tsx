"use client";

import React, { useState } from "react";
import LanternToggle from "@/components/toggles/LanternToggle";
import FloatingBubbles from "@/components/FloatingBubbles";
import SoundTest from "@/components/SoundTest";

export default function HomePage() {
  const [isLanternOn, setIsLanternOn] = useState(false);
  
  const toggleLantern = () => {
    setIsLanternOn(!isLanternOn);
  };
  
  return (
    <main className={`min-h-screen flex flex-col items-center justify-center p-4 sm:p-6 md:p-8 transition-colors duration-700 ${
      isLanternOn 
        ? "bg-gradient-to-br from-[#0F2D16] via-[#1A3E2F] to-[#2C5F3D]" 
        : "bg-gradient-to-br from-neutral-lightest via-neutral-lighter to-neutral-light"
    }`}>
      {!isLanternOn && <FloatingBubbles />}
      <div className="w-full max-w-4xl mx-auto text-center z-10 relative">
        <h1 className={`text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 px-2 transition-colors duration-700 ${
          isLanternOn ? "text-[#34D399]" : "text-forest-dark"
        }`}>
          Illuminate Your Path
        </h1>
        <p className={`text-base sm:text-lg md:text-xl mb-6 sm:mb-8 px-2 max-w-2xl mx-auto animate-pulse transition-colors duration-700 ${
          isLanternOn ? "text-[#34D399]" : "text-forest-medium"
        }`}>
          Toggle the lantern to experience the magic of day and night
        </p>
        
        <div className="flex flex-col items-center justify-center mt-4">
          <LanternToggle isOn={isLanternOn} toggleLantern={toggleLantern} />
        </div>
        
        <p className={`mt-6 sm:mt-8 text-sm sm:text-base px-2 transition-colors duration-700 ${
          isLanternOn ? "text-[#10B981]" : "text-forest-light"
        }`}>
          Click the lantern to toggle between day and night modes
        </p>
        
        
        
        {/* Sound Debug Component - Remove in production */}
        <div className="mt-8 w-full max-w-md mx-auto">
          <SoundTest />
        </div>
      </div>
    </main>
  );
}