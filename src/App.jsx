import "./App.css";
import Sidebar from "./components/Sidebar";
import Hero from "./components/Hero";
import Gallery from "./components/Gallery";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="app">
      <Sidebar />
      <div className="main-layout">
        <main className="main-content">
          <Hero />
          <Gallery />
        </main>
        <Footer />
      </div>
    </div>
  );
}

export default App;
