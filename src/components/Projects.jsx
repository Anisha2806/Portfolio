import { motion } from "framer-motion";

const projects = [
  {
    title: "PaperVista",
    impact: "Research & Document Intelligence Platform",
    tech: ["React", "Python", "NLP", "Cloud APIs"],
    achievements: [
      "Streamlined research workflows with intelligent content extraction.",
      "Implemented semantic search and structured data presentation.",
      "Improved information accessibility for large document collections."
    ],
    image: "/images/papervista.jpg",
    gradient: "from-blue-900/40 to-purple-900/40"
  },
  {
    title: "Email Spam Classifier",
    impact: "95% Precision ML System",
    tech: ["Flask", "Scikit-learn", "NLP", "TF-IDF"],
    achievements: [
      "Built end-to-end ML system to classify emails.",
      "Applied probabilistic models to achieve 95% precision.",
      "Significantly reduced false positives in email filtering."
    ],
    image: "/images/email.jpg",
    gradient: "from-green-900/40 to-teal-900/40"
  },
  {
    title: "Payroll Automation",
    impact: "Reduced Processing Time by 80%",
    tech: ["Python", "Firebase", "UiPath Apps"],
    achievements: [
      "Automated attendance tracking and dynamic salary computation.",
      "Implemented role-based access for HR and administrators.",
      " minimized manual errors and streamlined payslip generation."
    ],
    image: "/images/payroll.jpg",
    gradient: "from-orange-900/40 to-red-900/40"
  },
  {
    title: "NewsWire",
    impact: "Comprehensive News Aggregation Platform",
    tech: ["React", "News API", "Tailwind CSS"],
    achievements: [
      "Real-time news updates across multiple categories.",
      "Responsive design with dark/light mode support.",
      "Optimized content delivery for seamless reading."
    ],
    image: "/images/news .jpg",
    gradient: "from-red-900/40 to-pink-900/40"
  },
  {
    title: "Invoice & Inventory System",
    impact: "Scalable Billing Platform",
    tech: ["FastAPI", "Python", "Databases"],
    achievements: [
      "Engineered backend for scalable billing and inventory.",
      "Implemented real-time stock monitoring and alerts.",
      "Reduced billing inconsistencies by 40%."
    ],
    image: "/images/retail shop.jpg",
    gradient: "from-indigo-900/40 to-blue-900/40"
  }
];

const getTechColor = (tech) => {
  const colors = {
    "React": "bg-blue-600",
    "Python": "bg-yellow-600 text-black",
    "NLP": "bg-purple-600",
    "Cloud APIs": "bg-gray-600",
    "Flask": "bg-gray-700",
    "Scikit-learn": "bg-orange-600",
    "TF-IDF": "bg-indigo-600",
    "Firebase": "bg-yellow-500 text-black",
    "UiPath Apps": "bg-orange-500",
    "News API": "bg-red-600",
    "Tailwind CSS": "bg-cyan-600",
    "FastAPI": "bg-teal-600",
    "Databases": "bg-slate-600"
  };
  return colors[tech] || "bg-gray-800";
};

export default function Projects() {
  return (
    <section id="projects" className="py-32 bg-black text-white px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-md font-bold uppercase tracking-widest text-gray-500"
          >
            Selected Projects
          </motion.h2>
          <span className="text-gray-600 text-sm hidden md:block">01 — 05</span>
        </div>

        <div className="space-y-20">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="group grid grid-cols-1 lg:grid-cols-2 gap-10 items-center border-b border-gray-900 pb-20 last:border-0"
            >
              {/* Visual Card */}
              <div className={`relative aspect-video rounded-2xl overflow-hidden bg-gradient-to-br ${project.gradient} border border-white/5 shadow-2xl transition-transform duration-700 group-hover:scale-[1.02]`}>
                 <img 
                    src={project.image} 
                    alt={project.title} 
                    className="absolute inset-0 w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity duration-500"
                 />
                 <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500" />
                 <div className="absolute bottom-6 left-6 right-6">
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((t, i) => (
                        <span key={i} className={`px-3 py-1 text-xs font-bold rounded-full text-white shadow-lg ${getTechColor(t)}`}>
                          {t}
                        </span>
                      ))}
                    </div>
                 </div>
              </div>

              {/* Content */}
              <div className="lg:pl-10">
                <h3 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight group-hover:text-gray-200 transition-colors">
                  {project.title}
                </h3>
                <p className="text-xl text-blue-400 mb-6 font-medium">
                  {project.impact}
                </p>
                
                <ul className="space-y-3 mb-8 text-gray-400">
                  {project.achievements.map((item, i) => (
                    <li key={i} className="flex items-start">
                      <span className="mr-3 mt-1.5 w-1.5 h-1.5 bg-gray-600 rounded-full group-hover:bg-white transition-colors" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
