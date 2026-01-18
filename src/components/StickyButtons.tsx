import { useEffect, useState } from 'react';
import { MessageCircle, Phone } from 'lucide-react';

export default function StickyButtons() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleWhatsApp = () => {
    window.open('https://wa.me/15551234567', '_blank');
  };

  const handleCall = () => {
    window.location.href = 'tel:+15551234567';
  };

  return (
    <div
      className={`fixed bottom-6 right-6 z-50 flex flex-col space-y-4 transition-all duration-500 ${
        isVisible ? 'translate-x-0 opacity-100' : 'translate-x-20 opacity-0'
      }`}
    >
      <button
        onClick={handleWhatsApp}
        className="group relative w-14 h-14 bg-green-500 hover:bg-green-600 rounded-full shadow-lg hover:shadow-2xl transition-all transform hover:scale-110 flex items-center justify-center animate-pulse-slow"
      >
        <MessageCircle className="w-7 h-7 text-white" />
        <span className="absolute right-16 top-1/2 -translate-y-1/2 bg-gray-900 text-white px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
          WhatsApp Us
        </span>
      </button>

      <button
        onClick={handleCall}
        className="group relative w-14 h-14 bg-gradient-to-br from-blue-600 to-red-600 hover:from-blue-700 hover:to-red-700 rounded-full shadow-lg hover:shadow-2xl transition-all transform hover:scale-110 flex items-center justify-center animate-bounce-slow"
      >
        <Phone className="w-7 h-7 text-white" />
        <span className="absolute right-16 top-1/2 -translate-y-1/2 bg-gray-900 text-white px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
          Call Now
        </span>
      </button>

      <style>{`
        @keyframes pulse-slow {
          0%, 100% {
            transform: scale(1);
            box-shadow: 0 0 0 0 rgba(34, 197, 94, 0.7);
          }
          50% {
            transform: scale(1.05);
            box-shadow: 0 0 0 10px rgba(34, 197, 94, 0);
          }
        }
        .animate-pulse-slow {
          animation: pulse-slow 2s ease-in-out infinite;
        }

        @keyframes bounce-slow {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-5px);
          }
        }
        .animate-bounce-slow {
          animation: bounce-slow 2s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
