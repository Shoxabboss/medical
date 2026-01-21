import React from "react";
import "./Steps.css";
import { FiUser } from "react-icons/fi";
import { BiMessageRoundedDots } from "react-icons/bi";
import { FiCalendar } from "react-icons/fi";
import { HiOutlineDocumentSearch } from "react-icons/hi";

const Steps = () => {
  return (
    <section className="steps">
      <div className="steps__container">
        <p className="steps__subtitle">Free solution</p>
        <h2 className="steps__title">Easy steps for your solution</h2>

        <div className="steps__grid">
          <div className="steps__card">
            <FiUser className="steps__icon" />
            <h3>Search Doctor</h3>
            <p>
              Registration for a check at the clinic needed for treatment
            </p>
          </div>

          <div className="steps__card steps__card--active">
            <BiMessageRoundedDots className="steps__icon" />
            <h3>Request Consultation</h3>
            <p>
              Registration for a check at the clinic needed for treatment
            </p>
          </div>

          <div className="steps__card">
            <FiCalendar className="steps__icon" />
            <h3>Make Appointment</h3>
            <p>
              Registration for a check at the clinic needed for treatment
            </p>
          </div>

          <div className="steps__card">
            <HiOutlineDocumentSearch className="steps__icon" />
            <h3>Get Solutions</h3>
            <p>
              Registration for a check at the clinic needed for treatment
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Steps;
