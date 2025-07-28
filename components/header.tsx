"use client"

import { useState } from "react"
import Link from "next/link"
import { motion } from "framer-motion"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <motion.header
      className="flex items-center justify-between p-6 relative z-50"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <motion.div
        className="flex space-x-2"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <div className="h-2 w-2 rounded-full bg-black"></div>
        <div className="h-2 w-2 rounded-full bg-black"></div>
      </motion.div>

      <motion.div
        className="flex items-center space-x-6"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        <button className="text-sm font-light tracking-wide">EN</button>
        <Link href="#contact" className="text-sm font-light tracking-wide hover:opacity-70 transition-opacity">
          CONTACT US
        </Link>
        <button className="flex flex-col space-y-1" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          <span className="h-0.5 w-6 bg-black transition-all duration-300"></span>
          <span className="h-0.5 w-6 bg-black transition-all duration-300"></span>
        </button>
      </motion.div>

      {isMenuOpen && (
        <motion.div
          className="absolute top-full left-0 right-0 bg-[#f8f8f8] border-t border-gray-200 p-6"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3 }}
        >
          <nav className="flex flex-col space-y-4">
            {["ABOUT", "SERVICES", "PORTFOLIO", "INSIGHTS"].map((item, index) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                <Link
                  href={`#${item.toLowerCase()}`}
                  className="text-sm font-light tracking-wide hover:opacity-70 transition-opacity"
                >
                  {item}
                </Link>
              </motion.div>
            ))}
          </nav>
        </motion.div>
      )}
    </motion.header>
  )
}
