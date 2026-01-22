import "./Gallery.css";

export default function Gallery() {
  const projects = [
    {
      id: 1,
      title: "Project Title",
      year: "2025",
      image: "placeholder1",
      span: 1, // takes 1 row
    },
    {
      id: 2,
      title: "Project Title",
      year: "2025",
      image: "placeholder2",
      span: 2, // takes 2 rows
    },
    {
      id: 3,
      title: "Project Title",
      year: "2025",
      image: "placeholder3",
      span: 1,
    },
    {
      id: 1,
      title: "Project Title",
      year: "2025",
      image: "placeholder1",
      span: 1, // takes 1 row
    },
    {
      id: 1,
      title: "Project Title",
      year: "2025",
      image: "placeholder1",
      span: 1, // takes 1 row
    }
    
  ];

  return (
    <section className="gallery">
      <div className="gallery-grid">
        {projects.map((project) => (
          <div
            key={project.id}
            className="gallery-item"
            style={{ gridRow: `span ${project.span}` }}
          >
            <div className="gallery-image"></div>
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
