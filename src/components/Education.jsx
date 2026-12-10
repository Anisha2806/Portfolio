import { motion as Motion } from "framer-motion";
import { FiAward, FiBookOpen } from "react-icons/fi";

const podiums = [
  {
    placement: "Runner-Up",
    event: "UiPath Student Developer Championship",
    year: "2024",
  },
  {
    placement: "Runner-Up",
    event: "PYEXPO Hackathon, KGiSL",
    year: "2023",
  },
  {
    placement: "Second Runner-Up",
    event: "HACK-A-BOT, UiPath",
    year: "2023",
  },
];

const hackathons = [
  "Smart India Hackathon (2023 & 2024)",
  "HyperHack 2023 (UiPath)",
  "Hacktoberfest 2024",
  "TNWISE Hackathon 2025",
];

export default function Education() {
  return (
    <section id="education" className="py-24 px-6 md:px-12 relative">
      <div className="max-w-7xl mx-auto">
        <Motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <div className="flex items-center gap-2 text-brand-lavender font-bold tracking-widest text-xs uppercase mb-4">
            <span className="w-2 h-2 bg-brand-purple rotate-45 shadow-[0_0_8px_#8B5CF6]" />
            Foundation &amp; Milestones
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight">
            Education &amp; <span className="text-gradient-purple">Recognition</span>
          </h2>
        </Motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Concise Degree Card */}
          <Motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 glass-card rounded-3xl p-7 md:p-8 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-3 mb-6">
                <div className="w-11 h-11 rounded-2xl bg-brand-purple/15 border border-brand-purple/30 flex items-center justify-center text-brand-lavender">
                  <FiBookOpen size={20} />
                </div>
                <span className="text-xs font-mono text-brand-cyan bg-brand-cyan/10 border border-brand-cyan/25 px-3 py-1 rounded-full">
                  2022 – 2026
                </span>
              </div>

              <div className="text-xs font-mono uppercase tracking-wider text-brand-lavender mb-2">
                Undergraduate Degree
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-white leading-snug mb-2">
                B.Tech (Hons) in Artificial Intelligence &amp; Data Science
              </h3>
              <p className="text-sm text-gray-300 mb-6">
                KGiSL Institute of Technology, Coimbatore
              </p>
            </div>

            <div className="space-y-3 pt-5 border-t border-white/10">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-wider text-gray-400 font-semibold">
                  Academic Standing
                </span>
                <span className="text-sm font-mono font-semibold text-brand-cyan">
                  CGPA 8.63
                </span>
              </div>
              <div className="text-xs text-gray-500">
                Prior schooling: HSC 94.5% &amp; SSLC 91.8% (Sri A Ramasamy Matriculation HSS)
              </div>
            </div>
          </Motion.div>

          {/* Concise Hackathons & Podiums Card */}
          <Motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-7 glass-card rounded-3xl p-7 md:p-8 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-brand-lavender mb-5">
                <FiAward className="text-brand-purple" size={15} />
                <span>Hackathons &amp; Engineering Competitions</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 mb-6">
                {podiums.map((item) => (
                  <div
                    key={item.event}
                    className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-brand-purple/40 transition-colors flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-brand-cyan">
                          {item.placement}
                        </span>
                        <span className="text-[11px] font-mono text-gray-500">
                          {item.year}
                        </span>
                      </div>
                      <div className="text-sm font-semibold text-white leading-snug">
                        {item.event}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-5 border-t border-white/10">
              <div className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-3">
                Notable Participations
              </div>
              <div className="flex flex-wrap gap-2">
                {hackathons.map((event) => (
                  <span
                    key={event}
                    className="px-3 py-1.5 text-xs font-medium rounded-xl bg-white/[0.04] text-gray-300 border border-white/10"
                  >
                    {event}
                  </span>
                ))}
              </div>
            </div>
          </Motion.div>
        </div>
      </div>
    </section>
  );
}
