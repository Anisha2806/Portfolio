import { motion } from "framer-motion";
import { FiArrowUpRight } from "react-icons/fi";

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
    image: "/images/papervista.jpg"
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
    image: "/images/email.jpg"
  },
  {
    title: "Payroll Automation",
    impact: "Reduced Processing Time by 80%",
    tech: ["Python", "Firebase", "UiPath Apps"],
    achievements: [
      "Automated attendance tracking and dynamic salary computation.",
      "Implemented role-based access for HR and administrators.",
      "minimized manual errors and streamlined payslip generation."
    ],
    image: "/images/payroll.jpg"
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
    image: "/images/news .jpg"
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
    image: "/images/retail shop.jpg"
  },
  {
    title: "Visitor Management System",
    impact: "Full-Stack Microservices Visitor & QR Tracking System (2026)",
    tech: ["Java", "Spring Boot", "Microservices", "Angular", "MySQL", "JUnit 5", "Mockito"],
    achievements: [
      "Built a full-stack web application to digitize office visitor registration, guest and vendor management, pre-registration, on-the-spot registration, and visit scheduling.",
      "Designed a microservices architecture with QR code generation and scanning in an independent QR microservice for check-in/check-out tracking, visit status management, and duplicate scan prevention.",
      "Added document management, NDA handling for vendors, and visitor ID proof storage; tested with JUnit 5 and Mockito."
    ],
    github: "https://github.com/ZANISHA2806/VMS",
    repoLabel: "github.com/ZANISHA2806/VMS",
    year: "2026"
  },
  {
    title: "Movie Booking System",
    impact: "Containerized Ticket Booking & Payment API Platform (2026)",
    tech: ["Java", "Spring Boot", "MySQL", "Docker"],
    achievements: [
      "Developed a booking application to browse movies, view show timings, select seats, and book tickets.",
      "Built RESTful APIs in Java and Spring Boot to manage movies, theaters, screens, shows, bookings, and payments, integrating a Mobi Fpx payment gateway to simulate and test payment workflows.",
      "Containerized the Spring Boot application and MySQL database with Docker, configuring Docker networking for inter-container communication."
    ],
    github: "https://github.com/ZANISHA2806/mobi_fpx-backend",
    repoLabel: "github.com/ZANISHA2806/mobi_fpx-backend",
    year: "2026"
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 bg-dark-bg px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-16">
          <div>
            <div className="flex items-center gap-2 text-brand-purple font-bold tracking-widest text-xs uppercase mb-6">
              <span className="w-2 h-2 bg-brand-purple rotate-45"></span>
              Selected Projects
            </div>
          </div>
          <span className="text-gray-600 text-sm hidden md:block">01 — 07</span>
        </div>

        <div className="space-y-32">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="group grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
            >
              {/* Visual Card */}
              <div className="relative aspect-video rounded-3xl overflow-hidden bg-[#0A0A0A] border border-white/5 shadow-2xl transition-transform duration-700 group-hover:scale-[1.02]">
                 {project.image ? (
                   <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-500"
                    />
                 ) : (
                   <div className="w-full h-full flex flex-col justify-between p-6 md:p-8 bg-gradient-to-br from-[#0E0E14] via-[#0A0A0A] to-[#110D1B]">
                     <div className="flex items-center justify-between text-xs font-mono text-gray-400">
                       <span className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/10 text-gray-300">
                         {project.repoLabel}
                       </span>
                       <span>{project.year}</span>
                     </div>
                     <div className="my-auto py-4">
                       <div className="text-2xl md:text-3xl font-bold tracking-tight text-white/90 group-hover:text-white transition-colors">
                         {project.title}
                       </div>
                       <div className="mt-2 h-0.5 w-14 bg-brand-purple/70 rounded-full" />
                     </div>
                   </div>
                 )}
                 <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-transparent to-transparent opacity-80" />
                 
                 <div className="absolute bottom-6 left-6 right-6">
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((t, i) => (
                        <span key={i} className="px-3 py-1 text-[10px] font-bold rounded-lg bg-brand-purple/20 text-brand-purple border border-brand-purple/20 backdrop-blur-md uppercase tracking-wider">
                          {t}
                        </span>
                      ))}
                    </div>
                 </div>
              </div>

              {/* Content */}
              <div className="lg:pl-10">
                <h3 className="text-3xl md:text-4xl font-bold mb-4 tracking-tight group-hover:text-brand-purple transition-colors">
                  {project.title}
                </h3>
                <p className="text-xl text-gray-400 mb-8 font-medium">
                  {project.impact}
                </p>
                
                <ul className="space-y-4 mb-8 text-gray-500">
                  {project.achievements.map((item, i) => (
                    <li key={i} className="flex items-start">
                      <span className="mr-3 mt-2 w-1.5 h-1.5 bg-brand-purple rounded-full shrink-0" />
                      <span className="text-sm leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>

                {project.github ? (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-bold text-white hover:text-brand-purple transition-colors group/link"
                  >
                    View on GitHub <FiArrowUpRight className="transition-transform group-hover/link:translate-x-1 group-hover/link:-translate-y-1" />
                  </a>
                ) : (
                  <a href="#" className="inline-flex items-center gap-2 text-sm font-bold text-white hover:text-brand-purple transition-colors group/link">
                    View Project <FiArrowUpRight className="transition-transform group-hover/link:translate-x-1 group-hover/link:-translate-y-1" />
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
