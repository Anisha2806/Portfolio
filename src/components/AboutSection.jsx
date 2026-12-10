import { motion as Motion } from "framer-motion";
import { FiArrowUpRight } from "react-icons/fi";

const pillars = [
  {
    label: "Identity",
    value: "The Technophile",
    detail: "Technology-driven. Innovation-minded. Always creating.",
  },
  {
    label: "Engineering",
    value: "Backend & Full-Stack",
    detail: "RESTful APIs, microservices, payment workflows & UI integration.",
  },
  {
    label: "Intelligence",
    value: "Applied AI & Automation",
    detail: "RAG pipelines, NLP models, analytics & UiPath RPA.",
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-16 items-center">
        {/* Left Content */}
        <Motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="flex items-center gap-2 text-brand-lavender font-bold tracking-widest text-xs uppercase mb-5">
            <span className="w-2 h-2 bg-brand-purple rotate-45 shadow-[0_0_8px_#8B5CF6]" />
            About Me
          </div>

          <h2 className="text-3xl md:text-4xl font-bold mb-6 leading-tight tracking-tight text-white">
            Technology-driven.{" "}
            <span className="text-gradient-purple">Innovation-minded.</span>{" "}
            Always creating.
          </h2>

          <div className="space-y-4 text-gray-400 text-base md:text-lg leading-relaxed mb-8 max-w-xl">
            <p>
              I&apos;m Anisha Z—an AI &amp; Data Science undergraduate and software builder who thrives at the intersection of clean architecture and intelligent systems. Whether designing Spring Boot microservices, wiring Angular and React interfaces, or orchestrating retrieval-augmented AI pipelines, I enjoy turning complex ideas into software that holds up under real-world testing.
            </p>
            <p>
              Across trainee, internship, and freelance work, I&apos;ve focused on writing reliable, well-tested code—from staging payment gateway integrations and JUnit 5 test suites to NLP spam classifiers and automated workflows.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
            {pillars.map((item) => (
              <div
                key={item.label}
                className="p-4 rounded-2xl glass-card transition-all"
              >
                <div className="text-[11px] font-mono uppercase tracking-wider text-brand-lavender mb-1">
                  {item.label}
                </div>
                <div className="text-sm font-semibold text-white mb-1">{item.value}</div>
                <div className="text-xs text-gray-400 leading-snug">{item.detail}</div>
              </div>
            ))}
          </div>

          <a
            href="#skills"
            className="inline-flex items-center gap-2 px-7 py-3 glass-card text-white font-medium rounded-xl transition-all group text-sm"
          >
            Explore Tech Ecosystem <FiArrowUpRight className="text-brand-lavender transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </Motion.div>

        {/* Right Content - 3D Geometric Cube */}
        <Motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative flex justify-center"
        >
          <div className="relative w-full max-w-[340px] sm:max-w-[380px] aspect-square">
            <div className="absolute inset-8 bg-gradient-to-tr from-brand-purple/25 to-brand-cyan/15 blur-[85px] rounded-full" />

            <div className="relative w-full h-full flex items-center justify-center">
              <div className="cube-wrapper animate-float-cube">
                <div className="cube">
                  <div className="face front" />
                  <div className="face back" />
                  <div className="face right" />
                  <div className="face left" />
                  <div className="face top" />
                  <div className="face bottom" />
                </div>
              </div>
            </div>
          </div>
        </Motion.div>
      </div>
    </section>
  );
}
