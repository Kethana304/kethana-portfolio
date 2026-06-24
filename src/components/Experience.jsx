function Experience() {
  return (
    <section className="py-24 bg-slate-950">
      <div className="max-w-5xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-cyan-400 mb-12">Experience</h2>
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