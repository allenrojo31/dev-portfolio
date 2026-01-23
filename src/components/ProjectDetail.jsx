import { useEffect } from "react";
import "./ProjectDetail.css";

export default function ProjectDetail({ project, onClose }) {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [project]);

  return (
    <div className="project-detail">
      <button className="project-back-btn" onClick={onClose}>
        <svg
          viewBox="0 0 1024 1024"
          class="icon"
          version="1.1"
          xmlns="http://www.w3.org/2000/svg"
          fill="#cfdddc"
        >
          <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
          <g
            id="SVGRepo_tracerCarrier"
            stroke-linecap="round"
            stroke-linejoin="round"
          ></g>
          <g id="SVGRepo_iconCarrier">
            <path
              d="M768 903.232l-50.432 56.768L256 512l461.568-448 50.432 56.768L364.928 512z"
              fill="#cfdddc"
            ></path>
          </g>
        </svg>
        Back
      </button>

      <div className="project-detail-body">
        <div className="project-detail-main">
          <h1>{project.title}</h1>
          <span className="project-detail-year">{project.year}</span>
          <div className="project-detail-image-container">
            <img
              src={`/images/${project.detailImage}.png`}
              alt={project.title}
              className="project-detail-image"
            />
          </div>
          <section className="project-detail-section">
            <h2>Overview</h2>
            <p>{project.description}</p>

            {project.link && (
              <div className="project-link-wrapper">
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link"
                >
                  View Project →
                </a>
              </div>
            )}
          </section>

          <section className="project-detail-section">
            <div className="technologies">
              {project.technologies.map((tech, index) => (
                <span key={index} className="tech-tag">
                  {tech}
                </span>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
