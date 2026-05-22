import { ArrowLeft, ShieldCheck, HeartPulse, Sparkles, PhoneCall } from 'lucide-react';
// @ts-ignore
import heroImage from '../assets/images/home_medical_hero_1779282731115.png';

interface HeroProps {
  onOpenBooking: () => void;
}

export default function Hero({ onOpenBooking }: HeroProps) {
  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="relative pt-32 sm:pt-36 md:pt-40 pb-16 md:pb-24 lg:pb-32 overflow-hidden bg-gradient-to-b from-teal-50/50 via-white to-slate-50/40">
      
      {/* Absolute Decorative Blobs in brand medical green/teal */}
      <div className="absolute top-[-10%] right-[-10%] w-[450px] h-[450px] rounded-full bg-teal-100/20 blur-3xl -z-10" />
      <div className="absolute bottom-[5%] left-[-5%] w-[350px] h-[350px] rounded-full bg-emerald-50/30 blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Hero Context Column */}
          <div className="lg:col-span-7 flex flex-col space-y-7 text-right">
            
            {/* Reassuring Healthcare Badge in teal */}
            <div className="inline-flex self-start items-center gap-1.5 px-3 py-1.5 rounded-full bg-teal-50 border border-teal-100/70 shadow-xs">
              <Sparkles className="h-4 w-4 text-teal-600 animate-pulse" />
              <span className="text-xs font-bold text-teal-800">رعاية تمريضية وطبية منزلية متكاملة بجميع محافظات مصر</span>
            </div>

            {/* Display Headings */}
            <div className="space-y-4">
              <h1 className="text-3xl sm:text-4.5xl lg:text-5.5xl font-black text-slate-900 leading-[1.3]">
                صحتكم أمانتنا.. <br />
                <span className="bg-gradient-to-r from-teal-700 to-[#007A78] text-transparent bg-clip-text font-black">
                  رعاية طبية منزلية متخصصة
                </span>
              </h1>
              <p className="text-sm sm:text-base lg:text-md text-slate-600 leading-relaxed max-w-2xl font-medium">
                نحن نوفر لكم <span className="underline decoration-teal-500 decoration-2 font-bold text-teal-800 bg-teal-50/50 px-1 py-0.5 rounded">نخبة كادر التمريض المرخص والأطباء الاستشاريين</span> وجلسات العلاج الطبيعي بالمنزل، لعناية لا تقل دقة ومطابقة عن رعاية المستشفيات الخاصة وبخصوصية عائلية كاملة.
              </p>
            </div>

            {/* Core bullet trust signs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              <div className="flex items-center gap-3 text-slate-800 bg-white p-3.5 rounded-2xl border border-slate-100 shadow-sm hover:border-teal-300 transition-all">
                <div className="h-9 w-9 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center shrink-0 font-bold">🩺</div>
                <span className="text-xs sm:text-sm font-bold">تمريض مرخص (وزارة الصحة ونقابة التمريض)</span>
              </div>
              <div className="flex items-center gap-3 text-slate-800 bg-white p-3.5 rounded-2xl border border-slate-100 shadow-sm hover:border-teal-300 transition-all">
                <div className="h-9 w-9 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center shrink-0 font-bold">🚑</div>
                <span className="text-xs sm:text-sm font-bold">تجهيز غرف عناية مركزية متكاملة بالمنزل</span>
              </div>
              <div className="flex items-center gap-3 text-slate-800 bg-white p-3.5 rounded-2xl border border-slate-100 shadow-sm hover:border-teal-300 transition-all">
                <div className="h-9 w-9 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center shrink-0 font-bold">🔒</div>
                <span className="text-xs sm:text-sm font-bold">سرية وأمان وفحص أخلاقي وسلوكي لطاقمنا</span>
              </div>
              <div className="flex items-center gap-3 text-slate-800 bg-white p-3.5 rounded-2xl border border-slate-100 shadow-sm hover:border-teal-300 transition-all">
                <div className="h-9 w-9 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center shrink-0 font-bold">📞</div>
                <span className="text-xs sm:text-sm font-bold">متابعة طبية استشارية متصلة بين الأهل والمشرفين</span>
              </div>
            </div>

            {/* Call Action Group with exact requested buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-3">
              {/* Button A: Book Home Visit */}
              <button
                onClick={onOpenBooking}
                className="px-6 py-4 rounded-2xl bg-[#007A78] hover:bg-[#005e5d] text-white font-bold text-sm sm:text-base transition-all hover:-translate-y-0.5 active:translate-y-0 cursor-pointer flex items-center justify-center gap-2 shadow-md hover:shadow-lg"
              >
                <span>احجز زيارة منزلية الآن 🩺</span>
                <ArrowLeft className="h-5 w-5 shrink-0" />
              </button>
              
              {/* Button B: Contact Us */}
              <button
                onClick={scrollToContact}
                className="px-6 py-4 rounded-2xl bg-white border border-slate-200 text-slate-700 hover:text-teal-600 hover:border-teal-300 font-bold text-sm sm:text-base text-center transition-all shadow-sm hover:shadow-md cursor-pointer flex items-center justify-center gap-2"
              >
                <span>تواصل معنا</span>
              </button>

              {/* Button C: Emergency Support */}
              <a
                href="tel:01095202588"
                className="px-6 py-4 rounded-2xl bg-rose-50 hover:bg-rose-100 border border-rose-100 text-rose-700 font-bold text-sm sm:text-base text-center transition-all cursor-pointer flex items-center justify-center gap-2 group"
                title="مكالمة طوارئ عاجلة للمشرف الطبي"
              >
                <PhoneCall className="h-4.5 w-4.5 text-rose-600 group-hover:animate-bounce" />
                <span>مساعدة الطوارئ 24/7</span>
              </a>
            </div>

            {/* Ministry License confirmation */}
            <div className="flex items-center gap-2.5 pt-3 border-t border-slate-100">
              <ShieldCheck className="h-5 w-5 text-emerald-600 shrink-0" />
              <span className="text-xs text-slate-500 font-bold">
                مرخص ومسجل رسمياً بوزارة الصحة وجمعية الرعاية المنزلية لسلامة وموثوقية أسرتكم بمصر.
              </span>
            </div>

          </div>

          {/* Hero Visual Column */}
          <div className="lg:col-span-4 relative mt-6 lg:mt-0 flex justify-center">
            
            {/* Background glowing frame */}
            <div className="absolute inset-0 bg-gradient-to-tr from-teal-500 to-emerald-400 opacity-10 blur-2xl rounded-3xl -z-10" />

            <div className="relative max-w-sm sm:max-w-md w-full">
              {/* Core Image with premium framing */}
              <div className="rounded-3xl overflow-hidden border-8 border-white shadow-2xl">
                <img 
                  src={heroImage} 
                  alt="الرعاية الطبية المنزلية والتمريض بمصر" 
                  className="w-full h-auto object-cover transform hover:scale-101 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Floating Stat Card 1: Response Speed */}
              <div className="absolute top-[10%] -right-4 sm:-right-8 bg-white/95 backdrop-blur-md rounded-2xl p-4 shadow-lg border border-teal-100/50 flex items-center gap-3.5 max-w-[200px]">
                <div className="h-10 w-10 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center shrink-0">
                  <HeartPulse className="h-5 w-5" />
                </div>
                <div>
                  <span className="block text-[10px] text-slate-400 font-bold">فرع استجابة فوري</span>
                  <span className="block text-xs sm:text-sm font-bold text-slate-800">بجميع أرجاء مصر</span>
                </div>
              </div>

              {/* Floating Stat Card 2: Satisfaction */}
              <div className="absolute -bottom-6 -left-4 bg-white/95 backdrop-blur-md rounded-2xl p-4 shadow-lg border border-teal-100/50 max-w-[190px]">
                <div className="flex items-center gap-1 mb-1">
                  <span className="text-lg font-bold text-slate-800">4.9</span>
                  <div className="flex text-amber-400 text-xs">★★★★★</div>
                </div>
                <span className="block text-[10px] sm:text-[11px] text-slate-500 leading-normal font-bold">
                  تقييم رضاء الآلاف من الأهالي المستفيدين من التمريض والاستشفاء بالمنزل بوقار تام.
                </span>
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
