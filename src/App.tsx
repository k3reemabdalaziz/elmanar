import { useState, useEffect } from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import AboutHistory from './components/AboutHistory';
import ServicesGrid from './components/ServicesGrid';
import CoverageMap from './components/CoverageMap';
import BookingWizard from './components/BookingWizard';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import LegalModals from './components/LegalModals';
import { Calendar, Phone, Activity, ShieldCheck, ArrowRight, Lock } from 'lucide-react';

export default function App() {
  const [selectedServiceId, setSelectedServiceId] = useState<string>('home-nursing');
  const [isSeniorMode, setIsSeniorMode] = useState<boolean>(false);
  const [isHighContrast, setIsHighContrast] = useState<boolean>(false);
  const [currentHash, setCurrentHash] = useState<string>(() => window.location.hash);
  const [currentPath, setCurrentPath] = useState<string>(() => window.location.pathname);
  const [isLegalOpen, setIsLegalOpen] = useState<boolean>(false);
  const [legalTab, setLegalTab] = useState<'privacy' | 'terms' | 'charter' | 'contact'>('privacy');

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentHash(window.location.hash);
      setCurrentPath(window.location.pathname);
      window.scrollTo({ top: 0, behavior: 'instant' as any });
    };

    const handlePopState = () => {
      setCurrentHash(window.location.hash);
      setCurrentPath(window.location.pathname);
      window.scrollTo({ top: 0, behavior: 'instant' as any });
    };

    window.addEventListener('hashchange', handleHashChange);
    window.addEventListener('popstate', handlePopState);
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectService = (serviceId: string) => {
    setSelectedServiceId(serviceId);
    scrollToSection('booking-section');
  };

  const handleOpenBooking = () => {
    scrollToSection('booking-section');
  };

  return (
    <div className={`min-h-screen w-full overflow-x-hidden bg-[#fafbff] text-slate-900 select-none selection:bg-[#007A78] selection:text-white transition-all duration-300 ${
      isSeniorMode ? 'senior-mode' : ''
    } ${
      isHighContrast ? 'high-contrast-mode' : ''
    }`}>
      
      <>
        {/* Dynamic Header Navigation with premium elderly helper controls */}
        <Navigation 
          onOpenBooking={handleOpenBooking} 
          isSeniorMode={isSeniorMode}
          setIsSeniorMode={setIsSeniorMode}
          isHighContrast={isHighContrast}
          setIsHighContrast={setIsHighContrast}
        />

        {/* Main Sections */}
        <main>
          
          {/* Hero Presentation */}
          <Hero onOpenBooking={handleOpenBooking} />

          {/* Accredited Story & Statistics */}
          <AboutHistory />

          {/* Specialized Services Grid */}
          <ServicesGrid onSelectService={handleSelectService} />

          {/* Interactive Egypt Travel Pin Map */}
          <CoverageMap />

          {/* Immersive Reservation Booking Section */}
          <section id="booking-section" className="py-20 md:py-28 bg-[#fafbff] relative overflow-hidden scroll-mt-16">
            <div className="absolute top-[30%] right-[-10%] w-[450px] h-[450px] rounded-full bg-teal-50/40 blur-3xl -z-10" />
            
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              
              {/* Header section identical to the screenshot style */}
              <div className="text-center max-w-2xl mx-auto mb-14 text-right sm:text-center">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-50 text-[#007A78] text-xs font-bold mb-3">
                  <Calendar className="h-4 w-4" />
                  <span>حجز سريع ومؤكد</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">ابدأ رحلة الاستشفاء والتعافي من منزلك</h2>
                <p className="text-sm sm:text-base text-slate-500 mt-3 max-w-xl mx-auto leading-relaxed">
                  حدد الرعاية المطلوبة وعيّن الموعد الملائم لبيتك، وسيتواصل معك طبيبنا المشرف لمراجعة ملف الحالة المرضية فوراً.
                </p>
              </div>

              {/* Core Booking Wizard */}
              <BookingWizard preselectedServiceId={selectedServiceId} />

            </div>
          </section>

          {/* Empathetic client Reviews */}
          <Testimonials />

          {/* Frequently Asked Questions */}
          <FAQ />

          {/* Direct Phone & Inquiry contact */}
          <ContactSection />

        </main>

        {/* Footer copyright & credentials */}
        <Footer onOpenLegal={(tab) => {
          setLegalTab(tab);
          setIsLegalOpen(true);
        }} />

        {/* Floating Interactive Legal/Privacy Dialogs */}
        <LegalModals 
          isOpen={isLegalOpen} 
          activeTab={legalTab} 
          setActiveTab={setLegalTab} 
          onClose={() => setIsLegalOpen(false)} 
        />

        {/* Mobile Floating Hotline Widget representing extreme craft */}
        <div className="fixed bottom-6 right-6 z-40 sm:hidden">
          <a
            href="tel:01095202588"
            className="h-14 w-14 rounded-full bg-[#007A78] hover:bg-[#005e5d] text-white flex items-center justify-center shadow-xl shadow-teal-900/35 transition-transform active:scale-95 duration-150 animate-bounce-subtle"
            title="اتصل بالخط الساخن"
          >
            <Phone className="h-6 w-6" />
          </a>
        </div>
      </>
    </div>
  );
}
