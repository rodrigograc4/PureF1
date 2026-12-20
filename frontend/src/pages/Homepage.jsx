import Navbar from "../components/Navbar";
import WelcomeText from "../components/WelcomeText";
import Subscribe from "../components/Subscribe";
import FinalText from "../components/FinalText";
import Footer from "../components/Footer";
import { useRef } from "react";

export default function Homepage() {
  const subscribeRef = useRef(null);

  const handleSubscribeClick = () => {
    if (subscribeRef.current) {
      const offsetTop =
        subscribeRef.current.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: offsetTop - 175,
        behavior: "smooth",
      });
    }
  };

  // O pt-32 compensa a navbar, que é fixed e mede ~113px.
  return (
    <div className="pt-32">
      <Navbar onSubscribeClick={handleSubscribeClick} />

      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="my-16 space-y-3">
          <h1 className="text-4xl sm:text-5xl md:text-6xl">
            Welcome to PureF1!
          </h1>
          <div className="bg-accent h-2 w-2/3 rounded-r-full"></div>
        </div>

        <WelcomeText />

        {/* Ao contrário dos textos, estas duas colunas não devem esticar com a
            largura da página: o limite mantém as proporções que tinham antes. */}
        <div ref={subscribeRef} className="my-16 max-w-[1080px]">
          <Subscribe />
        </div>

        <FinalText />
      </div>
      <Footer />
    </div>
  );
}
