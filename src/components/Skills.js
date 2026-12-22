import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

const filters = ["All", "Mobile", "Frontend", "APIs & Data", "Tools"];

const skills = [
  // Mobile
  {
    name: "React Native",
    category: "Mobile",
    size: "text-3xl md:text-4xl",
    featured: true,
  },
  {
    name: "TypeScript",
    category: "Mobile",
    size: "text-2xl md:text-3xl",
    featured: true,
  },
  { name: "React Navigation", category: "Mobile", size: "text-sm" },
  { name: "React Hooks", category: "Mobile", size: "text-base" },
  { name: "Android", category: "Mobile", size: "text-xl" },
  { name: "Responsive UI", category: "Mobile", size: "text-sm" },

  // Frontend
  {
    name: "React.js",
    category: "Frontend",
    size: "text-2xl md:text-3xl",
    featured: true,
  },
  {
    name: "JavaScript",
    category: "Frontend",
    size: "text-2xl md:text-3xl",
    featured: true,
  },
  { name: "HTML5", category: "Frontend", size: "text-base" },
  { name: "CSS3", category: "Frontend", size: "text-sm" },
  { name: "Tailwind CSS", category: "Frontend", size: "text-lg" },
  { name: "Reusable Components", category: "Frontend", size: "text-sm" },
  { name: "Responsive Design", category: "Frontend", size: "text-base" },

  // APIs & Data
  {
    name: "REST APIs",
    category: "APIs & Data",
    size: "text-xl md:text-2xl",
    featured: true,
  },
  { name: "Axios", category: "APIs & Data", size: "text-sm" },
  { name: "Context API", category: "APIs & Data", size: "text-base" },
  { name: "SQLite", category: "APIs & Data", size: "text-lg" },
  { name: "AsyncStorage", category: "APIs & Data", size: "text-sm" },
  { name: "Offline Synchronization", category: "APIs & Data", size: "text-lg" },

  // Tools
  { name: "Git", category: "Tools", size: "text-base" },
  { name: "GitHub", category: "Tools", size: "text-sm" },
  { name: "Android Studio", category: "Tools", size: "text-base" },
  { name: "Gradle", category: "Tools", size: "text-sm" },
  { name: "Postman", category: "Tools", size: "text-base" },
  { name: "Jira", category: "Tools", size: "text-sm" },
  { name: "CometChat", category: "Tools", size: "text-base" },
  { name: "Google Maps API", category: "Tools", size: "text-base" },
  { name: "Figma", category: "Tools", size: "text-base" },
  { name: "VS Code", category: "Tools", size: "text-sm" },
];

const Skills = () => {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredSkills =
    activeFilter === "All"
      ? skills
      : skills.filter((skill) => skill.category === activeFilter);

  return (
    <section id="skills" className="bg-paper-soft py-28 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Heading */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="kicker">My Toolkit</span>

          <h2 className="font-display text-ink text-4xl md:text-5xl font-medium mt-5 mb-4">
            What I work with
          </h2>

          <p className="text-ink-soft text-base md:text-lg max-w-xl mx-auto">
            Technologies and tools I use to build meaningful web and mobile
            experiences.
          </p>
        </motion.div>

        {/* Filter buttons */}
        <motion.div
          className="flex flex-wrap justify-center gap-2 mt-10 mb-12"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`rounded-full border px-5 py-2 text-xs font-medium transition-all duration-300 ${
                activeFilter === filter
                  ? "bg-accent border-accent text-white"
                  : "border-line text-ink-soft hover:border-accent hover:text-accent"
              }`}
            >
              {filter}
            </button>
          ))}
        </motion.div>

        {/* Skill cloud */}

        {/* Skill cloud */}
        <div className="min-h-[380px] flex items-center justify-center py-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeFilter}
              className="flex flex-wrap items-center justify-center gap-x-5 md:gap-x-7 gap-y-5 max-w-3xl mx-auto px-4"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.35 }}
            >
              {filteredSkills.map((skill, index) => {
                const rotations = [-4, 2, -2, 3, -3, 1, 4, -1];
                const offsets = [12, -8, 5, -13, 8, -5, 14, -10];

                return (
                  <motion.span
                    key={skill.name}
                    className={`font-medium tracking-tight cursor-default transition-colors duration-300 ${
                      skill.size
                    } ${
                      skill.featured
                        ? "text-accent hover:text-ink"
                        : "text-ink-soft hover:text-accent"
                    }`}
                    style={{
                      rotate: `${rotations[index % rotations.length]}deg`,
                      y: offsets[index % offsets.length],
                    }}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{
                      duration: 0.4,
                      delay: index * 0.025,
                    }}
                    whileHover={{ scale: 1.12, rotate: 0 }}
                  >
                    {skill.name}
                  </motion.span>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
};

export default Skills;
