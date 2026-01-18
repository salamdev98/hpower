import { useEffect, useRef, useState } from 'react';
import { Wrench, Settings, Truck, CheckCircle, Package, Clock } from 'lucide-react';

const services = [
  {
    icon: Wrench,
    title: 'Heavy Machinery Repair',
    description: 'Expert repair services for all types of industrial equipment'
  },
  {
    icon: Settings,
    title: 'Engine Diagnostics',
    description: 'Advanced diagnostic tools for accurate problem identification'
  },
  {
    icon: Clock,
    title: 'Hydraulic System Maintenance',
    description: 'Complete hydraulic system inspection and maintenance'
  },
  {
    icon: Truck,
    title: 'On-Site Service Team',
    description: 'Mobile service units ready to assist at your location'
  },
  {
    icon: Package,
    title: 'Genuine Spare Parts',
    description: 'Original manufacturer parts for optimal performance'
  },
  {
    icon: CheckCircle,
    title: 'Preventive Maintenance',
    description: 'Scheduled maintenance programs to prevent breakdowns'
  }
];

export default function Services() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="services" ref={sectionRef} className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div
            className={`transition-all duration-1000 ${
              isVisible ? 'translate-x-0 opacity-100' : '-translate-x-10 opacity-0'
            }`}
          >
            <img
              src="https://images.pexels.com/photos/159358/construction-site-build-construction-work-159358.jpeg"
              alt="Service Workshop"
              className="rounded-2xl shadow-2xl"
            />
          </div>
          <div
            className={`transition-all duration-1000 delay-300 ${
              isVisible ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'
            }`}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Repair & <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-800">Maintenance</span> Services
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              Keep your equipment running at peak performance with our comprehensive maintenance and repair services. Our certified technicians ensure minimal downtime and maximum productivity.
            </p>
            <div className="space-y-4 mb-8">
              {[
                'Certified technicians with 15+ years experience',
                '24/7 emergency repair services',
                'Comprehensive warranty on all repairs',
                'Quick turnaround time guaranteed'
              ].map((item, index) => (
                <div
                  key={index}
                  className={`flex items-start transition-all duration-500 ${
                    isVisible ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'
                  }`}
                  style={{ transitionDelay: `${(index + 1) * 200}ms` }}
                >
                  <CheckCircle className="w-6 h-6 text-green-600 mr-3 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">{item}</span>
                </div>
              ))}
            </div>
            <button
              onClick={scrollToContact}
              className="px-8 py-4 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-lg font-semibold hover:from-red-700 hover:to-red-800 transition-all transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              Book a Service
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className={`bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 ${
                  isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg flex items-center justify-center mb-6 transform group-hover:scale-110 transition-transform">
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600">{service.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
