import React from "react";
import "./About.css";

const About = () => {
  return (
    <section className="about">
      <div className="about__container">
        {/* LEFT IMAGE */}
        <div className="about__image-wrapper">
          <img
            src="https://img.freepik.com/free-photo/flat-lay-health-still-life-arrangement-with-copy-space_23-2148854064.jpg?semt=ais_hybrid&w=740&q=80"
            alt="Health"
            className="about__image"
          />

          {/* STATS */}
          <div className="about__stats">
            <div className="stat">
              <h3>120</h3>
              <p>Verified doctor</p>
            </div>
            <div className="stat">
              <h3>12K</h3>
              <p>Happy customer</p>
            </div>
            <div className="stat">
              <h3>98.5%</h3>
              <p>Positive Feedbacks</p>
            </div>
          </div>
        </div>

        {/* RIGHT CONTENT */}
        <div className="about__content">
          <span className="about__label">About us</span>

          <h2>
            Quality health starts with <br />
            quality doctors
          </h2>

          <p className="about__desc">
            Locally owned, not-for-profit and nationally recognized.
            Health System includes.
          </p>

          <p className="about__text">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            Aenean commodo ligula eget dolor. Aenean massa. Cum
            sociis natoque penatibus et magnis dis parturient montes,
            nascetur ridiculus mus.
          </p>

          <ul className="about__list">
            <li>We practice medicine that our historical.</li>
            <li>We have access to amazing treatments.</li>
          </ul>

          <button className="about__btn">Learn more</button>
        </div>
      </div>
    </section>
  );
};

export default About;
