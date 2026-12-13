import {
  BadgeItem,
  EmergencyProtocol,
  LanguageCode,
  LearningModule,
  PerkItem,
  SalaryLineItem,
  ShiftDay,
  VisualLibraryItem,
  VoiceQaResponse,
  WorkerProfile,
} from "../types";

export const IMG_PPE = "/src/assets/images/safety_ppe_gear_1797186961540.jpg";
export const IMG_LOCKOUT = "/src/assets/images/machine_lockout_switch_1797186962309.jpg";
export const IMG_FIRE = "/src/assets/images/fire_extinguisher_pass_1797186963576.jpg";
export const IMG_CHEMICAL = "/src/assets/images/chemical_hazard_handling_1797186963576.jpg";
export const IMG_AVATAR = "/src/assets/images/worker_profile_avatar_1797186962885.jpg";
export const IMG_FACTORY_HERO = "/src/assets/images/kaammitra_factory_hero_1797187739620.jpg";
export const IMG_PAYSLIP = "/src/assets/images/payslip_salary_visual_1797187740025.jpg";
export const IMG_FIRST_AID = "/src/assets/images/emergency_first_aid_kit_1797187741265.jpg";
export const IMG_GOGGLES_GLOVES = "/src/assets/images/safety_goggles_gloves_closeup_1797187741703.jpg";

export const DEFAULT_PROFILE: WorkerProfile = {
  name: "Rajesh Sharma",
  workerId: "KM-4082",
  department: "Assembly Line B",
  plantName: "Aditya Industries · Unit 2",
  language: "hi",
  secondaryLanguage: "en",
  supervisorName: "Suresh Verma",
  supervisorPhone: "+91 98100 44210",
  slowAudio: false,
  offlineMode: false,
  points: 65,
  completedModuleIds: ["ppe-basics", "payslip-salary"],
  comprehensionScores: {
    "ppe-basics": 92,
    "payslip-salary": 88,
    "machine-safety": 55,
  },
  weakModuleIds: ["machine-safety"],
  redeemedPerkIds: [],
  onboardingComplete: true,
};

export const SAMPLE_VOICE_PROMPTS: Record<LanguageCode, string[]> = {
  en: [
    "Why was ₹1,150 deducted as PF from my salary?",
    "When is my next shift and Sunday holiday?",
    "What is the first step if a machine jams?",
  ],
  hi: [
    "मेरी सैलरी से ₹1,150 PF क्यों काटा गया?",
    "मेरी अगली शिफ्ट और छुट्टी कब है?",
    "मशीन जाम हो जाए तो सबसे पहले क्या करें?",
  ],
  bn: [
    "আমার বেতন থেকে ₹1,150 PF কেন কাটা হয়েছে?",
    "আমার পরের শিফট আর ছুটির দিন কবে?",
    "মেশিন জ্যাম হলে সবার আগে কী করতে হবে?",
  ],
  ta: [
    "என் சம்பளத்தில் ₹1,150 PF ஏன் பிடித்தம் செய்யப்பட்டது?",
    "எனது அடுத்த ஷிப்ட் மற்றும் விடுமுறை எப்போது?",
    "மெஷின் ஜாம் ஆனால் முதலில் என்ன செய்ய வேண்டும்?",
  ],
};

export const SALARY_LINE_ITEMS: SalaryLineItem[] = [
  {
    id: "basic",
    type: "earning",
    amount: 14500,
    hoursOrDays: "26 days base",
    label: {
      en: "Basic Monthly Wage",
      hi: "मूल वेतन (Basic Pay)",
      bn: "মূল বেতন (Basic Pay)",
      ta: "அடிப்படை சம்பளம் (Basic)",
    },
    simpleExplanation: {
      en: "Your fixed monthly base pay for 24 worked days plus 2 approved paid leaves.",
      hi: "24 काम के दिन और 2 मंज़ूर छुट्टियों का आपका तय मासिक वेतन।",
      bn: "২৪ দিন কাজ ও ২ দিন অনুমোদিত ছুটির জন্য আপনার নির্ধারিত মাসিক বেতন।",
      ta: "24 வேலை நாட்கள் மற்றும் 2 அனுமதிக்கப்பட்ட விடுப்புகளுக்கான அடிப்படை சம்பளம்.",
    },
  },
  {
    id: "hra",
    type: "earning",
    amount: 2200,
    hoursOrDays: "Housing support",
    label: {
      en: "House Rent Allowance (HRA)",
      hi: "मकान किराया भत्ता (HRA)",
      bn: "বাড়ি ভাড়া ভাতা (HRA)",
      ta: "வீட்டு வாடகை படி (HRA)",
    },
    simpleExplanation: {
      en: "Monthly support paid by the factory to help cover your room rent.",
      hi: "आपके कमरे के किराये की मदद के लिए कंपनी की तरफ से अतिरिक्त राशि।",
      bn: "আপনার ঘর ভাড়ার সাহায্যের জন্য কারখানা থেকে দেওয়া মাসিক ভাতা।",
      ta: "உங்கள் அறை வாடகைக்கு உதவ நிறுவனம் வழங்கும் மாதாந்திர தொகை.",
    },
  },
  {
    id: "overtime",
    type: "earning",
    amount: 2100,
    hoursOrDays: "14 hrs × ₹150",
    label: {
      en: "Overtime Pay (Double Rate)",
      hi: "ओवरटाइम कमाई (14 घंटे)",
      bn: "ওভারটাইম আয় (১৪ ঘণ্টা)",
      ta: "ஓவர்டைம் ஊதியம் (14 மணி)",
    },
    simpleExplanation: {
      en: "You worked 14 extra hours on Line B. At ₹150 per hour, that adds ₹2,100.",
      hi: "आपने लाइन B पर 14 घंटे अतिरिक्त काम किया। ₹150 प्रति घंटे के हिसाब से ₹2,100 जुड़े हैं।",
      bn: "আপনি লাইন B-তে ১৪ ঘণ্টা অতিরিক্ত কাজ করেছেন। ঘণ্টায় ₹১৫০ হিসেবে ₹২,১০০ যোগ হয়েছে।",
      ta: "நீங்கள் லைன் B-ல் 14 மணி நேரம் கூடுதலாக வேலை செய்தீர்கள். மணிக்கு ₹150 வீதம் ₹2,100.",
    },
  },
  {
    id: "bonus",
    type: "earning",
    amount: 1000,
    hoursOrDays: "Zero late marks",
    label: {
      en: "Punctuality & Safety Bonus",
      hi: "समय और सुरक्षा बोनस",
      bn: "সময়ানুবর্তিতা ও সুরক্ষা বোনাস",
      ta: "நேரம் தவறாமை & பாதுகாப்பு போனஸ்",
    },
    simpleExplanation: {
      en: "Reward for arriving on time every shift and completing safety checks.",
      hi: "हर शिफ्ट समय पर आने और सुरक्षा जांच पूरी करने का इनाम।",
      bn: "প্রতিদিন সময়মতো কাজে আসা এবং সুরক্ষা নিয়ম মানার পুরস্কার।",
      ta: "தினமும் சரியான நேரத்திற்கு வந்ததற்கும் பாதுகாப்பு பயிற்சி முடித்ததற்குமான போனஸ்.",
    },
  },
  {
    id: "pf",
    type: "deduction",
    amount: 1150,
    hoursOrDays: "Saved + 100% match",
    label: {
      en: "Provident Fund (EPF Savings)",
      hi: "भविष्य निधि बचत (PF)",
      bn: "প্রভিডেন্ট ফান্ড সঞ্চয় (PF)",
      ta: "வருங்கால வைப்பு நிதி (PF)",
    },
    simpleExplanation: {
      en: "Not lost money! ₹1,150 goes into your government EPF account AND Aditya Industries adds another ₹1,150 for you.",
      hi: "यह पैसा कटकर खोता नहीं है! ₹1,150 आपके PF खाते में जमा होते हैं और कंपनी अपनी तरफ से ₹1,150 और जोड़ती है।",
      bn: "এই টাকা নষ্ট হয় না! ₹১,১৫০ আপনার সরকারি PF অ্যাকাউন্টে জমা হয় এবং কোম্পানি আরও ₹১,১৫০ যোগ করে।",
      ta: "இது இழந்த பணம் அல்ல! ₹1,150 உங்கள் அரசு PF கணக்கில் சேமிக்கப்படும், மேலும் நிறுவனம் ₹1,150 சேர்க்கும்.",
    },
  },
  {
    id: "esi",
    type: "deduction",
    amount: 200,
    hoursOrDays: "Family medical cover",
    label: {
      en: "ESI Health Insurance",
      hi: "ESI स्वास्थ्य बीमा",
      bn: "ESI স্বাস্থ্য বীমা",
      ta: "ESI மருத்துவ காப்பீடு",
    },
    simpleExplanation: {
      en: "Gives you and your family free doctor visits, medicines, and hospital care at ESI clinics.",
      hi: "इससे आपको और आपके परिवार को ESI अस्पताल में मुफ्त इलाज और दवाइयाँ मिलती हैं।",
      bn: "এর মাধ্যমে আপনি ও আপনার পরিবার ESI হাসপাতালে বিনামূল্যে চিকিৎসা ও ওষুধ পাবেন।",
      ta: "இதன் மூலம் உங்களுக்கும் குடும்பத்திற்கும் ESI மருத்துவமனையில் இலவச சிகிச்சை கிடைக்கும்.",
    },
  },
];

export const SHIFT_SCHEDULE: ShiftDay[] = [
  {
    id: "mon",
    dayShort: { en: "Mon", hi: "सोम", bn: "সোম", ta: "திங்" },
    dateNum: "12",
    shiftName: { en: "Morning A", hi: "सुबह A", bn: "সকাল A", ta: "காலை A" },
    timeRange: "06:00 – 14:30",
    status: "completed",
    overtimeHours: 2,
  },
  {
    id: "tue",
    dayShort: { en: "Tue", hi: "मंगल", bn: "মঙ্গল", ta: "செவ்" },
    dateNum: "13",
    shiftName: { en: "Morning A", hi: "सुबह A", bn: "সকাল A", ta: "காலை A" },
    timeRange: "06:00 – 14:30",
    status: "completed",
    overtimeHours: 2,
  },
  {
    id: "wed",
    dayShort: { en: "Wed", hi: "बुध", bn: "বুধ", ta: "புத" },
    dateNum: "14",
    shiftName: { en: "Paid Leave", hi: "मंज़ूर छुट्टी", bn: "অনুমোদিত ছুটি", ta: "விடுமுறை" },
    timeRange: "Approved",
    status: "leave",
  },
  {
    id: "thu",
    dayShort: { en: "Thu", hi: "गुरु", bn: "বৃহঃ", ta: "வியா" },
    dateNum: "15",
    shiftName: { en: "Morning A", hi: "सुबह A", bn: "সকাল A", ta: "காலை A" },
    timeRange: "06:00 – 14:30",
    status: "upcoming",
  },
  {
    id: "fri",
    dayShort: { en: "Fri", hi: "शुक्र", bn: "শুক্র", ta: "வெள்" },
    dateNum: "16",
    shiftName: { en: "Morning A", hi: "सुबह A", bn: "সকাল A", ta: "காலை A" },
    timeRange: "06:00 – 14:30",
    status: "upcoming",
  },
  {
    id: "sat",
    dayShort: { en: "Sat", hi: "शनि", bn: "শনি", ta: "சனி" },
    dateNum: "17",
    shiftName: { en: "Morning A", hi: "सुबह A", bn: "সকাল A", ta: "காலை A" },
    timeRange: "06:00 – 14:30",
    status: "upcoming",
  },
  {
    id: "sun",
    dayShort: { en: "Sun", hi: "रवि", bn: "রবি", ta: "ஞாயி" },
    dateNum: "18",
    shiftName: { en: "Weekly Off", hi: "साप्ताहिक छुट्टी", bn: "সাপ্তাহিক ছুটি", ta: "வார விடுமுறை" },
    timeRange: "Rest Day",
    status: "holiday",
  },
];

export const LEARNING_MODULES: LearningModule[] = [
  {
    id: "machine-safety",
    category: "safety",
    title: {
      en: "Machine Lockout & Jam Safety",
      hi: "मशीन जाम और पावर लॉक सुरक्षा",
      bn: "মেশিন জ্যাম ও পাওয়ার লক সুরক্ষা",
      ta: "மெஷின் ஜாம் & பவர் லாக் பாதுகாப்பு",
    },
    subtitle: {
      en: "What to do first before opening any jammed machine guard",
      hi: "मशीन रुकने या जाम होने पर हाथ डालने से पहले क्या करें",
      bn: "মেশিন জ্যাম হলে হাত দেওয়ার আগে কী করতে হবে",
      ta: "மெஷின் நின்றால் கை வைப்பதற்கு முன் என்ன செய்ய வேண்டும்",
    },
    durationLabel: "2 min",
    pointsReward: 25,
    imagePath: IMG_LOCKOUT,
    iconName: "PowerOff",
    hasExplainerVideo: true,
    videoFrames: [
      {
        caption: {
          en: "Frame 1: Machine stops or jams — STOP! Keep hands away from moving rollers.",
          hi: "दृश्य 1: मशीन जाम हो जाए तो रुकें — अपने हाथ अंदर न डालें।",
          bn: "দৃশ্য ১: মেশিন জ্যাম হলে থামুন — হাত ভেতরে দেবেন না।",
          ta: "காட்சி 1: மெஷின் ஜாம் ஆனால் நிறுத்துங்கள் — கைகளை உள்ளே விடாதீர்கள்.",
        },
        visualTag: "ALERT_HANDS_OFF",
      },
      {
        caption: {
          en: "Frame 2: Turn the red Main Isolator Switch to OFF and click the safety padlock.",
          hi: "दृश्य 2: लाल मेन पावर स्विच को OFF करें और लॉकआउट ताला लगाएं।",
          bn: "দৃশ্য ২: লাল মেইন পাওয়ার সুইচ OFF করে লকআউট তালা লাগান।",
          ta: "காட்சி 2: சிவப்பு மெயின் பவர் சுவிட்சை OFF செய்து பூட்டு போடுங்கள்.",
        },
        visualTag: "LOCKOUT_OFF",
      },
      {
        caption: {
          en: "Frame 3: Call Line Supervisor Suresh before clearing the jammed material.",
          hi: "दृश्य 3: सुपरवाइज़र सुरेश को बुलाएं और टूल से जाम साफ करें।",
          bn: "দৃশ্য ৩: সুপারভাইজার সুরেশকে ডাকুন এবং টুল দিয়ে জ্যাম পরিষ্কার করুন।",
          ta: "காட்சி 3: மேற்பார்வையாளர் சுரேஷை அழைத்து கருவி மூலம் சுத்தம் செய்யுங்கள்.",
        },
        visualTag: "CALL_SUPERVISOR",
      },
    ],
    steps: [
      {
        id: "m1-s1",
        title: {
          en: "Never Reach Into a Powered Machine",
          hi: "चलती या चालू मशीन में कभी हाथ न डालें",
          bn: "চালু মেশিনে কখনো হাত দেবেন না",
          ta: "ஓடும் அல்லது பவர் உள்ள மெஷினில் கை விடாதீர்கள்",
        },
        body: {
          en: "Even if the belt looks paused, stored power can restart rollers suddenly. Keep both hands clear.",
          hi: "चाहे मशीन रुकी दिखे, बिजली चालू होने पर रोलर अचानक घूम सकते हैं। हाथ हमेशा बाहर रखें।",
          bn: "মেশিন থেমে থাকলেও বিদ্যুৎ চালু থাকলে রোলার হঠাৎ ঘুরে যেতে পারে। হাত সবসময় বাইরে রাখুন।",
          ta: "மெஷின் நின்றதாக தெரிந்தாலும் மின்சாரம் இருந்தால் திடீரென ஓடலாம். கைகளை வெளியே வைக்கவும்.",
        },
        spokenText: {
          en: "Rule one: Never put your hands inside a jammed machine while power is on.",
          hi: "पहला नियम: बिजली चालू रहते हुए कभी भी जाम मशीन में हाथ न डालें।",
          bn: "প্রথম নিয়ম: বিদ্যুৎ চালু থাকা অবস্থায় জ্যাম হওয়া মেশিনে কখনো হাত দেবেন না।",
          ta: "முதல் விதி: மின்சாரம் இருக்கும்போது ஜாம் ஆன மெஷினில் கை விடாதீர்கள்.",
        },
        visualType: "image",
        imagePath: IMG_LOCKOUT,
        iconName: "Hand",
        highlightColor: "red",
      },
      {
        id: "m1-s2",
        title: {
          en: "Switch OFF & Lock the Red Isolator",
          hi: "लाल मेन पावर स्विच बंद करें और ताला लगाएं",
          bn: "লাল মেইন সুইচ বন্ধ করুন ও তালা দিন",
          ta: "சிவப்பு பவர் சுவிட்சை OFF செய்து பூட்டுங்கள்",
        },
        body: {
          en: "Turn the red rotary switch to OFF and put your personal safety padlock so nobody switches it back on.",
          hi: "लाल स्विच को OFF पर घुमाएं और अपना सुरक्षा ताला लगा दें ताकि कोई गलती से चालू न करे।",
          bn: "লাল সুইচ OFF করে আপনার নিরাপত্তা তালা লাগান যাতে কেউ ভুল করে চালু না করে।",
          ta: "சிவப்பு சுவிட்சை OFF செய்து உங்கள் பூட்டைப் போடுங்கள், அப்போதுதான் யாரும் ஆன் செய்ய மாட்டார்கள்.",
        },
        spokenText: {
          en: "Rule two: Always turn the red main power switch to OFF and lock it before opening any cover.",
          hi: "दूसरा नियम: ढक्कन खोलने से पहले लाल मेन पावर स्विच को बंद करें और ताला लगाएं।",
          bn: "দ্বিতীয় নিয়ম: কভার খোলার আগে লাল মেইন পাওয়ার সুইচ বন্ধ করুন ও তালা লাগান।",
          ta: "இரண்டாவது விதி: கவரை திறக்கும் முன் சிவப்பு பவர் சுவிட்சை OFF செய்து பூட்டுங்கள்.",
        },
        visualType: "diagram",
        iconName: "Lock",
        highlightColor: "amber",
      },
      {
        id: "m1-s3",
        title: {
          en: "Use a Tool & Inform Supervisor",
          hi: "सुपरवाइज़र को बताएं और टूल का इस्तेमाल करें",
          bn: "সুপারভাইজারকে জানান ও টুল ব্যবহার করুন",
          ta: "மேற்பார்வையாளரிடம் சொல்லி கருவியை பயன்படுத்துங்கள்",
        },
        body: {
          en: "Alert your shift supervisor and use a wooden or metal push-rod—never bare fingers—to clear stuck material.",
          hi: "सुपरवाइज़र को बुलाएं और फंसी चीज़ निकालने के लिए छड़ी या टूल का उपयोग करें।",
          bn: "সুপারভাইজারকে জানান এবং আটকে যাওয়া জিনিস সরাতে লাঠি বা টুল ব্যবহার করুন।",
          ta: "மேற்பார்வையாளருக்கு தெரிவித்து, சிக்கிய பொருளை எடுக்க கருவியைப் பயன்படுத்துங்கள்.",
        },
        spokenText: {
          en: "Rule three: Call your supervisor and use a safe tool, never bare hands.",
          hi: "तीसरा नियम: अपने सुपरवाइज़र को बुलाएं और टूल से जाम हटाएं।",
          bn: "তৃতীয় নিয়ম: সুপারভাইজারকে ডাকুন এবং টুল দিয়ে জ্যাম পরিষ্কার করুন।",
          ta: "மூன்றாவது விதி: மேற்பார்வையாளரை அழைத்து பாதுகாப்பான கருவியைப் பயன்படுத்துங்கள்.",
        },
        visualType: "diagram",
        iconName: "Wrench",
        highlightColor: "blue",
      },
    ],
    quiz: {
      question: {
        en: "If the assembly machine jams, what is the FIRST thing you must do?",
        hi: "अगर मशीन जाम हो जाए, तो सबसे पहले आपको क्या करना चाहिए?",
        bn: "মেশিন জ্যাম হলে সবার আগে আপনার কী করা উচিত?",
        ta: "மெஷின் ஜாம் ஆனால், முதலில் நீங்கள் என்ன செய்ய வேண்டும்?",
      },
      options: [
        {
          id: "a",
          label: {
            en: "Pull the stuck material out quickly by hand",
            hi: "हाथ से जल्दी से फंसी चीज़ खींच लें",
            bn: "হাত দিয়ে তাড়াতাড়ি আটকে থাকা জিনিস টেনে বের করা",
            ta: "கையால் வேகமாக இழுத்து எடுப்பது",
          },
          iconName: "Hand",
        },
        {
          id: "b",
          label: {
            en: "Turn the main red power switch OFF & lock it",
            hi: "मेन लाल पावर स्विच को OFF करें और लॉक करें",
            bn: "মেইন লাল পাওয়ার সুইচ OFF করে লক করা",
            ta: "மெயின் சிவப்பு பவர் சுவிட்சை OFF செய்து பூட்டுவது",
          },
          iconName: "PowerOff",
        },
        {
          id: "c",
          label: {
            en: "Press the green start button harder",
            hi: "हरा स्टार्ट बटन ज़ोर से दबाएं",
            bn: "সবুজ স্টার্ট বোতাম জোরে চাপা",
            ta: "பச்சை ஸ்டார்ட் பட்டனை அழுத்துவது",
          },
          iconName: "Play",
        },
      ],
      correctOptionId: "b",
      adaptiveExplanation: {
        en: "Think of a ceiling fan: you never touch the blades until the wall switch is completely OFF. Even if a factory machine looks still, the motor is waiting to spin. Always turn the red isolator OFF first!",
        hi: "इसे छत के पंखे जैसा समझें: आप स्विच बंद किए बिना पंखे के ब्लेड नहीं छूते। मशीन रुकी दिखे तब भी बिजली चालू रहती है। इसलिए सबसे पहले लाल स्विच बंद करें!",
        bn: "সিলিং ফ্যানের কথা ভাবুন: সুইচ বন্ধ না করে আপনি কখনোই পাখায় হাত দেন না। মেশিন থেমে থাকলেও বিদ্যুৎ চালু থাকতে পারে। তাই আগে লাল সুইচ OFF করুন!",
        ta: "சீலிங் ஃபேன் போல நினைத்துப் பாருங்கள்: சுவிட்சை OFF செய்யாமல் நாம் பிளேடைத் தொட மாட்டோம். முதலில் சிவப்பு பவர் சுவிட்சை OFF செய்யுங்கள்!",
      },
      simplerCheckQuestion: {
        en: "Quick check: Should you turn the red power switch OFF before touching a jammed machine?",
        hi: "आसान सवाल: क्या जाम मशीन को छूने से पहले लाल पावर स्विच बंद करना ज़रूरी है?",
        bn: "সহজ প্রশ্ন: জ্যাম মেশিন ছোঁয়ার আগে কি লাল পাওয়ার সুইচ বন্ধ করা জরুরি?",
        ta: "எளிய கேள்வி: ஜாம் ஆன மெஷினைத் தொடும் முன் சிவப்பு பவர் சுவிட்சை OFF செய்ய வேண்டுமா?",
      },
      simplerCorrectYes: true,
    },
    teachBack: {
      prompt: {
        en: "Now teach me back: Imagine a roller jams on Line B. Tell me in your own words what you will do first.",
        hi: "अब मुझे समझाएं: मान लीजिए लाइन B पर रोलर जाम हो गया। अपनी भाषा में बोलकर बताएं कि आप सबसे पहले क्या करेंगे?",
        bn: "এবার আমাকে বুঝিয়ে বলুন: ধরুন লাইন B-তে রোলার জ্যাম হয়েছে। আপনি সবার আগে কী করবেন?",
        ta: "இப்போது எனக்குச் சொல்லுங்கள்: லைன் B-ல் ரோலர் ஜாம் ஆனால் முதலில் என்ன செய்வீர்கள்?",
      },
      hint: {
        en: "Mention turning off power / switch / locking out before touching.",
        hi: "बताएं कि पहले पावर स्विच बंद (OFF / band) करेंगे और लॉक लगाएंगे।",
        bn: "বলুন যে আগে পাওয়ার সুইচ বন্ধ (OFF) করে লক করবেন।",
        ta: "முதலில் பவர் சுவிட்சை OFF செய்து பூட்டுவேன் என்று சொல்லுங்கள்.",
      },
      expectedKeywords: ["off", "power", "switch", "lock", "band", "बंद", "स्विच", "पावर", "তালা", "বন্ধ", "সুইচ", "ஆஃப்", "பவர்", "நிறுத்து"],
      sampleGoodAnswer: {
        en: "First I will turn off the main red power switch and put my lock before calling the supervisor.",
        hi: "सबसे पहले मैं मेन लाल पावर स्विच बंद करूँगा और ताला लगाकर सुपरवाइज़र को बताऊँगा।",
        bn: "প্রথমে আমি লাল মেইন পাওয়ার সুইচ বন্ধ করে তালা দেব এবং সুপারভাইজারকে ডাকব।",
        ta: "முதலில் சிவப்பு மெயின் பவர் சுவிட்சை OFF செய்து பூட்டு போட்டு மேற்பார்வையாளரை அழைப்பேன்.",
      },
    },
  },
  {
    id: "fire-safety",
    category: "safety",
    title: {
      en: "Fire Safety & PASS Method",
      hi: "आग से सुरक्षा और बुझाने का तरीका",
      bn: "অগ্নি সুরক্ষা ও আগুন নেভানোর নিয়ম",
      ta: "தீ பாதுகாப்பு & அணைக்கும் முறை",
    },
    subtitle: {
      en: "4 simple steps to use an ABC extinguisher and find emergency exits",
      hi: "फायर सिलेंडर चलाने के 4 आसान कदम और बाहर निकलने का रास्ता",
      bn: "ফায়ার এক্সটিংগুইশার ব্যবহারের ৪টি সহজ ধাপ ও বেরোনোর পথ",
      ta: "தீயணைப்பான் பயன்படுத்தும் 4 எளிய படிகள் & வெளியேறும் வழி",
    },
    durationLabel: "2 min",
    pointsReward: 20,
    imagePath: IMG_FIRE,
    iconName: "Flame",
    hasExplainerVideo: true,
    videoFrames: [
      {
        caption: {
          en: "Step 1 (Pull): Pull the safety pin at the top of the red cylinder.",
          hi: "कदम 1 (खींचें): सिलेंडर के ऊपर की सुरक्षा पिन बाहर खींचें।",
          bn: "ধাপ ১ (টানুন): সিলিন্ডারের উপরের সেফটি পিন টেনে খুলুন।",
          ta: "படி 1: சிலிண்டரின் மேலே உள்ள சேஃப்டி பின்னை இழுக்கவும்.",
        },
        visualTag: "PULL_PIN",
      },
      {
        caption: {
          en: "Step 2 (Aim): Stand 6 feet back and aim the nozzle at the BASE of the fire, not the top flames.",
          hi: "कदम 2 (निशाना): 6 फीट दूर खड़े होकर नली को आग की जड़ (नीचे) पर रखें।",
          bn: "ধাপ ২ (তাক করুন): ৬ ফুট দূরে দাঁড়িয়ে আগুনের গোড়ায় নল তাক করুন।",
          ta: "படி 2: 6 அடி தள்ளி நின்று நெருப்பின் அடிப்பகுதியில் குழாயை குறி வைக்கவும்.",
        },
        visualTag: "AIM_BASE",
      },
      {
        caption: {
          en: "Step 3 (Squeeze & Sweep): Squeeze the handle and sweep side to side until smoke clears.",
          hi: "कदम 3 (दबाएं और घुमाएं): हैंडल दबाएं और नली को दाएं-बाएं घुमाएं।",
          bn: "ধাপ ৩ (চাপুন ও ঘোরান): হ্যান্ডেল চেপে ধরে এপাশ-ওপাশ ঘোরান।",
          ta: "படி 3: கைப்பிடியை அழுத்தி இருபுறமும் அசைத்து அணைக்கவும்.",
        },
        visualTag: "SWEEP_SIDE",
      },
    ],
    steps: [
      {
        id: "f1-s1",
        title: {
          en: "Pull the Pin & Aim at the Base",
          hi: "पिन खींचें और आग की जड़ पर निशाना लगाएं",
          bn: "পিন টানুন ও আগুনের গোড়ায় তাক করুন",
          ta: "பின்னை இழுத்து நெருப்பின் அடியில் குறி வைக்கவும்",
        },
        body: {
          en: "Never spray at the top smoke. Aim straight at the base where the fire starts.",
          hi: "ऊपर धुएं पर स्प्रे न करें। हमेशा आग की जड़ (नीचे) पर निशाना लगाएं।",
          bn: "উপরের ধোঁয়ায় স্প্রে করবেন না। সবসময় আগুনের গোড়ায় তাক করুন।",
          ta: "மேலே புகையில் அடிக்காதீர்கள். நெருப்பு தொடங்கும் அடிப்பகுதியில் அடிக்கவும்.",
        },
        spokenText: {
          en: "Pull the safety pin, then aim the nozzle at the bottom base of the fire.",
          hi: "पहले पिन खींचें, फिर नली को आग के सबसे निचले हिस्से यानी जड़ पर रखें।",
          bn: "আগে সেফটি পিন টানুন, তারপর আগুনের একদম গোড়ায় নল তাক করুন।",
          ta: "முதலில் சேஃப்டி பின்னை இழுத்து, நெருப்பின் அடிப்பகுதியில் குறி வைக்கவும்.",
        },
        visualType: "image",
        imagePath: IMG_FIRE,
        iconName: "Flame",
        highlightColor: "red",
      },
      {
        id: "f1-s2",
        title: {
          en: "Squeeze Lever & Sweep Side-to-Side",
          hi: "हैंडल दबाएं और दाएं-बाएं झाड़ू की तरह चलाएं",
          bn: "লিভার চাপুন এবং এপাশ-ওপাশ ঘোরান",
          ta: "கைப்பிடியை அழுத்தி பக்கவாட்டில் அசைக்கவும்",
        },
        body: {
          en: "Keep your back to the green Exit door so you are never trapped by smoke.",
          hi: "हमेशा अपनी पीठ हरे EXIT दरवाज़े की तरफ रखें ताकि बाहर निकलने का रास्ता खुला रहे।",
          bn: "সবসময় সবুজ EXIT দরজার দিকে পিঠ রেখে দাঁড়ান যাতে সহজে বেরোতে পারেন।",
          ta: "பச்சை EXIT கதவு உங்கள் பின்னால் இருக்குமாறு நில்லுங்கள்.",
        },
        spokenText: {
          en: "Squeeze the handle and sweep side to side. Always keep the green exit door behind you.",
          hi: "हैंडल दबाकर दाएं-बाएं चलाएं और हरा एग्जिट दरवाज़ा हमेशा अपनी पीठ के पीछे रखें।",
          bn: "হ্যান্ডেল চেপে এপাশ-ওপাশ ঘোরান আর সবুজ এক্সিট দরজা সবসময় পেছনে রাখুন।",
          ta: "கைப்பிடியை அழுத்தி இருபுறமும் அசைத்து அணைக்கவும். வெளியேறும் கதவு பின்னால் இருக்கட்டும்.",
        },
        visualType: "diagram",
        iconName: "DoorOpen",
        highlightColor: "emerald",
      },
    ],
    quiz: {
      question: {
        en: "When using a fire extinguisher, where should you aim the nozzle?",
        hi: "आग बुझाने वाले सिलेंडर की नली किधर रखनी चाहिए?",
        bn: "ফায়ার এক্সটিংগুইশারের নল কোন দিকে তাক করতে হয়?",
        ta: "தீயணைப்பான் குழாயை எங்கே குறி வைக்க வேண்டும்?",
      },
      options: [
        {
          id: "a",
          label: {
            en: "At the top smoke in the air",
            hi: "हवा में ऊपर धुएं की तरफ",
            bn: "উপরের ধোঁয়ার দিকে",
            ta: "மேலே உள்ள புகையை நோக்கி",
          },
          iconName: "Wind",
        },
        {
          id: "b",
          label: {
            en: "At the bottom BASE of the fire",
            hi: "आग की जड़ (सबसे नीचे के हिस्से) पर",
            bn: "আগুনের গোড়ায় (নিচের অংশে)",
            ta: "நெருப்பின் அடிப்பகுதியில்",
          },
          iconName: "Flame",
        },
      ],
      correctOptionId: "b",
      adaptiveExplanation: {
        en: "Think of cutting grass or watering plants: pouring water in the air does nothing. You aim at the roots! Fire's root is at the bottom base.",
        hi: "जैसे पौधे की जड़ में पानी डालते हैं, वैसे ही आग की जड़ नीचे होती है। धुएं पर मारने से आग नहीं बुझती—नीचे जड़ पर निशाना लगाएं।",
        bn: "গাছের গোড়ায় জল দেওয়ার মতোই আগুনের মূল গোড়া নিচে থাকে। উপরের ধোঁয়ায় নয়, গোড়ায় তাক করলে আগুন নিভবে।",
        ta: "செடியின் வேரில் தண்ணீர் ஊற்றுவது போல, நெருப்பின் வேர் அடியில் உள்ளது. அடியில் குறி வையுங்கள்.",
      },
      simplerCheckQuestion: {
        en: "Quick check: Should you aim at the bottom base of the fire instead of the top smoke?",
        hi: "आसान सवाल: क्या हमें धुएं के बजाय आग के निचले हिस्से (जड़) पर निशाना लगाना चाहिए?",
        bn: "সহজ প্রশ্ন: আমাদের কি ধোঁয়ার বদলে আগুনের গোড়ায় তাক করা উচিত?",
        ta: "எளிய கேள்வி: புகைக்கு பதிலாக நெருப்பின் அடியில் குறி வைக்க வேண்டுமா?",
      },
      simplerCorrectYes: true,
    },
    teachBack: {
      prompt: {
        en: "Teach me back: If a small spark starts near a bin, how do you use the red extinguisher?",
        hi: "अब मुझे बताएं: अगर कूड़ेदान के पास छोटी आग लगे, तो आप लाल सिलेंडर कैसे चलाएंगे?",
        bn: "এবার বলুন: ছোট আগুন লাগলে লাল সিলিন্ডার কীভাবে ব্যবহার করবেন?",
        ta: "இப்போது சொல்லுங்கள்: சிறிய தீ வந்தால் சிவப்பு சிலிண்டரை எப்படி பயன்படுத்துவீர்கள்?",
      },
      hint: {
        en: "Mention pulling the pin and aiming at the base/bottom.",
        hi: "पिन खींचना और आग के नीचे (जड़) पर निशाना लगाना बताएं।",
        bn: "পিন খোলা আর আগুনের গোড়ায় তাক করার কথা বলুন।",
        ta: "பின்னை இழுப்பது மற்றும் நெருப்பின் அடியில் அடிப்பதைச் சொல்லுங்கள்.",
      },
      expectedKeywords: ["pin", "base", "bottom", "pull", "aim", "पिन", "नीचे", "जड़", "পিন", "গোড়ায়", "নিচে", "பின்", "அடி"],
      sampleGoodAnswer: {
        en: "Pull the pin, aim at the base of the fire, squeeze the handle and sweep side to side.",
        hi: "पिन खींचकर आग की जड़ पर निशाना लगाऊँगा, हैंडल दबाकर दाएं-बाएं घुमाऊँगा।",
        bn: "পিন টেনে আগুনের গোড়ায় তাক করে হ্যান্ডেল চেপে ঘোরাব।",
        ta: "பின்னை இழுத்து நெருப்பின் அடியில் குறி வைத்து அழுத்தி அணைப்பேன்.",
      },
    },
  },
  {
    id: "ppe-basics",
    category: "safety",
    title: {
      en: "PPE Gear Check (Line B)",
      hi: "सुरक्षा गियर (PPE) की जांच",
      bn: "সুরক্ষা সরঞ্জাম (PPE) পরীক্ষা",
      ta: "பாதுகாப்பு உபகரணங்கள் (PPE)",
    },
    subtitle: {
      en: "Helmet, goggles, cut-resistant gloves & vest before starting shift",
      hi: "शिफ्ट शुरू करने से पहले हेलमेट, चश्मा, दस्ताने और जैकेट पहनना",
      bn: "শিফট শুরুর আগে হেলমেট, চশমা, গ্লাভস ও ভেস্ট পরা",
      ta: "வேலை தொடங்கும் முன் ஹெல்மெட், கண்ணாடி, கையுறை அணிவது",
    },
    durationLabel: "1.5 min",
    pointsReward: 15,
    imagePath: IMG_PPE,
    iconName: "HardHat",
    hasExplainerVideo: false,
    steps: [
      {
        id: "p1-s1",
        title: {
          en: "4 Must-Have Gear Items on Line B",
          hi: "लाइन B पर 4 ज़रूरी सुरक्षा सामान",
          bn: "লাইন B-তে ৪টি জরুরি সুরক্ষা সরঞ্জাম",
          ta: "லைன் B-ல் 4 கட்டாய பாதுகாப்பு பொருட்கள்",
        },
        body: {
          en: "Always wear: 1) Yellow hard hat with chin strap, 2) Clear safety goggles, 3) Cut-resistant gloves, 4) High-visibility orange vest.",
          hi: "हमेशा पहनें: 1) पट्टी वाला पीला हेलमेट, 2) साफ़ सुरक्षा चश्मा, 3) कट-प्रूफ दस्ताने, 4) चमकदार नारंगी जैकेट।",
          bn: "সবসময় পরুন: ১) হলুদ হেলমেট, ২) সুরক্ষা চশমা, ৩) কাট-প্রুফ গ্লাভস, ৪) কমলা ভেস্ট।",
          ta: "எப்போதும் அணியவும்: 1) மஞ்சள் ஹெல்மெட், 2) பாதுகாப்பு கண்ணாடி, 3) கையுறை, 4) ஆரஞ்சு உடை.",
        },
        spokenText: {
          en: "Before entering Line B, check four items: hard hat, safety goggles, gloves, and high-visibility vest.",
          hi: "लाइन B पर जाने से पहले चार चीज़ें पहनें: हेलमेट, चश्मा, दस्ताने और नारंगी जैकेट।",
          bn: "লাইন B-তে ঢোকার আগে ৪টি জিনিস পরুন: হেলমেট, চশমা, গ্লাভস আর ভেস্ট।",
          ta: "லைன் B-க்குள் நுழையும் முன் ஹெல்மெட், கண்ணாடி, கையுறை, ஆரஞ்சு உடை அணியுங்கள்.",
        },
        visualType: "image",
        imagePath: IMG_PPE,
        iconName: "HardHat",
        highlightColor: "amber",
      },
    ],
    quiz: {
      question: {
        en: "If your safety goggles have a big crack, what should you do?",
        hi: "अगर आपके सुरक्षा चश्मे का शीशा टूट जाए, तो क्या करें?",
        bn: "যদি আপনার সুরক্ষা চশমা ভেঙে যায়, তাহলে কী করবেন?",
        ta: "உங்கள் பாதுகாப்பு கண்ணாடி உடைந்தால் என்ன செய்ய வேண்டும்?",
      },
      options: [
        {
          id: "a",
          label: {
            en: "Work without goggles for today",
            hi: "आज बिना चश्मे के काम चला लें",
            bn: "আজ চশমা ছাড়াই কাজ করি",
            ta: "இன்று கண்ணாடி இல்லாமல் வேலை செய்யலாம்",
          },
          iconName: "EyeOff",
        },
        {
          id: "b",
          label: {
            en: "Ask supervisor for a free replacement right away",
            hi: "तुरंत स्टोर/सुपरवाइज़र से मुफ्त नया चश्मा लें",
            bn: "তখনই সুপারভাইজারের থেকে বিনামূল্যে নতুন চশমা নিন",
            ta: "உடனே மேற்பார்வையாளரிடம் இலவச புதிய கண்ணாடி வாங்கவும்",
          },
          iconName: "ShieldCheck",
        },
      ],
      correctOptionId: "b",
      adaptiveExplanation: {
        en: "Replacement PPE is always 100% free at Aditya Industries—your eyes cannot be replaced. Never work with broken goggles.",
        hi: "कंपनी में नया चश्मा या दस्ताने बिल्कुल मुफ्त मिलते हैं। आँखों की सुरक्षा सबसे ज़रूरी है।",
        bn: "নতুন চশমা ও গ্লাভস কারখানায় সম্পূর্ণ বিনামূল্যে দেওয়া হয়। চোখের সুরক্ষার সাথে আপস করবেন না।",
        ta: "புதிய கண்ணாடி தொழிற்சாலையில் முற்றிலும் இலவசம். கண்களின் பாதுகாப்பு மிக முக்கியம்.",
      },
      simplerCheckQuestion: {
        en: "Are replacement safety goggles free from the supervisor store?",
        hi: "क्या टूटे हुए चश्मे के बदले नया चश्मा मुफ्त मिलता है?",
        bn: "ভাঙা চশমার বদলে কি বিনামূল্যে নতুন চশমা পাওয়া যায়?",
        ta: "உடைந்த கண்ணாடிக்குப் பதிலாக இலவசமாகப் புதியது கிடைக்குமா?",
      },
      simplerCorrectYes: true,
    },
    teachBack: {
      prompt: {
        en: "Teach me back: Name at least two PPE items you wear before stepping onto Line B.",
        hi: "मुझे बताएं: लाइन B पर जाने से पहले आप कौन-सी दो सुरक्षा चीज़ें पहनते हैं?",
        bn: "আমাকে বলুন: লাইন B-তে যাওয়ার আগে আপনি কোন দুটি সুরক্ষা সরঞ্জাম পরেন?",
        ta: "எனக்குச் சொல்லுங்கள்: லைன் B-க்கு செல்லும் முன் அணியும் இரண்டு பாதுகாப்பு பொருட்களைக் கூறுங்கள்.",
      },
      hint: {
        en: "Say helmet, goggles, gloves, or vest.",
        hi: "हेलमेट, चश्मा, दस्ताने या जैकेट का नाम लें।",
        bn: "হেলমেট, চশমা, গ্লাভস বা ভেস্ট বলুন।",
        ta: "ஹெல்மெட், கண்ணாடி, கையுறை அல்லது உடை என்று சொல்லுங்கள்.",
      },
      expectedKeywords: ["helmet", "goggles", "gloves", "vest", "हेलमेट", "चश्मा", "दस्ताने", "হেলমেট", "চশমা", "গ্লাভস", "ஹெல்மெட்", "கண்ணாடி", "கையுறை"],
      sampleGoodAnswer: {
        en: "I wear my yellow helmet, clear goggles, gloves and orange vest.",
        hi: "मैं पीला हेलमेट, चश्मा, दस्ताने और नारंगी जैकेट पहनता हूँ।",
        bn: "আমি হলুদ হেলমেট, চশমা, গ্লাভস এবং কমলা ভেস্ট পরি।",
        ta: "நான் மஞ்சள் ஹெல்மெட், கண்ணாடி, கையுறை மற்றும் ஆரஞ்சு உடை அணிகிறேன்.",
      },
    },
  },
  {
    id: "chemical-safety",
    category: "safety",
    title: {
      en: "Chemical Drums & Spill Safety",
      hi: "केमिकल ड्रम और छलकने से सुरक्षा",
      bn: "রাসায়নিক ড্রাম ও ছলকে পড়া থেকে সুরক্ষা",
      ta: "ரசாயன டிரம் & பாதுகாப்பு",
    },
    subtitle: {
      en: "Reading diamond hazard labels, nitrile gloves & eye-wash stations",
      hi: "ड्रम पर लाल/पीले निशान पहचानना और आंखों में छींटा पड़ने पर मदद",
      bn: "ড্রামের বিপদ চিহ্ন চেনা ও চোখে লাগলে করণীয়",
      ta: "அபாய குறியீடுகளைப் படிப்பது & கண் கழுவும் முறை",
    },
    durationLabel: "2 min",
    pointsReward: 20,
    imagePath: IMG_CHEMICAL,
    iconName: "FlaskConical",
    hasExplainerVideo: false,
    steps: [
      {
        id: "c1-s1",
        title: {
          en: "Check the Diamond Label & Wear Nitrile Gloves",
          hi: "डायमंड निशान देखें और नीले नाइट्राइल दस्ताने पहनें",
          bn: "ডায়মন্ড চিহ্ন দেখুন ও নীল নাইট্রাইল গ্লাভস পরুন",
          ta: "அபாய குறியீட்டைப் பார்த்து நீல கையுறை அணியுங்கள்",
        },
        body: {
          en: "Red diamond = Fire risk. Corrosive symbol = Burns skin. Always wear splash goggles and blue nitrile gloves.",
          hi: "लाल निशान = आग का खतरा। तेज़ाब निशान = त्वचा जल सकती है। हमेशा नीले दस्ताने और बंद चश्मा पहनें।",
          bn: "লাল চিহ্ন = আগুনের ঝুঁকি। অ্যাসিড চিহ্ন = ত্বক পুড়তে পারে। সবসময় নীল গ্লাভস ও চশমা পরুন।",
          ta: "சிவப்பு குறியீடு = தீ ஆபத்து. தோல் எரிச்சல் குறியீடு இருந்தால் நீல கையுறை, கண்ணாடி அணியுங்கள்.",
        },
        spokenText: {
          en: "Before opening any chemical drum, wear blue nitrile gloves and splash goggles.",
          hi: "कोई भी केमिकल ड्रम खोलने से पहले नीले दस्ताने और बंद सुरक्षा चश्मा पहनें।",
          bn: "যেকোনো কেমিক্যাল ড্রাম খোলার আগে নীল গ্লাভস ও সুরক্ষা চশমা পরুন।",
          ta: "ரசாயன டிரம்மை திறக்கும் முன் நீல கையுறை மற்றும் கண்ணாடி அணியுங்கள்.",
        },
        visualType: "image",
        imagePath: IMG_CHEMICAL,
        iconName: "FlaskConical",
        highlightColor: "blue",
      },
    ],
    quiz: {
      question: {
        en: "If solvent splashes into a worker's eye, what should they do immediately?",
        hi: "अगर किसी की आँख में केमिकल चला जाए, तो तुरंत क्या करना चाहिए?",
        bn: "কারো চোখে রাসায়নিক ছিটে গেলে সাথে সাথে কী করতে হবে?",
        ta: "கண்ணில் ரசாயனம் பட்டால் உடனடியாக என்ன செய்ய வேண்டும்?",
      },
      options: [
        {
          id: "a",
          label: {
            en: "Rub the eye with a cloth",
            hi: "कपड़े से आँख रगड़ें",
            bn: "কাপড় দিয়ে চোখ ঘষা",
            ta: "துணியால் கண்ணைத் தேய்ப்பது",
          },
          iconName: "AlertTriangle",
        },
        {
          id: "b",
          label: {
            en: "Wash under clean running water at Eye-Wash station for 15 minutes",
            hi: "आई-वॉश नल पर 15 मिनट तक साफ़ पानी से आँख धोएं",
            bn: "আই-ওয়াশ স্টেশনে ১৫ মিনিট পরিষ্কার জলে চোখ ধোয়া",
            ta: "கண் கழுவும் இடத்தில் 15 நிமிடம் சுத்தமான நீரில் கழுவுவது",
          },
          iconName: "Droplets",
        },
      ],
      correctOptionId: "b",
      adaptiveExplanation: {
        en: "Rubbing scratches the eye and pushes chemical deeper. Flushing with running water for 15 minutes washes the chemical out safely.",
        hi: "आँख रगड़ने से केमिकल अंदर फैलता है। लगातार साफ़ पानी से 15 मिनट धोने से केमिकल बाहर निकल जाता है।",
        bn: "চোখ ঘষলে রাসায়নিক আরও ক্ষতি করে। ১৫ মিনিট পরিষ্কার জলে ধুলে চোখ নিরাপদ থাকে।",
        ta: "கண்ணைத் தேய்த்தால் காயம் அதிகமாகும். 15 நிமிடம் ஓடும் நீரில் கழுவுவது பாதுகாப்பானது.",
      },
      simplerCheckQuestion: {
        en: "Should you wash with clean water for 15 minutes instead of rubbing your eye?",
        hi: "क्या आँख रगड़ने के बजाय 15 मिनट तक साफ़ पानी से धोना चाहिए?",
        bn: "চোখ না ঘষে কি ১৫ মিনিট পরিষ্কার জলে ধোয়া উচিত?",
        ta: "கண்ணைத் தேய்க்காமல் 15 நிமிடம் சுத்தமான நீரில் கழுவ வேண்டுமா?",
      },
      simplerCorrectYes: true,
    },
    teachBack: {
      prompt: {
        en: "Teach me back: What two things do you check or wear before opening a blue solvent drum?",
        hi: "अब मुझे बताएं: नीला केमिकल ड्रम खोलने से पहले आप क्या पहनते या देखते हैं?",
        bn: "আমাকে বলুন: নীল কেমিক্যাল ড্রাম খোলার আগে আপনি কী পরেন ও কী দেখেন?",
        ta: "சொல்லுங்கள்: நீல ரசாயன டிரம் திறக்கும் முன் என்ன அணிவீர்கள்?",
      },
      hint: {
        en: "Mention gloves, goggles, or hazard diamond label.",
        hi: "नीले दस्ताने, चश्मा या खतरे का निशान बताएं।",
        bn: "গ্লাভস, চশমা বা বিপদ চিহ্ন বলুন।",
        ta: "கையுறை, கண்ணாடி அல்லது அபாய குறியீட்டைச் சொல்லுங்கள்.",
      },
      expectedKeywords: ["gloves", "goggles", "label", "water", "दस्ताने", "चश्मा", "निशान", "গ্লাভস", "চশমা", "চিহ্ন", "கையுறை", "கண்ணாடி"],
      sampleGoodAnswer: {
        en: "I check the diamond hazard label and wear blue nitrile gloves and splash goggles.",
        hi: "मैं खतरे का निशान देखता हूँ और नीले दस्ताने तथा बंद चश्मा पहनता हूँ।",
        bn: "আমি বিপদ চিহ্ন দেখি এবং নীল গ্লাভস ও চশমা পরি।",
        ta: "அபாய குறியீட்டைப் பார்த்து நீல கையுறை மற்றும் கண்ணாடி அணிவேன்.",
      },
    },
  },
  {
    id: "payslip-salary",
    category: "hr",
    title: {
      en: "Reading Your Payslip & PF",
      hi: "अपनी सैलरी पर्ची और PF को समझें",
      bn: "আপনার বেতনের হিসাব ও PF বুঝুন",
      ta: "சம்பள சீட்டு & PF புரிதல்",
    },
    subtitle: {
      en: "Understand gross pay, overtime double rate, PF savings & ESI medical cover",
      hi: "ओवरटाइम, बोनस, PF बचत और ESI मुफ्त इलाज का पूरा मतलब",
      bn: "ওভারটাইম, বোনাস, PF সঞ্চয় ও ESI চিকিৎসার সহজ হিসাব",
      ta: "ஓவர்டைம், போனஸ், PF சேமிப்பு மற்றும் ESI மருத்துவ காப்பீடு",
    },
    durationLabel: "2 min",
    pointsReward: 20,
    imagePath: IMG_PAYSLIP,
    iconName: "IndianRupee",
    hasExplainerVideo: true,
    videoFrames: [
      {
        caption: {
          en: "Part 1: Gross Earnings = Basic (₹14,500) + HRA (₹2,200) + Overtime (₹2,100) + Bonus (₹1,000) = ₹19,800.",
          hi: "भाग 1: कुल कमाई = मूल वेतन ₹14,500 + HRA ₹2,200 + ओवरटाइम ₹2,100 + बोनस ₹1,000 = ₹19,800.",
          bn: "অংশ ১: মোট আয় = বেসিক ₹১৪,৫০০ + HRA ₹২,২০০ + ওভারটাইম ₹২,১০০ + বোনাস ₹১,০০০ = ₹১৯,৮০০।",
          ta: "பகுதி 1: மொத்த வருமானம் = அடிப்படை ₹14,500 + HRA ₹2,200 + ஓவர்டைம் ₹2,100 + போனஸ் ₹1,000 = ₹19,800.",
        },
        visualTag: "GROSS_EARNINGS",
      },
      {
        caption: {
          en: "Part 2: PF (₹1,150) is YOUR savings. Factory matches ₹1,150 extra so ₹2,300 goes into your EPF account!",
          hi: "भाग 2: PF (₹1,150) आपकी बचत है। कंपनी ₹1,150 और मिलाती है, यानी कुल ₹2,300 आपके खाते में!",
          bn: "অংশ ২: PF (₹১,১৫০) আপনারই সঞ্চয়। কোম্পানি আরও ₹১,১৫০ দেয়, মোট ₹২,৩০০ আপনার ফান্ডে জমা হয়!",
          ta: "பகுதி 2: PF (₹1,150) உங்கள் சேமிப்பு. நிறுவனமும் ₹1,150 சேர்ப்பதால் மொத்தம் ₹2,300 உங்கள் கணக்கில்!",
        },
        visualTag: "PF_SAVINGS",
      },
      {
        caption: {
          en: "Part 3: Net Take-Home = ₹19,800 - ₹1,350 = ₹18,450 directly in your bank on the 5th.",
          hi: "भाग 3: आपके बैंक खाते में 5 तारीख को सीधे ₹18,450 आते हैं।",
          bn: "অংশ ৩: প্রতি মাসের ৫ তারিখে সরাসরি আপনার ব্যাংকে ₹১৮,৪৫০ জমা হয়।",
          ta: "பகுதி 3: மாதத்தின் 5-ம் தேதி நேரடியாக உங்கள் வங்கியில் ₹18,450 வரும்.",
        },
        visualTag: "NET_PAY",
      },
    ],
    steps: [
      {
        id: "hr1-s1",
        title: {
          en: "PF Is Savings, Not a Penalty",
          hi: "PF कोई जुर्माना नहीं, आपकी दोगुनी बचत है",
          bn: "PF কোনো জরিমানা নয়, আপনার দ্বিগুণ সঞ্চয়",
          ta: "PF என்பது அபராதம் அல்ல, இரட்டிப்பு சேமிப்பு",
        },
        body: {
          en: "Every month ₹1,150 from your pay plus ₹1,150 from Aditya Industries is saved in your EPF account with interest.",
          hi: "हर महीने आपकी सैलरी से ₹1,150 और कंपनी की तरफ से ₹1,150 आपके सरकारी PF खाते में जुड़ते हैं।",
          bn: "প্রতি মাসে আপনার ₹১,১৫০ এবং কোম্পানির ₹১,১৫০ একসাথে আপনার সরকারি PF অ্যাকাউন্টে জমা হয়।",
          ta: "ஒவ்வொரு மாதமும் உங்கள் ₹1,150 உடன் நிறுவனத்தின் ₹1,150 சேர்ந்து உங்கள் அரசு PF கணக்கில் சேரும்.",
        },
        spokenText: {
          en: "Your PF deduction of 1,150 rupees is your savings, and the factory adds another 1,150 rupees for you.",
          hi: "आपकी सैलरी से कटने वाला 1,150 रुपये PF आपकी बचत है, और कंपनी इसमें 1,150 रुपये और मिलाती है।",
          bn: "আপনার বেতন থেকে কাটা ১,১৫০ টাকা PF আপনার নিজের সঞ্চয়, আর কারখানা এতে আরও ১,১৫০ টাকা যোগ করে।",
          ta: "உங்கள் சம்பளத்தில் பிடிக்கப்படும் 1,150 ரூபாய் PF உங்கள் சேமிப்பு. நிறுவனம் மேலும் 1,150 ரூபாய் சேர்க்கிறது.",
        },
        visualType: "diagram",
        iconName: "PiggyBank",
        highlightColor: "emerald",
      },
    ],
    quiz: {
      question: {
        en: "When ₹1,150 is deducted for PF on your payslip, what happens to that money?",
        hi: "सैलरी पर्ची में ₹1,150 PF कटने पर उस पैसे का क्या होता है?",
        bn: "বেতনের কাগজে ₹১,১৫০ PF কাটা হলে সেই টাকার কী হয়?",
        ta: "சம்பள சீட்டில் ₹1,150 PF பிடிக்கப்பட்டால் அந்தப் பணம் என்னவாகும்?",
      },
      options: [
        {
          id: "a",
          label: {
            en: "The factory keeps it as a fee",
            hi: "कंपनी इसे फीस के रूप में रख लेती है",
            bn: "কারখানা এটি ফি হিসেবে রেখে দেয়",
            ta: "நிறுவனம் கட்டணமாக வைத்துக் கொள்ளும்",
          },
          iconName: "XCircle",
        },
        {
          id: "b",
          label: {
            en: "It goes into your own EPF savings + factory adds ₹1,150 more",
            hi: "यह आपके अपने PF खाते में बचत बनता है और कंपनी ₹1,150 और जोड़ती है",
            bn: "এটি আপনার নিজস্ব PF অ্যাকাউন্টে জমা হয় এবং কোম্পানি আরও ₹১,১৫০ দেয়",
            ta: "உங்கள் PF கணக்கில் சேமிக்கப்படும் + நிறுவனம் ₹1,150 கூடுதலாக சேர்க்கும்",
          },
          iconName: "PiggyBank",
        },
      ],
      correctOptionId: "b",
      adaptiveExplanation: {
        en: "Think of PF like a locked piggy bank with your name on it. You put ₹1,150 in, and the factory drops another ₹1,150 inside every month!",
        hi: "PF को अपने नाम की गुल्लक समझें: आप हर महीने ₹1,150 डालते हैं और कंपनी भी अपनी तरफ से ₹1,150 उसी गुल्लक में डालती है।",
        bn: "PF হলো আপনার নামের একটি মাটির ভাঁড়। আপনি মাসে ₹১,১৫০ রাখেন আর কোম্পানিও আরও ₹১,১৫০ তাতে দিয়ে দেয়!",
        ta: "PF என்பது உங்கள் பெயரில் உள்ள உண்டியல் போல. நீங்கள் ₹1,150 போட்டால், நிறுவனமும் ₹1,150 அதில் சேர்க்கும்!",
      },
      simplerCheckQuestion: {
        en: "Quick check: Does the factory add matching money into your PF savings account?",
        hi: "आसान सवाल: क्या कंपनी आपके PF खाते में अपनी तरफ से भी पैसा जोड़ती है?",
        bn: "সহজ প্রশ্ন: কোম্পানি কি আপনার PF অ্যাকাউন্টে সমপরিমাণ টাকা যোগ করে?",
        ta: "எளிய கேள்வி: நிறுவனம் உங்கள் PF கணக்கில் கூடுதல் பணம் சேர்க்கிறதா?",
      },
      simplerCorrectYes: true,
    },
    teachBack: {
      prompt: {
        en: "Teach me back: Why is ₹1,150 deducted as PF, and who gets that money?",
        hi: "अब मुझे बताएं: आपकी सैलरी से ₹1,150 PF क्यों कटता है और यह पैसा किसे मिलता है?",
        bn: "আমাকে বুঝিয়ে বলুন: ₹১,১৫০ PF কেন কাটা হয় এবং সেই টাকা কে পায়?",
        ta: "சொல்லுங்கள்: ₹1,150 PF ஏன் பிடிக்கப்படுகிறது, அந்தப் பணம் யாருக்குச் சேரும்?",
      },
      hint: {
        en: "Explain that it is your savings and the company matches it.",
        hi: "बताएं कि यह आपकी बचत है और कंपनी इसमें बराबर पैसा जोड़ती है।",
        bn: "বলুন যে এটি আপনার সঞ্চয় এবং কোম্পানি আরও টাকা যোগ করে।",
        ta: "இது உங்கள் சேமிப்பு மற்றும் நிறுவனம் கூடுதலாக சேர்க்கிறது என்று சொல்லுங்கள்.",
      },
      expectedKeywords: ["saving", "savings", "mine", "epf", "pf", "company", "match", "बचत", "मेरा", "खाते", "कंपनी", "সঞ্চয়", "আমার", "কোম্পানি", "சேமிப்பு", "என்", "நிறுவனம்"],
      sampleGoodAnswer: {
        en: "PF is my own savings and the factory adds matching money into my EPF account.",
        hi: "PF मेरी खुद की बचत है और कंपनी भी इसमें बराबर पैसा मेरे खाते में जोड़ती है।",
        bn: "PF আমার নিজের সঞ্চয় এবং কোম্পানিও সমান টাকা আমার অ্যাকাউন্টে দেয়।",
        ta: "PF என்னுடைய சேமிப்பு, நிறுவனமும் சமமான தொகையை சேர்க்கிறது.",
      },
    },
  },
  {
    id: "leave-overtime",
    category: "hr",
    title: {
      en: "Leave Request & Overtime Rules",
      hi: "छुट्टी और ओवरटाइम के नियम",
      bn: "ছুটি ও ওভারটাইমের নিয়ম",
      ta: "விடுப்பு & ஓவர்டைம் விதிகள்",
    },
    subtitle: {
      en: "How paid leave works and how extra hours are counted fairly",
      hi: "पेड लीव कैसे लें और ओवरटाइम घंटे कैसे गिने जाते हैं",
      bn: "পেইড লিভ কীভাবে নেবেন এবং ওভারটাইম ঘণ্টা কীভাবে গোনা হয়",
      ta: "சம்பளத்துடன் கூடிய விடுப்பு மற்றும் ஓவர்டைம் கணக்கீடு",
    },
    durationLabel: "1.5 min",
    pointsReward: 15,
    iconName: "CalendarCheck",
    hasExplainerVideo: false,
    steps: [
      {
        id: "hr2-s1",
        title: {
          en: "1.5 Paid Leaves Every Month + Double Overtime",
          hi: "हर महीने 1.5 पेड छुट्टी और दोगुना ओवरटाइम रेट",
          bn: "প্রতি মাসে ১.৫ দিন পেইড ছুটি ও দ্বিগুণ ওভারটাইম",
          ta: "மாதம் 1.5 சம்பள விடுப்பு + இரட்டிப்பு ஓவர்டைம்",
        },
        body: {
          en: "Inform your supervisor 1 day before taking leave so attendance bonus stays safe. Overtime is paid at ₹150/hr.",
          hi: "छुट्टी लेने से 1 दिन पहले सुपरवाइज़र को बताएं ताकि बोनस न कटे। ओवरटाइम ₹150 प्रति घंटे की दर से मिलता है।",
          bn: "ছুটি নেওয়ার ১ দিন আগে সুপারভাইজারকে জানান যাতে বোনাস নিরাপদ থাকে। ওভারটাইম ঘণ্টায় ₹১৫০।",
          ta: "விடுப்பு எடுப்பதற்கு 1 நாள் முன் தெரிவிக்கவும். ஓவர்டைம் மணிக்கு ₹150 வழங்கப்படும்.",
        },
        spokenText: {
          en: "Tell your supervisor one day before taking paid leave, and check your overtime hours at 150 rupees per hour.",
          hi: "छुट्टी से एक दिन पहले सुपरवाइज़र को जरूर बताएं। ओवरटाइम के 150 रुपये प्रति घंटे मिलते हैं।",
          bn: "ছুটি নেওয়ার এক দিন আগে সুপারভাইজারকে জানান। ওভারটাইমের জন্য ঘণ্টায় ১৫০ টাকা পাবেন।",
          ta: "விடுப்பு எடுப்பதற்கு ஒரு நாள் முன் மேற்பார்வையாளரிடம் சொல்லுங்கள். ஓவர்டைம் மணிக்கு 150 ரூபாய்.",
        },
        visualType: "diagram",
        iconName: "CalendarCheck",
        highlightColor: "blue",
      },
    ],
    quiz: {
      question: {
        en: "If you need leave tomorrow for a family errand, when should you tell your supervisor?",
        hi: "अगर कल ज़रूरी काम से छुट्टी चाहिए, तो सुपरवाइज़र को कब बताना चाहिए?",
        bn: "কাল জরুরি কাজের জন্য ছুটি লাগলে সুপারভাইজারকে কখন জানাবেন?",
        ta: "நாளை விடுப்பு தேவைப்பட்டால் எப்போது மேற்பார்வையாளரிடம் சொல்ல வேண்டும்?",
      },
      options: [
        {
          id: "a",
          label: {
            en: "At least 1 day before (today)",
            hi: "कम से कम 1 दिन पहले (आज ही)",
            bn: "অন্তত ১ দিন আগে (আজই)",
            ta: "குறைந்தது 1 நாள் முன்பே (இன்றே)",
          },
          iconName: "CheckCircle2",
        },
        {
          id: "b",
          label: {
            en: "Do not inform anyone and stay home",
            hi: "बिना बताए घर रुक जाएं",
            bn: "কাউকে না জানিয়ে বাড়িতে থাকুন",
            ta: "யாருக்கும் சொல்லாமல் வீட்டில் இருப்பது",
          },
          iconName: "XCircle",
        },
      ],
      correctOptionId: "a",
      adaptiveExplanation: {
        en: "Staying absent without telling marks it as 'uninformed absence' and cuts your ₹1,000 bonus. A quick message 1 day early protects both your pay and bonus.",
        hi: "बिना बताए छुट्टी करने से ₹1,000 का समय बोनस कट सकता है। एक दिन पहले बताने से सैलरी और बोनस दोनों सुरक्षित रहते हैं।",
        bn: "না জানিয়ে অনুপস্থিত থাকলে ₹১,০০০ বোনাস কাটা যেতে পারে। ১ দিন আগে জানালে বেতন ও বোনাস দুটোই সুরক্ষিত থাকে।",
        ta: "சொல்லாமல் விடுப்பு எடுத்தால் ₹1,000 போனஸ் குறையும். 1 நாள் முன் சொன்னால் சம்பளம், போனஸ் இரண்டும் பாதுகாப்பாகும்.",
      },
      simplerCheckQuestion: {
        en: "Does informing 1 day early protect your ₹1,000 punctuality bonus?",
        hi: "क्या 1 दिन पहले छुट्टी बताने से आपका ₹1,000 बोनस सुरक्षित रहता है?",
        bn: "১ দিন আগে জানালে কি আপনার ₹১,০০০ বোনাস সুরক্ষিত থাকে?",
        ta: "1 நாள் முன் தெரிவித்தால் உங்கள் ₹1,000 போனஸ் பாதுகாக்கப்படுமா?",
      },
      simplerCorrectYes: true,
    },
    teachBack: {
      prompt: {
        en: "Teach me back: How much do you earn per hour for overtime, and when do you inform for leave?",
        hi: "मुझे बताएं: ओवरटाइम का प्रति घंटा रेट क्या है और छुट्टी कब बतानी चाहिए?",
        bn: "আমাকে বলুন: ওভারটাইমে ঘণ্টায় কত টাকা পান এবং ছুটি কখন জানাবেন?",
        ta: "சொல்லுங்கள்: ஓவர்டைம் ஒரு மணிக்கு எவ்வளவு, விடுப்பு எப்போது தெரிவிக்க வேண்டும்?",
      },
      hint: {
        en: "Say ₹150 per hour and 1 day before leave.",
        hi: "बताएं ₹150 प्रति घंटा और छुट्टी से 1 दिन पहले।",
        bn: "বলুন ঘণ্টায় ₹১৫০ এবং ১ দিন আগে।",
        ta: "மணிக்கு ₹150 மற்றும் 1 நாள் முன் என்று சொல்லுங்கள்.",
      },
      expectedKeywords: ["150", "day", "before", "one", "1", "पहले", "दिन", "आगे", "आग", "আগে", "দিন", "நாள்", "முன்"],
      sampleGoodAnswer: {
        en: "Overtime pays ₹150 per hour and I inform my supervisor 1 day before taking leave.",
        hi: "ओवरटाइम ₹150 प्रति घंटे मिलता है और छुट्टी से 1 दिन पहले सुपरवाइज़र को बताते हैं।",
        bn: "ওভারটাইমে ঘণ্টায় ₹১৫০ পাওয়া যায় আর ছুটির ১ দিন আগে জানাতে হয়।",
        ta: "ஓவர்டைம் மணிக்கு ₹150 கிடைக்கும், விடுப்புக்கு 1 நாள் முன் தெரிவிக்க வேண்டும்.",
      },
    },
  },
];

export const VISUAL_LIBRARY: VisualLibraryItem[] = [
  {
    id: "lib-helmet",
    category: "PPE",
    title: { en: "Safety Hard Hat", hi: "सुरक्षा हेलमेट", bn: "সুরক্ষা হেলমেট", ta: "பாதுகாப்பு ஹெல்மெட்" },
    shortRule: {
      en: "Protects head from falling tools. Always fasten chin strap.",
      hi: "गिरने वाले औज़ारों से सिर बचाता है। पट्टी हमेशा बांधें।",
      bn: "পড়ে যাওয়া জিনিস থেকে মাথা বাঁচায়। চিন-স্ট্র্যাপ লাগিয়ে রাখুন।",
      ta: "தலையைக் காக்கும். எப்போதும் ஸ்ட்ராப் போட்டு அணியவும்.",
    },
    audioScript: {
      en: "Hard hat: Wear this with the chin strap tightened inside Assembly Line B at all times.",
      hi: "सुरक्षा हेलमेट: लाइन B के अंदर हमेशा पट्टी कसकर हेलमेट पहनें।",
      bn: "হেলমেট: লাইন B-তে সবসময় ফিতে আটকে হেলমেট পরে থাকুন।",
      ta: "ஹெல்மெட்: லைன் B-ல் எப்போதும் பட்டை கட்டி ஹெல்மெட் அணியவும்.",
    },
    imagePath: IMG_PPE,
    iconName: "HardHat",
    hasVideo: false,
    linkedModuleId: "ppe-basics",
  },
  {
    id: "lib-lockout",
    category: "Machine",
    title: { en: "Power Lockout Padlock", hi: "पावर लॉकआउट स्विच", bn: "পাওয়ার লকআউট তালা", ta: "பவர் லாக்அவுட் பூட்டு" },
    shortRule: {
      en: "Turn switch OFF and lock before clearing any jam.",
      hi: "जाम हटाने से पहले लाल स्विच बंद करके ताला लगाएं।",
      bn: "জ্যাম পরিষ্কারের আগে সুইচ OFF করে তালা দিন।",
      ta: "ஜாம் எடுக்கும் முன் சுவிட்சை OFF செய்து பூட்டுங்கள்.",
    },
    audioScript: {
      en: "Lockout switch: Never open a machine panel while power is ON. Switch to OFF and attach your lock.",
      hi: "पावर लॉकआउट: बिजली चालू रहते पैनल न खोलें। स्विच बंद करके अपना ताला लगाएं।",
      bn: "পাওয়ার লকআউট: বিদ্যুৎ চালু অবস্থায় প্যানেল খুলবেন না। সুইচ বন্ধ করে তালা লাগান।",
      ta: "லாக்அவுட் சுவிட்ச்: பவர் ஆஃப் செய்து பூட்டு போட்ட பின்பே இயந்திரத்தைத் தொடவும்.",
    },
    imagePath: IMG_LOCKOUT,
    iconName: "Lock",
    hasVideo: true,
    videoSteps: [
      { en: "1. Press red Emergency Stop", hi: "1. लाल इमरजेंसी स्टॉप दबाएं", bn: "১. লাল ইমার্জেন্সি স্টপ চাপুন", ta: "1. சிவப்பு ஸ்டாப் பட்டனை அழுத்தவும்" },
      { en: "2. Rotate main isolator to OFF", hi: "2. मेन स्विच को OFF पर घुमाएं", bn: "২. মেইন সুইচ OFF করুন", ta: "2. மெயின் சுவிட்சை OFF செய்யவும்" },
      { en: "3. Put padlock and keep key in pocket", hi: "3. ताला लगाएं और चाबी जेब में रखें", bn: "৩. তালা দিয়ে চাবি পকেটে রাখুন", ta: "3. பூட்டு போட்டு சாவியை பையில் வைக்கவும்" },
    ],
    linkedModuleId: "machine-safety",
  },
  {
    id: "lib-extinguisher",
    category: "Fire",
    title: { en: "ABC Fire Extinguisher", hi: "ABC आग बुझाने वाला सिलेंडर", bn: "ABC ফায়ার এক্সটিংগুইশার", ta: "ABC தீயணைப்பான்" },
    shortRule: {
      en: "Pull pin, Aim at base, Squeeze handle, Sweep side-to-side.",
      hi: "पिन खींचें, जड़ पर निशाना लगाएं, दबाएं और दाएं-बाएं घुमाएं।",
      bn: "পিন টানুন, গোড়ায় তাক করুন, চাপুন ও এপাশ-ওপাশ ঘোরান।",
      ta: "பின் இழு, அடியில் குறி வை, அழுத்து, இருபுறமும் அசை.",
    },
    audioScript: {
      en: "ABC Fire Extinguisher works on wood, oil, and electrical fires. Pull the pin and aim at the base of the fire.",
      hi: "ABC सिलेंडर लकड़ी, तेल और बिजली की आग बुझाता है। पिन खींचें और आग की जड़ पर चलाएं।",
      bn: "ABC সিলিন্ডার কাঠ, তেল ও বৈদ্যুতিক আগুনে কাজ করে। পিন টেনে আগুনের গোড়ায় দিন।",
      ta: "ABC தீயணைப்பான் மரம், எண்ணெய் மற்றும் மின்சார தீயை அணைக்கும். பின்னை இழுத்து அடியில் அடிக்கவும்.",
    },
    imagePath: IMG_FIRE,
    iconName: "Flame",
    hasVideo: true,
    videoSteps: [
      { en: "Pull safety ring pin", hi: "सुरक्षा पिन खींचें", bn: "সেফটি পিন টেনে খুলুন", ta: "சேஃப்டி பின்னை இழுக்கவும்" },
      { en: "Aim nozzle at fire base", hi: "आग की जड़ पर निशाना", bn: "আগুনের গোড়ায় তাক করুন", ta: "நெருப்பின் அடியில் குறி வைக்கவும்" },
      { en: "Squeeze & sweep slowly", hi: "दबाएं और दाएं-बाएं घुमाएं", bn: "চেপে ধরে এপাশ-ওপাশ ঘোরান", ta: "அழுத்தி இருபுறமும் அசைக்கவும்" },
    ],
    linkedModuleId: "fire-safety",
  },
  {
    id: "lib-chemical",
    category: "Chemical",
    title: { en: "Hazard Diamond & Gloves", hi: "केमिकल निशान और दस्ताने", bn: "রাসায়নিক চিহ্ন ও গ্লাভস", ta: "ரசாயன குறியீடு & கையுறை" },
    shortRule: {
      en: "Wear blue nitrile gloves and splash goggles around drums.",
      hi: "ड्रम के पास नीले नाइट्राइल दस्ताने और बंद चश्मा पहनें।",
      bn: "ড্রামের কাছে নীল গ্লাভস এবং সুরক্ষা চশমা পরুন।",
      ta: "டிரம் அருகே நீல கையுறை மற்றும் கண்ணாடி அணியவும்.",
    },
    audioScript: {
      en: "Check the red and white hazard diamonds before handling solvents, and always wear nitrile gloves.",
      hi: "केमिकल ड्रम उठाने से पहले खतरे के निशान देखें और नीले दस्ताने पहनें।",
      bn: "ড্রাম ধরার আগে বিপদ চিহ্ন দেখুন এবং নীল গ্লাভস পরুন।",
      ta: "ரசாயன டிரம் எடுக்கும் முன் அபாய குறியீட்டைப் பார்த்து நீல கையுறை அணியுங்கள்.",
    },
    imagePath: IMG_CHEMICAL,
    iconName: "FlaskConical",
    hasVideo: false,
    linkedModuleId: "chemical-safety",
  },
  {
    id: "lib-goggles",
    category: "PPE",
    title: { en: "Safety Splash Goggles", hi: "सुरक्षा चश्मा", bn: "সুরক্ষা চশমা", ta: "பாதுகாப்பு கண்ணாடி" },
    shortRule: {
      en: "Stops metal sparks and chemical splashes from hitting eyes.",
      hi: "चिंगारी और केमिकल के छींटों से आँखों की रक्षा करता है।",
      bn: "স্ফুলিঙ্গ ও রাসায়নিকের ছিটে থেকে চোখ বাঁচায়।",
      ta: "தீப்பொறி மற்றும் ரசாயனத் துளிகளிலிருந்து கண்களைக் காக்கும்.",
    },
    audioScript: {
      en: "Always keep safety goggles over your eyes, not pushed up on your forehead.",
      hi: "चश्मा हमेशा आँखों पर पहनें, माथे या हेलमेट पर ऊपर न टिकाएं।",
      bn: "চশমা সবসময় চোখে পরুন, কপালে তুলে রাখবেন না।",
      ta: "கண்ணாடியை எப்போதும் கண்களில் அணியுங்கள், நெற்றியில் வைக்காதீர்கள்.",
    },
    imagePath: IMG_GOGGLES_GLOVES,
    iconName: "Glasses",
    hasVideo: false,
    linkedModuleId: "ppe-basics",
  },
  {
    id: "lib-gloves",
    category: "PPE",
    title: { en: "Cut-Resistant Gloves", hi: "कट-प्रूफ दस्ताने", bn: "কাট-প্রুফ গ্লাভস", ta: "வெட்டுத் தடுப்பு கையுறை" },
    shortRule: {
      en: "Wear when handling sheet metal or sharp cartons.",
      hi: "तेज़ किनारों और धातु की चादर छूते समय पहनें।",
      bn: "ধারালো ধাতু বা ভারী বাক্স ধরার সময় পরুন।",
      ta: "கூர்மையான உலோகம் அல்லது பெட்டிகளைத் தொடும்போது அணியவும்.",
    },
    audioScript: {
      en: "Wear grey cut-resistant gloves for sharp metal, and blue nitrile gloves for chemicals.",
      hi: "धारदार सामान के लिए कट-प्रूफ दस्ताने और केमिकल के लिए नीले दस्ताने पहनें।",
      bn: "ধারালো কাজের জন্য কাট-প্রুফ আর রাসায়নিকের জন্য নীল গ্লাভস পরুন।",
      ta: "கூர்மையான பொருட்களுக்கு கட்-ப்ரூஃப் கையுறை, ரசாயனத்திற்கு நீல கையுறை அணியவும்.",
    },
    imagePath: IMG_GOGGLES_GLOVES,
    iconName: "Shield",
    hasVideo: false,
    linkedModuleId: "ppe-basics",
  },
  {
    id: "lib-exit",
    category: "Fire",
    title: { en: "Green Emergency Exit", hi: "आपातकालीन बाहर रास्ता (Exit)", bn: "জরুরি বহির্গমন পথ", ta: "அவசர வெளியேறும் வழி" },
    shortRule: {
      en: "Walk calmly—never run or use lifts—to Assembly Point B.",
      hi: "शांति से चलकर बाहर ग्राउंड B पर इकट्ठा हों। लिफ्ट का उपयोग न करें।",
      bn: "শান্তভাবে হেঁটে অ্যাসেম্বলি পয়েন্ট B-তে যান। লিফট ব্যবহার করবেন না।",
      ta: "பதறாமல் நடந்து அசெம்பிளி பாயிண்ட் B-க்குச் செல்லவும். லிஃப்ட் வேண்டாம்.",
    },
    audioScript: {
      en: "If the siren rings, leave bags behind, never use elevators, and walk out the nearest green Exit door.",
      hi: "सायरन बजने पर बैग छोड़कर, बिना लिफ्ट का उपयोग किए सबसे पास के हरे EXIT दरवाज़े से बाहर जाएं।",
      bn: "সাইরেন বাজলে ব্যাগ ফেলে রেখে, লিফট ছাড়াই কাছের সবুজ EXIT দরজা দিয়ে বেরিয়ে যান।",
      ta: "சைரன் ஒலித்தால் லிஃப்ட் பயன்படுத்தாமல் அருகிலுள்ள பச்சை EXIT கதவு வழியே வெளியேறவும்.",
    },
    imagePath: IMG_FIRST_AID,
    iconName: "DoorOpen",
    hasVideo: false,
    linkedModuleId: "fire-safety",
  },
  {
    id: "lib-eyewash",
    category: "Chemical",
    title: { en: "Eye-Wash Station", hi: "आँख धोने का नल (Eye-Wash)", bn: "চোখ ধোয়ার স্টেশন", ta: "கண் கழுவும் நிலையம்" },
    shortRule: {
      en: "Flush eyes for 15 full minutes if chemical splashes.",
      hi: "केमिकल जाने पर 15 मिनट लगातार पानी से आँख धोएं।",
      bn: "রাসায়নিক লাগলে টানা ১৫ মিনিট পরিষ্কার জলে চোখ ধুয়ে নিন।",
      ta: "ரசாயனம் பட்டால் 15 நிமிடம் தொடர்ந்து கண்களைக் கழுவவும்.",
    },
    audioScript: {
      en: "Push the green paddle at the Eye-Wash station and keep your eyelids open in clean water for 15 minutes.",
      hi: "आई-वॉश का हरा लीवर दबाएं और 15 मिनट तक पलकें खोलकर आँख धोएं।",
      bn: "আই-ওয়াশের সবুজ লিভার চেপে ১৫ মিনিট চোখ খুলে জল দিন।",
      ta: "பச்சை பட்டனை அழுத்தி 15 நிமிடம் கண்களைத் திறந்து சுத்தமான நீரில் கழுவுங்கள்.",
    },
    iconName: "Droplets",
    hasVideo: false,
    linkedModuleId: "chemical-safety",
  },
  {
    id: "lib-payslip",
    category: "HR & Pay",
    title: { en: "Payslip & PF Breakdown", hi: "सैलरी पर्ची और PF", bn: "বেতনের কাগজ ও PF", ta: "சம்பள சீட்டு & PF" },
    shortRule: {
      en: "PF ₹1,150 is matched 100% by the factory into your savings.",
      hi: "आपका ₹1,150 PF बचत है और कंपनी ₹1,150 और मिलाती है।",
      bn: "আপনার ₹১,১৫০ PF-এর সাথে কোম্পানি আরও ₹১,১৫০ যোগ করে।",
      ta: "உங்கள் ₹1,150 PF உடன் நிறுவனமும் ₹1,150 சேர்க்கிறது.",
    },
    audioScript: {
      en: "Your net pay of 18,450 rupees includes 14 hours overtime. PF is saved for your future, not taken away.",
      hi: "आपकी 18,450 रुपये सैलरी में 14 घंटे ओवरटाइम जुड़ा है। PF आपकी अपनी बचत है।",
      bn: "আপনার ১৮,৪৫০ টাকা বেতনে ১৪ ঘণ্টার ওভারটাইম যুক্ত আছে। PF আপনার নিজের সঞ্চয়।",
      ta: "உங்கள் 18,450 ரூபாய் சம்பளத்தில் 14 மணி நேர ஓவர்டைம் உள்ளது. PF உங்கள் சேமிப்பு.",
    },
    imagePath: IMG_PAYSLIP,
    iconName: "IndianRupee",
    hasVideo: true,
    videoSteps: [
      { en: "Gross Pay = Basic + HRA + Overtime + Bonus", hi: "कुल कमाई = बेसिक + HRA + ओवरटाइम + बोनस", bn: "মোট আয় = বেসিক + HRA + ওভারটাইম + বোনাস", ta: "மொத்த வருமானம் = அடிப்படை + HRA + ஓவர்டைம் + போனஸ்" },
      { en: "PF + ESI = Future savings & free hospital cover", hi: "PF + ESI = भविष्य की बचत और मुफ्त इलाज", bn: "PF + ESI = ভবিষ্যতের সঞ্চয় ও ফ্রি চিকিৎসা", ta: "PF + ESI = எதிர்கால சேமிப்பு & இலவச மருத்துவம்" },
      { en: "Net Pay ₹18,450 credited on 5th", hi: "5 तारीख को बैंक में ₹18,450 जमा", bn: "৫ তারিখে ব্যাংকে ₹১৮,৪৫০ জমা", ta: "5-ம் தேதி வங்கியில் ₹18,450 வரவு" },
    ],
    linkedModuleId: "payslip-salary",
  },
  {
    id: "lib-overtime",
    category: "HR & Pay",
    title: { en: "Overtime & Punch Card", hi: "ओवरटाइम और पंच कार्ड", bn: "ওভারটাইম ও পাঞ্চ কার্ড", ta: "ஓவர்டைம் & பஞ்ச் கார்டு" },
    shortRule: {
      en: "Always punch out when leaving so all ₹150/hr OT is counted.",
      hi: "जाते समय पंच आउट जरूर करें ताकि ₹150/घंटा ओवरटाइम जुड़े।",
      bn: "যাওয়ার সময় পাঞ্চ আউট করুন যাতে ঘণ্টায় ₹১৫০ ওভারটাইম হিসাব হয়।",
      ta: "செல்லும்போது பஞ்ச் செய்யவும், அப்போதுதான் ₹150/மணி ஓவர்டைம் சேரும்.",
    },
    audioScript: {
      en: "Tap your ID badge at the gate scanner when entering and leaving so every overtime minute is paid.",
      hi: "आते और जाते समय गेट पर कार्ड स्कैन करें ताकि हर मिनट का ओवरटाइम जुड़े।",
      bn: "ঢোকা ও বেরোনোর সময় গেটে কার্ড পাঞ্চ করুন যাতে পুরো ওভারটাইম পান।",
      ta: "உள்ளே வரும்போதும் வெளியே செல்லும்போதும் கார்டு பஞ்ச் செய்யவும்.",
    },
    iconName: "Clock",
    hasVideo: false,
    linkedModuleId: "leave-overtime",
  },
];

export const EMERGENCY_PROTOCOLS: EmergencyProtocol[] = [
  {
    id: "fire",
    title: {
      en: "Fire or Smoke",
      hi: "आग या धुआँ",
      bn: "আগুন বা ধোঁয়া",
      ta: "தீ அல்லது புகை",
    },
    alertBanner: {
      en: "FIRE ALERT: Pull alarm, exit low under smoke, never use lift!",
      hi: "आग अलर्ट: अलार्म दबाएं, झुककर बाहर निकलें, लिफ्ट न लें!",
      bn: "আগুন সতর্কতা: অ্যালার্ম চাপুন, নিচু হয়ে বেরোন, লিফট ব্যবহার করবেন না!",
      ta: "தீ எச்சரிக்கை: அலாரம் அழுத்துங்கள், குனிந்து வெளியேறுங்கள், லிஃப்ட் வேண்டாம்!",
    },
    iconName: "Flame",
    steps: [
      {
        stepNumber: 1,
        iconName: "BellRing",
        instruction: {
          en: "Hit the nearest red Break-Glass Fire Alarm and shout 'FIRE' clearly.",
          hi: "पास का लाल फायर अलार्म दबाएं और तेज़ आवाज़ में 'आग' बोलकर सबको सतर्क करें।",
          bn: "কাছের লাল ফায়ার অ্যালার্ম চাপুন এবং জোরে 'আগুন' বলে সবাইকে সতর্ক করুন।",
          ta: "அருகிலுள்ள சிவப்பு தீ அலாரத்தை அழுத்தி மற்றவர்களை எச்சரிக்கவும்.",
        },
      },
      {
        stepNumber: 2,
        iconName: "DoorOpen",
        instruction: {
          en: "Leave tools behind. Walk fast to the green EXIT door and reach Assembly Point B.",
          hi: "सामान वहीं छोड़ें। हरे EXIT दरवाज़े से बाहर निकलकर ग्राउंड B पर जाएं।",
          bn: "জিনিসপত্র রেখে সবুজ EXIT দরজা দিয়ে বেরিয়ে অ্যাসেম্বলি পয়েন্ট B-তে যান।",
          ta: "பொருட்களை விட்டுவிட்டு பச்சை EXIT கதவு வழியே அசெம்பிளி பாயிண்ட் B-க்குச் செல்லவும்.",
        },
      },
      {
        stepNumber: 3,
        iconName: "PhoneCall",
        instruction: {
          en: "Only use an ABC extinguisher if the fire is smaller than a bucket and exit is behind you.",
          hi: "अगर आग बहुत छोटी हो और रास्ता पीछे खुला हो तभी सिलेंडर चलाएं, वरना तुरंत बाहर जाएं।",
          bn: "আগুন খুব ছোট হলে ও বেরোনোর পথ পেছনে খোলা থাকলেই কেবল সিলিন্ডার ব্যবহার করুন।",
          ta: "சிறிய தீயாக இருந்தால் மட்டும் தீயணைப்பான் பயன்படுத்தவும், இல்லையெனில் வெளியேறவும்.",
        },
      },
    ],
  },
  {
    id: "electric",
    title: {
      en: "Electric Shock",
      hi: "बिजली का झटका",
      bn: "বিদ্যুৎস্পৃষ্ট (শক)",
      ta: "மின்சார அதிர்ச்சி",
    },
    alertBanner: {
      en: "DANGER: Do NOT touch the person with bare hands while power is ON!",
      hi: "खतरा: बिजली बंद किए बिना व्यक्ति को नंगे हाथ से न छुएं!",
      bn: "বিপদ: বিদ্যুৎ বন্ধ না করে আক্রান্ত ব্যক্তিকে খালি হাতে ছোঁবেন না!",
      ta: "ஆபத்து: மின்சாரம் நிறுத்தும் முன் பாதிக்கப்பட்டவரை வெறும் கையால் தொடாதீர்கள்!",
    },
    iconName: "Zap",
    steps: [
      {
        stepNumber: 1,
        iconName: "PowerOff",
        instruction: {
          en: "Switch OFF the main red power isolator immediately—do NOT touch the victim directly.",
          hi: "तुरंत मेन लाल बिजली स्विच बंद करें—व्यक्ति को सीधे हाथ न लगाएं।",
          bn: "তৎক্ষণাৎ মেইন লাল সুইচ বন্ধ করুন—আক্রান্ত ব্যক্তিকে সরাসরি ছোঁবেন না।",
          ta: "உடனே மெயின் சிவப்பு பவர் சுவிட்சை OFF செய்யுங்கள்—நேரடியாகத் தொடாதீர்கள்.",
        },
      },
      {
        stepNumber: 2,
        iconName: "ShieldAlert",
        instruction: {
          en: "If switch is far, push the wire away ONLY with a dry wooden stick or rubber mat.",
          hi: "अगर स्विच दूर है, तो केवल सूखी लकड़ी के डंडे या रबर से तार को अलग करें।",
          bn: "সুইচ দূরে থাকলে কেবল শুকনো কাঠ বা রাবার দিয়ে তার সরান।",
          ta: "சுவிட்ச் தூரமாக இருந்தால் உலர்ந்த மரக்கட்டை அல்லது ரப்பர் கொண்டு வயரை நகர்த்தவும்.",
        },
      },
      {
        stepNumber: 3,
        iconName: "HeartPulse",
        instruction: {
          en: "Call Shift Supervisor & First-Aid Room immediately. Keep the person lying flat and warm.",
          hi: "तुरंत सुपरवाइज़र और फर्स्ट-एड रूम को कॉल करें। व्यक्ति को सीधा लिटाकर रखें।",
          bn: "সাথে সাথে সুপারভাইজার ও ফার্স্ট-এইড রুমে কল করুন। ব্যক্তিকে সোজা শুইয়ে রাখুন।",
          ta: "உடனே மேற்பார்வையாளர் மற்றும் முதலுதவி அறைக்கு அழைக்கவும்.",
        },
      },
    ],
  },
  {
    id: "bleeding",
    title: {
      en: "Bleeding / Cut",
      hi: "चोट या खून बहना",
      bn: "রক্তপাত বা কাটা",
      ta: "ரத்தப்போக்கு / காயம்",
    },
    alertBanner: {
      en: "FIRST AID: Press firmly with clean cloth and call First-Aid Room!",
      hi: "प्राथमिक मदद: साफ़ कपड़े से ज़ोर से दबाएं और सुपरवाइज़र को कॉल करें!",
      bn: "প্রাথমিক চিকিৎসা: পরিষ্কার কাপড় দিয়ে জোরে চেপে ধরুন এবং কল করুন!",
      ta: "முதலுதவி: சுத்தமான துணியால் அழுத்திப் பிடித்து உடனே அழைக்கவும்!",
    },
    iconName: "HeartPulse",
    steps: [
      {
        stepNumber: 1,
        iconName: "Bandage",
        instruction: {
          en: "Press a clean sterile gauze or cloth firmly on the wound for 5–10 minutes without lifting.",
          hi: "साफ़ पट्टी या कपड़े से घाव को लगातार 5–10 मिनट तक दबाकर रखें।",
          bn: "পরিষ্কার গজ বা কাপড় দিয়ে ক্ষতস্থানে ৫–১০ মিনিট শক্ত করে চেপে ধরে রাখুন।",
          ta: "சுத்தமான துணியால் காயத்தை 5–10 நிமிடம் அழுத்திப் பிடிக்கவும்.",
        },
      },
      {
        stepNumber: 2,
        iconName: "ArrowUpCircle",
        instruction: {
          en: "If cut is on hand or arm, raise the arm slightly above heart level while pressing.",
          hi: "अगर चोट हाथ या बांह पर है, तो दबाते समय हाथ को थोड़ा ऊपर उठाकर रखें।",
          bn: "হাতে কাটলে চেপে ধরার সময় হাতটি একটু উঁচুতে তুলে রাখুন।",
          ta: "கையில் காயம் என்றால் அழுத்திக்கொண்டே கையை சற்று உயர்த்தி வைக்கவும்.",
        },
      },
      {
        stepNumber: 3,
        iconName: "PhoneCall",
        instruction: {
          en: "Tap Call Supervisor below for immediate factory nurse & ESI medical transport.",
          hi: "नीचे 'सुपरवाइज़र को कॉल करें' दबाएं ताकि तुरंत नर्स और ESI मदद आ सके।",
          bn: "তাৎক্ষণিক নার্স ও ESI সাহায্যের জন্য নিচে 'সুপারভাইজারকে কল করুন' চাপুন।",
          ta: "உடனடி செவிலியர் மற்றும் ESI உதவிக்கு கீழே உள்ள அழைப்பு பட்டனை அழுத்தவும்.",
        },
      },
    ],
  },
];

export const BADGES: BadgeItem[] = [
  {
    id: "badge-safety-star",
    title: { en: "Safety Star", hi: "सुरक्षा सितारा", bn: "সুরক্ষা তারকা", ta: "பாதுகாப்பு நட்சத்திரம்" },
    description: {
      en: "Completed PPE & Fire Safety with verified teach-back comprehension.",
      hi: "PPE और आग से सुरक्षा की समझ को बोलकर सही साबित किया।",
      bn: "PPE ও অগ্নি সুরক্ষার পাঠ বুঝিয়ে দিয়ে সম্পন্ন করেছেন।",
      ta: "PPE மற்றும் தீ பாதுகாப்பை சரியாகப் புரிந்து முடித்துள்ளீர்கள்.",
    },
    requirementText: {
      en: "Complete PPE Basics + Fire Safety",
      hi: "PPE और फायर सेफ्टी पूरा करें",
      bn: "PPE ও ফায়ার সেফটি শেষ করুন",
      ta: "PPE + தீ பாதுகாப்பு முடிக்கவும்",
    },
    iconName: "Award",
    pointsNeeded: 30,
    requiredModules: ["ppe-basics", "fire-safety"],
  },
  {
    id: "badge-machine-guardian",
    title: { en: "Machine Guardian", hi: "मशीन रक्षक", bn: "মেশিন রক্ষক", ta: "இயந்திர காவலர்" },
    description: {
      en: "Mastered Lockout-Tagout rules to keep hands safe on Line B.",
      hi: "मशीन जाम होने पर पावर लॉकआउट के नियम पक्के किए।",
      bn: "মেশিন জ্যাম হলে পাওয়ার লকআউটের নিয়ম আয়ত্ত করেছেন।",
      ta: "மெஷின் ஜாம் பாதுகாப்பு லாக்அவுட் விதிகளில் தேர்ச்சி.",
    },
    requirementText: {
      en: "Pass Machine Lockout Teach-Back",
      hi: "मशीन सुरक्षा टीच-बैक पास करें",
      bn: "মেশিন সুরক্ষা টিচ-ব্যাক পাস করুন",
      ta: "இயந்திர பாதுகாப்பு பயிற்சி முடிக்கவும்",
    },
    iconName: "ShieldCheck",
    pointsNeeded: 40,
    requiredModules: ["machine-safety"],
  },
  {
    id: "badge-policy-pro",
    title: { en: "Policy & Pay Pro", hi: "वेतन और नियम जानकार", bn: "বেতন ও নিয়ম বিশেষজ্ঞ", ta: "சம்பளம் & விதி நிபுணர்" },
    description: {
      en: "Understands payslip earnings, PF matching, and paid leave rules.",
      hi: "सैलरी पर्ची, PF बचत और छुट्टी के नियम पूरी तरह समझे।",
      bn: "বেতনের হিসাব, PF সঞ্চয় ও ছুটির নিয়ম সম্পূর্ণ বুঝেছেন।",
      ta: "சம்பளம், PF மற்றும் விடுப்பு விதிகளை முழுமையாக அறிந்தவர்.",
    },
    requirementText: {
      en: "Complete Payslip + Leave Modules",
      hi: "सैलरी और छुट्टी मॉड्यूल पूरा करें",
      bn: "বেতন ও ছুটি মডিউল শেষ করুন",
      ta: "சம்பளம் & விடுப்பு பாடங்கள் முடிக்கவும்",
    },
    iconName: "BadgeIndianRupee",
    pointsNeeded: 35,
    requiredModules: ["payslip-salary", "leave-overtime"],
  },
];

export const CANTEEN_PERKS: PerkItem[] = [
  {
    id: "perk-chai",
    title: {
      en: "Free Masala Chai & Samosa",
      hi: "मुफ़्त मसाला चाय और समोसा",
      bn: "বিনামূল্যে মশলা চা ও সিঙাড়া",
      ta: "இலவச மசாலா டீ & சமோசா",
    },
    description: {
      en: "Show this digital token at Gate 2 Tea Counter.",
      hi: "गेट 2 चाय काउंटर पर यह टोकन दिखाएं।",
      bn: "গেট ২ চা কাউন্টারে এই টোকেন দেখান।",
      ta: "கேட் 2 டீ கடையில் இந்த டோக்கனைக் காட்டவும்.",
    },
    pointsCost: 25,
    canteenCode: "CHAI-4082",
    iconName: "Coffee",
  },
  {
    id: "perk-thali",
    title: {
      en: "₹50 Canteen Meal Voucher",
      hi: "₹50 कैंटीन भोजन कूपन",
      bn: "₹৫০ ক্যান্টিন খাবার কুপন",
      ta: "₹50 கேண்டீன் உணவு கூப்பன்",
    },
    description: {
      en: "Valid on lunch or dinner thali at Plant Canteen.",
      hi: "प्लांट कैंटीन में दोपहर या रात के खाने पर मान्य।",
      bn: "প্ল্যান্ট ক্যান্টিনে দুপুর বা রাতের খাবারে প্রযোজ্য।",
      ta: "தொழிற்சாலை கேண்டீனில் மதிய அல்லது இரவு உணவிற்கு.",
    },
    pointsCost: 60,
    canteenCode: "MEAL-4082",
    iconName: "Utensils",
  },
];

export function matchOfflineFaq(query: string, language: LanguageCode): VoiceQaResponse {
  const q = query.toLowerCase();

  if (q.includes("pf") || q.includes("1150") || q.includes("1,150") || q.includes("salary") || q.includes("pay") || q.includes("सैलरी") || q.includes("वेतन") || q.includes("বেতন") || q.includes("சம்பளம்")) {
    const texts: Record<LanguageCode, { answer: string; teachBack: string }> = {
      en: {
        answer: "Your October net take-home pay is ₹18,450 (including ₹2,100 for 14h overtime). The ₹1,150 PF deduction is saved in your EPF account, and the factory adds ₹1,150 more.",
        teachBack: "Repeat to me: Is PF lost money, or does the factory match it as your savings?",
      },
      hi: {
        answer: "अक्टूबर में आपके हाथ में ₹18,450 सैलरी आई है (जिसमें 14 घंटे ओवरटाइम के ₹2,100 शामिल हैं)। ₹1,150 PF आपकी बचत है और कंपनी इसमें ₹1,150 और मिलाती है।",
        teachBack: "मुझे बताएं: क्या PF आपका नुकसान है या आपकी बचत जिसमें कंपनी भी पैसा जोड़ती है?",
      },
      bn: {
        answer: "অক্টোবরে আপনার হাতে পাওয়া বেতন ₹১৮,৪৫০ (১৪ ঘণ্টার ₹২,১০০ ওভারটাইম সহ)। ₹১,১৫০ PF আপনার সঞ্চয় এবং কোম্পানি আরও ₹১,১৫০ যোগ করে।",
        teachBack: "আমাকে বলুন: PF কি আপনার ক্ষতি নাকি সঞ্চয় যেখানে কোম্পানিও টাকা দেয়?",
      },
      ta: {
        answer: "அக்டோபர் நிகர சம்பளம் ₹18,450 (14 மணி நேர ஓவர்டைம் ₹2,100 உட்பட). ₹1,150 PF உங்கள் சேமிப்பு, நிறுவனமும் ₹1,150 சேர்க்கிறது.",
        teachBack: "சொல்லுங்கள்: PF என்பது இழந்த பணமா அல்லது நிறுவனம் சேர்க்கும் உங்கள் சேமிப்பா?",
      },
    };
    return {
      answer: texts[language].answer,
      spokenSummary: texts[language].answer,
      topicCategory: "salary_payslip",
      suggestedModuleId: "payslip-salary",
      teachBackPrompt: texts[language].teachBack,
      expectedConcepts: ["saving", "match", "बचत", "সঞ্চয়", "சேமிப்பு"],
      source: "offline-cache",
    };
  }

  if (q.includes("shift") || q.includes("sunday") || q.includes("holiday") || q.includes("leave") || q.includes("शिफ्ट") || q.includes("छुट्टी") || q.includes("শিফট") || q.includes("ছুটি") || q.includes("ஷிப்ட்") || q.includes("விடுமுறை")) {
    const texts: Record<LanguageCode, { answer: string; teachBack: string }> = {
      en: {
        answer: "Your next shift is Tomorrow Morning A (06:00 AM – 02:30 PM) on Assembly Line B. Sunday is your paid weekly holiday.",
        teachBack: "Repeat to me: What time does your shift start tomorrow, and when is your weekly holiday?",
      },
      hi: {
        answer: "आपकी अगली शिफ्ट कल सुबह 06:00 बजे से दोपहर 02:30 बजे तक (लाइन B) है। रविवार को आपकी साप्ताहिक छुट्टी है।",
        teachBack: "मुझे बताएं: कल आपकी शिफ्ट कितने बजे शुरू होगी और साप्ताहिक छुट्टी किस दिन है?",
      },
      bn: {
        answer: "আপনার পরের শিফট কাল সকাল ০৬:০০ থেকে দুপুর ০২:৩০ (লাইন B)। রবিবার আপনার সাপ্তাহিক ছুটি।",
        teachBack: "আমাকে বলুন: কাল আপনার শিফট কখন শুরু এবং সাপ্তাহিক ছুটি কবে?",
      },
      ta: {
        answer: "உங்கள் அடுத்த ஷிப்ட் நாளை காலை 06:00 முதல் 02:30 வரை (லைன் B). ஞாயிற்றுக்கிழமை வார விடுமுறை.",
        teachBack: "சொல்லுங்கள்: நாளை உங்கள் ஷிப்ட் எத்தனை மணிக்கு தொடங்குகிறது, விடுமுறை எப்போது?",
      },
    };
    return {
      answer: texts[language].answer,
      spokenSummary: texts[language].answer,
      topicCategory: "shift_leave",
      suggestedModuleId: "leave-overtime",
      teachBackPrompt: texts[language].teachBack,
      expectedConcepts: ["6", "sunday", "morning", "सुबह", "रविवार", "সকাল", "রবিবার", "காலை", "ஞாயிறு"],
      source: "offline-cache",
    };
  }

  // Default to Machine Jam / Safety
  const texts: Record<LanguageCode, { answer: string; teachBack: string }> = {
    en: {
      answer: "If a machine jams, NEVER put your hand inside. First turn the red main power switch OFF, attach your padlock, and call Supervisor Suresh.",
      teachBack: "Tell me in your own words: What is the very first thing you do if a machine jams?",
    },
    hi: {
      answer: "मशीन जाम होने पर कभी अंदर हाथ न डालें। सबसे पहले लाल मेन पावर स्विच को OFF करें, ताला लगाएं और सुपरवाइज़र सुरेश को बुलाएं।",
      teachBack: "मुझे बताएं: मशीन जाम होने पर आप सबसे पहले क्या करेंगे?",
    },
    bn: {
      answer: "মেশিন জ্যাম হলে কখনো হাত ভেতরে দেবেন না। প্রথমে লাল মেইন পাওয়ার সুইচ OFF করে তালা দিন ও সুপারভাইজারকে ডাকুন।",
      teachBack: "আমাকে বলুন: মেশিন জ্যাম হলে সবার আগে আপনি কী করবেন?",
    },
    ta: {
      answer: "மெஷின் ஜாம் ஆனால் கையை உள்ளே விடாதீர்கள். முதலில் சிவப்பு பவர் சுவிட்சை OFF செய்து பூட்டிவிட்டு மேற்பார்வையாளரை அழைக்கவும்.",
      teachBack: "சொல்லுங்கள்: மெஷின் ஜாம் ஆனால் முதலில் என்ன செய்வீர்கள்?",
    },
  };
  return {
    answer: texts[language].answer,
    spokenSummary: texts[language].answer,
    topicCategory: "safety_machine",
    suggestedModuleId: "machine-safety",
    teachBackPrompt: texts[language].teachBack,
    expectedConcepts: ["off", "power", "switch", "lock", "बंद", "বন্ধ", "ஆஃப்"],
    source: "offline-cache",
  };
}
