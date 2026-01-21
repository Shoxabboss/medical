import "./Navbar.css";

export default function Navbar(){
  return (
    <header className="navbar">
      <div className="container">
        <h5 style={{color:"var(--c1)"}}>MedClinic</h5>
        <ul>
          <li>Home</li>
          <li>Service</li>
          <li>About</li>
          <li>Doctors</li>
        </ul>
        <button className="btn">Sign up</button>
      </div>
    </header>
  );
}
