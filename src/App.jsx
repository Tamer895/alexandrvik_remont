import "./App.css";
import { useEffect } from "react";
import Landing from "./components/blocks/Landing/Landing";
import AOS from "aos";
import "aos/dist/aos.css";
import Header from "./components/blocks/Header/Header";
import AboutCompany from "./components/blocks/About/About";
import OfferSection from "./components/blocks/Offer/Offer";
import StepsSection from "./components/blocks/Steps/Steps";
import CTASection from "./components/blocks/CTA/CTA";
import Footer from "./components/blocks/Footer/Footer";

function App() {
  useEffect(() => {
    AOS.init({
      // Optional: Configure AOS options here
      duration: 1000,
      easing: "ease-in-out",
      once: true,
    });
  }, []);

  return (
    <>
      <Header />
      <main className="w-full m-0 p-0">
        <Landing />
        <AboutCompany />
        <OfferSection />
        <StepsSection />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}

export default App;
