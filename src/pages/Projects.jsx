import { projects } from "../data/projects";
import ProjectCard from "../components/ProjectCard";

function Projects() {
  return (
    <div className="p-6">
      <h2 className="text-3xl font-bold text-center mb-8">My Projects</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((p) => (
          <ProjectCard 
            key={p.id}
            title={p.title}
            description={p.description}
            image={p.image}
            tech={p.tech}
            link={p.link}
            github={p.github}
          />
        ))}
      </div>
    </div>
  );
}

export default Projects;
