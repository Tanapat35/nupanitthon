import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import QuickLinks from "./components/QuickLinks";
import NewsSection from "./components/NewsSection";
import Departments from "./components/Departments";
import Footer from "./components/Footer";


export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <QuickLinks />
      <NewsSection />
      <Departments />
      <Footer />
    </main>
  );
}