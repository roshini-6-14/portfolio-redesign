
import { useState } from "react";
import { X } from "lucide-react";
import "./Gallery.css";

import image01 from "../assets/gallery/gallery-01.png";
import image02 from "../assets/gallery/gallery-02.png";
import image03 from "../assets/gallery/gallery-03.png";
import image04 from "../assets/gallery/gallery-04.png";
import image05 from "../assets/gallery/gallery-05.png";
import image06 from "../assets/gallery/gallery-06.png";
import image07 from "../assets/gallery/gallery-07.png";
import image08 from "../assets/gallery/gallery-08.png";
import image09 from "../assets/gallery/gallery-09.png";
import image10 from "../assets/gallery/gallery-10.png";
import image11 from "../assets/gallery/gallery-11.png";
import image12 from "../assets/gallery/gallery-12.png";
import image13 from "../assets/gallery/gallery-13.png";
import image14 from "../assets/gallery/gallery-14.png";
import image15 from "../assets/gallery/gallery-15.png";
import image16 from "../assets/gallery/gallery-16.png";
import image17 from "../assets/gallery/gallery-17.png";
import image18 from "../assets/gallery/gallery-18.png";
import image19 from "../assets/gallery/gallery-19.png";
import image20 from "../assets/gallery/gallery-20.png";

function Gallery() {
  const [selectedImage, setSelectedImage] = useState(null);

  const galleryItems = [
    { title: "APEX 2024 – Certificate of Appreciation", category: "Recognition", image: image01 },
    { title: "IGEN Environthon – Star Green Organizer", category: "Awards", image: image02 },
    { title: "World Book of Records – Certification", category: "Achievements", image: image03 },
    { title: "IGEN Limca Book of Records – Achiever", category: "Achievements", image: image04 },
    { title: "IGEN COP29 – CO2 Promoter Award", category: "Awards", image: image05 },
    { title: "IGEN Environthon 2024 – Pre-conference", category: "Events", image: image06 },
    { title: "IGEN Green Volunteer Award 2024", category: "Awards", image: image07 },
    { title: "National Award Ceremony", category: "Events", image: image08 },
    { title: "German Utility Model Certificate", category: "Patents", image: image09 },
    { title: "Amity University – IEEE Conference", category: "Conferences", image: image10 },
    { title: "Virtual Oman Math Day – Appreciation", category: "Recognition", image: image11 },
    { title: "INSO International Research – Lifetime Achievement", category: "Awards", image: image12 },
    { title: "Indian Design Registration Certificate", category: "Patents", image: image13 },
    { title: "Presidency University – Technical Seminar", category: "Conferences", image: image14 },
    { title: "National Trailblazers Triumph Award", category: "Awards", image: image15 },
    { title: "IGI Global – Editorial Reviewer Certificate", category: "Recognition", image: image16 },
    { title: "National Trailblazers – Award Plaque", category: "Awards", image: image17 },
    { title: "Saveetha International Conference on AI and Data Science", category: "Conferences", image: image18 },
    { title: "Presidency University – Academic Event", category: "Events", image: image19 },
    { title: "Presidency University – Appreciation Plaque", category: "Recognition", image: image20 }
  ];

  return (
    <section className="gallery-section" id="gallery">
      <div className="gallery-container">
        <div className="section-heading">
          <span className="section-eyebrow">MOMENTS & MILESTONES</span>
          <h2>Academic <span>Gallery</span></h2>
          <p>
            A collection of academic recognitions, research contributions,
            conferences, professional achievements and memorable events.
          </p>
        </div>

        <div className="gallery-grid">
          {galleryItems.map((item, index) => (
            <button
              className="gallery-card"
              key={item.title}
              onClick={() => setSelectedImage(item)}
              aria-label={`View ${item.title}`}
            >
              <div className="gallery-placeholder">
                <img
                  src={item.image}
                  alt={item.title}
                  className="gallery-image"
                  loading="lazy"
                />
              </div>

              <div className="gallery-card-info">
                <span>{item.category}</span>
                <h3>{item.title}</h3>
                <small>View image · {String(index + 1).padStart(2, "0")}</small>
              </div>
            </button>
          ))}
        </div>

        {selectedImage && (
          <div
            className="gallery-modal"
            onClick={() => setSelectedImage(null)}
          >
            <div
              className="gallery-modal-content"
              onClick={(event) => event.stopPropagation()}
            >
              <button
                className="gallery-close"
                onClick={() => setSelectedImage(null)}
                aria-label="Close gallery preview"
              >
                <X size={22} />
              </button>

              <img
                src={selectedImage.image}
                alt={selectedImage.title}
                className="gallery-modal-image"
              />

              <h3>{selectedImage.title}</h3>
              <p>{selectedImage.category}</p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default Gallery;
