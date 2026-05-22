import React, { useState } from 'react';
import { MessageSquare, Phone, Mail, MapPin, CheckCircle2, ShieldCheck, ArrowLeft } from 'lucide-react';
import { HEALTH_SERVICES } from '../data';

export default function ContactSection() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(HEALTH_SERVICES[0]?.title || 'تمريض منزلي شامل');
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!name.trim() || !phone.trim()) {
      setErrorMsg('فضلاً أكمل كافة البيانات الأساسية.');
      return;
    }

    const egregex = /^(010|011|012|015)[0-9]{8}$/;
    if (!egregex.test(phone.replace(/\s+/g, ''))) {
      setErrorMsg('يرجى كتابة رقم هاتف مصري صحيح مكون من ١١ رقم.');
      return;
    }

    // Call background API to log this consultation as a booking list item
    fetch('/api/bookings', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        serviceId: 'consultation-request',
        appointmentDate: new Date().toISOString().split('T')[0],
        appointmentSlot: 'استشارة فورية عاجلة',
        patientName: name,
        patientPhone: phone,
        patientAddress: 'تم الطلب عبر نموذج الاستشارة المجانية بالموقع',
        patientNotes: `طلب استشارة مجانية عاجلة بخصوص: ${service}`
      })
    })
    .then(res => res.json())
    .catch(err => console.error("Background logging error:", err));

    setSuccess(true);

    // Prepare WhatsApp Message and open directly to the coordinator number
    const text = `السلام عليكم يا دكتور، أود الحصول على استشارة طبية مجانية عاجلة من المنار:
• الاسم بالكامل لطالب الاستشارة: *${name}*
• رقم الهاتف المحمول للتواصل: *${phone}*
• الخدمة المطلوبة والاستفسار عنها: *${service}*

💡 تم تسجيل طلبنا بوزارة التنسيق والمنار، أرجو الإفادة بالرأي الطبي والمشرف المتواجد حالياً بمحافظتنا لتغطية الحالة.`;

    const shareUrl = `https://api.whatsapp.com/send?phone=201095202588&text=${encodeURIComponent(text)}`;

    // Redirect to direct coordinator chat
    setTimeout(() => {
      window.open(shareUrl, '_blank') || (window.location.href = shareUrl);
    }, 1200);
  };

  return (
    <section id="contact" className="py-20 bg-gradient-to-tr from-slate-900 to-[#003B3A] text-white relative overflow-hidden">
      
      {/* Abstract Grid background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-20" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Right Column: Key Contacts */}
          <div className="lg:col-span-6 space-y-8 text-right">
            
            <div className="space-y-3">
              <span className="text-xs font-bold tracking-wider text-teal-400 uppercase block">تواصل مباشر بكل خصوصية</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                فريقنا متاح لمساعدتكم <br />
                في أي وقت على مدار الساعة
              </h2>
              <p className="text-sm sm:text-base text-slate-205 max-w-lg leading-relaxed font-semibold text-teal-100">
                طاقمنا في المنار للخدمات الطبية المنزلية جاهز للرد الفوري على استفساراتكم وحجز الزيارات المنزلية وتنسيق الأطباء الاستشاريين. اختر طريقتك المفضلة للتواصل معنا.
              </p>
            </div>

            {/* Direct Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* WhatsApp card */}
              <a
                href="https://wa.me/201095202588"
                target="_blank"
                rel="noreferrer"
                className="p-5 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors flex items-start gap-4 text-right"
              >
                <div className="h-11 w-11 rounded-xl bg-[#25D366]/10 text-[#25D366] flex items-center justify-center shrink-0">
                  <MessageSquare className="h-5.5 w-5.5 fill-current" />
                </div>
                <div>
                  <span className="block text-xs text-teal-300 font-bold">المراسلة الفورية</span>
                  <span className="block text-sm font-bold mt-1">واتساب الأعمال</span>
                  <span className="block text-xs font-mono text-teal-200 mt-0.5" dir="ltr">01095202588</span>
                </div>
              </a>

              {/* Call card */}
              <a
                href="tel:01095202588"
                className="p-5 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors flex items-start gap-4 text-right"
              >
                <div className="h-11 w-11 rounded-xl bg-teal-500/10 text-teal-400 flex items-center justify-center shrink-0">
                  <Phone className="h-5.5 w-5.5" />
                </div>
                <div>
                  <span className="block text-xs text-teal-300 font-bold">اتصال تليفوني</span>
                  <span className="block text-sm font-bold mt-1">الخط الساخن المباشر</span>
                  <span className="block text-xs font-mono text-[#25D366] mt-0.5" dir="ltr">01095202588</span>
                </div>
              </a>

              {/* Email Address card */}
              <a
                href="mailto:cvvvghj002@gmail.com"
                className="p-5 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors flex items-start gap-4 text-right"
              >
                <div className="h-11 w-11 rounded-xl bg-violet-400/10 text-violet-300 flex items-center justify-center shrink-0">
                  <Mail className="h-5.5 w-5.5" />
                </div>
                <div>
                  <span className="block text-xs text-teal-300 font-bold">راسلنا بملف المريض</span>
                  <span className="block text-sm font-bold mt-1">البريد الإلكتروني المباشر</span>
                  <span className="block text-xs text-teal-200 mt-1 overflow-hidden text-ellipsis max-w-[150px]" dir="ltr">
                    cvvvghj002@gmail.com
                  </span>
                </div>
              </a>

              {/* Coverage level indicator */}
              <div className="p-5 rounded-2xl bg-white/5 border border-white/10 flex items-start gap-4 text-right">
                <div className="h-11 w-11 rounded-xl bg-teal-500/10 text-teal-400 flex items-center justify-center shrink-0">
                  <MapPin className="h-5.5 w-5.5" />
                </div>
                <div>
                  <span className="block text-xs text-teal-200 font-bold">الانتشار الجغرافي</span>
                  <span className="block text-sm font-bold mt-1">بجميع محافظات مصر</span>
                  <span className="block text-xs text-teal-100 mt-0.5">من الإسكندرية لأسوان</span>
                </div>
              </div>

            </div>

          </div>

          {/* Left Column: Instant Free Consultation Form Card */}
          <div className="lg:col-span-6 max-w-md w-full mx-auto md:max-w-none">
            <div className="bg-white rounded-3xl p-6 sm:p-8 text-slate-800 shadow-2xl relative overflow-hidden">
              
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#007A78]" />

              {success ? (
                /* Success screen */
                <div className="text-center py-10 text-right flex flex-col items-center">
                  <div className="h-16 w-16 bg-emerald-50 rounded-full text-emerald-600 flex items-center justify-center mb-5 shrink-0">
                    <CheckCircle2 className="h-9 w-9" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 text-center">طلب الاستشارة وصل بنجاح!</h3>
                  <p className="text-xs sm:text-sm text-slate-500 mt-2.5 text-center leading-relaxed font-semibold">
                    نسعد بخدمتكم. تم قيد بياناتكم لفرع المشرفين الطبيين بالمنار للخدمات الطبية المنزلية، وسنتصل بكم فوراً عبر الهاتف <span className="font-bold text-teal-600">{phone}</span> لتوصيل الخدمة والإجابة عن كل أسئلتكم مجاناً.
                  </p>
                  
                  <button
                    onClick={() => {
                      setSuccess(false);
                      setName('');
                      setPhone('');
                    }}
                    className="mt-6 font-bold text-xs text-[#007A78] underline focus:outline-none cursor-pointer"
                  >
                    إرسال استشارة عن مريض آخر
                  </button>
                </div>
              ) : (
                /* Form Fields */
                <form onSubmit={handleInquirySubmit} className="space-y-5 text-right">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">احجز استشارة مجانية عاجلة</h3>
                    <p className="text-[11px] text-slate-400 font-semibold mt-0.5">اكتب بيانات طلبك وسيتصل بك أحد أطبائنا فوراً مجاناً</p>
                  </div>

                  {/* Name field */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-500 block">الاسم الكامل لطالب الاستشارة</label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="اكتب اسمك أو اسم قريب المريض"
                      className="w-full p-3.5 text-right text-xs sm:text-sm border border-slate-200 rounded-xl bg-slate-50/50 focus:bg-white focus:outline-none focus:border-teal-500 transition-colors"
                      id="consultation-name"
                      required
                    />
                  </div>

                  {/* Phone field */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-500 block">رقم هاتفك المحمول للتواصل (مصر)</label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="أدخل رقمك المصري (مثال: 01095202588)"
                      className="w-full p-3.5 text-right text-xs sm:text-sm border border-slate-200 rounded-xl bg-slate-50/50 focus:bg-white focus:outline-none focus:border-teal-500 transition-colors font-mono"
                      id="consultation-phone"
                      required
                    />
                  </div>

                  {/* Service Request field */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-500 block">ما الخدمة التي تود الاستفسار عنها؟</label>
                    <select
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="w-full p-3.5 text-right text-xs sm:text-sm border border-slate-200 rounded-xl bg-slate-50/50 focus:bg-white focus:outline-none focus:border-teal-500 transition-colors"
                      id="consultation-service"
                    >
                      {HEALTH_SERVICES.map((serv) => (
                        <option key={serv.id} value={serv.title}>
                          {serv.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  {errorMsg && (
                    <span className="block text-xs font-bold text-rose-600 animate-pulse">{errorMsg}</span>
                  )}

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-xl bg-[#007A78] hover:bg-[#005e5d] text-white font-bold text-xs sm:text-sm shadow-md transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                    id="submit-consultation-btn"
                  >
                    <span>طلب استشارة وفحص مجاني</span>
                    <ArrowLeft className="h-4 w-4" />
                  </button>

                  <div className="flex items-center gap-2 pt-2.5 border-t border-slate-100 text-[10px] text-slate-400 font-semibold justify-center leading-none">
                    <ShieldCheck className="h-4 w-4 text-emerald-600" />
                    <span>بيانات المريض تخضع لمواثيق السرية والوقار التام</span>
                  </div>

                </form>
              )}

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
