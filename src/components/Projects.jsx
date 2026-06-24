function Projects() {
  return (
    <section id="projects" className="py-24 bg-slate-900">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-cyan-400 mb-12">
          Featured Projects
        </h2>
        <div className="grid md:grid-cols-2 gap-8">

          {/* PDF Q&A RAG Chatbot */}
          <div className="bg-slate-950 p-8 rounded-xl border border-slate-800">
            <h3 className="text-2xl font-bold mb-4">PDF Q&A RAG Chatbot</h3>
            <p className="text-slate-300 mb-4">
              Production-ready RAG chatbot using LangChain, FAISS, FastAPI, AWS EC2,
              GitHub Actions and Groq LLaMA.
            </p>
            <span className="text-cyan-400 block mb-4">LangChain • FAISS • AWS</span>
            <div className="flex gap-4">
              <a
                href="https://github.com/Kethana304/pdf-rag-chatbot"
                target="_blank"
                rel="noopener noreferrer"
                className="text-cyan-400 hover:underline font-medium"
              >
                View Code →
              </a>
            </div>
          </div>

          {/* AI Job Research Agent */}
          <div className="bg-slate-950 p-8 rounded-xl border border-slate-800">
            <h3 className="text-2xl font-bold mb-4">AI Job Research Agent</h3>
            <p className="text-slate-300 mb-4">
              Agentic AI workflow that researches market trends and generates
              learning roadmaps automatically.
            </p>
            <span className="text-cyan-400 block mb-4">Python • Agentic AI • Groq</span>
            <div className="flex gap-4">
              <a
                href="https://github.com/Kethana304/ai-job-research-agent"
                target="_blank"
                rel="noopener noreferrer"
                className="text-cyan-400 hover:underline font-medium"
              >
                View Code →
              </a>
            </div>
          </div>

          {/* Local Service Finder */}
          <div className="bg-slate-950 p-8 rounded-xl border border-slate-800">
            <h3 className="text-2xl font-bold mb-4">Local Service Finder</h3>
            <p className="text-slate-300 mb-4">
              AI-powered platform connecting users with verified service providers.
            </p>
            <span className="text-cyan-400 block mb-4">React • Django • AI</span>
            <div className="flex gap-4">
              <a
                href="https://github.com/Kethana304/Local_Service_02"
                target="_blank"
                rel="noopener noreferrer"
                className="text-cyan-400 hover:underline font-medium"
              >
                View Code →
              </a>
            </div>
          </div>

          {/* TimescaleDB Docker Practice */}
          <div className="bg-slate-950 p-8 rounded-xl border border-slate-800">
            <h3 className="text-2xl font-bold mb-4">TimescaleDB Docker Setup</h3>
            <p className="text-slate-300 mb-4">
              Deployed PostgreSQL + TimescaleDB via Docker, built hypertables,
              and ran time-series aggregation queries for database support practice.
            </p>
            <span className="text-cyan-400 block mb-4">Docker • PostgreSQL • TimescaleDB</span>
            <div className="flex gap-4">
              <a
                href="https://github.com/Kethana304/timescaledb-docker-practice"
                target="_blank"
                rel="noopener noreferrer"
                className="text-cyan-400 hover:underline font-medium"
              >
                View Code →
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Projects;