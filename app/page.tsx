"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Github, Linkedin, Twitter, FileText, Braces, Smartphone } from "lucide-react"
import { Link as ScrollLink } from "react-scroll"
import CustomCursor from "@/components/custom-cursor"
import Navbar from "@/components/navbar"
import SocialIcon from "@/components/social-icon"
import { Button } from "@/components/ui/button"
import AboutMe from "@/components/about-me"
import Loading from "@/components/loading"
import InteractiveShapes from "@/components/InteractiveShapes"
import AnimatedBoxes from "@/components/AnimatedBoxes"
import { Shield, Terminal, Lock, Eye, Brain, Wind, Vote } from "lucide-react"
import { MagneticButton } from "@/components/ui/magnetic-button"

export default function Home() {
  const [mounted, setMounted] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setMounted(true)
    const timer = setTimeout(() => {
      setLoading(false)
    }, 2000) // Show loading for 2 seconds

    return () => clearTimeout(timer)
  }, [])

  if (!mounted) return null
  if (loading) return <Loading />

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    // You can add a console.log here if you want to verify it's working
    console.log("Form submission prevented")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-custom-900 via-slate-custom-800 to-slate-custom-700 text-white overflow-hidden">
      <CustomCursor />
      <Navbar />

      <InteractiveShapes />

      {/* Hero Section with Animated Boxes */}
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
        <AnimatedBoxes />
        <div className="container relative z-10 px-4 mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-royal-blue-400 via-gold-500 to-emerald-custom-400">
              Hey It's Kanzariya Mayur
            </h1>
            <h2 className="text-xl md:text-2xl mb-8 text-slate-custom-300">
              🛡️ Cyber Security Expert | Full-Stack Developer
            </h2>
            <div className="flex flex-wrap justify-center gap-4">
              <ScrollLink to="work" smooth={true} duration={500}>
                <Button className="bg-gradient-to-r from-royal-blue-600 to-gold-600 hover:from-royal-blue-700 hover:to-gold-700 text-white">
                  View Projects
                </Button>
              </ScrollLink>
              <ScrollLink to="contact" smooth={true} duration={500}>
                <Button
                  variant="outline"
                  className="bg-transparent border-2 border-emerald-custom-500 text-white hover:bg-emerald-custom-500 hover:text-black transition-all duration-300"
                >
                  Contact Me
                </Button>
              </ScrollLink>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-gradient-to-b from-slate-custom-900 to-slate-custom-800">
        <div className="container px-4 mx-auto">
          <AboutMe />
        </div>
      </section>

      {/* Services Section */}
      <section
        id="services"
        className="py-20 bg-gradient-to-br from-slate-custom-800 via-slate-custom-700 to-slate-custom-900"
      >
        <div className="container px-4 mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-royal-blue-400 to-gold-400">
                My Expertise
              </span>
              <span className="ml-2 text-white">🛠️</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <ServiceCard
                icon={<Shield className="w-10 h-10 text-royal-blue-400" />}
                title="Penetration Testing"
                description="Comprehensive security assessments using Kali Linux and advanced penetration testing methodologies to identify vulnerabilities."
              />
              <ServiceCard
                icon={<Terminal className="w-10 h-10 text-emerald-custom-400" />}
                title="Kali Linux Expertise"
                description="Advanced proficiency in Kali Linux tools including Metasploit, Nmap, Burp Suite, and Wireshark for security testing."
              />
              <ServiceCard
                icon={<Brain className="w-10 h-10 text-gold-400" />}
                title="Machine Learning & AI"
                description="Deep learning solutions using CNN, computer vision, and machine learning algorithms for real-world applications."
              />
              <ServiceCard
                icon={<Lock className="w-10 h-10 text-amber-400" />}
                title="Network Security"
                description="Implementation of robust network security measures, firewall configuration, and intrusion detection systems."
              />
              <ServiceCard
                icon={<Braces className="w-10 h-10 text-royal-blue-400" />}
                title="Full Stack Development"
                description="End-to-end web application development with security-first approach using modern frameworks and best practices."
              />
              <ServiceCard
                icon={<Eye className="w-10 h-10 text-emerald-custom-400" />}
                title="Security Consultation"
                description="Expert advice on cybersecurity strategy, risk assessment, and implementation of security protocols for businesses."
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Work Section */}
      <section
        id="work"
        className="py-20 bg-gradient-to-b from-slate-custom-900 via-slate-custom-800 to-slate-custom-700"
      >
        <div className="container px-4 mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-gold-400 to-emerald-custom-400">
                What I've Built
              </span>
              <span className="ml-2 text-white">🏗️</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <ProjectCard
                title="Driver Drowsiness Detection"
                description="AI-powered system using Deep Learning and CNN to detect driver fatigue in real-time, enhancing road safety through computer vision."
                tags={["Deep Learning", "CNN", "Computer Vision", "Python", "OpenCV"]}
                icon={<Brain className="w-8 h-8 text-gold-400" />}
              />
              <ProjectCard
                title="Air Quality Detection System"
                description="Environmental monitoring solution using Random Forest Regressor to predict and analyze air quality levels with high accuracy."
                tags={["Machine Learning", "Random Forest", "Environmental Data", "Python", "Scikit-learn"]}
                icon={<Wind className="w-8 h-8 text-emerald-custom-400" />}
              />
              <ProjectCard
                title="Online Voting Platform"
                description="Secure web-based voting system with user authentication, real-time results, and robust security measures for democratic processes."
                tags={["Full Stack", "Web Security", "Authentication", "Database", "React"]}
                icon={<Vote className="w-8 h-8 text-royal-blue-400" />}
              />
              <ProjectCard
                title="Network Penetration Testing Lab"
                description="Comprehensive penetration testing environment using Kali Linux tools for vulnerability assessment and exploitation."
                tags={["Kali Linux", "Metasploit", "Nmap", "Penetration Testing"]}
                icon={<Shield className="w-8 h-8 text-amber-400" />}
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="py-20 bg-gradient-to-br from-slate-custom-900 via-slate-custom-800 to-slate-custom-700"
      >
        <div className="container px-4 mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-royal-blue-400 to-gold-400">
                Get In Touch
              </span>
              <span className="ml-2 text-white">🚀</span>
            </h2>
            <div className="max-w-3xl mx-auto">
              <div className="bg-gradient-to-br from-slate-custom-800/80 to-slate-custom-700/60 p-6 rounded-lg border border-royal-blue-600/50 backdrop-blur-sm">
                <form className="space-y-4" onSubmit={handleSubmit}>
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-slate-custom-300">
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      className="mt-1 block w-full rounded-md bg-slate-custom-800/50 border-royal-blue-600 text-white px-4 py-3 focus:border-gold-400 focus:ring-gold-400"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-slate-custom-300">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      className="mt-1 block w-full rounded-md bg-slate-custom-800/50 border-royal-blue-600 text-white px-4 py-3 focus:border-gold-400 focus:ring-gold-400"
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-slate-custom-300">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      className="mt-1 block w-full rounded-md bg-slate-custom-800/50 border-royal-blue-600 text-white px-4 py-3 focus:border-gold-400 focus:ring-gold-400"
                    ></textarea>
                  </div>
                  <Button
                    type="submit"
                    className="w-full bg-gradient-to-r from-royal-blue-600 to-gold-600 hover:from-royal-blue-700 hover:to-gold-700"
                  >
                    Send Message
                  </Button>
                </form>
                <div className="mt-6 text-center">
                  <p className="text-slate-custom-300 mb-4">Connect with me on social media:</p>
                  <div className="flex justify-center gap-4">
                    <MagneticButton>
                      <a
                        href="https://github.com/Mayur2464"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-slate-custom-700 hover:bg-slate-custom-600 transition-colors"
                      >
                        <Github className="mr-2 h-4 w-4" />
                        GitHub
                      </a>
                    </MagneticButton>
                    <MagneticButton>
                      <a
                        href="https://linkedin.com/in/kanzariya-mayur"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-royal-blue-600 hover:bg-royal-blue-700 transition-colors"
                      >
                        <Linkedin className="mr-2 h-4 w-4" />
                        LinkedIn
                      </a>
                    </MagneticButton>
                    <MagneticButton>
                      <a
                        href="https://drive.google.com/file/d/1YjzultXJw_9vTIWbZ47UMAPEuCD1aysp/view"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-gold-600 hover:bg-gold-700 transition-colors"
                      >
                        <FileText className="mr-2 h-4 w-4" />
                        View CV
                      </a>
                    </MagneticButton>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer with Social Links */}
      <footer className="py-12 bg-gradient-to-t from-slate-custom-900 to-slate-custom-800">
        <div className="container px-4 mx-auto">
          <div className="flex flex-wrap justify-center gap-6 mb-8">
            <SocialIcon icon={<Github />} href="https://github.com/Mayur2464" label="GitHub" />
            <SocialIcon icon={<Linkedin />} href="https://linkedin.com/in/kanzariya-mayur" label="LinkedIn" />
            <SocialIcon icon={<Twitter />} href="https://twitter.com/Mayurkanza97227" label="Twitter" />

            <SocialIcon
              icon={<Smartphone />}
              href="#"
              label="Mobile Apps"
              className="opacity-50 cursor-not-allowed"
              onClick={(e) => {
                e.preventDefault()
                // You can add a console.log here if you want to verify it's working
                console.log("Mobile icon click prevented")
              }}
            />
          </div>
          <div className="text-center text-slate-custom-400 text-sm">
            <p>© {new Date().getFullYear()} Kanzariya Mayur. All rights reserved.</p>
            <p className="mt-2">Cybersecurity Expert & Full-Stack Developer</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

function ServiceCard({ icon, title, description }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05, y: -8 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="p-6 rounded-lg bg-gradient-to-br from-slate-custom-800/60 to-slate-custom-700/40 border border-royal-blue-600/50 hover:border-gold-400/70 transition-all duration-300 text-center md:text-left backdrop-blur-sm cursor-pointer"
    >
      <div className="mb-4 flex justify-center md:justify-start">{icon}</div>
      <h3 className="text-xl font-bold mb-3 text-white">{title}</h3>
      <p className="text-slate-custom-300">{description}</p>
    </motion.div>
  )
}

function ProjectCard({ title, description, tags, icon }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05, y: -8 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="p-6 rounded-lg bg-gradient-to-br from-slate-custom-800/60 to-slate-custom-700/40 border border-royal-blue-600/50 hover:border-gold-400/70 transition-all duration-300 group backdrop-blur-sm cursor-pointer"
    >
      <div className="flex items-center mb-4">
        <div className="mr-3 group-hover:scale-110 transition-transform duration-300">{icon}</div>
        <h3 className="text-xl font-bold text-white">{title}</h3>
      </div>
      <p className="text-slate-custom-300 mb-4">{description}</p>
      <div className="flex flex-wrap gap-2">
        {tags.map((tag, index) => (
          <span
            key={index}
            className="text-xs px-2 py-1 rounded-full bg-gradient-to-r from-royal-blue-600/30 to-gold-600/30 text-emerald-custom-300 border border-royal-blue-500/30"
          >
            {tag}
          </span>
        ))}
      </div>
    </motion.div>
  )
}
