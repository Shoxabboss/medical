import "./Servicez.css";

export default function Services(){
  return (
    <section className="services">
      <div className="container">
        <h2>Our services</h2>
        <div className="cards">
          <div className="card">
            <h5>Online consultation</h5>
            <p>Consult from home</p>
          </div>
          <div className="card">
            <h5>Book Appointment</h5>
            <p>Easy booking</p>
          </div>
          <div className="card">
            <h5>Monthly Check Up</h5>
            <p>Regular health check</p>
          </div>
        </div>
      </div>
    </section>
  );
}
