import Apropos from "./components/Apropos.jsx";
import Cabinet from "./components/Cabinet.jsx";
import Contact from "./components/Contact.jsx";
import FAQ from "./components/FAQ.jsx";
import Footer from "./components/Footer.jsx";
import Hero from "./components/Hero.jsx";
import Navbar from "./components/Navbar.jsx";
import Specialites from "./components/Specialites.jsx";

export default function App() {
  return (
    <>
      <a
        href="#contenu"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-60 focus:rounded-control focus:bg-action focus:px-4 focus:py-2 focus:text-label focus:font-semibold focus:text-action-ink"
      >
        Aller au contenu
      </a>
      <Navbar />
      <main id="contenu">
        <Hero />
      </main>
      <Specialites />
      <Apropos />
      <Cabinet />
      <FAQ />
      <Contact />
      <Footer />
    </>
  );
}
