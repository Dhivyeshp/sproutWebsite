"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { motion } from "framer-motion"
import { useInView } from "framer-motion"

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <section id="contact" className="py-24 px-6 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-24">
          <div>
            <motion.h2
              className="text-4xl md:text-6xl font-light leading-tight tracking-tight text-black mb-12"
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.8 }}
            >
              LET'S WORK
              <br />
              TOGETHER
            </motion.h2>

            <motion.div
              className="space-y-8 mb-12"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div>
                <div className="text-sm font-light tracking-wide text-gray-600 mb-2">EMAIL</div>
                <div className="text-lg font-light text-black">hello@studio.com</div>
              </div>

              <div>
                <div className="text-sm font-light tracking-wide text-gray-600 mb-2">PHONE</div>
                <div className="text-lg font-light text-black">+1 (555) 123-4567</div>
              </div>

              <div>
                <div className="text-sm font-light tracking-wide text-gray-600 mb-2">LOCATION</div>
                <div className="text-lg font-light text-black">San Francisco, CA</div>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <form onSubmit={handleSubmit} className="space-y-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                <Input
                  name="name"
                  type="text"
                  placeholder="YOUR NAME"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="border-0 border-b border-gray-300 rounded-none px-0 py-4 bg-transparent placeholder:text-gray-400 placeholder:font-light placeholder:tracking-wide focus:border-black focus-visible:ring-0"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.6, delay: 0.5 }}
              >
                <Input
                  name="email"
                  type="email"
                  placeholder="YOUR EMAIL"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="border-0 border-b border-gray-300 rounded-none px-0 py-4 bg-transparent placeholder:text-gray-400 placeholder:font-light placeholder:tracking-wide focus:border-black focus-visible:ring-0"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.6, delay: 0.6 }}
              >
                <Textarea
                  name="message"
                  placeholder="YOUR MESSAGE"
                  required
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  className="border-0 border-b border-gray-300 rounded-none px-0 py-4 bg-transparent placeholder:text-gray-400 placeholder:font-light placeholder:tracking-wide focus:border-black focus-visible:ring-0 resize-none"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.6, delay: 0.7 }}
              >
                <Button
                  type="submit"
                  className="bg-black text-white hover:bg-gray-800 rounded-full px-8 py-3 font-light tracking-wide transition-all duration-300"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  SEND MESSAGE
                </Button>
              </motion.div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
