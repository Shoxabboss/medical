import "./Footer.css";

export default function Footer(){
  return (
    <footer className="footer">
      <div className="container">
        <div className="top">
          <div>
            <h5 style={{color:"var(--c1)"}}>MedClinic</h5>
            <p>Healthcare medical clinic</p>
          </div>
          <div>Departments</div>
          <div>Useful Links</div>
          <div>Services</div>
        </div>
        <div className="bottom">
          © MedClinic 2023. All rights reserved
        </div>
      </div>
    </footer>
  );
}
