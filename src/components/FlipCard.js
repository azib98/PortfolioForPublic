import React from "react";
import "../components/FlipCard.css";

function FlipCard({ title, description, footer, images, handleOpenModal }) {
  return (
    <div className="flip-container">
      <div className="flip-card">
        {/* Front Side */}
        <div className="flip-card-front">
          <h4 className="mb-2">{title}</h4>
          <p className="flip-desc">{description}</p>
          <div className="flip-footer">{footer}</div>
        </div>

        {/* Back Side */}
        <div className="flip-card-back">
          <img
            src={images[0]}
            alt={`${title} Preview`}
            className="flip-img"
            onClick={() => handleOpenModal(images, title)}
          />
        </div>
      </div>
    </div>
  );
}

export default FlipCard;
