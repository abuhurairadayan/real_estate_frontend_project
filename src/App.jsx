import './index.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Categories from './components/Categories';
import FeaturedListings from './components/FeaturedListings';
import Services from './components/Services';
import HomeLoan from './components/HomeLoan';
import Neighborhoods from './components/Neighborhoods';
import OpenHouses from './components/OpenHouses';
import WorkTogether from './components/WorkTogether';
import SellingRenting from './components/SellingRenting';
import BlogSection from './components/BlogSection';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <Categories />
      <FeaturedListings />
      <Services />
      <HomeLoan />
      <Neighborhoods />
      <OpenHouses />
      <WorkTogether />
      <SellingRenting />
      <BlogSection />
      <Testimonials />
      <Footer />
    </div>
  );
}
