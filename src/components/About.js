
import { motion } from "motion/react";
import {
  FaLightbulb,
  FaBookReader,
  FaCode,
  FaMobileAlt,
  FaUsers,
} from "react-icons/fa";

const focusAreas = [
  {
    icon: FaMobileAlt,
    title: "Mobile Development",
    desc: "Building cross-platform mobile applications using React Native and TypeScript.",
  },
  {
    icon: FaCode,
    title: "Frontend Development",
    desc: "Creating responsive web interfaces and reusable components with React.js.",
  },
  {
    icon: FaLightbulb,
    title: "Problem Solving",
    desc: "Breaking down complex requirements into practical, maintainable solutions.",
  },
  {
    icon: FaBookReader,
    title: "Continuous Learning",
    desc: "Exploring new technologies and improving my development skills, currently learning Flutter.",
  },
  {
    icon: FaUsers,
    title: "Collaboration",
    desc: "Working with designers, developers, and other team members to deliver features.",
  },
];

const About = () => {
  return (
    <section id="about" className="bg-paper-soft py-28 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.span
          className="kicker"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          About
        </motion.span>

        <motion.h2
          className="font-display text-ink text-4xl md:text-5xl font-medium mt-5 mb-6"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.05 }}
        >
          A little about me
        </motion.h2>

        <motion.div
          className="text-ink-soft text-lg leading-relaxed max-w-2xl mb-12 space-y-5"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <p>
            I'm a Mobile Application and Frontend Developer with professional
            experience building cross-platform applications using React Native,
            TypeScript, and React.js.
          </p>

          <p>
            I've contributed to healthcare, e-commerce, and internal business
            applications, working on reusable interfaces, REST API integration,
            application workflows, third-party SDKs, and offline data
            synchronization.
          </p>

          <p>
            I enjoy solving practical development challenges, exploring new
            technologies, and building applications that are reliable,
            maintainable, and easy to use.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 mb-16">
          {[
            { value: "1.5+", label: "Years of Experience" },
            { value: "React Native", label: "Primary Specialization" },
            { value: "Web & Mobile", label: "Development" },
            { value: "BSc (Hons)", label: "Computer Science" },
          ].map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
            >
              <h3 className="font-display text-ink text-xl font-medium mb-1">
                {item.value}
              </h3>
              <p className="text-ink-soft text-xs leading-relaxed">
                {item.label}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="border-t border-line">
          {focusAreas.map((item, i) => (
            <motion.div
              key={item.title}
              className="flex items-start gap-5 py-6 border-b border-line hover:bg-paper transition-colors duration-300 px-2 -mx-2 rounded-sm"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
            >
              <item.icon className="text-accent text-xl mt-1 shrink-0" />

              <div>
                <h3 className="text-ink font-medium text-base mb-1">
                  {item.title}
                </h3>
                <p className="text-ink-soft text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
