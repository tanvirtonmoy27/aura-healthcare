import React, { useState, useMemo, useRef, useEffect } from "react";
import {
  Search, Phone, Heart, Brain, Bone, Baby, Stethoscope, Flower2, Eye, Ear,
  Smile, BrainCircuit, Droplets, Microscope, Star, MapPin, Clock, Calendar,
  CheckCircle2, ChevronRight, ChevronLeft, Menu, X, Sun, Moon, Bell, User,
  Home, LayoutGrid, CalendarDays, MessageCircle, Ambulance, FileText,
  Download, Mail, Upload, ShieldCheck, Languages, Filter, ThumbsUp,
  ArrowLeft, Video, Building2, Award, GraduationCap, Users, Pill,
  Newspaper, HelpCircle, Send, QrCode, PlusCircle, Trash2, RefreshCcw,
  MapPinned, Siren, Sparkles, Activity, BadgeCheck, ChevronDown, Globe2,
  ClipboardList, HeartPulse, ShieldPlus
} from "lucide-react";

/* ============================== DATA ============================== */

const CATEGORIES = [
  { id: "cardiology", name: "Cardiology", icon: Heart, count: 24, tint: "#FDE8EA", fg: "#D93F4C" },
  { id: "neurology", name: "Neurology", icon: Brain, count: 18, tint: "#EFE6FB", fg: "#7C4DD9" },
  { id: "orthopedics", name: "Orthopedics", icon: Bone, count: 21, tint: "#EAF3FB", fg: "#1D6FB8" },
  { id: "pediatrics", name: "Pediatrics", icon: Baby, count: 30, tint: "#FFF3E0", fg: "#E08A2C" },
  { id: "dermatology", name: "Dermatology", icon: Stethoscope, count: 15, tint: "#E9F8F0", fg: "#1FA36A" },
  { id: "gynecology", name: "Gynecology", icon: Flower2, count: 19, tint: "#FCE9F3", fg: "#D9508F" },
  { id: "ophthalmology", name: "Ophthalmology", icon: Eye, count: 14, tint: "#E7EEFC", fg: "#2563EB" },
  { id: "ent", name: "ENT", icon: Ear, count: 12, tint: "#F1EAFB", fg: "#8A4FD9" },
  { id: "dentistry", name: "Dentistry", icon: Smile, count: 17, tint: "#E6F6FA", fg: "#1B94AE" },
  { id: "psychiatry", name: "Psychiatry", icon: BrainCircuit, count: 11, tint: "#EDEAFB", fg: "#5C4FD9" },
  { id: "urology", name: "Urology", icon: Droplets, count: 9, tint: "#E6F1FB", fg: "#1D6FB8" },
  { id: "oncology", name: "Oncology", icon: Microscope, count: 13, tint: "#F5EAFB", fg: "#9C4FD9" },
];

const HOSPITALS = [
  "Aura Central Hospital, Dhaka",
  "Aura North Wing, Rajshahi",
  "Aura Kids Care, Dhaka",
  "Aura Skin & Aesthetics Clinic, Dhaka",
  "Aura Women's Health Center, Chattogram",
  "Aura Eye Institute, Dhaka",
  "Aura Dental Studio, Rajshahi",
  "Aura Mind Wellness Center, Dhaka",
  "Aura Cancer Care Institute, Dhaka",
];

function makeDoctor(o) {
  return {
    rating: 4.7, reviews: 120, online: true, offline: true, availableToday: true,
    languages: ["English", "Bangla"],
    ...o,
  };
}

const DOCTORS = [
  makeDoctor({ id: "d1", name: "Dr. Ayesha Rahman", specialty: "Cardiology", categoryId: "cardiology",
    hospital: HOSPITALS[0], experience: 12, fee: 1200, rating: 4.9, reviews: 214, img: "https://i.pravatar.cc/300?img=47",
    degrees: ["MBBS", "FCPS (Cardiology)", "MD (Cardiac Medicine)"],
    certifications: ["Fellow, American College of Cardiology", "Certified Echocardiographer"],
    bio: "Dr. Ayesha Rahman is a senior cardiologist with over a decade of experience diagnosing and treating heart conditions, from routine hypertension to complex arrhythmias. She believes in preventive care and building long-term relationships with her patients.",
    availableToday: true }),
  makeDoctor({ id: "d2", name: "Dr. Farhan Kabir", specialty: "Neurology", categoryId: "neurology",
    hospital: HOSPITALS[1], experience: 15, fee: 1500, rating: 4.8, reviews: 178, img: "https://i.pravatar.cc/300?img=12",
    degrees: ["MBBS", "FCPS (Neurology)"], certifications: ["Certified Stroke Specialist"],
    bio: "Dr. Farhan Kabir specializes in stroke care, epilepsy, and movement disorders. He has led multiple community health-awareness campaigns on early stroke detection across Rajshahi division.",
    availableToday: false }),
  makeDoctor({ id: "d3", name: "Dr. Nusrat Jahan", specialty: "Orthopedics", categoryId: "orthopedics",
    hospital: HOSPITALS[0], experience: 9, fee: 1000, rating: 4.7, reviews: 132, img: "https://i.pravatar.cc/300?img=32",
    degrees: ["MBBS", "MS (Orthopedics)"], certifications: ["Joint Replacement Fellowship, Singapore"],
    bio: "Dr. Nusrat Jahan focuses on sports injuries and joint-replacement surgery, helping patients regain mobility with minimally invasive techniques.",
    availableToday: true, offline: true, online: false }),
  makeDoctor({ id: "d4", name: "Dr. Imran Hossain", specialty: "Pediatrics", categoryId: "pediatrics",
    hospital: HOSPITALS[2], experience: 11, fee: 800, rating: 4.9, reviews: 310, img: "https://i.pravatar.cc/300?img=51",
    degrees: ["MBBS", "DCH", "FCPS (Pediatrics)"], certifications: ["Neonatal Resuscitation Program Certified"],
    bio: "Dr. Imran Hossain has cared for thousands of children across Dhaka, with a gentle approach that keeps both kids and parents at ease.",
    availableToday: true }),
  makeDoctor({ id: "d5", name: "Dr. Tasnim Akter", specialty: "Dermatology", categoryId: "dermatology",
    hospital: HOSPITALS[3], experience: 7, fee: 900, rating: 4.6, reviews: 98, img: "https://i.pravatar.cc/300?img=45",
    degrees: ["MBBS", "MD (Dermatology)"], certifications: ["Laser & Aesthetic Medicine Diploma"],
    bio: "Dr. Tasnim Akter treats acne, eczema, and pigmentation disorders, and offers advanced aesthetic dermatology services.",
    availableToday: false }),
  makeDoctor({ id: "d6", name: "Dr. Sadia Islam", specialty: "Gynecology", categoryId: "gynecology",
    hospital: HOSPITALS[4], experience: 14, fee: 1100, rating: 4.8, reviews: 201, img: "https://i.pravatar.cc/300?img=44",
    degrees: ["MBBS", "FCPS (Gynecology & Obstetrics)"], certifications: ["Laparoscopic Surgery Certified"],
    bio: "Dr. Sadia Islam provides compassionate care across pregnancy, fertility, and women's wellness, with a focus on informed, patient-led decisions.",
    availableToday: true }),
  makeDoctor({ id: "d7", name: "Dr. Mahmudul Hasan", specialty: "Ophthalmology", categoryId: "ophthalmology",
    hospital: HOSPITALS[5], experience: 10, fee: 950, rating: 4.7, reviews: 145, img: "https://i.pravatar.cc/300?img=13",
    degrees: ["MBBS", "MS (Ophthalmology)"], certifications: ["Phaco Surgery Certified"],
    bio: "Dr. Mahmudul Hasan specializes in cataract and refractive surgery, restoring vision for patients of all ages.",
    availableToday: true, online: false }),
  makeDoctor({ id: "d8", name: "Dr. Rezaul Karim", specialty: "ENT", categoryId: "ent",
    hospital: HOSPITALS[0], experience: 13, fee: 1000, rating: 4.6, reviews: 87, img: "https://i.pravatar.cc/300?img=14",
    degrees: ["MBBS", "FCPS (ENT)"], certifications: ["Endoscopic Sinus Surgery Certified"],
    bio: "Dr. Rezaul Karim treats ear, nose, and throat conditions with a focus on minimally invasive endoscopic techniques.",
    availableToday: false }),
  makeDoctor({ id: "d9", name: "Dr. Nabila Chowdhury", specialty: "Dentistry", categoryId: "dentistry",
    hospital: HOSPITALS[6], experience: 6, fee: 700, rating: 4.9, reviews: 256, img: "https://i.pravatar.cc/300?img=48",
    degrees: ["BDS", "MDS (Orthodontics)"], certifications: ["Invisalign Certified Provider"],
    bio: "Dr. Nabila Chowdhury combines precision and warmth in general and cosmetic dentistry, from routine cleanings to full smile makeovers.",
    availableToday: true }),
  makeDoctor({ id: "d10", name: "Dr. Kamrul Hasan", specialty: "Psychiatry", categoryId: "psychiatry",
    hospital: HOSPITALS[7], experience: 16, fee: 1300, rating: 4.8, reviews: 167, img: "https://i.pravatar.cc/300?img=15",
    degrees: ["MBBS", "MD (Psychiatry)"], certifications: ["Cognitive Behavioral Therapy Certified"],
    bio: "Dr. Kamrul Hasan supports patients through anxiety, depression, and burnout with an evidence-based, judgment-free approach.",
    availableToday: true, offline: false }),
  makeDoctor({ id: "d11", name: "Dr. Shirin Sultana", specialty: "Urology", categoryId: "urology",
    hospital: HOSPITALS[0], experience: 12, fee: 1100, rating: 4.5, reviews: 76, img: "https://i.pravatar.cc/300?img=46",
    degrees: ["MBBS", "MS (Urology)"], certifications: ["Endourology Fellowship"],
    bio: "Dr. Shirin Sultana manages kidney stones, urinary infections, and prostate conditions with a patient-first approach.",
    availableToday: false }),
  makeDoctor({ id: "d12", name: "Dr. Anisur Rahman", specialty: "Oncology", categoryId: "oncology",
    hospital: HOSPITALS[8], experience: 18, fee: 1800, rating: 4.9, reviews: 203, img: "https://i.pravatar.cc/300?img=17",
    degrees: ["MBBS", "MD (Oncology)"], certifications: ["Fellow, Asian Society of Clinical Oncology"],
    bio: "Dr. Anisur Rahman leads Aura's oncology unit, offering personalized cancer treatment plans grounded in the latest research.",
    availableToday: true }),
];

const REVIEW_POOL = [
  { name: "Mahin R.", text: "Very attentive and explained everything clearly. Didn't feel rushed at all.", rating: 5, likes: 12, date: "2 weeks ago" },
  { name: "Farzana K.", text: "Short waiting time and the online consultation worked smoothly.", rating: 5, likes: 8, date: "1 month ago" },
  { name: "Tanvir A.", text: "Good experience overall, though the fee is a bit high compared to others.", rating: 4, likes: 3, date: "1 month ago" },
  { name: "Nadia S.", text: "Best doctor I've visited in years. Highly recommend for a second opinion.", rating: 5, likes: 21, date: "2 months ago" },
  { name: "Rakib H.", text: "Professional and punctual. The prescription notes were very clear.", rating: 4, likes: 5, date: "3 months ago" },
];

const HEALTH_TIPS = [
  { title: "Drink 8 glasses of water daily", desc: "Proper hydration keeps your organs functioning and boosts energy levels.", icon: Droplets },
  { title: "Walk for 30 minutes a day", desc: "A daily walk lowers blood pressure and supports heart health.", icon: HeartPulse },
  { title: "Get 7–8 hours of sleep", desc: "Quality sleep strengthens immunity and improves mental clarity.", icon: Moon },
  { title: "Schedule annual checkups", desc: "Early detection through routine screening saves lives.", icon: ClipboardList },
];

const BLOG_POSTS = [
  { title: "5 Early Signs of Heart Disease You Shouldn't Ignore", cat: "Cardiology", read: "4 min read" },
  { title: "Managing Childhood Fevers: A Parent's Guide", cat: "Pediatrics", read: "3 min read" },
  { title: "Understanding Seasonal Allergies in Bangladesh", cat: "Dermatology", read: "5 min read" },
  { title: "Mental Health at Work: Spotting Burnout Early", cat: "Psychiatry", read: "6 min read" },
];

const FAQS = [
  { q: "How do I book an appointment?", a: "Search or browse by specialty, choose a doctor, pick a date and time, and confirm your details — you'll get an appointment ID instantly." },
  { q: "Can I consult online?", a: "Yes, many of our doctors offer video consultations. Look for the 'Online' tag on the doctor's profile." },
  { q: "Can I reschedule or cancel?", a: "Yes, go to your Dashboard, open the appointment, and choose Reschedule or Cancel — free of charge up to 3 hours before your slot." },
  { q: "Is my payment secure?", a: "All consultation fees are processed through encrypted, PCI-compliant payment gateways." },
  { q: "Do you accept insurance?", a: "Aura Healthcare partners with major local and international insurers — see the Insurance section below." },
];

const INSURERS = ["Green Delta Insurance", "MetLife Bangladesh", "Pragati Life", "Guardian Life", "Sena Kalyan Insurance"];

const TIME_SLOTS = ["09:00 AM", "09:30 AM", "10:00 AM", "10:30 AM", "11:30 AM", "02:00 PM", "02:30 PM", "04:00 PM", "05:30 PM", "06:00 PM"];

function nextDays(n) {
  const days = [];
  const today = new Date();
  for (let i = 0; i < n; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    days.push(d);
  }
  return days;
}

const DASHBOARD_UPCOMING = [
  { id: "AURA-58213", doctor: "Dr. Ayesha Rahman", specialty: "Cardiology", date: "22 Jul 2026", time: "10:30 AM", mode: "Physical Visit", hospital: HOSPITALS[0] },
];
const DASHBOARD_PAST = [
  { id: "AURA-40122", doctor: "Dr. Nabila Chowdhury", specialty: "Dentistry", date: "02 Jun 2026", time: "04:00 PM", mode: "Physical Visit", hospital: HOSPITALS[6], prescription: true },
  { id: "AURA-38810", doctor: "Dr. Kamrul Hasan", specialty: "Psychiatry", date: "14 May 2026", time: "11:30 AM", mode: "Online", hospital: HOSPITALS[7], prescription: true },
];

/* ============================== I18N ============================== */

const STR = {
  en: {
    tagline: "Premium care, one tap away", searchPlaceholder: "Search doctors, specialties, symptoms…",
    emergency: "Emergency", bookNow: "Book Appointment", viewProfile: "View Profile", popularDoctors: "Popular Doctors",
    healthTips: "Health Tips for You", categories: "Browse by Specialty", seeAll: "See all", home: "Home",
    doctors: "Doctors", dashboard: "Dashboard", about: "About", confirmBooking: "Confirm Appointment",
    availableToday: "Available Today", reviews: "Reviews", biography: "Biography", experience: "Years Experience",
    consultationFee: "Consultation Fee", selectDate: "Select Date", selectTime: "Select Time",
    patientInfo: "Patient Information", reasonForVisit: "Reason for Visit", uploadReports: "Upload Previous Reports (optional)",
  },
  bn: {
    tagline: "প্রিমিয়াম চিকিৎসা, এক ট্যাপেই", searchPlaceholder: "ডাক্তার, বিশেষত্ব বা লক্ষণ খুঁজুন…",
    emergency: "জরুরি", bookNow: "অ্যাপয়েন্টমেন্ট বুক করুন", viewProfile: "প্রোফাইল দেখুন", popularDoctors: "জনপ্রিয় ডাক্তার",
    healthTips: "স্বাস্থ্য পরামর্শ", categories: "বিশেষত্ব অনুযায়ী দেখুন", seeAll: "সব দেখুন", home: "হোম",
    doctors: "ডাক্তার", dashboard: "ড্যাশবোর্ড", about: "সম্পর্কে", confirmBooking: "অ্যাপয়েন্টমেন্ট নিশ্চিত করুন",
    availableToday: "আজ উপলব্ধ", reviews: "রিভিউ", biography: "জীবনী", experience: "বছরের অভিজ্ঞতা",
    consultationFee: "কনসালটেশন ফি", selectDate: "তারিখ নির্বাচন করুন", selectTime: "সময় নির্বাচন করুন",
    patientInfo: "রোগীর তথ্য", reasonForVisit: "ভিজিটের কারণ", uploadReports: "পূর্ববর্তী রিপোর্ট আপলোড করুন (ঐচ্ছিক)",
  },
};

/* ============================== SMALL UI PRIMITIVES ============================== */

function PulseLine({ className = "", stroke = "#2563EB" }) {
  return (
    <svg viewBox="0 0 300 60" className={className} preserveAspectRatio="none">
      <polyline
        points="0,30 40,30 55,10 70,50 85,5 100,30 300,30"
        fill="none" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
        className="pulse-line"
      />
    </svg>
  );
}

function RatingStars({ rating, size = 14 }) {
  const full = Math.floor(rating);
  const half = rating - full >= 0.5;
  return (
    <span className="inline-flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={size}
          className={i < full ? "fill-amber-400 text-amber-400" : (i === full && half ? "fill-amber-200 text-amber-400" : "text-slate-300 dark:text-slate-600")}
        />
      ))}
    </span>
  );
}

function Badge({ children, tone = "blue" }) {
  const tones = {
    blue: "bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300",
    green: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
    amber: "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
    slate: "bg-slate-100 text-slate-600 dark:bg-slate-700/50 dark:text-slate-300",
  };
  return <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold ${tones[tone]}`}>{children}</span>;
}

function SectionHeading({ eyebrow, title, action, onAction }) {
  return (
    <div className="flex items-end justify-between mb-4">
      <div>
        {eyebrow && <p className="text-xs font-semibold tracking-wide text-blue-600 dark:text-blue-400 uppercase mb-1">{eyebrow}</p>}
        <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">{title}</h2>
      </div>
      {action && (
        <button onClick={onAction} className="text-sm font-semibold text-blue-600 dark:text-blue-400 flex items-center gap-0.5 hover:gap-1.5 transition-all shrink-0">
          {action} <ChevronRight size={16} />
        </button>
      )}
    </div>
  );
}

function PrimaryButton({ children, onClick, className = "", type = "button", disabled }) {
  return (
    <button
      type={type} onClick={onClick} disabled={disabled}
      className={`inline-flex items-center justify-center gap-2 rounded-2xl bg-blue-700 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-700/20 transition-all hover:bg-blue-800 hover:shadow-blue-700/30 active:scale-[0.98] disabled:opacity-40 disabled:cursor-not-allowed ${className}`}
    >
      {children}
    </button>
  );
}

function GhostButton({ children, onClick, className = "" }) {
  return (
    <button onClick={onClick} className={`inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-5 py-3 text-sm font-semibold text-slate-700 dark:text-slate-200 transition-all hover:border-blue-300 hover:text-blue-700 active:scale-[0.98] ${className}`}>
      {children}
    </button>
  );
}

/* ============================== DOCTOR CARD ============================== */

function DoctorCard({ doc, onView, onFav, isFav }) {
  return (
    <div className="group rounded-3xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-xl hover:shadow-blue-900/5 transition-all duration-300 overflow-hidden">
      <div className="p-4 flex gap-3">
        <div className="relative shrink-0">
          <img src={doc.img} alt={doc.name} className="w-20 h-20 rounded-2xl object-cover ring-2 ring-blue-50 dark:ring-slate-700" />
          {doc.availableToday && <span className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-emerald-500 border-2 border-white dark:border-slate-800" />}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <h3 className="font-display font-bold text-slate-900 dark:text-white truncate">{doc.name}</h3>
              <p className="text-sm text-blue-600 dark:text-blue-400 font-medium">{doc.specialty}</p>
            </div>
            <button onClick={() => onFav(doc.id)} className="shrink-0 p-1 -mt-1 -mr-1">
              <Heart size={18} className={isFav ? "fill-rose-500 text-rose-500" : "text-slate-300 dark:text-slate-600"} />
            </button>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1 mt-1 truncate">
            <Building2 size={12} className="shrink-0" /> {doc.hospital}
          </p>
          <div className="flex items-center gap-2 mt-1.5 text-xs">
            <RatingStars rating={doc.rating} />
            <span className="text-slate-500 dark:text-slate-400">{doc.rating} ({doc.reviews})</span>
          </div>
        </div>
      </div>
      <div className="px-4 flex flex-wrap gap-1.5">
        {doc.availableToday && <Badge tone="green"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" /> Available Today</Badge>}
        <Badge tone="slate">{doc.experience} yrs exp</Badge>
        {doc.online && <Badge tone="blue"><Video size={11} /> Online</Badge>}
        {doc.offline && <Badge tone="amber"><MapPin size={11} /> Offline</Badge>}
      </div>
      <div className="flex items-center justify-between px-4 py-3.5 mt-3 border-t border-slate-100 dark:border-slate-700">
        <div>
          <p className="text-[11px] text-slate-400 dark:text-slate-500">Consultation Fee</p>
          <p className="font-display font-bold text-slate-900 dark:text-white">৳{doc.fee}</p>
        </div>
        <button onClick={() => onView(doc.id)} className="rounded-xl bg-blue-50 dark:bg-blue-500/10 text-blue-700 dark:text-blue-300 text-sm font-semibold px-4 py-2 hover:bg-blue-700 hover:text-white transition-colors">
          View Profile
        </button>
      </div>
    </div>
  );
}

/* ============================== NAVIGATION ============================== */

function TopNav({ page, go, dark, setDark, lang, setLang, notif }) {
  const [open, setOpen] = useState(false);
  const links = [
    { id: "landing", label: "Home" },
    { id: "categories", label: "Specialties" },
    { id: "doctors", label: "Doctors" },
    { id: "dashboard", label: "Dashboard" },
    { id: "about", label: "About" },
  ];
  return (
    <header className="sticky top-0 z-40 backdrop-blur-xl bg-white/85 dark:bg-slate-900/85 border-b border-slate-100 dark:border-slate-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="h-16 flex items-center justify-between">
          <button onClick={() => go("landing")} className="flex items-center gap-2 shrink-0">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center shadow-md shadow-blue-700/30">
              <HeartPulse size={18} className="text-white" />
            </div>
            <span className="font-display font-extrabold text-lg tracking-tight text-slate-900 dark:text-white">Aura <span className="text-blue-600">Healthcare</span></span>
          </button>

          <nav className="hidden md:flex items-center gap-1">
            {links.map((l) => (
              <button key={l.id} onClick={() => go(l.id)}
                className={`px-3.5 py-2 rounded-xl text-sm font-semibold transition-colors ${page === l.id ? "text-blue-700 bg-blue-50 dark:bg-blue-500/10 dark:text-blue-300" : "text-slate-600 dark:text-slate-300 hover:text-blue-700 hover:bg-blue-50/60 dark:hover:bg-slate-800"}`}>
                {l.label}
              </button>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-2">
            <button onClick={() => setLang(lang === "en" ? "bn" : "en")} title="Language" className="w-9 h-9 rounded-full flex items-center justify-center text-slate-500 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-bold">
              {lang === "en" ? "EN" : "বাং"}
            </button>
            <button onClick={() => setDark(!dark)} className="w-9 h-9 rounded-full flex items-center justify-center text-slate-500 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800">
              {dark ? <Sun size={17} /> : <Moon size={17} />}
            </button>
            <button className="relative w-9 h-9 rounded-full flex items-center justify-center text-slate-500 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800">
              <Bell size={17} />
              {notif > 0 && <span className="absolute top-1 right-1.5 w-2 h-2 rounded-full bg-rose-500" />}
            </button>
            <GhostButton onClick={() => go("emergency")} className="!py-2 !px-3.5 !rounded-xl border-rose-200 text-rose-600 hover:bg-rose-50">
              <Siren size={15} /> Emergency
            </GhostButton>
            <PrimaryButton onClick={() => go("doctors")} className="!py-2 !px-4 !rounded-xl">Book Now</PrimaryButton>
          </div>

          <button className="md:hidden p-2 text-slate-700 dark:text-slate-200" onClick={() => setOpen(!open)}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
      {open && (
        <div className="md:hidden border-t border-slate-100 dark:border-slate-800 px-4 py-3 flex flex-col gap-1 bg-white dark:bg-slate-900">
          {links.map((l) => (
            <button key={l.id} onClick={() => { go(l.id); setOpen(false); }}
              className={`text-left px-3 py-2.5 rounded-xl text-sm font-semibold ${page === l.id ? "text-blue-700 bg-blue-50 dark:bg-blue-500/10" : "text-slate-600 dark:text-slate-300"}`}>
              {l.label}
            </button>
          ))}
          <div className="flex items-center gap-2 mt-2 pt-2 border-t border-slate-100 dark:border-slate-800">
            <button onClick={() => setLang(lang === "en" ? "bn" : "en")} className="flex-1 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 text-sm font-semibold text-slate-600 dark:text-slate-300">{lang === "en" ? "EN" : "বাং"}</button>
            <button onClick={() => setDark(!dark)} className="flex-1 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 text-sm font-semibold text-slate-600 dark:text-slate-300 flex items-center justify-center gap-1.5">{dark ? <Sun size={15} /> : <Moon size={15} />} Theme</button>
          </div>
        </div>
      )}
    </header>
  );
}

function BottomNav({ page, go }) {
  const items = [
    { id: "landing", label: "Home", icon: Home },
    { id: "categories", label: "Specialties", icon: LayoutGrid },
    { id: "doctors", label: "Doctors", icon: Stethoscope },
    { id: "dashboard", label: "Dashboard", icon: CalendarDays },
    { id: "about", label: "About", icon: User },
  ];
  return (
    <nav className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border-t border-slate-100 dark:border-slate-800 pb-[env(safe-area-inset-bottom)]">
      <div className="grid grid-cols-5">
        {items.map((it) => {
          const Icon = it.icon;
          const active = page === it.id;
          return (
            <button key={it.id} onClick={() => go(it.id)} className="flex flex-col items-center gap-1 py-2.5">
              <Icon size={20} className={active ? "text-blue-700 dark:text-blue-400" : "text-slate-400 dark:text-slate-500"} />
              <span className={`text-[10px] font-semibold ${active ? "text-blue-700 dark:text-blue-400" : "text-slate-400 dark:text-slate-500"}`}>{it.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}

/* ============================== CHATBOT WIDGET ============================== */

function Chatbot() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState([
    { from: "bot", text: "Hi, I'm Aura Assistant 👋 Tell me your symptoms and I'll suggest a specialty." },
  ]);
  const [input, setInput] = useState("");

  function send() {
    if (!input.trim()) return;
    const userMsg = { from: "user", text: input };
    let reply = "I'd recommend booking a General Physician for an initial checkup — they can refer you further.";
    const t = input.toLowerCase();
    if (t.includes("chest") || t.includes("heart")) reply = "That sounds like it could be heart-related. I'd suggest booking a Cardiology consultation right away.";
    else if (t.includes("skin") || t.includes("rash")) reply = "For skin concerns, a Dermatologist would be the best fit.";
    else if (t.includes("tooth") || t.includes("teeth")) reply = "Sounds like a dental issue — Aura Dental Studio has same-day slots available.";
    else if (t.includes("child") || t.includes("baby") || t.includes("fever")) reply = "For children's symptoms, I'd recommend our Pediatrics team.";
    else if (t.includes("stress") || t.includes("anxious") || t.includes("sleep")) reply = "It might help to speak with one of our Psychiatry specialists.";
    setMsgs((m) => [...m, userMsg, { from: "bot", text: reply }]);
    setInput("");
  }

  return (
    <>
      <button onClick={() => setOpen(!open)} className="fixed bottom-20 md:bottom-6 right-4 sm:right-6 z-50 w-14 h-14 rounded-full bg-blue-700 text-white shadow-xl shadow-blue-700/40 flex items-center justify-center hover:bg-blue-800 active:scale-95 transition-all">
        {open ? <X size={22} /> : <MessageCircle size={22} />}
      </button>
      {open && (
        <div className="fixed bottom-36 md:bottom-24 right-4 sm:right-6 z-50 w-[88vw] max-w-sm rounded-3xl bg-white dark:bg-slate-800 shadow-2xl border border-slate-100 dark:border-slate-700 overflow-hidden flex flex-col" style={{ height: "60vh", maxHeight: 460 }}>
          <div className="bg-gradient-to-r from-blue-700 to-blue-600 px-4 py-3.5 flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center"><Sparkles size={16} className="text-white" /></div>
            <div>
              <p className="text-white text-sm font-bold">Aura Health Assistant</p>
              <p className="text-blue-100 text-[11px]">AI demo · not medical advice</p>
            </div>
          </div>
          <div className="flex-1 overflow-y-auto p-3.5 space-y-2.5 bg-slate-50 dark:bg-slate-900">
            {msgs.map((m, i) => (
              <div key={i} className={`flex ${m.from === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[80%] rounded-2xl px-3.5 py-2.5 text-sm ${m.from === "user" ? "bg-blue-700 text-white rounded-br-md" : "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-100 dark:border-slate-700 rounded-bl-md"}`}>
                  {m.text}
                </div>
              </div>
            ))}
          </div>
          <div className="p-2.5 border-t border-slate-100 dark:border-slate-700 flex items-center gap-2">
            <input value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send()}
              placeholder="Describe your symptoms…" className="flex-1 rounded-xl bg-slate-100 dark:bg-slate-700 px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500 text-slate-800 dark:text-white" />
            <button onClick={send} className="w-9 h-9 rounded-xl bg-blue-700 text-white flex items-center justify-center shrink-0"><Send size={15} /></button>
          </div>
        </div>
      )}
    </>
  );
}

/* ============================== LANDING PAGE ============================== */

function Landing({ go, viewDoctor, favorites, toggleFav, t }) {
  const [q, setQ] = useState("");
  const popular = DOCTORS.slice(0, 4);

  return (
    <div>
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-800 via-blue-700 to-blue-600 dark:from-slate-900 dark:via-blue-950 dark:to-slate-900">
        <PulseLine className="absolute bottom-0 left-0 w-full h-16 opacity-30" stroke="#ffffff" />
        <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-white/10 blur-3xl" />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-12 pb-16 sm:pt-16 sm:pb-24 relative">
          <div className="flex items-center gap-2 mb-4">
            <Badge tone="blue"><ShieldCheck size={12} /> Trusted by 120,000+ patients</Badge>
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-white leading-[1.1] max-w-xl">
            {t.tagline}. <span className="text-blue-200">Book top doctors in minutes.</span>
          </h1>
          <p className="text-blue-100/90 mt-4 max-w-md text-sm sm:text-base">
            Find trusted specialists, book instantly, and manage your care — all from Aura Healthcare.
          </p>

          <div className="mt-7 bg-white dark:bg-slate-800 rounded-2xl shadow-2xl p-2 flex flex-col sm:flex-row gap-2 max-w-xl">
            <div className="flex items-center gap-2 flex-1 px-3 py-2.5">
              <Search size={18} className="text-slate-400 shrink-0" />
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t.searchPlaceholder}
                className="w-full outline-none text-sm text-slate-700 dark:text-white bg-transparent placeholder:text-slate-400" />
            </div>
            <PrimaryButton onClick={() => go("doctors")} className="!rounded-xl shrink-0">
              <Search size={16} /> Search
            </PrimaryButton>
          </div>

          <div className="flex flex-wrap gap-2 mt-4">
            {["Cardiology", "Pediatrics", "Dermatology", "Dentistry"].map((s) => (
              <button key={s} onClick={() => go("doctors")} className="text-xs font-semibold px-3 py-1.5 rounded-full bg-white/15 text-white hover:bg-white/25 transition-colors">
                {s}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4 mt-8">
            <button onClick={() => go("emergency")} className="inline-flex items-center gap-2 rounded-2xl bg-rose-600 hover:bg-rose-700 px-5 py-3.5 text-sm font-bold text-white shadow-xl shadow-rose-900/30 active:scale-[0.98] transition-all">
              <Siren size={18} className="animate-pulse" /> Emergency Call: 999
            </button>
            <button onClick={() => go("doctors")} className="inline-flex items-center gap-2 text-sm font-semibold text-white/90 hover:text-white">
              <Ambulance size={18} /> Request Ambulance
            </button>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 -mt-8 sm:-mt-10 relative pb-14">
        <div className="grid grid-cols-3 gap-3 sm:gap-4">
          {[{ n: "12+", l: "Specialties" }, { n: "150+", l: "Verified Doctors" }, { n: "24/7", l: "Emergency Support" }].map((s) => (
            <div key={s.l} className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg shadow-blue-900/5 p-4 text-center border border-slate-100 dark:border-slate-700">
              <p className="font-display text-xl sm:text-2xl font-extrabold text-blue-700 dark:text-blue-400">{s.n}</p>
              <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 mt-0.5">{s.l}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        <SectionHeading eyebrow="Find care fast" title={t.categories} action={t.seeAll} onAction={() => go("categories")} />
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
          {CATEGORIES.slice(0, 6).map((c) => {
            const Icon = c.icon;
            return (
              <button key={c.id} onClick={() => go("doctors", { category: c.id })} className="flex flex-col items-center gap-2 p-3 rounded-2xl hover:bg-white hover:shadow-md dark:hover:bg-slate-800 transition-all">
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ background: c.tint }}>
                  <Icon size={22} style={{ color: c.fg }} />
                </div>
                <span className="text-[11px] font-semibold text-slate-600 dark:text-slate-300 text-center leading-tight">{c.name}</span>
              </button>
            );
          })}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        <SectionHeading eyebrow="Top rated" title={t.popularDoctors} action={t.seeAll} onAction={() => go("doctors")} />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {popular.map((d) => <DoctorCard key={d.id} doc={d} onView={viewDoctor} onFav={toggleFav} isFav={favorites.includes(d.id)} />)}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        <SectionHeading eyebrow="Stay well" title={t.healthTips} />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {HEALTH_TIPS.map((tip) => {
            const Icon = tip.icon;
            return (
              <div key={tip.title} className="rounded-2xl bg-blue-50/60 dark:bg-slate-800 border border-blue-100/60 dark:border-slate-700 p-4">
                <div className="w-10 h-10 rounded-xl bg-white dark:bg-slate-700 shadow-sm flex items-center justify-center mb-3"><Icon size={18} className="text-blue-600 dark:text-blue-400" /></div>
                <h4 className="font-semibold text-sm text-slate-800 dark:text-white mb-1">{tip.title}</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{tip.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-8 pb-14">
        <div className="rounded-3xl bg-gradient-to-br from-blue-700 to-blue-800 p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4 overflow-hidden relative">
          <PulseLine className="absolute inset-x-0 bottom-0 h-10 opacity-20" stroke="#fff" />
          <div>
            <h3 className="font-display text-xl sm:text-2xl font-bold text-white">Insurance Accepted</h3>
            <p className="text-blue-100 text-sm mt-1">We work with leading insurers for cashless treatment.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {INSURERS.slice(0, 3).map((i) => <span key={i} className="text-xs font-semibold px-3 py-1.5 rounded-full bg-white/15 text-white">{i}</span>)}
          </div>
        </div>
      </section>
    </div>
  );
}

/* ============================== CATEGORIES PAGE ============================== */

function CategoriesPage({ go }) {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 pb-24">
      <div className="mb-6">
        <p className="text-xs font-semibold tracking-wide text-blue-600 dark:text-blue-400 uppercase mb-1">Departments</p>
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">Browse by Specialty</h1>
        <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Choose a department to see available doctors near you.</p>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {CATEGORIES.map((c) => {
          const Icon = c.icon;
          return (
            <button key={c.id} onClick={() => go("doctors", { category: c.id })}
              className="text-left rounded-3xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 p-5 shadow-sm hover:shadow-xl hover:-translate-y-0.5 transition-all">
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4" style={{ background: c.tint }}>
                <Icon size={24} style={{ color: c.fg }} />
              </div>
              <h3 className="font-display font-bold text-slate-900 dark:text-white">{c.name}</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{c.count} doctors available</p>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ============================== DOCTORS LIST ============================== */

function DoctorsListPage({ go, viewDoctor, initialCategory, favorites, toggleFav }) {
  const [category, setCategory] = useState(initialCategory || "all");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("rating");
  const [mode, setMode] = useState("all");

  useEffect(() => { setCategory(initialCategory || "all"); }, [initialCategory]);

  const filtered = useMemo(() => {
    let list = DOCTORS.filter((d) =>
      (category === "all" || d.categoryId === category) &&
      (d.name.toLowerCase().includes(query.toLowerCase()) || d.specialty.toLowerCase().includes(query.toLowerCase())) &&
      (mode === "all" || (mode === "online" && d.online) || (mode === "offline" && d.offline))
    );
    if (sort === "rating") list = [...list].sort((a, b) => b.rating - a.rating);
    if (sort === "fee-low") list = [...list].sort((a, b) => a.fee - b.fee);
    if (sort === "fee-high") list = [...list].sort((a, b) => b.fee - a.fee);
    if (sort === "experience") list = [...list].sort((a, b) => b.experience - a.experience);
    return list;
  }, [category, query, sort, mode]);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 pb-24">
      <div className="flex items-center gap-2 mb-4">
        <div className="flex items-center gap-2 flex-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl px-3.5 py-2.5 shadow-sm">
          <Search size={17} className="text-slate-400 shrink-0" />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search doctor or specialty…" className="w-full outline-none text-sm bg-transparent text-slate-700 dark:text-white placeholder:text-slate-400" />
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2 mb-4 -mx-1 px-1 scrollbar-none">
        <button onClick={() => setCategory("all")} className={`shrink-0 text-xs font-semibold px-3.5 py-2 rounded-full border ${category === "all" ? "bg-blue-700 border-blue-700 text-white" : "bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300"}`}>All</button>
        {CATEGORIES.map((c) => (
          <button key={c.id} onClick={() => setCategory(c.id)} className={`shrink-0 text-xs font-semibold px-3.5 py-2 rounded-full border ${category === c.id ? "bg-blue-700 border-blue-700 text-white" : "bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300"}`}>{c.name}</button>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-2 mb-5">
        <div className="flex items-center gap-1.5 text-xs text-slate-400 mr-1"><Filter size={13} /> Filter:</div>
        {[{ k: "all", l: "All modes" }, { k: "online", l: "Online" }, { k: "offline", l: "Physical" }].map((m) => (
          <button key={m.k} onClick={() => setMode(m.k)} className={`text-xs font-semibold px-3 py-1.5 rounded-full ${mode === m.k ? "bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300" : "bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400"}`}>{m.l}</button>
        ))}
        <select value={sort} onChange={(e) => setSort(e.target.value)} className="ml-auto text-xs font-semibold px-3 py-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 outline-none">
          <option value="rating">Sort: Top Rated</option>
          <option value="fee-low">Sort: Fee (Low to High)</option>
          <option value="fee-high">Sort: Fee (High to Low)</option>
          <option value="experience">Sort: Most Experienced</option>
        </select>
      </div>

      <p className="text-xs text-slate-400 mb-3">{filtered.length} doctor{filtered.length !== 1 ? "s" : ""} found</p>

      {filtered.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-slate-400 text-sm">No doctors match your search. Try a different specialty.</p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((d) => <DoctorCard key={d.id} doc={d} onView={viewDoctor} onFav={toggleFav} isFav={favorites.includes(d.id)} />)}
        </div>
      )}
    </div>
  );
}

/* ============================== DOCTOR DETAILS ============================== */

function DoctorDetailPage({ doctorId, go, book, favorites, toggleFav }) {
  const doc = DOCTORS.find((d) => d.id === doctorId) || DOCTORS[0];
  const [tab, setTab] = useState("about");
  const [reviewSort, setReviewSort] = useState("latest");
  const reviews = useMemo(() => {
    let r = [...REVIEW_POOL];
    if (reviewSort === "highest") r.sort((a, b) => b.rating - a.rating);
    return r;
  }, [reviewSort]);
  const days = nextDays(6);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 pb-24">
      <button onClick={() => go("doctors")} className="flex items-center gap-1.5 text-sm font-semibold text-slate-500 dark:text-slate-400 hover:text-blue-700 mb-4">
        <ArrowLeft size={16} /> Back to Doctors
      </button>

      <div className="rounded-3xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 shadow-sm overflow-hidden">
        <div className="bg-gradient-to-br from-blue-700 to-blue-600 px-5 sm:px-7 pt-7 pb-16 relative">
          <PulseLine className="absolute inset-x-0 bottom-0 h-10 opacity-20" stroke="#fff" />
        </div>
        <div className="px-5 sm:px-7 -mt-14 pb-6">
          <div className="flex flex-col sm:flex-row gap-4 sm:items-end">
            <img src={doc.img} alt={doc.name} className="w-28 h-28 rounded-3xl object-cover ring-4 ring-white dark:ring-slate-800 shadow-lg" />
            <div className="flex-1 sm:pb-1">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h1 className="font-display text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">{doc.name}</h1>
                  <p className="text-blue-600 dark:text-blue-400 font-semibold text-sm">{doc.specialty}</p>
                </div>
                <button onClick={() => toggleFav(doc.id)} className="p-2 rounded-full bg-slate-50 dark:bg-slate-700">
                  <Heart size={18} className={favorites.includes(doc.id) ? "fill-rose-500 text-rose-500" : "text-slate-400"} />
                </button>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1 mt-1.5"><MapPin size={12} /> {doc.hospital}</p>
              <div className="flex items-center flex-wrap gap-2 mt-3">
                <Badge tone="amber"><Star size={11} className="fill-amber-500 text-amber-500" /> {doc.rating} ({doc.reviews} reviews)</Badge>
                {doc.availableToday && <Badge tone="green">Available Today</Badge>}
                {doc.online && <Badge tone="blue"><Video size={11} /> Online</Badge>}
                {doc.offline && <Badge tone="slate"><MapPin size={11} /> Offline</Badge>}
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-100 dark:border-slate-700 px-5 sm:px-7 flex gap-5 overflow-x-auto">
          {[{ k: "about", l: "About" }, { k: "reviews", l: `Reviews (${doc.reviews})` }, { k: "location", l: "Location" }].map((tItem) => (
            <button key={tItem.k} onClick={() => setTab(tItem.k)} className={`shrink-0 py-3.5 text-sm font-semibold border-b-2 -mb-px transition-colors ${tab === tItem.k ? "border-blue-700 text-blue-700 dark:text-blue-400" : "border-transparent text-slate-400"}`}>
              {tItem.l}
            </button>
          ))}
        </div>

        <div className="p-5 sm:p-7">
          {tab === "about" && (
            <div className="space-y-6">
              <div>
                <h3 className="font-display font-bold text-slate-900 dark:text-white mb-2 flex items-center gap-2"><Users size={16} className="text-blue-600" /> Biography</h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{doc.bio}</p>
              </div>
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-display font-bold text-slate-900 dark:text-white mb-2 flex items-center gap-2"><GraduationCap size={16} className="text-blue-600" /> Degrees</h3>
                  <ul className="space-y-1.5">{doc.degrees.map((d) => <li key={d} className="text-sm text-slate-600 dark:text-slate-300 flex gap-2"><CheckCircle2 size={15} className="text-emerald-500 mt-0.5 shrink-0" />{d}</li>)}</ul>
                </div>
                <div>
                  <h3 className="font-display font-bold text-slate-900 dark:text-white mb-2 flex items-center gap-2"><Award size={16} className="text-blue-600" /> Certifications</h3>
                  <ul className="space-y-1.5">{doc.certifications.map((d) => <li key={d} className="text-sm text-slate-600 dark:text-slate-300 flex gap-2"><CheckCircle2 size={15} className="text-emerald-500 mt-0.5 shrink-0" />{d}</li>)}</ul>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div className="rounded-2xl bg-slate-50 dark:bg-slate-700/40 p-3.5 text-center">
                  <p className="font-display font-bold text-lg text-slate-900 dark:text-white">{doc.experience}</p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">Years Exp.</p>
                </div>
                <div className="rounded-2xl bg-slate-50 dark:bg-slate-700/40 p-3.5 text-center">
                  <p className="font-display font-bold text-lg text-slate-900 dark:text-white">৳{doc.fee}</p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">Consult Fee</p>
                </div>
                <div className="rounded-2xl bg-slate-50 dark:bg-slate-700/40 p-3.5 text-center">
                  <p className="font-display font-bold text-lg text-slate-900 dark:text-white">{doc.languages.join(", ")}</p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">Languages</p>
                </div>
              </div>
            </div>
          )}

          {tab === "reviews" && (
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <p className="font-display text-3xl font-extrabold text-slate-900 dark:text-white">{doc.rating}</p>
                  <div>
                    <RatingStars rating={doc.rating} size={16} />
                    <p className="text-xs text-slate-400 mt-0.5">{doc.reviews} reviews</p>
                  </div>
                </div>
                <div className="flex gap-1.5">
                  <button onClick={() => setReviewSort("latest")} className={`text-xs font-semibold px-3 py-1.5 rounded-full ${reviewSort === "latest" ? "bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300" : "bg-slate-100 dark:bg-slate-700 text-slate-500"}`}>Latest</button>
                  <button onClick={() => setReviewSort("highest")} className={`text-xs font-semibold px-3 py-1.5 rounded-full ${reviewSort === "highest" ? "bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300" : "bg-slate-100 dark:bg-slate-700 text-slate-500"}`}>Highest</button>
                </div>
              </div>
              <div className="space-y-4">
                {reviews.map((r, i) => (
                  <div key={i} className="border-b border-slate-100 dark:border-slate-700 pb-4 last:border-0">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300 flex items-center justify-center text-xs font-bold">{r.name[0]}</div>
                        <div>
                          <p className="text-sm font-semibold text-slate-800 dark:text-white">{r.name}</p>
                          <p className="text-[11px] text-slate-400">{r.date}</p>
                        </div>
                      </div>
                      <RatingStars rating={r.rating} size={12} />
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">{r.text}</p>
                    <button className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-blue-600 mt-2 font-semibold"><ThumbsUp size={13} /> Helpful ({r.likes})</button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === "location" && (
            <div>
              <div className="rounded-2xl overflow-hidden border border-slate-100 dark:border-slate-700 h-56 bg-slate-100 dark:bg-slate-700 relative flex items-center justify-center">
                <MapPinned size={32} className="text-blue-400" />
                <div className="absolute inset-0" style={{ backgroundImage: "linear-gradient(to right, rgba(37,99,235,.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(37,99,235,.06) 1px, transparent 1px)", backgroundSize: "24px 24px" }} />
              </div>
              <p className="text-sm font-semibold text-slate-800 dark:text-white mt-3 flex items-center gap-1.5"><Building2 size={15} className="text-blue-600" /> {doc.hospital}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Open today · 8:00 AM – 8:00 PM · Free parking available</p>
            </div>
          )}
        </div>
      </div>

      <div className="rounded-3xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 shadow-sm p-5 sm:p-7 mt-5">
        <h3 className="font-display font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2"><Calendar size={16} className="text-blue-600" /> Available Dates</h3>
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
          {days.map((d, i) => (
            <div key={i} className={`shrink-0 w-16 rounded-2xl py-3 text-center border ${i === 1 ? "bg-blue-700 border-blue-700 text-white" : "border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300"}`}>
              <p className="text-[10px] font-semibold opacity-80">{d.toLocaleDateString("en-US", { weekday: "short" })}</p>
              <p className="font-display font-bold text-lg">{d.getDate()}</p>
            </div>
          ))}
        </div>
        <h3 className="font-display font-bold text-slate-900 dark:text-white mt-5 mb-3 flex items-center gap-2"><Clock size={16} className="text-blue-600" /> Time Slots</h3>
        <div className="flex flex-wrap gap-2">
          {TIME_SLOTS.slice(0, 6).map((s) => <span key={s} className="text-xs font-semibold px-3 py-1.5 rounded-full bg-slate-50 dark:bg-slate-700 text-slate-600 dark:text-slate-300 border border-slate-100 dark:border-slate-600">{s}</span>)}
        </div>
        <div className="flex flex-col sm:flex-row gap-3 mt-6">
          <PrimaryButton onClick={() => book(doc.id)} className="flex-1"><Calendar size={16} /> Book Appointment</PrimaryButton>
          <GhostButton onClick={() => go("about")} className="flex-1"><Phone size={16} /> Contact Hospital</GhostButton>
        </div>
      </div>
    </div>
  );
}

/* ============================== BOOKING FLOW ============================== */

function BookingPage({ doctorId, go, confirm }) {
  const doc = DOCTORS.find((d) => d.id === doctorId) || DOCTORS[0];
  const days = nextDays(7);
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    date: days[1], time: "", mode: doc.online ? "online" : "offline",
    name: "", age: "", phone: "", email: "", reason: "", fileName: "",
  });

  function update(k, v) { setForm((f) => ({ ...f, [k]: v })); }

  const canNext1 = form.time !== "";
  const canNext2 = form.name && form.phone && form.reason;

  function handleFile(e) {
    const f = e.target.files?.[0];
    if (f) update("fileName", f.name);
  }

  function submit() {
    const id = "AURA-" + Math.floor(10000 + Math.random() * 89999);
    confirm({
      id, doctor: doc, date: form.date, time: form.time, mode: form.mode,
      patient: { name: form.name, age: form.age, phone: form.phone, email: form.email },
      reason: form.reason, fileName: form.fileName,
    });
  }

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-6 pb-24">
      <button onClick={() => go("doctor-detail", { doctorId: doc.id })} className="flex items-center gap-1.5 text-sm font-semibold text-slate-500 dark:text-slate-400 hover:text-blue-700 mb-4">
        <ArrowLeft size={16} /> Back
      </button>

      <div className="flex items-center gap-3 rounded-2xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 p-4 mb-5 shadow-sm">
        <img src={doc.img} className="w-12 h-12 rounded-xl object-cover" />
        <div>
          <p className="font-display font-bold text-slate-900 dark:text-white text-sm">{doc.name}</p>
          <p className="text-xs text-blue-600 dark:text-blue-400 font-semibold">{doc.specialty} · ৳{doc.fee}</p>
        </div>
      </div>

      <div className="flex items-center gap-2 mb-6">
        {[1, 2, 3].map((s) => (
          <div key={s} className="flex-1 flex items-center gap-2">
            <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${step >= s ? "bg-blue-700 text-white" : "bg-slate-100 dark:bg-slate-700 text-slate-400"}`}>{step > s ? <CheckCircle2 size={15} /> : s}</div>
            {s < 3 && <div className={`h-0.5 flex-1 ${step > s ? "bg-blue-700" : "bg-slate-100 dark:bg-slate-700"}`} />}
          </div>
        ))}
      </div>

      {step === 1 && (
        <div className="rounded-3xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 shadow-sm p-5 sm:p-7">
          <h2 className="font-display font-bold text-lg text-slate-900 dark:text-white mb-4">Select Date & Time</h2>
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">DATE</p>
          <div className="flex gap-2 overflow-x-auto pb-2 mb-5 scrollbar-none">
            {days.map((d, i) => {
              const active = form.date.toDateString() === d.toDateString();
              return (
                <button key={i} onClick={() => update("date", d)} className={`shrink-0 w-16 rounded-2xl py-3 text-center border transition-colors ${active ? "bg-blue-700 border-blue-700 text-white" : "border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300"}`}>
                  <p className="text-[10px] font-semibold opacity-80">{d.toLocaleDateString("en-US", { weekday: "short" })}</p>
                  <p className="font-display font-bold text-lg">{d.getDate()}</p>
                </button>
              );
            })}
          </div>
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">TIME SLOT</p>
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 mb-5">
            {TIME_SLOTS.map((s) => (
              <button key={s} onClick={() => update("time", s)} className={`text-xs font-semibold py-2.5 rounded-xl border ${form.time === s ? "bg-blue-700 border-blue-700 text-white" : "border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300"}`}>{s}</button>
            ))}
          </div>
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">CONSULTATION TYPE</p>
          <div className="grid grid-cols-2 gap-2">
            <button disabled={!doc.online} onClick={() => update("mode", "online")} className={`flex items-center justify-center gap-2 py-3 rounded-xl border text-sm font-semibold disabled:opacity-30 ${form.mode === "online" ? "bg-blue-50 border-blue-500 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300" : "border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300"}`}><Video size={15} /> Online</button>
            <button disabled={!doc.offline} onClick={() => update("mode", "offline")} className={`flex items-center justify-center gap-2 py-3 rounded-xl border text-sm font-semibold disabled:opacity-30 ${form.mode === "offline" ? "bg-blue-50 border-blue-500 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300" : "border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300"}`}><MapPin size={15} /> Physical Visit</button>
          </div>
          <PrimaryButton disabled={!canNext1} onClick={() => setStep(2)} className="w-full mt-7">Continue <ChevronRight size={16} /></PrimaryButton>
        </div>
      )}

      {step === 2 && (
        <div className="rounded-3xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 shadow-sm p-5 sm:p-7">
          <h2 className="font-display font-bold text-lg text-slate-900 dark:text-white mb-4">Patient Information</h2>
          <div className="grid sm:grid-cols-2 gap-3.5">
            <div className="sm:col-span-2">
              <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">Full Name</label>
              <input value={form.name} onChange={(e) => update("name", e.target.value)} placeholder="e.g. Tanvir Islam" className="w-full mt-1 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500 text-slate-800 dark:text-white" />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">Age</label>
              <input value={form.age} onChange={(e) => update("age", e.target.value)} placeholder="28" className="w-full mt-1 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500 text-slate-800 dark:text-white" />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">Phone</label>
              <input value={form.phone} onChange={(e) => update("phone", e.target.value)} placeholder="01XXXXXXXXX" className="w-full mt-1 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500 text-slate-800 dark:text-white" />
            </div>
            <div className="sm:col-span-2">
              <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">Email</label>
              <input value={form.email} onChange={(e) => update("email", e.target.value)} placeholder="you@example.com" className="w-full mt-1 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500 text-slate-800 dark:text-white" />
            </div>
            <div className="sm:col-span-2">
              <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">Reason for Visit</label>
              <textarea value={form.reason} onChange={(e) => update("reason", e.target.value)} rows={3} placeholder="Briefly describe your symptoms or reason for the visit" className="w-full mt-1 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500 text-slate-800 dark:text-white resize-none" />
            </div>
            <div className="sm:col-span-2">
              <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">Upload Previous Reports (optional)</label>
              <label className="mt-1 flex items-center justify-center gap-2 rounded-xl border-2 border-dashed border-slate-200 dark:border-slate-700 py-4 text-sm text-slate-400 cursor-pointer hover:border-blue-400 hover:text-blue-600">
                <Upload size={16} /> {form.fileName || "Click to upload PDF or image"}
                <input type="file" className="hidden" onChange={handleFile} />
              </label>
            </div>
          </div>
          <div className="flex gap-3 mt-7">
            <GhostButton onClick={() => setStep(1)} className="flex-1"><ChevronLeft size={16} /> Back</GhostButton>
            <PrimaryButton disabled={!canNext2} onClick={() => setStep(3)} className="flex-1">Review <ChevronRight size={16} /></PrimaryButton>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="rounded-3xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 shadow-sm p-5 sm:p-7">
          <h2 className="font-display font-bold text-lg text-slate-900 dark:text-white mb-4">Review & Confirm</h2>
          <div className="space-y-3 text-sm">
            {[
              ["Doctor", doc.name], ["Hospital", doc.hospital],
              ["Date", form.date.toDateString()], ["Time", form.time],
              ["Type", form.mode === "online" ? "Online Consultation" : "Physical Visit"],
              ["Patient", form.name], ["Phone", form.phone],
              ["Reason", form.reason],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between border-b border-slate-100 dark:border-slate-700 pb-2.5">
                <span className="text-slate-400">{k}</span><span className="font-semibold text-slate-800 dark:text-white text-right max-w-[60%]">{v}</span>
              </div>
            ))}
            <div className="flex justify-between pt-1">
              <span className="text-slate-500 font-semibold">Total Payable</span><span className="font-display font-bold text-blue-700 dark:text-blue-400 text-lg">৳{doc.fee}</span>
            </div>
          </div>
          <div className="flex gap-3 mt-7">
            <GhostButton onClick={() => setStep(2)} className="flex-1"><ChevronLeft size={16} /> Back</GhostButton>
            <PrimaryButton onClick={submit} className="flex-1"><CheckCircle2 size={16} /> Confirm Appointment</PrimaryButton>
          </div>
        </div>
      )}
    </div>
  );
}

/* ============================== CONFIRMATION PAGE ============================== */

function pseudoQrCells(seed) {
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) >>> 0;
  const cells = [];
  for (let i = 0; i < 49; i++) {
    h = (h * 1103515245 + 12345) >>> 0;
    cells.push((h >> 16) % 2 === 0);
  }
  return cells;
}

function ConfirmationPage({ appt, go }) {
  const [shown, setShown] = useState(false);
  useEffect(() => { const t = setTimeout(() => setShown(true), 80); return () => clearTimeout(t); }, []);
  if (!appt) return null;
  const cells = pseudoQrCells(appt.id);

  function downloadSlip() {
    const content = `AURA HEALTHCARE — APPOINTMENT SLIP
=====================================
Appointment ID: ${appt.id}
Doctor: ${appt.doctor.name} (${appt.doctor.specialty})
Hospital: ${appt.doctor.hospital}
Date: ${appt.date.toDateString()}
Time: ${appt.time}
Type: ${appt.mode === "online" ? "Online Consultation" : "Physical Visit"}
Patient: ${appt.patient.name}, Age ${appt.patient.age || "—"}
Phone: ${appt.patient.phone}
Reason: ${appt.reason}
Fee: ৳${appt.doctor.fee}
=====================================
Please arrive 15 minutes early with a valid ID.
© Idea & Direction by Tanvir Islam Tonmoy, Built With Claude.`;
    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = `${appt.id}-appointment-slip.txt`;
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  const gcalStart = appt.date; 
  const fmtGCal = (d) => d.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
  const gcalUrl = `https://www.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent("Aura Healthcare: " + appt.doctor.name)}&dates=${fmtGCal(gcalStart)}/${fmtGCal(gcalStart)}&details=${encodeURIComponent("Appointment " + appt.id + " with " + appt.doctor.name + " at " + appt.doctor.hospital)}&location=${encodeURIComponent(appt.doctor.hospital)}`;
  const mailtoUrl = `mailto:${appt.patient.email || ""}?subject=${encodeURIComponent("Your Aura Healthcare Appointment — " + appt.id)}&body=${encodeURIComponent("Your appointment with " + appt.doctor.name + " is confirmed for " + appt.date.toDateString() + " at " + appt.time + ".")}`;

  return (
    <div className="max-w-lg mx-auto px-4 sm:px-6 py-10 pb-24">
      <div className={`transition-all duration-700 ${shown ? "opacity-100 scale-100" : "opacity-0 scale-90"}`}>
        <div className="flex flex-col items-center text-center mb-6">
          <div className="w-20 h-20 rounded-full bg-emerald-50 dark:bg-emerald-500/10 flex items-center justify-center mb-4 relative">
            <div className="absolute inset-0 rounded-full bg-emerald-400/30 animate-ping" />
            <CheckCircle2 size={40} className="text-emerald-500 relative" />
          </div>
          <h1 className="font-display text-2xl font-extrabold text-slate-900 dark:text-white">Appointment Confirmed!</h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">A confirmation has been sent to your email.</p>
        </div>

        <div className="rounded-3xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 shadow-lg overflow-hidden">
          <div className="px-6 py-4 bg-blue-700 flex items-center justify-between">
            <span className="text-blue-100 text-xs font-semibold">APPOINTMENT ID</span>
            <span className="text-white font-display font-bold tracking-wide">{appt.id}</span>
          </div>
          <div className="p-6 flex flex-col items-center border-b border-dashed border-slate-200 dark:border-slate-700">
            <div className="grid grid-cols-7 gap-0.5 w-32 h-32 p-2 bg-white rounded-xl border border-slate-100">
              {cells.map((on, i) => <div key={i} className={on ? "bg-slate-900" : "bg-white"} />)}
            </div>
            <p className="text-[11px] text-slate-400 mt-2 flex items-center gap-1"><QrCode size={12} /> Scan at reception desk</p>
          </div>
          <div className="p-6 space-y-3 text-sm">
            <div className="flex items-center gap-3">
              <img src={appt.doctor.img} className="w-11 h-11 rounded-xl object-cover" />
              <div><p className="font-semibold text-slate-800 dark:text-white">{appt.doctor.name}</p><p className="text-xs text-blue-600 dark:text-blue-400">{appt.doctor.specialty}</p></div>
            </div>
            {[
              [Calendar, "Date", appt.date.toDateString()],
              [Clock, "Time", appt.time],
              [Building2, "Hospital", appt.doctor.hospital],
              [appt.mode === "online" ? Video : MapPin, "Type", appt.mode === "online" ? "Online Consultation" : "Physical Visit"],
            ].map(([Icon, k, v], i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-slate-50 dark:bg-slate-700 flex items-center justify-center shrink-0"><Icon size={14} className="text-blue-600 dark:text-blue-400" /></div>
                <div><p className="text-[11px] text-slate-400">{k}</p><p className="font-semibold text-slate-800 dark:text-white">{v}</p></div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 mt-5">
          <GhostButton onClick={downloadSlip}><Download size={15} /> Download Slip</GhostButton>
          <a href={gcalUrl} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-5 py-3 text-sm font-semibold text-slate-700 dark:text-slate-200 hover:border-blue-300 hover:text-blue-700"><CalendarDays size={15} /> Add to Calendar</a>
        </div>
        <a href={mailtoUrl} className="flex items-center justify-center gap-2 text-sm font-semibold text-blue-600 dark:text-blue-400 mt-4"><Mail size={15} /> Resend Email Confirmation</a>

        <PrimaryButton onClick={() => go("dashboard")} className="w-full mt-6">Go to Dashboard <ChevronRight size={16} /></PrimaryButton>
      </div>
    </div>
  );
}

/* ============================== DASHBOARD ============================== */

function DashboardPage({ go, upcoming, past, cancelAppt, favorites }) {
  const [tab, setTab] = useState("upcoming");
  const favDocs = DOCTORS.filter((d) => favorites.includes(d.id));

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 pb-24">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-14 h-14 rounded-2xl bg-blue-700 text-white flex items-center justify-center font-display font-bold text-xl shrink-0">TT</div>
        <div>
          <h1 className="font-display text-xl font-extrabold text-slate-900 dark:text-white">Welcome back, Tonmoy</h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">Manage your appointments and health records</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3 mb-6">
        <div className="rounded-2xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 p-4 text-center shadow-sm">
          <p className="font-display text-xl font-extrabold text-blue-700 dark:text-blue-400">{upcoming.length}</p>
          <p className="text-[11px] text-slate-400">Upcoming</p>
        </div>
        <div className="rounded-2xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 p-4 text-center shadow-sm">
          <p className="font-display text-xl font-extrabold text-slate-800 dark:text-white">{past.length}</p>
          <p className="text-[11px] text-slate-400">Past Visits</p>
        </div>
        <div className="rounded-2xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 p-4 text-center shadow-sm">
          <p className="font-display text-xl font-extrabold text-rose-500">{favDocs.length}</p>
          <p className="text-[11px] text-slate-400">Favorite Doctors</p>
        </div>
      </div>

      <div className="flex gap-2 mb-4">
        {[{ k: "upcoming", l: "Upcoming" }, { k: "past", l: "Past" }, { k: "favorites", l: "Favorites" }, { k: "medicine", l: "Reminders" }].map((tItem) => (
          <button key={tItem.k} onClick={() => setTab(tItem.k)} className={`text-xs font-semibold px-3.5 py-2 rounded-full ${tab === tItem.k ? "bg-blue-700 text-white" : "bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400"}`}>{tItem.l}</button>
        ))}
      </div>

      {tab === "upcoming" && (
        <div className="space-y-3">
          {upcoming.length === 0 && <EmptyState text="No upcoming appointments." cta="Book a doctor" onClick={() => go("doctors")} />}
          {upcoming.map((a) => (
            <div key={a.id} className="rounded-2xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 p-4 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-slate-800 dark:text-white text-sm">{a.doctor}</p>
                  <p className="text-xs text-blue-600 dark:text-blue-400">{a.specialty}</p>
                </div>
                <Badge tone="green">{a.mode}</Badge>
              </div>
              <div className="flex items-center gap-4 mt-3 text-xs text-slate-500 dark:text-slate-400">
                <span className="flex items-center gap-1"><Calendar size={12} /> {a.date}</span>
                <span className="flex items-center gap-1"><Clock size={12} /> {a.time}</span>
                <span className="flex items-center gap-1"><Building2 size={12} /> {a.hospital}</span>
              </div>
              <div className="flex gap-2 mt-3.5">
                <button className="flex-1 text-xs font-semibold py-2 rounded-xl bg-blue-50 dark:bg-blue-500/10 text-blue-700 dark:text-blue-300 flex items-center justify-center gap-1.5"><RefreshCcw size={13} /> Reschedule</button>
                <button onClick={() => cancelAppt(a.id)} className="flex-1 text-xs font-semibold py-2 rounded-xl bg-rose-50 dark:bg-rose-500/10 text-rose-600 dark:text-rose-400 flex items-center justify-center gap-1.5"><Trash2 size={13} /> Cancel</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === "past" && (
        <div className="space-y-3">
          {past.map((a) => (
            <div key={a.id} className="rounded-2xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 p-4 shadow-sm">
              <div className="flex items-center justify-between">
                <div><p className="font-semibold text-slate-800 dark:text-white text-sm">{a.doctor}</p><p className="text-xs text-slate-400">{a.specialty}</p></div>
                <Badge tone="slate">Completed</Badge>
              </div>
              <div className="flex items-center gap-4 mt-3 text-xs text-slate-500 dark:text-slate-400">
                <span className="flex items-center gap-1"><Calendar size={12} /> {a.date}</span>
                <span className="flex items-center gap-1"><Clock size={12} /> {a.time}</span>
              </div>
              {a.prescription && (
                <button className="flex items-center gap-1.5 text-xs font-semibold text-blue-600 dark:text-blue-400 mt-3"><FileText size={13} /> Download Prescription</button>
              )}
            </div>
          ))}
        </div>
      )}

      {tab === "favorites" && (
        <div className="grid sm:grid-cols-2 gap-3">
          {favDocs.length === 0 && <EmptyState text="No favorite doctors yet." cta="Browse doctors" onClick={() => go("doctors")} />}
          {favDocs.map((d) => (
            <div key={d.id} className="rounded-2xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 p-4 shadow-sm flex items-center gap-3">
              <img src={d.img} className="w-12 h-12 rounded-xl object-cover" />
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-slate-800 dark:text-white text-sm truncate">{d.name}</p>
                <p className="text-xs text-blue-600 dark:text-blue-400">{d.specialty}</p>
              </div>
              <button onClick={() => go("doctor-detail", { doctorId: d.id })} className="text-xs font-semibold px-3 py-1.5 rounded-xl bg-blue-50 dark:bg-blue-500/10 text-blue-700 dark:text-blue-300">View</button>
            </div>
          ))}
        </div>
      )}

      {tab === "medicine" && <MedicineReminders />}
    </div>
  );
}

function EmptyState({ text, cta, onClick }) {
  return (
    <div className="text-center py-14 rounded-2xl bg-white dark:bg-slate-800 border border-dashed border-slate-200 dark:border-slate-700">
      <p className="text-slate-400 text-sm mb-3">{text}</p>
      <button onClick={onClick} className="text-sm font-semibold text-blue-600 dark:text-blue-400">{cta} →</button>
    </div>
  );
}

function MedicineReminders() {
  const [items, setItems] = useState([
    { id: 1, name: "Atorvastatin 10mg", time: "09:00 PM", freq: "Daily" },
    { id: 2, name: "Metformin 500mg", time: "08:00 AM", freq: "Twice daily" },
  ]);
  const [name, setName] = useState("");
  const [time, setTime] = useState("");

  function add() {
    if (!name || !time) return;
    setItems((it) => [...it, { id: Date.now(), name, time, freq: "Daily" }]);
    setName(""); setTime("");
  }

  return (
    <div>
      <div className="rounded-2xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 p-4 shadow-sm mb-3 flex flex-col sm:flex-row gap-2">
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Medicine name" className="flex-1 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-sm outline-none text-slate-800 dark:text-white" />
        <input value={time} onChange={(e) => setTime(e.target.value)} type="time" className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-sm outline-none text-slate-800 dark:text-white" />
        <button onClick={add} className="rounded-xl bg-blue-700 text-white px-4 py-2 text-sm font-semibold flex items-center gap-1.5 justify-center"><PlusCircle size={15} /> Add</button>
      </div>
      <div className="space-y-2.5">
        {items.map((it) => (
          <div key={it.id} className="rounded-2xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 p-3.5 flex items-center gap-3 shadow-sm">
            <div className="w-9 h-9 rounded-xl bg-blue-50 dark:bg-blue-500/10 flex items-center justify-center shrink-0"><Pill size={16} className="text-blue-600 dark:text-blue-400" /></div>
            <div className="flex-1 min-w-0"><p className="text-sm font-semibold text-slate-800 dark:text-white truncate">{it.name}</p><p className="text-xs text-slate-400">{it.freq} · {it.time}</p></div>
            <button onClick={() => setItems((arr) => arr.filter((x) => x.id !== it.id))} className="text-slate-300 hover:text-rose-500"><Trash2 size={16} /></button>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ============================== ABOUT & CONTACT ============================== */

function AboutPage() {
  const [openFaq, setOpenFaq] = useState(0);
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 pb-24">
      <div className="text-center max-w-xl mx-auto mb-10">
        <p className="text-xs font-semibold tracking-wide text-blue-600 dark:text-blue-400 uppercase mb-1">About Us</p>
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">Care that puts people first</h1>
        <p className="text-slate-500 dark:text-slate-400 text-sm mt-2">Aura Healthcare connects patients with verified specialists across Bangladesh, making quality care simple, transparent, and a tap away.</p>
      </div>

      <div className="grid sm:grid-cols-3 gap-4 mb-10">
        {[{ icon: ShieldCheck, t: "Verified Doctors", d: "Every specialist is credential-checked before joining Aura." }, { icon: HeartPulse, t: "24/7 Emergency", d: "Immediate support and ambulance dispatch, any time." }, { icon: BadgeCheck, t: "Transparent Pricing", d: "See consultation fees upfront — no hidden charges." }].map((f) => (
          <div key={f.t} className="rounded-2xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 p-5 shadow-sm text-center">
            <f.icon size={22} className="text-blue-600 dark:text-blue-400 mx-auto mb-2.5" />
            <h3 className="font-semibold text-sm text-slate-800 dark:text-white">{f.t}</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{f.d}</p>
          </div>
        ))}
      </div>

      <div className="mb-10">
        <SectionHeading eyebrow="Reading room" title="Health Blog" />
        <div className="grid sm:grid-cols-2 gap-3">
          {BLOG_POSTS.map((b) => (
            <div key={b.title} className="rounded-2xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 p-4 shadow-sm flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-blue-50 dark:bg-blue-500/10 flex items-center justify-center shrink-0"><Newspaper size={16} className="text-blue-600 dark:text-blue-400" /></div>
              <div>
                <p className="text-[11px] font-semibold text-blue-600 dark:text-blue-400">{b.cat} · {b.read}</p>
                <h4 className="text-sm font-semibold text-slate-800 dark:text-white mt-0.5 leading-snug">{b.title}</h4>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mb-10">
        <SectionHeading eyebrow="Coverage" title="Insurance Accepted" />
        <div className="flex flex-wrap gap-2.5">
          {INSURERS.map((i) => (
            <div key={i} className="flex items-center gap-2 rounded-full bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 px-4 py-2 shadow-sm">
              <ShieldPlus size={14} className="text-blue-600 dark:text-blue-400" /><span className="text-xs font-semibold text-slate-600 dark:text-slate-300">{i}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mb-10">
        <SectionHeading eyebrow="Need help" title="Frequently Asked Questions" />
        <div className="rounded-2xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 shadow-sm divide-y divide-slate-100 dark:divide-slate-700">
          {FAQS.map((f, i) => (
            <div key={i}>
              <button onClick={() => setOpenFaq(openFaq === i ? -1 : i)} className="w-full flex items-center justify-between px-5 py-4 text-left">
                <span className="text-sm font-semibold text-slate-800 dark:text-white flex items-center gap-2"><HelpCircle size={15} className="text-blue-600 dark:text-blue-400 shrink-0" /> {f.q}</span>
                <ChevronDown size={16} className={`text-slate-400 shrink-0 transition-transform ${openFaq === i ? "rotate-180" : ""}`} />
              </button>
              {openFaq === i && <p className="px-5 pb-4 text-sm text-slate-500 dark:text-slate-400 pl-9">{f.a}</p>}
            </div>
          ))}
        </div>
      </div>

      <div>
        <SectionHeading eyebrow="Get in touch" title="Contact Us" />
        <div className="grid sm:grid-cols-2 gap-5">
          <div className="rounded-2xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 shadow-sm p-5 space-y-3">
            <input placeholder="Your name" className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3.5 py-2.5 text-sm outline-none text-slate-800 dark:text-white" />
            <input placeholder="Email address" className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3.5 py-2.5 text-sm outline-none text-slate-800 dark:text-white" />
            <textarea placeholder="Your message" rows={3} className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3.5 py-2.5 text-sm outline-none resize-none text-slate-800 dark:text-white" />
            <PrimaryButton className="w-full"><Send size={15} /> Send Message</PrimaryButton>
          </div>
          <div className="space-y-3">
            <div className="rounded-2xl bg-blue-50/70 dark:bg-slate-800 border border-blue-100/60 dark:border-slate-700 p-4 flex items-center gap-3">
              <Phone size={17} className="text-blue-600 dark:text-blue-400" /><div><p className="text-xs text-slate-400">Hotline</p><p className="text-sm font-semibold text-slate-800 dark:text-white">16263</p></div>
            </div>
            <div className="rounded-2xl bg-blue-50/70 dark:bg-slate-800 border border-blue-100/60 dark:border-slate-700 p-4 flex items-center gap-3">
              <Mail size={17} className="text-blue-600 dark:text-blue-400" /><div><p className="text-xs text-slate-400">Email</p><p className="text-sm font-semibold text-slate-800 dark:text-white">care@aurahealthcare.bd</p></div>
            </div>
            <div className="rounded-2xl bg-blue-50/70 dark:bg-slate-800 border border-blue-100/60 dark:border-slate-700 p-4 flex items-center gap-3">
              <MapPin size={17} className="text-blue-600 dark:text-blue-400" /><div><p className="text-xs text-slate-400">Head Office</p><p className="text-sm font-semibold text-slate-800 dark:text-white">Rajshahi, Bangladesh</p></div>
            </div>
            <button className="w-full flex items-center justify-center gap-2 rounded-2xl bg-rose-600 hover:bg-rose-700 px-5 py-3.5 text-sm font-bold text-white shadow-lg active:scale-[0.98] transition-all">
              <Ambulance size={17} /> Request Ambulance
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================== EMERGENCY PAGE ============================== */

function EmergencyPage({ go }) {
  return (
    <div className="max-w-lg mx-auto px-4 sm:px-6 py-14 pb-24 text-center">
      <div className="w-20 h-20 rounded-full bg-rose-50 dark:bg-rose-500/10 flex items-center justify-center mx-auto mb-5 relative">
        <div className="absolute inset-0 rounded-full bg-rose-400/30 animate-ping" />
        <Siren size={36} className="text-rose-600 relative" />
      </div>
      <h1 className="font-display text-2xl font-extrabold text-slate-900 dark:text-white">Emergency Assistance</h1>
      <p className="text-slate-500 dark:text-slate-400 text-sm mt-2">If this is a life-threatening emergency, call 999 immediately.</p>
      <div className="grid gap-3 mt-8">
        <a href="tel:999" className="flex items-center justify-center gap-2 rounded-2xl bg-rose-600 hover:bg-rose-700 px-5 py-4 text-white font-bold shadow-xl"><Phone size={18} /> Call 999 Now</a>
        <button className="flex items-center justify-center gap-2 rounded-2xl bg-blue-700 hover:bg-blue-800 px-5 py-4 text-white font-bold shadow-xl"><Ambulance size={18} /> Request Ambulance to My Location</button>
        <a href="tel:16263" className="flex items-center justify-center gap-2 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-5 py-4 text-slate-700 dark:text-slate-200 font-semibold"><Phone size={18} /> Aura Hotline: 16263</a>
      </div>
      <button onClick={() => go("landing")} className="text-sm font-semibold text-slate-400 mt-8 flex items-center gap-1.5 mx-auto"><ArrowLeft size={15} /> Back to safety</button>
    </div>
  );
}

/* ============================== ROOT APP ============================== */

export default function App() {
  const [page, setPage] = useState("landing");
  const [params, setParams] = useState({});
  const [dark, setDark] = useState(false);
  const [lang, setLang] = useState("en");
  const [favorites, setFavorites] = useState(["d1", "d9"]);
  const [lastAppt, setLastAppt] = useState(null);
  const [upcoming, setUpcoming] = useState(DASHBOARD_UPCOMING);
  const scrollRef = useRef(null);

  const t = STR[lang];

  function go(p, extra = {}) {
    setPage(p);
    setParams(extra);
    if (scrollRef.current) scrollRef.current.scrollTo(0, 0);
    window?.scrollTo?.(0, 0);
  }

  function viewDoctor(id) { go("doctor-detail", { doctorId: id }); }
  function book(id) { go("booking", { doctorId: id }); }
  function toggleFav(id) { setFavorites((f) => (f.includes(id) ? f.filter((x) => x !== id) : [...f, id])); }

  function confirmBooking(appt) {
    setLastAppt(appt);
    setUpcoming((u) => [{ id: appt.id, doctor: appt.doctor.name, specialty: appt.doctor.specialty, date: appt.date.toDateString(), time: appt.time, mode: appt.mode === "online" ? "Online" : "Physical Visit", hospital: appt.doctor.hospital }, ...u]);
    go("confirmation");
  }
  function cancelAppt(id) { setUpcoming((u) => u.filter((a) => a.id !== id)); }

  return (
    <div className={dark ? "dark" : ""}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@400;600;700;800&family=Inter:wght@400;500;600;700&display=swap');
        .font-display { font-family: 'Sora', ui-sans-serif, system-ui, sans-serif; }
        body, .app-root { font-family: 'Inter', ui-sans-serif, system-ui, sans-serif; }
        .scrollbar-none::-webkit-scrollbar { display: none; }
        .scrollbar-none { -ms-overflow-style: none; scrollbar-width: none; }
        @keyframes pulseLine { 0% { stroke-dashoffset: 400; } 100% { stroke-dashoffset: 0; } }
        .pulse-line { stroke-dasharray: 400; animation: pulseLine 3.5s linear infinite; }
        @media (prefers-reduced-motion: reduce) {
          .pulse-line { animation: none; }
          .animate-pulse, .animate-ping { animation: none !important; }
        }
      `}</style>
      <div ref={scrollRef} className="app-root min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors">
        <TopNav page={page} go={go} dark={dark} setDark={setDark} lang={lang} setLang={setLang} notif={upcoming.length} />

        {page === "landing" && <Landing go={go} viewDoctor={viewDoctor} favorites={favorites} toggleFav={toggleFav} t={t} />}
        {page === "categories" && <CategoriesPage go={go} />}
        {page === "doctors" && <DoctorsListPage go={go} viewDoctor={viewDoctor} initialCategory={params.category} favorites={favorites} toggleFav={toggleFav} />}
        {page === "doctor-detail" && <DoctorDetailPage doctorId={params.doctorId} go={go} book={book} favorites={favorites} toggleFav={toggleFav} />}
        {page === "booking" && <BookingPage doctorId={params.doctorId} go={go} confirm={confirmBooking} />}
        {page === "confirmation" && <ConfirmationPage appt={lastAppt} go={go} />}
        {page === "dashboard" && <DashboardPage go={go} upcoming={upcoming} past={DASHBOARD_PAST} cancelAppt={cancelAppt} favorites={favorites} />}
        {page === "about" && <AboutPage />}
        {page === "emergency" && <EmergencyPage go={go} />}

        <footer className="max-w-6xl mx-auto px-4 sm:px-6 py-10 pb-28 md:pb-10 border-t border-slate-100 dark:border-slate-800 mt-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center"><HeartPulse size={15} className="text-white" /></div>
              <span className="font-display font-bold text-slate-800 dark:text-white">Aura Healthcare</span>
            </div>
            <div className="flex gap-5 text-xs font-semibold text-slate-500 dark:text-slate-400">
              <button onClick={() => go("about")}>About</button>
              <button onClick={() => go("about")}>Contact</button>
              <button onClick={() => go("doctors")}>Doctors</button>
              <button onClick={() => go("emergency")}>Emergency</button>
            </div>
          </div>
          <p className="text-center text-[11px] text-slate-400 dark:text-slate-500 mt-6">
            © Idea &amp; Direction by Tanvir Islam Tonmoy, Built With Claude.
          </p>
        </footer>

        <BottomNav page={page} go={go} />
        <Chatbot />
      </div>
    </div>
  );
}