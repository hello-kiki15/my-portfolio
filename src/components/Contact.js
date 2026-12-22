
import { motion } from "motion/react";
import {
  FaDownload,
  FaEnvelope,
  FaPhone,
  FaGithub,
  FaArrowUpRightFromSquare,
} from "react-icons/fa6";

const Contact = () => {
  return (
    <section id="contact" className="bg-ink py-28 px-6">
      <div className="max-w-4xl mx-auto">

        <motion.span
          className="font-mono text-xs tracking-[0.18em] uppercase text-accent inline-flex items-center gap-2"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-accent" />
          Get in touch
        </motion.span>

        <motion.h2
          className="font-display text-paper text-5xl md:text-7xl font-medium leading-tight mt-6 mb-6"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.05 }}
        >
          Let's build
          <br />
          <span className="italic text-accent">something together.</span>
        </motion.h2>

        <motion.p
          className="text-paper/65 text-lg leading-relaxed max-w-lg mb-12"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          I'm open to mobile and frontend development opportunities,
          collaborations, and interesting projects. I'd love to hear from you.
        </motion.p>

        <motion.a
          href="mailto:maharjankresa@gmail.com"
          className="inline-flex items-center gap-3 bg-paper text-ink rounded-full px-7 py-4 text-sm font-medium hover:bg-accent hover:text-paper transition-colors duration-300"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
        >
          <FaEnvelope />
          Send me an email
          <FaArrowUpRightFromSquare className="text-xs" />
        </motion.a>

        <motion.div
          className="border-t border-paper/15 mt-20 pt-8 grid grid-cols-1 sm:grid-cols-2 gap-8"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="space-y-5">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-paper/40 mb-2">
                Email
              </p>
              <a
                href="mailto:maharjankresa@gmail.com"
                className="text-paper hover:text-accent transition-colors"
              >
                maharjankresa@gmail.com
              </a>
            </div>

            <div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-paper/40 mb-2">
                Phone
              </p>
              <a
                href="tel:+9779869489860"
                className="text-paper hover:text-accent transition-colors inline-flex items-center gap-2"
              >
                <FaPhone className="text-xs text-accent" />
                +977 9869489860
              </a>
            </div>
          </div>

          <div className="sm:text-right space-y-5">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-paper/40 mb-3">
                Find me online
              </p>

              <div className="flex sm:justify-end gap-5">
                <a
                  href="https://github.com/hello-kiki15"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-paper hover:text-accent transition-colors"
                >
                  <FaGithub size={20} />
                </a>
              </div>
            </div>

            <a
              href="/KrishaMaharjan_CV.pdf"
              download
              className="inline-flex items-center gap-2 text-sm text-paper/70 hover:text-accent transition-colors"
            >
              <FaDownload className="text-xs" />
              Download my resume
            </a>
          </div>
        </motion.div>

        <div className="border-t border-paper/15 mt-12 pt-6 flex flex-col sm:flex-row justify-between gap-3">
          <p className="font-mono text-[10px] text-paper/40 uppercase tracking-widest">
            © {new Date().getFullYear()} Krisha Maharjan
          </p>
          <a
            href="#home"
            className="font-mono text-[10px] text-paper/40 uppercase tracking-widest hover:text-accent transition-colors"
          >
            Back to top ↑
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
