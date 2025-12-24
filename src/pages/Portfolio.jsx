import { useState, useEffect } from "react";
import { FaSearch } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import API from "../../api";
import AOS from "aos";
import "aos/dist/aos.css";
import "./Portfolio.css";

export default function Portfolio() {
  const [covers, setCovers] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
    });

    const fetchCovers = async () => {
      try {
        const res = await API.get("/images");
        setCovers(res.data);
      } catch (error) {
        console.error("Failed to fetch images:", error);
      }
    };

    fetchCovers();
  }, []);

  return (
    <div className="portfolio-container">
      <h2
        className="section-title"
        data-aos="fade-up"
        data-aos-delay="150"
        style={{
          fontFamily: "'Allura', cursive",
          fontSize: "50px",
          color: "black",
        }}
      >
        Portfolio
      </h2>

      <div className="underline" data-aos="fade-down" data-aos-delay="300"></div>

      <div className="gallery" data-aos="fade-up" data-aos-delay="300">
        {covers.length > 0 ? (
          covers.map((cover) => {
            // ✅ HANDLE BOTH CLOUDINARY & LOCAL IMAGES SAFELY
            const imageSrc = cover.url?.startsWith("http")
              ? cover.url
              : `https://dp-c-backend.onrender.com${cover.url}`;

            return (
              <div
                key={cover._id}
                className="gallery-item"
                onClick={() =>
                  navigate(`/album/${encodeURIComponent(cover.name)}`)
                }
              >
                <div className="gallery-card">
                  <img
                    src={imageSrc}
                    alt={cover.name}
                    loading="lazy"
                  />
                  <span className="magnify-icon">
                    <FaSearch className="gallery-icon" />
                  </span>
                </div>
                <p className="gallery-title">{cover.name}</p>
              </div>
            );
          })
        ) : (
          <p style={{ textAlign: "center", width: "100%" }}>
            No images found
          </p>
        )}
      </div>
    </div>
  );
}
