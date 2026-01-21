import "./Servicez.css";
import icon1 from "../../assets/service1.png";
import icon2 from "../../assets/service2.png";
import icon3 from "../../assets/service3.png";

export default function Services() {
  return (
    <section className="services">
      <div className="container">
        <span className="services-sub">Our services</span>
        <h2>Best service for your health</h2>
        <p className="services-text">
          Your health is our priority, we are always here to listen and understand.
        </p>

        <div className="services-list">
          <div className="service-card">
            <div className="icon"><img src={icon1} /></div>
            <h4>Online consultation</h4>
            <p>Free online consultation service for both patients.</p>
          </div>

          <div className="service-card">
            <div className="icon"><img src={icon2} /></div>
            <h4>Book Appointment</h4>
            <p>Easily schedule appointments with top doctors.</p>
          </div>

          <div className="service-card">
            <div className="icon"><img src={icon3} /></div>
            <h4>Monthly Check Up</h4>
            <p>Keep your health in check with monthly plans.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
