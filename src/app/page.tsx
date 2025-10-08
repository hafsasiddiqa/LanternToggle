"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import LanternToggle from "@/components/toggles/LanternToggle";
import MoodOrbToggle from "@/components/toggles/MoodOrb";
import CherryBlossomToggle from "@/components/toggles/CherryBlossomtoggle";

type BenefitItem = {
  name: string;
  desc: string;
  icon: string;
};

const benefits: BenefitItem[] = [
  { name: "Delightful UX", desc: "Transform mundane interactions into moments of joy", icon: "⭐" },
  { name: "Brand Personality", desc: "Express your unique style through thoughtful details", icon: "🎨" },
  { name: "Memorable Design", desc: "Create lasting impressions with micro-interactions", icon: "✨" },
];

const sentence = "Go beyond boring switches — bring your brand to life with delightful, personality-rich theme toggles users will love.";



export default function HomePage() {

  const words = sentence.split(" ");

  const [activeToggle, setActiveToggle] = useState<"lantern" | "orb" | "blossom" | null>(null);

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-200 to-yellow-100 flex flex-col items-center py-16 px-6">
      {/* Hero Section */}
      <h1 className="text-4xl font-extrabold bg-gradient-to-r from-orange-600 to-pink-500 bg-clip-text text-transparent text-center">
        Creative Theme Toggles
      </h1>
      <p className="text-gray-700 max-w-2xl mx-auto flex flex-wrap justify-center mt-5">
        {words.map((word, i) => (
          <motion.span
            key={i}
            className="mr-1 inline-block"
            initial={{ opacity: 0.35, y: 8 }}
            animate={{ opacity: [0.35, 1, 0.35], y: [8, 0, 8] }}
            transition={{
              duration: 2.2,
              delay: i * 0.08,        // stagger
              repeat: Infinity,      // loop forever
              repeatType: "loop",
              ease: "easeInOut",
            }}
            aria-hidden={false}
          >
            {word}
          </motion.span>
        ))}
      </p>
    

      {/* Toggle Cards */}
      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-6xl">
        {/* Lantern Card */}
        <motion.div
          whileHover={{ y: -5 }}
          className="bg-white/70 rounded-2xl shadow-md p-6 flex flex-col items-center justify-between h-[380px]"
        >
          <div className="text-5xl mb-4">🏮</div>
          <h2 className="font-semibold text-lg text-black">Hanging Lantern</h2>
          <p className="text-sm text-gray-600 text-center mt-2">
            Glows softly when lit, swaying in the breeze by night.
          </p>
          <button
            onClick={() => setActiveToggle("lantern")}
            className="mt-auto bg-orange-500 text-white px-4 py-2 rounded-full text-sm hover:bg-orange-600 transition"
          >
            Try Lantern
          </button>
        </motion.div>

        {/* Mood Orb Card */}
        <motion.div
          whileHover={{ y: -5 }}
          className="bg-white/70 rounded-2xl shadow-md p-6 flex flex-col items-center justify-between h-[380px]"
        >
          <div className="w-16 h-16 bg-gradient-to-r from-green-300 to-pink-300 rounded-full mb-4" />
          <h2 className="font-semibold text-lg">Mood Aura</h2>
          <p className="text-sm text-gray-600 text-center mt-2">
            A flowing cosmic rhythm of colors to match your vibe.
          </p>
          <button
            onClick={() => setActiveToggle("orb")}
            className="mt-auto bg-pink-500 text-white px-4 py-2 rounded-full text-sm hover:bg-pink-600 transition"
          >
            Try Orb
          </button>
        </motion.div>

        {/* Cherry Blossom Card */}
        <motion.div
          whileHover={{ y: -5 }}
          className="bg-white/70 rounded-2xl shadow-md p-6 flex flex-col items-center justify-between h-[380px]"
        >
          <div className="text-5xl mb-4">🌸</div>
          <h2 className="font-semibold text-lg">Cherry Blossom</h2>
          <p className="text-sm text-gray-600 text-center mt-2">
            Blooms by day, serene tranquility under moonlight.
          </p>
          <button
            onClick={() => setActiveToggle("blossom")}
            className="mt-auto bg-purple-500 text-white px-4 py-2 rounded-full text-sm hover:bg-purple-600 transition"
          >
            Try Blossom
          </button>
        </motion.div>
      </div>


      {/* Modal Overlay with Toggles */}
      <AnimatePresence>
        {activeToggle && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative bg-white dark:bg-black rounded-2xl shadow-xl p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto"
            >
              {/* Close Button */}
              <button
                onClick={() => setActiveToggle(null)}
                className="absolute top-3 right-3 text-gray-500 hover:text-gray-800 dark:hover:text-gray-200"
              >
                ✖
              </button>

              <div className="flex justify-center items-center">
                {activeToggle === "lantern" && (
                  <div className="w-full max-w-sm">
                    <LanternToggle />
                  </div>
                )}
                {activeToggle === "orb" && (
                  <div className="w-full max-w-sm">
                    <MoodOrbToggle />
                  </div>
                )}
                {activeToggle === "blossom" && (
                  <div className="w-full max-w-sm">
                    <CherryBlossomToggle />
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Benefits */}
      <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-4 mt-16">
        Why Creative Toggles Matter
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
        {benefits.map((benefit) => (
          <motion.div
            key={benefit.name}
            className="bg-white/80 dark:bg-gray-700 p-6 rounded-lg shadow-lg text-center"
            whileHover={{ scale: 1.05 }}
          >
            <div className="text-2xl mb-2">{benefit.icon}</div>
            <h3 className="text-lg font-semibold dark:text-gray-100">{benefit.name}</h3>
            <p className="text-gray-600 dark:text-gray-300">{benefit.desc}</p>
          </motion.div>
        ))}

      </div>

    </div>

  );
};
   