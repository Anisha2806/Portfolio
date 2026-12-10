import { useState } from "react";
import { motion as Motion } from "framer-motion";
import { FiMail, FiGithub, FiLinkedin, FiMapPin, FiArrowUpRight, FiCopy, FiCheck } from "react-icons/fi";

const EMAIL = "zanisha2805@gmail.com";

const contactChannels = [
  {
    label: "Email",
    value: EMAIL,
    href: `mailto:${EMAIL}`,
    icon: FiMail,
    external: false,
  },
  {
    label: "GitHub",
    value: "github.com/Anisha2806",
    href: "https://github.com/Anisha2806",
    icon: FiGithub,
    external: true,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/anisha-z",
    href: "https://www.linkedin.com/in/anisha-z",
    icon: FiLinkedin,
    external: true,
  },
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (submitted) setSubmitted(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subjectText = formData.subject.trim() || "Portfolio Inquiry";
    const bodyText = `Hi Anisha,\n\nName: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\n\n${formData.message.trim()}`;
    const mailtoUrl = `mailto:${EMAIL}?subject=${encodeURIComponent(subjectText)}&body=${encodeURIComponent(bodyText)}`;
    window.location.href = mailtoUrl;
    setSubmitted(true);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="py-24 px-6 md:px-12 relative">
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
            Contact
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight">
            Let&apos;s build what&apos;s <span className="text-gradient-purple">next.</span>
          </h2>
          <p className="text-gray-400 mt-4 max-w-2xl text-base">
            Available for software engineering roles, backend/full-stack teams, and applied AI collaborations.
          </p>
        </Motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Form Section */}
          <Motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 glass-card rounded-3xl p-7 md:p-10"
          >
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full bg-white/[0.04] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 outline-none focus:border-brand-purple transition-colors"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-white/[0.04] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 outline-none focus:border-brand-purple transition-colors"
                    placeholder="you@example.com"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full bg-white/[0.04] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 outline-none focus:border-brand-purple transition-colors"
                  placeholder="Software Engineering Opportunity / Project Collaboration"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full bg-white/[0.04] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 outline-none focus:border-brand-purple transition-colors resize-none"
                  placeholder="Share details about your team, role, or idea..."
                />
              </div>

              <button
                type="submit"
                className="btn-gradient w-full text-white font-semibold py-3.5 rounded-xl transition-all flex items-center justify-center gap-2 text-sm cursor-pointer"
              >
                Send Message <FiArrowUpRight />
              </button>

              {submitted && (
                <p className="text-xs text-brand-cyan text-center pt-1">
                  Your email client has been opened with your message to {EMAIL}.
                </p>
              )}
            </form>
          </Motion.div>

          {/* Direct Channels */}
          <Motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-5 flex flex-col justify-between"
          >
            <div className="glass-card rounded-3xl p-7 md:p-8 space-y-4">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-brand-lavender font-bold tracking-widest text-xs uppercase">
                  Connect Directly
                </h3>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-gray-300 hover:text-white bg-white/[0.05] border border-white/10 hover:border-brand-purple/40 px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <FiCheck className="text-brand-cyan" size={13} />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <FiCopy size={13} />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>

              <div className="space-y-3">
                {contactChannels.map((channel) => (
                  <a
                    key={channel.label}
                    href={channel.href}
                    target={channel.external ? "_blank" : undefined}
                    rel={channel.external ? "noopener noreferrer" : undefined}
                    className="flex items-center justify-between gap-4 p-4 bg-white/[0.03] border border-white/10 rounded-2xl hover:border-brand-purple/45 transition-all group"
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <div className="w-10 h-10 rounded-xl bg-brand-purple/15 border border-brand-purple/25 flex items-center justify-center text-brand-lavender shrink-0">
                        <channel.icon size={18} />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs text-gray-400 uppercase tracking-wider font-semibold">
                          {channel.label}
                        </div>
                        <div className="text-sm font-medium text-gray-200 group-hover:text-white truncate">
                          {channel.value}
                        </div>
                      </div>
                    </div>
                    <FiArrowUpRight className="text-gray-400 group-hover:text-brand-lavender transition-colors shrink-0" />
                  </a>
                ))}

                <div className="flex items-center gap-4 p-4 bg-white/[0.03] border border-white/10 rounded-2xl">
                  <div className="w-10 h-10 rounded-xl bg-brand-cyan/10 border border-brand-cyan/25 flex items-center justify-center text-brand-cyan shrink-0">
                    <FiMapPin size={18} />
                  </div>
                  <div>
                    <div className="text-xs text-gray-400 uppercase tracking-wider font-semibold">
                      Location
                    </div>
                    <div className="text-sm font-medium text-gray-200">
                      Coimbatore, Tamil Nadu, India
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Motion.div>
        </div>

        {/* Footer */}
        <footer className="mt-20 pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-gray-500 text-sm">
          <div className="flex items-center gap-2 text-white font-bold tracking-tight">
            <span>Anisha Z</span>
            <span className="text-gray-600">•</span>
            <span className="text-xs font-mono uppercase tracking-widest text-brand-lavender">
              The Technophile
            </span>
          </div>

          <div>
            © {new Date().getFullYear()} Anisha Z. All rights reserved.
          </div>

          <div className="text-xs text-gray-500">
            Built with React, Three.js &amp; Tailwind CSS
          </div>
        </footer>
      </div>
    </section>
  );
}
