"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"

export function AboutSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="about" className="py-24 px-6" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-24 items-start">
          <div>
            <motion.h2
              className="text-4xl md:text-6xl font-light leading-tight tracking-tight text-black mb-12"
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              ABOUT
              <br />
              OUR STUDIO
            </motion.h2>

            <motion.div
              className="space-y-8 text-base text-gray-600 leading-relaxed font-light"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <p>
                Founded with a vision to bridge the gap between creativity and technology, our studio has been crafting
                digital experiences that matter since 2018.
              </p>

              <p>
                We believe in the power of simplicity, the beauty of functionality, and the importance of human-centered
                design in everything we create.
              </p>

              <p>
                Our approach combines strategic thinking with creative execution, ensuring every project delivers both
                aesthetic excellence and measurable results.
              </p>
            </motion.div>

            <motion.div
              className="grid grid-cols-3 gap-12 mt-16"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              {[
                { number: "150+", label: "PROJECTS" },
                { number: "50+", label: "CLIENTS" },
                { number: "5", label: "YEARS" },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                >
                  <div className="text-3xl font-light text-black mb-2">{stat.number}</div>
                  <div className="text-sm text-gray-600 font-light tracking-wide">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="h-80 bg-gray-200 rounded-none overflow-hidden">
              <img
                src="/placeholder.svg?height=320&width=500"
                alt="Studio workspace"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="h-60 bg-gray-200 rounded-none overflow-hidden">
              <img
                src="/placeholder.svg?height=240&width=500"
                alt="Creative process"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
