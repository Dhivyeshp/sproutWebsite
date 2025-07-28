"use client"

import { useRef } from "react"
import { motion } from "framer-motion"
import { useInView } from "framer-motion"

const processSteps = [
  {
    title: "DISCOVER",
    description:
      "We begin by understanding your business, goals, and challenges through comprehensive research and strategic analysis.",
    step: "01",
  },
  {
    title: "DESIGN",
    description: "Our creative team develops innovative solutions that align with your brand vision and user needs.",
    step: "02",
  },
  {
    title: "DELIVER",
    description: "We execute with precision, ensuring every detail meets our high standards and your expectations.",
    step: "03",
  },
]

export function ProcessSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section className="py-24 px-6" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <div className="mb-20">
          <motion.h2
            className="text-4xl md:text-6xl font-light leading-tight tracking-tight text-black mb-8"
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ duration: 0.8 }}
          >
            OUR
            <br />
            PROCESS
          </motion.h2>
          <motion.p
            className="text-base text-gray-600 font-light max-w-2xl"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            A systematic approach to creating exceptional digital experiences.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-3 gap-16">
          {processSteps.map((step, index) => (
            <motion.div
              key={index}
              className="group"
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.8, delay: 0.3 + index * 0.2 }}
              whileHover={{ y: -10 }}
            >
              <div className="mb-8">
                <div className="text-sm text-gray-400 font-light tracking-wide mb-4">{step.step}</div>
                <h3 className="text-2xl font-light tracking-wide text-black mb-6">{step.title}</h3>
                <motion.div
                  className="w-12 h-px bg-black"
                  initial={{ width: 0 }}
                  animate={isInView ? { width: 48 } : { width: 0 }}
                  transition={{ duration: 0.8, delay: 0.5 + index * 0.2 }}
                ></motion.div>
              </div>
              <p className="text-gray-600 font-light leading-relaxed">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
