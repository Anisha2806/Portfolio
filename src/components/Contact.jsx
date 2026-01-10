import { motion } from "framer-motion";
import { SiGithub, SiLinkedin } from "react-icons/si";
import { FiArrowUpRight } from "react-icons/fi";

export default function Contact() {
  return (
    <section id="contact" className="py-32 bg-black text-white px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-xs font-medium text-gray-400 mb-6">
            Contact
          </span>
          <h2 className="text-4xl md:text-6xl font-medium tracking-tight text-gray-500">
            <span className="text-white font-bold">Let's build something meaningful!</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-24">
          {/* Form Section */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 bg-[#111] border border-white/5 rounded-3xl p-8 md:p-12 shadow-2xl"
          >
            <form className="space-y-8">
              <div>
                <label className="block text-sm font-medium text-gray-500 mb-2">
                  <span className="text-white font-bold">Name</span></label>
                <input 
                  type="text" 
                  className="w-full bg-transparent border-b border-gray-800 focus:border-white text-white py-3 outline-none transition-colors"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-500 mb-2">
                  <span className="text-white font-bold">Email</span></label>
                <input 
                  type="email" 
                  className="w-full bg-transparent border-b border-gray-800 focus:border-white text-white py-3 outline-none transition-colors"
                  placeholder="john@example.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-500 mb-2">
                  <span className="text-white font-bold">Contact number</span></label>
                <input 
                  type="tel" 
                  className="w-full bg-transparent border-b border-gray-800 focus:border-white text-white py-3 outline-none transition-colors"
                  placeholder="+1 234 567 890"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-500 mb-2">
                  <span className="text-white font-bold">Subject</span></label>
                <input 
                  type="text" 
                  className="w-full bg-transparent border-b border-gray-800 focus:border-white text-white py-3 outline-none transition-colors"
                  placeholder="Project Collaboration"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-500 mb-2">
                  <span className="text-white font-bold">How can I help you?</span></label>
                <textarea 
                  rows={4}
                  className="w-full bg-transparent border-b border-gray-800 focus:border-white text-white py-3 outline-none transition-colors resize-none"
                  placeholder="Tell me about your project..."
                />
              </div>

              <button 
                type="button"
                className="w-full bg-gradient-to-r from-green-400 to-green-500 text-black font-bold py-4 rounded-xl flex items-center justify-center gap-2 hover:opacity-90 transition-opacity mt-8"
              >
                Submit <FiArrowUpRight className="text-xl" />
              </button>
            </form>
          </motion.div>

          {/* Info Section */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col justify-center space-y-12"
          >
            <div>
              <h3 className="text-gray-500 font-medium mb-4">Social</h3>
              <div className="flex gap-6">
                <a href="https://github.com/Anisha2806" className="text-2xl text-white hover:text-gray-400 transition-colors">
                  <SiGithub />
                </a>
                <a href="https://www.linkedin.com/in/anisha-z-269b13258/" className="text-2xl text-white hover:text-gray-400 transition-colors">
                  <SiLinkedin />
                </a>
              </div>
            </div>

            <div>
              <h3 className="text-gray-500 font-medium mb-4">Contact</h3>
              <a 
                href="mailto:anisha.z2806@gmail.com" 
                className="text-xl md:text-2xl font-bold text-white hover:text-gray-300 transition-colors break-words"
              >
                anisha.z2806@gmail.com
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
