import React, { useRef } from "react";
import NavComponent from "./components/NavComponent";
import HeroSection from "./components/HeroSection";
import MenuComponent from "./components/MenuComponent";
import PaymentComponent from "./components/PaymentComponent";
import ContactComponent from "./components/ContactComponent";
import FooterComponent from "./components/FooterComponent";
import SwiperSlider from "./components/SwiperSlider"

export default function App() {
  const heroRef = useRef(null);
  const menuRef = useRef(null);
  const paymentRef = useRef(null);
  const contactRef = useRef(null);

  const scrollTo = (ref) => ref.current?.scrollIntoView({ behavior: "smooth" });

  return (
    <div className="bg-gray-50 text-gray-900  w-[98.9vw]">
      <NavComponent
        onHome={() => scrollTo(heroRef)}
        onMenu={() => scrollTo(menuRef)}
        onPayment={() => scrollTo(paymentRef)}
        onContact={() => scrollTo(contactRef)}
      />

      <main className="pt-20 mt-6"> {/* navbar space */}
        <section><SwiperSlider /></section>
        <section ref={heroRef}><HeroSection /></section>
        <section ref={menuRef}><MenuComponent /></section>
        <section ref={paymentRef}><PaymentComponent /></section>
        <section ref={contactRef}><ContactComponent /></section>
      </main>
      <FooterComponent />
    </div>
  );
}
