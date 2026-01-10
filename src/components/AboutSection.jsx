import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function AboutSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  return (
    <section
      id="about"
      ref={ref}
      className="relative w-full py-32 bg-black flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Moving gradient layer */}
      <motion.div
        style={{ y: useTransform(scrollYProgress, [0, 1], [0, -100]) }}
        className="absolute inset-0 bg-gradient-to-br from-gray-900/20 via-black to-black"
      />

      {/* Floating text */}
      <motion.div
        style={{ y, opacity }}
        className="relative max-w-4xl px-6 md:px-20"
      >
        <span className="text-sm font-bold uppercase tracking-widest text-gray-500 mb-8 block">About Me</span>
        <h2 className="text-4xl md:text-6xl font-medium leading-[1.1] tracking-tight text-white">
          I design and build intelligent software — spanning secure cloud platforms
          and smart energy systems.
        </h2>

        <p className="mt-8 text-gray-400 text-xl leading-relaxed max-w-2xl">
          Driven by real-world impact, scalability, and a constant drive to learn emerging technologies.
          This portfolio is crafted end-to-end with React and modern web tools.
        </p>
      </motion.div>
    </section>
  );
}
