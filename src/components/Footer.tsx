import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-blue-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <img 
                src="/logo.png" 
                alt="High Power Building Materials Trading LLC" 
                className="h-12 w-auto object-contain"
              />
              <div className="flex flex-col leading-none">
                <h3 className="text-xl font-bold tracking-[0.15em]">
                  HIGH POWER
                </h3>
                <p className="text-xs tracking-[0em] -mt-[8px] text-gray-300">
                  Building Materials Trading LLC
                </p>
              </div>
            </div>
            <p className="text-gray-300 text-sm mb-4">
              Your trusted partner for industrial machinery sales, service, and maintenance across the region.
            </p>
            <div className="flex space-x-3">
              {[
                { Icon: Facebook, href: '#' },
                { Icon: Twitter, href: '#' },
                { Icon: Instagram, href: '#' },
                { Icon: Linkedin, href: '#' }
              ].map(({ Icon, href }, index) => (
                <a
                  key={index}
                  href={href}
                  className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-gradient-to-br hover:from-blue-500 hover:to-red-500 transition-all transform hover:scale-110"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4">Quick Links</h4>
            <nav className="space-y-2">
              {['home', 'products', 'services', 'about', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className="block text-gray-300 hover:text-white capitalize transition-colors hover:translate-x-1 transform duration-200"
                >
                  {item}
                </button>
              ))}
            </nav>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4">Our Services</h4>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li className="hover:text-white transition-colors">Equipment Sales</li>
              <li className="hover:text-white transition-colors">Machinery Repair</li>
              <li className="hover:text-white transition-colors">Maintenance Programs</li>
              <li className="hover:text-white transition-colors">Spare Parts</li>
              <li className="hover:text-white transition-colors">On-Site Service</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4">Contact Info</h4>
            <div className="space-y-3 text-sm">
              <div className="flex items-start">
                <MapPin className="w-5 h-5 text-blue-400 mr-2 flex-shrink-0" />
                <span className="text-gray-300">123 Industrial Avenue, Equipment District, City 12345</span>
              </div>
              <div className="flex items-center">
                <Phone className="w-5 h-5 text-blue-400 mr-2 flex-shrink-0" />
                <span className="text-gray-300">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center">
                <Mail className="w-5 h-5 text-blue-400 mr-2 flex-shrink-0" />
                <span className="text-gray-300">info@heavyequip.com</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 text-center">
          <p className="text-gray-300 text-sm">
            &copy; {new Date().getFullYear()} HeavyEquip Industrial Solutions. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
