# 🏮 Lantern Toggle - Implementation Guide

This guide will help you integrate the lantern-themed theme toggle into your own website or application.

## 📦 Dependencies

Before integrating the lantern toggle, make sure you have the following dependencies installed:

```bash
npm install framer-motion use-sound
```

If you're using Next.js, React, and Tailwind CSS, you'll also need:

```bash
npm install next react react-dom tailwindcss
```

For TypeScript projects, you may need:

```bash
npm install @types/react @types/react-dom
```

## 🏗️ Project Structure

### Option 1: Full Integration
To integrate the lantern toggle with all features into your project, you'll need to create the following file structure:

```
your-project/
├── components/
│   └── toggles/
│       └── LanternToggle.tsx
├── hooks/
│   └── useSound.ts
└── public/
    └── sounds/
        ├── water.mp3
        └── birds.mp3
```

### Option 2: Standalone Component (Recommended)
For easier integration, we provide a standalone version that doesn't require additional hooks:

```
your-project/
├── components/
│   └── toggles/
│       └── StandaloneLanternToggle.tsx
└── public/
    └── sounds/
        ├── water.mp3
        └── birds.mp3
```

## 📖 Step-by-Step Integration

### Option 1: Full Integration with Custom Hook

#### 1. Create the Sound Hook

First, create a sound hook that manages the ambient sounds for your toggle:

```typescript
// hooks/useSound.ts
'use client';

import { useState, useEffect } from 'react';

interface SoundConfig {
  src: string;
  config: {
    volume: number;
    loop: boolean;
  };
}

interface UseSoundOptions {
  [key: string]: SoundConfig;
}

interface UseSoundReturn {
  playSound: (soundName: string) => void;
  stopAllSounds: () => void;
  loaded: boolean;
}

export default function useSound(soundOptions: UseSoundOptions): UseSoundReturn {
  // This is a simplified version - use your own implementation
  // or adapt the existing hook from the lantern project
  const [loaded, setLoaded] = useState(false);
  
  // Initialize sounds
  useEffect(() => {
    setLoaded(true); // Simplified - in a real implementation, check if files are loaded
  }, []);

  const playSound = (soundName: string) => {
    // Implement sound playing logic
    if (soundOptions[soundName] && typeof window !== 'undefined') {
      const audio = new Audio(soundOptions[soundName].src);
      audio.volume = soundOptions[soundName].config.volume;
      audio.loop = soundOptions[soundName].config.loop;
      audio.play().catch(e => console.error("Error playing sound:", e));
    }
  };

  const stopAllSounds = () => {
    // Implement sound stopping logic
    // In a real implementation, you would need to track all playing audio instances
  };

  return { playSound, stopAllSounds, loaded };
}
```

#### 2. Create the Lantern Toggle Component

Create the lantern toggle component:

```typescript
// components/toggles/LanternToggle.tsx
```

### Option 2: Standalone Component (Recommended)

For easier integration, you can use our standalone component that includes all necessary functionality:

#### 1. Create the Standalone Component

```tsx
// components/toggles/StandaloneLanternToggle.tsx
```

#### 2. Use the Standalone Component

```tsx
// Example page implementation with standalone component
import React from 'react';
import StandaloneLanternToggle from '@/components/toggles/StandaloneLanternToggle';

export default function MyPage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-4 sm:p-6 md:p-8 transition-colors duration-700 bg-gradient-to-br from-sky-100 via-blue-50 to-white">
      <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 px-2 transition-colors duration-700 text-gray-800">
        Illuminate Your Path
      </h1>
      <p className="text-base sm:text-lg md:text-xl mb-6 sm:mb-8 px-2 max-w-2xl mx-auto animate-pulse transition-colors duration-700 text-gray-600">
        Toggle the lantern to experience the magic of day and night
      </p>
      
      <div className="flex flex-col items-center justify-center mt-4">
        <StandaloneLanternToggle 
          defaultOn={false}
          onToggle={(isOn) => {
            console.log('Lantern is now', isOn ? 'on' : 'off');
            // Handle theme change in your app
          }}
          sounds={{
            water: '/sounds/water.mp3',
            birds: '/sounds/birds.mp3'
          }}
        />
      </div>
    </main>
  );
}
```
'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Inter } from 'next/font/google';
import useSound from '@/hooks/useSound'; // Adjust path as needed

// Font
const inter = Inter({ subsets: ['latin'], weight: ['400', '600'] });

interface LanternToggleProps {
  isOn: boolean;
  toggleLantern: () => void;
}

const LanternToggle: React.FC<LanternToggleProps> = ({ isOn, toggleLantern }) => {
  // Initialize sound hook with water and birds sounds
  const { playSound, stopAllSounds, loaded } = useSound({
    water: {
      src: '/sounds/water.mp3',
      config: { volume: 0.6, loop: true }
    },
    birds: {
      src: '/sounds/birds.mp3',
      config: { volume: 0.4, loop: true }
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
      className={`relative flex flex-col items-center justify-center p-3 sm:p-4 rounded-2xl shadow-md transition-colors duration-700 min-h-[300px] w-full max-w-xs ${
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
        <span className="text-xl sm:text-2xl md:text-3xl lg:text-4xl">{isOn ? "🌙" : "💡"}</span>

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
        className={`${inter.className} mt-3 text-xs sm:text-sm md:text-base font-semibold ${
          isOn ? "text-yellow-200" : "text-gray-700"
        }`}
      >
        {isOn ? "✨ Lantern Lit ✨" : "Lantern Unlit"}
      </p>
      <p
        className={`${inter.className} mt-1 sm:mt-2 text-xs sm:text-sm italic ${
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

export default LanternToggle;
```

### 3. Add Sound Assets

Place your ambient sound files in the public/sounds directory:
- `public/sounds/water.mp3`
- `public/sounds/birds.mp3`

### 4. Use the Component in Your Page

```tsx
// Example page implementation
'use client';

import React, { useState } from 'react';
import LanternToggle from '@/components/toggles/LanternToggle';

export default function MyPage() {
  const [isLanternOn, setIsLanternOn] = useState(false);
  
  const toggleLantern = () => {
    setIsLanternOn(!isLanternOn);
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
        Illuminate Your Path
      </h1>
      <p className={`text-base sm:text-lg md:text-xl mb-6 sm:mb-8 px-2 max-w-2xl mx-auto animate-pulse transition-colors duration-700 ${
        isLanternOn ? "text-[#34D399]" : "text-gray-600"
      }`}>
        Toggle the lantern to experience the magic of day and night
      </p>
      
      <div className="flex flex-col items-center justify-center mt-4">
        <LanternToggle isOn={isLanternOn} toggleLantern={toggleLantern} />
      </div>
    </main>
  );
}
```

## 🎨 Customization Options

### Color Scheme
You can customize the color scheme by modifying the gradient classes in both the component and the parent container.

### Animations
The animations can be adjusted by modifying the `animate` and `transition` props in the Framer Motion components.

### Sounds
You can add or replace sounds by modifying the sound options in the `useSound` hook call.

## 🧩 Using with Existing Theme Contexts

If you're using a theme context in your application, you can adapt the lantern toggle to work with it:

```tsx
// Example with ThemeContext
import { useTheme } from 'next-themes';

export default function MyPageWithThemeContext() {
  const { theme, setTheme } = useTheme();
  const isLanternOn = theme === 'dark';
  
  const toggleLantern = () => {
    setTheme(isLanternOn ? 'light' : 'dark');
  };
  
  // ... rest of the component
}
```

## ⚠️ Notes

- The lantern toggle uses a lot of animations which may not be suitable for users with motion sensitivity. Consider adding a setting to reduce animations.
- Sound effects should be optional and respect user preferences for audio.
- The component is responsive and scales appropriately on different screen sizes.

## 🚀 Advanced Integration Examples

### Example 1: With Local Storage Persistence

```tsx
import React, { useState, useEffect } from 'react';
import StandaloneLanternToggle from '@/components/toggles/StandaloneLanternToggle';

export default function MyPageWithPersistence() {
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
        Illuminate Your Path
      </h1>
      
      <div className="flex flex-col items-center justify-center mt-4">
        <StandaloneLanternToggle 
          defaultOn={isLanternOn}
          onToggle={handleToggle}
        />
      </div>
    </main>
  );
}
```

### Example 2: With Theme Context Hook

```tsx
// Create a theme context
import React, { createContext, useContext, useEffect } from 'react';
import StandaloneLanternToggle from '@/components/toggles/StandaloneLanternToggle';

interface ThemeContextType {
  isDark: boolean;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isDark, setIsDark] = React.useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem('lantern-theme');
    if (savedTheme) {
      setIsDark(savedTheme === 'dark');
    }
  }, []);

  const toggleTheme = () => {
    const newIsDark = !isDark;
    setIsDark(newIsDark);
    localStorage.setItem('lantern-theme', newIsDark ? 'dark' : 'light');
  };

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

// Use in your component
export default function MyPageWithContext() {
  const { isDark, toggleTheme } = useTheme();

  return (
    <main className={`min-h-screen flex flex-col items-center justify-center p-4 sm:p-6 md:p-8 transition-colors duration-700 ${
      isDark 
        ? "bg-gradient-to-br from-[#0F2D16] via-[#1A3E2F] to-[#2C5F3D]" 
        : "bg-gradient-to-br from-sky-100 via-blue-50 to-white"
    }`}>
      <h1 className={`text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 px-2 transition-colors duration-700 ${
        isDark ? "text-[#34D399]" : "text-gray-800"
      }`}>
        Illuminate Your Path
      </h1>
      
      <div className="flex flex-col items-center justify-center mt-4">
        <StandaloneLanternToggle 
          defaultOn={isDark}
          onToggle={toggleTheme}
        />
      </div>
    </main>
  );
}
```

### Example 3: With CSS Custom Properties

You can also customize the lantern toggle colors using CSS custom properties:

```css
/* In your CSS file */
:root {
  --lantern-bg-day-start: #fef3c7;
  --lantern-bg-day-end: #ffedd5;
  --lantern-bg-night-start: #1f2937;
  --lantern-bg-night-end: #111827;
  --lantern-text-day: #4b5563;
  --lantern-text-night: #d1d5db;
}
```

Then apply these to your component:

```tsx
<div className={`min-h-screen flex flex-col items-center justify-center p-4 transition-colors duration-700 ${
  isLanternOn 
    ? "bg-gradient-to-br from-[--lantern-bg-night-start] to-[--lantern-bg-night-end]" 
    : "bg-gradient-to-br from-[--lantern-bg-day-start] to-[--lantern-bg-day-end]"
}`}>
  {/* Your content */}
</div>
```

## 🧩 Integration with Existing Theme Systems

### With next-themes (Next.js)

If you're using the popular `next-themes` package:

```tsx
import { useTheme } from 'next-themes';
import StandaloneLanternToggle from '@/components/toggles/StandaloneLanternToggle';

export default function MyPageWithNextThemes() {
  const { theme, setTheme } = useTheme();
  const isLanternOn = theme === 'dark';
  
  const handleToggle = () => {
    setTheme(isLanternOn ? 'light' : 'dark');
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-4">
      <StandaloneLanternToggle 
        defaultOn={isLanternOn}
        onToggle={handleToggle}
      />
    </main>
  );
}
```

## 🎨 Customization Options

### Props for StandaloneLanternToggle

| Prop | Type | Description | Default |
|------|------|-------------|---------|
| `isOn` | `boolean` | Controlled state for the lantern toggle | `undefined` |
| `defaultOn` | `boolean` | Initial state when using uncontrolled component | `false` |
| `onToggle` | `(isOn: boolean) => void` | Callback when toggle state changes | `undefined` |
| `sounds` | `{ water?: string; birds?: string }` | URLs for sound files | `{ water: '/sounds/water.mp3', birds: '/sounds/birds.mp3' }` |
| `className` | `string` | Additional CSS classes | `''` |

### Styling

The lantern toggle can be customized with:

- Custom CSS classes via the `className` prop
- Tailwind CSS utility classes
- CSS custom properties for colors
- Additional wrapper elements for layout control

## ⚠️ Best Practices

- Consider users with motion sensitivity by providing a setting to reduce animations
- Make sound effects optional and respect user preferences for audio
- Ensure proper contrast ratios for accessibility
- Test on different screen sizes to maintain responsiveness
- Provide a fallback for when sound files don't load

This lantern toggle provides a unique, memorable way to switch between themes that goes beyond traditional light/dark mode switches.