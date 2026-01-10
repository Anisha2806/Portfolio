import { motion } from "framer-motion";

const timelineData = [
  {
    type: "experience",
    role: "Backend Developer Intern",
    company: "System Care",
    period: "2024",
    description: "Built an email spam filtering browser extension and backend logic.",
    badges: ["Internship"]
  },
  {
    type: "education",
    role: "B.Tech (Hons) in Artificial Intelligence & Data Science",
    company: "KGiSL Institute of Technology",
    period: "2022 – 2026",
    description: "Specialized in AI/ML architectures and Data Science pipelines.",
    badges: ["Education"]
  }
];

export default function Experience() {
  return (
    <section id="experience" className="py-32 bg-black text-white px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-md font-bold uppercase tracking-widest text-gray-500 mb-16"
        >
          Experience & Education
        </motion.h2>

        <div className="relative border-l border-gray-800 ml-3 md:ml-6 space-y-12">
          {timelineData.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative pl-8 md:pl-12"
            >
              {/* Timeline Dot */}
              <div className="absolute -left-[5px] md:-left-[9px] top-8 w-2.5 h-2.5 md:w-4 md:h-4 rounded-full bg-black border-2 border-white/50" />

              {/* Content Card */}
              <div className="bg-[#111] p-6 md:p-8 rounded-xl border border-white/5 hover:border-white/10 transition-colors">
                <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                  <div>
                    <h3 className="text-xl md:text-2xl font-bold text-white mb-2">
                      {item.role}
                    </h3>
                    <div className="text-blue-400 font-medium text-lg">
                      {item.company}
                    </div>
                  </div>
                  <div className="mt-2 md:mt-0 text-sm font-mono text-gray-500">
                    {item.period}
                  </div>
                </div>

                <p className="text-gray-400 leading-relaxed max-w-2xl mb-4">
                  {item.description}
                </p>

                {item.badges && (
                   <div className="flex gap-2">
                     {item.badges.map((badge, i) => (
                       <span key={i} className="text-xs font-bold uppercase tracking-wider px-2 py-1 bg-white/5 rounded text-gray-400 border border-white/5">
                         {badge}
                       </span>
                     ))}
                   </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
       </div>
    </section>
  );
}
