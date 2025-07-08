"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { Search, Target, Briefcase } from "lucide-react"

/* ---------- DATA ---------- */
const careerGoals = [
  {
    id: 1,
    title: "Seeking Opportunities",
    description: "Actively looking for entry-level positions in Cybersecurity and Full-Stack Development",
    icon: <Search className="w-6 h-6" />,
    status: "Active",
  },
  {
    id: 2,
    title: "Career Focus",
    description: "Passionate about building secure, scalable applications and protecting digital infrastructure",
    icon: <Target className="w-6 h-6" />,
    status: "Ready",
  },
  {
    id: 3,
    title: "Open to Work",
    description: "Available for full-time, part-time, internship, and freelance opportunities",
    icon: <Briefcase className="w-6 h-6" />,
    status: "Available",
  },
]

const skillsData: Record<string, { name: string; proficiency: number }[]> = {
  "Cybersecurity Tools": [
    { name: "Kali Linux", proficiency: 95 },
    { name: "Metasploit", proficiency: 90 },
    { name: "Nmap", proficiency: 92 },
    { name: "Burp Suite", proficiency: 88 },
    { name: "Wireshark", proficiency: 85 },
  ],
  "Programming & Development": [
    { name: "Python", proficiency: 90 },
    { name: "JavaScript", proficiency: 85 },
    { name: "React", proficiency: 88 },
    { name: "Node.js", proficiency: 80 },
    { name: "SQL", proficiency: 82 },
  ],
  "Security & Systems": [
    { name: "Penetration Testing", proficiency: 92 },
    { name: "Vulnerability Assessment", proficiency: 90 },
    { name: "Network Security", proficiency: 88 },
    { name: "Linux Administration", proficiency: 85 },
    { name: "Incident Response", proficiency: 80 },
  ],
}

/* ---------- COMPONENT ---------- */
export default function AboutMe() {
  return (
    <section id="about" className="py-20 bg-gradient-to-b from-navy-blue-950 to-gray-900">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          {/* Heading */}
          <h2 className="text-center text-3xl md:text-4xl font-bold mb-12">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-navy-blue-400 to-light-red-400">
              Enjoy The Joy Of Cyber
            </span>
            <span className="ml-2">🔐</span>
          </h2>

          {/* Profile Block */}
          <div className="flex flex-col md:flex-row-reverse items-center gap-10 mb-20">
            {/* Avatar */}
            <div className="relative w-56 h-56 md:w-64 md:h-64 shrink-0">
              <Image
                src="/images/profile.jpeg"
                alt="Kanzariya Mayur - Cybersecurity Expert & Full Stack Developer"
                fill
                className="object-cover rounded-xl shadow-xl border-2 border-navy-blue-600"
              />
            </div>

            {/* Intro */}
            <div className="text-center md:text-left space-y-4 max-w-xl">
              <p className="text-2xl font-semibold">
                🚀 <strong>Hey, I'm Kanzariya Mayur!</strong>
              </p>
              <p className="mb-4">
                <strong className="text-navy-blue-400">Cybersecurity Strategist 🛡️</strong> |{" "}
                <strong className="text-light-blue-400">Full Stack Developer 💻</strong>
              </p>
              <p className="mb-4 text-gray-300">
                Welcome to the digital world of <strong className="text-white">Kanzariya Mayur</strong>, where{" "}
                <strong className="text-navy-blue-400">cybersecurity meets innovation</strong> and{" "}
                <strong className="text-light-red-400">protection meets performance</strong>. I specialize in
                identifying vulnerabilities, securing digital infrastructure, and building robust applications that
                withstand modern cyber threats.
              </p>
              <p className="mb-4 text-gray-300">
                With extensive hands-on experience in <strong className="text-purple-400">Kali Linux</strong>,{" "}
                <strong className="text-light-blue-400">penetration testing tools</strong>, and{" "}
                <strong className="text-navy-blue-400">full-stack development</strong>, I help organizations strengthen
                their security posture while building scalable applications.
              </p>
              <p className="mb-4 text-gray-300">
                🔐 <strong className="text-light-red-400">Cybersecurity Expertise:</strong> Proficient in{" "}
                <strong>Kali Linux, Metasploit, Nmap, Burp Suite, and Wireshark</strong>. Specialized in{" "}
                <strong>penetration testing</strong>, <strong>vulnerability assessments</strong>, and{" "}
                <strong>network security analysis</strong>.
              </p>
              <p className="mb-4 text-gray-300">
                💻 <strong className="text-light-blue-400">Full Stack Development:</strong> Building secure applications
                with <strong>React, Node.js, Python, and modern databases</strong>, always implementing security-first
                development practices and secure coding standards.
              </p>
              <p className="text-gray-300">
                Let's <strong className="text-navy-blue-400">secure the digital world together</strong> and{" "}
                <strong className="text-purple-400">build applications that are both powerful and protected</strong>
                —because
                <strong className="text-light-red-400"> security is not optional, it's essential</strong>. 🛡️⚡🔒
              </p>
            </div>
          </div>

          {/* Career Status Section */}
          <div className="mb-20">
            <h3 className="text-center text-2xl md:text-3xl font-bold mb-10">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-light-blue-400 to-purple-400">
                Fresh Graduate - Ready to Make an Impact
              </span>
              <span className="ml-2">🎓</span>
            </h3>

            <div className="text-center mb-12">
              <div className="inline-flex items-center px-6 py-3 rounded-full bg-gradient-to-r from-light-blue-500/20 to-navy-blue-500/20 border border-light-blue-500/30">
                <div className="w-3 h-3 bg-light-blue-400 rounded-full animate-pulse mr-3"></div>
                <span className="text-light-blue-300 font-semibold">Open to Work - Actively Seeking Opportunities</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {careerGoals.map((goal, idx) => (
                <motion.div
                  key={goal.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  className="p-6 bg-gradient-to-br from-navy-blue-900/40 to-gray-800/40 border border-navy-blue-700 rounded-xl backdrop-blur-sm text-center"
                >
                  <div className="flex justify-center mb-4 text-light-blue-400">{goal.icon}</div>
                  <h4 className="text-xl font-semibold text-white mb-3">{goal.title}</h4>
                  <p className="text-gray-300 mb-4">{goal.description}</p>
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                      goal.status === "Active"
                        ? "bg-light-blue-500/20 text-light-blue-300 border border-light-blue-500/30"
                        : goal.status === "Ready"
                          ? "bg-navy-blue-500/20 text-navy-blue-300 border border-navy-blue-500/30"
                          : "bg-purple-500/20 text-purple-300 border border-purple-500/30"
                    }`}
                  >
                    {goal.status}
                  </span>
                </motion.div>
              ))}
            </div>

            <div className="text-center mt-12">
              <p className="text-lg text-gray-300 mb-4">
                🌟 <strong className="text-white">I am a Fresh Graduate</strong> eager to contribute to innovative
                companies and grow in the cybersecurity and development field.
              </p>
              <p className="text-gray-400">
                Looking for companies that value fresh talent, continuous learning, and cutting-edge technology
                solutions.
              </p>
            </div>
          </div>

          {/* Skills */}
          <h3 className="text-center text-2xl md:text-3xl font-bold mb-10">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-light-red-400">
              Code Arsenal
            </span>
            <span className="ml-2">⚔️</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {Object.entries(skillsData).map(([category, skills]) => (
              <div
                key={category}
                className="p-6 bg-gradient-to-br from-navy-blue-900/40 to-gray-800/40 border border-navy-blue-700 rounded-xl backdrop-blur-sm"
              >
                <h4 className="text-xl font-semibold text-light-blue-400 mb-4 text-center md:text-left">{category}</h4>
                {skills.map((skill) => (
                  <SkillBar key={skill.name} name={skill.name} proficiency={skill.proficiency} />
                ))}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

/* ---------- SUB-COMPONENTS ---------- */
function SkillBar({ name, proficiency }: { name: string; proficiency: number }) {
  return (
    <div className="mb-4">
      <div className="flex justify-between mb-1">
        <span className="text-gray-300">{name}</span>
        <span className="text-gray-400">{proficiency}%</span>
      </div>
      <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${proficiency}%` }}
          transition={{ duration: 1 }}
          className="h-full bg-gradient-to-r from-navy-blue-500 to-light-red-400"
        />
      </div>
    </div>
  )
}
