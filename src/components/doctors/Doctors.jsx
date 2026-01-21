import "./Doctors.css";

export default function Doctors(){
  return (
    <section className="doctors">
      <div className="container">
        <h2>Meet our specialist</h2>
        <div className="cards">
          {Array(4).fill(0).map((_,i)=>(
            <div className="card" key={i}>
              <div className="img"></div>
              <h5>Dr. Courtney Wilson</h5>
              <p>Pathologist</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
