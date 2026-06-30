import { useEffect, useState } from "react";

import BackgroundEffects from "./components/BackgroundEffects";
import Loader from "./components/Loader";
import MouseGlow from "./components/MouseGlow";
import Navbar from "./components/Navbar";
import ScrollProgress from "./components/ScrollProgress";

import Hero from "./sections/Hero";
import Features from "./sections/Features";
import About from "./sections/About";
import ChatSection from "./sections/ChatSection";
import Footer from "./sections/Footer";

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-bg text-white">
      <BackgroundEffects />
      <ScrollProgress />
      <MouseGlow />
      <Navbar />

      <main>
        <Hero />
        <Features />
        <About />
        <ChatSection />
        <Footer />
      </main>
    </div>
  );
}
