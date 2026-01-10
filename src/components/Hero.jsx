import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="w-full min-h-screen flex flex-col justify-center items-center text-center px-6 md:px-20 bg-black text-white relative overflow-hidden">
      
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="max-w-4xl z-10 flex flex-col items-center"
      >
        <h1 className="text-6xl md:text-9xl font-bold tracking-tighter mb-6 leading-none">
          ANISHA Z
        </h1>
        <h2 className="text-2xl md:text-4xl font-light text-gray-400 mb-8 tracking-wide">
          Technophile
        </h2>
        
        <p className="text-lg md:text-xl text-gray-300 max-w-2xl leading-relaxed">
          Crafting scalable cloud systems and intelligent energy solutions. 
          Focusing on performance, security, and user-centric design.
        </p>

        <div className="mt-12 flex flex-wrap gap-6">
          <a 
            href="#projects" 
            className="group relative inline-flex items-center justify-center px-8 py-4 font-semibold text-black transition-all duration-200 bg-white rounded-full hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-white"
          >
            View Work
            <svg className="w-5 h-5 ml-2 -mr-1 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path></svg>
          </a>
          <a 
            href="#contact" 
            className="inline-flex items-center justify-center px-8 py-4 font-semibold text-white transition-all duration-200 bg-transparent border border-gray-700 rounded-full hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-700"
          >
            Contact Me
          </a>
        </div>
      </motion.div>

      {/* Abstract Background Element */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/3 w-[800px] h-[800px] bg-gradient-to-br from-blue-900/20 to-purple-900/20 rounded-full blur-3xl opacity-50 pointer-events-none" />
      
    </section>
  );
}
