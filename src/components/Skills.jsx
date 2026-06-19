import { portfolio } from "../data/portfolio";

function Skills() {
  return (
    <section id="skills" className="py-24 max-w-6xl mx-auto px-6">
      <h2 className="text-4xl font-bold mb-10">Skills</h2>

      <div className="grid md:grid-cols-4 gap-4">
        {portfolio.skills.map((skill) => (
          <div
            key={skill}
            className="bg-slate-900
                    border
                        border-slate-800
                        p-6
                        rounded-xl
                        text-center
                        hover:border-blue-500
                        hover:-translate-y-2
                        transition
                        duration-300
                        "
          >
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;