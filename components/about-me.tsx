"use client"

import { motion } from "framer-motion"
import Image from "next/image"

export default function AboutMe() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="max-w-6xl mx-auto"
    >
      <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
        <span className="bg-clip-text text-transparent bg-gradient-to-r from-royal-blue-400 to-gold-400">About Me</span>
        <span className="ml-2 text-white">👨‍💻</span>
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Profile Image */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="flex justify-center lg:justify-start"
        >
          <div className="relative">
            <div className="w-80 h-80 rounded-full overflow-hidden border-4 border-gradient-to-r from-royal-blue-500 to-gold-400 shadow-2xl">
              <Image
                src="/images/profile.jpeg"
                alt="Kanzariya Mayur"
                width={320}
                height={320}
                className="w-full h-full object-cover"
                priority
              />
            </div>
            <div className="absolute -top-4 -right-4 w-20 h-20 bg-gradient-to-r from-gold-500 to-amber-500 rounded-full flex items-center justify-center text-2xl animate-pulse">
              🛡️
            </div>
          </div>
        </motion.div>

        {/* About Content */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="space-y-6"
        >
          <div className="bg-gradient-to-br from-slate-custom-800/80 to-slate-custom-700/60 p-6 rounded-lg border border-royal-blue-600/50 backdrop-blur-sm">
            <h3 className="text-2xl font-bold mb-4 text-white">Cybersecurity Expert & Developer</h3>
            <p className="text-slate-custom-300 leading-relaxed mb-4">
              I'm a passionate cybersecurity professional with expertise in penetration testing, network security, and
              full-stack development. My journey in cybersecurity began with a fascination for understanding how systems
              work and how to protect them from threats.
            </p>
            <p className="text-slate-custom-300 leading-relaxed mb-4">
              With advanced proficiency in Kali Linux and penetration testing tools like Metasploit, Nmap, and Burp
              Suite, I specialize in identifying vulnerabilities and implementing robust security measures. I also have
              strong experience in machine learning and AI, applying these technologies to create innovative security
              solutions.
            </p>
            <p className="text-slate-custom-300 leading-relaxed">
              As a full-stack developer, I build secure web applications with a security-first approach, ensuring that
              every line of code contributes to a safer digital environment. I'm always eager to learn new technologies
              and share my knowledge with the community.
            </p>
          </div>

          {/* Career Status */}
          <div className="bg-gradient-to-br from-slate-custom-800/60 to-slate-custom-700/40 p-4 rounded-lg border border-gold-600/50 backdrop-blur-sm">
            <h4 className="text-lg font-semibold mb-2 text-emerald-custom-400">Current Status</h4>
            <p className="text-slate-custom-300">
              🎓 Recent Graduate | 🔍 Seeking Cybersecurity Opportunities | 💡 Building Innovative Security Solutions
            </p>
          </div>
        </motion.div>
      </div>

      {/* Code Arsenal Section */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        viewport={{ once: true }}
        className="mt-16"
      >
        <h3 className="text-2xl font-bold mb-8 text-center">
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-gold-400 to-emerald-custom-400">
            Code Arsenal
          </span>
          <span className="ml-2 text-white">⚔️</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Security Tools */}
          <motion.div
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="bg-gradient-to-br from-slate-custom-800/80 to-slate-custom-700/60 p-6 rounded-lg border border-royal-blue-600/50 backdrop-blur-sm cursor-pointer hover:border-gold-400/70 transition-all duration-300"
          >
            <h4 className="text-lg font-semibold mb-4 text-royal-blue-400 flex items-center">🛡️ Security Tools</h4>
            <div className="space-y-2">
              <span className="block text-slate-custom-300">Kali Linux</span>
              <span className="block text-slate-custom-300">Metasploit</span>
              <span className="block text-slate-custom-300">Nmap</span>
              <span className="block text-slate-custom-300">Burp Suite</span>
              <span className="block text-slate-custom-300">Wireshark</span>
            </div>
          </motion.div>

          {/* Programming Languages */}
          <motion.div
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="bg-gradient-to-br from-slate-custom-800/80 to-slate-custom-700/60 p-6 rounded-lg border border-gold-600/50 backdrop-blur-sm cursor-pointer hover:border-royal-blue-400/70 transition-all duration-300"
          >
            <h4 className="text-lg font-semibold mb-4 text-gold-400 flex items-center">💻 Programming</h4>
            <div className="space-y-2">
              <span className="block text-slate-custom-300">Python</span>
              <span className="block text-slate-custom-300">JavaScript</span>
              <span className="block text-slate-custom-300">TypeScript</span>
              <span className="block text-slate-custom-300">Java</span>
              <span className="block text-slate-custom-300">C++</span>
            </div>
          </motion.div>

          {/* Frameworks & Technologies */}
          <motion.div
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="bg-gradient-to-br from-slate-custom-800/80 to-slate-custom-700/60 p-6 rounded-lg border border-emerald-custom-600/50 backdrop-blur-sm cursor-pointer hover:border-gold-400/70 transition-all duration-300"
          >
            <h4 className="text-lg font-semibold mb-4 text-emerald-custom-400 flex items-center">🚀 Frameworks</h4>
            <div className="space-y-2">
              <span className="block text-slate-custom-300">React</span>
              <span className="block text-slate-custom-300">Next.js</span>
              <span className="block text-slate-custom-300">Node.js</span>
              <span className="block text-slate-custom-300">TensorFlow</span>
              <span className="block text-slate-custom-300">OpenCV</span>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  )
}
