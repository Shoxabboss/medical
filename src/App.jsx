import Navbar from "./components/navbar/Navbar";
import Heros from "./components/hero/Heros";
import Services from "./components/servicez/Servicez";
import About from "./components/about/About";
import Steps from "./components/steps/Steps";
import Doctors from "./components/doctors/Doctors";
import Reviews from "./components/reviews/Rewievs";
import Faq from "./components/faq/Faq";
import Features from "./components/features/Features";
import Footer from "./components/footer/Footer";

import "./App.css";

function App() {
  return (
    <>
      <Navbar />
      <Heros />
      <Services />
      <About />
      <Steps />
      <Doctors />
      <Features />
      <Reviews />
      <Faq />
      <Footer />
    </>
  );
}

export default App;
