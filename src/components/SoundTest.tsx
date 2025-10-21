'use client';

import React, { useEffect } from 'react';
import useSound from '@/hooks/useSound';

const SoundTest: React.FC = () => {
  const { playSound, stopAllSounds, loaded } = useSound({
    water: {
      src: "/sounds/water.mp3",
      config: { volume: 0.6, loop: false }
    },
    birds: {
      src: "/sounds/birds.mp3",
      config: { volume: 0.4, loop: false }
    }
  });

  useEffect(() => {
    console.log('Sound hook loaded state:', loaded);
  }, [loaded]);

  return (
    <div className="p-4 bg-gray-100 rounded-lg">
      <h3 className="text-lg font-bold mb-2">Sound Test</h3>
      
      <div className="flex flex-col space-y-2">
        <button 
          onClick={() => playSound('water')}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:opacity-50"
          disabled={!loaded}
        >
          Play Water Sound
        </button>
        
        <button 
          onClick={() => playSound('birds')}
          className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 disabled:opacity-50"
          disabled={!loaded}
        >
          Play Birds Sound
        </button>
        
        <button 
          onClick={stopAllSounds}
          className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
        >
          Stop All Sounds
        </button>
        
        <div className="mt-2">
          <p>Status: <span className={loaded ? "text-green-600" : "text-red-600"}>{loaded ? "Loaded" : "Loading..."}</span></p>
        </div>
      </div>
    </div>
  );
};

export default SoundTest;