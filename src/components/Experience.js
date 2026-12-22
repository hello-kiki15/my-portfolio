
import { motion } from "motion/react";

const experiences = [
  {
    role: "React Native & Frontend Developer",
    company: "Zero Logic Space",
    period: "June 2025 – November 2026",
    description:
      "Worked on mobile and web application development, initially contributing to website development before transitioning into React Native application development.",
    responsibilities: [
      "Developed and maintained cross-platform mobile application features using React Native, JavaScript, and TypeScript.",
      "Integrated REST APIs and third-party SDKs into mobile applications.",
      "Implemented application workflows involving appointments, communication, and location-based services.",
      "Worked on offline data persistence, pending records, and automatic data synchronization.",
      "Contributed to responsive web interfaces and reusable frontend components using React.js.",
    ],
  },
];

const Experience = () => {
  return (
    <section id="experience" className="bg-paper py-28 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.span
          className="kicker"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Experience
        </motion.span>

        <motion.h2
          className="font-display text-ink text-4xl md:text-5xl font-medium mt-5 mb-14"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.05 }}
        >
          Where I've worked
        </motion.h2>

        {experiences.map((experience, index) => (
          <motion.div
            key={experience.company}
            className="border-t border-line pt-8 pb-8"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-5">
              <div>
                <h3 className="font-display text-ink text-2xl font-medium">
                  {experience.role}
                </h3>
                <p className="text-ink-soft text-base mt-1">
                  {experience.company}
                </p>
              </div>

              <span className="font-mono text-xs text-ink-soft">
                {experience.period}
              </span>
            </div>

            <p className="text-ink-soft text-sm leading-relaxed max-w-2xl mb-6">
              {experience.description}
            </p>

            <ul className="space-y-3">
              {experience.responsibilities.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm text-ink-soft leading-relaxed"
                >
                  <span className="text-accent mt-1">↗</span>
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
