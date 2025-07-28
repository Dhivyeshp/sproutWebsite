'use client'

import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { ServicesSection } from "@/components/services-section"
import { PortfolioSection } from "@/components/portfolio-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { ProcessSection } from "@/components/process-section"
import { BlogSection } from "@/components/blog-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { motion, useScroll, useTransform, useSpring } from "framer-motion"
import { useRef, useState, useEffect } from "react"

export default function HomePage() {
  // Parallax refs and transforms for each section
  const heroBgRef = useRef(null)
  const heroContentRef = useRef(null)
  const aboutRef = useRef(null)
  const servicesRef = useRef(null)
  const portfolioRef = useRef(null)
  const testimonialsRef = useRef(null)
  const processRef = useRef(null)
  const blogRef = useRef(null)
  const contactRef = useRef(null)

  const { scrollY } = useScroll()
  // Hero background moves slowest, content moves faster, about moves fastest
  const heroBgYRaw = useTransform(scrollY, [0, 600], [0, -8])
  const heroBgY = useSpring(heroBgYRaw, { stiffness: 35, damping: 35, mass: 1 })
  const heroContentYRaw = useTransform(scrollY, [0, 600], [0, -18])
  const heroContentY = useSpring(heroContentYRaw, { stiffness: 35, damping: 35, mass: 1 })
  const aboutYRaw = useTransform(scrollY, [0, 800], [0, -32])
  const aboutY = useSpring(aboutYRaw, { stiffness: 35, damping: 35, mass: 1 })
  const servicesY = useTransform(scrollY, [0, 1000], [0, -300])
  const portfolioY = useTransform(scrollY, [0, 1200], [0, -400])
  const testimonialsY = useTransform(scrollY, [0, 1400], [0, -500])
  const processY = useTransform(scrollY, [0, 1600], [0, -600])
  const blogY = useTransform(scrollY, [0, 1800], [0, -700])
  const contactY = useTransform(scrollY, [0, 2000], [0, -800])

  // Track scroll direction
  const [scrollDir, setScrollDir] = useState<'up' | 'down'>('down')
  const lastY = useRef(0)
  useEffect(() => {
    return scrollY.on('change', (y) => {
      setScrollDir(y > lastY.current ? 'down' : 'up')
      lastY.current = y
    })
  }, [scrollY])

  // Animation variants based on scroll direction
  const getAnim = (yTrans: any) => ({
    initial: { opacity: 0 },
    whileInView: { opacity: 1 },
    viewport: { once: false, amount: 0.2 },
    style: {
      y: yTrans,
      opacity: scrollDir === 'down' ? 1 : 0.7,
      scale: scrollDir === 'down' ? 1 : 0.97,
      transition: 'all 0.4s cubic-bezier(0.4,0,0.2,1)'
    }
  })

  return (
    <div className="bg-[#f8f8f8] relative overflow-x-hidden">
      <Header />
      {/* Layered hero: background and content */}
      <div className="relative min-h-[80vh] w-full">
        <motion.div ref={heroBgRef} style={{ y: heroBgY, willChange: 'transform' }} className="absolute inset-0 left-0 right-0 w-full z-0 pointer-events-none">
          {/* Only the hero background blob, not the content */}
          <HeroSection onlyBackground />
        </motion.div>
        <motion.div ref={heroContentRef} style={{ y: heroContentY, willChange: 'transform' }} className="relative z-10 w-full">
          <HeroSection onlyContent />
        </motion.div>
      </div>
      {/* About overlays hero as you scroll */}
      <motion.div ref={aboutRef} {...getAnim(aboutY)} style={{ ...getAnim(aboutY).style, willChange: 'transform' }} className="relative z-20 mt-12">
      <AboutSection />
      </motion.div>
      <div className="mb-12"><ServicesSection /></div>
      <div><PortfolioSection /></div>
      <div><TestimonialsSection /></div>
      <div><ProcessSection /></div>
      <div><BlogSection /></div>
      <div><ContactSection /></div>
      <Footer />
    </div>
  )
}
