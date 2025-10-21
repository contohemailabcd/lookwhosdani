"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-black/30 border-b border-purple-500/20">
      <nav className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent"
        >
          LookWhosDani
        </motion.div>

        {/* Menu */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex items-center gap-8"
        >
          <Link
            href="#gallery"
            className="text-white hover:text-purple-400 transition-colors duration-300"
          >
            Gallery
          </Link>
          <Link
            href="#contact"
            className="text-white hover:text-purple-400 transition-colors duration-300"
          >
            Contact
          </Link>

          {/* Chat Bot Button with Gradient Circle */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full blur-lg opacity-75"></div>
            <button className="relative px-6 py-2 bg-black text-white rounded-full font-semibold hover:bg-gradient-to-r hover:from-purple-600 hover:to-blue-600 transition-all duration-300">
              Chat Bot
            </button>
          </motion.div>
        </motion.div>
      </nav>
    </header>
  );
}
