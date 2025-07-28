"use client"

import { useState, useRef, useEffect } from "react"
import { motion } from "framer-motion"
import { useInView } from "framer-motion"

const portfolioItems = [
  {
    id: 1,
    title: "E-COMMERCE PLATFORM",
    category: "WEB DESIGN",
    year: "2024",
    image: "/placeholder.svg?height=400&width=600",
  },
  {
    id: 2,
    title: "MOBILE BANKING APP",
    category: "UI/UX DESIGN",
    year: "2024",
    image: "/placeholder.svg?height=400&width=600",
  },
  {
    id: 3,
    title: "BRAND IDENTITY",
    category: "BRANDING",
    year: "2023",
    image: "/placeholder.svg?height=400&width=600",
  },
  {
    id: 4,
    title: "PRODUCT ANIMATION",
    category: "MOTION GRAPHICS",
    year: "2023",
    image: "/placeholder.svg?height=400&width=600",
  },
  {
    id: 5,
    title: "SAAS DASHBOARD",
    category: "PRODUCT DESIGN",
    year: "2024",
    image: "/placeholder.svg?height=400&width=600",
  },
  {
    id: 6,
    title: "RESTAURANT WEBSITE",
    category: "WEB DESIGN",
    year: "2023",
    image: "/placeholder.svg?height=400&width=600",
  },
]

const categories = ["ALL", "WEB DESIGN", "UI/UX DESIGN", "BRANDING", "MOTION GRAPHICS", "PRODUCT DESIGN"]

export function PortfolioSection() {
  const [activeCategory, setActiveCategory] = useState("ALL")
  const [hoveredItem, setHoveredItem] = useState<number | null>(null)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const filteredItems =
    activeCategory === "ALL" ? portfolioItems : portfolioItems.filter((item) => item.category === activeCategory)

  return (
    <section
      id="portfolio"
      className="py-24 px-6"
      ref={ref}
    >
      <div className="max-w-7xl mx-auto">
        <div className="mb-20">
          <motion.h2
            className="text-4xl md:text-6xl font-light leading-tight tracking-tight text-black mb-8"
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ duration: 0.8 }}
          >
            SELECTED
            <br />
            WORK
          </motion.h2>

          <motion.div
            className="flex flex-wrap gap-8 mt-12"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {categories.map((category, index) => (
              <motion.button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`text-sm font-light tracking-wide transition-all duration-300 ${
                  activeCategory === category
                    ? "text-black border-b border-black pb-1"
                    : "text-gray-400 hover:text-black"
                }`}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                whileHover={{ y: -2 }}
                whileTap={{ y: 0 }}
              >
                {category}
              </motion.button>
            ))}
          </motion.div>
        </div>

        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-1"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          {filteredItems.map((item, index) => (
            <motion.div
              key={item.id}
              className="group cursor-pointer"
              onMouseEnter={() => setHoveredItem(item.id)}
              onMouseLeave={() => setHoveredItem(null)}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
              whileHover={{ y: -10 }}
              style={{ zIndex: hoveredItem === item.id ? 40 : 1 }}
            >
              <div className="relative overflow-hidden bg-gray-200 aspect-[4/3]">
                <img
                  src={item.image || "/placeholder.svg"}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <motion.div
                  className="absolute inset-0 bg-black/60 flex items-center justify-center"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: hoveredItem === item.id ? 1 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="text-center text-white">
                    <div className="text-sm font-light tracking-wide mb-2">{item.category}</div>
                    <div className="text-lg font-light">{item.title}</div>
                    <div className="text-sm font-light mt-2">{item.year}</div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
