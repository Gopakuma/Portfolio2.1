// src/App.jsx
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import QuickLinks from "./components/QuickLinks";
import Experience from "./components/Experience";
import SelectedWork from "./components/SelectedWork";
import CTA from "./components/CTA";
import Footer from "./components/Footer";
import About from "./components/About";

export default function App() {
  return (
    <div className="min-h-screen bg-bg text-white pb-20">
      <Navbar />
      <Hero />
      <QuickLinks />
      <About />
      <Experience />
      <SelectedWork />
      <CTA />
      <Footer />
    </div>
  );
}