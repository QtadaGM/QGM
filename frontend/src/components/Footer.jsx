import React from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from './ui/button';
import { Separator } from './ui/separator';
import { 
  MapPin, 
  Phone, 
  Mail, 
  MessageSquare,
  ArrowUp
} from 'lucide-react';

export const Footer = () => {
  const { t } = useTranslation();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <img
              src="https://customer-assets.emergentagent.com/job_qtada-solutions/artifacts/oh0jucy4_logo%20%283%29.png"
              alt="QGM"
              className="h-12 w-auto mb-4"
            />
            <p className="text-gray-300 leading-relaxed">
              {t('footer.company')} - Your trusted partner in digital transformation and innovative technology solutions.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://instagram.com/qtadagm"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-gray-800 rounded-lg hover:bg-red-600 transition-colors"
              >
                <MessageSquare className="h-5 w-5" />
              </a>
              <a
                href="https://wa.me/97430476226"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-gray-800 rounded-lg hover:bg-green-600 transition-colors"
              >
                <MessageSquare className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold">Quick Links</h3>
            <nav className="space-y-2">
              {[
                { key: 'home', href: '#home' },
                { key: 'services', href: '#services' },
                { key: 'about', href: '#about' },
                { key: 'contact', href: '#contact' }
              ].map((item) => (
                <button
                  key={item.key}
                  onClick={() => scrollToSection(item.href)}
                  className="block text-gray-300 hover:text-red-400 transition-colors"
                >
                  {t(`nav.${item.key}`)}
                </button>
              ))}
            </nav>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold">Our Services</h3>
            <nav className="space-y-2">
              {[
                'Development',
                'Automation & AI',
                'Design',
                'IT Support',
                'Cybersecurity',
                'Business Development'
              ].map((service) => (
                <div key={service} className="text-gray-300">
                  {service}
                </div>
              ))}
            </nav>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold">Contact Information</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-red-400 mt-0.5" />
                <p className="text-gray-300 text-sm leading-relaxed">
                  8206 Louisiana BLVD Ste NE<br />
                  Albuquerque, NM 87113, US
                </p>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-red-400" />
                <p className="text-gray-300">+974 3047 6226</p>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-red-400" />
                <p className="text-gray-300">info@qtadagm.com</p>
              </div>
            </div>
            
            <div className="pt-4">
              <p className="text-sm text-gray-400">
                Registration #0008011861
              </p>
            </div>
          </div>
        </div>

        <Separator className="my-8 bg-gray-800" />

        <div className="flex flex-col sm:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © 2024 {t('footer.company')}. {t('footer.rights')}.
          </p>
          
          <Button
            onClick={scrollToTop}
            variant="ghost"
            size="sm"
            className="text-gray-400 hover:text-white hover:bg-gray-800 mt-4 sm:mt-0"
          >
            <ArrowUp className="h-4 w-4 mr-2" />
            Back to Top
          </Button>
        </div>
      </div>
    </footer>
  );
};