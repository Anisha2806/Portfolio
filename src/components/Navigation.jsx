import { useState } from "react";
import { motion as Motion, AnimatePresence } from "framer-motion";
import { FiArrowUpRight } from "react-icons/fi";

const navLinks = [
  { name: "Home", href: "#" },
  { name: "About", href: "#about" },
  { name: "Experience", href: "#experience" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Education", href: "#education" },
  { name: "Contact", href: "#contact" },
];

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="fixed top-5 left-1/2 -translate-x-1/2 w-[92%] max-w-6xl z-50"
      >
        <div className="bg-[#0B0B14]/80 backdrop-blur-xl border border-white/10 rounded-full px-6 md:px-8 py-3 flex justify-between items-center shadow-[0_12px_40px_-15px_rgba(139,92,246,0.3)]">
          <a
            href="#"
            className="flex items-center gap-2 text-lg md:text-xl font-bold tracking-tight text-white shrink-0"
          >
            <span>ANISHA Z</span>
            <span className="hidden sm:inline-block text-[10px] font-mono uppercase tracking-widest px-2 py-0.5 rounded-full bg-brand-purple/15 border border-brand-purple/30 text-brand-lavender">
              Technophile
            </span>
          </a>

          {/* Desktop Menu */}
          <ul className="hidden lg:flex gap-6 items-center">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  className="text-sm font-medium text-gray-400 hover:text-white transition-colors relative group py-1"
                >
                  {link.name}
                  <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-gradient-to-r from-brand-purple to-brand-cyan transition-all duration-300 group-hover:w-full" />
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-4">
            <a
              href="#contact"
              className="hidden md:flex items-center gap-1.5 px-5 py-2 bg-gradient-to-r from-brand-purple/20 to-indigo-500/20 hover:from-brand-purple/35 hover:to-indigo-500/35 border border-brand-purple/35 rounded-full text-sm font-medium text-white transition-all group"
            >
              Let&apos;s Connect
              <FiArrowUpRight className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            {/* Mobile Toggle */}
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={isOpen}
              className="lg:hidden text-white p-2 rounded-lg hover:bg-white/5 transition-colors"
            >
              <div className="w-6 h-5 flex flex-col justify-between">
                <span className={`w-full h-0.5 bg-white transition-all duration-300 ${isOpen ? "rotate-45 translate-y-2" : ""}`} />
                <span className={`w-full h-0.5 bg-white transition-all duration-300 ${isOpen ? "opacity-0" : ""}`} />
                <span className={`w-full h-0.5 bg-white transition-all duration-300 ${isOpen ? "-rotate-45 -translate-y-2.5" : ""}`} />
              </div>
            </button>
          </div>
        </div>
      </Motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <Motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 100 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-[#050508]/95 backdrop-blur-xl flex flex-col items-center justify-center space-y-6 lg:hidden"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-2xl sm:text-3xl font-medium text-gray-200 tracking-tight hover:text-brand-lavender transition-colors"
              >
                {link.name}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="mt-4 btn-gradient flex items-center gap-2 px-8 py-3 text-white rounded-full text-base font-medium"
            >
              Let&apos;s Connect
              <FiArrowUpRight />
            </a>
          </Motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
