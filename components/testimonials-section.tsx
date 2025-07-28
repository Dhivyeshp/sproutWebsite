"use client"

import { useState, useEffect, useRef } from "react"
import { motion } from "framer-motion"
import { useInView } from "framer-motion"

const testimonials = [
  {
    id: 1,
    content:
      "Their approach to design is both strategic and creative. The results exceeded our expectations and transformed our digital presence completely.",
    author: "SARAH JOHNSON",
    role: "CEO, TECHSTART",
    company: "TECHSTART",
  },
  {
    id: 2,
    content:
      "Working with this team was seamless. They understood our vision and brought it to life with exceptional attention to detail.",
    author: "MICHAEL CHEN",
    role: "FOUNDER, ECOSHOP",
    company: "ECOSHOP",
  },
  {
    id: 3,
    content:
      "The level of craftsmanship and strategic thinking they bring to every project is remarkable. Highly recommended.",
    author: "EMILY RODRIGUEZ",
    role: "MARKETING DIRECTOR, FITLIFE",
    company: "FITLIFE",
  },
]

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1))
    }, 6000)

    return () => clearInterval(timer)
  }, [])

  return (
    <section className="py-24 px-6 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <div className="mb-20">
          <motion.h2
            className="text-4xl md:text-6xl font-light leading-tight tracking-tight text-black"
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ duration: 0.8 }}
          >
            CLIENT
            <br />
            TESTIMONIALS
          </motion.h2>
        </div>

        <div className="max-w-4xl">
          <div className="relative">
            <motion.blockquote
              className="text-2xl md:text-3xl font-light leading-relaxed text-black mb-12"
              key={currentIndex}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.6 }}
            >
              "{testimonials[currentIndex].content}"
            </motion.blockquote>

            <motion.div
              className="flex items-center justify-between"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <div>
                <div className="text-sm font-light tracking-wide text-black mb-1">
                  {testimonials[currentIndex].author}
                </div>
                <div className="text-sm font-light tracking-wide text-gray-600">{testimonials[currentIndex].role}</div>
              </div>

              <div className="flex space-x-2">
                {testimonials.map((_, index) => (
                  <motion.button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      index === currentIndex ? "bg-black" : "bg-gray-300"
                    }`}
                    whileHover={{ scale: 1.2 }}
                    whileTap={{ scale: 0.9 }}
                  />
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
