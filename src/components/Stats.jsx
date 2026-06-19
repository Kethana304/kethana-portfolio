function Stats() {
  return (
    <section className="py-16 bg-slate-900">
      <div className="max-w-6xl mx-auto px-6">

        <div className="grid md:grid-cols-4 gap-6 text-center">

          <div className="p-6 rounded-xl bg-slate-950">
            <h2 className="text-3xl font-bold text-cyan-400">
              8.94
            </h2>
            <p>CGPA</p>
          </div>

          <div className="p-6 rounded-xl bg-slate-950">
            <h2 className="text-3xl font-bold text-cyan-400">
              4+
            </h2>
            <p>Projects</p>
          </div>

          <div className="p-6 rounded-xl bg-slate-950">
            <h2 className="text-3xl font-bold text-cyan-400">
              AWS
            </h2>
            <p>Certified</p>
          </div>

          <div className="p-6 rounded-xl bg-slate-950">
            <h2 className="text-3xl font-bold text-cyan-400">
              NITK
            </h2>
            <p>Intern</p>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Stats;