import "./Gallery.css";
import { projects } from "../data/projects";

export default function Gallery({ onSelectProject }) {
  return (
    <section className="gallery">
      <div className="gallery-grid">
        {projects.map((project, index) => (
          <div
            key={index}
            className="gallery-item"
            style={{ gridRow: `span ${project.span}` }}
            onClick={() => onSelectProject(project)}
          >
            <div className="gallery-image-container">
              <img
                src={`/images/${project.galleryImage}.png`}
                alt={project.title}
                className="gallery-image"
              />
            </div>
            <div className="gallery-info">
              <h3>{project.title}</h3>
              <span className="year">{project.year}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
