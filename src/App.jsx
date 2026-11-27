import AnnounceBar from "./components/AnnounceBar.jsx";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import Marquee from "./components/Marquee.jsx";
import Products from "./components/Products.jsx";
import Services from "./components/Services.jsx";
import Process from "./components/Process.jsx";
import OrderForm from "./components/OrderForm.jsx";
import Reviews from "./components/Reviews.jsx";
import Faq from "./components/Faq.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import MobileBar from "./components/MobileBar.jsx";

export default function App() {
  return (
    <>
      <AnnounceBar />
      <Header />
      <main>
        <Hero />
        <Marquee />
        <Products />
        <Services />
        <Process />
        <OrderForm />
        <Reviews />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <MobileBar />
    </>
  );
}
