import "./ProjectDetail.css";

export default function ProjectDetail({ project, onClose }) {
  return (
    <div className="project-detail">
      <button className="project-back-btn" onClick={onClose}>
        ← Back to Portfolio
      </button>

      <div className="project-detail-header">
        <div className="project-detail-image"></div>
      </div>

      <div className="project-detail-body">
        <div className="project-detail-main">
          <h1>{project.title}</h1>
          <span className="project-detail-year">{project.year}</span>

          <section className="project-detail-section">
            <h2>Overview</h2>
            <p>{project.description}</p>
          </section>

          <section className="project-detail-section">
            <h2>Technologies</h2>
            <div className="technologies">
              {project.technologies.map((tech, index) => (
                <span key={index} className="tech-tag">
                  {tech}
                </span>
              ))}
            </div>
          </section>

          <section className="project-detail-section">
            <h2>Details</h2>
            <p>
              This project showcases my ability to work with modern web
              technologies and create responsive, user-friendly applications.
              The implementation focuses on clean code, performance
              optimization, and an intuitive user experience.
            </p>
          </section>

          
        </div>

        
      </div>
    </div>
  );
}
