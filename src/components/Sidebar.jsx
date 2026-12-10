import "./Sidebar.css";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import PdfModal from "./PdfModal";
import { projects, projectCategories } from "../data/projects";

function NavContent({ onNavigate, onOpenCV }) {
  return (
    <>
      <ul className="button-list">
        <li>
          <Link to="/" className="cv-button" onClick={onNavigate}>
            Home
          </Link>
        </li>
      </ul>

      {projectCategories.map((category) => (
        <section className="sidebar-section" key={category}>
          <h3>{category}</h3>
          <ul className="nav-list">
            {projects
              .filter((project) => project.category === category)
              .map((project) => (
                <li key={project.id}>
                  <Link
                    to={`/project/${project.id}`}
                    className="project-button"
                    onClick={onNavigate}
                  >
                    {project.title}
                  </Link>
                </li>
              ))}
            {category === "OTHERS" && (
              <li>
                <button
                  className="project-button"
                  onClick={() => {
                    onOpenCV();
                    onNavigate?.();
                  }}
                >
                  CV
                </button>
              </li>
            )}
          </ul>
        </section>
      ))}

      <section className="sidebar-section contact-section">
        <h3>CONTACT</h3>
        <ul className="nav-list">
          <li>
            <a href="https://www.linkedin.com/in/allenrojo">LinkedIn</a>
          </li>
          <li>
            <a href="https://github.com/allenrojo31">GitHub</a>
          </li>
        </ul>
      </section>
    </>
  );
}

export default function Sidebar() {
  const [isPdfOpen, setIsPdfOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isNavOpen, setIsNavOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = isNavOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isNavOpen]);

  useEffect(() => {
    if (!isNavOpen) return;
    const handleKeydown = (event) => {
      if (event.key === "Escape") setIsNavOpen(false);
    };
    window.addEventListener("keydown", handleKeydown);
    return () => window.removeEventListener("keydown", handleKeydown);
  }, [isNavOpen]);

  return (
    <aside className={`sidebar ${isCollapsed ? "collapsed" : ""}`}>
      <div className="sidebar-header">
        <div
          className="logo"
          onClick={() => setIsCollapsed(!isCollapsed)}
          style={{ cursor: "pointer" }}
        >
          <img
            src="/images/logo.svg"
            alt="Allen Rojo logo"
            width="70"
            height="67"
          />
        </div>
        <button
          className={`hamburger ${isNavOpen ? "open" : ""}`}
          onClick={() => setIsNavOpen(!isNavOpen)}
          aria-label={isNavOpen ? "Close menu" : "Open menu"}
          aria-expanded={isNavOpen}
          aria-controls="mobile-menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>

      <div className="sidebar-content">
        <NavContent onOpenCV={() => setIsPdfOpen(true)} />
      </div>

      <div
        className={`sidebar-menu ${isNavOpen ? "open" : ""}`}
        id="mobile-menu"
      >
        <NavContent
          onNavigate={() => setIsNavOpen(false)}
          onOpenCV={() => setIsPdfOpen(true)}
        />
      </div>

      <PdfModal
        isOpen={isPdfOpen}
        onClose={() => setIsPdfOpen(false)}
        pdfPath="/pdf/cv.pdf"
        title="Allen Rojo — CV"
        downloadName="AllenRojo_CV.pdf"
      />
    </aside>
  );
}
