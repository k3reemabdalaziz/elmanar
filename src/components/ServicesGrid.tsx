import { useState } from 'react';
import { HEALTH_SERVICES } from '../data';
import { Service } from '../types';
import { Stethoscope, UserCheck, Activity, Droplets, HeartHandshake, Award, Info, X, Calendar, ChevronRight, Sparkles, Check, Microscope } from 'lucide-react';

interface ServicesGridProps {
  onSelectService: (serviceId: string) => void;
}

export default function ServicesGrid({ onSelectService }: ServicesGridProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeDetailService, setActiveDetailService] = useState<Service | null>(null);

  const categories = [
    { id: 'all', name: 'جميع الخدمات الطبية بالمنزل 🏥' },
    { id: 'nursing', name: 'تمريض منزلي ومحاليل 🩺' },
    { id: 'home_care', name: 'رعاية كبار السن والأم والطفل 👵' },
    { id: 'medical', name: 'كشف طبيب وتجهيز عناية مركزة 🏥' },
    { id: 'rehab', name: 'علاج طبيعي ونقاهة بعد العمليات 🏅' },
    { id: 'lab', name: 'تحاليل طبية منزلية وفحص عينات 🔬' }
  ];

  const filteredServices = selectedCategory === 'all' 
    ? HEALTH_SERVICES 
    : HEALTH_SERVICES.filter(s => s.category === selectedCategory);

  // Helper to render beautiful visual icons
  const renderIcon = (iconName: string, className: string = "h-7 w-7") => {
    switch (iconName) {
      case 'Stethoscope': return <Stethoscope className={className} />;
      case 'UserCheck': return <UserCheck className={className} />;
      case 'Activity': return <Activity className={className} />;
      case 'Droplets': return <Droplets className={className} />;
      case 'HeartHandshake': return <HeartHandshake className={className} />;
      case 'Award': return <Award className={className} />;
      case 'Microscope': return <Microscope className={className} />;
      default: return <Stethoscope className={className} />;
    }
  };

  return (
    <section id="services" className="py-20 md:py-28 bg-[#f8fafc] relative border-t border-slate-100">
      
      {/* Absolute decorative backdrops in soft greens/teals */}
      <div className="absolute top-[10%] right-0 w-[500px] h-[500px] rounded-full bg-emerald-500/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-[10%] left-0 w-[450px] h-[450px] rounded-full bg-teal-500/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Luxury Reassuring Medical Header styling */}
        <div className="text-center max-w-4xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-teal-50 text-teal-700 border border-teal-100">
            <Sparkles className="h-4 w-4 text-teal-500 fill-teal-100" />
            <span className="text-xs sm:text-sm font-bold tracking-wide">المنار للخدمات الطبية المنزلية - رعاية طبية متكاملة بضمان معايير الجودة</span>
          </div>
          <h2 className="text-3xl sm:text-4.5xl lg:text-5xl font-extrabold text-[#007A78] leading-[1.35] sm:leading-relaxed">
            خدمات <span className="box-decoration-clone bg-teal-50 text-[#007A78] border-b-4 border-[#007A78] px-2 py-0.5 rounded-lg">الرعاية الصحية والتمريض المنزلي</span> بجميع التخصصات
          </h2>
          <p className="text-sm sm:text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed">
            المنار للخدمات الطبية لا ترسل مجرد مقدم خدمة، بل نُعزز راحتكم وراحت أحبائكم بـ <span className="text-teal-700 font-bold underline">ممرضين، أطباء زائرين ومرافقين متخصصين</span> يبثون الأمان والاستقرار والنقاء داخل منازلكم في مصر.
          </p>
        </div>

        {/* Clean, responsive category filters */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-16 pb-2 max-w-5xl mx-auto">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-5 py-3 rounded-2xl text-xs sm:text-sm font-bold transition-all duration-300 cursor-pointer shadow-sm border ${
                selectedCategory === cat.id
                  ? 'bg-[#007A78] text-white border-[#007A78] shadow-md transform scale-102'
                  : 'bg-white text-slate-700 hover:text-[#007A78] hover:border-teal-300 border-slate-200 hover:bg-slate-50'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Dynamic & Organized Medical Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map((service) => (
            <div
              key={service.id}
              className="group bg-white rounded-3xl p-8 border border-slate-100 shadow-sm hover:border-teal-300 hover:shadow-xl transition-all duration-300 flex flex-col justify-between relative overflow-hidden"
              id={`service-card-${service.id}`}
            >
              <div className="absolute top-0 right-0 h-1.5 w-full bg-[#007A78]" />
              
              <div>
                
                {/* Header Icon, Badges */}
                <div className="flex items-center justify-between mb-6">
                  <div className="h-16 w-16 rounded-2xl bg-teal-50 group-hover:bg-[#007A78] text-teal-700 group-hover:text-white flex items-center justify-center transition-all duration-300 shrink-0 shadow-sm">
                    {renderIcon(service.icon, "h-8 w-8 transition-transform group-hover:scale-110 duration-300")}
                  </div>
                  <div className="text-right flex flex-col items-end gap-1">
                    <span className="text-xs font-bold text-teal-700 bg-teal-50 border border-teal-100 px-3 py-1 rounded-full flex items-center gap-1">
                      <span>✓ جودة طبية معتمدة</span>
                    </span>
                    <span className="text-[10px] sm:text-[11px] font-bold text-slate-500">
                      {service.averageDuration}
                    </span>
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-lg sm:text-xl font-bold text-slate-900 group-hover:text-teal-700 transition-colors duration-200 mb-3">
                  {service.title}
                </h3>
                
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6 bg-slate-50 p-3.5 rounded-2xl border border-slate-100/60 font-medium font-sans">
                  {service.description}
                </p>

                {/* Essential Features Highlights */}
                <div className="space-y-3 mb-6 bg-teal-50/30 p-4 rounded-2xl border border-teal-100/40">
                  <span className="text-xs font-bold text-teal-900 block mb-1">الرعاية والمسؤولية المباشرة:</span>
                  <ul className="space-y-2">
                    {service.features.slice(0, 2).map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 font-medium leading-normal">
                        <Check className="h-4.5 w-4.5 text-teal-600 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

              </div>

              {/* Pricing & Booking CTAs */}
              <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4 mt-auto">
                <div className="text-right w-full sm:w-auto font-medium">
                  <span className="text-[10px] text-teal-700 font-bold block">تأكيد الأسعار وتواجد الطاقم:</span>
                  <span className="text-xs font-bold text-teal-850 bg-teal-50 border border-teal-100 px-2.5 py-1 rounded-lg inline-block mt-1">
                    تحدد حسب بحث حالة المريض والجنسية
                  </span>
                </div>

                <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                  <button
                    onClick={() => setActiveDetailService(service)}
                    className="p-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 transition-all cursor-pointer border border-slate-200"
                    title="تفاصيل ومميزات الخدمة بالكامل"
                  >
                    <Info className="h-5 w-5" />
                  </button>
                  
                  <button
                    onClick={() => onSelectService(service.id)}
                    className="flex-1 sm:flex-none px-4 py-3 rounded-xl bg-[#007A78] hover:bg-[#005e5d] text-white font-bold text-xs sm:text-sm shadow-md transition-all cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    <span>طلب الخدمة</span>
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Service Details Modal */}
      {activeDetailService && (
        <div className="fixed inset-0 bg-slate-950/75 backdrop-blur-sm overflow-y-auto overflow-x-hidden z-[99999] p-4 sm:p-6 md:p-10 flex justify-center items-start">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 my-6 sm:my-10 shadow-2xl relative border border-teal-100 text-right">
            
            {/* Close Button */}
            <button
              onClick={() => setActiveDetailService(null)}
              className="absolute top-4 left-4 p-2 rounded-xl bg-slate-100 text-slate-500 hover:text-slate-800 hover:bg-slate-200 transition-colors cursor-pointer border border-slate-200"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-right gap-4 mb-6 pt-4 sm:pt-0">
              <div className="h-16 w-16 rounded-2xl bg-teal-50 text-teal-700 flex items-center justify-center shrink-0 border border-teal-100 shadow-sm">
                {renderIcon(activeDetailService.icon, "h-8 w-8")}
              </div>
              <div className="space-y-1">
                <span className="inline-block text-[11px] font-bold text-teal-700 bg-teal-50 border border-teal-100 px-2.5 py-0.5 rounded-md">✓ ممارسات طبية آمنة</span>
                <h3 className="text-xl sm:text-2xl font-bold text-slate-900 leading-tight">{activeDetailService.title}</h3>
              </div>
            </div>

            <div className="space-y-6">
              
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                <h4 className="text-xs sm:text-sm font-bold text-slate-700 mb-1.5">شرح طبي تفصيلي للخدمة:</h4>
                <p className="text-sm text-slate-600 leading-relaxed font-medium">
                  {activeDetailService.detailedDescription}
                </p>
              </div>

              <div>
                <h4 className="text-xs sm:text-sm font-bold text-teal-800 mb-3 border-r-4 border-[#007A78] pr-2">المهام الأساسية التي نلتزم بتأديتها:</h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activeDetailService.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 font-medium leading-normal p-3 rounded-xl bg-teal-50/20 border border-teal-100/10">
                      <span className="h-5.5 w-5.5 rounded-full bg-teal-100 text-teal-700 flex items-center justify-center shrink-0 text-xs font-bold mt-0.5">✓</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-5 rounded-2xl bg-teal-50/50 border border-teal-100 flex flex-col sm:flex-row items-center justify-between gap-5 mt-6">
                <div className="text-center sm:text-right">
                  <span className="block text-xs text-slate-500 font-bold">باقة الخدمة ونظام التكلفة:</span>
                  <span className="block text-sm font-bold text-slate-700 mt-0.5">{activeDetailService.averageDuration}</span>
                  <span className="block text-sm font-bold text-teal-800 mt-1">
                    يُحدد التنسيق والأسعار حسب جنسية الطاقم (مصريين أو أجانب) لملائمة رغبتكم
                  </span>
                </div>
                
                <button
                  onClick={() => {
                    const id = activeDetailService.id;
                    setActiveDetailService(null);
                    onSelectService(id);
                  }}
                  className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-[#007A78] hover:bg-[#005e5d] text-white font-bold text-sm shadow-md transition-all cursor-pointer flex items-center justify-center gap-2"
                >
                  <Calendar className="h-5 w-5" />
                  <span>احجز الخدمة الآن</span>
                </button>
              </div>

            </div>

          </div>
        </div>
      )}
    </section>
  );
}
