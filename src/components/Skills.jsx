function Skills() {
  return (
    <section id="skills" className="py-24 bg-slate-950">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-cyan-400 mb-12">
          Skills
        </h2>

        <div className="grid md:grid-cols-2 gap-6">

          <div className="bg-slate-900 p-6 rounded-xl">
            <h3 className="text-cyan-400 mb-4">
              AI & Machine Learning
            </h3>

            <p>
              Python, Machine Learning,
              Deep Learning, Scikit-Learn
            </p>
          </div>

          <div className="bg-slate-900 p-6 rounded-xl">
            <h3 className="text-cyan-400 mb-4">
              Generative AI
            </h3>

            <p>
              LangChain, RAG,
              FAISS, LLaMA, Groq API
            </p>
          </div>

          <div className="bg-slate-900 p-6 rounded-xl">
            <h3 className="text-cyan-400 mb-4">
              Development
            </h3>

            <p>
              React, FastAPI,
              Django, SQL
            </p>
          </div>

          <div className="bg-slate-900 p-6 rounded-xl">
            <h3 className="text-cyan-400 mb-4">
              Cloud & DevOps
            </h3>

            <p>
              AWS EC2, GitHub Actions,
              CI/CD, Linux
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Skills;