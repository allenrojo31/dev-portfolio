import "./App.css";
import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Hero from "./components/Hero";
import Gallery from "./components/Gallery";
import Footer from "./components/Footer";
import ProjectDetail from "./components/ProjectDetail";

function App() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <div className="app">
      <div className="main-layout">
        <Sidebar onSelectProject={setSelectedProject} />
        <div className="content-wrapper">
          <main className="main-content">
            {selectedProject ? (
              <ProjectDetail
                project={selectedProject}
                onClose={() => setSelectedProject(null)}
              />
            ) : (
              <>
                <Hero />
                <Gallery onSelectProject={setSelectedProject} />
              </>
            )}
          </main>
          <Footer />
        </div>
      </div>
    </div>
  );
}

export default App;
