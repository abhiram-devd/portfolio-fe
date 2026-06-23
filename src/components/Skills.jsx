import { motion } from "framer-motion";
import {
  SiPython,
  SiFastapi,
  SiPostgresql,
  SiDocker,
  SiLinux,
  SiGit,
  SiJavascript,
} from "react-icons/si";

const skills = [
  { name: "Python", icon: SiPython },
  { name: "FastAPI", icon: SiFastapi },
  { name: "PostgreSQL", icon: SiPostgresql },
  { name: "Docker", icon: SiDocker },
  { name: "Linux", icon: SiLinux },
  { name: "Git", icon: SiGit },
  { name: "JavaScript", icon: SiJavascript },
];

function Skills3D() {
  return (
    <section
      id="skills"
      className="py-32 overflow-hidden"
    >
      <div cclassName="absolute w-[600px] h-[600px] bg-blue-500/10 blur-[120px] rounded-full">

        <div className="text-center mb-20">
          <h2 className="text-5xl font-bold">
            Tech Stack
          </h2>

          <p className="text-slate-400 mt-4">
            Technologies I use to build scalable backend systems.
          </p>
        </div>

        <div
          className="
            relative
            h-[500px]
            flex
            items-center
            justify-center
          "
          style={{
            perspective: "1500px",
          }}
        >
          <motion.div
            animate={{
              rotateY: [0, 360],
            }}
            transition={{
              duration: 40,
              repeat: Infinity,
              ease: "linear",
            }}
            style={{
              transformStyle: "preserve-3d",
            }}
            className="relative"
          >
            {skills.map((skill, index) => {
              const Icon = skill.icon;

              const angle = (360 / skills.length) * index;

              const radius = 550;

              return (
                <div
                  key={skill.name}
                  className="
                    absolute
                    left-1/2
                    top-1/2
                  "
                  style={{
                    transform: `
                      translate(-50%, -50%)
                      rotateY(${angle}deg)
                      translateZ(${radius}px)
                    `,
                  }}
                >
                  <div
                    className="
                      flex
                      items-center
                      gap-4
                      px-8
                      py-5
                      rounded-2xl

                      bg-slate-900/70
                      backdrop-blur-xl

                      border
                      border-slate-700

                      shadow-2xl

                      min-w-[220px]
                      justify-center
                    "
                  >
                    <Icon className="text-3xl text-blue-400" />

                    <span className="font-medium text-lg">
                      {skill.name}
                    </span>
                  </div>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default Skills3D;