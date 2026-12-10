import { motion as Motion } from "framer-motion";
import { FiBriefcase, FiCalendar } from "react-icons/fi";

const experiences = [
  {
    role: "Software Developer Trainee",
    company: "Mobi",
    period: "Apr 2026 – Oct 2026",
    type: "Trainee",
    summary:
      "Worked across backend payment workflows, RESTful APIs, Angular UI integration, relational persistence, and automated testing in a staging environment.",
    highlights: [
      "Integrated and tested Mobi's payment gateway in staging using Spring Boot, handling payment workflows and service communication.",
      "Built Spring Boot REST APIs backed by MySQL and Spring Data JPA, paired with Angular frontend components.",
      "Improved code reliability with unit and integration tests written in JUnit 5 and Mockito.",
    ],
    tech: ["Java", "Spring Boot", "Angular", "MySQL", "Spring Data JPA", "JUnit 5", "Mockito"],
  },
  {
    role: "Data Analyst Intern",
    company: "Point One Zero",
    period: "Feb 2026 – Mar 2026",
    type: "Internship",
    summary:
      "Transformed raw operational datasets into clean analytical pipelines and executive Power BI dashboards.",
    highlights: [
      "Cleaned, preprocessed, and explored multi-source datasets through EDA to uncover actionable trends.",
      "Designed interactive Power BI visualizations and partnered with cross-functional teams to refine reporting workflows.",
    ],
    tech: ["Power BI", "EDA", "Data Preprocessing", "Reporting"],
  },
  {
    role: "Python & ML Intern",
    company: "SystemCare",
    period: "Aug 2024 – Sep 2024",
    type: "Internship",
    summary:
      "Engineered a containerized NLP spam classification pipeline optimized for high precision and low false-positive rates.",
    highlights: [
      "Built a real-time email spam classifier in Python and Scikit-learn achieving 95%+ accuracy.",
      "Applied TF-IDF vectorization and stop-word filtering to cut false positives by 30%, packaged with Docker for local deployment.",
    ],
    tech: ["Python", "Scikit-learn", "NLP", "TF-IDF", "Docker"],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6 md:px-12 relative">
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
            Experience
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight">
            Engineering in <span className="text-gradient-purple">Practice</span>
          </h2>
          <p className="text-gray-400 mt-3 max-w-2xl text-base">
            Trainee and internship experience spanning Java/Spring Boot backend systems, data analytics, and applied machine learning.
          </p>
        </Motion.div>

        <div className="relative pl-6 md:pl-8 border-l border-brand-purple/25 space-y-8">
          {experiences.map((item, idx) => (
            <Motion.div
              key={`${item.company}-${item.role}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="relative"
            >
              <span className="absolute -left-[31px] md:-left-[39px] top-8 w-3.5 h-3.5 rounded-full bg-gradient-to-tr from-brand-purple to-brand-cyan ring-4 ring-[#050508] shadow-[0_0_14px_rgba(139,92,246,0.75)]" />

              <div className="glass-card rounded-3xl p-6 md:p-8 transition-all group">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5 mb-2.5">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wider bg-brand-purple/15 text-brand-lavender border border-brand-purple/30">
                        <FiBriefcase size={11} />
                        {item.type}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs font-mono text-gray-300 bg-white/[0.04] border border-white/10 px-3 py-1 rounded-full">
                        <FiCalendar size={11} className="text-brand-cyan" />
                        {item.period}
                      </span>
                    </div>
                    <h3 className="text-xl md:text-2xl font-bold text-white group-hover:text-brand-lavender transition-colors">
                      {item.role}
                    </h3>
                    <div className="text-brand-cyan font-medium text-sm md:text-base mt-0.5">
                      {item.company}
                    </div>
                  </div>
                </div>

                <p className="text-gray-300 text-sm md:text-base leading-relaxed mb-4">
                  {item.summary}
                </p>

                <ul className="space-y-2 mb-6">
                  {item.highlights.map((point, pIdx) => (
                    <li key={pIdx} className="flex items-start text-sm text-gray-400 leading-relaxed">
                      <span className="mr-3 mt-2 w-1.5 h-1.5 rounded-full bg-brand-purple shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2 pt-4 border-t border-white/5">
                  {item.tech.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 text-xs font-medium rounded-lg bg-white/[0.04] text-gray-300 border border-white/10"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </Motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
