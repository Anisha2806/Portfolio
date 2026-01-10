import { motion } from "framer-motion";
import { 
  SiPython, SiC, SiFlask, SiFastapi, SiPostman, SiMysql, SiFirebase, 
  SiTableau, SiScikitlearn, SiUipath, 
  SiGit, SiDocker, SiGithubactions, SiGooglecloud, SiReact, SiExpo,
  SiPandas, SiNumpy
} from "react-icons/si";
import { TbApi } from "react-icons/tb";
import { BsFileEarmarkExcelFill, BsGraphUp } from "react-icons/bs";

const skills = [
  { name: "Python", icon: SiPython, color: "text-[#3776AB]" },
  { name: "C", icon: SiC, color: "text-[#A8B9CC]" },
  { name: "Flask", icon: SiFlask, color: "text-white" },
  { name: "FastAPI", icon: SiFastapi, color: "text-[#009688]" },
  { name: "REST APIs", icon: TbApi, color: "text-[#FF5722]" },
  { name: "MySQL", icon: SiMysql, color: "text-[#4479A1]" },
  { name: "Firebase", icon: SiFirebase, color: "text-[#FFCA28]" },
  { name: "React", icon: SiReact, color: "text-[#61DAFB]" },
  { name: "Expo", icon: SiExpo, color: "text-white" },
  { name: "Power BI", icon: BsGraphUp, color: "text-[#F2C811]" },
  { name: "Tableau", icon: SiTableau, color: "text-[#E97627]" },
  { name: "Excel", icon: BsFileEarmarkExcelFill, color: "text-[#217346]" },
  { name: "Scikit-learn", icon: SiScikitlearn, color: "text-[#F7931E]" },
  { name: "UiPath", icon: SiUipath, color: "text-[#FA4616]" },
  { name: "Git", icon: SiGit, color: "text-[#F05032]" },
  { name: "Docker", icon: SiDocker, color: "text-[#2496ED]" },
  { name: "GitHub Actions", icon: SiGithubactions, color: "text-[#2088FF]" },
  { name: "GCP", icon: SiGooglecloud, color: "text-[#4285F4]" },
];

export default function Skills() {
  return (
    <section id="skills" className="py-32 bg-black text-white px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-md font-bold uppercase tracking-widest text-gray-500 mb-8"
          >
            Technical Arsenal
          </motion.h2>
          <p className="text-2xl md:text-3xl max-w-3xl text-gray-300 leading-relaxed font-light">
            A comprehensive toolkit focusing on scalable backend systems, 
            machine learning integration, and intelligent automation.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="flex flex-col items-center justify-center p-8 bg-[#111] border border-white/5 rounded-xl hover:border-white/20 hover:bg-[#161616] transition-all duration-300 group aspect-square"
            >
              <skill.icon className={`text-4xl mb-4 transition-transform duration-300 group-hover:scale-110 ${skill.color}`} />
              <span className="text-sm font-medium text-gray-400 group-hover:text-white transition-colors">
                {skill.name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
