import { portfolio } from "../data/portfolio";

function Projects() {
  return (
    <section id="projects" className="py-24 max-w-6xl mx-auto px-6">

      <h2 className="text-4xl font-bold mb-10">
        Projects
      </h2>

      <div className="grid md:grid-cols-3 gap-6">

        {portfolio.projects.map((project) => (
          <div
            key={project.title}
            className="border border-slate-700 rounded-xl p-6 hover:border-blue-500 hover:-translate-y-2 transition duration-300"
          >
            <h3 className="text-xl font-semibold mb-4">
              {project.title}
            </h3>

            <p className="text-slate-400">
              {project.description}
            </p>
          </div>
        ))}

      </div>
    </section>
  );
}

export default Projects;