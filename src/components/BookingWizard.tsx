import { useState, useEffect } from 'react';
import { HEALTH_SERVICES } from '../data';
import { AppointmentSlot, Service } from '../types';
import { Calendar, Clock, User, Phone, Clipboard, ArrowLeft, ArrowRight, CheckCircle2, ShieldCheck, MessageSquare, MapPin, X } from 'lucide-react';

interface BookingWizardProps {
  preselectedServiceId?: string;
  onClose?: () => void;
}

export default function BookingWizard({ preselectedServiceId = '', onClose }: BookingWizardProps) {
  // Wizard flow states
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [selectedServiceId, setSelectedServiceId] = useState<string>(preselectedServiceId);
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>('');
  const [patientName, setPatientName] = useState<string>('');
  const [patientPhone, setPatientPhone] = useState<string>('');
  const [patientAddress, setPatientAddress] = useState<string>('');
  const [patientNotes, setPatientNotes] = useState<string>('');
  const [bookingSuccess, setBookingSuccess] = useState<boolean>(false);
  const [referenceNumber, setReferenceNumber] = useState<string>('');
  const [phoneError, setPhoneError] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [apiError, setApiError] = useState<string>('');
  const [cardImageSrc, setCardImageSrc] = useState<string>('');
  const [shareNotice, setShareNotice] = useState<string>('');

  // Generate card image automatically when reservation is successful
  useEffect(() => {
    if (bookingSuccess) {
      const timer = setTimeout(() => {
        const img = generateTicketImageBase64();
        if (img) {
          setCardImageSrc(img);
        }
      }, 150);
      return () => clearTimeout(timer);
    } else {
      setCardImageSrc('');
    }
  }, [bookingSuccess, selectedServiceId, selectedDate, selectedTimeSlot, patientName, patientPhone, patientAddress]);

  // Auto scroll to top of wizard on step changes
  useEffect(() => {
    const wizardEl = document.getElementById('booking-wizard-top');
    if (wizardEl) {
      wizardEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [currentStep]);

  // Adjust preselected service if passed dynamically
  useEffect(() => {
    if (preselectedServiceId) {
      setSelectedServiceId(preselectedServiceId);
    }
  }, [preselectedServiceId]);

  // Generate 7 upcoming calendar days
  const generateUpcomingDays = (): AppointmentSlot[] => {
    const days: AppointmentSlot[] = [];
    const weekdays = ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
    const months = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
    
    // Base date starts on May 20, 2026
    const baseDate = new Date('2026-05-20T13:11:31Z'); 

    for (let i = 0; i < 7; i++) {
      const d = new Date(baseDate);
      d.setDate(baseDate.getDate() + i);
      days.push({
        dayName: weekdays[d.getDay()],
        dayNumber: d.getDate(),
        monthName: months[d.getMonth()],
        dateString: d.toISOString().split('T')[0]
      });
    }
    return days;
  };

  const calendarDays = generateUpcomingDays();

  const timeSlots = [
    '09:00 ص',
    '10:30 ص',
    '12:00 م',
    '01:30 م',
    '03:00 م',
    '04:30 م',
    '06:00 م',
    '07:30 م'
  ];

  const selectedService: Service | undefined = HEALTH_SERVICES.find(s => s.id === selectedServiceId);

  // Form handling and validation
  const validateStep = (step: number, updateState: boolean = false): boolean => {
    if (step === 1) {
      return !!selectedServiceId;
    }
    if (step === 2) {
      return !!selectedDate && !!selectedTimeSlot;
    }
    if (step === 3) {
      if (updateState) {
        setPhoneError('');
      }
      if (!patientName.trim()) return false;
      if (!patientPhone.trim()) return false;
      if (!patientAddress.trim()) return false;
      
      // Basic check for Egyptian mobile format (010, 011, 012, 015)
      const cleanPhone = patientPhone.replace(/\s+/g, '');
      const egregex = /^(010|011|012|015)[0-9]{8}$/;
      if (!egregex.test(cleanPhone)) {
        if (updateState) {
          setPhoneError('فضلاً أدخل رقم هاتف مصري صحيح مكون من ١١ رقم (مثال: 01095202588)');
        }
        return false;
      }
      return true;
    }
    return false;
  };

  const handleNext = async () => {
    if (validateStep(currentStep, true)) {
      if (currentStep < 3) {
        setCurrentStep(currentStep + 1);
      } else {
        // Complete the reservation through the backend API
        setIsSubmitting(true);
        setApiError('');

        // Safe background API call to log booking
        fetch('/api/bookings', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            serviceId: selectedServiceId,
            appointmentDate: selectedDate,
            appointmentSlot: selectedTimeSlot,
            patientName,
            patientPhone,
            patientAddress,
            patientNotes
          })
        })
        .then(res => res.json())
        .then(data => {
          if (data.success && data.booking) {
            setReferenceNumber(data.booking.id);
          }
        })
        .catch(err => console.error("Background sync error:", err))
        .finally(() => {
          setIsSubmitting(false);
        });

        // Instantly transition to success screen and dispatch events
        const randomRef = `ALM-2026-EG${Math.floor(10000 + Math.random() * 90000)}`;
        setReferenceNumber(randomRef);
        setBookingSuccess(true);
        window.dispatchEvent(new Event('booking-created'));

        // Automatically trigger image sharing! This will generate the visual booking card, 
        // download/copy it, or show native sharing immediately.
        handleWhatsAppShare();
      }
    }
  };

  const handlePrev = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const resetBooking = () => {
    setCurrentStep(1);
    setSelectedDate('');
    setSelectedTimeSlot('');
    setPatientName('');
    setPatientPhone('');
    setPatientAddress('');
    setPatientNotes('');
    setBookingSuccess(false);
  };

  function formatSelectedDateArabic(dateStr: string): string {
    if (!dateStr) return '--';
    const day = calendarDays.find(d => d.dateString === dateStr);
    if (day) {
      return `${day.dayName}، ${day.dayNumber} ${day.monthName} ٢٠٢٦`;
    }
    // Parse dynamic custom dates
    try {
      const parts = dateStr.split('-');
      if (parts.length === 3) {
        const d = new Date(dateStr);
        if (!isNaN(d.getTime())) {
          const weekdays = ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
          const months = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
          return `${weekdays[d.getDay()]}، ${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`;
        }
      }
    } catch (e) {
      // fallback
    }
    return dateStr;
  };

  function generateTicketImageBase64(): string {
    const canvas = document.createElement('canvas');
    canvas.width = 600;
    canvas.height = 960;
    const ctx = canvas.getContext('2d');
    if (!ctx) return '';

    // Clear and draw ultra-clean background with premium light slate
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, 600, 960);

    // Subtle outer frame (Teal border)
    ctx.strokeStyle = '#007A78';
    ctx.lineWidth = 12;
    ctx.strokeRect(6, 6, 588, 948);

    // Inner slate line
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 2;
    ctx.strokeRect(20, 20, 560, 920);

    // Draw solid elegant deep teal header bar
    ctx.fillStyle = '#007A78';
    ctx.fillRect(20, 20, 560, 160);

    // Gold decorative accent bottom line for header
    ctx.fillStyle = '#fbbf24';
    ctx.fillRect(20, 178, 560, 4);

    // Plus medical symbol decoration on header sides
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
    ctx.lineWidth = 4;
    // Draw left cross
    ctx.beginPath();
    ctx.moveTo(60, 75); ctx.lineTo(60, 105);
    ctx.moveTo(45, 90); ctx.lineTo(75, 90);
    ctx.stroke();
    // Draw right cross
    ctx.beginPath();
    ctx.moveTo(540, 75); ctx.lineTo(540, 105);
    ctx.moveTo(525, 90); ctx.lineTo(555, 90);
    ctx.stroke();

    // Header Content
    ctx.fillStyle = '#FFFFFF';
    ctx.textAlign = 'center';
    
    // Main Title
    ctx.font = 'bold 24px sans-serif';
    ctx.fillText('المنار للخدمات الطبية المنزلية', 300, 75);

    // Subtitle
    ctx.fillStyle = '#ccfbf1';
    ctx.font = 'bold 13px sans-serif';
    ctx.fillText('مؤسسة الرعاية الصحية والتمريض المنزلي المعتمد بمصر', 300, 110);

    // Card Type Title
    ctx.fillStyle = '#fef08a'; // custom elegant yellow-gold
    ctx.font = 'bold 15px sans-serif';
    ctx.fillText('• كارت تأكيد حجز الخدمة الطبية والزيارة لبيتك •', 300, 145);

    // Word Wrap Helper inside canvas context
    const getWrappedLines = (text: string, maxWidth: number): string[] => {
      const words = text.split(' ');
      const lines: string[] = [];
      let currentLine = '';
      for (let i = 0; i < words.length; i++) {
        const word = words[i];
        const testLine = currentLine ? currentLine + ' ' + word : word;
        const metrics = ctx.measureText(testLine);
        if (metrics.width > maxWidth && i > 0) {
          lines.push(currentLine);
          currentLine = word;
        } else {
          currentLine = testLine;
        }
      }
      if (currentLine) {
        lines.push(currentLine);
      }
      return lines;
    };

    // Bento Box Custom Renderer for visual modularity
    const drawBentoBox = (
      label: string,
      value: string,
      x: number,
      y: number,
      width: number,
      fontSize: number = 13
    ): number => {
      ctx.font = `bold ${fontSize}px sans-serif`;
      const paddingX = 20;
      const paddingY = 12;
      const maxTextWidth = width - (paddingX * 2) - 10;
      
      const valueLines = getWrappedLines(value, maxTextWidth);
      const lineGap = 6;
      const lineSpacing = fontSize + 6;
      const labelHeight = 12;
      const height = paddingY + labelHeight + lineGap + (valueLines.length * lineSpacing) + paddingY;

      // Draw pure white box interior
      ctx.fillStyle = '#FFFFFF';
      
      // Draw accurate rounded rectangle manually for compatibility
      const r = 12;
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.lineTo(x + width - r, y);
      ctx.quadraticCurveTo(x + width, y, x + width, y + r);
      ctx.lineTo(x + width, y + height - r);
      ctx.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
      ctx.lineTo(x + r, y + height);
      ctx.quadraticCurveTo(x, y + height, x, y + height - r);
      ctx.lineTo(x, y + r);
      ctx.quadraticCurveTo(x, y, x + r, y);
      ctx.closePath();
      ctx.fill();

      // Gray border
      ctx.strokeStyle = '#e2e8f0';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Right-side brand accent line
      ctx.fillStyle = '#007A78';
      ctx.beginPath();
      ctx.moveTo(x + width, y + r);
      ctx.lineTo(x + width, y + height - r);
      ctx.quadraticCurveTo(x + width, y + height, x + width - 4, y + height);
      ctx.lineTo(x + width - 4, y + r);
      ctx.quadraticCurveTo(x + width, y, x + width, y + r);
      ctx.closePath();
      ctx.fill();

      // Arabic formatting
      ctx.textAlign = 'right';

      // Label (Small text)
      ctx.fillStyle = '#64748b'; // soft slate
      ctx.font = 'bold 11px sans-serif';
      ctx.fillText(label, x + width - paddingX, y + paddingY + 8);

      // Value (bold, dark text)
      ctx.fillStyle = '#0f172a'; // rich deep slate
      ctx.font = `bold ${fontSize}px sans-serif`;
      
      let textY = y + paddingY + labelHeight + lineGap + fontSize;
      for (const line of valueLines) {
        ctx.fillText(line, x + width - paddingX, textY);
        textY += lineSpacing;
      }

      return height;
    };

    // Sequential dynamic Y rendering
    let currentY = 195;

    // 1. Service Block (Entire requested service title)
    const serviceTitle = selectedService?.title || 'تمريض ورعاية طبية منزلية وعناية معتمدة';
    currentY += drawBentoBox('الخدمة والرعاية الطبية المنزلية المطلوبة:', serviceTitle, 40, currentY, 520, 14) + 12;

    // 2. Date Block
    const timeValue = `${formatSelectedDateArabic(selectedDate)} (توقيت الزيارة: ${selectedTimeSlot})`;
    currentY += drawBentoBox('توقيت وموعد وصول الطاقم الطبي لبيتك:', timeValue, 40, currentY, 520) + 12;

    // 3. Name Block
    const nameValue = patientName || 'مريض غير مسجل';
    currentY += drawBentoBox('الاسم الكامل للمريض وطالب الخدمة:', nameValue, 40, currentY, 520) + 12;

    // 4. Phone Block
    const phoneValue = patientPhone || '01095202588';
    currentY += drawBentoBox('رقم الهاتف للتواصل وتأكيد المعاينة الفورية:', phoneValue, 40, currentY, 520) + 12;

    // 5. Address Block (Wrapped completely)
    const addressValue = patientAddress || 'جمهورية مصر العربية';
    currentY += drawBentoBox('عنوان الإقامة ومقر الزيارة المنزلية بدقة:', addressValue, 40, currentY, 520) + 12;

    // 6. Pricing Block
    const pricingValue = 'تحدد نهائياً مع الدكتور المشرف بعد مراجعة الجنسية وبحث حالة المريض والمستلزمات الطبية المطلوبة لتجهيز الزيارة';
    currentY += drawBentoBox('تسعير الخدمة وباقات الرعاية للمريض:', pricingValue, 40, currentY, 520, 11) + 12;

    // Footer divider line
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(40, 810);
    ctx.lineTo(560, 810);
    ctx.stroke();

    // Footer Info
    ctx.fillStyle = '#64748b';
    ctx.textAlign = 'center';
    ctx.font = 'bold 12px sans-serif';
    ctx.fillText('للتواصل المباشر مع أطباء التنسيق ومتابعة الحالة بالمنار:', 300, 840);

    ctx.fillStyle = '#007A78';
    ctx.font = 'bold 24px monospace';
    ctx.fillText('01095202588', 300, 880);

    ctx.fillStyle = '#94a3b8';
    ctx.font = '10px sans-serif';
    ctx.fillText('بطاقة إلكترونية رسمية معتمدة من المنار للخدمات الطبية المنزلية بمصر', 300, 915);

    return canvas.toDataURL('image/png');
  };

  function dataURLtoBlob(dataurl: string): Blob {
    const arr = dataurl.split(',');
    const mime = arr[0].match(/:(.*?);/)?.[1] || 'image/png';
    const bstr = atob(arr[1]);
    let n = bstr.length;
    const u8arr = new Uint8Array(n);
    while (n--) {
      u8arr[n] = bstr.charCodeAt(n);
    }
    return new Blob([u8arr], { type: mime });
  }

  function handleDownloadTicket() {
    const dataUrl = generateTicketImageBase64();
    if (!dataUrl) return;
    const link = document.createElement('a');
    link.download = `almanar-booking-card.png`;
    link.href = dataUrl;
    link.click();
  }

  async function handleWhatsAppShare() {
    setIsSubmitting(true);
    setShareNotice('');
    try {
      const dataUrl = generateTicketImageBase64();
      if (!dataUrl) {
        throw new Error('فشل توليد صورة كارت الحجز.');
      }

      // Convert base64 to Blob 100% synchronously
      const blob = dataURLtoBlob(dataUrl);

      // 1. Download the image automatically to device
      handleDownloadTicket();

      // 2. Try to copy the image to clipboard for quick paste inside WhatsApp
      let copySuccess = false;
      try {
        if (navigator.clipboard && typeof ClipboardItem !== 'undefined') {
          const item = new ClipboardItem({ [blob.type]: blob });
          await navigator.clipboard.write([item]);
          copySuccess = true;
        }
      } catch (clipErr) {
        console.warn("Clipboard write failed, using fallback download only:", clipErr);
      }

      // 3. Inform the user clearly and open WhatsApp
      if (copySuccess) {
        setShareNotice('📥 تم تحميل كارت الحجز كصورة إلى جهازك ونسخه في الحافظة تلقائياً! \n\n جاري فتح شات دكتور التنسيق مباشرة الآن.. فقط اعلم "لصق (Paste)" داخل المحادثة لإرسال الكارت فوراً 🟢');
      } else {
        setShareNotice('📥 تم تحميل كارت الحجز كصورة إلى جهازك تلقائياً! \n\n جاري فتح شات الدكتور المشرف الآن لترسل له كارت الحجز من الاستوديو/الصور الخاصة بك لتأكيد الزيارة 🟢');
      }

      // 4. Redirect to specific supervisor WhatsApp immediately
      setTimeout(() => {
        const shareUrl = getWhatsAppShareUrl();
        window.open(shareUrl, '_blank') || (window.location.href = shareUrl);
      }, 3000);

    } catch (err: any) {
      console.error("Image sharing workflow failed:", err);
      // Fallback
      handleDownloadTicket();
      setShareNotice('📥 تم تحميل كارت الحجز في جهازك بنجاح. سنفتح لك شات الدكتور المشرف الآن.');
      
      setTimeout(() => {
        const shareUrl = getWhatsAppShareUrl();
        window.open(shareUrl, '_blank') || (window.location.href = shareUrl);
      }, 2000);
    } finally {
      setIsSubmitting(false);
    }
  }

  function getWhatsAppShareUrl(): string {
    const text = `السلام عليكم يا دكتور، أود تأكيد حجز خدمة الرعاية الطبية المنزلية مع المنار:
• الخدمة المطلوبة بالمنزل: *${selectedService?.title || 'تمريض/رعاية طبية'}*
• الاسم الكامل للمريض: *${patientName}*
• رقم هاتفي المحمول للتواصل: *${patientPhone}*
• الموعد المختار: *${formatSelectedDateArabic(selectedDate)} - ${selectedTimeSlot}*
• العنوان المفصل للزيارة: *${patientAddress}*
• التفاصيل الإضافية للتجهيز: *${patientNotes || 'لا توجد ملاحظات إضافية'}*
• القيمة والتكلفة: *تحدد مع الدكتور المشرف بعد الاطلاع على الجنسية وحالة المريض*`;
    return `https://api.whatsapp.com/send?phone=201095202588&text=${encodeURIComponent(text)}`;
  }

  return (
    <div id="booking-wizard-top" className="w-full scroll-mt-24">
      {bookingSuccess ? (
        /* Success Screen Overlay card */
        <div className="bg-white border border-slate-100 rounded-3xl p-8 sm:p-12 text-center max-w-2xl mx-auto shadow-xl text-right flex flex-col items-center">
          <div className="h-20 w-20 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mb-6">
            <CheckCircle2 className="h-10 w-10" />
          </div>
          
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 text-center leading-relaxed">تم إرسال طلب الحجز بنجاح!</h2>
          <p className="text-slate-500 mt-2.5 text-center text-sm sm:text-base leading-relaxed">
            نسعد بخدمتكم في <span className="font-bold text-[#007A78]">المنار للخدمات الطبية المنزلية</span>. يتواصل معكم الآن طبيبنا ومنسقنا المشرف لمراجعة الحالة وتأكيد وصول طاقمنا الطبي لبيتكم.
          </p>

          {/* Booking Info Receipt */}
          <div className="w-full bg-[#f8fafc] border border-slate-100 rounded-2xl p-6 my-8 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-400 font-bold">الخدمة المطلوبة:</span>
              <span className="text-xs sm:text-sm font-bold text-slate-800">{selectedService?.title}</span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-400 font-bold">الموعد المحدد:</span>
              <span className="text-xs sm:text-sm font-semibold text-slate-700">
                {formatSelectedDateArabic(selectedDate)} - {selectedTimeSlot}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-400 font-bold">المريض:</span>
              <span className="text-xs sm:text-sm font-bold text-slate-800">{patientName}</span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-400 font-bold">عنوان الزيارة المنزلية:</span>
              <span className="text-xs sm:text-sm font-bold text-slate-800 text-left">{patientAddress}</span>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-slate-100">
              <span className="text-xs text-slate-400 font-bold">تسعير الباقة الطبية:</span>
              <span className="text-sm font-bold text-emerald-800">يحدد بالتفصيل مع الدكتور المشرف حسب الجنسية</span>
            </div>
          </div>

          {/* Visual Interactive High-Fidelity Booking Card */}
          <div className="w-full mb-8">
            <h4 className="text-sm font-bold text-slate-700 text-center mb-3">كارت الحجز الرسمي والزيارة المعتمدة:</h4>
            {cardImageSrc ? (
              <div className="w-full max-w-sm mx-auto border border-slate-200 rounded-3xl overflow-hidden shadow-xl bg-slate-50 p-2 transition-all duration-300">
                <img 
                  src={cardImageSrc} 
                  alt="كارت حجز المنار" 
                  className="w-full rounded-2xl select-none"
                  referrerPolicy="no-referrer"
                />
                <div className="text-[11px] text-slate-500 text-center py-2 px-1 font-bold leading-normal">
                  💡 اضغط مطولاً على الصورة أعلاه لحفظ كارت الحجز مباشرة إلى جهازك!
                </div>
              </div>
            ) : (
              <div className="w-full py-12 flex flex-col items-center justify-center bg-slate-50 border border-slate-100 rounded-2xl gap-3">
                <span className="inline-block h-6 w-6 rounded-full border-2 border-slate-300 border-t-[#007A78] animate-spin" />
                <span className="text-xs text-slate-500 font-bold">جاري تصميم وتوقيع الكارت الطبي المعتمد للزيارة...</span>
              </div>
            )}
          </div>

          {/* Share notification banner if desktop/unsupported */}
          {shareNotice && (
            <div className="w-full bg-[#f0fdf4] border border-[#bbf7d0] text-[#166534] font-bold text-xs sm:text-sm p-4 rounded-2xl text-center leading-relaxed">
              {shareNotice}
            </div>
          )}

          {/* WhatsApp Direct Action Row and phone layout */}
          <div className="flex flex-col gap-4 w-full">
            <button
              onClick={handleDownloadTicket}
              className="w-full py-4 px-6 rounded-2xl bg-teal-50 hover:bg-teal-100 border-2 border-dashed border-[#007A78] text-[#007A78] font-bold text-xs sm:text-sm text-center flex items-center justify-center gap-2 shadow-sm cursor-pointer transition-all"
            >
              <Clipboard className="h-5 w-5" />
              <span>تحميل كارت الحجز الرسمي وصورة الزيارة المعتمدة للأستوديو 📥</span>
            </button>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full">
              <button
                onClick={handleWhatsAppShare}
                disabled={isSubmitting}
                className="flex-1 py-4 px-6 rounded-2xl bg-[#25D366] hover:bg-[#20ba5a] text-white font-bold text-sm text-center flex items-center justify-center gap-2 shadow-md cursor-pointer transition-all disabled:opacity-75 disabled:cursor-wait"
              >
                <MessageSquare className="h-5 w-5 fill-white" />
                <span>{isSubmitting ? 'جاري التحضير...' : 'إرسال وتأكيد الحجز عبر واتساب 🟢'}</span>
              </button>
              
              <a
                href="tel:01095202588"
                className="flex-1 py-4 px-6 rounded-2xl bg-[#007A78] hover:bg-[#005e5d] text-white font-bold text-sm text-center flex items-center justify-center gap-2 shadow-md cursor-pointer transition-all"
              >
                <Phone className="h-5 w-5" />
                <span>اتصل بالمشرف: 01095202588</span>
              </a>
            </div>
          </div>

          <button
            onClick={resetBooking}
            className="mt-6 text-xs text-slate-400 hover:text-[#007A78] font-bold underline cursor-pointer focus:outline-none"
          >
            حجز موعد لخدمة أو مريض آخر
          </button>
        </div>
      ) : (
        /* Wizard Form Block & Summary Drawer */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Main Booking Controls Frame */}
          <div className="lg:col-span-8 bg-white border border-slate-100 rounded-3xl p-6 sm:p-8 shadow-sm">
            
            {onClose && (
              <div className="flex justify-end -mt-2 -mr-2 mb-4">
                <button 
                  onClick={onClose}
                  className="p-2 bg-slate-50 text-slate-400 hover:text-slate-700 rounded-full transition-colors cursor-pointer"
                >
                  <X className="h-4.5 w-4.5" />
                </button>
              </div>
            )}

            {/* Steps Header Progress Tracker */}
            <div className="flex items-center justify-between mb-8 max-w-lg mx-auto relative">
              
              {/* Line background */}
              <div className="absolute top-1/2 left-4 right-4 h-0.5 bg-slate-100 -translate-y-1/2 z-0" />
              
              {/* Dynamic Progress Line colored */}
              <div 
                className="absolute top-1/2 right-4 h-0.5 bg-[#007A78] -translate-y-1/2 z-0 transition-all duration-300"
                style={{ 
                  left: currentStep === 1 ? '100%' : currentStep === 2 ? '50%' : '4%' 
                }}
              />

              {[
                { step: 1, name: 'اختيار الخدمة', icon: Clipboard },
                { step: 2, name: 'تحديد الموعد', icon: Calendar },
                { step: 3, name: 'بيانات المريض', icon: User }
              ].map((item) => {
                const stepIcon = item.icon;
                const isPassed = currentStep > item.step;
                const isActive = currentStep === item.step;

                return (
                  <div key={item.step} className="flex flex-col items-center relative z-10">
                    <div className={`h-11 w-11 rounded-full flex items-center justify-center font-bold text-sm transition-all duration-300 ${
                      isPassed 
                        ? 'bg-[#007A78] text-white shadow-md' 
                        : isActive 
                        ? 'bg-teal-50 border-2 border-[#007A78] text-teal-700 scale-110 shadow-sm' 
                        : 'bg-white border-2 border-slate-200 text-slate-400'
                    }`}>
                      {isPassed ? '✓' : item.step}
                    </div>
                    <span className={`text-[10px] sm:text-xs font-bold mt-2.5 transition-colors ${
                      isActive ? 'text-teal-700' : isPassed ? 'text-teal-850' : 'text-slate-400'
                    }`}>
                      {item.name}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* STEP 1: Service Category Selector */}
            {currentStep === 1 && (
              <div className="space-y-5">
                <div className="text-right">
                  <h3 className="text-lg font-bold text-slate-900">اختر الرعاية الطبية المطلوبة بالمنزل</h3>
                  <p className="text-xs text-slate-400 font-semibold mt-1">تحديد الخدمة أو كادر التمريض الذي يستلزمه المريض في البيت</p>
                </div>

                {/* Senior Support Guide */}
                <div className="p-4 bg-teal-50/50 border border-teal-100 rounded-2xl text-slate-800 text-xs sm:text-sm font-semibold flex items-start gap-3">
                  <span className="text-xl shrink-0 mt-0.5">👵</span>
                  <div>
                    <span className="font-bold text-teal-900 block mb-0.5 text-sm sm:text-base">توجيه إرشادي بسيط:</span>
                    <span className="text-slate-600 leading-relaxed block text-xs sm:text-sm">اضغط باختيارك على الرعاية المطلوبة بالأسفل ثم انزل نهاية المربع المفتوح واضغط على الزر الأخضر <strong className="text-[#007A78]">"التالي ومتابعة"</strong> للمرور للخطوة التالية.</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {HEALTH_SERVICES.map((serv) => {
                    const isSelected = selectedServiceId === serv.id;
                    return (
                      <button
                        key={serv.id}
                        onClick={() => setSelectedServiceId(serv.id)}
                        className={`p-4.5 rounded-2xl text-right transition-all duration-200 cursor-pointer border flex flex-col justify-between h-40 ${
                          isSelected
                            ? 'bg-teal-50/60 border-2 border-[#007A78] shadow-sm'
                            : 'bg-slate-50/50 border-slate-100 hover:bg-slate-50'
                        }`}
                        id={`select-service-option-${serv.id}`}
                      >
                        <div className="flex items-center justify-between w-full">
                          <span className="text-[10px] font-bold text-teal-700 bg-teal-50 px-2.5 py-0.5 rounded-md">{serv.averageDuration}</span>
                          <span className={`h-5 w-5 rounded-full border flex items-center justify-center shrink-0 ${
                            isSelected ? 'border-[#007A78] bg-[#007A78] text-white text-[10px]' : 'border-slate-300'
                          }`}>
                            {isSelected && '✓'}
                          </span>
                        </div>

                        <div className="mt-4">
                          <span className="block font-bold text-slate-900 text-sm sm:text-base leading-tight">{serv.title}</span>
                          <span className="block text-[10px] text-slate-500 font-semibold leading-relaxed mt-1 line-clamp-2">{serv.description}</span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* STEP 2: Calendar Slot Selection */}
            {currentStep === 2 && (
              <div className="space-y-6">
                
                <div className="p-4 bg-teal-50/50 border border-teal-100 rounded-2xl text-slate-800 text-xs sm:text-sm font-semibold flex items-start gap-3">
                  <span className="text-xl shrink-0 mt-0.5">📅</span>
                  <div>
                    <span className="font-bold text-teal-900 block mb-0.5 text-sm sm:text-base">حجز التاريخ والوقت:</span>
                    <span className="text-slate-600 leading-relaxed block text-xs sm:text-sm">اختر اليوم والوقت التقريبي لوصول طواقمنا لبيتكم لتنفيذ الرعاية والمحاليل الجراحية المطلوبة.</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="text-right">
                    <h3 className="text-lg font-bold text-slate-900">تحديد تاريخ الزيارة الطبية</h3>
                    <p className="text-xs text-slate-400 font-semibold">بإمكانك حجز المواعيد طوال الأسبوع</p>
                  </div>

                  <div className="flex items-center gap-3 overflow-x-auto py-3 px-1">
                    {calendarDays.map((day) => {
                      const isSelected = selectedDate === day.dateString;
                      return (
                        <button
                          key={day.dateString}
                          onClick={() => setSelectedDate(day.dateString)}
                          className={`flex-none w-20 py-4 rounded-2xl text-center border transition-all duration-200 cursor-pointer flex flex-col items-center justify-center ${
                            isSelected
                              ? 'bg-[#007A78] text-white border-2 border-teal-700 shadow-lg shadow-teal-600/15'
                              : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                          }`}
                          id={`date-slot-${day.dateString}`}
                        >
                          <span className={`block text-[11px] font-bold ${isSelected ? 'text-teal-100' : 'text-slate-400'}`}>
                            {day.dayName}
                          </span>
                          <span className="block text-lg font-black mt-1 leading-none">{day.dayNumber}</span>
                          <span className={`block text-[9px] font-bold mt-1 ${isSelected ? 'text-teal-200' : 'text-slate-400'}`}>
                            {day.monthName}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Dynamic Flexible Custom Date Picker to address May 27 etc */}
                  <div className="mt-4 p-4 rounded-2xl bg-teal-50/40 border border-teal-100 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="text-right">
                      <span className="text-xs sm:text-sm font-bold text-slate-800 block">أو اختر أي تاريخ مخصص تريده (مثلاً يوم ٢٧ أو أي يوم آخر):</span>
                      <span className="text-[10px] text-slate-500 block mt-0.5">بإمكانك حجز موعد زيارة في أي يوم تختاره لتناسب كافة ظروفكم وعائلاتكم</span>
                    </div>
                    <div className="relative w-full sm:w-auto shrink-0">
                      <input
                        type="date"
                        value={selectedDate}
                        onChange={(e) => setSelectedDate(e.target.value)}
                        className="w-full sm:w-auto px-4 py-2.5 rounded-xl border border-teal-200 bg-white text-slate-800 font-bold text-sm focus:outline-none focus:border-[#007A78] transition-colors cursor-pointer"
                        id="custom-date-picker"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-3 pt-3">
                  <div className="text-right">
                    <h3 className="text-base font-bold text-slate-900">الفترات المتاحة للزيارات</h3>
                    <p className="text-xs text-slate-400 font-semibold">اختر فترة الوصول التقريبية لسلامة ذويكم</p>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {timeSlots.map((time) => {
                      const isSelected = selectedTimeSlot === time;
                      return (
                        <button
                          key={time}
                          onClick={() => setSelectedTimeSlot(time)}
                          className={`p-3 rounded-xl border text-center font-bold text-xs sm:text-sm transition-all duration-150 cursor-pointer ${
                            isSelected
                              ? 'bg-teal-50 border-teal-300 text-teal-700 font-bold shadow-inner'
                              : 'bg-white border-slate-100 text-slate-600 hover:bg-slate-50'
                          }`}
                          id={`time-slot-${time.replace(/\s/g, '-')}`}
                        >
                          {time}
                        </button>
                      );
                    })}
                  </div>
                </div>

              </div>
            )}

            {/* STEP 3: Patient Information Forms */}
            {currentStep === 3 && (
              <div className="space-y-6">
                <div className="text-right">
                  <h3 className="text-lg font-bold text-slate-900">بيانات المريض للتواصل المباشر</h3>
                  <p className="text-xs text-slate-400 font-semibold mt-0.5">الملف الطبي محمي وتتم مراجعته استشارياً بسرية مطلقة</p>
                </div>

                <div className="p-4 bg-teal-50/50 border border-teal-100 rounded-2xl text-slate-800 text-xs sm:text-sm font-semibold flex items-start gap-3">
                  <span className="text-xl shrink-0 mt-0.5">🖊️</span>
                  <div>
                    <span className="font-bold text-teal-900 block mb-0.5 text-sm sm:text-base">توجيه نهائي:</span>
                    <span className="text-slate-600 leading-relaxed block text-xs sm:text-sm">أدخل اسم المريض الكريم ورقم الهاتف والعنوان المفصل في مصر، ثم اضغط زر "تأكيد الحجز النهائي".</span>
                  </div>
                </div>

                <div className="space-y-5">
                  {/* Patient Name input */}
                  <div className="space-y-2 text-right">
                    <label className="text-xs font-bold text-slate-600 block">الاسم الكامل للمريض</label>
                    <div className="relative flex items-center">
                      <input
                        type="text"
                        value={patientName}
                        onChange={(e) => setPatientName(e.target.value)}
                        placeholder="أدخل الاسم الثلاثي للمريض"
                        className="w-full p-4 pr-11 text-right text-sm border border-slate-200 rounded-2xl bg-[#f8fafc] focus:bg-white focus:outline-none focus:border-[#007A78] transition-colors"
                        id="patient-name-field"
                        required
                      />
                      <User className="absolute right-4 h-5 w-5 text-slate-400" />
                    </div>
                  </div>

                  {/* Patient phone input */}
                  <div className="space-y-2 text-right">
                    <label className="text-xs font-bold text-slate-600 block">رقم هاتفك المحمول للتواصل (مصر) *</label>
                    <div className="relative flex items-center">
                      <input
                        type="tel"
                        value={patientPhone}
                        onChange={(e) => setPatientPhone(e.target.value)}
                        placeholder="مثال: 01095202588"
                        className="w-full p-4 pr-11 text-right text-sm border border-slate-200 rounded-2xl bg-[#f8fafc] focus:bg-white focus:outline-none focus:border-[#007A78] transition-colors font-mono"
                        id="patient-phone-field"
                        required
                      />
                      <Phone className="absolute right-4 h-5 w-5 text-slate-400" />
                    </div>
                    {phoneError && (
                      <span className="block text-xs font-semibold text-rose-600 animate-pulse">{phoneError}</span>
                    )}
                  </div>

                  {/* Patient Address input */}
                  <div className="space-y-2 text-right">
                    <label className="text-xs font-bold text-slate-600 block">عنوان الإقامة والزيارة الطبية بالامتداد والتفصيل *</label>
                    <div className="relative flex items-center">
                      <input
                        type="text"
                        value={patientAddress}
                        onChange={(e) => setPatientAddress(e.target.value)}
                        placeholder="المحافظة، اسم الحي بالتحديد، رقم الشارع، الدور والشقة، علامة مميزة"
                        className="w-full p-4 pr-11 text-right text-sm border border-slate-200 rounded-2xl bg-[#f8fafc] focus:bg-white focus:outline-none focus:border-[#007A78] transition-colors"
                        id="patient-address-field"
                        required
                      />
                      <MapPin className="absolute right-4 h-5 w-5 text-slate-400" />
                    </div>
                  </div>

                  {/* Patient notes */}
                  <div className="space-y-2 text-right">
                    <label className="text-xs font-bold text-slate-600 block">تفاصيل الحالة المزمنة أو ملاحظات جراحية تهم الطبيب المنسق</label>
                    <div className="relative">
                      <textarea
                        value={patientNotes}
                        onChange={(e) => setPatientNotes(e.target.value)}
                        rows={3}
                        placeholder="اكتب هنا إذا كان المريض مصاباً بداء السكري، أم جلطة سابقة، أو يجد طعامه عبر القسطرة وهكذا..."
                        className="w-full p-4 pr-11 text-right text-sm border border-slate-200 rounded-2xl bg-[#f8fafc] focus:bg-white focus:outline-none focus:border-[#007A78] transition-colors"
                        id="patient-notes-field"
                      />
                      <Clipboard className="absolute right-4 top-4.5 h-5 w-5 text-slate-400" />
                    </div>
                  </div>

                </div>
              </div>
            )}

            {/* API submission errors */}
            {apiError && (
              <div className="mt-6 p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs sm:text-sm font-bold flex items-start gap-2 text-right">
                <span className="text-base">⚠️</span>
                <span>{apiError}</span>
              </div>
            )}

            {/* Stepper Navigation Buttons */}
            <div className="flex items-center justify-between mt-10 pt-6 border-t border-slate-100">
              {currentStep > 1 ? (
                <button
                  onClick={handlePrev}
                  disabled={isSubmitting}
                  className="px-5 py-3 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 font-bold text-xs sm:text-sm flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                >
                  <ArrowRight className="h-4 w-4" />
                  <span>السابق</span>
                </button>
              ) : (
                <div />
              )}

              <button
                onClick={handleNext}
                disabled={!validateStep(currentStep) || isSubmitting}
                className={`px-7 py-3 rounded-xl font-bold text-xs sm:text-sm flex items-center gap-1.5 cursor-pointer focus:outline-none transition-all ${
                  validateStep(currentStep) && !isSubmitting
                    ? 'bg-[#007A78] hover:bg-[#005e5d] text-white shadow-md hover:-translate-y-0.5 active:translate-y-0'
                    : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                }`}
                id="wizard-next-step-btn"
              >
                {isSubmitting ? (
                  <>
                    <span className="inline-block h-4 w-4 rounded-full border-2 border-slate-350 border-t-[#007A78] animate-spin" />
                    <span>جاري تسجيل حجزكم الطبي...</span>
                  </>
                ) : (
                  <>
                    <span>{currentStep === 3 ? 'تأكيد الحجز النهائي' : 'التالي ومتابعة'}</span>
                    <ArrowLeft className="h-4 w-4" />
                  </>
                )}
              </button>
            </div>

          </div>

          {/* Left Sticky Summary Booking Card Pane */}
          <div className="lg:col-span-4 bg-gradient-to-b from-slate-900 to-teal-950 rounded-3xl p-6 sm:p-7 text-white shadow-xl lg:sticky lg:top-24 max-w-sm w-full mx-auto md:max-w-none text-right">
            
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#007A78]">ملخص الحجز الحالي</span>
            <h3 className="text-xl font-bold mb-6 border-b border-teal-900/60 pb-3">كشف تفاصيل الزيارة</h3>

            <div className="space-y-6">
              
              <div className="space-y-1.5">
                <span className="block text-[10px] text-teal-300 font-bold leading-none">الخدمة المطلوبة بالمنزل</span>
                <span className="block font-bold text-sm text-white leading-normal">
                  {selectedService ? selectedService.title : 'لم يتم تحديد الخدمة بعد'}
                </span>
                {selectedService && (
                  <span className="block text-[10px] text-teal-200">
                    نظام الدوام: {selectedService.averageDuration}
                  </span>
                )}
              </div>

              <div className="space-y-1.5">
                <span className="block text-[10px] text-teal-300 font-bold leading-none">الموعد المحدد</span>
                <span className="block font-bold text-xs text-white leading-normal">
                  {selectedDate ? formatSelectedDateArabic(selectedDate) : '--'}
                </span>
              </div>

              <div className="space-y-1.5">
                <span className="block text-[10px] text-teal-300 font-bold leading-none">توقيت فترات الوصول</span>
                <span className="block font-bold text-xs text-white leading-normal">
                  {selectedTimeSlot ? selectedTimeSlot : '--'}
                </span>
              </div>

              {(patientName || patientPhone || patientAddress) && (
                <div className="space-y-2 border-t border-teal-905 pt-4">
                  <span className="block text-[10px] text-teal-350 font-bold leading-none">مستقبل الزيارة</span>
                  {patientName && <span className="block text-xs font-bold text-white">{patientName}</span>}
                  {patientPhone && <span className="block text-xs font-mono text-teal-200">{patientPhone}</span>}
                  {patientAddress && <span className="block text-xs text-slate-300 line-clamp-2">{patientAddress}</span>}
                </div>
              )}

              <div className="space-y-2.5 border-t border-teal-900 pt-5 mt-4">
                <div className="flex items-center justify-between text-xs text-teal-200">
                  <span>فرع المتابعة والتجهيز</span>
                  <span className="font-bold text-teal-400">تواصل فوري مع المشرف</span>
                </div>
                
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span>متابعة الطبيب المنسق واتساب</span>
                  <span className="font-bold text-emerald-400">مشمولة مجاناً</span>
                </div>

                <div className="flex items-center justify-between border-t border-[#007A78]/30 pt-3 text-sm">
                  <span className="font-bold text-teal-100">طريقة تحديد الأسعار</span>
                  <span className="text-xs font-bold text-white leading-normal">
                    وفقاً لبحث حالة المريض وجنسية طاقم التمريض
                  </span>
                </div>
              </div>

              <div className="pt-4 border-t border-teal-900/40 flex items-start gap-2.5 text-[10px] text-slate-300 leading-relaxed">
                <ShieldCheck className="h-4.5 w-4.5 text-[#007A78] shrink-0 mt-0.5" />
                <span>
                  أمان أسرتكم هو تعهدنا. نلتزم بأعلى التدابير الوقائية ومطابقة فحص السير التام لجميع مقدمي الرعاية.
                </span>
              </div>

            </div>

          </div>

        </div>
      )}
    </div>
  );
}
