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
          I'm an AI & Data Science graduate from SDM Institute of Technology, where I 
          completed a research internship at NITK Surathkal on Integer Programming 
          Models for Feature Selection in ML. I build production AI systems — from 
          RAG pipelines deployed on AWS to agentic workflows — using Python, FastAPI, 
          LangChain, and CI/CD. I also run a Kannada-language YouTube channel teaching 
          ML concepts, because explaining ideas clearly is how I learn them best.
        </p>

      </div>
    </section>
  );
}

export default About;