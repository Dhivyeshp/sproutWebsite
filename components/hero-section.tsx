"use client"

import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { useState, useEffect } from "react"

export function HeroSection({ onlyBackground = false, onlyContent = false }: { onlyBackground?: boolean, onlyContent?: boolean }) {
  // Typewriter effect
  const fullText = "PLANTING YOUR IDEAS AND GROWING YOUR IDENTITY."
  const [displayed, setDisplayed] = useState("")
  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setDisplayed(fullText.slice(0, i + 1))
      i++
      if (i === fullText.length) clearInterval(interval)
    }, 40)
    return () => clearInterval(interval)
  }, [])

  return (
    <main className="relative px-6 pt-12 pb-24">
      {/* Gradient blob */}
      {!onlyContent && (
      <motion.div
          className="absolute right-0 top-0 h-[400px] w-[400px] rounded-full bg-gradient-to-br from-red-400 via-orange-300 to-yellow-200 opacity-70 blur-3xl"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 0.7, scale: 1 }}
        transition={{ duration: 2, ease: "easeOut" }}
        style={{
          animation: "pulse 4s ease-in-out infinite",
        }}
        aria-hidden="true"
      />
      )}
      {!onlyBackground && (
      <div className="relative max-w-7xl mx-auto">
          <h1 className="max-w-4xl text-6xl md:text-8xl font-light leading-tight tracking-tight text-black">
            {displayed}
            <span className="animate-pulse">|</span>
          </h1>

        <div className="mt-24 flex flex-col lg:flex-row justify-between items-start">
          <motion.div
            className="max-w-md"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2 }}
          >
            <Button
              variant="outline"
                className="rounded-full border-2 border-black px-8 py-3 bg-transparent hover:bg-black hover:text-white transition-all duration-300 relative overflow-hidden group shadow-lg hover:shadow-[0_0_24px_4px_rgba(255,200,0,0.5)]"
            >
              <span className="relative z-10">WORK WITH US</span>
              <div
                className="absolute inset-0 border border-black rounded-full animate-spin opacity-30 group-hover:opacity-0 transition-opacity duration-300"
                style={{ animationDuration: "8s" }}
              ></div>
            </Button>
          </motion.div>

          <motion.div
            className="flex items-end mt-12 lg:mt-0"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 1.4 }}
          >
            <div className="flex items-center space-x-2">
              <span className="text-sm font-light tracking-wide">WHO WE ARE</span>
              <span className="h-px w-12 bg-black"></span>
            </div>
          </motion.div>
        </div>

        <motion.p
          className="mt-24 max-w-2xl text-sm leading-relaxed text-gray-600 font-light"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.8 }}
        >
          We create quality content and innovative solutions. We design websites, applications, brand identities, and
          digital experiences. We bring the most ambitious ideas to life through thoughtful design and strategic
          thinking.
        </motion.p>
      </div>
      )}
    </main>
  )
}
