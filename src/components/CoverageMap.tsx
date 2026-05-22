import { useState } from 'react';
import { EGYPT_COVERAGE } from '../data';
import { GovernorateCoverage } from '../types';
import { MapPin, ShieldCheck, HeartPulse } from 'lucide-react';

export default function CoverageMap() {
  const [activeRegion, setActiveRegion] = useState<GovernorateCoverage>(EGYPT_COVERAGE[0]);

  return (
    <section id="map" className="py-20 md:py-28 bg-white border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-end mb-16">
          <div className="text-right">
            <span className="text-xs font-bold tracking-wider uppercase text-teal-650 block mb-2">تغطية جغرافية شاملة</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#007A78] leading-tight">
              نصل إليك أينما كنت <br />
              في أي منطقة داخل مصر
            </h2>
            <p className="text-sm sm:text-base text-slate-500 mt-3 max-w-xl leading-relaxed font-semibold">
              مع فروعنا المنتشرة وطواقمنا المحلية الموزعة استراتيجياً، نضمن لك وصول فريق التمريض المنزلي أو الطبيب الاستشاري لبيتك بأقصى سرعة ممكنة وبسلامة تامة.
            </p>
          </div>
          
          <div className="lg:text-left flex flex-wrap gap-4 justify-start lg:justify-end">
            <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-teal-50 border border-teal-100 text-xs sm:text-sm text-teal-700 font-bold font-semibold">
              <ShieldCheck className="h-4.5 w-4.5" />
              <span>تغطية مرخصة معقمة لمكافحة العدوى</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-50 border border-emerald-100 text-xs sm:text-sm text-emerald-800 font-bold font-semibold">
              <HeartPulse className="h-4.5 w-4.5" />
              <span>طواقم محلية من نفس محافظتك لسرعة الوصول</span>
            </div>
          </div>
        </div>

        {/* Core Layout Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Right Column: Egypt Territory Selector Cards */}
          <div className="lg:col-span-5 flex flex-col space-y-4 text-right">
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">اختر منطقة للاستعلام والتحقق</h3>
            
            {EGYPT_COVERAGE.map((region) => {
              const isActive = activeRegion.id === region.id;
              return (
                <button
                  key={region.id}
                  onClick={() => setActiveRegion(region)}
                  className={`w-full p-5 rounded-2xl text-right transition-all duration-200 cursor-pointer flex items-start gap-4 ${
                    isActive
                      ? 'bg-gradient-to-l from-teal-50/40 to-white border-2 border-[#007A78] shadow-md shadow-slate-100'
                      : 'bg-[#fafbff]/40 border border-slate-100 hover:bg-slate-50'
                  }`}
                  id={`region-btn-${region.id}`}
                >
                  <div className={`h-11 w-11 rounded-xl flex items-center justify-center shrink-0 ${
                    isActive ? 'bg-[#007A78] text-white shadow-sm' : 'bg-slate-100 text-slate-500'
                  }`}>
                    <MapPin className="h-5 w-5" />
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                       <span className="font-bold text-slate-800 text-base">{region.name}</span>
                      <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${
                        region.coverageLevel === 'كاملة' 
                          ? 'bg-emerald-50 text-emerald-700' 
                          : 'bg-teal-50 text-teal-700'
                      }`}>
                        تغطية {region.coverageLevel}
                      </span>
                    </div>
                    <span className="block text-xs text-slate-400 font-bold">{region.englishName}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Left Column: Stylized Visual Map Representation of Egypt */}
          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-12 gap-6 bg-slate-50/40 border border-slate-100 rounded-3xl p-6 sm:p-8 relative overflow-hidden">
            
            {/* Map representation graphics container */}
            <div className="md:col-span-6 relative bg-teal-900/5 min-h-[300px] rounded-2xl border border-teal-850/10 shadow-inner flex items-center justify-center p-4">
              
              {/* Elegant hand-crafted stylized silhouette coordinates diagram */}
              <div className="absolute inset-4 rounded-xl border border-teal-850/5 bg-slate-50/80 flex items-center justify-center">
                <div className="w-full h-full relative flex items-center justify-center overflow-hidden">
                  
                  {/* Stylized Mediterranean and Red Sea outlines */}
                  <div className="absolute top-0 inset-x-0 h-4 bg-teal-50 rounded-b-md flex items-center justify-center"><span className="text-[9px] text-teal-700 font-bold tracking-wider">البحر الأبيض المتوسط</span></div>
                  <div className="absolute bottom-0 right-4 w-4 top-1/2 bg-teal-50 rounded-l-md flex items-center justify-center rotate-90"><span className="text-[7px] text-teal-705 font-bold tracking-wider">البحر الأحمر</span></div>

                  {/* Nile River representation lines */}
                  <svg className="absolute inset-0 w-full h-full stroke-teal-200/60 stroke-[3] fill-none" viewBox="0 0 100 100">
                    <path d="M 50 100 L 52 70 L 55 50 L 51 35 C 50 33, 48 30, 48 25 L 34 18" />
                    <path d="M 51 35 L 60 25 L 64 28" />
                  </svg>

                  {/* Interactive Pointers */}
                  {EGYPT_COVERAGE.map((region) => {
                    const isSelected = activeRegion.id === region.id;
                    return (
                      <div
                        key={region.id}
                        className="absolute transition-all duration-300"
                        style={{ left: `${region.position.x}%`, top: `${region.position.y}%` }}
                      >
                        <button
                          onClick={() => setActiveRegion(region)}
                          className={`group/pin relative flex items-center justify-center cursor-pointer`}
                          title={region.name}
                        >
                          <span className={`absolute inline-flex rounded-full opacity-65 animate-ping ${
                            isSelected ? 'h-5 w-5 bg-[#007A78]' : 'h-3 w-3 bg-slate-400'
                          }`} />
                          <div className={`h-7 w-7 rounded-full flex items-center justify-center shadow-md transition-transform ${
                            isSelected ? 'bg-[#007A78] text-white scale-125' : 'bg-white text-slate-500 hover:scale-110'
                          }`}>
                            <MapPin className="h-4 w-4" />
                          </div>
                        </button>
                      </div>
                    );
                  })}

                  <span className="absolute bottom-3 left-3 text-[10px] text-slate-400 font-mono font-bold leading-none">مصر | Egypt</span>
                </div>
              </div>

            </div>

            {/* Region Details Panel */}
            <div className="md:col-span-6 flex flex-col justify-between text-right space-y-6">
              
              <div className="space-y-4">
                <div>
                  <span className="text-[10px] font-bold text-slate-400 tracking-wider">البيانات الإحصائية للمنطقة المختارة</span>
                  <h4 className="text-xl font-bold text-slate-800 mt-1">{activeRegion.name}</h4>
                  <p className="text-xs text-slate-500 mt-2.5 leading-relaxed font-semibold">
                    {activeRegion.description}
                  </p>
                </div>

                {/* Travel stats */}
                <div className="p-4 rounded-xl bg-teal-50/50 border border-teal-100/50 flex items-center gap-4.5">
                  <div className="h-10 w-10 rounded-lg bg-[#007A78] text-white flex items-center justify-center shrink-0">
                    <HeartPulse className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="block text-[10px] text-slate-400 font-bold leading-normal font-semibold">متوسط زمن الوصول للبيت</span>
                    <span className="block text-sm font-bold text-[#007A78] mt-0.5">{activeRegion.responseTime}</span>
                  </div>
                </div>

                {/* Team counts metrics */}
                <div className="grid grid-cols-2 gap-3.5">
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100 flex flex-col justify-between">
                    <span className="text-[10px] text-slate-400 font-bold max-w-[80px] leading-tight flex items-center">أطباء استشاريين بالمنطقة</span>
                    <span className="text-sm font-bold text-slate-800 mt-1">{activeRegion.activeDoctors} أطباء</span>
                  </div>
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100 flex flex-col justify-between">
                    <span className="text-[10px] text-slate-400 font-bold max-w-[80px] leading-tight flex items-center">ممرض وممرضة بالمدن</span>
                    <span className="text-sm font-bold text-slate-800 mt-1">{activeRegion.activeNurses} تمريض</span>
                  </div>
                </div>

              </div>

              {/* Call-to-action hint */}
              <span className="block text-[10px] text-slate-400 font-bold leading-relaxed border-t border-slate-100 pt-3">
                * نراعي توفير طواقم محلية من نفس المحافظة لضمان التفهم التام لعادات أهلنا وتخفيض أعباء السفر والانتقال لجميع البيوت.
              </span>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
