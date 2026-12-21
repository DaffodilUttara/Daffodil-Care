// All on-screen text. {placeholders} are filled in by t(key, vars).
window.I18N = {
  en: {
    common: {
      ribbon: "Daffodil Nursing College · Home Care Platform",
      next: "Next", back: "Back", close: "Close", continue: "Continue",
      startOver: "Start from the beginning", premium: "Member", simulated: "Preview", draft: "Draft",
      perShift: "per shift", years: "{n} years old", step: "Step {n} of 4",
      copied: "Copied", copyPin: "Copy PIN", copyRef: "Copy ID", remove: "Remove",
      backHome: "Back to My Bookings", print: "Print receipt", cancel: "Cancel", save: "Save",
      footerSample: "Browser-saved preview · all bookings and patient notes stay locally in your browser."
    },
    menu: {
      title: "Menu", family: "Family workspace", nurse: "Nurse workspace", ops: "Operations",
      soon: "coming soon", reset: "Reset local data", lang: "Language",
      exportData: "Export saved data (JSON)", bookings: "My bookings", findCare: "Find care"
    },
    resume: {
      title: "Welcome back",
      body: "Your saved bookings and patient profiles are ready."
    },
    land: {
      nav: { overview: "Overview", how: "How it works", care: "Care", safety: "Safety", faq: "FAQ", bookings: "My bookings" },
      mockTitle: "Today's shift",
      mockSteps: ["Booked and confirmed", "Nurse arrived, PIN verified", "Checked in 2 minutes ago", "Care log shared with family"],
      sugarShort: "Blood sugar",
      catTitle: "Care we support",
      catLead: "Medical procedures are performed exclusively by BNMC-registered nurses. Everyday home care is supported by trained DNC student caregivers.",
      careSearchPh: "Filter care services (e.g. IV, elderly, child)...",
      careEmpty: "No matching care service. Try another word.",
      floatPaid: "Paid with bKash",
      floatReg: "BNMC registration checked",
      eyebrow: "Daffodil Nursing College · Uttara, Dhaka",
      titleStart: "Trusted home care from ",
      titleAccent: "DNC verified nurses",
      title: "Trusted home care from DNC verified nurses",
      lead: "Book a registered nurse or trained DNC student caregiver for your family in Dhaka — verified directly against college records.",
      ctaBook: "Book home care", ctaNurse: "For nurses", ctaDemo: "Book home care",
      demoLine: "Available in English & বাংলা · Transparent rates, no cash at the door",
      affilLabel: "Affiliated & recognized by",
      affiliations: [
        { name: "Daffodil Group", logo: "assets/daffodil-logo.svg", fallback: "DG" },
        { name: "Daffodil Nursing College", logo: "assets/dnc-logo.png", fallback: "DNC" }
      ],
      heroTabs: { shift: "Live shift", nurse: "Verified nurse", vitals: "Care log" },
      estTitle: "Instant estimate",
      estType: { caregiver: "Caregiver", rn: "Registered nurse" },
      estBook: "Continue with this care",
      estNote: "Standard 12-hour day rate · No cash at the door",
      liveCheck: "On shift · PIN verified",
      tasksDone: "{a} of {b} done",
      motto: "Compassion in Care, Excellence in Practice",
      practiceTitle: "Clinical training in practice",
      practiceLead: "Real care moments from Daffodil Nursing College students and nurses serving patients across Dhaka.",
      practiceItems: [
        { img: "assets/media/care-iv-monitoring.jpg", title: "IV & bedside monitoring", desc: "Careful fluid checks, vitals tracking, and calm recovery support." },
        { img: "assets/media/care-bp-screening.jpg", title: "Community health screening", desc: "Routine blood pressure checks and respectful elder care in practice." },
        { img: "assets/media/care-consultation.jpg", title: "Attentive patient consultation", desc: "Clear communication with patients and family members on every shift." }
      ],
      communityAlt: "Daffodil Nursing College B.Sc Nursing field visit team",
      labTitle: "Hands-on clinical training at DNC",
      labLink: "Visit dnc.edu.bd",
      why: [
        ["verified_user", "Verified by DNC", "Every nurse and caregiver is checked against Daffodil Nursing College's own records."],
        ["shield_person", "Safe on every shift", "Arrival PIN, regular check-ins and an SOS that can't go off by accident."],
        ["payments", "Clear, fair prices", "Shifts from {from}. Membership is {amount} a month. No cash at the door."]
      ],
      howTitle: "How it works",
      howLead: "From selecting care needs to following live vitals in your family health record — every step is grounded in DNC supervision.",
      how: [
        ["Tell us what's needed", "Choose elderly, post-surgery, IV, stroke or child care, dates and Dhaka area"],
        ["Pick a verified carer", "Review DNC credentials, BNMC registration and family ratings before booking"],
        ["Follow every shift", "Track arrival PIN, hourly safety check-ins and the nurse's care log"]
      ],
      howHub: "DNC Care",
      howHubSub: "Daffodil Group · Daffodil Nursing College",
      showcase: [
        {
          title: "Smart Care Matching",
          desc: "Clinical tasks automatically match with BNMC-registered nurses; everyday support matches with DNC student caregivers.",
          tag: "01 · Matching",
          cta: "Try booking flow"
        },
        {
          title: "Verified DNC & BNMC Profiles",
          desc: "See graduation batch, BNMC registration number, last verification date and real shift history before confirming.",
          tag: "02 · Credentials",
          cta: "Browse sample carers"
        },
        {
          title: "Live Shift & Care Log",
          desc: "Follow arrival via OpenStreetMap, verify with a 4-digit door PIN, and receive blood pressure, blood sugar and medicine notes.",
          tag: "03 · Monitoring",
          cta: "View nurse workflow"
        },
        {
          title: "Two-Way Shift Safety",
          desc: "Hourly check-ins escalate to a human response desk in 15 minutes, backed by a silent duress PIN and 3-second hold SOS.",
          tag: "04 · Protection",
          cta: "Explore safety demo"
        }
      ],
      quotes: [
        {
          text: "“Bringing Daffodil Nursing College's clinical discipline into Dhaka homes — with safety built equally for families and nurses.”",
          source: "DNC Care Initiative · Uttara, Dhaka"
        },
        {
          text: "“Every registered nurse carries University of Dhaka academic training and an active BNMC license verified before their first shift.”",
          source: "Academic & Clinical Standards"
        },
        {
          text: "“No cash at the door, clear shift rates from the start, and a complete care log after every single visit.”",
          source: "Transparent Family Care"
        }
      ],
      safetyTitle: "Built for safety, on both sides",
      safetyLead: "Families welcome a nurse into their home. Carers walk into an unknown house. DNC Care verifies identity on both sides and monitors every shift.",
      safetyLink: "Read the safety policy",
      safetyShort: [
        ["pin", "Unique 4-digit arrival PIN at the door for every booking"],
        ["schedule", "Hourly check-ins; a human steps in within 15 minutes if missed"],
        ["visibility_off", "Silent duress PIN that looks like a normal check-in"],
        ["sos", "Accident-proof SOS: hold 3 seconds, then 5-second countdown"],
        ["logout", "Carers can leave an unsafe home and still be paid"]
      ],
      priceQ: "How much does it cost?",
      carerQ: "Are you a DNC nurse or student?",
      carerLink: "Join as a carer",
      mockShift: "Today", mockShiftVal: "8 AM to 8 PM · Uttara",
      mockPin: "Arrival PIN", mockPinVal: "Verified",
      chipCheckin: "Checked in 2 minutes ago", chipLog: "Care log shared with family",
      trust: [["DNC verified", "Credentials from college records"], ["Safe shifts", "Arrival PIN, check-ins and SOS"], ["Clear prices", "See the cost before you book"], ["Bangla and English", "Use it in your language"]],
      servicesTitle: "Care we provide",
      servicesLead: "Medical tasks are done only by registered nurses. Everyday care can be done by DNC student caregivers.",
      byRn: "Registered nurse · BNMC", byAny: "Nurse or DNC caregiver",
      safety: [
        ["Verified on both sides", "Carers are checked against DNC records. Families verify their phone, and their ID for night shifts."],
        ["Arrival PIN", "Each booking has its own PIN. The carer enters it at the door, so the right person reaches the right home."],
        ["Regular check-ins", "Carers check in during the shift. A missed check-in reaches a person within 15 minutes."],
        ["Silent duress PIN", "A second PIN looks like a normal check-in but quietly raises an alert."],
        ["SOS that can't go off by accident", "Hold for 3 seconds, then a 5-second countdown, then help is called."],
        ["Right to leave", "A carer can leave an unsafe home and still be paid. Every case is reviewed."]
      ],
      priceTitle: "Simple pricing",
      priceLead: "Membership is {amount} a month and lets you see and book carers. You pay each shift on top.",
      caregiver: "Caregiver", rn: "Registered nurse",
      p12day: "12-hour day shift", p12night: "12-hour night shift", p24: "24 hours (two carers)", pVisit: "Procedure visit",
      priceNote: "Custom hours are calculated proportionally by day and night rates.",
      carerTitle: "Are you a DNC nurse or student?",
      carerLead: "Get shifts near you, keep {pct}% of every shift fee, and work with a safety system behind you.",
      faqTitle: "Frequently asked questions",
      faqLead: "Answers about carers, safety, booking, and pricing.",
      faqSearchPh: "Search questions (e.g. price, night, cancel)...",
      faqEmpty: "No matching questions found.",
      faq: [
        ["Who are the carers?", "Registered nurses who graduated from Daffodil Nursing College (affiliated with University of Dhaka and licensed by BNMC), alongside DNC nursing students supervised for everyday, non-medical care."],
        ["What are DNC's official affiliations?", "Daffodil Nursing College operates as a concern of Daffodil Group, is academically affiliated with the University of Dhaka (DU), and follows Bangladesh Nursing & Midwifery Council (BNMC) licensing standards."],
        ["Can I ask for a female carer?", "Yes. You can choose a female or male carer. Female carers take night shifts only when another adult woman is at home."],
        ["What if I need to cancel?", "Cancelling is free before a carer accepts. After that, a small booking fee and travel may apply."],
        ["Is this an emergency service?", "No. For emergencies, call 999. DNC Care is for planned home care."]
      ],
      finalTitle: "Ready to arrange care at home?",
      finalLead: "Choose care needs, review verified DNC profiles, and track every shift from one place."
    },
    welcome: {
      kicker: "Daffodil Nursing College",
      title: "Home care from carers DNC trained and verified",
      lead: "Browse verified DNC nurses and student caregivers across Dhaka.",
      points: [
        "Every nurse and caregiver is verified from DNC's own records",
        "A safety system protects carers and families on every shift",
        "Pay securely through DNC Care, with no cash at the door"
      ],
      start: "Book home care"
    },
    home: {
      hello: "Family workspace",
      lead: "Manage bookings, saved patient profiles, and shift receipts.",
      book: "New booking",
      smart: "Quick care requests",
      samples: [
        "Nurse care at home after surgery",
        "Night caregiver for an elderly parent",
        "Injection or IV at home",
        "Caregiver for a child, including special needs"
      ],
      patients: "Saved patients",
      addPatient: "Add patient",
      editPatient: "Edit",
      deletePatient: "Delete",
      savePatient: "Save patient",
      patientNotes: "Care notes (optional)",
      patientNotesPh: "Allergies, mobility notes, medicines...",
      patient: "{name} · {age} · {area}",
      useForBooking: "Book for patient",
      bookingsTitle: "My bookings",
      noBookings: "No bookings yet. Start a booking to track arrival PINs, shift updates, and receipts here.",
      trackShift: "Track shift",
      viewReceipt: "Receipt",
      rebook: "Book again",
      cancelBooking: "Cancel",
      cancelled: "Cancelled",
      leaveReview: "Rate carer",
      reviewed: "Reviewed",
      writeReview: "Share feedback on this shift",
      reviewPh: "How was punctuality, care quality, and communication?",
      submitReview: "Save review",
      reviewSaved: "Review saved",
      activeBadge: "Active",
      completedBadge: "Completed",
      summaryTitle: "Booking summary",
      responseAvg: "Replies in ~{n} min",
      languages: "Languages",
      about: "Clinical background",
      reviewsTitle: "Family reviews",
      noReviews: "No written reviews yet for this carer.",
      receiptTitle: "DNC Care · Shift Receipt",
      issued: "Issued",
      bookingRef: "Reference",
      paymentMode: "Payment",
      vitalsTitle: "Recorded care log",
      exportOk: "Saved data exported",
      resetConfirm: "Clear all saved bookings, patients, and reviews from this browser?",
      record: "Saved locally in this browser"
    },
    persona: { patient: "Rahima Khatun", father: "Abdul Karim", child: "Arif", address: "House 12, Road 5, Uttara Sector 6" },
    relations: { mother: "Mother", father: "Father", child: "Son or daughter", spouse: "Spouse", other: "Other" },
    book: {
      kicker: "Question {n} of 4",
      q1: "Who needs care?", name: "Patient name", age: "Age (years)", relation: "Relationship",
      errAge: "Enter an age from 0 to 130.",
      childAuto: "Under 18, so only carers experienced with children are shown.",
      special: "Needs child-style care, for example autism or developmental needs",
      address: "Address",
      q2: "What help is needed?",
      q2lead: "Choose all that apply. Medical tasks are done only by registered nurses (RNs).",
      rnOnly: "RN only", errNeeds: "Choose at least one.",
      q3: "When?", date: "Start date", endDate: "End date", dates: "Dates", shift: "Shift", repeat: "Number of days",
      startTime: "Start time", endTime: "End time",
      customHint: "One carer works up to 12 hours.",
      customLabel: "{from} to {to} · {h} hours",
      errPast: "That time has already passed. Choose a later date or time.",
      errRange: "The end date can't be before the start date.",
      errLong: "You can book up to 60 days at a time.",
      errHours: "Custom shifts can be 1 to 12 hours. For round-the-clock care, choose 24 hours.",
      days: "{n} days", day1: "1 day",
      shifts: {
        day: "Day · 8 AM to 8 PM",
        night: "Night · 8 PM to 8 AM",
        full: "24 hours · day and night, two carers",
        visit: "Procedure visit · up to 2 hours",
        custom: "Custom hours"
      },
      visitRn: "Procedure visits are done by RNs only.",
      q4: "Where, and who?", area: "Area", gender: "Preferred carer",
      genders: { any: "No preference", female: "Female carer", male: "Male carer" },
      woman: "An adult woman will be at home during the night",
      womanHint: "Female carers work night shifts only when another adult woman is at home.",
      reviewTitle: "Check your request",
      reviewLead: "This is what we understood. Edit anything, or find carers.",
      edit: "Edit", find: "Find verified carers"
    },
    needs: {
      elderly: "Elderly and dementia care",
      mobility: "Mobility, feeding and hygiene",
      childcare: "Child and newborn care",
      postop: "Post-surgery wound care",
      iv: "Injection, IV and vitals",
      stroke: "Stroke, catheter and tube care"
    },
    areas: {
      uttara: "Uttara", mirpur: "Mirpur and Pallabi", kazipara: "Kazipara and Shewrapara",
      agargaon: "Agargaon", farmgate: "Farmgate and Karwan Bazar", motijheel: "Shahbagh and Motijheel"
    },
    tier: { rn: "Registered Nurse", caregiver: "Caregiver · DNC student nurse" },
    match: {
      title: "{n} verified carers match", title1: "1 verified carer matches",
      none: "No carer matches every choice yet.",
      closestTitle: "Closest available carers",
      outside: "Usually works outside your area",
      noneHint: "These are the closest fits; you can still book one or change your choices.",
      locked: "Verified carer {n}",
      unlockTitle: "See who they are",
      unlockBody: "Join DNC Care for {amount} a month to see names, photos, credentials and reviews, and to book. Cancel any time.",
      unlockBtn: "Join for {amount} a month (sample bKash)",
      unlocked: "Membership active: {amount} a month.",
      covers: "Covers {a} of {b} needs",
      rating: "{r} rating · {n} shifts",
      view: "View profile",
      nightFilter: "Female carers are hidden for this night shift, because no adult woman will be at home.",
      clinicalNote: "Your request includes medical tasks, so only registered nurses are shown.",
      filterAll: "All", filterRn: "RN", filterCg: "Caregiver",
      sortBest: "Best match", sortPrice: "Lowest price", sortRating: "Top rated",
      noFilterRes: "No carers match this filter. Showing all available matches."
    },
    carer: {
      verified: "Verified from DNC records",
      reg: "Registration (sample)", checked: "Last checked",
      exp: "{n} years of experience", student: "Student carer, supervised by DNC",
      skills: "Can help with", zones: "Works in", reviews: "Family reviews",
      review1: "Came on time every day and explained each step to my father.",
      review2: "Very careful with the dressing. We booked again.",
      plusTitle: "Your membership · {amount} a month",
      plusBody: "Full carer profiles, booking, Care Points and a substitute carer if yours cancels.",
      plusLater: "Cancel any time from your account",
      book: "Book {name}"
    },
    kyc: {
      title: "Verify your account",
      lead: "A one-time check for the account holder, like opening a bKash or bank account. Carers then know whose home they are visiting.",
      steps: {
        phone: { title: "Mobile number", desc: "We send a one-time code by SMS", btn: "Send code", done: "01XXX-XXX123 · verified" },
        nid: { title: "NID number", desc: "Your national ID number and date of birth", btn: "Add NID", done: "XXXX XXX 4821 · matched" },
        card: { title: "NID card photos", desc: "Photos of the front and back of your card", btn: "Take photos", done: "Front and back · clear" },
        face: { title: "Live face check", desc: "Look at the camera and turn your head slowly", btn: "Start check", done: "Matches your NID photo" }
      },
      sample: "Fill all with sample data",
      note: "Demo only: no real ID, photo or phone number is collected.",
      onceDone: "Verified. You won't be asked again for future bookings.",
      cont: "Continue to payment"
    },
    checkout: {
      title: "Review and pay",
      carer: "Carer", patient: "Patient", starts: "Starts", shift: "Shift",
      fee: "{n} × {price}", total: "To pay now", address: "Address",
      rxTitle: "Doctor's prescription",
      rxBody: "Required for injections, IV, wound and tube care.",
      rxBtn: "Attach sample prescription", rxDone: "Prescription attached",
      needRx: "Attach the prescription first.",
      payTitle: "How to pay",
      platform: "Pay through DNC Care",
      platformPts: [
        "Money held safely until the shift ends",
        "Substitute carer if yours cancels",
        "Refunds under the cancellation policy",
        "Earn Care Points: 1 point = ৳1"
      ],
      methods: { bkash: "bKash", nagad: "Nagad", card: "Card" },
      direct: "Pay the carer directly",
      directPts: ["No refunds or substitute carer", "No Care Points", "DNC Care cannot help with disputes"],
      cancelTitle: "Cancellation policy",
      cancelRows: [
        "Before a carer accepts: free",
        "After a carer accepts: {fee} booking fee",
        "Carer already on the way: {travel} travel + {fee}",
        "Turned away at the door: {travel} travel + 1 hour + {fee}",
        "Full refund if the carer is very late, is not the person shown, or is unfit to work"
      ],
      confirm: "Confirm booking"
    },
    confirmed: {
      title: "Your carer is booked",
      ref: "Booking {id}",
      pin: "Arrival PIN",
      pinNote: "Give this PIN to your carer at the door. Never share it before they arrive.",
      nextTitle: "What happens next",
      next: [
        "{name} confirms the shift",
        "You can follow the shift live",
        "After each visit, the care log appears in the health record"
      ],
      track: "Follow the shift"
    },
    status: {
      title: "Shift status",
      steps: {
        confirmed: "Confirmed", onway: "On the way", arrived: "Arrived, PIN checked",
        inprogress: "Shift in progress", finished: "Finished, care log ready"
      },
      sim: "Show next update",
      done: "Next: see the same shift from the nurse's side.",
      toNurse: "Switch to the nurse",
      eta: "About 20 minutes away",
      home: "Home"
    },
    nurse: {
      hello: "Hello, {name}",
      lead: "You have a new job request.",
      offer: "New job",
      patient: "Patient", needs: "Care needed", shift: "Shift", address: "Address",
      addressHidden: "Shown after you accept",
      rx: "Attached", earn: "You earn", earnNote: "After DNC Care's 15% fee, for all shifts in this booking.",
      accept: "Accept job", decline: "Decline",
      declined: "Declined. In the real app the job goes to the next carer. Accept to continue the demo.",
      call: "Call family (masked number)", callToast: "Masked call ready (demo only — no real call placed)", start: "Start: selfie check",
      selfieTitle: "Selfie check",
      selfieLead: "Confirm it's really you before the shift. Your face is matched to your DNC record.",
      selfieBtn: "Take sample selfie", selfieOk: "Matched to your DNC record", toArrive: "I have arrived",
      arriveTitle: "Enter the family's PIN",
      arriveLead: "Ask the family for the 4-digit arrival PIN.",
      pinHint: "Demo hint: this booking's PIN is {pin}",
      useDemoPin: "Use the family's PIN ({pin})",
      demoTry: "Demo: tap to try",
      useCheckin: "Check in ({pin})",
      useDuress: "Duress PIN ({pin})",
      pinWrong: "That PIN doesn't match. Ask the family again.",
      verify: "Verify and start shift",
      shiftTitle: "Shift in progress",
      nextCheck: "Next check-in in",
      skip: "Skip to the next check-in (demo)",
      pinsHint: "Demo PINs: check-in {ok} · duress {duress}",
      checkedIn: "Checked in. Next check-in in 60 minutes.",
      duressNote: "Demo only: this looked like a normal check-in, but a silent alert went to the response desk. The family sees nothing.",
      checklist: "Today's tasks",
      tasks: ["Check and record vitals", "Give medicines as prescribed", "Change the wound dressing", "Help with walking and hygiene"],
      logBtn: "Write care log and finish", leave: "Leave safely",
      checkTitle: "Time to check in",
      checkLead: "Enter your check-in PIN to confirm you're safe.",
      checkBtn: "Check in", miss: "Miss this check-in (demo)", checkWrong: "Wrong PIN.",
      escTitle: "Missed check-in",
      escLead: "The first steps run automatically. A person steps in at 15 minutes.",
      escSteps: [
        "Check-in due: prompt on the nurse's phone",
        "+5 min: SMS and an automated call to the nurse",
        "+10 min: family asked to confirm the nurse is fine",
        "+15 min: response desk calls the nurse and family"
      ],
      escNext: "Next step", escCheckin: "Nurse checks in now",
      escFine: "All fine", escEmergency: "Emergency",
      escResolved: "Resolved and logged.",
      escEmergencyDone: "In the real service, the agent now calls 999 and the emergency contacts.",
      sosHold: "Hold for SOS", sosHolding: "Keep holding…",
      sosCount: "Sending SOS in {n}", sosCancel: "Cancel",
      sosTitle: "SOS sent",
      sosLead: "This would now open the phone dialer with 999. Read these details to the dispatcher:",
      sosAlerts: "Alerts also go to the DNC Care response desk and the emergency contacts.",
      sosNote: "Demo only: no call was made and nothing was sent.",
      backStory: "Back to the story",
      leaveTitle: "Leave this shift safely",
      leaveLead: "Choose the reason. You will be paid for travel plus 1 hour, and the response desk calls the family.",
      reasons: { harass: "Harassment or threat", health: "Undisclosed infectious or psychiatric condition", nowoman: "No adult woman present at night", other: "Other safety concern" },
      leaveBtn: "Leave and alert DNC Care",
      leftTitle: "You can leave now",
      leftLead: "The response desk has been alerted and will review the case. You will be paid for travel plus 1 hour.",
      logTitle: "Care log",
      bp: "Blood pressure", sugar: "Blood sugar (mmol/L)", temp: "Temperature (°F)",
      meds: "Medicines given", notes: "Notes for the family",
      medsSample: "Paracetamol 500 mg at 2 PM",
      notesSample: "Wound is clean and the dressing was changed. Walked for 10 minutes with support. Ate lunch well.",
      submit: "Send care log and finish shift",
      doneTitle: "Shift complete",
      doneLead: "The care log is now in {patient}'s health record.",
      earned: "Earned this shift",
      seeFamily: "See it as the family"
    },
    soon: {
      nurseTitle: "Nurse view",
      nurseBody: "Job offer, selfie check, arrival PIN, check-ins, duress PIN and SOS come in Sprint 2.",
      opsTitle: "Operations view",
      opsBody: "The summary strip, live shift board and alert console come in Sprint 3.",
      back: "Back to the family story"
    },
    guide: {
      home: "You are Sumi. Your mother, 72, is home in Uttara after hip surgery. Book her a carer, or tap a sample request.",
      book: "Answers are filled in for you. Change anything, then continue.",
      review: "Check the request. This is where a typed request would be understood.",
      matches: "Only carers who fit the area, needs and your choices appear. A ৳30 monthly membership shows who they are.",
      carer: "Credentials come straight from DNC records, so families can trust who is coming.",
      kyc: "Families are verified too, which keeps carers safe. Tap \"Fill all with sample data\".",
      checkout: "Prices, the cancellation policy and the safer way to pay are shown before paying.",
      confirmed: "The PIN proves the right carer has arrived.",
      status: "Tap \"Show next update\" to watch the shift progress.",
      nurse: "Now you are the nurse. Accept the job Sumi just booked.",
      selfie: "Each shift starts with a selfie matched to the nurse's DNC record.",
      arrive: "The family's PIN proves the right nurse reached the right home.",
      shift: "Try it: skip to a check-in, use the duress PIN, or hold the red SOS button.",
      escalation: "Tap through to see how a missed check-in reaches a person in 15 minutes.",
      sos: "SOS takes a 3-second hold and a 5-second countdown, so it can't go off by accident.",
      leave: "Carers can leave an unsafe home and still get paid.",
      log: "The care log goes straight to the family and the patient's health record.",
      done: "Tap below to see the finished shift from the family's side.",
      ops: "The operations side comes in a later sprint."
    },
    contact: {
      address: "Daffodil Nursing College · House 02, Road 01, Sector 06, Uttara, Dhaka 1230",
      phone: "+880 1713-493262"
    },
    footer: {
      line: "© 2026 Daffodil Nursing College · DNC Care demo",
      policies: "Policies"
    },
    policy: {
      intro: "Draft for discussion. The final wording needs review by a lawyer in Bangladesh.",
      terms: { title: "Terms of Service", points: [
        "DNC Care connects families with nurses and caregivers trained and verified by Daffodil Nursing College.",
        "Families and carers must give true information and follow the safety rules.",
        "Accounts that break these terms can be suspended. These terms follow the laws of Bangladesh."
      ]},
      privacy: { title: "Privacy Policy", points: [
        "We collect only what a booking needs: contact details, identity checks, health records you add and location during a shift.",
        "Carers see a patient's health details only for their own shift.",
        "You can ask us to delete your data at any time."
      ]},
      disclaimer: { title: "Disclaimer (দায়মুক্তি)", points: [
        "DNC Care is not a hospital or an emergency service, and does not replace a doctor.",
        "The service is provided as is. We do not guarantee that a carer will always be available.",
        "DNC Care provides no insurance cover. Our liability is limited as set out in the Terms."
      ]},
      refund: { title: "Refund and Cancellation", points: [
        "Cancel free before a carer accepts. After that, a booking fee and travel may apply.",
        "The monthly membership can be cancelled any time and stops at the end of the month.",
        "Full refund if the carer is very late, is not the person shown, or is unfit to work."
      ]},
      safety: { title: "Safety Policy", points: [
        "Every shift starts with an arrival PIN, and carers check in regularly.",
        "Injections, IV, wound and tube care need a doctor's prescription.",
        "A carer may leave an unsafe home and will still be paid. Every case is reviewed."
      ]},
      conduct: { title: "Carer Code of Conduct", points: [
        "Respect the patient, the family and their privacy.",
        "Do only the tasks you are qualified and booked for.",
        "Report any incident to DNC Care straight away."
      ]},
      consent: { title: "Health Record Consent", points: [
        "The health record stores medicines, reports, vitals and care logs you or your carer add.",
        "Only your family and the carer on shift can see it, unless you share a link.",
        "You can withdraw consent and delete the record at any time."
      ]}
    }
  },

  bn: {
    common: {
      ribbon: "ড্যাফোডিল নার্সিং কলেজ · হোম কেয়ার প্ল্যাটফর্ম",
      next: "পরবর্তী", back: "পেছনে", close: "বন্ধ করুন", continue: "চালিয়ে যান",
      startOver: "শুরু থেকে আবার", premium: "সদস্য", simulated: "প্রিভিউ", draft: "খসড়া",
      perShift: "প্রতি শিফট", years: "{n} বছর", step: "ধাপ {n} / ৪",
      copied: "কপি হয়েছে", copyPin: "পিন কপি", copyRef: "আইডি কপি", remove: "সরান",
      backHome: "আমার বুকিংয়ে ফিরুন", print: "রসিদ প্রিন্ট করুন", cancel: "বাতিল", save: "সংরক্ষণ",
      footerSample: "ব্রাউজারে সংরক্ষিত প্রিভিউ · সব বুকিং ও রোগীর তথ্য আপনার ব্রাউজারেই থাকে।"
    },
    menu: {
      title: "মেনু", family: "পরিবারের ওয়ার্কস্পেস", nurse: "নার্সের ওয়ার্কস্পেস", ops: "অপারেশনস",
      soon: "শীঘ্রই আসছে", reset: "স্থানীয় তথ্য মুছুন", lang: "ভাষা",
      exportData: "সংরক্ষিত তথ্য ডাউনলোড (JSON)", bookings: "আমার বুকিং", findCare: "সেবা খুঁজুন"
    },
    resume: {
      title: "আবার স্বাগতম",
      body: "আপনার সংরক্ষিত বুকিং ও রোগীর প্রোফাইল প্রস্তুত আছে।"
    },
    land: {
      nav: { overview: "একনজরে", how: "কীভাবে কাজ করে", care: "সেবা", safety: "নিরাপত্তা", faq: "প্রশ্নোত্তর", bookings: "আমার বুকিং" },
      mockTitle: "আজকের শিফট",
      mockSteps: ["বুকিং নিশ্চিত হয়েছে", "নার্স পৌঁছেছেন, পিন যাচাই হয়েছে", "২ মিনিট আগে চেক-ইন করেছেন", "কেয়ার লগ পরিবারকে পাঠানো হয়েছে"],
      sugarShort: "রক্তে শর্করা",
      catTitle: "যে সেবাগুলো দিই",
      catLead: "চিকিৎসা-সংক্রান্ত কাজ শুধু বিএনএমসি নিবন্ধিত নার্সরা করেন। দৈনন্দিন যত্নে সহায়তায় আছেন ডিএনসির প্রশিক্ষিত শিক্ষার্থী কেয়ারগিভাররা।",
      careSearchPh: "সেবা খুঁজুন (যেমন: আইভি, প্রবীণ, শিশু)...",
      careEmpty: "এই নামে কোনো সেবা পাওয়া যায়নি।",
      floatPaid: "বিকাশে পরিশোধিত",
      floatReg: "বিএনএমসি নিবন্ধন যাচাইকৃত",
      eyebrow: "ড্যাফোডিল নার্সিং কলেজ · উত্তরা, ঢাকা",
      titleStart: "ডিএনসি-যাচাইকৃত নার্সদের ",
      titleAccent: "নির্ভরযোগ্য হোম কেয়ার",
      title: "ডিএনসি-প্রশিক্ষিত ও যাচাইকৃত নার্সদের নির্ভরযোগ্য হোম কেয়ার",
      lead: "ঢাকায় আপনার পরিবারের জন্য নিবন্ধিত নার্স বা ডিএনসির প্রশিক্ষিত শিক্ষার্থী কেয়ারগিভার বুক করুন — কলেজের রেকর্ড থেকে সরাসরি যাচাইকৃত।",
      ctaBook: "হোম কেয়ার বুক করুন", ctaNurse: "নার্সদের জন্য", ctaDemo: "হোম কেয়ার বুক করুন",
      demoLine: "ইংরেজি ও বাংলায় ব্যবহারযোগ্য · স্বচ্ছ রেট, দরজায় নগদ লেনদেন নয়",
      affilLabel: "অধিভুক্ত ও স্বীকৃত প্রতিষ্ঠান",
      affiliations: [
        { name: "ড্যাফোডিল গ্রুপ", logo: "assets/daffodil-logo.svg", fallback: "DG" },
        { name: "ড্যাফোডিল নার্সিং কলেজ", logo: "assets/dnc-logo.png", fallback: "DNC" }
      ],
      heroTabs: { shift: "লাইভ শিফট", nurse: "যাচাইকৃত নার্স", vitals: "কেয়ার লগ" },
      estTitle: "তাৎক্ষণিক হিসাব",
      estType: { caregiver: "কেয়ারগিভার", rn: "নিবন্ধিত নার্স" },
      estBook: "এই সেবা দিয়ে এগিয়ে যান",
      estNote: "১২ ঘণ্টার দিনের নির্ধারিত রেট · দরজায় নগদ নয়",
      liveCheck: "শিফটে আছেন · পিন যাচাইকৃত",
      tasksDone: "{b}টির মধ্যে {a}টি সম্পন্ন",
      motto: "Compassion in Care, Excellence in Practice",
      practiceTitle: "বাস্তব প্রশিক্ষণ ও সেবা",
      practiceLead: "ঢাকার রোগীদের সেবায় ড্যাফোডিল নার্সিং কলেজের নার্স ও শিক্ষার্থীদের বাস্তব কাজের মুহূর্ত।",
      practiceItems: [
        { img: "assets/media/care-iv-monitoring.jpg", title: "আইভি ও বেডসাইড পর্যবেক্ষণ", desc: "সতর্কতার সাথে ফ্লুইড চেক, ভাইটালস পর্যবেক্ষণ ও শান্তিময় যত্ন।" },
        { img: "assets/media/care-bp-screening.jpg", title: "কমিউনিটি স্বাস্থ্য পরীক্ষা", desc: "নিয়মিত রক্তচাপ পরিমাপ ও প্রবীণদের প্রতি সম্মানজনক সেবা।" },
        { img: "assets/media/care-consultation.jpg", title: "রোগীর সাথে যত্নশীল যোগাযোগ", desc: "প্রতিটি শিফটে রোগী ও পরিবারের সাথে স্পষ্ট ও নির্ভরযোগ্য পরামর্শ।" }
      ],
      communityAlt: "ড্যাফোডিল নার্সিং কলেজ বিএসসি নার্সিং ফিল্ড ভিজিট দল",
      labTitle: "ডিএনসি সিমুলেশন ল্যাবে হাতে-কলমে প্রশিক্ষণ",
      labLink: "dnc.edu.bd দেখুন",
      why: [
        ["verified_user", "ডিএনসি যাচাইকৃত", "প্রত্যেক নার্স ও কেয়ারগিভার ড্যাফোডিল নার্সিং কলেজের নিজস্ব রেকর্ড থেকে যাচাই করা।"],
        ["shield_person", "প্রতিটি শিফটে নিরাপদ", "দরজায় আগমন পিন, নিয়মিত চেক-ইন, আর এমন এসওএস যা ভুলবশত চালু হয় না।"],
        ["payments", "স্পষ্ট ও ন্যায্য দাম", "শিফট {from} থেকে শুরু। সদস্যপদ মাসে {amount}। দরজায় নগদ টাকা নয়।"]
      ],
      howTitle: "কীভাবে কাজ করে",
      howLead: "সেবার ধরন বাছাই থেকে শুরু করে পরিবারের স্বাস্থ্য রেকর্ডে লাইভ ভাইটালস দেখা — প্রতিটি ধাপ ডিএনসির তত্ত্বাবধানে পরিচালিত।",
      how: [
        ["কী প্রয়োজন জানান", "বয়স্ক, অস্ত্রোপচার-পরবর্তী, আইভি, স্ট্রোক বা শিশু সেবা, তারিখ ও এলাকা বেছে নিন"],
        ["যাচাইকৃত কেয়ারার বাছুন", "বুকিংয়ের আগেই ডিএনসির যোগ্যতা, বিএনএমসি নিবন্ধন ও রিভিউ দেখুন"],
        ["প্রতিটি শিফট অনুসরণ করুন", "আগমন পিন, ঘণ্টায় নিরাপত্তা চেক-ইন ও নার্সের কেয়ার লগ দেখুন"]
      ],
      howHub: "ডিএনসি কেয়ার",
      howHubSub: "ড্যাফোডিল গ্রুপ · ড্যাফোডিল নার্সিং কলেজ",
      showcase: [
        {
          title: "স্মার্ট কেয়ার ম্যাচিং",
          desc: "চিকিৎসা-সংক্রান্ত কাজ স্বয়ংক্রিয়ভাবে বিএনএমসি নিবন্ধিত নার্সের সাথে এবং দৈনন্দিন সেবা ডিএনসি শিক্ষার্থী কেয়ারগিভারের সাথে মেলে।",
          tag: "০১ · ম্যাচিং",
          cta: "বুকিং প্রক্রিয়া দেখুন"
        },
        {
          title: "ডিএনসি ও বিএনএমসি যাচাইকৃত প্রোফাইল",
          desc: "নিশ্চিত করার আগেই ব্যাচ, বিএনএমসি নিবন্ধন নম্বর, সর্বশেষ যাচাইয়ের তারিখ ও শিফটের অভিজ্ঞতা দেখুন।",
          tag: "০২ · যোগ্যতা",
          cta: "নমুনা কেয়ারার দেখুন"
        },
        {
          title: "লাইভ শিফট ও কেয়ার লগ",
          desc: "ওপেনস্ট্রিটম্যাপে অবস্থান দেখুন, ৪ অঙ্কের দরজার পিন যাচাই করুন এবং রক্তচাপ, শর্করা ও ওষুধের নোট পান।",
          tag: "০৩ · পর্যবেক্ষণ",
          cta: "নার্সের ভিউ দেখুন"
        },
        {
          title: "দুপক্ষের শিফট নিরাপত্তা",
          desc: "ঘণ্টায় চেক-ইন বাদ পড়লে ১৫ মিনিটে রেসপন্স ডেস্ক যুক্ত হয়; সাথে নীরব বিপদ পিন ও ৩ সেকেন্ডের এসওএস।",
          tag: "০৪ · সুরক্ষা",
          cta: "নিরাপত্তা ডেমো দেখুন"
        }
      ],
      quotes: [
        {
          text: "“ড্যাফোডিল নার্সিং কলেজের ক্লিনিক্যাল শৃঙ্খলা ঢাকার ঘরে ঘরে পৌঁছে দেওয়া — পরিবার ও নার্স দুপক্ষের সমান নিরাপত্তা নিশ্চিত করে।”",
          source: "ডিএনসি কেয়ার উদ্যোগ · উত্তরা, ঢাকা"
        },
        {
          text: "“প্রতিটি নিবন্ধিত নার্সের রয়েছে ঢাকা বিশ্ববিদ্যালয়ের একাডেমিক প্রশিক্ষণ এবং প্রথম শিফটের আগেই যাচাইকৃত সক্রিয় বিএনএমসি লাইসেন্স।”",
          source: "একাডেমিক ও ক্লিনিক্যাল মানদণ্ড"
        },
        {
          text: "“দরজায় নগদ লেনদেন নয়, শুরু থেকেই স্বচ্ছ শিফট ফি, এবং প্রতিটি ভিজিট শেষে সম্পূর্ণ কেয়ার লগ।”",
          source: "স্বচ্ছ পারিবারিক সেবা"
        }
      ],
      safetyTitle: "দুপক্ষের নিরাপত্তায় তৈরি",
      safetyLead: "পরিবার একজন নার্সকে ঘরে ডাকেন, আর কেয়ারার যান অচেনা বাড়িতে। ডিএনসি কেয়ার দুপক্ষের পরিচয় যাচাই করে এবং প্রতিটি শিফট পর্যবেক্ষণ করে।",
      safetyLink: "নিরাপত্তা নীতি পড়ুন",
      safetyShort: [
        ["pin", "প্রতিটি বুকিংয়ের জন্য দরজায় আলাদা ৪ অঙ্কের আগমন পিন"],
        ["schedule", "ঘণ্টায় চেক-ইন; বাদ পড়লে ১৫ মিনিটের মধ্যে মানুষ যুক্ত হন"],
        ["visibility_off", "নীরব বিপদ পিন, যা সাধারণ চেক-ইনের মতো দেখায়"],
        ["sos", "ভুলবশত চালু হয় না এমন এসওএস: ৩ সেকেন্ড চাপুন, তারপর ৫ সেকেন্ড কাউন্টডাউন"],
        ["logout", "অনিরাপদ বাড়ি থেকে কেয়ারার চলে যেতে পারেন, তবুও পারিশ্রমিক পান"]
      ],
      priceQ: "খরচ কত?",
      carerQ: "আপনি কি ডিএনসির নার্স বা শিক্ষার্থী?",
      carerLink: "কেয়ারার হিসেবে যোগ দিন",
      mockShift: "আজ", mockShiftVal: "সকাল ৮টা থেকে রাত ৮টা · উত্তরা",
      mockPin: "আগমন পিন", mockPinVal: "যাচাই হয়েছে",
      chipCheckin: "২ মিনিট আগে চেক-ইন করেছেন", chipLog: "কেয়ার লগ পরিবারকে পাঠানো হয়েছে",
      trust: [["ডিএনসি যাচাইকৃত", "কলেজের রেকর্ড থেকে যোগ্যতা"], ["নিরাপদ শিফট", "আগমন পিন, চেক-ইন ও এসওএস"], ["স্পষ্ট দাম", "বুক করার আগেই খরচ দেখুন"], ["বাংলা ও ইংরেজি", "নিজের ভাষায় ব্যবহার করুন"]],
      servicesTitle: "আমাদের সেবা",
      servicesLead: "চিকিৎসা-সংক্রান্ত কাজ শুধু নিবন্ধিত নার্সরা করেন। দৈনন্দিন সেবা ডিএনসির শিক্ষার্থী কেয়ারগিভাররাও করতে পারেন।",
      byRn: "নিবন্ধিত নার্স · বিএনএমসি", byAny: "নার্স বা ডিএনসি কেয়ারগিভার",
      safety: [
        ["দুপক্ষই যাচাইকৃত", "কেয়ারাররা ডিএনসির রেকর্ড থেকে যাচাইকৃত। পরিবার ফোন নম্বর, আর রাতের শিফটে পরিচয়পত্রও যাচাই করে।"],
        ["আগমন পিন", "প্রতিটি বুকিংয়ের আলাদা পিন। কেয়ারার দরজায় তা লেখেন, ফলে সঠিক মানুষ সঠিক বাড়িতে পৌঁছান।"],
        ["নিয়মিত চেক-ইন", "শিফটের সময় কেয়ারার চেক-ইন করেন। চেক-ইন বাদ পড়লে ১৫ মিনিটের মধ্যে একজন মানুষ যুক্ত হন।"],
        ["নীরব বিপদ পিন", "দ্বিতীয় একটি পিন সাধারণ চেক-ইনের মতো দেখায়, কিন্তু নীরবে সতর্কবার্তা পাঠায়।"],
        ["ভুলবশত চালু হয় না এমন এসওএস", "৩ সেকেন্ড চেপে ধরুন, তারপর ৫ সেকেন্ডের কাউন্টডাউন, তারপর সাহায্য ডাকা হয়।"],
        ["চলে যাওয়ার অধিকার", "অনিরাপদ বাড়ি থেকে কেয়ারার চলে যেতে পারেন এবং তবুও পারিশ্রমিক পান। প্রতিটি ঘটনা পর্যালোচনা করা হয়।"]
      ],
      priceTitle: "সহজ মূল্য",
      priceLead: "সদস্যপদ মাসে {amount}, এতে কেয়ারার দেখা ও বুক করা যায়। প্রতিটি শিফটের দাম আলাদা।",
      caregiver: "কেয়ারগিভার", rn: "নিবন্ধিত নার্স",
      p12day: "১২ ঘণ্টার দিনের শিফট", p12night: "১২ ঘণ্টার রাতের শিফট", p24: "২৪ ঘণ্টা (দুজন কেয়ারার)", pVisit: "প্রসিডিউর ভিজিট",
      priceNote: "নিজের পছন্দের সময়ের দাম দিন ও রাতের রেটের অনুপাতে হিসাব হয়।",
      carerTitle: "আপনি কি ডিএনসির নার্স বা শিক্ষার্থী?",
      carerLead: "কাছাকাছি শিফট পান, প্রতিটি শিফট ফির {pct}% রাখুন, আর পেছনে থাকুক একটি নিরাপত্তা ব্যবস্থা।",
      faqTitle: "সাধারণ প্রশ্নোত্তর",
      faqLead: "কেয়ারার, নিরাপত্তা, বুকিং ও মূল্য সম্পর্কে গুরুত্বপূর্ণ তথ্য।",
      faqSearchPh: "প্রশ্ন খুঁজুন (যেমন: দাম, রাত, বাতিল)...",
      faqEmpty: "এই নামে কোনো প্রশ্ন পাওয়া যায়নি।",
      faq: [
        ["কেয়ারাররা কারা?", "ড্যাফোডিল নার্সিং কলেজ থেকে পাশ করা নিবন্ধিত নার্স (ঢাকা বিশ্ববিদ্যালয়ের অধিভুক্ত ও বিএনএমসি নিবন্ধিত), এবং দৈনন্দিন অ-চিকিৎসা সেবার জন্য ডিএনসির তত্ত্বাবধানে থাকা নার্সিং শিক্ষার্থী।"],
        ["ডিএনসির প্রাতিষ্ঠানিক অধিভুক্তি কী কী?", "ড্যাফোডিল নার্সিং কলেজ ড্যাফোডিল গ্রুপের একটি প্রতিষ্ঠান, ঢাকা বিশ্ববিদ্যালয়ের (ঢাবি) অধিভুক্ত, এবং বাংলাদেশ নার্সিং ও মিডওয়াইফারি কাউন্সিলের (বিএনএমসি) লাইসেন্সিং মানদণ্ড অনুসরণ করে।"],
        ["নারী কেয়ারার চাওয়া যাবে কি?", "হ্যাঁ। নারী বা পুরুষ কেয়ারার বেছে নিতে পারেন। নারী কেয়ারাররা রাতের শিফট করেন কেবল তখনই, যখন বাড়িতে আরেকজন প্রাপ্তবয়স্ক নারী থাকেন।"],
        ["বাতিল করতে চাইলে কী হবে?", "কেয়ারার গ্রহণ করার আগে বাতিল করা বিনামূল্যে। এরপর সামান্য বুকিং ফি ও যাতায়াত খরচ লাগতে পারে।"],
        ["এটি কি জরুরি সেবা?", "না। জরুরি অবস্থায় ৯৯৯-এ কল করুন। ডিএনসি কেয়ার পরিকল্পিত হোম কেয়ারের জন্য।"]
      ],
      finalTitle: "ঘরেই নির্ভরযোগ্য সেবার ব্যবস্থা করুন",
      finalLead: "সেবার ধরন বাছুন, যাচাইকৃত ডিএনসি প্রোফাইল দেখুন এবং এক জায়গা থেকেই প্রতিটি শিফট পরিচালনা করুন।"
    },
    welcome: {
      kicker: "ড্যাফোডিল নার্সিং কলেজ",
      title: "ডিএনসি-প্রশিক্ষিত ও যাচাইকৃত কেয়ারারদের হোম কেয়ার",
      lead: "ঢাকার জন্য ডিএনসি-যাচাইকৃত নার্স ও শিক্ষার্থী কেয়ারগিভার খুঁজুন।",
      points: [
        "প্রত্যেক নার্স ও কেয়ারগিভার ডিএনসির নিজস্ব রেকর্ড থেকে যাচাইকৃত",
        "প্রতিটি শিফটে নিরাপত্তা ব্যবস্থা কেয়ারার ও পরিবার দুপক্ষকেই সুরক্ষা দেয়",
        "ডিএনসি কেয়ারের মাধ্যমে নিরাপদে পেমেন্ট, দরজায় নগদ টাকা নয়"
      ],
      start: "হোম কেয়ার বুক করুন"
    },
    home: {
      hello: "পরিবারের ওয়ার্কস্পেস",
      lead: "আপনার বুকিং, সংরক্ষিত রোগীর প্রোফাইল ও শিফট রসিদ পরিচালনা করুন।",
      book: "নতুন বুকিং",
      smart: "দ্রুত অনুরোধ",
      samples: [
        "অস্ত্রোপচারের পর বাড়িতে নার্সের সেবা",
        "বয়স্ক মা-বাবার জন্য রাতের কেয়ারগিভার",
        "বাড়িতে ইনজেকশন বা আইভি",
        "শিশুর জন্য কেয়ারগিভার, বিশেষ চাহিদাসহ"
      ],
      patients: "সংরক্ষিত রোগী",
      addPatient: "রোগী যোগ করুন",
      editPatient: "সম্পাদনা",
      deletePatient: "মুছুন",
      savePatient: "রোগী সংরক্ষণ করুন",
      patientNotes: "অতিরিক্ত নোট (ঐচ্ছিক)",
      patientNotesPh: "অ্যালার্জি, চলাফেরার তথ্য, ওষুধ...",
      patient: "{name} · {age} · {area}",
      useForBooking: "বুক করুন",
      bookingsTitle: "আমার বুকিং",
      noBookings: "এখনো কোনো বুকিং নেই। নতুন বুকিং করলে আগমন পিন, শিফটের আপডেট ও রসিদ এখানে দেখা যাবে।",
      trackShift: "শিফট দেখুন",
      viewReceipt: "রসিদ",
      rebook: "আবার বুক করুন",
      cancelBooking: "বাতিল",
      cancelled: "বাতিলকৃত",
      leaveReview: "রিভিউ দিন",
      reviewed: "রিভিউ সম্পন্ন",
      writeReview: "এই শিফট সম্পর্কে মতামত লিখুন",
      reviewPh: "সময়নিষ্ঠা, সেবার মান ও যোগাযোগ কেমন ছিল?",
      submitReview: "রিভিউ সংরক্ষণ করুন",
      reviewSaved: "রিভিউ সংরক্ষিত হয়েছে",
      activeBadge: "চলমান",
      completedBadge: "সম্পন্ন",
      summaryTitle: "বুকিং সারসংক্ষেপ",
      responseAvg: "গড়ে ~{n} মিনিটে উত্তর",
      languages: "ভাষা",
      about: "অভিজ্ঞতা ও পরিচিতি",
      reviewsTitle: "পরিবারের রিভিউ",
      noReviews: "এই কেয়ারারের জন্য এখনো কোনো লিখিত রিভিউ নেই।",
      receiptTitle: "ডিএনসি কেয়ার · শিফট রসিদ",
      issued: "প্রকাশের তারিখ",
      bookingRef: "রেফারেন্স",
      paymentMode: "পেমেন্ট",
      vitalsTitle: "সংরক্ষিত কেয়ার লগ",
      exportOk: "তথ্য ডাউনলোড হয়েছে",
      resetConfirm: "এই ব্রাউজারে সংরক্ষিত সব বুকিং, রোগী ও রিভিউ মুছে ফেলতে চান?",
      record: "এই ব্রাউজারে সংরক্ষিত"
    },
    persona: { patient: "রহিমা খাতুন", father: "আব্দুল করিম", child: "আরিফ", address: "বাড়ি ১২, রোড ৫, উত্তরা সেক্টর ৬" },
    relations: { mother: "মা", father: "বাবা", child: "ছেলে বা মেয়ে", spouse: "স্বামী/স্ত্রী", other: "অন্যান্য" },
    book: {
      kicker: "প্রশ্ন {n} / ৪",
      q1: "কার সেবা প্রয়োজন?", name: "রোগীর নাম", age: "বয়স (বছর)", relation: "সম্পর্ক",
      errAge: "০ থেকে ১৩০-এর মধ্যে বয়স লিখুন।",
      childAuto: "বয়স ১৮-এর কম, তাই শুধু শিশু-সেবায় অভিজ্ঞ কেয়ারারদের দেখানো হবে।",
      special: "শিশুর মতো যত্ন প্রয়োজন, যেমন অটিজম বা বিকাশজনিত চাহিদা",
      address: "ঠিকানা",
      q2: "কী ধরনের সাহায্য দরকার?",
      q2lead: "প্রযোজ্য সবগুলো বেছে নিন। চিকিৎসা-সংক্রান্ত কাজ শুধু নিবন্ধিত নার্সরা (আরএন) করেন।",
      rnOnly: "শুধু আরএন", errNeeds: "অন্তত একটি বেছে নিন।",
      q3: "কবে?", date: "শুরুর তারিখ", endDate: "শেষের তারিখ", dates: "তারিখ", shift: "শিফট", repeat: "কত দিন",
      startTime: "শুরুর সময়", endTime: "শেষের সময়",
      customHint: "একজন কেয়ারার সর্বোচ্চ ১২ ঘণ্টা কাজ করেন।",
      customLabel: "{from} থেকে {to} · {h} ঘণ্টা",
      errPast: "এই সময় পেরিয়ে গেছে। পরের কোনো তারিখ বা সময় বেছে নিন।",
      errRange: "শেষের তারিখ শুরুর তারিখের আগে হতে পারে না।",
      errLong: "একবারে সর্বোচ্চ ৬০ দিন বুক করা যায়।",
      errHours: "নিজের পছন্দের শিফট ১ থেকে ১২ ঘণ্টা হতে পারে। দিনরাত সেবার জন্য ২৪ ঘণ্টা বেছে নিন।",
      days: "{n} দিন", day1: "১ দিন",
      shifts: {
        day: "দিন · সকাল ৮টা থেকে রাত ৮টা",
        night: "রাত · রাত ৮টা থেকে সকাল ৮টা",
        full: "২৪ ঘণ্টা · দিন ও রাত, দুজন কেয়ারার",
        visit: "প্রসিডিউর ভিজিট · সর্বোচ্চ ২ ঘণ্টা",
        custom: "নিজের পছন্দের সময়"
      },
      visitRn: "প্রসিডিউর ভিজিট শুধু আরএন করেন।",
      q4: "কোথায়, এবং কে?", area: "এলাকা", gender: "পছন্দের কেয়ারার",
      genders: { any: "কোনো পছন্দ নেই", female: "নারী কেয়ারার", male: "পুরুষ কেয়ারার" },
      woman: "রাতে বাড়িতে একজন প্রাপ্তবয়স্ক নারী থাকবেন",
      womanHint: "নারী কেয়ারাররা রাতের শিফট করেন কেবল তখনই, যখন বাড়িতে আরেকজন প্রাপ্তবয়স্ক নারী থাকেন।",
      reviewTitle: "আপনার অনুরোধ মিলিয়ে নিন",
      reviewLead: "আমরা এভাবে বুঝেছি। চাইলে বদলে নিন, অথবা কেয়ারার খুঁজুন।",
      edit: "বদলান", find: "যাচাইকৃত কেয়ারার খুঁজুন"
    },
    needs: {
      elderly: "বয়স্ক ও ডিমেনশিয়া সেবা",
      mobility: "চলাফেরা, খাওয়ানো ও পরিচ্ছন্নতা",
      childcare: "শিশু ও নবজাতকের সেবা",
      postop: "অস্ত্রোপচার-পরবর্তী ক্ষত পরিচর্যা",
      iv: "ইনজেকশন, আইভি ও ভাইটালস",
      stroke: "স্ট্রোক, ক্যাথেটার ও টিউব পরিচর্যা"
    },
    areas: {
      uttara: "উত্তরা", mirpur: "মিরপুর ও পল্লবী", kazipara: "কাজীপাড়া ও শেওড়াপাড়া",
      agargaon: "আগারগাঁও", farmgate: "ফার্মগেট ও কারওয়ান বাজার", motijheel: "শাহবাগ ও মতিঝিল"
    },
    tier: { rn: "নিবন্ধিত নার্স", caregiver: "কেয়ারগিভার · ডিএনসি শিক্ষার্থী নার্স" },
    match: {
      title: "{n} জন যাচাইকৃত কেয়ারার মিলেছে", title1: "১ জন যাচাইকৃত কেয়ারার মিলেছে",
      none: "আপনার সব পছন্দের সাথে মেলে এমন কেয়ারার এখনো নেই।",
      closestTitle: "কাছাকাছি উপযুক্ত কেয়ারার",
      outside: "সাধারণত আপনার এলাকার বাইরে কাজ করেন",
      noneHint: "এঁরা সবচেয়ে কাছাকাছি উপযুক্ত; চাইলে বুক করতে বা পছন্দ বদলাতে পারেন।",
      locked: "যাচাইকৃত কেয়ারার {n}",
      unlockTitle: "তাঁরা কারা, দেখুন",
      unlockBody: "নাম, ছবি, যোগ্যতা ও রিভিউ দেখতে এবং বুক করতে মাসে {amount}-এ ডিএনসি কেয়ারের সদস্য হোন। যেকোনো সময় বাতিল করা যায়।",
      unlockBtn: "মাসে {amount}-এ সদস্য হোন (নমুনা বিকাশ)",
      unlocked: "সদস্যপদ চালু: মাসে {amount}।",
      covers: "{b}টির মধ্যে {a}টি প্রয়োজন পূরণ করেন",
      rating: "{r} রেটিং · {n}টি শিফট",
      view: "প্রোফাইল দেখুন",
      nightFilter: "রাতে বাড়িতে প্রাপ্তবয়স্ক নারী না থাকায় এই শিফটে নারী কেয়ারারদের দেখানো হচ্ছে না।",
      clinicalNote: "আপনার অনুরোধে চিকিৎসা-সংক্রান্ত কাজ আছে, তাই শুধু নিবন্ধিত নার্সদের দেখানো হচ্ছে।",
      filterAll: "সবাই", filterRn: "নার্স (RN)", filterCg: "কেয়ারগিভার",
      sortBest: "সেরা মিল", sortPrice: "কম দাম", sortRating: "সেরা রেটিং",
      noFilterRes: "এই ফিল্টারে কেউ নেই। সব ম্যাচ দেখানো হচ্ছে।"
    },
    carer: {
      verified: "ডিএনসির রেকর্ড থেকে যাচাইকৃত",
      reg: "নিবন্ধন (নমুনা)", checked: "সর্বশেষ যাচাই",
      exp: "{n} বছরের অভিজ্ঞতা", student: "শিক্ষার্থী কেয়ারার, ডিএনসির তত্ত্বাবধানে",
      skills: "যে কাজে সাহায্য করেন", zones: "কাজের এলাকা", reviews: "পরিবারের রিভিউ",
      review1: "প্রতিদিন সময়মতো এসেছেন এবং বাবাকে প্রতিটি ধাপ বুঝিয়ে বলেছেন।",
      review2: "ড্রেসিংয়ে খুব যত্নশীল। আমরা আবার বুক করেছি।",
      plusTitle: "আপনার সদস্যপদ · মাসে {amount}",
      plusBody: "কেয়ারারের পূর্ণ প্রোফাইল, বুকিং, কেয়ার পয়েন্ট এবং কেয়ারার বাতিল করলে বিকল্প কেয়ারার।",
      plusLater: "অ্যাকাউন্ট থেকে যেকোনো সময় বাতিল করা যায়",
      book: "{name}-কে বুক করুন"
    },
    kyc: {
      title: "আপনার অ্যাকাউন্ট যাচাই করুন",
      lead: "অ্যাকাউন্টধারীর জন্য একবারের যাচাই, বিকাশ বা ব্যাংক অ্যাকাউন্ট খোলার মতো। এতে কেয়ারাররা জানেন কার বাড়িতে যাচ্ছেন।",
      steps: {
        phone: { title: "মোবাইল নম্বর", desc: "এসএমএসে একটি ওয়ান-টাইম কোড পাঠানো হবে", btn: "কোড পাঠান", done: "০১XXX-XXX১২৩ · যাচাই হয়েছে" },
        nid: { title: "এনআইডি নম্বর", desc: "আপনার জাতীয় পরিচয়পত্র নম্বর ও জন্মতারিখ", btn: "এনআইডি দিন", done: "XXXX XXX ৪৮২১ · মিলেছে" },
        card: { title: "এনআইডি কার্ডের ছবি", desc: "কার্ডের সামনে ও পেছনের ছবি", btn: "ছবি তুলুন", done: "সামনে ও পেছনে · স্পষ্ট" },
        face: { title: "লাইভ মুখ যাচাই", desc: "ক্যামেরার দিকে তাকিয়ে ধীরে মাথা ঘোরান", btn: "যাচাই শুরু", done: "এনআইডির ছবির সাথে মিলেছে" }
      },
      sample: "সব নমুনা তথ্য দিয়ে পূরণ করুন",
      note: "শুধু ডেমো: কোনো আসল পরিচয়পত্র, ছবি বা ফোন নম্বর নেওয়া হয় না।",
      onceDone: "যাচাই সম্পন্ন। পরের বুকিংগুলোতে আর জিজ্ঞেস করা হবে না।",
      cont: "পেমেন্টে যান"
    },
    checkout: {
      title: "দেখে নিন ও পেমেন্ট করুন",
      carer: "কেয়ারার", patient: "রোগী", starts: "শুরু", shift: "শিফট",
      fee: "{n} × {price}", total: "এখন পরিশোধ করুন", address: "ঠিকানা",
      rxTitle: "ডাক্তারের প্রেসক্রিপশন",
      rxBody: "ইনজেকশন, আইভি, ক্ষত ও টিউব পরিচর্যার জন্য প্রয়োজন।",
      rxBtn: "নমুনা প্রেসক্রিপশন যুক্ত করুন", rxDone: "প্রেসক্রিপশন যুক্ত হয়েছে",
      needRx: "আগে প্রেসক্রিপশন যুক্ত করুন।",
      payTitle: "কীভাবে পেমেন্ট করবেন",
      platform: "ডিএনসি কেয়ারের মাধ্যমে পেমেন্ট",
      platformPts: [
        "শিফট শেষ না হওয়া পর্যন্ত টাকা নিরাপদে রাখা হয়",
        "কেয়ারার বাতিল করলে বিকল্প কেয়ারার",
        "বাতিলকরণ নীতি অনুযায়ী টাকা ফেরত",
        "কেয়ার পয়েন্ট অর্জন: ১ পয়েন্ট = ৳১"
      ],
      methods: { bkash: "বিকাশ", nagad: "নগদ", card: "কার্ড" },
      direct: "সরাসরি কেয়ারারকে পেমেন্ট",
      directPts: ["টাকা ফেরত বা বিকল্প কেয়ারার নেই", "কেয়ার পয়েন্ট নেই", "বিরোধে ডিএনসি কেয়ার সাহায্য করতে পারবে না"],
      cancelTitle: "বাতিলকরণ নীতি",
      cancelRows: [
        "কেয়ারার গ্রহণ করার আগে: বিনামূল্যে",
        "কেয়ারার গ্রহণ করার পর: {fee} বুকিং ফি",
        "কেয়ারার রওনা দেওয়ার পর: {travel} যাতায়াত + {fee}",
        "দরজা থেকে ফিরিয়ে দিলে: {travel} যাতায়াত + ১ ঘণ্টা + {fee}",
        "কেয়ারার অনেক দেরি করলে, দেখানো ব্যক্তি না হলে বা কাজের উপযুক্ত না থাকলে পুরো টাকা ফেরত"
      ],
      confirm: "বুকিং নিশ্চিত করুন"
    },
    confirmed: {
      title: "আপনার কেয়ারার বুক হয়েছে",
      ref: "বুকিং {id}",
      pin: "আগমন পিন",
      pinNote: "কেয়ারার দরজায় এলে এই পিনটি দিন। তাঁর আসার আগে কাউকে জানাবেন না।",
      nextTitle: "এরপর যা হবে",
      next: [
        "{name} শিফটটি নিশ্চিত করবেন",
        "আপনি শিফটের অবস্থা সরাসরি দেখতে পারবেন",
        "প্রতিটি ভিজিটের পর কেয়ার লগ স্বাস্থ্য রেকর্ডে যুক্ত হবে"
      ],
      track: "শিফট অনুসরণ করুন"
    },
    status: {
      title: "শিফটের অবস্থা",
      steps: {
        confirmed: "নিশ্চিত", onway: "পথে আছেন", arrived: "পৌঁছেছেন, পিন যাচাই হয়েছে",
        inprogress: "শিফট চলছে", finished: "শেষ, কেয়ার লগ প্রস্তুত"
      },
      sim: "পরবর্তী আপডেট দেখুন",
      done: "এরপর: একই শিফট নার্সের দিক থেকে দেখুন।",
      toNurse: "নার্সের ভিউতে যান",
      eta: "প্রায় ২০ মিনিট দূরে",
      home: "বাড়ি"
    },
    nurse: {
      hello: "শুভেচ্ছা, {name}",
      lead: "আপনার জন্য একটি নতুন কাজের অনুরোধ এসেছে।",
      offer: "নতুন কাজ",
      patient: "রোগী", needs: "প্রয়োজনীয় সেবা", shift: "শিফট", address: "ঠিকানা",
      addressHidden: "গ্রহণ করার পর দেখা যাবে",
      rx: "যুক্ত আছে", earn: "আপনার আয়", earnNote: "ডিএনসি কেয়ারের ১৫% ফি বাদে, এই বুকিংয়ের সব শিফট মিলিয়ে।",
      accept: "কাজটি গ্রহণ করুন", decline: "প্রত্যাখ্যান",
      declined: "প্রত্যাখ্যাত। আসল অ্যাপে কাজটি পরের কেয়ারারের কাছে যাবে। ডেমো চালিয়ে যেতে গ্রহণ করুন।",
      call: "পরিবারকে কল করুন (গোপন নম্বর)", callToast: "গোপন নম্বর কল প্রস্তুত (শুধু ডেমো — কোনো কল করা হয়নি)", start: "শুরু: সেলফি যাচাই",
      selfieTitle: "সেলফি যাচাই",
      selfieLead: "শিফটের আগে নিশ্চিত করুন যে এটি আপনিই। আপনার মুখ ডিএনসির রেকর্ডের সাথে মেলানো হয়।",
      selfieBtn: "নমুনা সেলফি তুলুন", selfieOk: "ডিএনসির রেকর্ডের সাথে মিলেছে", toArrive: "আমি পৌঁছেছি",
      arriveTitle: "পরিবারের পিন লিখুন",
      arriveLead: "পরিবারের কাছ থেকে ৪ অঙ্কের আগমন পিন জেনে নিন।",
      pinHint: "ডেমো সংকেত: এই বুকিংয়ের পিন {pin}",
      useDemoPin: "পরিবারের পিন ব্যবহার করুন ({pin})",
      demoTry: "ডেমো: ট্যাপ করে দেখুন",
      useCheckin: "চেক-ইন ({pin})",
      useDuress: "বিপদ পিন ({pin})",
      pinWrong: "পিন মেলেনি। পরিবারকে আবার জিজ্ঞেস করুন।",
      verify: "যাচাই করে শিফট শুরু করুন",
      shiftTitle: "শিফট চলছে",
      nextCheck: "পরবর্তী চেক-ইন",
      skip: "চেক-ইনে চলে যান (ডেমো)",
      pinsHint: "ডেমো পিন: চেক-ইন {ok} · বিপদ {duress}",
      checkedIn: "চেক-ইন হয়েছে। পরবর্তী চেক-ইন ৬০ মিনিট পর।",
      duressNote: "শুধু ডেমো: এটি সাধারণ চেক-ইনের মতো দেখালেও রেসপন্স ডেস্কে নীরবে সতর্কবার্তা গেছে। পরিবার কিছুই দেখে না।",
      checklist: "আজকের কাজ",
      tasks: ["ভাইটালস পরীক্ষা ও লিখে রাখা", "প্রেসক্রিপশন অনুযায়ী ওষুধ দেওয়া", "ক্ষতের ড্রেসিং বদলানো", "হাঁটা ও পরিচ্ছন্নতায় সাহায্য"],
      logBtn: "কেয়ার লগ লিখে শেষ করুন", leave: "নিরাপদে চলে যান",
      checkTitle: "চেক-ইনের সময় হয়েছে",
      checkLead: "আপনি নিরাপদ আছেন তা নিশ্চিত করতে চেক-ইন পিন লিখুন।",
      checkBtn: "চেক-ইন", miss: "এই চেক-ইন বাদ দিন (ডেমো)", checkWrong: "পিন ভুল।",
      escTitle: "চেক-ইন বাদ পড়েছে",
      escLead: "প্রথম ধাপগুলো স্বয়ংক্রিয়। ১৫ মিনিটে একজন মানুষ যুক্ত হন।",
      escSteps: [
        "চেক-ইনের সময়: নার্সের ফোনে বার্তা",
        "+৫ মিনিট: নার্সকে এসএমএস ও স্বয়ংক্রিয় কল",
        "+১০ মিনিট: নার্স ঠিক আছেন কি না পরিবারকে জিজ্ঞেস",
        "+১৫ মিনিট: রেসপন্স ডেস্ক নার্স ও পরিবারকে কল করে"
      ],
      escNext: "পরবর্তী ধাপ", escCheckin: "নার্স এখন চেক-ইন করলেন",
      escFine: "সব ঠিক আছে", escEmergency: "জরুরি অবস্থা",
      escResolved: "সমাধান হয়েছে এবং লিখে রাখা হয়েছে।",
      escEmergencyDone: "আসল সেবায় এখন এজেন্ট ৯৯৯ ও জরুরি যোগাযোগে কল করবেন।",
      sosHold: "এসওএস-এর জন্য চেপে ধরুন", sosHolding: "চেপে ধরে রাখুন…",
      sosCount: "{n} সেকেন্ডে এসওএস যাবে", sosCancel: "বাতিল",
      sosTitle: "এসওএস পাঠানো হয়েছে",
      sosLead: "এখন ফোনের ডায়ালারে ৯৯৯ খুলবে। ডিসপ্যাচারকে এই তথ্যগুলো বলুন:",
      sosAlerts: "ডিএনসি কেয়ারের রেসপন্স ডেস্ক ও জরুরি যোগাযোগেও সতর্কবার্তা যায়।",
      sosNote: "শুধু ডেমো: কোনো কল করা হয়নি, কিছু পাঠানো হয়নি।",
      backStory: "গল্পে ফিরে যান",
      leaveTitle: "নিরাপদে শিফট ছেড়ে যান",
      leaveLead: "কারণ বেছে নিন। আপনি যাতায়াত ও ১ ঘণ্টার পারিশ্রমিক পাবেন, আর রেসপন্স ডেস্ক পরিবারকে কল করবে।",
      reasons: { harass: "হয়রানি বা হুমকি", health: "গোপন রাখা সংক্রামক বা মানসিক রোগ", nowoman: "রাতে কোনো প্রাপ্তবয়স্ক নারী নেই", other: "অন্য নিরাপত্তা উদ্বেগ" },
      leaveBtn: "চলে যান ও ডিএনসি কেয়ারকে জানান",
      leftTitle: "আপনি এখন চলে যেতে পারেন",
      leftLead: "রেসপন্স ডেস্ককে জানানো হয়েছে, তারা বিষয়টি পর্যালোচনা করবে। আপনি যাতায়াত ও ১ ঘণ্টার পারিশ্রমিক পাবেন।",
      logTitle: "কেয়ার লগ",
      bp: "রক্তচাপ", sugar: "রক্তে শর্করা (mmol/L)", temp: "তাপমাত্রা (°F)",
      meds: "দেওয়া ওষুধ", notes: "পরিবারের জন্য নোট",
      medsSample: "দুপুর ২টায় প্যারাসিটামল ৫০০ মি.গ্রা.",
      notesSample: "ক্ষত পরিষ্কার, ড্রেসিং বদলানো হয়েছে। সাহায্য নিয়ে ১০ মিনিট হেঁটেছেন। দুপুরে ভালোভাবে খেয়েছেন।",
      submit: "কেয়ার লগ পাঠিয়ে শিফট শেষ করুন",
      doneTitle: "শিফট শেষ",
      doneLead: "কেয়ার লগ এখন {patient}-এর স্বাস্থ্য রেকর্ডে আছে।",
      earned: "এই শিফটের আয়",
      seeFamily: "পরিবারের দিক থেকে দেখুন"
    },
    soon: {
      nurseTitle: "নার্সের ভিউ",
      nurseBody: "কাজের অফার, সেলফি যাচাই, আগমন পিন, চেক-ইন, বিপদ পিন ও এসওএস আসছে স্প্রিন্ট ২-এ।",
      opsTitle: "অপারেশনস ভিউ",
      opsBody: "সারসংক্ষেপ, লাইভ শিফট বোর্ড ও অ্যালার্ট কনসোল আসছে স্প্রিন্ট ৩-এ।",
      back: "পরিবারের গল্পে ফিরে যান"
    },
    guide: {
      home: "আপনি সুমি। আপনার ৭২ বছরের মা হিপ সার্জারির পর উত্তরায় বাড়িতে আছেন। তাঁর জন্য কেয়ারার বুক করুন, অথবা একটি নমুনা অনুরোধে ট্যাপ করুন।",
      book: "উত্তরগুলো আগে থেকে পূরণ করা আছে। চাইলে বদলান, তারপর এগিয়ে যান।",
      review: "অনুরোধটি মিলিয়ে নিন। লিখে পাঠানো অনুরোধ এখানেই বোঝা যাবে।",
      matches: "শুধু এলাকা, প্রয়োজন ও আপনার পছন্দের সাথে মেলে এমন কেয়ারাররাই দেখা যাচ্ছেন। মাসে ৳৩০-এর সদস্যপদে জানতে পারবেন তাঁরা কারা।",
      carer: "যোগ্যতার তথ্য সরাসরি ডিএনসির রেকর্ড থেকে আসে, তাই পরিবার নিশ্চিন্তে বিশ্বাস করতে পারে।",
      kyc: "পরিবারও যাচাই করা হয়, এতে কেয়ারাররা নিরাপদ থাকেন। \"সব নমুনা তথ্য দিয়ে পূরণ করুন\" চাপুন।",
      checkout: "পেমেন্টের আগেই দাম, বাতিলকরণ নীতি ও নিরাপদ পেমেন্টের উপায় দেখানো হয়।",
      confirmed: "পিন প্রমাণ করে যে সঠিক কেয়ারার এসেছেন।",
      status: "শিফটের অগ্রগতি দেখতে \"পরবর্তী আপডেট দেখুন\" চাপুন।",
      nurse: "এখন আপনি নার্স। সুমি এইমাত্র যে কাজটি বুক করেছেন, তা গ্রহণ করুন।",
      selfie: "প্রতিটি শিফট শুরু হয় ডিএনসির রেকর্ডের সাথে মেলানো সেলফি দিয়ে।",
      arrive: "পরিবারের পিন প্রমাণ করে সঠিক নার্স সঠিক বাড়িতে পৌঁছেছেন।",
      shift: "চেষ্টা করুন: চেক-ইনে যান, বিপদ পিন ব্যবহার করুন, বা লাল এসওএস বোতাম চেপে ধরুন।",
      escalation: "চেক-ইন বাদ পড়লে কীভাবে ১৫ মিনিটে একজন মানুষ যুক্ত হন, ধাপে ধাপে দেখুন।",
      sos: "এসওএস-এ ৩ সেকেন্ড চেপে ধরতে হয় আর ৫ সেকেন্ডের কাউন্টডাউন থাকে, তাই ভুলবশত চালু হয় না।",
      leave: "অনিরাপদ বাড়ি থেকে কেয়ারার চলে যেতে পারেন এবং তবুও পারিশ্রমিক পান।",
      log: "কেয়ার লগ সরাসরি পরিবার ও রোগীর স্বাস্থ্য রেকর্ডে যায়।",
      done: "পরিবারের দিক থেকে শেষ হওয়া শিফট দেখতে নিচে চাপুন।",
      ops: "অপারেশনসের অংশ পরবর্তী একটি স্প্রিন্টে আসছে।"
    },
    contact: {
      address: "ড্যাফোডিল নার্সিং কলেজ · বাড়ি ০২, রোড ০১, সেক্টর ০৬, উত্তরা, ঢাকা ১২৩০",
      phone: "+৮৮০ ১৭১৩-৪৯৩২৬২"
    },
    footer: {
      line: "© ২০২৬ ড্যাফোডিল নার্সিং কলেজ · ডিএনসি কেয়ার ডেমো",
      policies: "নীতিমালা"
    },
    policy: {
      intro: "আলোচনার জন্য খসড়া। চূড়ান্ত ভাষা বাংলাদেশের একজন আইনজীবীর পর্যালোচনা প্রয়োজন।",
      terms: { title: "সেবার শর্তাবলি", points: [
        "ডিএনসি কেয়ার পরিবারগুলোকে ড্যাফোডিল নার্সিং কলেজের প্রশিক্ষিত ও যাচাইকৃত নার্স ও কেয়ারগিভারদের সাথে যুক্ত করে।",
        "পরিবার ও কেয়ারার দুপক্ষকেই সঠিক তথ্য দিতে হবে এবং নিরাপত্তা নিয়ম মানতে হবে।",
        "শর্ত ভঙ্গ করলে অ্যাকাউন্ট স্থগিত হতে পারে। এই শর্তাবলি বাংলাদেশের আইন অনুসরণ করে।"
      ]},
      privacy: { title: "গোপনীয়তা নীতি", points: [
        "বুকিংয়ের জন্য যা দরকার শুধু তা-ই নেওয়া হয়: যোগাযোগের তথ্য, পরিচয় যাচাই, আপনার যুক্ত করা স্বাস্থ্য রেকর্ড এবং শিফটের সময় অবস্থান।",
        "কেয়ারাররা রোগীর স্বাস্থ্য তথ্য শুধু নিজের শিফটের সময় দেখতে পান।",
        "আপনি যেকোনো সময় তথ্য মুছে ফেলার অনুরোধ করতে পারেন।"
      ]},
      disclaimer: { title: "দায়মুক্তি", points: [
        "ডিএনসি কেয়ার কোনো হাসপাতাল বা জরুরি সেবা নয়, এবং ডাক্তারের বিকল্প নয়।",
        "সেবাটি যেমন আছে তেমনভাবে দেওয়া হয়। সবসময় কেয়ারার পাওয়া যাবে, এমন নিশ্চয়তা নেই।",
        "ডিএনসি কেয়ার কোনো বিমা সুবিধা দেয় না। আমাদের দায় শর্তাবলিতে উল্লিখিত সীমার মধ্যে।"
      ]},
      refund: { title: "ফেরত ও বাতিলকরণ", points: [
        "কেয়ারার গ্রহণ করার আগে বিনামূল্যে বাতিল করা যায়। এরপর বুকিং ফি ও যাতায়াত খরচ লাগতে পারে।",
        "মাসিক সদস্যপদ যেকোনো সময় বাতিল করা যায়, মাস শেষে বন্ধ হয়।",
        "কেয়ারার অনেক দেরি করলে, দেখানো ব্যক্তি না হলে বা কাজের উপযুক্ত না থাকলে পুরো টাকা ফেরত।"
      ]},
      safety: { title: "নিরাপত্তা নীতি", points: [
        "প্রতিটি শিফট আগমন পিন দিয়ে শুরু হয়, আর কেয়ারার নিয়মিত চেক-ইন করেন।",
        "ইনজেকশন, আইভি, ক্ষত ও টিউব পরিচর্যার জন্য ডাক্তারের প্রেসক্রিপশন লাগে।",
        "অনিরাপদ বাড়ি থেকে কেয়ারার চলে যেতে পারেন এবং তবুও পারিশ্রমিক পাবেন। প্রতিটি ঘটনা পর্যালোচনা করা হয়।"
      ]},
      conduct: { title: "কেয়ারারের আচরণবিধি", points: [
        "রোগী, পরিবার ও তাঁদের গোপনীয়তাকে সম্মান করুন।",
        "যে কাজের যোগ্যতা আছে এবং যে কাজে বুক করা হয়েছে, শুধু সেটুকুই করুন।",
        "যেকোনো ঘটনা সঙ্গে সঙ্গে ডিএনসি কেয়ারকে জানান।"
      ]},
      consent: { title: "স্বাস্থ্য রেকর্ডের সম্মতি", points: [
        "স্বাস্থ্য রেকর্ডে আপনি বা কেয়ারার যে ওষুধ, রিপোর্ট, ভাইটালস ও কেয়ার লগ যুক্ত করেন তা থাকে।",
        "লিংক শেয়ার না করলে শুধু আপনার পরিবার ও দায়িত্বরত কেয়ারার এটি দেখতে পান।",
        "আপনি যেকোনো সময় সম্মতি তুলে নিয়ে রেকর্ড মুছে ফেলতে পারেন।"
      ]}
    }
  }
};
