import "./Heros.css";

export default function Hero(){
  return (
    <section className="hero">
      <div className="container">
        <div>
          <h1>
            Your Trusted Source for <span>Medical</span> Insights
          </h1>
          <p>
            Welcome to MedClinic, where exceptional medical care meets compassion.
          </p>
          <button className="btn">Appointment</button>
        </div>
        <div className="image"></div>
      </div>
    </section>
  );
}
