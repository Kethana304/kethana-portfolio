function Projects() {
  return (
    <section
      id="projects"
      className="py-24 bg-slate-900"
    >
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-cyan-400 mb-12">
          Featured Projects
        </h2>

        <div className="grid md:grid-cols-2 gap-8">

          <div className="bg-slate-950 p-8 rounded-xl border border-slate-800">
            <h3 className="text-2xl font-bold mb-4">
              PDF Q&A RAG Chatbot
            </h3>

            <p className="text-slate-300 mb-4">
              Production-ready RAG chatbot using
              LangChain, FAISS, FastAPI, AWS EC2,
              GitHub Actions and Groq LLaMA.
            </p>

            <span className="text-cyan-400">
              LangChain • FAISS • AWS
            </span>
          </div>

          <div className="bg-slate-950 p-8 rounded-xl border border-slate-800">
            <h3 className="text-2xl font-bold mb-4">
              AI Job Research Agent
            </h3>

            <p className="text-slate-300 mb-4">
              Agentic AI workflow that researches
              market trends and generates learning
              roadmaps automatically.
            </p>

            <span className="text-cyan-400">
              Python • Agentic AI • Groq
            </span>
          </div>

          <div className="bg-slate-950 p-8 rounded-xl border border-slate-800">
            <h3 className="text-2xl font-bold mb-4">
              Blockchain Certificate Issuance
            </h3>

            <p className="text-slate-300 mb-4">
              Ethereum-based certificate
              verification system using Solidity.
            </p>

            <span className="text-cyan-400">
              Solidity • Ethereum
            </span>
          </div>

          <div className="bg-slate-950 p-8 rounded-xl border border-slate-800">
            <h3 className="text-2xl font-bold mb-4">
              Local Service Finder
            </h3>

            <p className="text-slate-300 mb-4">
              AI-powered platform connecting
              users with verified service providers.
            </p>

            <span className="text-cyan-400">
              React • Django • AI
            </span>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Projects;