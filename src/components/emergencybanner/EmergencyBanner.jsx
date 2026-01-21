import React from "react";
import "./EmergencyBanner.css";

const EmergencyBanner = () => {
  return (
    <div className="emergency-banner">
      <div className="overlay"></div>

      <div className="content">
        <h2>Need an emergency support?</h2>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean
          commodo ligula eget dolor. Aenean massa.
        </p>
        <a href="tel:+1234567890" className="btn-call">
          Call now
        </a>
      </div>
    </div>
  );
};

export default EmergencyBanner;
