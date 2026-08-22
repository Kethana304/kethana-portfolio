function Experience() {
  return (
    <section className="py-24 bg-slate-950">
      <div className="max-w-5xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-cyan-400 mb-12">Experience</h2>

        <div className="bg-slate-900 p-8 rounded-xl border border-slate-800 mb-8">
          <h3 className="text-2xl font-bold">GenAI / Backend Intern</h3>
          <p className="text-cyan-400 mt-2">CoReason</p>
          <p className="text-slate-400 mt-2">Jul 2026 – Aug 2026</p>
          <ul className="mt-6 space-y-3 text-slate-300">
            <li>
              • Worked on a multi-phase legacy prompt migration and agent
              complexity management pipeline, covering corpus discovery,
              semantic clustering (ModernBERT embeddings, agglomerative
              clustering, cosine similarity), and BAML validation.
            </li>
            <li>
              • Built DAG-based agent orchestration using LangGraph and a
              3-gate compiler evaluating fractability, constraint
              satisfaction, and semantic purity.
            </li>
            <li>
              • Wrapped the RAG chatbot pipeline as an MCP server using
              FastMCP and connected it to Claude Desktop, alongside building
              MCP servers for ETL pipelines in Python and SQL.
            </li>
            <li>
              • Researched and presented on agentic AI frameworks (LangChain
              Deep Agents, Databricks Omnigent) and evaluated deep agent
              architecture suitability for a six-node pharmacovigilance
              workflow.
            </li>
          </ul>
        </div>

        <div className="bg-slate-900 p-8 rounded-xl border border-slate-800">
          <h3 className="text-2xl font-bold">Research Intern</h3>
          <p className="text-cyan-400 mt-2">NITK Surathkal</p>
          <p className="text-slate-400 mt-2">Feb 2026 – May 2026</p>
          <ul className="mt-6 space-y-3 text-slate-300">
            <li>
              • Replicated and extended published Integer Programming models
              for feature selection in ML, exploring novel solution approaches
              under faculty guidance.
            </li>
            <li>
              • Built benchmarking pipelines to compare classification model
              performance across feature subsets.
            </li>
            <li>
              • Designed Power BI dashboards to track and visualize
              experimental performance metrics.
            </li>
            <li>
              • Conducted comparative analysis between ML and DL approaches
              to evaluate trade-offs in accuracy and efficiency.
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export default Experience;