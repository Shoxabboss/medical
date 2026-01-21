import "./Navbar.css";

export default function Navbar() {
  return (
    <header className="header">
      <div className="container header-wrap">
        <div className="logo">Med<span>Clinic</span></div>

        <nav className="nav-links">
          <a className="active">Home</a>
          <a>Service</a>
          <a>About</a>
          <a>Doctors</a>
        </nav>

        <div className="right">
          <a className="login">Login</a>
          <button className="signup">Sign up</button>
          <span className="lang">EN ▾</span>
        </div>
      </div>
    </header>
  );
}
