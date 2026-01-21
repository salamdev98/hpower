import { useEffect, useRef, useState } from 'react';
import { ArrowRight, X, ChevronLeft, ChevronRight } from 'lucide-react';

// Main products data
const products = [
  {
    image: 'public/screwandpiston.png',
    title: 'Air Compressors',
    description: 'Screw and piston air compressors for all industrial needs'
  },
  {
    image: 'public/pneumatic.png',
    title: 'Pneumatic Tools',
    description: 'Complete range of pneumatic tools and fittings'
  },
  {
    image: 'public/powertools.png',
    title: 'Power Tools',
    description: 'Battery and corded power tools for every application'
  },
  {
    image: 'public/concrete.png',
    title: 'Construction Equipment',
    description: 'Heavy-duty construction equipment and machinery'
  },
  {
    image: 'public/safety.png',
    title: 'Safety Products',
    description: 'Comprehensive safety gear and protective equipment'
  },
  {
    image: 'public/genandpumps.png',
    title: 'Generators & Pumps',
    description: 'Reliable power generators and water pumps'
  },
  {
    image: 'public/automotive.png',
    title: 'Automotive Equipment',
    description: 'Professional automotive service equipment'
  },
  {
    image: 'public/woodwork.png',
    title: 'Woodworking Tools',
    description: 'Complete woodworking solutions and consumables'
  }
];

// Sub-products data for each main product
const subProductsData = {
  'Air Compressors': {
    mainImage: '',
    subProducts: [
      {
        id: 1,
        name: 'Screw Air Compressor',
        description: 'High-efficiency rotary screw compressor for continuous operation',
        image: 'public/screwcompressor.png',
        features: ['Continuous duty', 'Energy efficient', 'Low maintenance', 'Quiet operation']
      },
      {
        id: 2,
        name: 'Piston Air Compressor',
        description: 'Reliable piston compressor for intermittent use',
        image: 'public/piston.png',
        features: ['Heavy-duty construction', 'Cost-effective', 'Easy maintenance', 'Portable options']
      },
      {
        id: 3,
        name: 'Oil Free Silent Compressor',
        description: 'Clean, quiet operation for sensitive environments',
        image: 'public/oilfree.png',
        features: ['100% oil-free air', 'Ultra-quiet', 'Medical grade', 'Low vibration']
      },
      {
        id: 4,
        name: 'Petrol & Diesel Compressor',
        description: 'Portable compressors for outdoor and remote locations',
        image: 'public/petrol.png',
        features: ['Portable design', 'Fuel efficient', 'All-terrain use', 'Robust construction']
      }
    ]
  },
  'Pneumatic Tools': {
    mainImage: '',
    subProducts: [
      {
        id: 1,
        name: 'Air Drill',
        description: 'Powerful pneumatic drill for industrial applications',
        image: 'public/airdrill.png',
        features: ['High torque', 'Variable speed', 'Reversible', 'Ergonomic design']
      },
      {
        id: 2,
        name: 'Air Orbital Sander',
        description: 'Smooth finishing with pneumatic orbital sander',
        image: 'public/Air-Orbital-Sander.png',
        features: ['Vibration-free', 'Dust collection', 'Variable orbit', 'Lightweight']
      },
      {
        id: 3,
        name: 'Rivet Gun',
        description: 'Heavy-duty pneumatic riveting tool',
        image: 'public/Rivet-Gun.png',
        features: ['High riveting force', 'Quick operation', 'Durable construction', 'Easy maintenance']
      },
      {
        id: 4,
        name: 'Fittings & Lubricants',
        description: 'Complete range of compressor accessories',
        image: 'public/Fittings-lubricants.png',
        features: ['Quality fittings', 'Air hoses', 'Quick couplers', 'Compressor oils']
      }
    ]
  },
  'Power Tools': {
    mainImage: '',
    subProducts: [
      {
        id: 1,
        name: 'Battery Drill',
        description: 'Cordless drill with long-lasting battery performance',
        image: 'public/batterdrill.png',
        features: ['Lithium-ion battery', 'Quick charging', 'LED work light', 'Multiple speeds']
      },
      {
        id: 2,
        name: 'Miter Saw',
        description: 'Precision cutting for angles and bevels',
        image: 'public/miter.png',
        features: ['Laser guide', 'Compound cuts', 'Dust collection', 'Adjustable fence']
      },
      {
        id: 3,
        name: 'Jig Saw',
        description: 'Versatile cutting tool for curved and straight cuts',
        image: 'public/jigsaw.png',
        features: ['Variable speed', 'Orbital action', 'Tool-free blade change', 'Bevel cutting']
      },
      {
        id: 4,
        name: 'Corded Drill',
        description: 'Powerful electric drill for heavy-duty applications',
        image: 'public/cordeddrill.png',
        features: ['Unlimited runtime', 'High power output', 'Reversible', 'Keyless chuck']
      }
    ]
  },
  'Construction Equipment': {
    mainImage: '',
    subProducts: [
      {
        id: 1,
        name: 'Concrete Mixer',
        description: 'Efficient mixing for concrete and mortar',
        image: 'public/mixer.png',
        features: ['Large capacity', 'Durable drum', 'Easy cleaning', 'Portable design']
      },
      {
        id: 2,
        name: 'Vibrator & Shaft',
        description: 'Concrete vibrators for air removal and compaction',
        image: 'public/vibrator.png',
        features: ['Variable frequency', 'Flexible shaft', 'Heavy-duty motor', 'Easy handling']
      }
    ]
  },
  'Safety Products': {
    mainImage: '',
    subProducts: [
      {
        id: 1,
        name: 'Safety Jacket',
        description: 'High-visibility safety jackets for work sites',
        image: 'public/jackets.png',
        features: ['Reflective strips', 'Breathable fabric', 'Multiple pockets', 'EN certified']
      },
      {
        id: 2,
        name: 'Safety Shoes',
        description: 'Protective footwear for industrial environments',
        image: 'public/shoes.png',
        features: ['Steel toe cap', 'Slip resistant', 'Oil resistant', 'Comfortable fit']
      },
      {
        id: 3,
        name: 'Helmet',
        description: 'Head protection helmets meeting safety standards',
        image: 'public/helmet.png',
        features: ['Impact resistant', 'Adjustable fit', 'Ventilation holes', 'Chin strap']
      },
      {
        id: 4,
        name: 'Workwear & Coverall',
        description: 'Complete range of pants, shirts, and coveralls',
        image: 'public/pant.png',
        features: ['Durable fabric', 'Multiple sizes', 'Flame retardant options', 'Comfortable fit']
      }
    ]
  },
  'Generators & Pumps': {
    mainImage: '',
    subProducts: [
      {
        id: 1,
        name: 'Generator',
        description: 'Reliable power generators for backup and remote use',
        image: 'public/generator.png',
        features: ['Multiple outputs', 'Fuel efficient', 'Low noise', 'Overload protection']
      },
      {
        id: 2,
        name: 'Petrol Water Pump',
        description: 'Portable water pumps for various applications',
        image: 'public/petrolpump.png',
        features: ['High flow rate', 'Self-priming', 'Easy start', 'Durable construction']
      },
      {
        id: 3,
        name: 'Petrol & Diesel Engine',
        description: 'Reliable engines for various equipment',
        image: 'public/petrolanddiesel.png',
        features: ['High power output', 'Fuel efficient', 'Easy maintenance', 'Long lifespan']
      },
      {
        id: 4,
        name: 'Compactor',
        description: 'Soil and asphalt compaction equipment',
        image: 'public/compactor.png',
        features: ['High compaction force', 'Easy operation', 'Durable build', 'Low vibration handle']
      }
    ]
  },
  'Automotive Equipment': {
    mainImage: '',
    subProducts: [
      {
        id: 1,
        name: '2 Post Lift',
        description: 'Professional two-post vehicle lift for workshops',
        image: 'public/twopost.png',
        features: ['High capacity', 'Asymmetric arms', 'Safety locks', 'Durable construction']
      },
      {
        id: 2,
        name: 'Washing Lift',
        description: 'Specialized lift for vehicle washing and detailing',
        image: 'public/washinglift.png',
        features: ['Corrosion resistant', 'Easy access', 'Safety features', 'Adjustable height']
      },
      {
        id: 3,
        name: 'Tyre Changer',
        description: 'Efficient tire changing machine for all vehicle types',
        image: 'public/tyrechanger.png',
        features: ['Semi-automatic', 'Bead breaker', 'Rim clamp', 'Easy operation']
      },
      {
        id: 4,
        name: 'Trolley Jack',
        description: 'Heavy-duty hydraulic trolley jack',
        image: 'public/trolleyjack.png',
        features: ['High lift capacity', 'Smooth operation', 'Safety valve', 'Durable wheels']
      }
    ]
  },
  'Woodworking Tools': {
    mainImage: '',
    subProducts: [
      {
        id: 1,
        name: 'Woodworking Machines',
        description: 'Professional woodworking machinery and equipment',
        image: 'public/woodmachines.png',
        features: ['Precision cutting', 'Heavy-duty build', 'Multiple functions', 'Safety features']
      },
      {
        id: 2,
        name: 'Saw Blades & Cutters',
        description: 'High-quality wood cutting blades and router bits',
        image: 'public/blades.png',
        features: ['Carbide tipped', 'Various sizes', 'Clean cuts', 'Long lasting']
      },
      {
        id: 3,
        name: 'Adhesives & Veneers',
        description: 'Wood adhesives and decorative veneers',
        image: 'public/adhesive.png',
        features: ['Strong bonding', 'Quick drying', 'Various finishes', 'Easy application']
      }
    ]
  }
};

interface SubProduct {
  id: number;
  name: string;
  description: string;
  image: string;
  features: string[];
}

interface ModalData {
  title: string;
  mainImage: string;
  subProducts: SubProduct[];
}

export default function Products() {
  const [visibleCards, setVisibleCards] = useState<number[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalData, setModalData] = useState<ModalData | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [hoveredSubProduct, setHoveredSubProduct] = useState<number | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const modalRef = useRef<HTMLDivElement>(null);

  // Check for mobile view
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    const observers = cardRefs.current.map((card, index) => {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              setVisibleCards((prev) => [...prev, index]);
            }, index * 100);
          }
        },
        { threshold: 0.1 }
      );

      if (card) observer.observe(card);
      return observer;
    });

    return () => {
      observers.forEach((observer) => observer.disconnect());
    };
  }, []);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isModalOpen) {
        closeModal();
      }
    };

    const handleClickOutside = (e: MouseEvent) => {
      if (modalRef.current && !modalRef.current.contains(e.target as Node) && isModalOpen) {
        closeModal();
      }
    };

    if (isModalOpen) {
      document.addEventListener('keydown', handleEscape);
      document.addEventListener('mousedown', handleClickOutside);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.removeEventListener('mousedown', handleClickOutside);
      document.body.style.overflow = 'unset';
    };
  }, [isModalOpen]);

  const openModal = (productTitle: string) => {
    const data = subProductsData[productTitle as keyof typeof subProductsData] || getDefaultSubProducts(productTitle);
    setModalData({
      title: productTitle,
      ...data
    });
    setCurrentImageIndex(0);
    setHoveredSubProduct(0);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setTimeout(() => {
      setModalData(null);
    }, 300);
  };

  const nextImage = () => {
    if (modalData) {
      setCurrentImageIndex((prev) => 
        prev === modalData.subProducts.length - 1 ? 0 : prev + 1
      );
    }
  };

  const prevImage = () => {
    if (modalData) {
      setCurrentImageIndex((prev) => 
        prev === 0 ? modalData.subProducts.length - 1 : prev - 1
      );
    }
  };

  const handleSubProductHover = (index: number) => {
    if (!isMobile) {
      setHoveredSubProduct(index);
      setCurrentImageIndex(index);
    }
  };

  const handleSubProductClick = (index: number) => {
    if (isMobile) {
      setCurrentImageIndex(index);
      setHoveredSubProduct(index);
    }
  };

  const getCurrentImage = () => {
    if (!modalData) return '';
    return hoveredSubProduct !== null 
      ? modalData.subProducts[hoveredSubProduct].image
      : modalData.subProducts[currentImageIndex].image;
  };

  return (
    <>
      <section id="products" ref={sectionRef} className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-800">Products</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Comprehensive range of industrial equipment for all your construction and material handling needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map((product, index) => (
              <div
                key={index}
                ref={(el) => (cardRefs.current[index] = el)}
                className={`group transition-all duration-700 ${
                  visibleCards.includes(index)
                    ? 'translate-y-0 opacity-100'
                    : 'translate-y-10 opacity-0'
                }`}
              >
                <div 
                  className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer"
                  onClick={() => openModal(product.title)}
                >
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.title}
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                      {product.title}
                    </h3>
                    <p className="text-gray-600 mb-4">{product.description}</p>
                    <button className="flex items-center text-blue-600 font-semibold group-hover:text-blue-800 transition-colors">
                      View Details
                      <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-2 transition-transform" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modal */}
      {isModalOpen && modalData && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          {/* Backdrop */}
          <div 
            className={`fixed inset-0 bg-black/70 transition-opacity duration-300 ${
              isModalOpen ? 'opacity-100' : 'opacity-0'
            }`}
            onClick={closeModal}
          />

          {/* Modal Container */}
          <div className="flex min-h-full items-center justify-center p-4">
            <div
              ref={modalRef}
              className={`relative w-full max-w-6xl bg-white rounded-2xl shadow-2xl overflow-hidden transform transition-all duration-300 ${
                isModalOpen ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
              }`}
            >
              {/* Close Button */}
              <button
                onClick={closeModal}
                className="absolute top-4 right-4 z-20 p-2 rounded-full bg-white/90 hover:bg-white shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-110"
              >
                <X className="w-6 h-6 text-gray-800" />
              </button>

              {/* Desktop Layout (lg and above) */}
              <div className="hidden lg:grid lg:grid-cols-2 h-[80vh] max-h-[800px]">
                {/* Image Section */}
                <div className="relative bg-gray-100 overflow-hidden">
                  <div className="relative h-full">
                    {/* Main Image with Animation */}
                    <div className="relative h-full overflow-hidden">
                      <img
                        src={getCurrentImage()}
                        alt={modalData.title}
                        className="absolute inset-0 w-full h-full object-cover transition-all duration-500 transform hover:scale-105"
                        key={currentImageIndex}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
                      
                      {/* Navigation Arrows */}
                      {/* <button
                        onClick={prevImage}
                        className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/80 hover:bg-white shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-110"
                      >
                        <ChevronLeft className="w-6 h-6 text-gray-800" />
                      </button>
                      <button
                        onClick={nextImage}
                        className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/80 hover:bg-white shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-110"
                      >
                        <ChevronRight className="w-6 h-6 text-gray-800" />
                      </button> */}

                      {/* Image Counter */}
                      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-4 py-2 bg-white/90 backdrop-blur-sm rounded-full shadow-lg">
                        <span className="text-sm font-semibold text-gray-800">
                          {currentImageIndex + 1} / {modalData.subProducts.length}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Content Section - Desktop */}
                <div className="p-8 lg:p-12 overflow-y-auto">
                  <div className="mb-8">
                    <h2 className="text-4xl font-bold text-gray-900 mb-3">
                      {modalData.title}
                    </h2>
                    <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-blue-800 rounded-full mb-4" />
                    <p className="text-lg text-gray-600">
                      Explore our range of {modalData.title.toLowerCase()}
                    </p>
                  </div>

                  {/* Sub-products List - Desktop */}
                  <div className="space-y-6">
                    {modalData.subProducts.map((subProduct, index) => (
                      <div
                        key={subProduct.id}
                        onMouseEnter={() => handleSubProductHover(index)}
                        onMouseLeave={() => setHoveredSubProduct(null)}
                        className={`group p-6 rounded-xl border-2 transition-all duration-300 cursor-pointer transform hover:-translate-y-1 ${
                          hoveredSubProduct === index || currentImageIndex === index
                            ? 'border-blue-500 bg-blue-50/50 shadow-lg'
                            : 'border-gray-200 hover:border-blue-300'
                        }`}
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                                {subProduct.name}
                              </h3>
                              <span className={`px-3 py-1 text-xs font-semibold rounded-full transition-all duration-300 ${
                                hoveredSubProduct === index || currentImageIndex === index
                                  ? 'bg-blue-100 text-blue-700'
                                  : 'bg-gray-100 text-gray-600'
                              }`}>
                                Model {subProduct.id}
                              </span>
                            </div>
                            <p className="text-gray-600 mb-3">
                              {subProduct.description}
                            </p>
                            
                            {/* Features */}
                            <div className="flex flex-wrap gap-2">
                              {subProduct.features.map((feature, idx) => (
                                <span
                                  key={idx}
                                  className={`px-3 py-1 text-sm rounded-full transition-all duration-300 ${
                                    hoveredSubProduct === index || currentImageIndex === index
                                      ? 'bg-blue-600 text-white'
                                      : 'bg-gray-100 text-gray-700'
                                  }`}
                                >
                                  {feature}
                                </span>
                              ))}
                            </div>
                          </div>
                          
                          {/* Indicator */}
                          <div className={`ml-4 w-3 h-3 rounded-full transition-all duration-300 ${
                            hoveredSubProduct === index || currentImageIndex === index
                              ? 'bg-blue-600 scale-125'
                              : 'bg-gray-300 group-hover:bg-blue-400'
                          }`} />
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="mt-12 pt-8 border-t border-gray-200">
                    <div className="flex flex-wrap gap-4">
                      <button className="px-8 py-3 bg-gradient-to-r from-blue-600 to-blue-800 text-white font-semibold rounded-full hover:shadow-xl hover:scale-105 transition-all duration-300 transform">
                        Request Quote
                      </button>
                      <button className="px-8 py-3 border-2 border-blue-600 text-blue-600 font-semibold rounded-full hover:bg-blue-50 hover:border-blue-700 hover:scale-105 transition-all duration-300 transform">
                        Download Brochure
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Mobile Layout (below lg) */}
              <div className="lg:hidden max-h-[90vh] overflow-y-auto">
                <div className="p-6">
                  {/* Header */}
                  <div className="mb-6">
                    <h2 className="text-3xl font-bold text-gray-900 mb-3">
                      {modalData.title}
                    </h2>
                    <div className="w-16 h-1 bg-gradient-to-r from-blue-600 to-blue-800 rounded-full mb-4" />
                    <p className="text-lg text-gray-600">
                      Explore our range of {modalData.title.toLowerCase()}
                    </p>
                  </div>

                  {/* Image Slider for Mobile */}
                  <div className="mb-8">
                    <div className="relative h-64 md:h-80 rounded-xl overflow-hidden shadow-lg mb-4">
                      <img
                        src={getCurrentImage()}
                        alt={modalData.title}
                        className="w-full h-full object-cover transition-all duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
                      
                      {/* Navigation Arrows for Mobile */}
                      {/* <button
                        onClick={prevImage}
                        className="absolute left-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/80 hover:bg-white shadow-lg transition-all duration-200"
                      >
                        <ChevronLeft className="w-5 h-5 text-gray-800" />
                      </button>
                      <button
                        onClick={nextImage}
                        className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/80 hover:bg-white shadow-lg transition-all duration-200"
                      >
                        <ChevronRight className="w-5 h-5 text-gray-800" />
                      </button> */}

                      {/* Image Counter for Mobile */}
                      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full shadow">
                        <span className="text-xs font-semibold text-gray-800">
                          {currentImageIndex + 1} / {modalData.subProducts.length}
                        </span>
                      </div>
                    </div>

                    {/* Image Dots Indicator */}
                    <div className="flex justify-center space-x-2">
                      {modalData.subProducts.map((_, index) => (
                        <button
                          key={index}
                          onClick={() => {
                            setCurrentImageIndex(index);
                            setHoveredSubProduct(index);
                          }}
                          className={`w-2 h-2 rounded-full transition-all duration-300 ${
                            currentImageIndex === index
                              ? 'bg-blue-600 scale-125'
                              : 'bg-gray-300 hover:bg-blue-400'
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Sub-products List - Mobile with Images */}
                  <div className="space-y-6 mb-8">
                    <h3 className="text-xl font-bold text-gray-900 mb-4">Available Models</h3>
                    
                    {modalData.subProducts.map((subProduct, index) => (
                      <div
                        key={subProduct.id}
                        onClick={() => handleSubProductClick(index)}
                        className={`group relative overflow-hidden rounded-xl border-2 transition-all duration-300 transform active:scale-[0.99] ${
                          currentImageIndex === index
                            ? 'border-blue-500 bg-blue-50/50 shadow-lg'
                            : 'border-gray-200 active:border-blue-300'
                        }`}
                      >
                        {/* Card with Image on Mobile */}
                        <div className="flex flex-col md:flex-row">
                          {/* Image Section */}
                          <div className="relative h-48 md:h-auto md:w-1/3 overflow-hidden">
                            <img
                              src={subProduct.image}
                              alt={subProduct.name}
                              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                            <div className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                              currentImageIndex === index
                                ? 'bg-blue-600 text-white'
                                : 'bg-white/90 text-gray-700'
                            }`}>
                              {subProduct.id}
                            </div>
                          </div>

                          {/* Content Section */}
                          <div className="p-5 md:w-2/3">
                            <div className="flex items-start justify-between mb-3">
                              <div>
                                <h3 className="text-lg font-bold text-gray-900 mb-1 group-active:text-blue-600 transition-colors">
                                  {subProduct.name}
                                </h3>
                                <p className="text-sm text-gray-600 mb-3">
                                  {subProduct.description}
                                </p>
                              </div>
                              
                              {/* Mobile Indicator */}
                              <div className={`ml-3 w-3 h-3 rounded-full transition-all duration-300 ${
                                currentImageIndex === index
                                  ? 'bg-blue-600 scale-125'
                                  : 'bg-gray-300'
                              }`} />
                            </div>
                            
                            {/* Features - Mobile optimized */}
                            <div className="flex flex-wrap gap-1.5">
                              {subProduct.features.map((feature, idx) => (
                                <span
                                  key={idx}
                                  className={`px-2.5 py-1 text-xs rounded-full transition-all duration-300 ${
                                    currentImageIndex === index
                                      ? 'bg-blue-600 text-white'
                                      : 'bg-gray-100 text-gray-700'
                                  }`}
                                >
                                  {feature}
                                </span>
                              ))}
                            </div>

                            {/* View Button for Mobile */}
                            <button className={`mt-4 w-full py-2 rounded-lg font-medium transition-all duration-300 ${
                              currentImageIndex === index
                                ? 'bg-blue-600 text-white'
                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                            }`}>
                              {currentImageIndex === index ? 'Currently Viewing' : 'View This Model'}
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Action Buttons for Mobile */}
                  <div className="sticky bottom-0 bg-white pt-4 pb-6 border-t border-gray-200">
                    <div className="flex flex-col space-y-3">
                      <button className="w-full py-3 bg-gradient-to-r from-blue-600 to-blue-800 text-white font-semibold rounded-lg active:scale-[0.98] transition-all duration-300">
                        Request Quote
                      </button>
                      <button className="w-full py-3 border-2 border-blue-600 text-blue-600 font-semibold rounded-lg active:scale-[0.98] transition-all duration-300">
                        Download Brochure
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Gradient */}
              <div className="absolute bottom-0 left-0 right-0 h-2 bg-gradient-to-r from-blue-600 to-blue-800" />
            </div>
          </div>
        </div>
      )}
    </>
  );
}