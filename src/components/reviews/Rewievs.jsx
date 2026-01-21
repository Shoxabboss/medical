import React from "react";
import { FaStar, FaChevronLeft, FaChevronRight } from "react-icons/fa6";
import "./Reviews.css";


const USERS = [
  {
    name: "Salimova Aaron",
    role: "Happy patient",
    img: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    name: "Salimova Aaron",
    role: "Happy patient",
    img: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    name: "Salimova Aaron",
    role: "Happy patient",
    img: "https://randomuser.me/api/portraits/women/44.jpg",
  },
];

const Rewievs = () => {
  return (
    <section className="rewievs">
      <div className="rewievs__left">
        <span className="rewievs__badge">Happy patients</span>
        <h2 className="rewievs__title">
          Reviews from our <br /> patient
        </h2>

        <div className="rewievs__list">
          {USERS.map((user, index) => (
            <div
              className={`rewievs__item ${
                index === 0 ? "active" : ""
              }`}
              key={index}
            >
              <img src={user.img} alt={user.name} />
              <div className="rewievs__info">
                <h4>{user.name}</h4>
                <p>{user.role}</p>
              </div>
              <div className="rewievs__stars">
                {[...Array(5)].map((_, i) => (
                  <FaStar key={i} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="rewievs__right">
        <div className="rewievs__nav">
          <button className="prev">
            <FaChevronLeft />
          </button>
          <button className="next">
            <FaChevronRight />
          </button>
        </div>

        <div className="rewievs__content">
          <h3>It was a amazing experience!</h3>
          <div className="stars">
            {[...Array(5)].map((_, i) => (
              <FaStar key={i} />
            ))}
          </div>

          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean
            commodo ligula eget dolor. Aenean massa. Cum sociis natoque
            penatibus et magnis dis parturient montes, nascetur ridiculus mus.
            Donec quam felis, ultricies nec, pellentesque eu, pretium quis,
            sem.
          </p>

          <p>
            Nulla consequat massa quis enim. Donec pede justo, fringilla vel,
            aliquet nec, vulputate eget, arcu. In enim justo, rhoncus ut,
            imperdiet a, venenatis vitae, justo. Nullam dictum felis eu pede
            mollis pretium. Integer tincidunt.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Rewievs;
