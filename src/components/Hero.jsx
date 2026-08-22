import { FaGithub, FaLinkedin } from "react-icons/fa";
import { motion } from "framer-motion";

<motion.h1
  initial={{ opacity: 0, y: 50 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 1 }}
  className="text-5xl md:text-7xl font-bold mb-6"
>
  Kethana <span className="text-cyan-400">Harshitha</span>
</motion.h1>
function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-cyan-950">

      <div className="max-w-5xl text-center px-6">

        <p className="text-cyan-400 text-lg mb-4">
          AI & Data Science Engineer | Research Intern @ NITK Surathkal
        </p>

        <h1 className="text-5xl md:text-7xl font-bold mb-6">
          Kethana
          <span className="text-cyan-400"> Harshitha</span>
        </h1>

        <p className="text-slate-300 text-xl max-w-3xl mx-auto leading-relaxed">
          Building intelligent systems using Machine Learning,
          Agentic AI, Retrieval-Augmented Generation (RAG),
          and Cloud Technologies.
        </p>

        <div className="flex justify-center gap-4 mt-10">

          <a
            href="#projects"
            className="px-6 py-3 bg-cyan-500 rounded-lg font-semibold hover:bg-cyan-600"
          >
            View Projects
          </a>
           <a
                href="/KethanaH_Resume.pdf"
                download
                className="px-6 py-3 border border-cyan-500 rounded-lg hover:bg-cyan-500"
            >
            Download Resume
           </a>
          <a
            href="https://www.linkedin.com/in/kethana-harshitha/"
            target="_blank"
            className="px-6 py-3 border border-cyan-500 rounded-lg hover:bg-cyan-500"
          >
            LinkedIn
          </a>

        </div>

        <div className="flex justify-center gap-8 mt-12 text-3xl">

          <a
            href="https://github.com/Kethana304"
            target="_blank"
          >
            <FaGithub />
          </a>

          <a
            href="https://www.linkedin.com/in/kethana-harshitha/"
            target="_blank"
          >
            <FaLinkedin />
          </a>

        </div>

      </div>

    </section>
  );
}

export default Hero;