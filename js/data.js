// Reference catalogue and realistic starter records for DNC Care.
// User bookings, patients, reviews, KYC, and care logs persist in localStorage.
window.DATA = {
  prices: {
    caregiver: { day: 1100, night: 1400, full: 2500 },
    rn: { day: 1700, night: 2100, full: 3800, visit: 800 },
    bookingFee: 50,
    travel: 250,
    membership: 30,
    commission: 0.15
  },

  needs: [
    { id: "elderly", clinical: false },
    { id: "mobility", clinical: false },
    { id: "childcare", clinical: false },
    { id: "postop", clinical: true },
    { id: "iv", clinical: true },
    { id: "stroke", clinical: true }
  ],

  areas: ["uttara", "mirpur", "kazipara", "agargaon", "farmgate", "motijheel"],

  // All 6 carers use clean 1:1 cropped DNC photos stored locally in assets/media/.
  carers: [
    {
      id: "c1", tier: "rn", gender: "F",
      name: { en: "Fatema Khatun", bn: "ফাতেমা খাতুন" },
      degree: { en: "BSc in Nursing, DNC · Batch 2020", bn: "বিএসসি ইন নার্সিং, ডিএনসি · ব্যাচ ২০২০" },
      reg: "RN-48219", checked: "2026-11-30", years: 6, rating: 4.9, shifts: 212,
      responseMins: 12,
      languages: { en: ["Bangla", "English"], bn: ["বাংলা", "ইংরেজি"] },
      hospital: { en: "Post-operative & orthopedic ward experience", bn: "অস্ত্রোপচার-পরবর্তী ও অর্থোপেডিক ওয়ার্ডের অভিজ্ঞতা" },
      bio: {
        en: "Experienced registered nurse specializing in post-surgical dressing, IV infusions, and calm bedside recovery plans for older adults in Uttara and Mirpur.",
        bn: "উত্তরা ও মিরপুরে প্রবীণ রোগীদের অস্ত্রোপচার-পরবর্তী ক্ষত পরিচর্যা, আইভি ড্রিপ ও পুনরুদ্ধার সেবায় ৬ বছরের অভিজ্ঞ নিবন্ধিত নার্স।"
      },
      skills: ["postop", "iv", "stroke", "mobility", "elderly"],
      zones: ["uttara", "mirpur"],
      photo: "assets/media/nurse-c1.jpg"
    },
    {
      id: "c2", tier: "rn", gender: "M",
      name: { en: "Abdur Rahim", bn: "আব্দুর রহিম" },
      degree: { en: "BSc in Nursing, DNC · Batch 2021", bn: "বিএসসি ইন নার্সিং, ডিএনসি · ব্যাচ ২০২১" },
      reg: "RN-44910", checked: "2026-12-02", years: 5, rating: 4.8, shifts: 168,
      responseMins: 15,
      languages: { en: ["Bangla", "English"], bn: ["বাংলা", "ইংরেজি"] },
      hospital: { en: "Stroke rehabilitation & critical care monitoring", bn: "স্ট্রোক রিহ্যাবিলিটেশন ও ক্রিটিক্যাল কেয়ার পর্যবেক্ষণ" },
      bio: {
        en: "Registered nurse focused on stroke recovery, safe patient transfers, catheter care, and regular vital tracking across central and northern Dhaka.",
        bn: "ঢাকার উত্তর ও মধ্যাঞ্চলে স্ট্রোক-পরবর্তী পুনর্বাসন, নিরাপদ স্থানান্তর ও নিয়মিত ভাইটালস পর্যবেক্ষণে দক্ষ নিবন্ধিত নার্স।"
      },
      skills: ["stroke", "postop", "iv", "mobility", "elderly", "childcare"],
      zones: ["uttara", "mirpur", "agargaon", "farmgate", "motijheel"],
      photo: "assets/media/nurse-c2.jpg"
    },
    {
      id: "c3", tier: "caregiver", gender: "F",
      name: { en: "Shirin Akter", bn: "শিরিন আক্তার" },
      degree: { en: "BSc in Nursing, DNC · Year 3 student", bn: "বিএসসি ইন নার্সিং, ডিএনসি · ৩য় বর্ষের শিক্ষার্থী" },
      reg: "DNC-S-2023-118", checked: "2026-12-05", years: 1, rating: 4.7, shifts: 41,
      responseMins: 18,
      languages: { en: ["Bangla", "English"], bn: ["বাংলা", "ইংরেজি"] },
      hospital: { en: "Supervised everyday home & elder companionship", bn: "তত্ত্বাবধানে দৈনন্দিন ও প্রবীণ সঙ্গ সেবা" },
      bio: {
        en: "Third-year nursing student offering attentive meal reminders, walking support, hygiene help, and reassuring companionship for seniors and children.",
        bn: "প্রবীণ ও শিশুদের খাবার স্মরণ করিয়ে দেওয়া, হাঁটাচলায় সহায়তা ও দৈনন্দিন যত্নে আন্তরিক তৃতীয় বর্ষের নার্সিং শিক্ষার্থী।"
      },
      skills: ["elderly", "mobility", "childcare"],
      zones: ["uttara", "kazipara", "agargaon"],
      photo: "assets/media/nurse-c3.jpg"
    },
    {
      id: "c4", tier: "caregiver", gender: "F",
      name: { en: "Nasrin Sultana", bn: "নাসরিন সুলতানা" },
      degree: { en: "Diploma in Nursing, DNC · Year 2 student", bn: "ডিপ্লোমা ইন নার্সিং, ডিএনসি · ২য় বর্ষের শিক্ষার্থী" },
      reg: "DNC-S-2024-052", checked: "2026-12-05", years: 1, rating: 4.6, shifts: 23,
      responseMins: 20,
      languages: { en: ["Bangla"], bn: ["বাংলা"] },
      hospital: { en: "Pediatric & daily mobility assistance", bn: "শিশুযত্ন ও দৈনন্দিন চলাফেরায় সহায়তা" },
      bio: {
        en: "Patient and punctual nursing student supporting families with gentle child care, bedtime routines, and non-medical elder assistance.",
        bn: "শিশুযত্ন, দৈনন্দিন রুটিন ও প্রবীণদের অ-চিকিৎসা সহায়তায় সময়নিষ্ঠ ও ধৈর্যশীল নার্সিং শিক্ষার্থী।"
      },
      skills: ["elderly", "childcare", "mobility"],
      zones: ["uttara", "farmgate", "mirpur"],
      photo: "assets/media/nurse-c4.jpg"
    },
    {
      id: "c5", tier: "rn", gender: "F",
      name: { en: "Rokeya Begum", bn: "রোকেয়া বেগম" },
      degree: { en: "Post Basic BSc in Nursing, DNC · Batch 2019", bn: "পোস্ট বেসিক বিএসসি ইন নার্সিং, ডিএনসি · ব্যাচ ২০১৯" },
      reg: "RN-53104", checked: "2026-11-28", years: 4, rating: 4.9, shifts: 190,
      responseMins: 10,
      languages: { en: ["Bangla", "English"], bn: ["বাংলা", "ইংরেজি"] },
      hospital: { en: "IV therapy, wound dressing & geriatric care", bn: "আইভি থেরাপি, ক্ষত ড্রেসিং ও প্রবীণ সেবা" },
      bio: {
        en: "Post-basic registered nurse trusted by repeat families for timely IV medication, careful wound assessment, and structured shift notes.",
        bn: "সময়মতো আইভি ওষুধ প্রয়োগ, ক্ষত পরিচর্যা ও সুশৃঙ্খল শিফট নোটের জন্য পরিচিত অভিজ্ঞ নিবন্ধিত নার্স।"
      },
      skills: ["elderly", "iv", "postop", "mobility"],
      zones: ["uttara", "kazipara"],
      photo: "assets/media/nurse-c5.jpg"
    },
    {
      id: "c6", tier: "rn", gender: "F",
      name: { en: "Shahana Parvin", bn: "শাহানা পারভীন" },
      degree: { en: "Diploma in Nursing, DNC · Batch 2022", bn: "ডিপ্লোমা ইন নার্সিং, ডিএনসি · ব্যাচ ২০২২" },
      reg: "RN-58902", checked: "2026-12-01", years: 3, rating: 4.8, shifts: 97,
      responseMins: 14,
      languages: { en: ["Bangla", "English"], bn: ["বাংলা", "ইংরেজি"] },
      hospital: { en: "Home injections, mother-child & elder monitoring", bn: "হোম ইনজেকশন, মা-শিশু ও প্রবীণ পর্যবেক্ষণ" },
      bio: {
        en: "Detail-oriented nurse providing calm short visits for injections and IV lines, plus full 12-hour shifts for older patients and young children.",
        bn: "ইনজেকশন ও আইভি ভিজিট থেকে শুরু করে প্রবীণ ও শিশুদের ১২ ঘণ্টার শিফটে যত্নশীল নিবন্ধিত নার্স।"
      },
      skills: ["childcare", "iv", "elderly"],
      zones: ["agargaon", "farmgate", "motijheel", "kazipara"],
      photo: "assets/media/nurse-c6.jpg"
    }
  ],

  // Starter verified reviews (combined dynamically with reviews added by the user in localStorage)
  seedReviews: [
    {
      id: "r1", carerId: "c1", rating: 5, date: "2026-12-04",
      author: { en: "Mahmud Hasan · Uttara", bn: "মাহমুদ হাসান · উত্তরা" },
      text: {
        en: "Arrived right at 8 AM, checked my mother's dressing calmly, and shared blood pressure readings twice a day.",
        bn: "ঠিক সকাল ৮টায় পৌঁছেছেন, আম্মুর ড্রেসিং খুব যত্নে করেছেন এবং দিনে দুইবার রক্তচাপের হিসাব দিয়েছেন।"
      }
    },
    {
      id: "r2", carerId: "c2", rating: 5, date: "2026-11-29",
      author: { en: "Farhana Rahman · Mirpur", bn: "ফারহানা রহমান · মিরপুর" },
      text: {
        en: "Very respectful and experienced with stroke mobility exercises. My father felt comfortable from the first shift.",
        bn: "স্ট্রোক-পরবর্তী চলাচলের ব্যায়ামে খুব অভিজ্ঞ ও ভদ্র। প্রথম শিফট থেকেই আব্বু স্বস্তিবোধ করেছেন।"
      }
    },
    {
      id: "r3", carerId: "c5", rating: 5, date: "2026-12-08",
      author: { en: "Nusrat Jahan · Kazipara", bn: "নুসরাত জাহান · কাজীপাড়া" },
      text: {
        en: "Gentle IV cannula placement and clear handwritten + digital medication timings for our whole family.",
        bn: "খুব সাবলীলভাবে আইভি ক্যানুলা করেছেন এবং ওষুধের সময় স্পষ্টভাবে আমাদের জানিয়ে দিয়েছেন।"
      }
    },
    {
      id: "r4", carerId: "c3", rating: 5, date: "2026-12-01",
      author: { en: "Kamrul Islam · Uttara", bn: "কামরুল ইসলাম · উত্তরা" },
      text: {
        en: "Kind and punctual caregiver. Kept my elderly grandfather active and smiling throughout the day shift.",
        bn: "খুব আন্তরিক ও সময়নিষ্ঠ কেয়ারগিভার। পুরো শিফট জুড়ে দাদুর খেয়াল রেখেছেন।"
      }
    }
  ],

  presets: [
    { needs: ["postop", "mobility"], shift: "day", repeat: 5, gender: "any", relation: "mother", age: 72, special: false, name: "patient" },
    { needs: ["elderly", "mobility"], shift: "night", repeat: 7, gender: "any", relation: "father", age: 80, special: false, name: "father" },
    { needs: ["iv"], shift: "visit", repeat: 1, gender: "any", relation: "mother", age: 72, special: false, name: "patient" },
    { needs: ["childcare"], shift: "day", repeat: 5, gender: "female", relation: "child", age: 9, special: false, name: "child" }
  ]
};
