import { Heart, Phone, Mail, MapPin, ShieldCheck } from 'lucide-react';
import logoImg from '../assets/images/logo.png';

interface FooterProps {
  onOpenLegal: (tab: 'privacy' | 'terms' | 'charter' | 'contact') => void;
}

export default function Footer({ onOpenLegal }: FooterProps) {
  const currentYear = 2026;

  return (
    <footer className="bg-slate-950 text-slate-400 pt-16 pb-8 border-t border-slate-900 text-right">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 pb-12 border-b border-slate-900">
          
          {/* Brand Info Column */}
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center gap-2.5">
              <img 
                src={logoImg} 
                alt="شعار المنار" 
                className="h-10 w-10 rounded-xl object-cover bg-white border border-slate-800"
                referrerPolicy="no-referrer"
              />
              <div>
                <span className="block text-lg font-bold text-white leading-none">المنار للخدمات الطبية المنزلية</span>
                <span className="block text-[10px] text-teal-404 text-teal-400 font-semibold mt-1">رعاية طبية منزلية وتمريض متكامل بمصر</span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-450 leading-relaxed font-semibold">
              المنصة المتكاملة الأولى لتقديم الرعاية الطبية الفاخرة، التمريض المنزلي، العلاج التأهيلي ورعاية كبار السن بمنازلكم بجميع مدن ومحافظات مصر بخصوصية واحترافية مطلقة.
            </p>

            <div className="flex items-center gap-2 text-xs text-slate-400">
              <ShieldCheck className="h-4.5 w-4.5 text-teal-500" />
              <span>مرخص من وزارة الصحة المصرية وعضو الهيئات الطبية.</span>
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="md:col-span-2 space-y-3.5">
            <h4 className="text-xs uppercase tracking-widest text-[#f1f5f9] font-bold">الروابط السريعة</h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <a href="#" className="hover:text-white transition-colors">الرئيسية</a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">باقة خدماتنا</a>
              </li>
              <li>
                <a href="#why-choose-us" className="hover:text-white transition-colors">لماذا تختارنا؟</a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition-colors">الموثوقية والاعتمادات</a>
              </li>
              <li>
                <a href="#map" className="hover:text-white transition-colors">مناطق التغطية بمصر</a>
              </li>
            </ul>
          </div>

          {/* Legal / Policy Columns */}
          <div className="md:col-span-2 space-y-3.5">
            <h4 className="text-xs uppercase tracking-widest text-[#f1f5f9] font-bold">القانونية والخصوصية</h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <span 
                  onClick={() => onOpenLegal('privacy')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  سياسة خصوصية المريض
                </span>
              </li>
              <li>
                <span 
                  onClick={() => onOpenLegal('terms')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  شروط وبنود الاستخدام
                </span>
              </li>
              <li>
                <span 
                  onClick={() => onOpenLegal('charter')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  ميثاق الأمان للبيوت
                </span>
              </li>
              <li>
                <span 
                  onClick={() => onOpenLegal('contact')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  تواصل مباشرة
                </span>
              </li>
            </ul>
          </div>

          {/* Address and Direct contact details */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-xs uppercase tracking-widest text-[#f1f5f9] font-bold">قنوات الاتصال المباشرة</h4>
            <ul className="space-y-3 text-xs sm:text-sm font-semibold text-slate-350">
              
              <li className="flex items-start gap-3 justify-start">
                <MapPin className="h-4.5 w-4.5 text-teal-500 shrink-0 mt-0.5" />
                <span>الجمهورية المصرية - نصل لجميع المحافظات من الإسكندرية لأسوان.</span>
              </li>

              <li>
                <a 
                  href="tel:01095202588" 
                  className="flex items-center gap-3 justify-start hover:text-white transition-colors"
                >
                  <Phone className="h-4.5 w-4.5 text-teal-500 shrink-0" />
                  <span className="font-mono">01095202588</span>
                </a>
              </li>

              <li>
                <a 
                  href="mailto:cvvvghj002@gmail.com" 
                  className="flex items-center gap-3 justify-start hover:text-white transition-colors"
                >
                  <Mail className="h-4.5 w-4.5 text-teal-500 shrink-0" />
                  <span className="font-mono text-xs overflow-hidden text-ellipsis max-w-[200px] block" dir="ltr">
                    cvvvghj002@gmail.com
                  </span>
                </a>
              </li>

            </ul>
          </div>

        </div>

        {/* Closing details & copyrights */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-semibold text-slate-500">
          <div>
            <span>جميع الحقوق محفوظة للمنار للخدمات الطبية المنزلية ورعاية المرضى بالبيت © {currentYear}</span>
          </div>

          <div className="flex items-center gap-1">
            <span>صُنع بعناية وااحتراف لمطابقة معايير الرعاية الصحية بمصر</span>
            <Heart className="h-3 w-3 fill-rose-600 text-rose-600 shrink-0" />
          </div>
        </div>

      </div>
    </footer>
  );
}
