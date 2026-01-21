import React from "react";
import "./Doctors.css";
import { AiFillStar } from "react-icons/ai";

const doctors = [
  {
    name: "Dr. Courtney Wilson",
    role: "Pathologist",
    img: "https://images.unsplash.com/photo-1606813909355-aa6e5d6d7c2b?q=80&w=500",
  },
  {
    name: "Dr. Courtney Wilson",
    role: "Pathologist",
    img: "https://images.unsplash.com/photo-1550831107-1553da8c8464?q=80&w=500",
  },
  {
    name: "Dr. Courtney Wilson",
    role: "Pathologist",
    img: "https://images.unsplash.com/photo-1607746882042-944635dfe10e?q=80&w=500",
  },
  {
    name: "Dr. Courtney Wilson",
    role: "Pathologist",
    img: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=500",
  },
];

const Specialist = () => {
  return (
    <section className="specialist">
      <div className="specialist__container">
        <p className="specialist__label">Specialist</p>
        <h2 className="specialist__title">Meet our specialist</h2>
        <p className="specialist__desc">
          Get in touch with our top rated specialist to help <br />
          you tackle any health related problems.
        </p>

        <div className="specialist__grid">
          {doctors.map((doc, index) => (
            <div className="specialist__card" key={index}>
              <div className="specialist__image">
                <img src={doc.img} alt={doc.name} />
              </div>

              <h3>{doc.name}</h3>
              <span>{doc.role}</span>

              <div className="specialist__rating">
                <div className="rating__badge">
                  <AiFillStar />
                  <strong>4.9</strong>
                </div>
                <small>3.1k (review)</small>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Specialist;
