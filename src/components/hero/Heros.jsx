import "./Heros.css";

export default function Heros() {
  return (
    <section className="hero">
      <div className="container hero-wrap">
        <div className="hero-left">
          <h1>
            Your Trusted Source for <br />
            <span>Medical</span> Insights and <br /> Expertise!
          </h1>

          <p>
            Welcome to MedClinic, where exceptional medical care meets
            compassionate expertise.
          </p>

          <div className="hero-actions">
            <button className="btn-main">Appointment</button>
            <button className="btn-video">Play video</button>
          </div>

          <div className="hero-stats">
            <div><b>300k+</b><span>Patients</span></div>
            <div><b>92+</b><span>Doctors</span></div>
            <div><b>250k+</b><span>Nursing Homes</span></div>
          </div>
        </div>

        <div className="hero-right">
          <img
            src="https://www.pharmasept.com/wp-content/uploads/2022/04/C-Arm-covers.jpg"
            alt="medical"
          />
          <div className="badge">📞 24/7 <span>Services</span></div>
        </div>
      </div>
    </section>
  );
}
