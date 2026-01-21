import "./App.css";
import Navbar from "./components/navbar/Navbar";
import Heros from "./components/hero/Heros";

import About from "./components/about/About";
import Steps from "./components/steps/Steps";
import Doctors from "./components/doctors/Doctors";
import Reviews from "./components/reviews/Rewievs";
import Faq from "./components/faq/Faq";

import Footer from "./components/footer/Footer";


import Servicez from "./components/servicez/Servicez";
import Features from "./components/features/Features";
import EmergencyBanner from "./components/emergencybanner/EmergencyBanner";


function App() {
  return (
    <>
    
      <Navbar />
      <Heros />
      <Servicez/>
      <About />
      <Steps />
      <Doctors />
      <Features/>
      <Reviews />
      <Faq />
      <EmergencyBanner/>
      <Footer />
    </>
  );
}

export default App;
