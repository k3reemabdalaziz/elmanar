import { X, ShieldCheck, Heart, UserCheck, PhoneCall, HelpCircle, MessageSquare } from 'lucide-react';

interface LegalModalsProps {
  isOpen: boolean;
  activeTab: 'privacy' | 'terms' | 'charter' | 'contact';
  setActiveTab: (tab: 'privacy' | 'terms' | 'charter' | 'contact') => void;
  onClose: () => void;
}

export default function LegalModals({ isOpen, activeTab, setActiveTab, onClose }: LegalModalsProps) {
  if (!isOpen) return null;

  const tabs = [
    { id: 'privacy' as const, label: 'خصوصية المريض' },
    { id: 'terms' as const, label: 'شروط الاستخدام' },
    { id: 'charter' as const, label: 'ميثاق الأمان للبيوت' },
    { id: 'contact' as const, label: 'تواصل مباشرة' }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      
      {/* Backdrop Glassmorphism */}
      <div 
        className="absolute inset-0 bg-slate-950/70 backdrop-blur-xs transition-opacity" 
        onClick={onClose} 
      />

      {/* Main Modal Card */}
      <div className="relative bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden border border-slate-100 flex flex-col max-h-[90vh] text-right animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header Section */}
        <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50">
          <button 
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-200/50 rounded-xl transition-all cursor-pointer"
            title="إغلاق التبويب"
          >
            <X className="h-5 w-5" />
          </button>
          
          <div className="flex items-center gap-2.5">
            <div>
              <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-tight">المنصة القانونية والمواثيق المعتمدة</h3>
              <span className="text-[10px] text-[#007A78] font-bold">المنار للخدمات الطبية وسرية المرضى بالبيت</span>
            </div>
            <div className="h-9 w-9 bg-teal-50 text-[#007A78] rounded-lg flex items-center justify-center shrink-0">
              <ShieldCheck className="h-5 w-5" />
            </div>
          </div>
        </div>

        {/* Tab Controls Selector */}
        <div className="flex bg-slate-100/60 p-1.5 border-b border-slate-100 overflow-x-auto gap-1">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-none px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer select-none flex items-center justify-center text-center leading-none focus:outline-none focus:ring-0 outline-none ${
                  isActive 
                    ? 'bg-white text-[#007A78] shadow-sm font-extrabold' 
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Content Area with custom scroll */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6 flex-1 text-slate-750">
          
          {/* PRIVACY POLICY CONTENT */}
          {activeTab === 'privacy' && (
            <div className="space-y-5">
              <div className="flex items-center gap-2 text-[#007A78] border-b border-slate-100 pb-2">
                <ShieldCheck className="h-5.5 w-5.5 shrink-0" />
                <h4 className="text-base sm:text-lg font-bold">وثيقة سياسة خصوصية المريض</h4>
              </div>

              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-semibold">
                نراعي في مؤسسة المنار للخدمات الطبية المنزلية خصوصية المريض والمحيط الأسري لأقصى حد. تعتبر بياناتكم وملفاتكم المرضية أمانة مطلقة تخضع لأشد معايير السرية الطبية والمهنية المعتمدة بمصر.
              </p>

              <div className="space-y-3.5 pt-2">
                <div className="p-4 bg-slate-50 rounded-2xl space-y-1 border border-slate-100">
                  <span className="block font-bold text-slate-900 text-sm">١. ما هي البيانات التي نجمعها للتسجيل؟</span>
                  <span className="block text-xs text-slate-500 leading-relaxed font-semibold">تجمع المنصة البيانات الضرورية لتنظيم حركة كادر التمريض والطبيب المنسق (مثل الاسم الكامل للمريض، هاتف طالب الخدمة، مكان الإقامة والشارع بالتفصيل في مصر، وتدوينات الحالة كصعوبة الحركة أو الأمراض المزمنة).</span>
                </div>

                <div className="p-4 bg-slate-50 rounded-2xl space-y-1 border border-slate-100">
                  <span className="block font-bold text-slate-900 text-sm">٢. سرية التقارير المرضية والفحص اليومي</span>
                  <span className="block text-xs text-slate-500 leading-relaxed font-semibold">تسلم كل التقارير الصادرة من فرد التمريض أو الطبيب الاستشاري لأهل المريض والطبيب المعالج فقط بشكل دوري وسري تام. ولا يتم نشر أو مشاركة أي معلومات خارج دائرة الرعاية المعتمدة للحالة.</span>
                </div>

                <div className="p-4 bg-slate-50 rounded-2xl space-y-1 border border-slate-100">
                  <span className="block font-bold text-slate-900 text-sm">٣. أمان وموثوقية صور تذاكر الحجز</span>
                  <span className="block text-xs text-slate-500 leading-relaxed font-semibold">جميع معلومات التذكرة والزيارات التي يتم تحميلها كصورة للأستوديو هي حصرية ومحملة محلياً على جهازكم، ونستخدم تشفيراً آمناً لحفظ البيانات على خوادمنا الطبية ضد التسلل الخارجي.</span>
                </div>

                <div className="p-4 bg-slate-50 rounded-2xl space-y-1 border border-slate-100">
                  <span className="block font-bold text-slate-900 text-sm">٤. الاتصال بفرع المتابعة والسرية</span>
                  <span className="block text-xs text-slate-500 leading-relaxed font-semibold">أي استفسارات طبية ترسل إلينا يتم التعامل معها بنزاهة وخصوصية دون الكشف عن هويتكم، وللأهل الحق الكامل في مراجعة أو حذف سجلات الحالة المودعة بالمنصة.</span>
                </div>
              </div>
            </div>
          )}

          {/* TERMS OF USE CONTENT */}
          {activeTab === 'terms' && (
            <div className="space-y-5">
              <div className="flex items-center gap-2 text-[#007A78] border-b border-slate-100 pb-2">
                <UserCheck className="h-5.5 w-5.5 shrink-0" />
                <h4 className="text-base sm:text-lg font-bold">شروط وبنود الاستخدام المقررة</h4>
              </div>

              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-semibold">
                باستكمال حجز موعد الزيارة المنزلية بالملف أو استفساركم الطبي بمؤسستنا، فإن الأهل يوافقون على الأحكام المتبعة لتأجير كادر التمريض وجليسات الرعاية لسلامة وتنظيم العمل.
              </p>

              <div className="space-y-3.5 pt-2">
                <div className="p-4 bg-slate-50 rounded-2xl space-y-1 border border-slate-100">
                  <span className="block font-bold text-slate-900 text-sm">١. المزاولة المرخصة القانونية للأعضاء</span>
                  <span className="block text-xs text-slate-500 leading-relaxed font-semibold">تلتزم المنار بتوفير ممرضين وممرضات مرخصين رسمياً من وزارة الصحة ولديهم ترخيص بمزاولة المهنة ونقابة التمريض ساري المفعول، ولا نوظف ممارسين غير مؤهلين لمنع تعريض الحالة لأهوال صحية.</span>
                </div>

                <div className="p-4 bg-slate-50 rounded-2xl space-y-1 border border-slate-100">
                  <span className="block font-bold text-slate-900 text-sm">٢. تسعير الباقات وصرف المستحقات</span>
                  <span className="block text-xs text-slate-500 leading-relaxed font-semibold">تحدد الإدارة الرسوم بالتفصيل تماشياً مع جنسية مقدم الرعاية (ممرضون مصريون أو أجانب)، وساعات الورديات (زيارات طارئة، أو نوبتجية ليلية، أو إقامة معايشة ٢٤ ساعة) بعد مراجعة الطبيب الاستشاري لملف الحالة.</span>
                </div>

                <div className="p-4 bg-slate-50 rounded-2xl space-y-1 border border-slate-100">
                  <span className="block font-bold text-slate-900 text-sm">٣. الإلغاء أو تعديل مواعيد الحجوزات الطبية</span>
                  <span className="block text-xs text-slate-500 leading-relaxed font-semibold">يرجى إخطار الدكتور المشرف قبل الموعد بـ ٣ ساعات على الأقل في حال الرغبة بتأجيل الغيار الجراحي أو جلسة العلاج الطبيعي لإعادة توجيه الفرق الطبية.</span>
                </div>

                <div className="p-4 bg-slate-50 rounded-2xl space-y-1 border border-slate-100">
                  <span className="block font-bold text-slate-900 text-sm">٤. التزام استقرار وتناوب التمريض</span>
                  <span className="block text-xs text-slate-500 leading-relaxed font-semibold">في باقات المعايشة الكاملة، نوفر كادراً بديلاً ينسق مع الكادر الأساسي لتفادي حدوث أي ثغرات أو غياب وضمان بقاء المريض تحت الملاحظة الفائقة لسلامته.</span>
                </div>
              </div>
            </div>
          )}

          {/* HOME SAFETY CHARTER CONTENT */}
          {activeTab === 'charter' && (
            <div className="space-y-5">
              <div className="flex items-center gap-2 text-[#007A78] border-b border-slate-100 pb-2">
                <Heart className="h-5.5 w-5.5 shrink-0 fill-[#007A78]/10" />
                <h4 className="text-base sm:text-lg font-bold">ميثاق الأمان والوقار لكافة البيوت</h4>
              </div>

              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-semibold">
                أمان عائلاتنا واستقرار منازلكم هو غايتنا المطلقة. صممنا ميثاق الأمان ليكون العهد الراسخ الذي نلتزم به في المنار لصنع أفضل تجربة استشفاء معافاة.
              </p>

              <div className="space-y-3.5 pt-2">
                <div className="p-4 bg-slate-50 rounded-2xl space-y-1 border border-slate-100">
                  <span className="block font-bold text-slate-900 text-sm">١. المعايير الصارمة للتحقيق السلوكي والأخلاقي</span>
                  <span className="block text-xs text-slate-500 leading-relaxed font-semibold">يخضع جميع مقدمي الرعاية بالمنار لبحث سيرة ذاتية وجنائية دقيق، وفحص دوري للمخدرات، واختبار نزاهة أخلاقية وسلوكية صارم قبل السماح لهم بدخول بيوت العملاء لضمان الأمان والخصوصية التامة.</span>
                </div>

                <div className="p-4 bg-slate-50 rounded-2xl space-y-1 border border-slate-100">
                  <span className="block font-bold text-[#007A78] text-sm">٢. بروتوكول مكافحة العدوى والوقاية المعتمد</span>
                  <span className="block text-xs text-slate-500 leading-relaxed font-semibold">تلتزم طواقم التمريض لدينا بارتداء المريلة الطبية والكمامات واستعمال حقيبة مكافحة العدوى المعقمة ومواد الفحص المطهّرة الموصى بها رسمياً للوقاية الشديدة ضد الميكروبات ونقل الفيروسات لمرضانا.</span>
                </div>

                <div className="p-4 bg-slate-50 rounded-2xl space-y-1 border border-slate-100">
                  <span className="block font-bold text-slate-900 text-sm">٣. الإشراف الطبي الاستشاري عن بعد</span>
                  <span className="block text-xs text-slate-500 leading-relaxed font-semibold">لا يعمل الممرض أو الممرضة منفردين؛ بل يحظى كادر التمريض بدعم وإشراف صلب ومستمر من الدكتور المشرف بالمنار لمراجعة الجرعات والنبض والضغط، مما يمننع وقوع أي خطأ طبي.</span>
                </div>

                <div className="p-4 bg-slate-50 rounded-2xl space-y-1 border border-slate-100">
                  <span className="block font-bold text-slate-900 text-sm">٤. وقار التقاليد والخصوصية الأسرية بمصر</span>
                  <span className="block text-xs text-slate-500 leading-relaxed font-semibold">نراعي العادات الأصيلة لأهلنا في مصر بكافة المحافظات، مع حسن الخلق والوقار والتعاطف الإنساني في معايشة المريض ومساعدته ببالغ الصبر والرحمة.</span>
                </div>
              </div>
            </div>
          )}

          {/* DIRECT CALL / CONTACT DETAILS */}
          {activeTab === 'contact' && (
            <div className="space-y-6">
              <div className="flex items-center gap-2 text-[#007A78] border-b border-slate-100 pb-2">
                <PhoneCall className="h-5.5 w-5.5 shrink-0" />
                <h4 className="text-base sm:text-lg font-bold">تواصل مباشر وغرفة العمليات</h4>
              </div>

              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-semibold">
                غرفة العمليات المركزية للمفوض المشرف بالمنار للخدمات الطبية المنزلية تعمل على مدار الساعة طيلة أيام الأسبوع لمساعدتكم الفورية وإجابة تساؤلاتكم.
              </p>

              {/* Direct Card links */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* Calling link */}
                <a 
                  href="tel:01095202588"
                  className="p-5 rounded-2xl border border-slate-100 bg-[#fafbff] hover:border-[#007A78] hover:bg-teal-50/20 transition-all flex items-start gap-4 text-right"
                >
                  <div className="h-10 w-10 bg-teal-50 text-[#007A78] rounded-xl flex items-center justify-center shrink-0">
                    <PhoneCall className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="block text-[11px] text-slate-400 font-bold">الخط الساخن المباشر</span>
                    <span className="block text-sm font-bold text-slate-800 mt-1">اتصل بالمدير المناوب</span>
                    <span className="block text-xs font-mono text-[#007A78] font-bold mt-1" dir="ltr">01095202588</span>
                  </div>
                </a>

                 {/* WhatsApp Chat link */}
                <a 
                  href="https://wa.me/201095202588"
                  target="_blank"
                  rel="noreferrer"
                  className="p-5 rounded-2xl border border-slate-100 bg-[#fafbff] hover:border-emerald-500 hover:bg-emerald-50/20 transition-all flex items-start gap-4 text-right"
                >
                  <div className="h-10 w-10 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center shrink-0">
                    <MessageSquare className="h-5 w-5 fill-emerald-600 text-emerald-50" />
                  </div>
                  <div>
                    <span className="block text-[11px] text-slate-400 font-bold">عبر تطبيق الـ WhatsApp</span>
                    <span className="block text-sm font-bold text-slate-800 mt-1">المراسلة والتقارير الفورية</span>
                    <span className="block text-xs font-mono text-emerald-600 font-bold mt-1" dir="ltr">01095202588</span>
                  </div>
                </a>

              </div>

              <div className="p-4 rounded-2xl bg-teal-50/30 border border-teal-100 flex items-start gap-3 text-xs text-slate-600 leading-relaxed font-semibold">
                <span className="text-base">📍</span>
                <div>
                  <span className="block font-bold text-slate-800">التغطية والمقر المعتمد بمصر</span>
                  <span className="block text-slate-500 mt-0.5">ندير مكاتب تنسيق للفرق الطبية الموزعة استراتيجياً بجميع المحافظات لنصل لبيتكم بأسرع وقت (من الإسكندرية والوجه البحري وصولاً لمدن الصعيد وأسوان).</span>
                </div>
              </div>

            </div>
          )}

        </div>

        {/* Footer actions inside modal */}
        <div className="p-5 border-t border-slate-100 bg-slate-50 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-1.5 text-[10px] text-slate-400 font-bold">
            <span>المنار للخدمات الطبية - جمهورية مصر العربية</span>
            <span className="text-rose-500 animate-pulse">❤️</span>
          </div>

          <button
            onClick={onClose}
            className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-[#007A78] hover:bg-[#005e5d] text-white font-bold text-xs sm:text-sm text-center cursor-pointer shadow-sm"
          >
            فهمت ذلك وموافق
          </button>
        </div>

      </div>

    </div>
  );
}
