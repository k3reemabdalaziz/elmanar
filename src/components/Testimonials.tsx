import { CLIENT_TESTIMONIALS } from '../data';
import { Star, Quote, Heart } from 'lucide-react';

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 md:py-28 bg-[#fafbff] relative overflow-hidden">
      
      {/* Decorative blurred circles strictly styled to be professional */}
      <div className="absolute top-[20%] right-[-10%] w-[350px] h-[350px] rounded-full bg-emerald-50/50 blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-black tracking-wider uppercase text-[#007A78] block mb-2">ثقة متجددة بالبيوت المصرية</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight">ماذا يقول أهالينا عن خدمات المنار؟</h2>
          <p className="text-sm sm:text-base text-slate-500 mt-3 max-w-xl mx-auto leading-relaxed">
            نسعد ونفخر بكتابة كل قصة تعافي ناجحة لآبائنا وأمهاتنا في مصر. إليكم رسائلهم الصادقة التي نعتز بها كأكبر حافز لفريقنا.
          </p>
        </div>

        {/* Testimonials Bento/Asymmetric Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          {CLIENT_TESTIMONIALS.map((t, idx) => {
            // Give cards some subtle visual variations (different border emphasis, backgrounds) to look handcrafted
            const isHighlight = idx === 1; // Highlight professional feedback
            return (
              <div
                key={t.id}
                className={`p-6 sm:p-8 rounded-3xl border transition-all duration-300 relative flex flex-col justify-between ${
                  isHighlight
                    ? 'bg-[#002B2A] text-white border-[#002b2a] shadow-xl md:translate-y-4'
                    : 'bg-white text-slate-700 border-slate-100 shadow-sm hover:shadow-md'
                }`}
                id={`testimonial-card-${t.id}`}
              >
                {/* Accent Ribbon or badge */}
                <div className="absolute top-6 left-6 opacity-20">
                  <Quote className={`h-8 w-8 ${isHighlight ? 'text-teal-200' : 'text-teal-800'}`} />
                </div>

                <div className="space-y-4">
                  {/* Star Rating list */}
                  <div className="flex text-amber-500 text-xs gap-0.5">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current shrink-0" />
                    ))}
                  </div>

                  {/* Review text */}
                  <p className={`text-sm sm:text-base leading-relaxed font-semibold transition-colors duration-200 ${
                    isHighlight ? 'text-teal-50' : 'text-slate-650'
                  }`}>
                    " {t.text} "
                  </p>
                </div>

                {/* Bottom Author profile block */}
                <div className="flex items-center gap-4.5 pt-6 mt-6 border-t border-slate-150/10">
                  
                  {/* Avatar Circle with initial */}
                  <div className={`h-11 w-11 rounded-full flex items-center justify-center font-bold text-sm shrink-0 uppercase tracking-wider ${
                    isHighlight ? 'bg-teal-500/20 text-teal-300' : 'bg-teal-50 text-[#007A78]'
                  }`}>
                    {t.name.split(' ')[0][0]}
                  </div>

                  <div className="text-right">
                    <span className={`block text-sm font-bold leading-tight ${
                      isHighlight ? 'text-white' : 'text-slate-800'
                    }`}>
                      {t.name}
                    </span>
                    
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 mt-1">
                      <span className={`text-[10px] font-bold ${
                        isHighlight ? 'text-teal-200' : 'text-slate-400'
                      }`}>
                        {t.role}
                      </span>
                      <span className={`text-[10px] ${isHighlight ? 'text-teal-300/40' : 'text-slate-300'}`}>•</span>
                      <span className={`text-[10px] font-semibold ${
                        isHighlight ? 'text-teal-300' : 'text-[#007a78]'
                      }`}>
                        {t.location}
                      </span>
                    </div>
                  </div>

                  <div className="mr-auto">
                    <span className={`text-[9px] font-bold ${isHighlight ? 'text-teal-300/60' : 'text-slate-400'}`}>
                      {t.date}
                    </span>
                  </div>

                </div>

                {/* Heart emblem indicating health care trust */}
                {isHighlight && (
                  <div className="absolute top-2 right-2 flex items-center gap-1 bg-emerald-700/60 text-[9px] uppercase font-bold text-white px-2 py-0.5 rounded-bl-md leading-none">
                    <Heart className="h-2.5 w-2.5 fill-white" />
                    <span>الطاقم الطبي</span>
                  </div>
                )}

              </div>
            );
          })}
        </div>

        {/* Bottom review badge summary banner */}
        <div className="mt-16 sm:mt-20 p-5 rounded-2xl bg-teal-50/50 border border-teal-100/40 text-center max-w-3xl mx-auto">
          <span className="text-xs sm:text-sm text-[#006e6c] font-bold">
            جميع الآراء خاضعة للتوثيق والتحقق من رقم الهاتف ومرجع الحجز للمرضى وتُنشر التقييمات بشفافية تامة وبموافقة أهلية كاملة.
          </span>
        </div>

      </div>
    </section>
  );
}
