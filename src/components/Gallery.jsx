import "./Gallery.css";
import { Link } from "react-router-dom";
import { projects } from "../data/projects";

export default function Gallery() {
  return (
    <section className="gallery">
      <div className="gallery-grid">
        {projects.map((project) => (
          <Link
            key={project.id}
            to={`/project/${project.id}`}
            className="gallery-item"
            style={{ gridRow: `span ${project.span}` }}
          >
            <div className="gallery-image-container">
              <img
                src={`/images/${project.galleryImage}.webp`}
                alt={project.title}
                className="gallery-image"
              />
            </div>
            <div className="gallery-info">
              <h3>{project.title}</h3>
              <span className="year">{project.year}</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
