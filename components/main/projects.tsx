import { ProjectCard } from "@/components/sub/project-card";
import { PROJECTS } from "@/constants";

export const Projects = () => {
  return (
    <section
      id="projects"
      className="flex flex-col items-center justify-center py-20 px-6 md:px-10"
    >
      <h1 className="text-[40px] font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 py-14 text-center">
        Featured Project
      </h1>
      <div className="h-full w-full flex flex-col items-center justify-center gap-10">
        {PROJECTS.map((project) => (
          <ProjectCard
            key={project.title}
            src={project.image}
            title={project.title}
            subtitle={project.subtitle}
            description={project.description}
            techStack={project.techStack}
            link={project.link}
            problem={project.problem}
            solution={project.solution}
            contributions={project.contributions}
            features={project.features}
            hasArchitecture={project.hasArchitecture}
          />
        ))}
      </div>
    </section>
  );
};
