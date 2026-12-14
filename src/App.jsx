import Resume from "./pages/Resume";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Portfolio from "./pages/Portfolio";
import "./App.css";
import Gallery from "./pages/Gallery";
import Courses from "./pages/Courses";
import Memberships from "./pages/Memberships";
import Leadership from "./pages/Leadership";
import Testimonials from "./pages/Testimonials";
import Contact from "./pages/Contact";

function App() {
  return (
    <>
      <Header />

      <main>
        <Home />
        <About />
        <Resume />
        <Portfolio />
        <Gallery />
        <Courses />
        <Leadership />
        <Memberships />
        <Testimonials />
        <Contact />
      </main>

      <Footer />
    </>
  );
}

export default App;
