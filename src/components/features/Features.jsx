import React from "react";
import {
  FaHospital,
  FaFlask,
  FaTruckMedical,
  FaXRay,
  FaPills,
} from "react-icons/fa6";
import "./Features.css";

const FEATURES = [
  {
    icon: FaHospital,
    title: "Ambulatory Care",
  },
  {
    icon: FaFlask,
    title: "Laboratory",
  },
  {
    icon: FaTruckMedical,
    title: "Ambulance Service",
  },
  {
    icon: FaXRay,
    title: "Radiology",
  },
  {
    icon: FaTruckMedical,
    title: "Emergency Care",
  },
  {
    icon: FaPills,
    title: "Pharmacy",
  },
];

const Features = () => {
  return (
    <section className="features">
      <h2 className="features__title">
        We are healthcare a medical clinic
      </h2>

      <p className="features__subtitle">
        Lorem ipsum dolor sit amet, consectetuer adipiscing elit.
        Aenean commodo ligula eget dolor. Aenean massa.
      </p>

      <div className="features__grid">
        {FEATURES.map((item, index) => {
          const Icon = item.icon;
          return (
            <div className="feature" key={index}>
              <Icon className="feature__icon" />
              <h3 className="feature__title">{item.title}</h3>
              <p className="feature__desc">
                Ease your pain and soothe your joints
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Features;
