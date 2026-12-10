import { motion as Motion } from "framer-motion";
import { FaJava } from "react-icons/fa6";
import {
  SiPython,
  SiTypescript,
  SiJavascript,
  SiAngular,
  SiReact,
  SiExpo,
  SiSpringboot,
  SiSpring,
  SiFastapi,
  SiJsonwebtokens,
  SiMysql,
  SiFirebase,
  SiScikitlearn,
  SiPandas,
  SiNumpy,
  SiDocker,
  SiKubernetes,
  SiJenkins,
  SiGithubactions,
  SiGit,
  SiGithub,
  SiSwagger,
  SiPostman,
  SiJunit5,
  SiUipath,
} from "react-icons/si";
import { VscAzure } from "react-icons/vsc";

const skillGroups = [
  {
    category: "Programming Languages",
    subtitle: "Core languages for backend services, ML pipelines, and web apps",
    logos: [
      { name: "Java", icon: FaJava, color: "#F89820", glow: "rgba(248, 152, 32, 0.25)" },
      { name: "Python", icon: SiPython, color: "#4B8BBE", glow: "rgba(75, 139, 190, 0.28)" },
      { name: "TypeScript", icon: SiTypescript, color: "#3178C6", glow: "rgba(49, 120, 198, 0.28)" },
      { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E", glow: "rgba(247, 223, 30, 0.22)" },
    ],
    concepts: [],
  },
  {
    category: "Frontend Development",
    subtitle: "Component architectures across web and cross-platform mobile",
    logos: [
      { name: "Angular", icon: SiAngular, color: "#E23237", glow: "rgba(226, 50, 55, 0.26)" },
      { name: "React (Vite)", icon: SiReact, color: "#61DAFB", glow: "rgba(97, 218, 251, 0.26)" },
      { name: "Expo", icon: SiExpo, color: "#FFFFFF", glow: "rgba(255, 255, 255, 0.16)" },
    ],
    concepts: [],
  },
  {
    category: "Backend Development",
    subtitle: "Scalable RESTful APIs, authentication, and server-side frameworks",
    logos: [
      { name: "Spring Boot", icon: SiSpringboot, color: "#6DB33F", glow: "rgba(109, 179, 63, 0.26)" },
      { name: "Spring MVC", icon: SiSpring, color: "#6DB33F", glow: "rgba(109, 179, 63, 0.22)" },
      { name: "FastAPI", icon: SiFastapi, color: "#05998B", glow: "rgba(5, 153, 139, 0.28)" },
      { name: "JWT Authentication", icon: SiJsonwebtokens, color: "#D63AFF", glow: "rgba(214, 58, 255, 0.26)" },
      { name: "Firebase Authentication", icon: SiFirebase, color: "#FFCA28", glow: "rgba(255, 202, 40, 0.22)" },
    ],
    concepts: ["RESTful APIs"],
  },
  {
    category: "Databases",
    subtitle: "Relational schema design and real-time cloud data persistence",
    logos: [
      { name: "MySQL", icon: SiMysql, color: "#4EA5D9", glow: "rgba(78, 165, 217, 0.26)" },
      { name: "Firebase Realtime Database", icon: SiFirebase, color: "#FFCA28", glow: "rgba(255, 202, 40, 0.24)" },
    ],
    concepts: [],
  },
  {
    category: "AI & Machine Learning",
    subtitle: "Classical ML, NLP preprocessing, and exploratory data analytics",
    logos: [
      { name: "Scikit-learn", icon: SiScikitlearn, color: "#F7931E", glow: "rgba(247, 147, 30, 0.25)" },
      { name: "Pandas", icon: SiPandas, color: "#E70488", glow: "rgba(231, 4, 136, 0.24)" },
      { name: "NumPy", icon: SiNumpy, color: "#4DABCF", glow: "rgba(77, 171, 207, 0.25)" },
    ],
    concepts: [
      "Naive Bayes",
      "Decision Trees",
      "TF-IDF",
      "Text Classification",
      "Model Evaluation",
      "Exploratory Data Analysis (EDA)",
      "Power BI",
      "Excel",
    ],
  },
  {
    category: "Generative AI",
    subtitle: "Grounded retrieval pipelines and large language model workflows",
    logos: [],
    concepts: ["Retrieval-Augmented Generation (RAG)", "LLM Integration"],
  },
  {
    category: "DevOps & Cloud",
    subtitle: "Containerization, orchestration, CI/CD automation, and cloud hosting",
    logos: [
      { name: "Docker", icon: SiDocker, color: "#2496ED", glow: "rgba(36, 150, 237, 0.26)" },
      { name: "Kubernetes", icon: SiKubernetes, color: "#326CE5", glow: "rgba(50, 108, 229, 0.26)" },
      { name: "Jenkins", icon: SiJenkins, color: "#E05243", glow: "rgba(224, 82, 67, 0.24)" },
      { name: "GitHub Actions", icon: SiGithubactions, color: "#2088FF", glow: "rgba(32, 136, 255, 0.26)" },
      { name: "Azure", icon: VscAzure, color: "#0089D6", glow: "rgba(0, 137, 214, 0.26)" },
      { name: "Firebase", icon: SiFirebase, color: "#FFCA28", glow: "rgba(255, 202, 40, 0.22)" },
    ],
    concepts: [],
  },
  {
    category: "Development Tools and Testing",
    subtitle: "Version control, API verification, automated testing, and RPA",
    logos: [
      { name: "Git", icon: SiGit, color: "#F05032", glow: "rgba(240, 80, 50, 0.25)" },
      { name: "GitHub", icon: SiGithub, color: "#FFFFFF", glow: "rgba(255, 255, 255, 0.16)" },
      { name: "Swagger", icon: SiSwagger, color: "#85EA2D", glow: "rgba(133, 234, 45, 0.24)" },
      { name: "Postman", icon: SiPostman, color: "#FF6C37", glow: "rgba(255, 108, 55, 0.25)" },
      { name: "JUnit 5", icon: SiJunit5, color: "#25A162", glow: "rgba(37, 161, 98, 0.25)" },
      { name: "UiPath (RPA)", icon: SiUipath, color: "#FA4616", glow: "rgba(250, 70, 22, 0.25)" },
    ],
    concepts: ["Unit Testing", "Integration Testing", "Mockito"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6 md:px-12 relative">
      <div className="max-w-7xl mx-auto">
        <Motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <div className="flex items-center gap-2 text-brand-lavender font-bold tracking-widest text-xs uppercase mb-4">
            <span className="w-2 h-2 bg-brand-purple rotate-45 shadow-[0_0_8px_#8B5CF6]" />
            Technology Ecosystem
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight mb-4">
            Tools &amp; <span className="text-gradient-purple">Technologies</span>
          </h2>
          <p className="text-gray-400 max-w-2xl text-base leading-relaxed">
            The languages, frameworks, AI/ML tools, and DevOps platforms I use to architect, test, and ship software.
          </p>
        </Motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {skillGroups.map((group, groupIdx) => (
            <Motion.div
              key={group.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: groupIdx * 0.04 }}
              className="glass-card rounded-3xl p-6 md:p-7 flex flex-col justify-between transition-all"
            >
              <div>
                <div className="flex items-start justify-between gap-4 mb-5">
                  <div>
                    <h3 className="text-lg font-bold text-white tracking-tight">
                      {group.category}
                    </h3>
                    <p className="text-xs text-gray-400 mt-1">{group.subtitle}</p>
                  </div>
                  <span className="text-[11px] font-mono text-brand-lavender/70 px-2.5 py-1 rounded-full bg-brand-purple/10 border border-brand-purple/20 shrink-0">
                    0{groupIdx + 1}
                  </span>
                </div>

                {group.logos.length > 0 && (
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {group.logos.map((tech) => (
                      <div
                        key={tech.name}
                        className="group/logo relative flex flex-col items-center justify-center text-center p-4 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-brand-purple/50 hover:-translate-y-0.5 transition-all duration-300 overflow-hidden"
                      >
                        <div
                          className="absolute inset-0 opacity-0 group-hover/logo:opacity-100 transition-opacity duration-300 pointer-events-none"
                          style={{
                            background: `radial-gradient(circle at center, ${tech.glow} 0%, rgba(139, 92, 246, 0.14) 55%, transparent 80%)`,
                          }}
                        />
                        <tech.icon
                          size={32}
                          style={{ color: tech.color }}
                          className="relative z-10 mb-2.5 transition-transform duration-300 group-hover/logo:scale-110"
                          aria-hidden="true"
                        />
                        <span className="relative z-10 text-xs font-semibold text-gray-200 group-hover/logo:text-white leading-tight">
                          {tech.name}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {group.concepts.length > 0 && (
                <div className={group.logos.length > 0 ? "mt-4 pt-4 border-t border-white/5" : ""}>
                  <div className="flex flex-wrap gap-2">
                    {group.concepts.map((concept) => (
                      <span
                        key={concept}
                        className="px-3 py-1.5 text-xs font-medium rounded-xl bg-brand-purple/10 text-brand-lavender border border-brand-purple/25 hover:border-brand-purple/50 transition-colors"
                      >
                        {concept}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </Motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
