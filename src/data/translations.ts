import { LanguageCode, LocalizedText } from "../types";

export const LANGUAGES: {
  code: LanguageCode;
  nativeName: string;
  englishName: string;
  regionHint: string;
}[] = [
  { code: "en", nativeName: "English", englishName: "English", regionHint: "Standard Factory" },
  { code: "hi", nativeName: "हिन्दी", englishName: "Hindi", regionHint: "उत्तर / मध्य भारत" },
  { code: "bn", nativeName: "বাংলা", englishName: "Bengali", regionHint: "পশ্চিমবঙ্গ / পূর্ব" },
  { code: "ta", nativeName: "தமிழ்", englishName: "Tamil", regionHint: "தமிழ்நாடு" },
];

export const UI_COPY: Record<string, LocalizedText> = {
  navHome: {
    en: "Home",
    hi: "मुख्य पेज",
    bn: "হোম",
    ta: "முகப்பு",
  },
  navSalary: {
    en: "Salary & PF",
    hi: "वेतन और PF",
    bn: "বেতন ও PF",
    ta: "சம்பளம் & PF",
  },
  navSafety: {
    en: "Safety & HR",
    hi: "सुरक्षा और नियम",
    bn: "সুরক্ষা ও নিয়ম",
    ta: "பாதுகாப்பு & HR",
  },
  navLibrary: {
    en: "Visual Guide",
    hi: "चित्र और वीडियो",
    bn: "ছবি ও ভিডিও",
    ta: "படங்கள் & வீடியோ",
  },
  navProgress: {
    en: "Rewards",
    hi: "इनाम और प्रगति",
    bn: "পুরস্কার ও অগ্রগতি",
    ta: "பரிசு & முன்னேற்றம்",
  },
  setupProfile: {
    en: "Profile & Language",
    hi: "भाषा और प्रोफ़ाइल",
    bn: "ভাষা ও প্রোফাইল",
    ta: "மொழி & சுயவிவரம்",
  },
  emergencyBtn: {
    en: "Emergency Aid",
    hi: "आपातकालीन मदद",
    bn: "জরুরি সাহায্য",
    ta: "அவசர உதவி",
  },
  openEmergencyCta: {
    en: "Open Emergency Aid",
    hi: "तुरंत मदद खोलें",
    bn: "জরুরি সাহায্য খুলুন",
    ta: "அவசர உதவி திற",
  },
  emergencyBannerDesc: {
    en: "Instant offline audio first-aid for Fire, Electric Shock, or Bleeding + Supervisor Call",
    hi: "आग, बिजली का झटका या चोट के लिए तुरंत ऑफ़लाइन ऑडियो मदद + सुपरवाइज़र कॉल",
    bn: "আগুন, বিদ্যুৎস্পৃষ্ট বা রক্তপাতের জন্য তাৎক্ষণিক অফলাইন অডিও ও সুপারভাইজার কল",
    ta: "தீ, மின் அதிர்ச்சி அல்லது காயத்திற்கான உடனடி ஆஃப்லைன் ஆடியோ + மேற்பார்வையாளர் அழைப்பு",
  },
  welcomeGreeting: {
    en: "Namaste",
    hi: "नमस्ते",
    bn: "নমস্কার",
    ta: "வணக்கம்",
  },
  heroTitle: {
    en: "Ask anything by voice in your language",
    hi: "अपनी भाषा में बोलकर कुछ भी पूछें",
    bn: "আপনার নিজের ভাষায় কথা বলে যেকোনো প্রশ্ন করুন",
    ta: "உங்கள் மொழியில் பேசி எதையும் கேளுங்கள்",
  },
  heroSubtitle: {
    en: "Safety rules, your ₹18,450 payslip, PF savings, or tomorrow's shift — clear audio answers with visuals.",
    hi: "सुरक्षा नियम, आपकी ₹18,450 सैलरी, PF बचत या कल की शिफ्ट — आसान ऑडियो और चित्रों में जवाब।",
    bn: "সুরক্ষা নিয়ম, আপনার ₹18,450 বেতন, PF সঞ্চয় বা কালকের শিফট — সহজ অডিও ও ছবিতে উত্তর।",
    ta: "பாதுகாப்பு விதிகள், உங்கள் ₹18,450 சம்பளம், PF சேமிப்பு அல்லது நாளைய ஷிப்ட் — எளிய ஆடியோ பதில்.",
  },
  tapAndSpeak: {
    en: "Tap & Speak Now",
    hi: "दबाएं और बोलें",
    bn: "ট্যাপ করে বলুন",
    ta: "அழுத்திப் பேசுங்கள்",
  },
  listeningNow: {
    en: "Listening... Speak clearly",
    hi: "सुन रहा हूँ... साफ़ बोलें",
    bn: "শুনছি... পরিষ্কার করে বলুন",
    ta: "கேட்கிறேன்... தெளிவாகப் பேசுங்கள்",
  },
  netPayLabel: {
    en: "October Net Take-Home Pay",
    hi: "अक्टूबर की कुल सैलरी (हाथ में)",
    bn: "অক্টোবর মাসের মোট বেতন",
    ta: "அக்டோபர் நிகர சம்பளம்",
  },
  epfBalanceLabel: {
    en: "Total PF Savings Vault",
    hi: "कुल PF बचत खाता",
    bn: "মোট PF সঞ্চয় তহবিল",
    ta: "மொத்த PF சேமிப்பு",
  },
  listenPayslip: {
    en: "Listen to Payslip",
    hi: "सैलरी सुनें",
    bn: "বেতন শুনুন",
    ta: "சம்பளம் கேட்க",
  },
  viewFullPayslip: {
    en: "Full Salary & PF",
    hi: "पूरा वेतन और PF",
    bn: "সম্পূর্ণ বেতন ও PF",
    ta: "முழு சம்பளம் & PF",
  },
  nextShiftLabel: {
    en: "Next Shift",
    hi: "अगली शिफ्ट",
    bn: "পরবর্তী শিফট",
    ta: "அடுத்த ஷிப்ட்",
  },
  nextShiftMeta: {
    en: "Tomorrow · Morning A · Line B",
    hi: "कल सुबह · शिफ्ट A · लाइन B",
    bn: "কাল সকাল · শিফট A · লাইন B",
    ta: "நாளை · காலை A · லைன் B",
  },
  attendanceLabel: {
    en: "Attendance",
    hi: "हाज़िरी",
    bn: "উপস্থিতি",
    ta: "வருகை",
  },
  bonusSafeLabel: {
    en: "₹1,000 Bonus Safe",
    hi: "₹1,000 बोनस सुरक्षित",
    bn: "₹1,000 বোনাস সুরক্ষিত",
    ta: "₹1,000 போனஸ் உறுதி",
  },
  overtimeLabel: {
    en: "Overtime",
    hi: "ओवरटाइम",
    bn: "ওভারটাইম",
    ta: "ஓவர்டைம்",
  },
  comprehensionLabel: {
    en: "Verified Understanding",
    hi: "समझ का स्कोर",
    bn: "বোঝার স্কোর",
    ta: "புரிதல் மதிப்பெண்",
  },
  rewardsCanteenLabel: {
    en: "Rewards & Canteen",
    hi: "इनाम और कैंटीन",
    bn: "পুরস্কার ও ক্যান্টিন",
    ta: "பரிசு & கேண்டீன்",
  },
  freeChaiReady: {
    en: "Free Chai Coupon Ready",
    hi: "मुफ़्त चाय कूपन तैयार",
    bn: "ফ্রি চা কুপন তৈরি",
    ta: "இலவச டீ கூப்பன் தயார்",
  },
  slowAudioLabel: {
    en: "Slow & Clear Audio",
    hi: "धीमी और साफ़ आवाज़",
    bn: "ধীর ও পরিষ্কার অডিও",
    ta: "மெதுவான தெளிவான ஆடியோ",
  },
  offlineReadyLabel: {
    en: "Offline Floor Mode",
    hi: "ऑफ़लाइन मोड",
    bn: "অফলাইন মোড",
    ta: "ஆஃப்லைன் பயன்முறை",
  },
  playAudio: {
    en: "Play Audio",
    hi: "ऑडियो सुनें",
    bn: "অডিও শুনুন",
    ta: "ஆடியோ கேட்க",
  },
  stopAudio: {
    en: "Stop Audio",
    hi: "रोकें",
    bn: "থামান",
    ta: "நிறுத்து",
  },
  teachBackTitle: {
    en: "Teach It Back to WorkSense",
    hi: "अब मुझे अपने शब्दों में बताएं",
    bn: "এবার আপনার নিজের কথায় আমাকে বোঝান",
    ta: "இப்போது உங்கள் வார்த்தைகளில் சொல்லுங்கள்",
  },
  checkUnderstandingBtn: {
    en: "Check Answer",
    hi: "समझ जांचें",
    bn: "উত্তর যাচাই",
    ta: "சரிபார்க்கவும்",
  },
  seeVisualLessonBtn: {
    en: "Visual Lesson",
    hi: "चित्र पाठ देखें",
    bn: "ছবি সহ পাঠ",
    ta: "படப் பாடம்",
  },
  tileSafetyDesc: {
    en: "Audio + visual lessons & teach-back checks",
    hi: "ऑडियो और चित्र पाठ + समझ की जांच",
    bn: "অডিও ও ছবির পাঠ + বোঝার পরীক্ষা",
    ta: "ஆடியோ + படப் பாடங்கள் & புரிதல் சோதனை",
  },
  tileSalaryDesc: {
    en: "₹18,450 payslip, ₹48,300 PF vault & shifts",
    hi: "₹18,450 सैलरी, ₹48,300 PF खाता और शिफ्ट",
    bn: "₹18,450 বেতন, ₹48,300 PF ও শিফট তালিকা",
    ta: "₹18,450 சம்பளம், ₹48,300 PF & ஷிப்ட் விவரம்",
  },
  tileLibraryDesc: {
    en: "10 picture guides & step-by-step short videos",
    hi: "10 चित्र गाइड और छोटे वीडियो पाठ",
    bn: "১০টি ছবির গাইড ও ছোট ভিডিও পাঠ",
    ta: "10 பட வழிகாட்டிகள் & குறுகிய வீடியோக்கள்",
  },
  tileRewardsDesc: {
    en: "Badges, weak topic review & canteen perks",
    hi: "बैज, कमजोर विषय दोहराएं और कैंटीन कूपन",
    bn: "ব্যাজ, দুর্বল বিষয় ও ক্যান্টিন কুপন",
    ta: "பேட்ஜ்கள், பயிற்சி மீள்பார்வை & கேண்டீன் சலுகை",
  },
  callSupervisor: {
    en: "Call Shift Supervisor",
    hi: "सुपरवाइज़र को कॉल करें",
    bn: "সুপারভাইজারকে কল করুন",
    ta: "மேற்பார்வையாளரை அழைக்கவும்",
  },
};

export function t(obj: LocalizedText, lang: LanguageCode): string {
  return obj[lang] || obj.en;
}
