import { useState } from 'react';
import { FAQS_LIST } from '../data';
import { ChevronDown, HelpCircle, ArrowLeft } from 'lucide-react';

export default function FAQ() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [expandedFaqId, setExpandedFaqId] = useState<string | null>(null);

  const categories = [
    { id: 'all', name: 'كل الأسئلة' },
    { id: 'general', name: 'إرشادات عامة' },
    { id: 'nursing', name: 'خدمات التمريض والمزاولة' },
    { id: 'fees', name: 'التسعير والباقات' },
    { id: 'emergencies', name: 'الطوارئ والضمان' }
  ];

  const filteredFaqs = selectedCategory === 'all'
    ? FAQS_LIST
    : FAQS_LIST.filter(f => f.category === selectedCategory);

  const toggleFaq = (id: string) => {
    if (expandedFaqId === id) {
      setExpandedFaqId(null);
    } else {
      setExpandedFaqId(id);
    }
  };

  return (
    <section id="faqs" className="py-20 md:py-28 bg-[#f8fafc]/55 border-y border-slate-100 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-14">
          <span className="text-xs font-bold tracking-wider uppercase text-teal-600 block mb-2">استفساراتكم الطبية تهمنا</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight">الأسئلة الشائعة وإجابات الأخصائيين</h2>
          <p className="text-sm sm:text-base text-slate-500 mt-2.5 font-semibold">
            كل المعلومات والأجوبة التي سألت عنها العائلات حول الرعاية الطبية المنزلية في مصر مجابة بشهادة مشرفينا.
          </p>
        </div>

        {/* Dynamic Category selectors */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10 max-w-xl mx-auto border-b border-slate-100 pb-3">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                setSelectedCategory(cat.id);
                setExpandedFaqId(null);
              }}
              className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all duration-155 cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-teal-50 text-teal-700 border border-teal-100'
                  : 'bg-white text-slate-500 hover:text-slate-800 border border-transparent'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Accordion FAQ Grid */}
        <div className="space-y-4">
          {filteredFaqs.map((faq) => {
            const isExpanded = expandedFaqId === faq.id;
            return (
              <div
                key={faq.id}
                className={`rounded-2xl transition-all duration-250 border ${
                  isExpanded
                    ? 'bg-white border-teal-100 shadow-sm'
                    : 'bg-white border-slate-100'
                }`}
              >
                {/* Trigger Button */}
                <button
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full p-5 sm:p-6 text-right flex items-center justify-between gap-4 cursor-pointer focus:outline-none"
                  id={`faq-trigger-${faq.id}`}
                >
                  <div className="flex items-start gap-3.5 text-right">
                    <HelpCircle className={`h-5 w-5 shrink-0 mt-0.5 ${isExpanded ? 'text-teal-600' : 'text-slate-400'}`} />
                    <span className={`text-sm sm:text-base font-bold ${isExpanded ? 'text-teal-700' : 'text-slate-800'}`}>
                      {faq.question}
                    </span>
                  </div>
                  
                  <div className={`h-8 w-8 rounded-full bg-slate-50 flex items-center justify-center shrink-0 transition-transform duration-250 ${
                    isExpanded ? 'rotate-180 bg-teal-50 text-teal-600' : 'text-slate-400'
                  }`}>
                    <ChevronDown className="h-4 w-4" />
                  </div>
                </button>

                {/* Collapsible content section */}
                <div className={`overflow-hidden transition-all duration-300 ease-in-out ${
                  isExpanded ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                }`}>
                  <div className="px-5 sm:px-6 pb-6 text-xs sm:text-sm text-slate-600 leading-relaxed font-semibold border-t border-slate-100/50 pt-4 pr-12">
                    {faq.answer}
                  </div>
                </div>

              </div>
            );
          })}
        </div>

        {/* Dynamic Contact helper below */}
        <div className="mt-14 p-5 rounded-2xl bg-white border border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-5 text-right">
          <div>
            <span className="block font-bold text-slate-800 text-sm sm:text-base">لديك سؤال آخر لم نجب عليه هنا؟</span>
            <span className="block text-xs text-slate-500 font-semibold mt-0.5">مشرفنا الطبي دائما في الانتظار للإجابة على تساؤلاتك أو طلب كشف عاجل.</span>
          </div>
          
          <a
            href="#contact"
            className="w-full sm:w-auto px-5 py-3 rounded-xl bg-[#007A78] hover:bg-[#005e5d] text-white text-xs sm:text-sm font-bold shadow-md text-center flex items-center justify-center gap-1.5"
          >
            <span>استفسر الآن</span>
            <ArrowLeft className="h-4 w-4" />
          </a>
        </div>

      </div>
    </section>
  );
}
