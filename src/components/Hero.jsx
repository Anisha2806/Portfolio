import { motion as Motion } from "framer-motion";
import { FiGithub, FiLinkedin, FiMail, FiArrowUpRight, FiMapPin } from "react-icons/fi";
import OrbitalSphere from "./OrbitalSphere";

const socialLinks = [
  {
    name: "GitHub",
    icon: FiGithub,
    href: "https://github.com/Anisha2806",
    external: true,
  },
  {
    name: "LinkedIn",
    icon: FiLinkedin,
    href: "https://www.linkedin.com/in/anisha-z",
    external: true,
  },
  {
    name: "Email",
    icon: FiMail,
    href: "mailto:zanisha2805@gmail.com",
    external: false,
  },
];

export default function Hero() {
  return (
    <section className="relative w-full min-h-screen flex items-center justify-center pt-28 pb-16 overflow-hidden">
      {/* Selective Radial Purple & Electric Blue Ambient Lighting */}
      <div className="absolute top-[10%] right-[8%] w-[460px] h-[460px] bg-brand-purple/20 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-[10%] left-[6%] w-[380px] h-[380px] bg-brand-blue/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center z-10 w-full">
        {/* Left Content */}
        <Motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="lg:col-span-7"
        >
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-brand-purple/25 text-gray-300 text-xs font-medium mb-6 backdrop-blur-md">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-purple shadow-[0_0_8px_#8B5CF6]" />
            <span className="font-mono tracking-wider uppercase text-brand-lavender">
              Hello, World! I&apos;m Anisha Z
            </span>
            <span className="text-white/20">•</span>
            <span className="inline-flex items-center gap-1 text-gray-400">
              <FiMapPin size={11} className="text-brand-cyan" />
              Coimbatore, India
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-extrabold tracking-tight leading-[1.06] mb-4">
            <span className="text-gradient">THE TECHNOPHILE.</span>
          </h1>

          <p className="text-lg sm:text-xl md:text-2xl font-medium text-brand-lavender/90 mb-5 tracking-tight">
            Fascinated by technology. Passionate about engineering. Always building what&apos;s next.
          </p>

          <p className="text-gray-400 text-base sm:text-lg max-w-xl mb-8 leading-relaxed">
            I engineer resilient backend systems, craft full-stack web experiences, and build applied AI workflows—turning curiosity for emerging software into clean, testable production code.
          </p>

          <div className="flex flex-wrap items-center gap-4 mb-10">
            <a
              href="#projects"
              className="btn-gradient inline-flex items-center gap-2 px-7 py-3.5 text-white font-semibold rounded-xl transition-all hover:-translate-y-0.5"
            >
              Explore Work <FiArrowUpRight />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-brand-purple/40 text-white font-semibold rounded-xl transition-all backdrop-blur-md"
            >
              Let&apos;s Connect
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target={social.external ? "_blank" : undefined}
                rel={social.external ? "noopener noreferrer" : undefined}
                aria-label={social.name}
                className="inline-flex items-center gap-2 px-4 py-2.5 glass-card rounded-xl text-gray-300 hover:text-white transition-all text-sm font-medium"
              >
                <social.icon size={16} className="text-brand-lavender" />
                <span>{social.name}</span>
              </a>
            ))}
          </div>
        </Motion.div>

        {/* Right Content - Interactive 3D Orbital Technology Visual */}
        <Motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85, ease: "easeOut" }}
          className="lg:col-span-5 relative flex justify-center lg:justify-end"
        >
          <OrbitalSphere />
        </Motion.div>
      </div>
    </section>
  );
}
