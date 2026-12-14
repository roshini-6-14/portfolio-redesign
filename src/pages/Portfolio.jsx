
import { useState } from "react";
import {
  FileText,
  BookOpen,
  Presentation,
  Lightbulb,
  FlaskConical
} from "lucide-react";
import "./Portfolio.css";

function Portfolio() {
  const categories = [
    { name: "All", icon: BookOpen },
    { name: "Patents", icon: Lightbulb },
    { name: "Journals", icon: FileText },
    { name: "Papers Presented", icon: Presentation },
    { name: "Books", icon: BookOpen },
    { name: "Research", icon: FlaskConical }
  ];

  const [activeCategory, setActiveCategory] = useState("All");

  const projects = [
    { category: "Patents", title: "Patent Contributions", description: "Intellectual property and innovation." },
    { category: "Journals", title: "Journal Publications", description: "Academic research and published work." },
    { category: "Papers Presented", title: "Conference Presentations", description: "Research papers presented at academic events." },
    { category: "Books", title: "Books & Book Chapters", description: "Academic writing and knowledge contributions." },
    { category: "Research", title: "Research Activities", description: "Research projects and development initiatives." }
  ];

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((item) => item.category === activeCategory);

  return (
    <section className="portfolio-section" id="portfolio">
      <div className="portfolio-container">

        <div className="section-heading">
          <span className="section-eyebrow">ACADEMIC CONTRIBUTIONS</span>
          <h2>Research & <span>Portfolio</span></h2>
          <p>
            Explore patents, publications, presentations,
            books and research contributions.
          </p>
        </div>

        <div className="portfolio-filters">
          {categories.map((category) => {
            const Icon = category.icon;

            return (
              <button
                key={category.name}
                className={activeCategory === category.name ? "filter-btn active" : "filter-btn"}
                onClick={() => setActiveCategory(category.name)}
              >
                <Icon size={16} />
                {category.name}
              </button>
            );
          })}
        </div>

        <div className="portfolio-grid">
          {filteredProjects.map((project) => (
            <article className="portfolio-card" key={project.category}>
              <div className="portfolio-card-icon">
                <BookOpen size={25} />
              </div>
              <span>{project.category}</span>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Portfolio;
