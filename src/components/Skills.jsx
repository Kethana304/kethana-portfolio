function Skills() {
  const skillGroups = [
    {
      title: "AI & Machine Learning",
      skills: ["Python", "Machine Learning", "Deep Learning", "Scikit-Learn"],
    },
    {
      title: "Generative AI & Agentic Systems",
      skills: ["LangChain", "RAG", "FAISS", "Agentic AI", "LLaMA", "Groq API"],
    },
    {
      title: "Development",
      skills: ["React", "FastAPI", "Django", "SQL"],
    },
    {
      title: "Cloud & DevOps",
      skills: ["AWS EC2", "Docker", "PostgreSQL", "GitHub Actions", "CI/CD", "Linux"],
    },
  ];

  return (
    <section id="skills" className="py-24 bg-slate-950">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-cyan-400 mb-12">Skills</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {skillGroups.map((group) => (
            <div key={group.title} className="bg-slate-900 p-6 rounded-xl">
              <h3 className="text-cyan-400 mb-4 font-semibold">{group.title}</h3>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="bg-slate-800 text-slate-200 text-sm px-3 py-1 rounded-full"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;