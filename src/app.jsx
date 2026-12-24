import { lazy, Suspense } from "react";
import SplashScreen from "./components/SplashScreen";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import SectionSkeleton from "./components/SectionSkeleton";

const Specialites = lazy(() => import("./components/Specialites"));
const Apropos = lazy(() => import("./components/Apropos"));
const Cabinet = lazy(() => import("./components/Cabinet"));
const FAQ = lazy(() => import("./components/FAQ"));
const Contact = lazy(() => import("./components/Contact"));
const Footer = lazy(() => import("./components/Footer"));

export default function App() {
  return (
    <>
      <SplashScreen />
      <Navbar />
      <main>
        <Hero />
        <Suspense fallback={<SectionSkeleton />}>
          <Specialites />
          <Apropos />
          <Cabinet />
          <FAQ />
          <Contact />
        </Suspense>
      </main>
      <Suspense fallback={null}>
        <Footer />
      </Suspense>
    </>
  );
}
