"use client";
import { useState, useRef, useEffect } from 'react';

const LiquidOrbToggle = () => {
  const [isDark, setIsDark] = useState(false);
  const [ripples, setRipples] = useState<{ id: number; x: number; y: number; size: number }[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);
  const rippleId = useRef(0);
  const [liquidOffset, setLiquidOffset] = useState({ x: 0, y: 0 });
  const rippleInterval = useRef<NodeJS.Timeout | null>(null);

  // Auto-generate ripples every second
  useEffect(() => {
    if (containerRef.current) {
      rippleInterval.current = setInterval(() => {
        if (containerRef.current) {
          const rect = containerRef.current.getBoundingClientRect();
          const centerX = rect.width / 2;
          const centerY = rect.height / 2;
          
          const newRipple = { 
            id: rippleId.current++, 
            x: centerX, 
            y: centerY, 
            size: Math.random() * 20 + 15
          };
          setRipples(prev => [...prev, newRipple]);
        }
      }, 1000);
    }

    return () => {
      if (rippleInterval.current) {
        clearInterval(rippleInterval.current);
      }
    };
  }, []);

  const toggleTheme = (e: React.MouseEvent) => {
    setIsDark(!isDark);
    
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      // Create multiple ripples for dramatic effect
      for (let i = 0; i < 3; i++) {
        setTimeout(() => {
          const newRipple = { 
            id: rippleId.current++, 
            x, 
            y, 
            size: Math.random() * 30 + 20
          };
          setRipples(prev => [...prev, newRipple]);
        }, i * 100);
      }
    }
  };

  // Liquid movement effect
  useEffect(() => {
    let startX = 0;
    let startY = 0;
    
    const handleMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      
      const rect = containerRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      
      const diffX = (e.clientX - centerX) / 20;
      const diffY = (e.clientY - centerY) / 20;
      
      setLiquidOffset({
        x: Math.min(Math.max(diffX, -15), 15),
        y: Math.min(Math.max(diffY, -15), 15)
      });
    };

    window.addEventListener('mousemove', handleMove);
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  // Clean up ripples after animation completes
  useEffect(() => {
    if (ripples.length > 0) {
      const timer = setTimeout(() => {
        setRipples(prev => prev.slice(1));
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [ripples]);

  return (
    <div 
      className={`fixed inset-0 flex flex-col items-center justify-center transition-colors duration-1000 ${
        isDark ? 'bg-black' : 'bg-gray-100'
      }`}
    >
      {/* Return Home Button */}
      <button 
        onClick={() => {
          // Try to go back in history first
          if (window.history.length > 1) {
            window.history.back();
          } else {
            // Fallback to homepage if no history exists
            window.location.href = '/';
          }
        }}
        className={`absolute top-6 right-6 p-3 rounded-full z-10 transition-all duration-300 ${
          isDark 
            ? 'bg-purple-900/50 text-purple-300 hover:bg-purple-800 hover:text-white' 
            : 'bg-gray-200 text-gray-700 hover:bg-gray-300 hover:text-gray-900'
        } shadow-lg`}
        aria-label="Return Home"
      >
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          className="h-6 w-6" 
          fill="none" 
          viewBox="0 0 24 24" 
          stroke="currentColor"
        >
          <path 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            strokeWidth={2} 
            d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" 
          />
        </svg>
      </button>

      <div 
        ref={containerRef}
        className="relative w-40 h-40 cursor-pointer flex items-center justify-center mb-8"
        onClick={toggleTheme}
      >
        {/* Outer glow */}
        <div className="absolute inset-0 rounded-full blur-2xl opacity-70"
          style={{
            background: isDark 
              ? 'radial-gradient(circle, rgba(99, 102, 241, 0.8) 0%, rgba(139, 92, 246, 0.5) 100%)'
              : 'radial-gradient(circle, rgba(103, 232, 249, 0.8) 0%, rgba(244, 114, 182, 0.5) 100%)'
          }}
        />
        
        {/* Main orb container */}
        <div className="relative w-32 h-32 rounded-full overflow-hidden shadow-2xl">
          {/* Liquid base */}
          <div 
            className={`absolute inset-0 rounded-full transition-all duration-1000 ${
              isDark 
                ? 'bg-gradient-to-br from-indigo-500 via-purple-600 to-fuchsia-700' 
                : 'bg-gradient-to-br from-cyan-300 via-pink-300 to-rose-300'
            }`}
            style={{
              transform: `translate(${liquidOffset.x}px, ${liquidOffset.y}px)`,
            }}
          />
          
          {/* Wavy liquid movement effect */}
          <div 
            className={`absolute inset-0 rounded-full transition-all duration-700 ${
              isDark 
                ? 'bg-gradient-to-tr from-blue-400/90 via-purple-500/80 to-indigo-600/90' 
                : 'bg-gradient-to-tr from-cyan-200/90 via-pink-200/80 to-rose-200/90'
            }`}
            style={{
              transform: `translate(${-liquidOffset.x * 1.5}px, ${-liquidOffset.y * 1.5}px)`,
              clipPath: isDark 
                ? `polygon(0 45%, 20% 35%, 40% 40%, 60% 30%, 80% 35%, 100% 25%, 100% 100%, 0 100%)` 
                : `polygon(0 55%, 20% 65%, 40% 60%, 60% 70%, 80% 65%, 100% 75%, 100% 0, 0 0)`,
              animation: `wave 4s ease-in-out infinite`,
            }}
          />
          
          {/* Wavy liquid overlay */}
          <div 
            className={`absolute inset-0 rounded-full opacity-50 ${
              isDark 
                ? 'bg-gradient-to-tr from-blue-300/70 to-purple-400/70' 
                : 'bg-gradient-to-tr from-cyan-100/70 to-pink-100/70'
            }`}
            style={{
              clipPath: isDark 
                ? `polygon(0 50%, 20% 40%, 40% 45%, 60% 35%, 80% 40%, 100% 30%, 100% 100%, 0 100%)` 
                : `polygon(0 50%, 20% 60%, 40% 55%, 60% 65%, 80% 60%, 100% 70%, 100% 0, 0 0)`,
              animation: `wave 6s ease-in-out infinite reverse`,
            }}
          />
          
          {/* Bubbles effect */}
          {Array.from({ length: 8 }).map((_, i) => (
            <div 
              key={i}
              className={`absolute rounded-full ${
                isDark 
                  ? 'bg-blue-300/40' 
                  : 'bg-pink-100/50'
              }`}
              style={{
                width: `${Math.random() * 15 + 8}px`,
                height: `${Math.random() * 15 + 8}px`,
                top: `${Math.random() * 80 + 10}%`,
                left: `${Math.random() * 80 + 10}%`,
                animation: `bubble ${Math.random() * 4 + 3}s infinite ease-in-out`,
                animationDelay: `${Math.random() * 2}s`,
              }}
            />
          ))}
          
          {/* Glass effect */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white/20 to-transparent" />
          <div 
            className="absolute top-1/4 left-1/4 w-1/3 h-1/4 rounded-full bg-white/30 blur-sm"
            style={{ filter: 'blur(10px)' }}
          />
          
          {/* Highlight */}
          <div 
            className="absolute top-8 left-8 w-12 h-12 rounded-full bg-white/40 blur-lg"
            style={{ filter: 'blur(8px)' }}
          />
        </div>
        
        {/* Ripple effects */}
        {ripples.map(ripple => (
          <div
            key={ripple.id}
            className="absolute rounded-full border-2"
            style={{
              borderColor: isDark ? 'rgba(192, 132, 252, 0.8)' : 'rgba(103, 232, 249, 0.8)',
              left: ripple.x - ripple.size / 2,
              top: ripple.y - ripple.size / 2,
              width: ripple.size,
              height: ripple.size,
              transform: 'scale(0)',
              animation: 'ripple 1s linear forwards',
            }}
          />
        ))}
        
        {/* Particles effect */}
        {isDark && Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-purple-300/60"
            style={{
              width: `${Math.random() * 6 + 2}px`,
              height: `${Math.random() * 6 + 2}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `float 6s infinite ease-in-out`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          />
        ))}
        
        {/* CSS for animations */}
        <style jsx>{`
          @keyframes ripple {
            0% {
              transform: scale(0);
              opacity: 1;
            }
            100% {
              transform: scale(4);
              opacity: 0;
            }
          }
          
          @keyframes bubble {
            0% {
              transform: translateY(0) translateX(0) scale(1);
            }
            50% {
              transform: translateY(-25px) translateX(15px) scale(1.2);
            }
            100% {
              transform: translateY(0) translateX(0) scale(1);
            }
          }
          
          @keyframes float {
            0% {
              transform: translateY(0) rotate(0deg);
              opacity: 0;
            }
            10% {
              opacity: 1;
            }
            90% {
              opacity: 0.7;
            }
            100% {
              transform: translateY(-120px) rotate(360deg);
              opacity: 0;
            }
          }
          
          @keyframes wave {
            0%, 100% {
              clip-path: polygon(0 45%, 20% 35%, 40% 40%, 60% 30%, 80% 35%, 100% 25%, 100% 100%, 0 100%);
            }
            25% {
              clip-path: polygon(0 35%, 20% 45%, 40% 30%, 60% 40%, 80% 25%, 100% 35%, 100% 100%, 0 100%);
            }
            50% {
              clip-path: polygon(0 55%, 20% 25%, 40% 50%, 60% 20%, 80% 45%, 100% 15%, 100% 100%, 0 100%);
            }
            75% {
              clip-path: polygon(0 25%, 20% 55%, 40% 20%, 60% 50%, 80% 15%, 100% 45%, 100% 100%, 0 100%);
            }
          }
        `}</style>
      </div>

      {/* Text label */}
      <div className={`text-center transition-all duration-700 ${
        isDark 
          ? 'text-purple-300' 
          : 'text-gray-700'
      }`}>
        <h1 className="text-3xl font-bold tracking-wider">
          moodorb {isDark ? 'awakened' : 'dormant'}
        </h1>
        <div className={`mt-2 h-1 w-32 mx-auto rounded-full ${
          isDark 
            ? 'bg-gradient-to-r from-purple-500 to-indigo-500' 
            : 'bg-gradient-to-r from-cyan-400 to-pink-400'
        }`}></div>
      </div>
    </div>
  );
};

export default LiquidOrbToggle;