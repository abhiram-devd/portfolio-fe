import profile from "../assets/profile.png";
import { portfolio } from "../data/portfolio";
import { FaGithub, FaLinkedin } from "react-icons/fa";


function Hero() {
  return (
    <section className="min-h-screen flex items-center">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        {/* Left Side - Photo */}
        <div className="flex justify-center">
          <img
            src={profile}
            alt="Abhiram M"
            className="w-72 h-72 rounded-full object-cover border-4 border-blue-500 shadow-lg shadow-blue-500/20"
          />
        </div>

        {/* Right Side - Content */}
        <div>
          <h1 className="text-7xl font-extrabold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
            {portfolio.name}
          </h1>

          <h2 className="text-2xl text-slate-400 mt-4">{portfolio.role}</h2>

          <p className="text-lg text-slate-300 mt-6 leading-8">
            Odoo Developer with experience building ERP customizations, Helpdesk
            Systems, Project Management solutions, Purchase workflows, and
            Portal applications. Currently expanding into Backend Engineering
            using FastAPI, PostgreSQL, Docker and Cloud Technologies.
          </p>

          {/* Buttons */}
          <div className="flex gap-4 flex-wrap mt-8">
            <a
              href="#projects"
              className="bg-blue-600 hover:bg-blue-700 transition px-6 py-3 rounded-lg"
            >
              View Projects
            </a>

            <a
              href="#contact"
              className="border border-slate-600 hover:border-blue-400 px-6 py-3 rounded-lg"
            >
              Contact Me
            </a>

            <a
              href="/Abhiram.M_Python_Odoo_Developer.pdf"
              download
              className="bg-green-600 hover:bg-green-700 transition px-6 py-3 rounded-lg"
            >
              Download Resume
            </a>
          </div>

          {/* Social Links */}
          <div className="flex gap-6 mt-8">
            <a
              href="https://github.com/abhiram-devd"
              target="_blank"
              rel="noreferrer"
              className="text-slate-400 hover:text-white transition"
            >
              <FaGithub size={28} />
            </a>

            <a
              href="https://linkedin.com/in/YOUR_LINKEDIN"
              target="_blank"
              rel="noreferrer"
              className="text-slate-400 hover:text-white transition"
            >
              <FaLinkedin size={28} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
