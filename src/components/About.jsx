function About() {
  return (
    <section
      id="about"
      className="py-24 bg-slate-900"
    >
      <div className="max-w-5xl mx-auto px-6">

        <h2 className="text-4xl font-bold mb-8 text-cyan-400">
          About Me
        </h2>

        <p className="text-lg text-slate-300 leading-8">
          I'm an AI & Data Science graduate from SDM Institute of Technology, 
          where I completed a research internship at NITK Surathkal on Integer 
          Programming Models for Feature Selection in ML. I build applied AI 
          systems end-to-end — from retrieval-augmented generation pipelines 
          and document intelligence tools combining OCR and LLMs, to agentic 
          workflows and MCP-based integrations — using Python, FastAPI, 
          LangChain, and AWS. I previously worked at CoReason, a health-tech 
          company, on legacy prompt migration and agent complexity management 
          systems, and I care about building things that are both technically 
          sound and genuinely usable.
        </p>

      </div>
    </section>
  );
}

export default About;