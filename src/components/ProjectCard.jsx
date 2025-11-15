function ProjectCard({ title, description, image, tech, link, github }) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-4 hover:shadow-2xl transition transform hover:scale-105">
        <img src={image} alt={title} className="rounded-lg mb-3" />
  
        <h3 className="text-xl font-semibold">{title}</h3>
        <p className="text-gray-600 mt-1">{description}</p>
  
        <div className="flex flex-wrap gap-2 mt-3">
          {tech.map((item, i) => (
            <span key={i} className="bg-gray-200 px-2 py-1 rounded text-sm">
              {item}
            </span>
          ))}
        </div>
  
        <div className="flex gap-4 mt-4">
          <a href={link} target="_blank" className="text-blue-500 font-medium">
            Live Demo
          </a>
          <a href={github} target="_blank" className="text-gray-700 font-medium">
            GitHub
          </a>
        </div>
      </div>
    );
  }
  
  export default ProjectCard;
  