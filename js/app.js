// DNC Care — static client-side app with versioned localStorage persistence.
// Works seamlessly on GitHub Pages and Cloudflare Pages with zero backend required.
const STORE_KEY = "dnccare-db-v2";
let lastCarer = null;

function localISO(d) {
  return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
}
function addDaysISO(iso, n) {
  const [y, m, d] = iso.split("-").map(Number);
  return localISO(new Date(y, m - 1, d + n));
}
function tomorrowISO() { return addDaysISO(localISO(new Date()), 1); }
function toMinutes(hhmm) { const [h, m] = hhmm.split(":").map(Number); return h * 60 + m; }

const SHIFT_TIMES = { day: ["08:00", "20:00"], night: ["20:00", "08:00"], full: ["08:00", "08:00"] };
const HOME = [23.8706, 90.3989];
const ROUTE = [[23.8612, 90.4006], [23.8634, 90.4003], [23.8659, 90.3999], [23.8683, 90.3994], HOME];
const CARER_AT = [ROUTE[0], ROUTE[2], HOME, HOME, HOME];
let liveMap = null, carerMarker = null;
let shiftTimer = null, holdTimer = null, countTimer = null;
const CHECK_SECONDS = 3600;
const STATUSES = ["confirmed", "onway", "arrived", "inprogress", "finished"];

function seedPatients() {
  return [
    {
      id: "p-seed-1",
      name: "Rahima Khatun",
      relation: "mother",
      age: 72,
      special: false,
      area: "uttara",
      address: "House 12, Road 5, Uttara Sector 6",
      notes: "Post-knee surgery recovery; prefers morning vitals check."
    }
  ];
}

function freshDraft() {
  return {
    patientId: "p-seed-1",
    patient: "Rahima Khatun",
    relation: "mother",
    age: 72,
    special: false,
    address: "House 12, Road 5, Uttara Sector 6",
    needs: ["postop", "mobility"],
    date: tomorrowISO(),
    endDate: addDaysISO(tomorrowISO(), 4),
    shift: "day",
    start: "10:00",
    end: "16:00",
    area: "uttara",
    gender: "any",
    womanPresent: false
  };
}

function freshState() {
  return {
    route: "/",
    booking: freshDraft(),
    patients: seedPatients(),
    bookings: [],
    reviews: [],
    activeBookingId: null,
    unlocked: false,
    kyc: { phone: false, nid: false, card: false, face: false },
    payMode: "platform",
    payMethod: "bkash",
    rxAttached: false,
    selectedId: null,
    confirmed: null,
    statusIdx: 0,
    nurse: {
      accepted: false, declined: false, selfie: false, pinInput: "", started: false,
      checkOpen: false, checkInput: "", notice: "", tasks: [],
      esc: 0, escResult: "", leaveReason: "", left: false
    },
    careLog: { bp: "", sugar: "", temp: "", meds: "", notes: "", sent: false }
  };
}

document.addEventListener("alpine:init", () => {
  Alpine.data("app", () => ({
    lang: "en",
    menuOpen: false,
    unlockOpen: false,
    policy: null,
    receiptBooking: null,
    patientModalOpen: false,
    patientForm: { id: null, name: "", relation: "mother", age: 70, special: false, area: "uttara", address: "", notes: "" },
    reviewModalBooking: null,
    reviewForm: { rating: 5, text: "" },
    error: "",
    heroTab: "shift",
    howStep: 0,
    estTier: "rn",
    estArea: "uttara",
    careQuery: "",
    faqQuery: "",
    matchFilter: "all",
    matchSort: "best",
    toast: "",
    toastTimer: null,
    ...freshState(),

    data: window.DATA,
    statuses: STATUSES,
    demoPins: { ok: "2580", duress: "9111" },
    secondsLeft: CHECK_SECONDS,
    sos: { hold: 0, count: 0 },
    kycSteps: [
      { id: "phone", icon: "smartphone" },
      { id: "nid", icon: "badge" },
      { id: "card", icon: "add_a_photo" },
      { id: "face", icon: "face" }
    ],
    cats: [
      { id: "elderly", icon: "elderly", rn: false },
      { id: "postop", icon: "healing", rn: true },
      { id: "iv", icon: "vaccines", rn: true },
      { id: "stroke", icon: "neurology", rn: true },
      { id: "childcare", icon: "child_care", rn: false },
      { id: "mobility", icon: "accessible", rn: false }
    ],
    policyKeys: ["terms", "privacy", "disclaimer", "refund", "safety", "conduct", "consent"],

    // ---------- Lifecycle ----------
    init() {
      this.loadStore();
      this.route = location.hash.slice(1) || "/";
      if (this.starts("/nurse")) this.ensureNurseBooking();
      if (this.is("/nurse/shift")) this.startShiftTimer();
      window.addEventListener("hashchange", () => this.onHash());
      window.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
          this.policy = null;
          this.menuOpen = false;
          this.unlockOpen = false;
          this.receiptBooking = null;
          this.patientModalOpen = false;
          this.reviewModalBooking = null;
          this.nurse.checkOpen = false;
        }
      });
      document.documentElement.lang = this.lang;
      this.$nextTick(() => this.initMotion());
    },
    loadStore() {
      let saved = null;
      try { saved = JSON.parse(localStorage.getItem(STORE_KEY) || "null"); } catch (e) { saved = null; }
      if (!saved || typeof saved !== "object") return;
      this.lang = saved.lang === "bn" ? "bn" : "en";
      const st = saved.state || {};
      const base = freshState();
      Object.keys(base).forEach((k) => {
        if (st[k] !== undefined && st[k] !== null) this[k] = st[k];
      });
      if (!Array.isArray(this.patients) || !this.patients.length) this.patients = seedPatients();
      if (!Array.isArray(this.bookings)) this.bookings = [];
      if (!Array.isArray(this.reviews)) this.reviews = [];
    },
    snapshot() {
      const s = {};
      Object.keys(freshState()).forEach((k) => {
        if (k === "route") return;
        s[k] = JSON.parse(JSON.stringify(this[k]));
      });
      return s;
    },
    save() {
      try {
        localStorage.setItem(STORE_KEY, JSON.stringify({
          version: 2,
          updatedAt: new Date().toISOString(),
          lang: this.lang,
          state: this.snapshot()
        }));
      } catch (e) { /* storage disabled */ }
    },
    exportData() {
      const payload = JSON.stringify({
        app: "DNC Care",
        exportedAt: new Date().toISOString(),
        lang: this.lang,
        patients: this.patients,
        bookings: this.bookings,
        reviews: this.reviews,
        kyc: this.kyc,
        unlocked: this.unlocked
      }, null, 2);
      const blob = new Blob([payload], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "dnc-care-backup-" + localISO(new Date()) + ".json";
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
      URL.revokeObjectURL(url);
      this.menuOpen = false;
      this.showToast(this.t("home.exportOk"));
    },
    resetDemo() {
      if (!window.confirm(this.t("home.resetConfirm"))) return;
      Object.assign(this, freshState());
      this.menuOpen = false;
      this.unlockOpen = false;
      this.receiptBooking = null;
      this.patientModalOpen = false;
      this.reviewModalBooking = null;
      try { localStorage.removeItem(STORE_KEY); } catch (e) { /* ignore */ }
      this.go("/");
    },

    // ---------- Motion & Utilities ----------
    scrollToSection(id) {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    },
    setHeroTab(tab) {
      this.heroTab = tab;
      this.$nextTick(() => this.animateSwap(".hero-pane-active"));
    },
    setHowStep(i) {
      this.howStep = i;
      this.$nextTick(() => this.animateSwap(".hw-pane-active"));
    },
    animateSwap(selector) {
      if (!window.gsap || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const el = document.querySelector(selector);
      if (el) window.gsap.fromTo(el, { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.2, ease: "power2.out", clearProps: "transform" });
    },
    initMotion() {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const run = () => {
        if (!window.gsap || !window.ScrollTrigger) return;
        const g = window.gsap;
        g.registerPlugin(window.ScrollTrigger);
        if (!this.is("/")) return;
        document.querySelectorAll(".nb-reveal").forEach((el) => {
          g.from(el, {
            opacity: 0, y: 16, duration: 0.45, ease: "power2.out", clearProps: "all",
            scrollTrigger: { trigger: el, start: "top 90%", once: true }
          });
        });
      };
      if (window.gsap && window.ScrollTrigger) run();
      else window.addEventListener("load", run, { once: true });
    },
    showToast(msg) {
      this.toast = msg;
      if (this.toastTimer) clearTimeout(this.toastTimer);
      this.toastTimer = setTimeout(() => { this.toast = ""; }, 2600);
    },
    copyText(val, label) {
      const done = () => this.showToast((label || this.t("common.copied")) + " · " + val);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(String(val)).then(done).catch(() => { this.fallbackCopy(val); done(); });
      } else { this.fallbackCopy(val); done(); }
    },
    fallbackCopy(val) {
      const ta = document.createElement("textarea");
      ta.value = String(val);
      ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); } catch (e) { /* ignore */ }
      document.body.removeChild(ta);
    },
    callFamily() { this.showToast(this.t("nurse.callToast")); },

    // ---------- i18n, Formatting & Routing ----------
    t(key, vars = {}) {
      const look = (dict) => key.split(".").reduce((o, k) => (o == null ? undefined : o[k]), dict);
      let s = look(window.I18N[this.lang]);
      if (s === undefined) s = look(window.I18N.en);
      if (s === undefined) return key;
      if (typeof s !== "string") return s;
      return s.replace(/\{(\w+)\}/g, (_, k) => (vars[k] !== undefined ? vars[k] : ""));
    },
    num(n) { return Number(n).toLocaleString(this.lang === "bn" ? "bn-BD" : "en-IN"); },
    digits(n) { return Number(n).toLocaleString(this.lang === "bn" ? "bn-BD" : "en-US", { useGrouping: false }); },
    money(n) { return "৳" + this.num(n); },
    date(iso) {
      if (!iso) return "";
      return new Date(iso + "T00:00:00").toLocaleDateString(this.lang === "bn" ? "bn-BD" : "en-GB",
        { weekday: "short", day: "numeric", month: "short" });
    },
    toggleLang() {
      this.lang = this.lang === "en" ? "bn" : "en";
      document.documentElement.lang = this.lang;
      this.save();
    },
    go(path) {
      this.error = "";
      if (location.hash === "#" + path) this.onHash();
      else location.hash = "#" + path;
    },
    onHash() {
      this.route = location.hash.slice(1) || "/";
      if (this.starts("/nurse")) this.ensureNurseBooking();
      if (this.is("/nurse/shift")) this.startShiftTimer(); else this.stopShiftTimer();
      this.menuOpen = false;
      window.scrollTo({ top: 0, behavior: "smooth" });
      this.save();
    },
    is(p) { return this.route === p; },
    starts(p) { return this.route === p || this.route.startsWith(p + "/"); },
    param() { return this.route.split("/").pop(); },
    bookStep() { return Number(this.route.split("/")[3] || 1); },

    // ---------- Landing Filtering / Search ----------
    filteredCats() {
      const q = this.careQuery.trim().toLowerCase();
      if (!q) return this.cats;
      return this.cats.filter((c) => {
        const en = String(window.I18N.en.needs[c.id] || "").toLowerCase();
        const bn = String(window.I18N.bn.needs[c.id] || "").toLowerCase();
        return en.includes(q) || bn.includes(q) || c.id.includes(q);
      });
    },
    filteredFaq() {
      const list = this.t("land.faq") || [];
      const q = this.faqQuery.trim().toLowerCase();
      if (!q) return list;
      return list.filter((item) =>
        String(item[0]).toLowerCase().includes(q) || String(item[1]).toLowerCase().includes(q)
      );
    },
    showPriceFaq() {
      const q = this.faqQuery.trim().toLowerCase();
      if (!q) return true;
      return ["cost", "price", "fee", "rate", "membership", "খরচ", "দাম", "ফি", "সদস্য"].some((k) => q.includes(k));
    },

    // ---------- Saved Patients (CRUD persisted in localStorage) ----------
    openAddPatient() {
      this.patientForm = { id: null, name: "", relation: "mother", age: 68, special: false, area: "uttara", address: "", notes: "" };
      this.patientModalOpen = true;
    },
    openEditPatient(p) {
      this.patientForm = { ...p };
      this.patientModalOpen = true;
    },
    savePatient() {
      const f = this.patientForm;
      const age = Number(f.age);
      if (!f.name.trim() || !Number.isInteger(age) || age < 0 || age > 130) {
        this.showToast(this.t("book.errAge")); return;
      }
      if (f.id) {
        const idx = this.patients.findIndex((x) => x.id === f.id);
        if (idx >= 0) this.patients[idx] = { ...f, name: f.name.trim(), age };
      } else {
        this.patients.unshift({ ...f, id: "p-" + Date.now(), name: f.name.trim(), age });
      }
      this.patientModalOpen = false;
      this.save();
      this.showToast(this.t("home.savePatient"));
    },
    deletePatient(id) {
      if (this.patients.length <= 1) return;
      this.patients = this.patients.filter((p) => p.id !== id);
      this.save();
    },
    bookForPatient(p) {
      Object.assign(this.booking, {
        patientId: p.id, patient: p.name, relation: p.relation, age: p.age,
        special: !!p.special, area: p.area || "uttara", address: p.address || ""
      });
      this.resetMatchState();
      this.go("/family/book/2");
    },

    // ---------- Booking & Schedule ----------
    patientName() { return this.booking.patient || this.t("persona.patient"); },
    patientAddress() { return this.booking.address || this.t("persona.address"); },
    validAge() {
      const a = this.booking.age;
      return Number.isInteger(a) && a >= 0 && a <= 130;
    },
    isChild() { return this.validAge() && this.booking.age < 18; },
    hasNeed(id) { return this.booking.needs.includes(id); },
    toggleNeed(id) {
      const n = this.booking.needs;
      const i = n.indexOf(id);
      if (i >= 0) n.splice(i, 1); else n.push(id);
      this.error = "";
    },
    isClinical(id) { return this.data.needs.find((n) => n.id === id).clinical; },
    clinical() { return this.booking.needs.some((id) => this.isClinical(id)); },
    todayISO() { return localISO(new Date()); },
    times() {
      const b = this.booking;
      if (SHIFT_TIMES[b.shift]) return SHIFT_TIMES[b.shift];
      if (b.shift === "visit") return [b.start, null];
      return [b.start, b.end];
    },
    shiftHours() {
      const b = this.booking;
      if (b.shift === "full") return 24;
      if (b.shift === "visit") return 2;
      if (SHIFT_TIMES[b.shift]) return 12;
      let d = toMinutes(b.end) - toMinutes(b.start);
      if (d <= 0) d += 24 * 60;
      return d / 60;
    },
    nightHours() {
      if (this.booking.shift === "visit") return 0;
      const start = toMinutes(this.times()[0]);
      let n = 0;
      for (let m = 0; m < this.shiftHours() * 60; m += 30) {
        const hr = ((start + m) % 1440) / 60;
        if (hr >= 20 || hr < 8) n += 0.5;
      }
      return n;
    },
    nightish() { return this.nightHours() > 0; },
    daysCount() {
      const [a, b] = [this.booking.date, this.booking.endDate].map((iso) => {
        const [y, m, d] = iso.split("-").map(Number); return new Date(y, m - 1, d);
      });
      return Math.max(1, Math.round((b - a) / 86400000) + 1);
    },
    scheduleError() {
      const b = this.booking;
      if (!b.date || !b.endDate) return "errPast";
      if (b.endDate < b.date) return "errRange";
      if (this.daysCount() > 60) return "errLong";
      if (b.shift === "custom" && (this.shiftHours() < 1 || this.shiftHours() > 12)) return "errHours";
      const [y, m, d] = b.date.split("-").map(Number);
      const [hh, mm] = this.times()[0].split(":").map(Number);
      if (new Date(y, m - 1, d, hh, mm) <= new Date()) return "errPast";
      return "";
    },
    clock(hhmm) {
      const [h, m] = hhmm.split(":").map(Number);
      return new Date(2000, 0, 1, h, m).toLocaleTimeString(this.lang === "bn" ? "bn-BD" : "en-US", { hour: "numeric", minute: "2-digit" });
    },
    shiftLabel() {
      const b = this.booking;
      if (b.shift === "visit") return this.t("book.shifts.visit") + " · " + this.clock(b.start);
      if (b.shift === "custom") return this.t("book.customLabel", { from: this.clock(b.start), to: this.clock(b.end), h: this.num(this.shiftHours()) });
      return this.t("book.shifts." + b.shift);
    },
    dateRangeLabel() {
      const n = this.daysCount();
      const range = n > 1 ? this.date(this.booking.date) + " – " + this.date(this.booking.endDate) : this.date(this.booking.date);
      return range + " · " + (n === 1 ? this.t("book.day1") : this.t("book.days", { n: this.num(n) }));
    },
    startWithNeed(id) {
      this.booking.needs = [id];
      if (id === "childcare" && this.booking.age >= 18) { this.booking.age = 6; this.booking.relation = "child"; }
      this.resetMatchState();
      this.go("/family/book/1");
    },
    usePreset(i) {
      const p = this.data.presets[i];
      Object.assign(this.booking, {
        needs: [...p.needs], shift: p.shift,
        date: tomorrowISO(), endDate: addDaysISO(tomorrowISO(), p.repeat - 1),
        gender: p.gender, relation: p.relation, age: p.age, special: p.special, womanPresent: false,
        patient: p.name === "patient" ? (this.patients[0]?.name || "") : this.t("persona." + p.name)
      });
      this.resetMatchState();
      this.go("/family/review");
    },
    nextStep() {
      const s = this.bookStep();
      if (s === 1 && !this.validAge()) { this.error = this.t("book.errAge"); return; }
      if (s === 1 && this.isChild() && !this.hasNeed("childcare")) this.booking.needs.push("childcare");
      if (s === 2 && this.booking.needs.length === 0) { this.error = this.t("book.errNeeds"); return; }
      if (s === 3) { const e = this.scheduleError(); if (e) { this.error = this.t("book." + e); return; } }
      this.resetMatchState();
      this.save();
      this.go(s < 4 ? "/family/book/" + (s + 1) : "/family/review");
    },
    resetMatchState() {
      this.selectedId = null;
      this.confirmed = null;
      this.rxAttached = false;
      this.statusIdx = 0;
      this.matchFilter = "all";
      this.matchSort = "best";
    },
    bookingEstimate() {
      const tier = (this.clinical() || this.booking.shift === "visit") ? "rn" : "caregiver";
      const rate = this.priceFor({ tier });
      return { tier, rate, total: rate * this.daysCount() };
    },

    // ---------- Matching, Carers & Combined Reviews ----------
    priceFor(c) {
      const p = this.data.prices[c.tier], b = this.booking;
      if (b.shift !== "custom") return p[b.shift];
      const night = this.nightHours(), day = this.shiftHours() - night;
      return Math.round((day * p.day + night * p.night) / 12);
    },
    reviewsFor(carerId) {
      const userR = (this.reviews || []).filter((r) => r.carerId === carerId);
      const seedR = (this.data.seedReviews || []).filter((r) => r.carerId === carerId);
      return [...userR, ...seedR];
    },
    carerRating(c) {
      const userR = (this.reviews || []).filter((r) => r.carerId === c.id);
      if (!userR.length) return c.rating;
      const sum = userR.reduce((acc, r) => acc + Number(r.rating), 0) + c.rating * 5;
      return Math.round((sum / (userR.length + 5)) * 10) / 10;
    },
    matches() {
      const b = this.booking;
      const needClinical = this.clinical() || b.shift === "visit";
      return this.data.carers
        .filter((c) => c.zones.includes(b.area))
        .filter((c) => !needClinical || c.tier === "rn")
        .filter((c) => !this.isChild() || c.skills.includes("childcare"))
        .filter((c) => b.gender === "any" || c.gender === (b.gender === "female" ? "F" : "M"))
        .filter((c) => !(this.nightish() && !b.womanPresent && c.gender === "F"))
        .filter((c) => this.priceFor(c) !== undefined)
        .map((c) => ({ ...c, covers: b.needs.filter((n) => c.skills.includes(n)).length }))
        .filter((c) => c.covers > 0)
        .sort((a, z) => z.covers - a.covers || this.carerRating(z) - this.carerRating(a));
    },
    relaxed() {
      const b = this.booking;
      const needClinical = this.clinical() || b.shift === "visit";
      return this.data.carers
        .filter((c) => !needClinical || c.tier === "rn")
        .filter((c) => !(this.nightish() && !b.womanPresent && c.gender === "F"))
        .filter((c) => this.priceFor(c) !== undefined)
        .map((c) => ({ ...c, covers: b.needs.filter((n) => c.skills.includes(n)).length }))
        .sort((a, z) => z.covers - a.covers || (z.zones.includes(b.area) - a.zones.includes(b.area)) || this.carerRating(z) - this.carerRating(a))
        .slice(0, 3);
    },
    shown() { const m = this.matches(); return m.length ? m : this.relaxed(); },
    filteredShown() {
      let list = [...this.shown()];
      if (this.matchFilter !== "all") {
        const sub = list.filter((c) => c.tier === this.matchFilter);
        if (sub.length) list = sub;
      }
      if (this.matchSort === "price") list.sort((a, z) => this.priceFor(a) - this.priceFor(z) || this.carerRating(z) - this.carerRating(a));
      else if (this.matchSort === "rating") list.sort((a, z) => this.carerRating(z) - this.carerRating(a) || z.shifts - a.shifts);
      return list;
    },
    filterEmpty() {
      if (this.matchFilter === "all") return false;
      return !this.shown().some((c) => c.tier === this.matchFilter);
    },
    exact() { return this.matches().length > 0; },
    nightFilterActive() {
      return this.nightish() && !this.booking.womanPresent && this.booking.gender !== "male";
    },
    joinMembership() {
      this.unlocked = true;
      this.unlockOpen = false;
      this.save();
    },
    openCarer(c) {
      if (!this.unlocked) { this.unlockOpen = true; return; }
      this.go("/family/carer/" + c.id);
    },
    carer(id) {
      const found = this.data.carers.find((c) => c.id === (id || this.param()));
      if (found) lastCarer = found;
      return found || lastCarer || this.data.carers[0];
    },
    selected() { return this.selectedId ? this.carer(this.selectedId) : (lastCarer || this.data.carers[0]); },
    initials(c) { return c.name.en.split(" ").map((w) => w[0]).join(""); },
    photoSrc(c) { return c.photo ? encodeURI(c.photo) : ""; },

    // ---------- Booking Ledger, KYC, Checkout & Receipts ----------
    bookCarer(c) {
      this.selectedId = c.id;
      this.go(this.kycNeeded() ? "/family/kyc" : "/family/checkout");
    },
    kycNeeded() { return this.kycSteps.some((k) => !this.kyc[k.id]); },
    useSampleKyc() {
      this.kycSteps.forEach((k) => { this.kyc[k.id] = true; });
      this.save();
    },
    shiftCount() { return this.daysCount(); },
    subtotal() { return this.priceFor(this.selected()) * this.shiftCount(); },
    total() { return this.subtotal(); },
    confirmBooking() {
      if (this.clinical() && !this.rxAttached) { this.error = this.t("checkout.needRx"); return; }
      const c = this.selected();
      const id = "DC-" + String(Date.now()).slice(-6);
      const pin = String(1000 + Math.floor(Math.random() * 9000));
      const record = {
        id,
        pin,
        createdAt: localISO(new Date()),
        carerId: c.id,
        patientName: this.patientName(),
        address: this.patientAddress(),
        area: this.booking.area,
        needs: [...this.booking.needs],
        date: this.booking.date,
        endDate: this.booking.endDate,
        days: this.shiftCount(),
        shift: this.booking.shift,
        shiftLabel: this.shiftLabel(),
        dateRangeLabel: this.dateRangeLabel(),
        rate: this.priceFor(c),
        total: this.total(),
        payMode: this.payMode,
        payMethod: this.payMethod,
        rxAttached: this.rxAttached,
        statusIdx: 0,
        cancelled: false,
        reviewed: false,
        careLog: null
      };
      this.bookings.unshift(record);
      this.activeBookingId = id;
      this.confirmed = { pin, id };
      this.statusIdx = 0;
      this.nurse.started = false;
      this.nurse.accepted = false;
      this.nurse.pinInput = "";
      this.nurse.tasks = [];
      this.careLog = { bp: "", sugar: "", temp: "", meds: "", notes: "", sent: false };
      this.save();
      this.go("/family/confirmed");
    },
    activeBooking() {
      if (this.activeBookingId) {
        const hit = this.bookings.find((b) => b.id === this.activeBookingId);
        if (hit) return hit;
      }
      return this.bookings[0] || null;
    },
    syncActiveStatus(idx) {
      const b = this.activeBooking();
      if (b) { b.statusIdx = idx; this.save(); }
    },
    openBookingTrack(b) {
      this.activeBookingId = b.id;
      this.selectedId = b.carerId;
      this.confirmed = { id: b.id, pin: b.pin };
      this.statusIdx = b.statusIdx || 0;
      if (b.careLog) this.careLog = { ...b.careLog };
      this.go("/family/status");
    },
    cancelBookingRecord(b) {
      b.cancelled = true;
      this.save();
      this.showToast(this.t("home.cancelled") + " · " + b.id);
    },
    rebookRecord(b) {
      Object.assign(this.booking, {
        patient: b.patientName,
        address: b.address,
        area: b.area,
        needs: [...b.needs],
        shift: b.shift,
        date: tomorrowISO(),
        endDate: addDaysISO(tomorrowISO(), Math.max(0, (b.days || 1) - 1))
      });
      this.resetMatchState();
      this.go("/family/review");
    },
    openReceipt(b) {
      if (b) this.receiptBooking = b;
      else if (this.activeBooking()) this.receiptBooking = this.activeBooking();
      else {
        const c = this.selected();
        this.receiptBooking = {
          id: this.confirmed?.id || "DC-PREVIEW",
          pin: this.confirmed?.pin || "2580",
          createdAt: localISO(new Date()),
          carerId: c.id,
          patientName: this.patientName(),
          address: this.patientAddress(),
          needs: [...this.booking.needs],
          dateRangeLabel: this.dateRangeLabel(),
          shiftLabel: this.shiftLabel(),
          days: this.shiftCount(),
          rate: this.priceFor(c),
          total: this.total(),
          payMode: this.payMode,
          payMethod: this.payMethod,
          careLog: this.careLog.sent ? { ...this.careLog } : null
        };
      }
    },
    printReceipt() { window.print(); },
    openReviewModal(b) {
      this.reviewModalBooking = b;
      this.reviewForm = { rating: 5, text: "" };
    },
    submitReview() {
      const b = this.reviewModalBooking;
      if (!b || !this.reviewForm.text.trim()) return;
      this.reviews.unshift({
        id: "ur-" + Date.now(),
        carerId: b.carerId,
        bookingId: b.id,
        rating: Number(this.reviewForm.rating),
        date: localISO(new Date()),
        author: { en: b.patientName + " · " + this.t("areas." + b.area), bn: b.patientName + " · " + this.t("areas." + b.area) },
        text: { en: this.reviewForm.text.trim(), bn: this.reviewForm.text.trim() }
      });
      b.reviewed = true;
      this.reviewModalBooking = null;
      this.save();
      this.showToast(this.t("home.reviewSaved"));
    },
    activeBookingCount() {
      return this.bookings.filter((b) => !b.cancelled).length;
    },
    nextStatus() {
      if (this.statusIdx < STATUSES.length - 1) this.statusIdx++;
      if (carerMarker) carerMarker.setLatLng(CARER_AT[this.statusIdx]);
      this.syncActiveStatus(this.statusIdx);
    },
    initMap(el) {
      if (!window.L || !el) return;
      if (liveMap) { liveMap.remove(); liveMap = null; }
      liveMap = L.map(el, { zoomControl: true, scrollWheelZoom: false, tap: true }).fitBounds(ROUTE, { padding: [28, 28] });
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19, attribution: "© OpenStreetMap"
      }).addTo(liveMap);
      L.polyline(ROUTE, { color: "#0b57d0", weight: 4, dashArray: "6 8" }).addTo(liveMap);
      const pin = (cls) => L.divIcon({ className: "", html: `<span class="${cls}"></span>`, iconSize: [22, 22], iconAnchor: [11, 11] });
      L.marker(HOME, { icon: pin("pin-home") }).addTo(liveMap)
        .bindTooltip(this.t("status.home"), { permanent: true, direction: "right", offset: [12, 0], className: "map-label" });
      carerMarker = L.marker(CARER_AT[this.statusIdx], { icon: pin("pin-carer") }).addTo(liveMap)
        .bindTooltip(this.selected().name[this.lang].split(" ")[0], { permanent: true, direction: "left", offset: [-12, 0], className: "map-label" });
      const refit = () => { if (liveMap) { liveMap.invalidateSize(); liveMap.fitBounds(ROUTE, { padding: [28, 28] }); } };
      setTimeout(refit, 60);
      setTimeout(refit, 450);
    },

    // ---------- Nurse Workspace (synced with bookings[]) ----------
    ensureNurseBooking() {
      const ab = this.activeBooking();
      if (ab && !ab.cancelled) {
        this.selectedId = ab.carerId;
        this.confirmed = { id: ab.id, pin: ab.pin };
        this.statusIdx = ab.statusIdx || 0;
        return;
      }
      if (!this.selectedId) this.selectedId = this.matches()[0] ? this.matches()[0].id : "c1";
      if (!this.confirmed) {
        this.confirmed = { pin: String(1000 + Math.floor(Math.random() * 9000)), id: "DC-" + String(Date.now()).slice(-6) };
      }
    },
    earningsPerShift() { return Math.round(this.priceFor(this.selected()) * (1 - this.data.prices.commission)); },
    earnings() { return this.earningsPerShift() * this.shiftCount(); },
    verifyArrival() {
      const typed = this.toLatin(this.nurse.pinInput);
      if (typed !== this.confirmed.pin) { this.error = this.t("nurse.pinWrong"); return; }
      this.nurse.started = true;
      this.statusIdx = Math.max(this.statusIdx, 3);
      this.syncActiveStatus(this.statusIdx);
      this.secondsLeft = CHECK_SECONDS;
      this.go("/nurse/shift");
    },
    toLatin(v) { return String(v || "").replace(/[০-৯]/g, (d) => "০১২৩৪৫৬৭৮৯".indexOf(d)).trim(); },
    startShiftTimer() {
      this.stopShiftTimer();
      shiftTimer = setInterval(() => {
        if (this.secondsLeft > 0) this.secondsLeft--;
        if (this.secondsLeft === 0 && !this.nurse.checkOpen) this.openCheckin();
      }, 1000);
    },
    stopShiftTimer() { if (shiftTimer) { clearInterval(shiftTimer); shiftTimer = null; } },
    timerText() {
      const m = Math.floor(this.secondsLeft / 60), s = this.secondsLeft % 60;
      return this.digits(m).padStart(2, this.digits(0)) + ":" + this.digits(s).padStart(2, this.digits(0));
    },
    openCheckin() {
      this.secondsLeft = 0; this.nurse.checkInput = ""; this.nurse.notice = ""; this.error = ""; this.nurse.checkOpen = true;
    },
    submitCheckin() {
      const v = this.toLatin(this.nurse.checkInput);
      if (v !== this.demoPins.ok && v !== this.demoPins.duress) { this.error = this.t("nurse.checkWrong"); return; }
      this.nurse.notice = v === this.demoPins.duress ? "duress" : "ok";
      this.nurse.checkOpen = false;
      this.secondsLeft = CHECK_SECONDS;
      this.save();
    },
    missCheckin() {
      this.nurse.checkOpen = false; this.nurse.esc = 0; this.nurse.escResult = "";
      this.secondsLeft = CHECK_SECONDS; this.go("/nurse/escalation");
    },
    toggleTask(i) {
      const t = this.nurse.tasks, k = t.indexOf(i);
      if (k >= 0) t.splice(k, 1); else t.push(i);
      this.save();
    },
    finishShift() {
      this.careLog.sent = true;
      this.statusIdx = STATUSES.length - 1;
      const ab = this.activeBooking();
      if (ab) {
        ab.statusIdx = this.statusIdx;
        ab.careLog = { ...this.careLog };
      }
      this.save();
      this.go("/nurse/done");
    },

    // ---------- SOS ----------
    startSosHold() {
      this.stopSosHold();
      const started = Date.now();
      holdTimer = setInterval(() => {
        this.sos.hold = Math.min(100, ((Date.now() - started) / 3000) * 100);
        if (this.sos.hold >= 100) { this.stopSosHold(); this.startSosCountdown(); }
      }, 40);
    },
    stopSosHold() { if (holdTimer) { clearInterval(holdTimer); holdTimer = null; } this.sos.hold = 0; },
    startSosCountdown() {
      this.sos.hold = 0; this.sos.count = 5;
      countTimer = setInterval(() => {
        this.sos.count--;
        if (this.sos.count <= 0) { clearInterval(countTimer); countTimer = null; this.sos.count = 0; this.go("/nurse/sos"); }
      }, 1000);
    },
    cancelSos() {
      if (countTimer) { clearInterval(countTimer); countTimer = null; }
      this.sos.count = 0; this.sos.hold = 0;
    }
  }));
});
