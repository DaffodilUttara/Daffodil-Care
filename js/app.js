// DNC Care demo: one Alpine component drives every screen.
const STORE_KEY = "dnccare-demo-v1";
let lastCarer = null;

// Local dates (not UTC), so "today" is right in Dhaka at any hour
function localISO(d) {
  return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
}
function addDaysISO(iso, n) {
  const [y, m, d] = iso.split("-").map(Number);
  return localISO(new Date(y, m - 1, d + n));
}
function tomorrowISO() { return addDaysISO(localISO(new Date()), 1); }
function toMinutes(hhmm) { const [h, m] = hhmm.split(":").map(Number); return h * 60 + m; }

// Fixed start/end for preset shifts; visit and custom use the times the family picks
const SHIFT_TIMES = { day: ["08:00", "20:00"], night: ["20:00", "08:00"], full: ["08:00", "08:00"] };

function freshState() {
  return {
    route: "/",
    booking: {
      patient: "", relation: "mother", age: 72, special: false, address: "",
      needs: ["postop", "mobility"],
      date: tomorrowISO(), endDate: addDaysISO(tomorrowISO(), 4),
      shift: "day", start: "10:00", end: "16:00",
      area: "uttara", gender: "any", womanPresent: false
    },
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

const GUIDE = {
  "/family": ["home", 2],
  "/family/book": ["book", 2],
  "/family/review": ["review", 2],
  "/family/matches": ["matches", 3],
  "/family/carer": ["carer", 3],
  "/family/kyc": ["kyc", 4],
  "/family/checkout": ["checkout", 4],
  "/family/confirmed": ["confirmed", 4],
  "/family/status": ["status", 5],
  "/nurse": ["nurse", 5],
  "/nurse/selfie": ["selfie", 5],
  "/nurse/arrive": ["arrive", 5],
  "/nurse/shift": ["shift", 6],
  "/nurse/escalation": ["escalation", 6],
  "/nurse/sos": ["sos", 6],
  "/nurse/leave": ["leave", 6],
  "/nurse/log": ["log", 7],
  "/nurse/done": ["done", 7],
  "/ops": ["ops", 8]
};

// Sample route in Uttara: carer travels to the patient's home in Sector 6
const HOME = [23.8706, 90.3989];
const ROUTE = [[23.8612, 90.4006], [23.8634, 90.4003], [23.8659, 90.3999], [23.8683, 90.3994], HOME];
const CARER_AT = [ROUTE[0], ROUTE[2], HOME, HOME, HOME];
let liveMap = null, carerMarker = null;
let shiftTimer = null, holdTimer = null, countTimer = null;
const CHECK_SECONDS = 3600;

const STATUSES = ["confirmed", "onway", "arrived", "inprogress", "finished"];

document.addEventListener("alpine:init", () => {
  Alpine.data("app", () => ({
    lang: "en",
    menuOpen: false,
    resumeOpen: false,
    unlockOpen: false,
    policy: null,
    error: "",
    savedRoute: null,
    heroTab: "shift",
    howStep: 0,
    estTier: "rn",
    estArea: "uttara",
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
      if (el) window.gsap.fromTo(el, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.28, ease: "power2.out", clearProps: "transform" });
    },
    initMotion() {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const run = () => {
        if (!window.gsap) return;
        const g = window.gsap;
        if (window.ScrollTrigger) g.registerPlugin(window.ScrollTrigger);
        if (this.is("/")) {
          g.from(".nb-hero-head > *", { opacity: 0, y: 16, duration: 0.55, stagger: 0.06, ease: "power2.out", clearProps: "all" });
          g.from(".hero-stage-shell", { opacity: 0, y: 22, scale: 0.98, duration: 0.65, delay: 0.12, ease: "power3.out", clearProps: "all" });
          g.to(".hero-float-card.a", { y: -8, duration: 2.8, repeat: -1, yoyo: true, ease: "sine.inOut" });
          g.to(".hero-float-card.b", { y: 8, duration: 3.2, repeat: -1, yoyo: true, ease: "sine.inOut" });
          g.to(".hero-orb.one", { x: 18, y: -14, duration: 7, repeat: -1, yoyo: true, ease: "sine.inOut" });
          g.to(".hero-orb.two", { x: -16, y: 16, duration: 8, repeat: -1, yoyo: true, ease: "sine.inOut" });
          if (window.ScrollTrigger) {
            document.querySelectorAll(".nb-reveal").forEach((el) => {
              g.from(el, {
                opacity: 0, y: 22, duration: 0.55, ease: "power2.out", clearProps: "all",
                scrollTrigger: { trigger: el, start: "top 86%", once: true }
              });
            });
          }
        }
      };
      if (window.gsap) run();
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
        navigator.clipboard.writeText(String(val)).then(done).catch(() => {
          this.fallbackCopy(val); done();
        });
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

    init() {
      let saved = null;
      try { saved = JSON.parse(localStorage.getItem(STORE_KEY) || "null"); } catch (e) { saved = null; }
      if (saved) {
        this.lang = saved.lang || "en";
        if (saved.route && saved.route !== "/") {
          Object.assign(this, saved.state);
          this.savedRoute = saved.route;
          this.resumeOpen = true;
          this.route = "/";
          history.replaceState(null, "", "#/");
        }
      }
      if (!this.resumeOpen) {
        this.route = location.hash.slice(1) || "/";
        if (this.starts("/nurse")) this.ensureNurseBooking();
        if (this.is("/nurse/shift")) this.startShiftTimer();
      }
      window.addEventListener("hashchange", () => this.onHash());
      window.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
          this.policy = null;
          this.menuOpen = false;
          this.unlockOpen = false;
          this.nurse.checkOpen = false;
        }
      });
      document.documentElement.lang = this.lang;
      this.$nextTick(() => this.initMotion());
    },

    // ---------- text, numbers, dates ----------
    t(key, vars = {}) {
      const look = (dict) => key.split(".").reduce((o, k) => (o == null ? undefined : o[k]), dict);
      let s = look(window.I18N[this.lang]);
      if (s === undefined) s = look(window.I18N.en);
      if (s === undefined) return key;
      if (typeof s !== "string") return s;
      return s.replace(/\{(\w+)\}/g, (_, k) => (vars[k] !== undefined ? vars[k] : ""));
    },
    num(n) { return Number(n).toLocaleString(this.lang === "bn" ? "bn-BD" : "en-IN"); },
    // Plain digits with no grouping, for ages, PINs and IDs
    digits(n) { return Number(n).toLocaleString(this.lang === "bn" ? "bn-BD" : "en-US", { useGrouping: false }); },
    money(n) { return "৳" + this.num(n); },
    date(iso) {
      return new Date(iso + "T00:00:00").toLocaleDateString(this.lang === "bn" ? "bn-BD" : "en-GB",
        { weekday: "short", day: "numeric", month: "short" });
    },
    toggleLang() {
      this.lang = this.lang === "en" ? "bn" : "en";
      document.documentElement.lang = this.lang;
      this.save();
    },

    // ---------- routing ----------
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
    guideEntry() {
      const keys = Object.keys(GUIDE).sort((a, b) => b.length - a.length);
      const k = keys.find((p) => this.starts(p));
      return k ? GUIDE[k] : null;
    },

    // ---------- saving ----------
    snapshot() {
      const s = {};
      Object.keys(freshState()).forEach((k) => { s[k] = JSON.parse(JSON.stringify(this[k])); });
      return s;
    },
    save() {
      try {
        localStorage.setItem(STORE_KEY, JSON.stringify({ lang: this.lang, route: this.route, state: this.snapshot() }));
      } catch (e) { /* storage may be blocked; the demo still works */ }
    },
    resume() {
      this.resumeOpen = false;
      this.go(this.savedRoute || "/family");
    },
    resetDemo() {
      Object.assign(this, freshState());
      this.resumeOpen = false;
      this.menuOpen = false;
      this.unlockOpen = false;
      try { localStorage.removeItem(STORE_KEY); } catch (e) { /* ignore */ }
      this.go("/");
    },

    // ---------- booking ----------
    patientName() { return this.booking.patient || this.t("persona.patient"); },
    patientAddress() { return this.booking.address || this.t("persona.address"); },
    validAge() {
      const a = this.booking.age;
      return Number.isInteger(a) && a >= 0 && a <= 130;
    },
    // Under 18, or marked as needing child-style care (e.g. autism)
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
    // ---------- schedule ----------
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
    // Hours of the shift that fall between 8 PM and 8 AM (counted in half hours)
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
      const [a, b] = [this.booking.date, this.booking.endDate].map((iso) => { const [y, m, d] = iso.split("-").map(Number); return new Date(y, m - 1, d); });
      return Math.round((b - a) / 86400000) + 1;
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
        patient: p.name === "patient" ? "" : this.t("persona." + p.name)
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

    // ---------- matching ----------
    priceFor(c) {
      const p = this.data.prices[c.tier], b = this.booking;
      if (b.shift !== "custom") return p[b.shift];
      const night = this.nightHours(), day = this.shiftHours() - night;
      return Math.round((day * p.day + night * p.night) / 12);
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
        .sort((a, z) => z.covers - a.covers || z.rating - a.rating);
    },
    // Always show someone: if nothing fits every choice, fall back to the closest carers.
    // Medical tasks still go to RNs only.
    relaxed() {
      const b = this.booking;
      const needClinical = this.clinical() || b.shift === "visit";
      return this.data.carers
        .filter((c) => !needClinical || c.tier === "rn")
        .filter((c) => !(this.nightish() && !b.womanPresent && c.gender === "F"))
        .filter((c) => this.priceFor(c) !== undefined)
        .map((c) => ({ ...c, covers: b.needs.filter((n) => c.skills.includes(n)).length }))
        .sort((a, z) => z.covers - a.covers || (z.zones.includes(b.area) - a.zones.includes(b.area)) || z.rating - a.rating)
        .slice(0, 3);
    },
    shown() { const m = this.matches(); return m.length ? m : this.relaxed(); },
    filteredShown() {
      let list = [...this.shown()];
      if (this.matchFilter !== "all") {
        const sub = list.filter((c) => c.tier === this.matchFilter);
        if (sub.length) list = sub;
      }
      if (this.matchSort === "price") list.sort((a, z) => this.priceFor(a) - this.priceFor(z) || z.rating - a.rating);
      else if (this.matchSort === "rating") list.sort((a, z) => z.rating - a.rating || z.shifts - a.shifts);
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
    // Falls back to the last carer shown, so bindings never see undefined while a screen closes.
    carer(id) {
      const found = this.data.carers.find((c) => c.id === (id || this.param()));
      if (found) lastCarer = found;
      return found || lastCarer || this.data.carers[0];
    },
    selected() { return this.selectedId ? this.carer(this.selectedId) : (lastCarer || this.data.carers[0]); },
    initials(c) { return c.name.en.split(" ").map((w) => w[0]).join(""); },
    photoSrc(c) { return c.photo ? encodeURI(c.photo) : ""; },

    // ---------- KYC and checkout ----------
    bookCarer(c) {
      this.selectedId = c.id;
      this.go(this.kycNeeded() ? "/family/kyc" : "/family/checkout");
    },
    // KYC is done once per account: mobile, NID number, NID card photos, live face check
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
      this.confirmed = {
        pin: String(1000 + Math.floor(Math.random() * 9000)),
        id: "DC-" + String(Date.now()).slice(-6)
      };
      this.statusIdx = 0;
      this.go("/family/confirmed");
    },
    nextStatus() {
      if (this.statusIdx < STATUSES.length - 1) this.statusIdx++;
      if (carerMarker) carerMarker.setLatLng(CARER_AT[this.statusIdx]);
      this.save();
    },
    // Real OpenStreetMap map with a sample route; skipped quietly if Leaflet is unavailable
    initMap(el) {
      if (!window.L || !el) return;
      if (liveMap) { liveMap.remove(); liveMap = null; }
      liveMap = L.map(el, { zoomControl: true, scrollWheelZoom: false, tap: true }).fitBounds(ROUTE, { padding: [28, 28] });
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19, attribution: "© OpenStreetMap"
      }).addTo(liveMap);
      L.polyline(ROUTE, { color: "#15438c", weight: 4, dashArray: "6 8" }).addTo(liveMap);
      const pin = (cls) => L.divIcon({ className: "", html: `<span class="${cls}"></span>`, iconSize: [22, 22], iconAnchor: [11, 11] });
      L.marker(HOME, { icon: pin("pin-home") }).addTo(liveMap)
        .bindTooltip(this.t("status.home"), { permanent: true, direction: "right", offset: [12, 0], className: "map-label" });
      carerMarker = L.marker(CARER_AT[this.statusIdx], { icon: pin("pin-carer") }).addTo(liveMap)
        .bindTooltip(this.selected().name[this.lang].split(" ")[0], { permanent: true, direction: "left", offset: [-12, 0], className: "map-label" });
      // The container may still be settling into its final size; refit once it has.
      const refit = () => { if (liveMap) { liveMap.invalidateSize(); liveMap.fitBounds(ROUTE, { padding: [28, 28] }); } };
      setTimeout(refit, 60);
      setTimeout(refit, 450);
    },

    // ---------- nurse side ----------
    // Viewers can jump here with the role switcher, so make sure a booking exists.
    ensureNurseBooking() {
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
      this.secondsLeft = CHECK_SECONDS;
      this.go("/nurse/shift");
    },
    // Accept Bangla digits typed on a Bangla keyboard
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
      this.secondsLeft = 0;
      this.nurse.checkInput = "";
      this.nurse.notice = "";
      this.error = "";
      this.nurse.checkOpen = true;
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
      this.nurse.checkOpen = false;
      this.nurse.esc = 0;
      this.nurse.escResult = "";
      this.secondsLeft = CHECK_SECONDS;
      this.go("/nurse/escalation");
    },
    toggleTask(i) {
      const t = this.nurse.tasks, k = t.indexOf(i);
      if (k >= 0) t.splice(k, 1); else t.push(i);
    },
    finishShift() {
      this.careLog.sent = true;
      this.statusIdx = STATUSES.length - 1;
      this.go("/nurse/done");
    },

    // ---------- SOS: hold 3 s, then a 5 s countdown that can be cancelled ----------
    startSosHold() {
      this.stopSosHold();
      const started = Date.now();
      holdTimer = setInterval(() => {
        this.sos.hold = Math.min(100, ((Date.now() - started) / 3000) * 100);
        if (this.sos.hold >= 100) { this.stopSosHold(); this.startSosCountdown(); }
      }, 40);
    },
    stopSosHold() {
      if (holdTimer) { clearInterval(holdTimer); holdTimer = null; }
      this.sos.hold = 0;
    },
    startSosCountdown() {
      this.sos.hold = 0;
      this.sos.count = 5;
      countTimer = setInterval(() => {
        this.sos.count--;
        if (this.sos.count <= 0) {
          clearInterval(countTimer); countTimer = null;
          this.sos.count = 0;
          this.go("/nurse/sos");
        }
      }, 1000);
    },
    cancelSos() {
      if (countTimer) { clearInterval(countTimer); countTimer = null; }
      this.sos.count = 0;
      this.sos.hold = 0;
    }
  }));
});
