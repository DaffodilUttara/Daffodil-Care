// Sample data for the DNC Care demo. Nothing here is real.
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

  // Student photos from the Daffodil-Care repo, resized into assets/. Carers without one show initials.
  carers: [
    {
      id: "c1", tier: "rn", gender: "F",
      name: { en: "Fatema Khatun", bn: "ফাতেমা খাতুন" },
      degree: { en: "BSc in Nursing, DNC · Batch 2020", bn: "বিএসসি ইন নার্সিং, ডিএনসি · ব্যাচ ২০২০" },
      reg: "RN-48219", checked: "2026-11-30", years: 6, rating: 4.9, shifts: 212,
      skills: ["postop", "iv", "stroke", "mobility", "elderly"],
      zones: ["uttara", "mirpur"],
      photo: "assets/f-student-1.jpg"
    },
    {
      id: "c2", tier: "rn", gender: "M",
      name: { en: "Abdur Rahim", bn: "আব্দুর রহিম" },
      degree: { en: "BSc in Nursing, DNC · Batch 2021", bn: "বিএসসি ইন নার্সিং, ডিএনসি · ব্যাচ ২০২১" },
      reg: "RN-44910", checked: "2026-12-02", years: 5, rating: 4.8, shifts: 168,
      skills: ["stroke", "postop", "iv", "mobility", "elderly", "childcare"],
      zones: ["uttara", "mirpur", "agargaon", "farmgate", "motijheel"],
      photo: "assets/m-student-2.jpg"
    },
    {
      id: "c3", tier: "caregiver", gender: "F",
      name: { en: "Shirin Akter", bn: "শিরিন আক্তার" },
      degree: { en: "BSc in Nursing, DNC · Year 3 student", bn: "বিএসসি ইন নার্সিং, ডিএনসি · ৩য় বর্ষের শিক্ষার্থী" },
      reg: "DNC-S-2023-118", checked: "2026-12-05", years: 1, rating: 4.7, shifts: 41,
      skills: ["elderly", "mobility", "childcare"],
      zones: ["uttara", "kazipara", "agargaon"],
      photo: "assets/f-student-3.jpg"
    },
    {
      id: "c4", tier: "caregiver", gender: "F",
      name: { en: "Nasrin Sultana", bn: "নাসরিন সুলতানা" },
      degree: { en: "Diploma in Nursing Science & Midwifery, DNC · Year 2 student", bn: "ডিপ্লোমা ইন নার্সিং সায়েন্স ও মিডওয়াইফারি, ডিএনসি · ২য় বর্ষের শিক্ষার্থী" },
      reg: "DNC-S-2024-052", checked: "2026-12-05", years: 1, rating: 4.6, shifts: 23,
      skills: ["elderly", "childcare", "mobility"],
      zones: ["uttara", "farmgate", "mirpur"],
      photo: null
    },
    {
      id: "c5", tier: "rn", gender: "F",
      name: { en: "Rokeya Begum", bn: "রোকেয়া বেগম" },
      degree: { en: "Post Basic BSc in Nursing, DNC · Batch 2019", bn: "পোস্ট বেসিক বিএসসি ইন নার্সিং, ডিএনসি · ব্যাচ ২০১৯" },
      reg: "RN-53104", checked: "2026-11-28", years: 4, rating: 4.9, shifts: 190,
      skills: ["elderly", "iv", "postop", "mobility"],
      zones: ["uttara", "kazipara"],
      photo: null
    },
    {
      id: "c6", tier: "rn", gender: "F",
      name: { en: "Shahana Parvin", bn: "শাহানা পারভীন" },
      degree: { en: "Diploma in Nursing Science & Midwifery, DNC · Batch 2022", bn: "ডিপ্লোমা ইন নার্সিং সায়েন্স ও মিডওয়াইফারি, ডিএনসি · ব্যাচ ২০২২" },
      reg: "RN-58902", checked: "2026-12-01", years: 3, rating: 4.8, shifts: 97,
      skills: ["childcare", "iv", "elderly"],
      zones: ["agargaon", "farmgate", "motijheel", "kazipara"],
      photo: null
    }
  ],

  // Generic sample requests for Smart Match pills (area and address stay as entered)
  presets: [
    { needs: ["postop", "mobility"], shift: "day", repeat: 5, gender: "any", relation: "mother", age: 72, special: false, name: "patient" },
    { needs: ["elderly", "mobility"], shift: "night", repeat: 7, gender: "any", relation: "father", age: 80, special: false, name: "father" },
    { needs: ["iv"], shift: "visit", repeat: 1, gender: "any", relation: "mother", age: 72, special: false, name: "patient" },
    { needs: ["childcare"], shift: "day", repeat: 5, gender: "female", relation: "child", age: 9, special: false, name: "child" }
  ]
};
