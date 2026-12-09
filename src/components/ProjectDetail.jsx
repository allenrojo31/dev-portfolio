import { useEffect, useState } from "react";
import { useParams, useNavigate, Navigate } from "react-router-dom";
import "./ProjectDetail.css";
import PdfModal from "./PdfModal";
import { projects } from "../data/projects";

export default function ProjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isPdfOpen, setIsPdfOpen] = useState(false);
  const project = projects.find((p) => p.id === Number(id));

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!project) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="project-detail">
      <button className="project-back-btn" onClick={() => navigate(-1)}>
        <svg
          viewBox="0 0 1024 1024"
          className="icon"
          version="1.1"
          xmlns="http://www.w3.org/2000/svg"
          fill="#cfdddc"
        >
          <g id="SVGRepo_bgCarrier" strokeWidth="0"></g>
          <g
            id="SVGRepo_tracerCarrier"
            strokeLinecap="round"
            strokeLinejoin="round"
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
              src={`/images/${project.detailImage}.webp`}
              alt={project.title}
              className="project-detail-image"
            />
          </div>
          <section className="project-detail-section">
            <h2>Overview</h2>
            <p>{project.description}</p>

            {(project.link || project.pdf) && (
              <div className="project-link-wrapper">
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link"
                  >
                    View Project →
                  </a>
                )}
                {project.pdf && (
                  <button
                    className="project-link project-pdf-btn"
                    onClick={() => setIsPdfOpen(true)}
                  >
                    View Brand Guidelines →
                  </button>
                )}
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

      {project.pdf && (
        <PdfModal
          isOpen={isPdfOpen}
          onClose={() => setIsPdfOpen(false)}
          pdfPath={`/pdf/${project.pdf.file}`}
          title={project.pdf.title}
          downloadName={`${project.title.replace(/\s+/g, "_")}_Brand_Guidelines.pdf`}
        />
      )}
    </div>
  );
}
