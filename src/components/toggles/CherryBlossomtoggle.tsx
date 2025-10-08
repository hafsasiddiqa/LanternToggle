'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

interface Petal {
  id: number;
  x: number;
  y: number;
  size: number;
  rotation: number;
  opacity: number;
  color: 'pink' | 'gold';
}

interface FlowerPetal {
  id: number;
  angle: number;
  size: number;
  delay: number;
}

export default function PerfectFlowerToggle(): JSX.Element {
  const [isOn, setIsOn] = useState<boolean>(false);
  const [petals, setPetals] = useState<Petal[]>([]);
  const [flowerPetals, setFlowerPetals] = useState<FlowerPetal[]>([]);
  const [isFalling, setIsFalling] = useState<boolean>(false);
  const router = useRouter();

  // Initialize petals
  useEffect(() => {
    const petals: FlowerPetal[] = [];
    for (let i = 0; i < 8; i++) {
      petals.push({
        id: i,
        angle: i * 45,
        size: 1,
        delay: i * 0.05,
      });
    }
    setFlowerPetals(petals);
  }, []);

  // Petals falling effect for both modes
  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    interval = setInterval(() => {
      setPetals((prev) => [
        ...prev.slice(-25), // Keep only 25 petals for performance
        {
          id: Date.now() + Math.random(),
          x: Math.random() * window.innerWidth - window.innerWidth / 2,
          y: -20,
          size: Math.random() * 8 + 4,
          rotation: Math.random() * 360,
          opacity: Math.random() * 0.7 + 0.3,
          color: isOn ? 'gold' : 'pink', // Gold in dark mode, pink in light mode
        },
      ]);
    }, isOn ? 250 : 200); // Slightly slower in dark mode

    return () => clearInterval(interval);
  }, [isOn]);

  // Update petal positions for falling animation
  useEffect(() => {
    const fallInterval = setInterval(() => {
      setPetals((prev) => 
        prev.map(petal => ({
          ...petal,
          y: petal.y + (isOn ? 1.5 : 2) + Math.random() * 2, // Slower fall in dark mode
          x: petal.x + Math.sin(petal.y * 0.01) * (isOn ? 0.8 : 1), // Gentle swaying motion
          rotation: petal.rotation + (isOn ? 0.8 : 1),
        })).filter(petal => petal.y < window.innerHeight + 50) // Remove petals that fall off screen
      );
    }, 50);

    return () => clearInterval(fallInterval);
  }, [isOn]);

  const handleClick = (): void => {
    if (isOn) {
      setIsFalling(true);
      setTimeout(() => {
        setIsOn(false);
        setIsFalling(false);
      }, 700);
    } else {
      setIsOn(true);
    }
  };

  const handleHomeClick = (): void => {
    try {
      // Try using Next.js router first
      router.push('/');
    } catch (error) {
      console.log('Router navigation failed, trying window location...');
      // Fallback to window location
      if (typeof window !== 'undefined') {
        window.location.href = '/';
      }
    }
  };

  // Alternative home navigation using window.location
  const handleHomeClickAlternative = (): void => {
    if (typeof window !== 'undefined') {
      window.location.href = '/';
    }
  };

  const getPetalGradient = (color: 'pink' | 'gold'): string => {
    return color === 'pink' 
      ? 'linear-gradient(135deg, #FFB7C5 0%, #FF69B4 50%, #FF1493 100%)'
      : 'linear-gradient(135deg, #FFD700 0%, #FFA500 50%, #DAa520 100%)';
  };

  const getPetalShadow = (color: 'pink' | 'gold'): string => {
    return color === 'pink'
      ? '0 0 8px rgba(255, 182, 193, 0.6)'
      : '0 0 8px rgba(255, 215, 0, 0.6)';
  };

  return (
    <div
      className="fixed inset-0 flex items-center justify-center p-8 transition-colors duration-700"
      style={{
        backgroundColor: isOn ? 'black' : 'white',
      }}
    >
      

      {/* Alternative home link for maximum compatibility */}
      <a 
        href="/"
        className="absolute top-6 right-6 z-50 px-6 py-3 rounded-full font-semibold text-sm transition-all duration-500 hover:scale-105 active:scale-95 shadow-lg backdrop-blur-sm border-0 cursor-pointer no-underline"
        style={{
          backgroundColor: isOn ? 'rgba(218, 165, 32, 0.2)' : 'rgba(255, 182, 193, 0.2)',
          color: isOn ? '#FFD700' : '#FF69B4',
          border: 'none',
          boxShadow: isOn 
            ? '0 4px 20px rgba(218, 165, 32, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.2)'
            : '0 4px 20px rgba(255, 182, 193, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.4)',
          WebkitBackdropFilter: 'blur(10px)',
          backdropFilter: 'blur(10px)',
        }}
      >
       🏠
      </a>

      <button
        onClick={handleClick}
        className="relative w-40 h-40 transition-all duration-700 flex items-center justify-center border-0 cursor-pointer"
        aria-label={isOn ? "Turn off flower" : "Turn on flower"}
      >
        {/* Glow */}
        <div
          className="absolute inset-0 rounded-full opacity-20 blur-xl transition-all duration-700"
          style={{
            background: isOn
              ? 'radial-gradient(circle, #A9A9A9 0%, #696969 50%, #2F2F2F 100%)'
              : 'radial-gradient(circle, #FFB7C5 0%, #FF69B4 50%, #FF1493 100%)',
            transform: `scale(${isOn ? 1.3 : 1.1})`,
          }}
        />

        <div className="relative w-32 h-32 flex items-center justify-center">
          {/* Flower Petals */}
          {flowerPetals.map((petal) => (
            <div
              key={petal.id}
              className="absolute w-16 h-16"
              style={{
                transform: isFalling
                  ? `rotate(${petal.angle}deg) translateY(-150px) scale(0)`
                  : `rotate(${petal.angle}deg) translateY(-50px) scale(${isOn ? 1 : 0.9})`,
                opacity: isFalling ? 0 : 1,
                background: isOn
                  ? 'linear-gradient(135deg, #D3D3D3 0%, #A9A9A9 50%, #696969 100%)'
                  : 'linear-gradient(135deg, #FFB7C5 0%, #FF69B4 50%, #FF1493 100%)',
                borderRadius: '50% 50% 40% 40% / 60% 60% 40% 40%',
                boxShadow: isOn
                  ? '0 0 8px rgba(169, 169, 169, 0.6)'
                  : '0 0 15px rgba(255, 182, 193, 0.8), inset 0 0 10px rgba(255, 255, 255, 0.5)',
                filter: isOn ? 'none' : 'blur(0.5px)',
                transition: 'transform 0.7s cubic-bezier(0.22, 0.61, 0.36, 1), opacity 0.7s ease-out',
              }}
            />
          ))}

          {/* Flower Center */}
          <div
            className="w-16 h-16 rounded-full relative z-10"
            style={{
              background: isOn
                ? 'radial-gradient(circle, #DAA520 0%, #B8860B 60%, #8B6914 100%)'
                : 'radial-gradient(circle, #FFD700 0%, #FFA500 60%, #FF8C00 100%)',
              boxShadow: isOn
                ? '0 0 15px rgba(218, 165, 32, 0.5), inset 0 0 10px rgba(255, 255, 255, 0.3)'
                : '0 0 25px rgba(255, 215, 0, 0.9), inset 0 0 15px rgba(255, 255, 255, 0.7)',
              transform: `scale(${isOn ? 1.1 : 1})`,
              transition: 'transform 0.7s, box-shadow 0.7s, background 0.7s',
            }}
          >
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
              <div className="w-6 h-6 bg-white rounded-full shadow-lg" />
            </div>
          </div>
        </div>

        {/* Falling Petals - Different colors for each mode */}
        {petals.map((petal) => (
          <div
            key={petal.id}
            className="absolute pointer-events-none z-0"
            style={{
              left: `calc(50% + ${petal.x}px)`,
              top: `${petal.y}px`,
              width: `${petal.size}px`,
              height: `${petal.size}px`,
              opacity: petal.opacity,
              transform: `rotate(${petal.rotation}deg)`,
              transition: 'opacity 0.5s ease-out',
            }}
          >
            {/* Cherry blossom petal shape */}
            <div
              className="w-full h-full"
              style={{
                background: getPetalGradient(petal.color),
                borderRadius: '60% 0% 60% 0% / 60% 0% 60% 0%',
                transform: 'rotate(45deg)',
                boxShadow: getPetalShadow(petal.color),
                filter: 'blur(0.3px)',
              }}
            />
          </div>
        ))}
      </button>

      <style jsx global>{`
        body {
          margin: 0;
          overflow: hidden;
        }
        button {
          cursor: pointer;
        }
        a {
          cursor: pointer;
          text-decoration: none;
        }
      `}</style>
    </div>
  );
}