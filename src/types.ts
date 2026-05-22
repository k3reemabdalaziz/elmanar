export interface Service {
  id: string;
  title: string;
  description: string;
  detailedDescription: string;
  features: string[];
  priceRange: string;
  category: 'medical' | 'nursing' | 'home_care' | 'rehab' | 'lab';
  icon: string;
  averageDuration: string;
}

export interface GovernorateCoverage {
  id: string;
  name: string;
  englishName: string;
  description: string;
  responseTime: string; // e.g. "في خلال 45 دقيقة"
  activeDoctors: number;
  activeNurses: number;
  coverageLevel: 'كاملة' | 'واسعة' | 'سريعة';
  position: { x: number; y: number }; // Percentage coords on our custom interactive Egypt Map
}

export interface Testimonial {
  id: string;
  name: string;
  role: string; // e.g., "ابن لمريض سكري"
  location: string; // e.g., "القاهرة، مصر الجديدة"
  text: string;
  rating: number;
  date: string;
  avatarUrl?: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: 'general' | 'nursing' | 'fees' | 'emergencies';
}

export interface AppointmentSlot {
  dayName: string; // e.g. "الإثنين"
  dayNumber: number; // e.g. 12
  monthName: string; // e.g. "مايو"
  dateString: string; // e.g. "2026-05-12"
}

export interface BookingState {
  serviceId: string;
  appointmentDate: string; // "YYYY-MM-DD"
  appointmentSlot: string; // "09:00 ص" or others
  patientName: string;
  patientPhone: string;
  patientNotes?: string;
  currentStep: number; // 1 | 2 | 3
}
