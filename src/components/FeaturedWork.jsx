import { useEffect, useState } from "react";

const projects = [
  {
    title: "Helpdesk Management System",
    description:
      "Email Ticketing, SLA Tracking, CSAT, Escalations and Portal Access.",
    image: "projects/helpdesk.jpeg",
  },
  {
    title: "Project Management System",
    description:
      "Backlog, Epic, User Story, Task and Subtask workflow management.",
    image: "/projects/project.jpeg",
  },
  {
    title: "HRMS & Business Applications",
    description:
      "Employee Lifecycle, Leave Management and Approval Workflows.",
    image: "/projects/hrms.jpg",
  },
];

function FeaturedWork() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const sections = document.querySelectorAll(".project-step");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(Number(entry.target.dataset.index));
          }
        });
      },
      {
        threshold: 0.5,
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return (
    <section className="py-32">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-5xl font-bold mb-20">
          Featured Work
        </h2>

        <div className="grid md:grid-cols-2 gap-12">

          {/* Left Content */}
          <div>

            {projects.map((project, index) => (
              <div
                key={index}
                data-index={index}
                className="project-step min-h-screen flex items-center"
              >
                <div>
                  <div className="text-blue-400 text-sm mb-4">
                    PROJECT {index + 1}
                  </div>

                  <h3 className="text-4xl font-bold mb-6">
                    {project.title}
                  </h3>

                  <p className="text-slate-400 text-lg leading-8">
                    {project.description}
                  </p>
                </div>
              </div>
            ))}

          </div>

          {/* Sticky Image */}
          <div className="hidden md:block">
            <div className="sticky top-24">

              <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl">

                <img
                  src={projects[active].image}
                  alt={projects[active].title}
                  className="w-full h-[600px] object-cover transition-all duration-500"
                />

              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default FeaturedWork;