"use client";
import { motion } from "framer-motion";

export default function Footnote() {
  return (
    <footer className="w-full py-4 border-t border-gray-200 dark:border-gray-700 bg-gradient-to-b from-white to-pink-50 dark:from-gray-900 dark:to-gray-800 text-center mt-auto">
      <motion.p
        className="text-sm text-black dark:text-white"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }}
      >
        ✨ Crafted with creativity and care •{" "}
        <span className="font-semibold text-green-500 dark:text-green-400">Lantern</span>
      </motion.p>

      <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">
        © {new Date().getFullYear()} —  To use, modify & inspire 🌸
      </p>
    </footer>
  );
}
