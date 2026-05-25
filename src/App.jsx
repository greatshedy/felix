import { motion } from "framer-motion";
import { Mail, Phone, Briefcase, Download, Github, Linkedin } from "lucide-react";
import { data } from "./data/portfolioData";

export default function App() {
  const profileImage = "/WhatsApp Image 2026-05-09 at 9.29.04 PM.jpeg";
  
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  return (
    <div className="bg-dark text-white overflow-hidden">
      {/* Animated gradient background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 rounded-full mix-blend-screen blur-3xl animate-pulse" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/20 rounded-full mix-blend-screen blur-3xl animate-pulse" />
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 w-full backdrop-blur-md bg-black/40 border-b border-white/10 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <motion.h1 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="font-bold text-2xl bg-gradient-to-r from-primary to-cyan-300 bg-clip-text text-transparent font-poppins"
          >
            {data.name}
          </motion.h1>

          <div className="hidden md:flex gap-8 items-center">
            <a href="#about" className="hover:text-primary transition duration-300">About</a>
            <a href="#experience" className="hover:text-primary transition duration-300">Experience</a>
            <a href="#skills" className="hover:text-primary transition duration-300">Skills</a>
            <a href="#contact" className="hover:text-primary transition duration-300">Contact</a>
            <a 
              href="#contact"
              className="bg-primary text-black px-6 py-2 rounded-full font-bold hover:bg-cyan-300 transition duration-300"
            >
              Let's Talk
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-6 pt-20">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center max-w-5xl"
        >
          {/* Profile Image */}
          <motion.div
            variants={itemVariants}
            className="mb-12 flex justify-center"
          >
            <div className="relative">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 bg-gradient-to-r from-primary via-purple-500 to-cyan-400 rounded-full blur-xl opacity-75"
              />
              <img
                src={profileImage}
                alt={data.name}
                className="relative w-48 h-48 md:w-64 md:h-64 rounded-full object-cover border-4 border-dark shadow-2xl"
              />
            </div>
          </motion.div>

          {/* Main Heading */}
          <motion.h1 
            variants={itemVariants}
            className="text-6xl md:text-8xl font-black mb-6 leading-tight font-poppins"
          >
            <span className="bg-gradient-to-r from-primary via-cyan-300 to-blue-400 bg-clip-text text-transparent">
              {data.name}
            </span>
          </motion.h1>

          {/* Role */}
          <motion.p 
            variants={itemVariants}
            className="text-xl md:text-3xl text-primary font-semibold mb-6"
          >
            {data.role}
          </motion.p>

          {/* Summary */}
          <motion.p 
            variants={itemVariants}
            className="max-w-3xl mx-auto text-gray-300 text-lg leading-relaxed mb-10"
          >
            {data.summary}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-8"
          >
            <motion.a
              whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(56, 189, 248, 0.5)" }}
              whileTap={{ scale: 0.95 }}
              href="#contact"
              className="bg-gradient-to-r from-primary to-cyan-300 text-black px-8 py-4 rounded-full font-bold text-lg shadow-lg hover:shadow-xl transition duration-300"
            >
              Get In Touch
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#skills"
              className="border-2 border-primary px-8 py-4 rounded-full font-bold text-lg hover:bg-primary/10 transition duration-300"
            >
              Explore Skills
            </motion.a>
          </motion.div>

          {/* Social Links */}
          <motion.div
            variants={itemVariants}
            className="flex justify-center gap-6"
          >
            <motion.a
              whileHover={{ scale: 1.2, color: "#38bdf8" }}
              href="#"
              className="text-gray-400 hover:text-primary transition"
            >
              <Mail size={24} />
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.2, color: "#38bdf8" }}
              href="#"
              className="text-gray-400 hover:text-primary transition"
            >
              <Github size={24} />
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.2, color: "#38bdf8" }}
              href="#"
              className="text-gray-400 hover:text-primary transition"
            >
              <Linkedin size={24} />
            </motion.a>
          </motion.div>
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="py-28 px-6 relative">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-1/2 right-0 w-72 h-72 bg-cyan-400/10 rounded-full blur-3xl" />
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="max-w-6xl mx-auto"
        >
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-6xl font-bold text-center mb-20 font-poppins"
          >
            About <span className="text-primary">Me</span>
          </motion.h2>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* About Content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              <p className="text-gray-300 text-lg leading-relaxed">
                Experienced accounting and operations professional with strong analytical,
                communication, and organizational skills. Dedicated to delivering excellence in
                financial management and operational efficiency.
              </p>

              <p className="text-gray-300 text-lg leading-relaxed">
                I bring a passion for detail and a commitment to continuous improvement to every project.
                My expertise spans across various accounting principles and operational strategies.
              </p>

              <div className="flex gap-4 pt-6">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-primary text-black px-8 py-3 rounded-full font-bold flex items-center gap-2 hover:shadow-lg transition"
                >
                  <Download size={20} />
                  Download CV
                </motion.button>
              </div>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="grid grid-cols-2 gap-6"
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="bg-gradient-to-br from-primary/20 to-purple-500/20 p-8 rounded-3xl border border-white/10 text-center backdrop-blur"
              >
                <div className="text-4xl font-bold text-primary mb-2">5+</div>
                <div className="text-gray-300">Years Experience</div>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.05 }}
                className="bg-gradient-to-br from-cyan-400/20 to-primary/20 p-8 rounded-3xl border border-white/10 text-center backdrop-blur"
              >
                <div className="text-4xl font-bold text-cyan-300 mb-2">20+</div>
                <div className="text-gray-300">Projects Completed</div>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.05 }}
                className="bg-gradient-to-br from-purple-500/20 to-primary/20 p-8 rounded-3xl border border-white/10 text-center backdrop-blur"
              >
                <div className="text-4xl font-bold text-purple-300 mb-2">100%</div>
                <div className="text-gray-300">Client Satisfaction</div>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.05 }}
                className="bg-gradient-to-br from-cyan-400/20 to-purple-500/20 p-8 rounded-3xl border border-white/10 text-center backdrop-blur"
              >
                <div className="text-4xl font-bold text-cyan-300 mb-2">∞</div>
                <div className="text-gray-300">Driven To Improve</div>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Work Experience Section */}
      <section id="experience" className="py-28 px-6 relative">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-1/3 right-0 w-72 h-72 bg-cyan-400/10 rounded-full blur-3xl" />
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="max-w-6xl mx-auto"
        >
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-6xl font-bold text-center mb-20 font-poppins"
          >
            Work <span className="text-primary">Experience</span>
          </motion.h2>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-8 md:left-1/2 w-1 h-full bg-gradient-to-b from-primary via-cyan-400 to-purple-500 transform md:-translate-x-1/2" />

            {/* Experience Items */}
            <div className="space-y-12">
              {data.workExperience.map((job, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className={index % 2 === 0 ? "flex flex-col md:flex-row items-start md:items-center" : "flex flex-col md:flex-row-reverse items-start md:items-center"}
                >
                  {/* Content */}
                  <div className={index % 2 === 0 ? "w-full md:w-1/2 md:pr-8 pl-24 md:pl-0" : "w-full md:w-1/2 md:pl-8 pl-24 md:pl-0"}>
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      className="bg-card/50 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:border-primary/50 transition duration-300"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="text-xl font-bold text-white font-poppins">{job.position}</h3>
                          <p className="text-primary font-semibold">{job.company}</p>
                        </div>
                        <span className="text-sm bg-primary/20 text-cyan-300 px-3 py-1 rounded-full">
                          {job.period}
                        </span>
                      </div>
                      <p className="text-gray-400 text-sm mb-4">{job.location}</p>
                      <ul className="space-y-2">
                        {job.responsibilities.slice(0, 3).map((resp, i) => (
                          <li key={i} className="text-gray-300 text-sm flex items-start">
                            <span className="text-primary mr-2">▸</span>
                            <span>{resp}</span>
                          </li>
                        ))}
                        {job.responsibilities.length > 3 && (
                          <motion.button
                            whileHover={{ color: "#38bdf8" }}
                            className="text-gray-400 text-sm mt-2 hover:text-primary transition"
                          >
                            +{job.responsibilities.length - 3} more
                          </motion.button>
                        )}
                      </ul>
                    </motion.div>
                  </div>

                  {/* Timeline Dot */}
                  <motion.div
                    whileHover={{ scale: 1.3 }}
                    className="absolute left-2 md:left-1/2 md:transform md:-translate-x-1/2 w-12 h-12 bg-dark border-4 border-primary rounded-full flex items-center justify-center z-10 shadow-lg"
                  >
                    <div className="w-4 h-4 bg-gradient-to-r from-primary to-cyan-300 rounded-full" />
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-28 px-6 relative">
        <div className="absolute inset-0 -z-10">
          <div className="absolute bottom-1/4 left-0 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl" />
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="max-w-6xl mx-auto"
        >
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-6xl font-bold text-center mb-20 font-poppins"
          >
            Core <span className="text-primary">Skills</span>
          </motion.h2>

          <motion.div
            initial="hidden"
            whileInView="visible"
            variants={containerVariants}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {data.skills.map((skill, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ 
                  scale: 1.08,
                  boxShadow: "0 0 30px rgba(56, 189, 248, 0.3)"
                }}
                whileTap={{ scale: 0.95 }}
                className="group relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-cyan-400/20 opacity-0 group-hover:opacity-100 transition duration-300" />
                <div className="relative bg-card p-8 rounded-3xl border border-white/10 group-hover:border-primary/50 transition duration-300 h-full flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-xl font-bold text-white group-hover:text-primary transition duration-300">
                      {skill}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-28 px-6 relative">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-6xl font-bold text-center mb-6 font-poppins"
          >
            Let's <span className="text-primary">Connect</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-center text-gray-300 text-lg mb-16 max-w-2xl mx-auto"
          >
            I'm always interested in hearing about new opportunities and challenges.
            Feel free to reach out anytime!
          </motion.p>

          {/* Contact Methods */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid md:grid-cols-3 gap-6 mb-12"
          >
            <motion.a
              whileHover={{ scale: 1.05 }}
              href={`mailto:${data.email}`}
              className="group relative"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-cyan-400/20 rounded-3xl opacity-0 group-hover:opacity-100 transition duration-300" />
              <div className="relative bg-card border border-white/10 group-hover:border-primary/50 p-8 rounded-3xl text-center transition duration-300">
                <Mail className="mx-auto mb-4 text-primary group-hover:scale-110 transition" size={32} />
                <div className="font-semibold mb-2">Email</div>
                <div className="text-gray-400 text-sm">{data.email}</div>
              </div>
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.05 }}
              href={`tel:${data.phone}`}
              className="group relative"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/20 to-primary/20 rounded-3xl opacity-0 group-hover:opacity-100 transition duration-300" />
              <div className="relative bg-card border border-white/10 group-hover:border-cyan-400/50 p-8 rounded-3xl text-center transition duration-300">
                <Phone className="mx-auto mb-4 text-cyan-400 group-hover:scale-110 transition" size={32} />
                <div className="font-semibold mb-2">Phone</div>
                <div className="text-gray-400 text-sm">{data.phone}</div>
              </div>
            </motion.a>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="group relative"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-primary/20 rounded-3xl opacity-0 group-hover:opacity-100 transition duration-300" />
              <div className="relative bg-card border border-white/10 group-hover:border-purple-500/50 p-8 rounded-3xl text-center transition duration-300">
                <Briefcase className="mx-auto mb-4 text-purple-400 group-hover:scale-110 transition" size={32} />
                <div className="font-semibold mb-2">Location</div>
                <div className="text-gray-400 text-sm">Available Globally</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="space-y-6 bg-card/50 backdrop-blur-sm p-8 md:p-12 rounded-3xl border border-white/10"
          >
            <div className="grid md:grid-cols-2 gap-6">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full bg-dark border border-white/10 rounded-2xl p-4 focus:border-primary focus:outline-none transition placeholder-gray-500"
              />

              <input
                type="email"
                placeholder="Your Email"
                className="w-full bg-dark border border-white/10 rounded-2xl p-4 focus:border-primary focus:outline-none transition placeholder-gray-500"
              />
            </div>

            <textarea
              rows="6"
              placeholder="Your Message"
              className="w-full bg-dark border border-white/10 rounded-2xl p-4 focus:border-primary focus:outline-none transition placeholder-gray-500 resize-none"
            ></textarea>

            <motion.button
              type="submit"
              whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(56, 189, 248, 0.5)" }}
              whileTap={{ scale: 0.95 }}
              className="w-full bg-gradient-to-r from-primary to-cyan-300 text-black px-8 py-4 rounded-full font-bold text-lg shadow-lg hover:shadow-xl transition duration-300"
            >
              Send Message
            </motion.button>
          </motion.form>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-12 px-6 bg-black/40 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="font-bold text-lg mb-4 text-primary">{data.name}</h3>
              <p className="text-gray-400 text-sm">{data.role}</p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <div className="space-y-2 text-sm text-gray-400">
                <a href="#about" className="hover:text-primary transition">About</a><br/>
                <a href="#skills" className="hover:text-primary transition">Skills</a><br/>
                <a href="#contact" className="hover:text-primary transition">Contact</a>
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Connect</h4>
              <div className="flex gap-4">
                <a href="#" className="text-gray-400 hover:text-primary transition">GitHub</a>
                <a href="#" className="text-gray-400 hover:text-primary transition">LinkedIn</a>
                <a href="#" className="text-gray-400 hover:text-primary transition">Twitter</a>
              </div>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8 text-center text-gray-500 text-sm">
            <p>© 2026 {data.name}. All rights reserved. • Crafted with passion and modern web technologies.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}