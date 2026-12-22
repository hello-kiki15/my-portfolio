
import { motion } from "motion/react";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const projects = [
  {
    title: "e-Upachar",
    category: "Healthcare Mobile Application",
    technologies: ["React Native", "TypeScript", "REST APIs", "CometChat"],
    desc: "Contributed to a multi-role healthcare application with appointment management, healthcare service workflows, real-time communication, and location-based functionality.",
    type: "Professional Project",
  },
  {
    title: "NjangiBiz",
    category: "E-commerce Mobile Application",
    technologies: ["React Native", "JavaScript", "REST APIs"],
    desc: "Worked on buyer and seller functionalities, including product browsing, shopping cart, order management, reusable components, and API integration.",
    type: "Published Application",
    link: "https://apps.apple.com/np/app/njangibiz/id6760332624",
    linkLabel: "View on App Store",
  },
  {
    title: "RECS Home",
    category: "Offline Billing & Synchronization",
    technologies: ["React Native", "TypeScript", "SQLite", "REST APIs"],
    desc: "Worked on offline bill recording, local data persistence, pending-sync management, and automatic synchronization when internet connectivity is restored.",
    type: "Internal Project",
  },
  {
    title: "Employee Attendance Management",
    category: "Web Application",
    technologies: ["React.js", "TypeScript", "REST APIs"],
    desc: "Implemented QR-based employee check-in and check-out functionality, with attendance records, working hours, and overtime information.",
    type: "Internal Project",
  },
  {
    title: "Pneumonia Detection",
    category: "AI-Based Web Application",
    technologies: ["React.js", "Python", "CNN"],
    desc: "Developed a responsive web interface for uploading medical images and displaying pneumonia classification results through API integration.",
    type: "Academic Project",
  },
  {
    title: "Personal Portfolio",
    category: "Frontend Development",
    technologies: ["React.js", "JavaScript", "Tailwind CSS"],
    desc: "Designed and developed a responsive portfolio website to showcase my projects, technical skills, and development experience.",
    type: "Personal Project",
    link: "https://krishamaharjan.vercel.app/",
    linkLabel: "View Website",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="bg-paper py-28 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.span
          className="kicker"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Projects
        </motion.span>

        <motion.h2
          className="font-display text-ink text-4xl md:text-5xl font-medium mt-5 mb-4"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.05 }}
        >
          Selected work
        </motion.h2>

        <motion.p
          className="text-ink-soft text-lg max-w-xl mb-14"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          A selection of mobile and web applications I've contributed to,
          along with personal and academic projects.
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-14">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              className="flex flex-col border border-line rounded-lg p-7 bg-paper hover:border-accent hover:-translate-y-1 transition-all duration-300"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
            >
              <div className="flex items-center justify-between gap-3 mb-4">
                <span className="font-mono text-[10px] uppercase tracking-widest text-accent">
                  {project.type}
                </span>
              </div>

              <h3 className="font-display text-ink text-2xl font-medium mb-1">
                {project.title}
              </h3>

              <p className="text-ink-soft text-xs mb-4">
                {project.category}
              </p>

              <p className="text-ink-soft text-sm leading-relaxed mb-6">
                {project.desc}
              </p>

              <div className="flex flex-wrap gap-2 mt-auto mb-5">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="text-[10px] font-mono text-ink-soft border border-line rounded-full px-3 py-1"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-accent hover:underline w-fit"
                >
                  {project.linkLabel}
                  <FaExternalLinkAlt className="text-[10px]" />
                </a>
              )}
            </motion.div>
          ))}
        </div>

        <motion.div
          className="flex justify-center"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <a
            href="https://github.com/hello-kiki15"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs tracking-widest uppercase inline-flex items-center gap-2 border border-line rounded-full px-6 py-3 text-ink hover:border-accent hover:text-accent transition-colors duration-300"
          >
            <FaGithub className="text-sm" />
            View my GitHub
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
