import Navbar from "../components/Navbar";
import WelcomeText from "../components/WelcomeText";
import Subscribe from "../components/Subscribe";
import FinalText from "../components/FinalText";
import Footer from "../components/Footer";
import { useRef } from "react";

export default function Homepage() {
  const subscribeRef = useRef(null);

  const handleSubscribeClick = () => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    subscribeRef.current?.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "start",
    });
  };

  // A navbar é fixa e mede 64px: o pt do topo e o scroll-mt do configurador
  // deixam-lhe espaço.
  return (
    <div>
      <Navbar onSubscribeClick={handleSubscribeClick} />

      <main>
        <section className="mx-auto max-w-3xl px-6 pt-32 pb-20 text-center sm:pt-40 sm:pb-24">
          <h1 className="text-5xl font-semibold tracking-[-0.02em] text-balance sm:text-7xl">
            Welcome to PureF1!
          </h1>
          <div className="bg-accent mx-auto mt-6 h-1 w-12 rounded-full"></div>
          <WelcomeText />
        </section>

        <section className="bg-mist py-16 sm:py-24">
          <div ref={subscribeRef} className="page-width scroll-mt-24">
            <Subscribe />
          </div>
        </section>

        <section className="mx-auto max-w-2xl px-6 py-20 sm:py-24">
          <FinalText />
        </section>
      </main>

      <Footer />
    </div>
  );
}
