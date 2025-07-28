"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"

const services = [
  {
    title: "BRANDING",
    description:
      "Complete brand identity systems that capture the essence of your business and resonate with your audience.",
    number: "01",
  },
  {
    title: "WEB DESIGN",
    description: "Responsive, performance-focused websites that combine aesthetic excellence with functional design.",
    number: "02",
  },
  {
    title: "UI/UX DESIGN",
    description: "User-centered design solutions that create meaningful interactions and seamless experiences.",
    number: "03",
  },
  {
    title: "MOTION GRAPHICS",
    description: "Dynamic visual storytelling through animation and motion design that brings brands to life.",
    number: "04",
  },
  {
    title: "PRODUCT DESIGN",
    description: "End-to-end product design from concept to launch, focusing on user needs and business goals.",
    number: "05",
  },
]

export function ServicesSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="services" className="py-24 px-6 bg-white" ref={ref}>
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
            SERVICES
          </motion.h2>
          <motion.p
            className="text-base text-gray-600 font-light max-w-2xl"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            We offer a comprehensive range of design services, each crafted with precision and attention to detail.
          </motion.p>
        </div>

        <div className="space-y-1">
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="group border-t border-gray-200 py-8 hover:bg-gray-50 transition-all duration-300 cursor-pointer"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
              whileHover={{ x: 10 }}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-baseline space-x-8 mb-4">
                    <span className="text-sm text-gray-400 font-light">{service.number}</span>
                    <h3 className="text-2xl md:text-3xl font-light tracking-wide text-black group-hover:translate-x-4 transition-transform duration-300">
                      {service.title}
                    </h3>
                  </div>
                  <p className="text-gray-600 font-light max-w-2xl ml-16">{service.description}</p>
                </div>
                <div className="text-2xl text-gray-300 group-hover:text-black group-hover:translate-x-2 transition-all duration-300">
                  →
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
