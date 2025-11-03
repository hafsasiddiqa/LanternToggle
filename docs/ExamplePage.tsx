// Example usage of the standalone lantern toggle
import React, { useState, useEffect } from 'react';
import StandaloneLanternToggle from '@/components/toggles/StandaloneLanternToggle';

export default function ExamplePage() {
  const [isLanternOn, setIsLanternOn] = useState(false);

  // Load saved theme preference from localStorage
  useEffect(() => {
    const savedTheme = localStorage.getItem('lantern-theme');
    if (savedTheme) {
      setIsLanternOn(savedTheme === 'dark');
    }
  }, []);

  // Save theme preference to localStorage
  const handleToggle = (isOn: boolean) => {
    setIsLanternOn(isOn);
    localStorage.setItem('lantern-theme', isOn ? 'dark' : 'light');
  };

  return (
    <main className={`min-h-screen flex flex-col items-center justify-center p-4 sm:p-6 md:p-8 transition-colors duration-700 ${
      isLanternOn 
        ? "bg-gradient-to-br from-[#0F2D16] via-[#1A3E2F] to-[#2C5F3D]" 
        : "bg-gradient-to-br from-sky-100 via-blue-50 to-white"
    }`}>
      <h1 className={`text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 px-2 transition-colors duration-700 ${
        isLanternOn ? "text-[#34D399]" : "text-gray-800"
      }`}>
        Lantern Toggle Demo
      </h1>
      <p className={`text-base sm:text-lg md:text-xl mb-6 sm:mb-8 px-2 max-w-2xl mx-auto animate-pulse transition-colors duration-700 ${
        isLanternOn ? "text-[#34D399]" : "text-gray-600"
      }`}>
        Click the lantern to experience the magic of day and night
      </p>
      
      <div className="flex flex-col items-center justify-center mt-4">
        <StandaloneLanternToggle 
          defaultOn={isLanternOn}
          onToggle={handleToggle}
        />
      </div>
      
      <p className={`mt-8 text-sm px-4 text-center ${
        isLanternOn ? "text-[#10B981]" : "text-gray-500"
      }`}>
        This is a standalone lantern toggle that can be easily integrated into any React project.
        It includes animations, sound effects, and customizable options.
      </p>
    </main>
  );
}