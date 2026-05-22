import { ShieldCheck, UserCheck, Award, Heart, CheckCircle2, Clock, Zap, Home, Stethoscope } from 'lucide-react';
// @ts-ignore
import teamImage from '../assets/images/medical_team_portrait_1779282753304.png';

export default function AboutHistory() {
  const stats = [
    { value: '+١٥,٠٠٠', label: 'زيارة طبية وتمريضية ناجحة بمصر' },
    { value: '١٠٠٪', label: 'كوادر مؤهلة ومرخصة بمزاولة المهنة' },
    { value: '٤.٩ / ٥', label: 'مستوى رضا وتقييم العائلات وعملائنا' },
    { value: '٢٤ / ٧', label: 'متابعة وإشراف طبي واستجابة فورية' }
  ];

  const accreditations = [
    {
      title: 'ترخيص وزارة الصحة',
      desc: 'مصرح ومسجل رسمياً لتقديم الرعاية الطبية والتمريض المنزلي الآمن.',
      icon: ShieldCheck,
      org: 'وزارة الصحة المصرية'
    },
    {
      title: 'شهادة الجودة الطبية والمطابقة',
      desc: 'نتبع أعلى بروتوكولات مكافحة العدوى والوقاية وتغطية المرضى.',
      icon: MedalIcon,
      org: 'المعايير المعتمدة'
    },
    {
      title: 'نقابة التمريض المصرية',
      desc: 'جميع ممرضينا وممرضاتنا يحملون كارنيه مزاولة المهنة والنقابة مع رخص سارية.',
      icon: UserCheck,
      org: 'النقابة العامة للتمريض'
    }
  ];

  const whyChooseUsList = [
    {
      title: 'طاقم طبي مرخص ومعتمد',
      desc: 'جميع أطبائنا وممرضينا مرخصون ومعتمدون رسمياً بمستندات مزاولة المهنة الطبية من وزارة الصحة لضمان أمان عائلتكم.',
      icon: ShieldCheck,
      color: 'bg-emerald-50 text-emerald-600 border-emerald-100'
    },
    {
      title: 'متاحون على مدار الساعة طوال الأسبوع',
      desc: 'نعمل ٢٤ ساعة في اليوم، ٧ أيام في الأسبوع لاستقبال الحالات الطارئة وتوفير الإقامة التمريضية المستقرة دون انقطاع.',
      icon: Clock,
      color: 'bg-teal-50 text-teal-600 border-teal-100'
    },
    {
      title: 'استجابة وتلبية فورية عاجلة',
      desc: 'نصل إليكم في غضون ساعات قليلة لتركيب المحاليل أو غيار جراحي عقب الفحص السريري العاجل لضمان سرعة العلاج.',
      icon: Zap,
      color: 'bg-emerald-50 text-emerald-600 border-emerald-100'
    },
    {
      title: 'أطباء وممرضون ذوو خبرة مستشفيات كبرى',
      desc: 'ننتقي أفضل ممرضي العناية المركزة (ICU) وأخصائيي الطوارئ ممن يتمتعون بنزاهة وخبرة لا تقل عن ٥ سنوات.',
      icon: Stethoscope,
      color: 'bg-teal-50 text-teal-600 border-teal-100'
    },
    {
      title: 'راحة المنزل والخصوصية التامة',
      desc: 'يستشفى المريض داخل غرفته المحاطة بدعمه العائلي الدافئ بوقار تام بعيداً عن صخب وعدوى المشافي وبأعلى قدر من الأمان.',
      icon: Home,
      color: 'bg-emerald-50 text-emerald-600 border-emerald-100'
    },
    {
      title: 'طاقم تمريض من جنسيات متعددة',
      desc: 'نوفر كادر تمريض وجليسات مصريين وأجانب لنلبي رغبات كافة الجنسيات المقيمة والعرب بمصر وفق أعلى درجات التفهم لمساعدة عائلتكم.',
      icon: UserCheck,
      color: 'bg-teal-50 text-teal-600 border-teal-100'
    }
  ];

  function MedalIcon(props: any) {
    return <Award {...props} />;
  }

  return (
    <section id="about" className="py-20 md:py-28 bg-white border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Accreditations Row Cards */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#007A78]">الاعتمادات والموثوقية القانونية والطبية</h2>
          <p className="text-sm sm:text-base text-slate-500 mt-2.5">
            نحرص في مؤسسة المنار على تطبيق ومطابقة أعلى معايير الجودة والسلامة القانونية لضمان راحة وخصوصية أسركم بمصر.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-24">
          {accreditations.map((acc, idx) => {
            const IconComponent = acc.icon;
            return (
              <div 
                key={idx} 
                className="p-6 rounded-2xl bg-slate-50/60 border border-slate-100 shadow-xs hover:shadow-md transition-shadow flex items-start gap-4 text-right"
              >
                <div className="h-12 w-12 rounded-xl bg-teal-50 flex items-center justify-center text-teal-700 shrink-0">
                  <IconComponent className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-sm sm:text-base font-bold text-slate-900">{acc.title}</h3>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed font-medium">{acc.desc}</p>
                  <span className="inline-block text-[10px] tracking-wider font-bold text-teal-700 mt-2.5 bg-teal-50 px-2.5 py-0.5 rounded-md">
                    {acc.org}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Why Choose Us Section */}
        <div id="why-choose-us" className="mb-24 scroll-mt-20">
          <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
            <span className="text-xs font-bold text-teal-600 tracking-wider uppercase">مميزات الخدمة</span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#007A78]">
              لماذا تختار المنار للخدمات الطبية المنزلية لرعايتكم المنزلية؟
            </h2>
            <p className="text-sm sm:text-base text-slate-500 max-w-2xl mx-auto leading-relaxed">
              نفخر بتقديم خدمات تتكامل فيها الرحمة الإنسانية والخبرة الطبية والدعم المستمر لتلبية تطلعات العائلات بمصر.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {whyChooseUsList.map((item, idx) => {
              const IconComponent = item.icon;
              return (
                <div 
                  key={idx}
                  className="bg-white p-7 rounded-3xl border border-slate-100 shadow-xs hover:border-teal-250 hover:shadow-md transition-all text-right flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className={`h-12 w-12 rounded-2xl flex items-center justify-center border shrink-0 ${item.color}`}>
                      <IconComponent className="h-6 w-6" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-tight">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-semibold">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Dynamic Storytelling with Team Photo */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Photos Side */}
          <div className="lg:col-span-5 relative order-last lg:order-first">
            <div className="absolute inset-x-0 bottom-[-5%] top-[10%] bg-teal-50/50 rounded-[40px] -z-10" />
            
            <div className="rounded-3xl overflow-hidden border-4 border-white shadow-xl">
              <img 
                src={teamImage} 
                alt="فريق أطباء وتمريض المنار بمصر" 
                className="w-full h-auto object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Micro Badge inside image wrapper */}
            <div className="absolute -bottom-5 right-6 bg-[#007A78] text-white px-5 py-3.5 rounded-2xl shadow-xl flex items-center gap-2.5">
              <Heart className="h-5 w-5 fill-white text-white animate-pulse" />
              <div>
                <span className="block text-xs text-teal-100 font-bold leading-none font-semibold">فريق طبي وإنساني مرخص</span>
                <span className="block text-sm font-bold mt-1 leading-none">خريجي كليات الطب والتمريض بمصر</span>
              </div>
            </div>

          </div>

          {/* Context Side */}
          <div className="lg:col-span-7 flex flex-col space-y-6 text-right">
            
            <div className="space-y-3">
              <span className="text-xs font-bold tracking-wider uppercase text-teal-650">عن المنار للخدمات الطبية المنزلية</span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
                قصة رعاية: نبضٌ مخلص لخدمة وسلامة أهلنا في مصر
              </h2>
            </div>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-semibold">
              تأسست المنار للخدمات الطبية المنزلية لتكون الشريك الأكثر موثوقية وأماناً للعائلات المصرية والقطاع الطبي، لنسهل على المرضى وكبار السن التعافي والاستشفاء في أجواء بيوتهم الدافئة والمحاطة بطواقمنا المؤهلة بدلاً من المبيت المرهق بالغرف والعيادات المكلفة.
            </p>

            <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-bold">
              نحن نؤمن بأن التعافي يبدأ بالاحترام، الخصوصية، والوقار الإنساني المتقن. يحظى أفراد التمريض لدينا برقابة طبية استشارية متصلة لتنفيذ خطط العلاج، تركيب قسطرة البول، غيار الحروق والجروح المعقدة، والالتزام بمستهلكات الوقاية ومطابقة العدوى المعتمدة من وزارة الصحة المصرية.
            </p>

            {/* Core Features List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="flex items-center gap-2 text-slate-700 font-bold">
                <CheckCircle2 className="h-4.5 w-4.5 text-[#007A78] shrink-0" />
                <span className="text-xs sm:text-sm font-bold">إشراف استشاري دوري مستمر</span>
              </div>
              <div className="flex items-center gap-2 text-slate-700 font-bold">
                <CheckCircle2 className="h-4.5 w-4.5 text-[#007A78] shrink-0" />
                <span className="text-xs sm:text-sm font-bold">التزام صارم بحقيبة مكافحة العدوى</span>
              </div>
              <div className="flex items-center gap-2 text-slate-700 font-bold">
                <CheckCircle2 className="h-4.5 w-4.5 text-[#007A78] shrink-0" />
                <span className="text-xs sm:text-sm font-bold">تقارير طبية ويومية تسلم للأهل والأطباء</span>
              </div>
              <div className="flex items-center gap-2 text-slate-700 font-bold">
                <CheckCircle2 className="h-4.5 w-4.5 text-[#007A78] shrink-0" />
                <span className="text-xs sm:text-sm font-bold">ورديات مرنة تبدأ من زيارة سريعة للإقامة كاملة</span>
              </div>
            </div>

            {/* Dashboard Stats Panel */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-slate-100">
              {stats.map((st, i) => (
                <div key={i} className="space-y-1">
                  <span className="block text-xl sm:text-2xl font-black text-teal-700">{st.value}</span>
                  <span className="block text-[10px] text-slate-400 font-bold leading-normal">{st.label}</span>
                </div>
              ))}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
