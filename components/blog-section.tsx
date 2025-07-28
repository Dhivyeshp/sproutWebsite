"use client"

import { useRef } from "react"
import { motion } from "framer-motion"
import { useInView } from "framer-motion"

const blogPosts = [
  {
    title: "THE FUTURE OF DIGITAL DESIGN",
    excerpt: "Exploring emerging trends and technologies shaping the creative industry.",
    date: "MARCH 2024",
    image: "/placeholder.svg?height=300&width=400",
  },
  {
    title: "MINIMALISM IN WEB DESIGN",
    excerpt: "Why less is more when it comes to creating impactful user experiences.",
    date: "FEBRUARY 2024",
    image: "/placeholder.svg?height=300&width=400",
  },
  {
    title: "BRAND IDENTITY ESSENTIALS",
    excerpt: "Key elements that make a brand memorable and distinctive.",
    date: "JANUARY 2024",
    image: "/placeholder.svg?height=300&width=400",
  },
]

export function BlogSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="blog" className="py-24 px-6 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <div className="mb-20">
          <motion.h2
            className="text-4xl md:text-6xl font-light leading-tight tracking-tight text-black"
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ duration: 0.8 }}
          >
            INSIGHTS &
            <br />
            ARTICLES
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
          {blogPosts.map((post, index) => (
            <motion.article
              key={index}
              className="group cursor-pointer"
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.8, delay: 0.2 + index * 0.1 }}
              whileHover={{ y: -10 }}
            >
              <div className="relative overflow-hidden bg-gray-200 aspect-[4/3] mb-6">
                <img
                  src={post.image || "/placeholder.svg"}
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              <div className="space-y-4">
                <div className="text-xs font-light tracking-wide text-gray-500">{post.date}</div>
                <h3 className="text-xl font-light tracking-wide text-black group-hover:opacity-70 transition-opacity">
                  {post.title}
                </h3>
                <p className="text-gray-600 font-light leading-relaxed">{post.excerpt}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
