import { useState, useEffect } from 'react';
import { Phone, Menu, X, ZoomIn, Eye, Calendar } from 'lucide-react';
import logoImg from '../assets/images/logo.png';

interface NavigationProps {
  onOpenBooking: () => void;
  isSeniorMode: boolean;
  setIsSeniorMode: (val: boolean) => void;
  isHighContrast: boolean;
  setIsHighContrast: (val: boolean) => void;
}

export default function Navigation({ 
  onOpenBooking, 
  isSeniorMode, 
  setIsSeniorMode, 
  isHighContrast, 
  setIsHighContrast 
}: NavigationProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'الرئيسية', href: '/' },
    { name: 'خدماتنا', href: '#services' },
    { name: 'لماذا تختارنا؟', href: '#why-choose-us' },
    { name: 'عن المنار والموثوقية', href: '#about' },
    { name: 'مناطق التغطية بمصر', href: '#map' },
    { name: 'آراء العملاء', href: '#testimonials' },
    { name: 'الأسئلة الشائعة', href: '#faqs' },
    { name: 'اتصل بنا', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-305 ${
      scrolled 
        ? 'bg-white/95 backdrop-blur-md shadow-md border-b border-teal-100/50 py-1.5' 
        : 'bg-white/95 backdrop-blur-md lg:bg-transparent py-2.5 sm:py-3 lg:py-4'
    }`}>
      
      {/* Prime Accessibility Bar for seniors */}
      <div className="bg-slate-900 border-b border-slate-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-1.5 flex items-center justify-between gap-2 text-right">
          
          <div className="flex items-center gap-2">
            <span className="text-[10px] sm:text-xs font-bold text-teal-400">
              المنار للخدمات الطبية المنزلية - رعاية صحية وتمريض متكامل بمصر 👵👴
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {/* Senior Font Magnify button */}
            <button
              onClick={() => setIsSeniorMode(!isSeniorMode)}
              className={`px-3 py-1 rounded-lg text-[10px] sm:text-xs font-bold transition-all flex items-center gap-1 cursor-pointer select-none ${
                isSeniorMode 
                  ? 'bg-[#007A78] text-white border border-teal-400' 
                  : 'bg-white/10 hover:bg-white/20 text-slate-300'
              }`}
              title="تكبير حجم الكلمات لسهولة القراءة"
              id="senior-toggle-btn"
            >
              <ZoomIn className="h-3 w-3" />
              <span>{isSeniorMode ? 'خط طبيعي' : 'تكبير الخط'}</span>
            </button>
            

          </div>

        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-1.5 sm:mt-2.5">
        <div className="flex items-center justify-between">
          
          {/* Logo Section */}
          <a href="#" className="flex items-center gap-2.5">
            <img 
              src={logoImg} 
              alt="شعار المنار الطبية" 
              className="h-11 w-11 rounded-xl object-cover shadow-xs bg-white border border-teal-100"
              referrerPolicy="no-referrer"
            />
            <div>
              <span className="block text-xl font-black text-slate-900 tracking-tight leading-tight">المنار للخدمات الطبية المنزلية</span>
              <span className="block text-[10px] text-teal-600 font-bold tracking-wide">الرعاية والتمريض المنزلي بمصر</span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => {
                  if (link.href.startsWith('/')) {
                    e.preventDefault();
                    window.history.pushState({}, '', link.href);
                    window.dispatchEvent(new Event('popstate'));
                  }
                }}
                className="text-[13.5px] font-bold text-slate-655 hover:text-teal-600 transition-colors focus:outline-none focus:text-teal-605"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Call / Action Section */}
          <div className="hidden sm:flex items-center gap-3">
            <a 
              href="tel:01095202588" 
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-teal-50 text-teal-700 hover:bg-teal-100 transition-colors font-bold text-sm"
              id="phone-link-nav"
            >
              <Phone className="h-4 w-4" />
              <span>01095202588</span>
            </a>
            
            <button
              onClick={onOpenBooking}
              className="px-5 py-2.5 rounded-xl bg-[#007A78] hover:bg-[#005e5d] text-white font-bold text-sm shadow-md hover:shadow-lg transition-all active:scale-[0.98] flex items-center gap-1.5 cursor-pointer"
              id="book-now-btn-nav"
            >
              <Calendar className="h-4 w-4" />
              <span>احجز الآن</span>
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center lg:hidden gap-2">
            <a 
              href="tel:01095202588" 
              className="p-2.5 rounded-xl bg-teal-50/70 text-teal-700"
              title="اتصل بنا"
            >
              <Phone className="h-4.5 w-4.5" />
            </a>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-xl text-slate-600 hover:bg-slate-100 transition-colors focus:outline-none cursor-pointer"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-white border-b border-slate-100 animate-in fade-in slide-in-from-top duration-200">
          <div className="px-4 pt-2 pb-6 space-y-1.5">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => {
                  setIsOpen(false);
                  if (link.href.startsWith('/')) {
                    e.preventDefault();
                    window.history.pushState({}, '', link.href);
                    window.dispatchEvent(new Event('popstate'));
                  }
                }}
                className="block px-3 py-2.5 rounded-xl text-sm font-bold text-slate-700 hover:bg-teal-50 hover:text-teal-600 transition-colors"
               >
                {link.name}
              </a>
            ))}
            <div className="pt-4 border-t border-slate-100 flex flex-col gap-3">
              <a 
                href="tel:01095202588" 
                className="flex items-center justify-center gap-2 py-3 rounded-xl bg-teal-50 text-teal-700 font-bold text-center"
              >
                <Phone className="h-4.5 w-4.5" />
                <span>اتصل بنا: 01095202588</span>
              </a>
              <button
                onClick={() => {
                  setIsOpen(false);
                  onOpenBooking();
                }}
                className="w-full py-3.5 rounded-xl bg-[#007A78] text-white font-bold text-center flex items-center justify-center gap-2 cursor-pointer shadow-md"
              >
                <Calendar className="h-5 w-5" />
                <span>احجز موعد رعاية بالمنزل</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
