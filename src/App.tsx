import Header from './components/Header';
import Hero from './components/Hero';
import ImageSlider from './components/ImageSlider';
import Products from './components/Products';
import Services from './components/Services';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import StickyButtons from './components/StickyButtons';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero />
      <ImageSlider />
      <Products />
      <Services />
      <About />
      <Contact />
      <Footer />
      <StickyButtons />
    </div>
  );
}

export default App;
