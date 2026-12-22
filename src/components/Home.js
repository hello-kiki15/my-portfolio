
import { motion } from "motion/react";
import {
  FaArrowDown,
  FaArrowUpRightFromSquare,
  FaGithub,
  FaLinkedin,
  FaDownload,
} from "react-icons/fa6";

const Home = () => {
  return (
    <section
      id="home"
      className="min-h-screen bg-paper flex items-center px-6 py-28 relative overflow-hidden"
    >
      <div className="max-w-5xl w-full mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-[1.4fr_0.6fr] gap-12 md:gap-16 items-center">

          {/* Main introduction */}
          <div>
            <motion.span
              className="kicker"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              React Native & Frontend Developer
            </motion.span>

            <motion.h1
              className="font-display text-ink text-5xl sm:text-6xl md:text-7xl font-medium leading-[1.05] mt-7 mb-7"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              Krisha
              <br />
              <span className="italic text-accent">Maharjan.</span>
            </motion.h1>

            <motion.p
              className="text-ink-soft text-lg leading-relaxed max-w-xl"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              I build cross-platform mobile applications and responsive web
              experiences using React Native, TypeScript, and React.js.
              I enjoy turning complex requirements into practical,
              reliable, and user-friendly solutions.
            </motion.p>

            <motion.div
              className="flex flex-wrap gap-3 mt-9"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
            >
              <a
                href="#projects"
                className="inline-flex items-center gap-3 bg-ink text-paper px-6 py-3 rounded-full text-sm hover:bg-accent transition-colors duration-300"
              >
                Explore my work
                <FaArrowUpRightFromSquare className="text-xs" />
              </a>

              <a
                href="/KrishaMaharjan_CV.pdf"
                download
                className="inline-flex items-center gap-3 border border-line text-ink px-6 py-3 rounded-full text-sm hover:border-accent hover:text-accent transition-colors duration-300"
              >
                <FaDownload className="text-xs" />
                Download CV
              </a>
            </motion.div>

            <motion.div
              className="flex items-center gap-5 mt-10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.45 }}
            >
              <a
                href="https://github.com/hello-kiki15"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="text-ink-soft hover:text-accent transition-colors"
              >
                <FaGithub size={19} />
              </a>

              {/* Replace with your actual LinkedIn profile URL */}
              <a
                href="https://www.linkedin.com/in/krisha-maharjan-69a7aa2b9/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="text-ink-soft hover:text-accent transition-colors"
              >
                <FaLinkedin size={19} />
              </a>

              <span className="w-12 h-px bg-line" />

              <span className="font-mono text-[10px] uppercase tracking-widest text-ink-soft">
                Open to opportunities
              </span>
            </motion.div>
          </div>
        </div>

        {/* Bottom scroll indicator */}
        <motion.a
          href="#about"
          className="inline-flex items-center gap-3 mt-20 text-ink-soft hover:text-accent transition-colors"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.6 }}
        >
          <FaArrowDown className="text-xs animate-bounce-y" />
          <span className="font-mono text-[10px] uppercase tracking-widest">
            Scroll to explore
          </span>
        </motion.a>
      </div>
    </section>
  );
};

export default Home;
