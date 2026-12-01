// Flood Sentinel — Anna App bundle (v1.1).
// Live river-discharge (GloFAS) + rainfall forecasts → AI bilingual flood-risk report,
// plus a no-AI "quick signal" overview of Bangladesh's flood-prone upazilas, maps,
// a home area, a preparedness checklist and cached results for bad connections.

/* ───────────── i18n ───────────── */
const T = {
  en: {
    tagline: "River-flood early warning · Bangladesh first",
    tabHome: "Overview", tabCheck: "Check a place", tabPrep: "Prepare",
    homeTitle: "My home area",
    homeSubNone: "Set your home so the app opens with your own risk.",
    homeSubSet: "Checked automatically when you open the app.",
    homeCheck: "Check my home", homeSet: "Set home", homeChange: "Change",
    homeDlgTitle: "Where is your home?", homeDlgSub: "Pick a monitored upazila or search any town.",
    cancel: "Cancel", refresh: "Refresh",
    ovTitle: "Flood-prone upazilas — today's river signal",
    ovNote: "Quick signal from the GloFAS river forecast only (no AI). Tap a place for the full AI assessment with actions and a Bangla alert.",
    ovUpdated: "Updated", ovCached: "Showing saved data from", ovFail: "Could not load the overview.",
    peakIn: "peak", ofHigh: "of high-water level",
    where: "Where do you want to check?",
    searchPh: "Search any town, district or upazila…",
    noneSelected: "No location selected",
    selected: "Selected:",
    assess: "Assess flood risk",
    replayBtn: "▶ Replay the 2022 Sylhet mega-flood (real data)",
    stepRiver: "Reading river discharge forecast (GloFAS)",
    stepRain: "Reading rainfall forecast",
    stepAi: "AI analysing risk",
    chartTitle: "River discharge: last 30 days + 14-day forecast",
    lgObs: "Observed / modelled", lgFc: "Forecast", lgP90: "High-water level (1-yr 90th pct)",
    whyTitle: "Why this rating",
    howTitle: "How Flood Sentinel rates risk",
    howBody: "We read the 14-day river-discharge forecast from GloFAS (Copernicus) for the main river channel near this place, compare the forecast peak with that river's own last 12 months (median, 90th percentile and maximum), add the 7-day rainfall forecast, and ask the AI to weigh these into one of four levels. The level is guidance, not an official warning.",
    doTitle: "What to do now",
    smsTitle: "Warn your family & neighbours",
    copy: "Copy", copied: "Copied ✓", whatsapp: "Share on WhatsApp",
    mapTitle: "Where this is measured",
    mapNote: "Blue pin: the place you chose. Orange pin: the GloFAS river cell (~5 km grid) used for the forecast.",
    watchAdd: "☆ Add to watchlist", watchAdded: "★ On watchlist",
    setHomeHere: "Make this my home", isHome: "✓ This is my home",
    again: "Re-check",
    watchTitle: "Your watchlist", check: "Check", remove: "Remove",
    contactsTitle: "Official help & information",
    c1090: "BWDB flood information line (toll-free, Bangla voice)",
    c999: "National emergency service (police, fire, ambulance)",
    c333: "Government information & services helpline",
    cFfwc: "Flood Forecasting & Warning Centre — official bulletins",
    cHub: "Inundation maps for river floods",
    prepTitle: "Flood preparedness checklist", prepSub: "Tick what you've done. Your progress is saved.",
    prepBefore: "Before the flood season", prepDuring: "When a warning is issued", prepAfter: "After the water goes down",
    levelsTitle: "What the four levels mean",
    foot: "Data: GloFAS river discharge & weather forecasts via Open-Meteo. Model-based guidance — always follow official BWDB / FFWC and local authority warnings.",
    mPeak: "Forecast peak flow", mVsHigh: "vs high-water level", mRain: "Rain next 7 days", mRainMax: "Wettest day ahead",
    mNow: "now", mOfP90: "of 90th-pct level", mProb: "max chance", mObserved: "observed", past3: "past 3d",
    asof: "Assessed", replayAsof: "Replay as of 14 June 2022, 16:00 BST",
    peakWindow: "Risk peaks:",
    replayBanner: "Replay mode — 2022 Sylhet mega-flood. Uses the GloFAS reanalysis record and observed rainfall. The orange 'forecast' segment shows what actually happened next, so this demonstrates how strong the warning signal was — it is not a blind forecast.",
    stale: "Live data could not be loaded. Showing the last saved result from",
    noHost: "Open this App inside Anna to run the AI assessment.",
    aiFail: "The AI analysis failed: ", dataFail: "Could not load forecast data: ",
    noRiver: "No river channel found near this location in the GloFAS grid — flood guidance here depends on rainfall only.",
    conf: "Confidence", smsChars: "chars",
    homeDone: "Home set to",
  },
  bn: {
    tagline: "নদী-বন্যার আগাম সতর্কতা · বাংলাদেশ",
    tabHome: "সারসংক্ষেপ", tabCheck: "এলাকা যাচাই", tabPrep: "প্রস্তুতি",
    homeTitle: "আমার বাড়ির এলাকা",
    homeSubNone: "বাড়ির এলাকা ঠিক করুন, অ্যাপ খুললেই আপনার ঝুঁকি দেখাবে।",
    homeSubSet: "অ্যাপ খুললে স্বয়ংক্রিয়ভাবে যাচাই হয়।",
    homeCheck: "আমার বাড়ি যাচাই করুন", homeSet: "বাড়ি ঠিক করুন", homeChange: "বদলান",
    homeDlgTitle: "আপনার বাড়ি কোথায়?", homeDlgSub: "একটি উপজেলা বেছে নিন বা যেকোনো শহর খুঁজুন।",
    cancel: "বাতিল", refresh: "রিফ্রেশ",
    ovTitle: "বন্যাপ্রবণ উপজেলা — আজকের নদীর সংকেত",
    ovNote: "শুধু GloFAS নদীর পূর্বাভাস থেকে দ্রুত সংকেত (এআই ছাড়া)। করণীয় ও বাংলা সতর্কবার্তাসহ পূর্ণ এআই মূল্যায়নের জন্য এলাকায় চাপ দিন।",
    ovUpdated: "হালনাগাদ", ovCached: "সংরক্ষিত তথ্য দেখানো হচ্ছে", ovFail: "সারসংক্ষেপ আনা যায়নি।",
    peakIn: "সর্বোচ্চ", ofHigh: "উচ্চ পানিসীমার",
    where: "কোন এলাকা দেখতে চান?",
    searchPh: "যেকোনো শহর, জেলা বা উপজেলা খুঁজুন…",
    noneSelected: "কোনো এলাকা নির্বাচন করা হয়নি",
    selected: "নির্বাচিত:",
    assess: "বন্যার ঝুঁকি যাচাই করুন",
    replayBtn: "▶ ২০২২ সিলেট মহাবন্যা রিপ্লে (আসল তথ্য)",
    stepRiver: "নদীর পানিপ্রবাহের পূর্বাভাস পড়া হচ্ছে (GloFAS)",
    stepRain: "বৃষ্টির পূর্বাভাস পড়া হচ্ছে",
    stepAi: "এআই ঝুঁকি বিশ্লেষণ করছে",
    chartTitle: "নদীর পানিপ্রবাহ: গত ৩০ দিন + ১৪ দিনের পূর্বাভাস",
    lgObs: "পর্যবেক্ষিত / মডেল", lgFc: "পূর্বাভাস", lgP90: "উচ্চ পানিসীমা (১ বছরের ৯০তম শতাংশ)",
    whyTitle: "কেন এই মূল্যায়ন",
    howTitle: "ফ্লাড সেন্টিনেল কীভাবে ঝুঁকি নির্ধারণ করে",
    howBody: "আমরা এই এলাকার কাছের প্রধান নদীর জন্য GloFAS (কোপার্নিকাস)-এর ১৪ দিনের পানিপ্রবাহ পূর্বাভাস পড়ি, পূর্বাভাসিত সর্বোচ্চ প্রবাহকে সেই নদীর গত ১২ মাসের (মধ্যমা, ৯০তম শতাংশ ও সর্বোচ্চ) সাথে তুলনা করি, ৭ দিনের বৃষ্টির পূর্বাভাস যোগ করি, এবং এআই-কে এগুলো বিবেচনা করে চারটি স্তরের একটি নির্ধারণ করতে বলি। এটি নির্দেশনা, সরকারি সতর্কবার্তা নয়।",
    doTitle: "এখন কী করবেন",
    smsTitle: "পরিবার ও প্রতিবেশীদের সতর্ক করুন",
    copy: "কপি", copied: "কপি হয়েছে ✓", whatsapp: "হোয়াটসঅ্যাপে শেয়ার",
    mapTitle: "কোথায় মাপা হয়েছে",
    mapNote: "নীল পিন: আপনার বাছাই করা স্থান। কমলা পিন: পূর্বাভাসে ব্যবহৃত GloFAS নদী-কোষ (~৫ কিমি গ্রিড)।",
    watchAdd: "☆ নজরতালিকায় যোগ করুন", watchAdded: "★ নজরতালিকায় আছে",
    setHomeHere: "এটি আমার বাড়ি করুন", isHome: "✓ এটি আমার বাড়ি",
    again: "আবার যাচাই",
    watchTitle: "আপনার নজরতালিকা", check: "যাচাই", remove: "সরান",
    contactsTitle: "সরকারি সহায়তা ও তথ্য",
    c1090: "পাউবো বন্যা তথ্য লাইন (টোল-ফ্রি, বাংলা ভয়েস)",
    c999: "জাতীয় জরুরি সেবা (পুলিশ, ফায়ার, অ্যাম্বুলেন্স)",
    c333: "সরকারি তথ্য ও সেবা হেল্পলাইন",
    cFfwc: "বন্যা পূর্বাভাস ও সতর্কীকরণ কেন্দ্র — সরকারি বুলেটিন",
    cHub: "নদী-বন্যার প্লাবন মানচিত্র",
    prepTitle: "বন্যা প্রস্তুতির তালিকা", prepSub: "যা করেছেন টিক দিন। অগ্রগতি সংরক্ষিত থাকবে।",
    prepBefore: "বন্যা মৌসুমের আগে", prepDuring: "সতর্কবার্তা এলে", prepAfter: "পানি নেমে গেলে",
    levelsTitle: "চারটি স্তরের অর্থ",
    foot: "তথ্যসূত্র: Open-Meteo-এর মাধ্যমে GloFAS নদীপ্রবাহ ও আবহাওয়া পূর্বাভাস। এটি মডেলভিত্তিক নির্দেশনা — সবসময় পাউবো / FFWC ও স্থানীয় প্রশাসনের সরকারি সতর্কবার্তা মেনে চলুন।",
    mPeak: "সর্বোচ্চ পূর্বাভাসিত প্রবাহ", mVsHigh: "উচ্চ পানিসীমার তুলনায়", mRain: "আগামী ৭ দিনের বৃষ্টি", mRainMax: "সবচেয়ে ভেজা দিন",
    mNow: "এখন", mOfP90: "৯০তম শতাংশ মাত্রার", mProb: "সর্বোচ্চ সম্ভাবনা", mObserved: "পর্যবেক্ষিত", past3: "গত ৩ দিন",
    asof: "মূল্যায়ন", replayAsof: "রিপ্লে: ১৪ জুন ২০২২, বিকাল ৪টা",
    peakWindow: "ঝুঁকি সর্বোচ্চ:",
    replayBanner: "রিপ্লে মোড — ২০২২ সালের সিলেট মহাবন্যা। GloFAS রিঅ্যানালাইসিস রেকর্ড ও পর্যবেক্ষিত বৃষ্টিপাত ব্যবহার করা হয়েছে। কমলা 'পূর্বাভাস' অংশটি পরে আসলে কী ঘটেছিল তা দেখায় — এটি সতর্কসংকেত কতটা শক্তিশালী ছিল তা দেখায়, অন্ধ পূর্বাভাস নয়।",
    stale: "লাইভ তথ্য আনা যায়নি। সর্বশেষ সংরক্ষিত ফলাফল দেখানো হচ্ছে:",
    noHost: "এআই মূল্যায়ন চালাতে অ্যাপটি Anna-র ভেতরে খুলুন।",
    aiFail: "এআই বিশ্লেষণ ব্যর্থ হয়েছে: ", dataFail: "পূর্বাভাসের তথ্য আনা যায়নি: ",
    noRiver: "GloFAS গ্রিডে এই এলাকার কাছে কোনো নদী পাওয়া যায়নি — এখানে নির্দেশনা শুধু বৃষ্টির উপর নির্ভর করে।",
    conf: "আস্থা", smsChars: "অক্ষর",
    homeDone: "বাড়ি ঠিক হয়েছে:",
  },
};
const RISK_LEVELS = ["LOW", "MODERATE", "HIGH", "SEVERE"];
const RISK = {
  LOW:      { ico: "✓", en: "Low risk",            bn: "ঝুঁকি কম",                 color: "#15803d", enDesc: "River well below its usual high-water level. Normal activity.", bnDesc: "নদী স্বাভাবিক উচ্চ পানিসীমার অনেক নিচে। স্বাভাবিক কাজকর্ম চলবে।" },
  MODERATE: { ico: "!", en: "Watch",               bn: "সতর্ক থাকুন",              color: "#d97706", enDesc: "River rising or heavy rain ahead. Check again daily; prepare documents and dry food.", bnDesc: "নদীর পানি বাড়ছে বা ভারী বৃষ্টি আসছে। প্রতিদিন যাচাই করুন; কাগজপত্র ও শুকনো খাবার প্রস্তুত রাখুন।" },
  HIGH:     { ico: "▲", en: "High risk",           bn: "উচ্চ ঝুঁকি",               color: "#ea580c", enDesc: "Flow expected at or above the high-water level. Move valuables up, plan where you would go.", bnDesc: "পানি উচ্চ পানিসীমায় বা তার উপরে উঠবে বলে ধারণা। মূল্যবান জিনিস উঁচুতে তুলুন, কোথায় যাবেন ঠিক করুন।" },
  SEVERE:   { ico: "⚠", en: "Severe — act now",    bn: "তীব্র — এখনই ব্যবস্থা নিন", color: "#dc2626", enDesc: "Flow near or above the yearly maximum, or extreme rain. Follow official evacuation advice.", bnDesc: "পানি বছরের সর্বোচ্চের কাছে বা উপরে, অথবা চরম বৃষ্টি। সরকারি সরে যাওয়ার নির্দেশনা মেনে চলুন।" },
};
const PREP = {
  before: {
    en: ["Know the nearest flood shelter and the way to reach it", "Keep NID, land papers and cash in a sealed plastic bag", "Store 7 days of dry food, clean water and essential medicine", "Save 1090, 999 and your union parishad number in your phone", "Raise the plinth or build a high shelf for valuables", "Agree a family meeting point in case you are separated"],
    bn: ["নিকটতম বন্যা আশ্রয়কেন্দ্র ও সেখানে যাওয়ার পথ জেনে রাখুন", "এনআইডি, জমির কাগজ ও নগদ টাকা সিল করা প্লাস্টিক ব্যাগে রাখুন", "৭ দিনের শুকনো খাবার, বিশুদ্ধ পানি ও জরুরি ওষুধ মজুত রাখুন", "১০৯০, ৯৯৯ ও ইউনিয়ন পরিষদের নম্বর ফোনে সেভ করুন", "ভিটা উঁচু করুন বা মূল্যবান জিনিসের জন্য উঁচু তাক বানান", "আলাদা হয়ে গেলে পরিবারের একটি মিলনস্থল ঠিক করুন"],
  },
  during: {
    en: ["Move livestock, seeds and valuables to high ground", "Charge phones and a power bank; keep a torch ready", "Switch off electricity at the main switch if water enters", "Never walk or drive through moving water", "Share the warning with neighbours who may not have a phone", "Follow instructions from the union parishad and volunteers"],
    bn: ["গবাদিপশু, বীজ ও মূল্যবান জিনিস উঁচু জায়গায় সরান", "ফোন ও পাওয়ার ব্যাংক চার্জ দিন; টর্চ প্রস্তুত রাখুন", "ঘরে পানি ঢুকলে মেইন সুইচ থেকে বিদ্যুৎ বন্ধ করুন", "স্রোতের পানিতে কখনো হাঁটবেন বা গাড়ি চালাবেন না", "যাদের ফোন নেই এমন প্রতিবেশীদের সতর্কবার্তা জানান", "ইউনিয়ন পরিষদ ও স্বেচ্ছাসেবকদের নির্দেশ মেনে চলুন"],
  },
  after: {
    en: ["Boil or purify drinking water until the tube-well is tested", "Watch for snakes and damaged power lines", "Dry and disinfect the house before moving back in", "Report damage to the union parishad for relief lists", "Watch children for diarrhoea and fever; visit the health complex early"],
    bn: ["নলকূপ পরীক্ষা না হওয়া পর্যন্ত পানি ফুটিয়ে বা বিশুদ্ধ করে পান করুন", "সাপ ও ছেঁড়া বিদ্যুতের তারের ব্যাপারে সতর্ক থাকুন", "ঘরে ফেরার আগে ঘর শুকিয়ে জীবাণুমুক্ত করুন", "ত্রাণ তালিকার জন্য ইউনিয়ন পরিষদে ক্ষতির কথা জানান", "শিশুদের ডায়রিয়া ও জ্বর খেয়াল করুন; দ্রুত স্বাস্থ্য কমপ্লেক্সে যান"],
  },
};

/* ───────────── presets (10 monitored upazilas) ───────────── */
const PRESETS = [
  { name: "Sylhet Sadar", bn: "সিলেট সদর", admin: "Sylhet", lat: 24.8949, lon: 91.8687 },
  { name: "Sunamganj Sadar", bn: "সুনামগঞ্জ সদর", admin: "Sunamganj", lat: 25.0658, lon: 91.395 },
  { name: "Habiganj Sadar", bn: "হবিগঞ্জ সদর", admin: "Habiganj", lat: 24.3745, lon: 91.4155 },
  { name: "Moulvibazar Sadar", bn: "মৌলভীবাজার সদর", admin: "Moulvibazar", lat: 24.4829, lon: 91.7774 },
  { name: "Netrokona Sadar", bn: "নেত্রকোনা সদর", admin: "Netrokona", lat: 24.8835, lon: 90.729 },
  { name: "Kishoreganj Sadar", bn: "কিশোরগঞ্জ সদর", admin: "Kishoreganj", lat: 24.426, lon: 90.7821 },
  { name: "Islampur", bn: "ইসলামপুর", admin: "Jamalpur", lat: 25.0833, lon: 89.7917 },
  { name: "Sirajganj Sadar", bn: "সিরাজগঞ্জ সদর", admin: "Sirajganj", lat: 24.4534, lon: 89.7007 },
  { name: "Gaibandha Sadar", bn: "গাইবান্ধা সদর", admin: "Gaibandha", lat: 25.3288, lon: 89.5284 },
  { name: "Kurigram Sadar", bn: "কুড়িগ্রাম সদর", admin: "Kurigram", lat: 25.8072, lon: 89.6295 },
];
const REPLAY = { ...PRESETS[0], asOf: "2022-06-14" };

/* ───────────── state ───────────── */
const state = { lang: "en", anna: null, loc: null, home: null, watch: [], last: null, busy: false, overview: null, results: {}, prep: {}, maps: {}, tab: "home" };
const $ = (id) => document.getElementById(id);
const t = (k) => T[state.lang][k] ?? T.en[k] ?? k;

/* ───────────── helpers ───────────── */
function unwrap(r) {
  if (r && typeof r === "object" && "ok" in r) {
    if (!r.ok) throw new Error(r.error?.message || r.error?.code || "host error");
    return r.result;
  }
  return r;
}
async function getJSON(url, ms = 25000) {
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), ms);
  try {
    const res = await fetch(url, { signal: ctl.signal });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } finally { clearTimeout(timer); }
}
const iso = (d) => d.toISOString().slice(0, 10);
const addDays = (s, n) => { const d = new Date(s + "T00:00:00Z"); d.setUTCDate(d.getUTCDate() + n); return iso(d); };
const pct = (arr, p) => { const v = arr.filter((x) => x != null).sort((a, b) => a - b); return v.length ? v[Math.min(v.length - 1, Math.floor(v.length * p))] : null; };
const fmt = (n, d = 0) => (n == null || isNaN(n) ? "—" : Number(n).toLocaleString(state.lang === "bn" ? "bn-BD" : "en-US", { maximumFractionDigits: d }));
const fmtDT = (s) => new Date(s).toLocaleString(state.lang === "bn" ? "bn-BD" : "en-GB", { dateStyle: "medium", timeStyle: "short" });
const sum = (a) => a.reduce((s, x) => s + (x || 0), 0);
const safeMax = (a) => { const v = (a || []).filter((x) => x != null && !isNaN(x)); return v.length ? Math.max(...v) : null; };
const locLabel = (l) => (state.lang === "bn" && l.bn ? l.bn : l.name);
const key = (l) => `${(+l.lat).toFixed(3)},${(+l.lon).toFixed(3)}`;
const LS = "fs:";
const store = (k, v) => {
  try { localStorage.setItem(LS + k, JSON.stringify(v)); } catch {}
  state.anna?.storage.set({ key: k, value: v }).catch(() => {});
};
const loadLS = (k) => { try { const v = localStorage.getItem(LS + k); return v ? JSON.parse(v) : undefined; } catch { return undefined; } };
function el(tag, cls, text) { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
function setStatus(msg) { const s = $("status"); if (!msg) { s.hidden = true; return; } s.textContent = msg; s.hidden = false; setTimeout(() => (s.hidden = true), 4000); }
const riskLabel = (r) => (state.lang === "bn" ? RISK[r].bn : RISK[r].en);

/* ───────────── quick signal (rule-based, no AI) ───────────── */
function quickLevel(fcPeak, p90, max, rain7) {
  const ratio = fcPeak && p90 ? fcPeak / p90 : 0;
  if ((max && fcPeak >= max * 0.95) || rain7 > 400) return "SEVERE";
  if (ratio >= 1.0 || rain7 > 250) return "HIGH";
  if (ratio >= 0.75 || rain7 > 150) return "MODERATE";
  return "LOW";
}

/* ───────────── data layer ───────────── */
const OFF = 0.06;
const around = (lat, lon) => [[0, 0], [OFF, 0], [-OFF, 0], [0, OFF], [0, -OFF]].map(([a, b]) => [+(lat + a).toFixed(4), +(lon + b).toFixed(4)]);
const floodUrl = (pts, q) => `https://flood-api.open-meteo.com/v1/flood?latitude=${pts.map((p) => p[0]).join(",")}&longitude=${pts.map((p) => p[1]).join(",")}&${q}`;

// GloFAS cells are ~5 km; a town centre often misses the main channel. Sample a small
// grid and lock onto the cell with the largest typical (median) flow.
function pickCell(list, pts) {
  let best = null;
  list.forEach((d, i) => {
    const q = d?.daily?.river_discharge || [];
    const med = pct(q, 0.5);
    if (med != null && (!best || med > best.median)) best = { lat: pts[i][0], lon: pts[i][1], series: q, median: med, p90: pct(q, 0.9), max: pct(q, 1) };
  });
  return best;
}
async function findRiverCell(lat, lon, baseStart, baseEnd) {
  const pts = around(lat, lon);
  const data = await getJSON(floodUrl(pts, `daily=river_discharge&start_date=${baseStart}&end_date=${baseEnd}`));
  return pickCell(Array.isArray(data) ? data : [data], pts);
}

async function loadRiver(loc, asOf) {
  const today = asOf || iso(new Date());
  const cell = await findRiverCell(loc.lat, loc.lon, addDays(today, -365), addDays(today, -1));
  if (!cell || !cell.median) return null;
  let time, flow, ensMax;
  if (asOf) {
    const d = await getJSON(floodUrl([[cell.lat, cell.lon]], `daily=river_discharge&start_date=${addDays(asOf, -30)}&end_date=${addDays(asOf, 14)}`));
    time = d.daily.time; flow = d.daily.river_discharge; ensMax = null;
  } else {
    const d = await getJSON(floodUrl([[cell.lat, cell.lon]], `daily=river_discharge,river_discharge_max&past_days=30&forecast_days=14`));
    time = d.daily.time; flow = d.daily.river_discharge; ensMax = d.daily.river_discharge_max;
  }
  let ti = time.indexOf(today);
  if (ti < 0) ti = Math.min(30, time.length - 1);
  const fcPeak = safeMax(flow.slice(ti + 1));
  const fcPeakIdx = fcPeak != null ? flow.indexOf(fcPeak, ti + 1) : -1;
  const ensPeak = ensMax ? safeMax(ensMax.slice(ti + 1)) : null;
  return { time, flow, ti, cell, now: flow[ti], fcPeak, ensPeak, peakDate: fcPeakIdx >= 0 ? time[fcPeakIdx] : null, change30: flow[0] ? ((flow[ti] - flow[0]) / flow[0]) * 100 : null };
}

async function loadRain(loc, asOf) {
  if (asOf) {
    const d = await getJSON(`https://archive-api.open-meteo.com/v1/archive?latitude=${loc.lat}&longitude=${loc.lon}&daily=precipitation_sum&start_date=${addDays(asOf, -3)}&end_date=${addDays(asOf, 6)}&timezone=Asia%2FDhaka`);
    const p = d.daily.precipitation_sum;
    return { past3: sum(p.slice(0, 3)), next7: sum(p.slice(3)), maxDay: safeMax(p.slice(3)) ?? 0, maxProb: null, days: d.daily.time.slice(3), daily: p.slice(3) };
  }
  const d = await getJSON(`https://api.open-meteo.com/v1/forecast?latitude=${loc.lat}&longitude=${loc.lon}&daily=precipitation_sum,precipitation_probability_max&past_days=3&forecast_days=7&timezone=auto`);
  const p = d.daily.precipitation_sum, pr = d.daily.precipitation_probability_max || [];
  return { past3: sum(p.slice(0, 3)), next7: sum(p.slice(3)), maxDay: safeMax(p.slice(3)) ?? 0, maxProb: safeMax(pr.slice(3)), days: d.daily.time.slice(3), daily: p.slice(3) };
}

// Overview: all 10 upazilas in three batched requests (baseline 50 pts, forecast 10 cells, rain 10 pts).
async function loadOverview() {
  const today = iso(new Date());
  const allPts = PRESETS.flatMap((p) => around(p.lat, p.lon));
  const base = await getJSON(floodUrl(allPts, `daily=river_discharge&start_date=${addDays(today, -365)}&end_date=${addDays(today, -1)}`), 40000);
  const cells = PRESETS.map((p, i) => pickCell(base.slice(i * 5, i * 5 + 5), allPts.slice(i * 5, i * 5 + 5)));
  const fcPts = cells.map((c, i) => (c ? [c.lat, c.lon] : [PRESETS[i].lat, PRESETS[i].lon]));
  const [fc, rain] = await Promise.all([
    getJSON(floodUrl(fcPts, `daily=river_discharge&forecast_days=14`)),
    getJSON(`https://api.open-meteo.com/v1/forecast?latitude=${PRESETS.map((p) => p.lat).join(",")}&longitude=${PRESETS.map((p) => p.lon).join(",")}&daily=precipitation_sum&forecast_days=7&timezone=Asia%2FDhaka`),
  ]);
  const items = PRESETS.map((p, i) => {
    const c = cells[i], f = fc[i]?.daily?.river_discharge || [], tm = fc[i]?.daily?.time || [];
    const fcPeak = safeMax(f.slice(1)), idx = fcPeak != null ? f.indexOf(fcPeak, 1) : -1;
    const rain7 = sum(rain[i]?.daily?.precipitation_sum || []);
    const level = c ? quickLevel(fcPeak, c.p90, c.max, rain7) : (rain7 > 250 ? "HIGH" : rain7 > 150 ? "MODERATE" : "LOW");
    return { name: p.name, level, fcPeak, now: f[0], p90: c?.p90 ?? null, max: c?.max ?? null, rain7, peakDate: idx >= 0 ? tm[idx] : null, cell: c ? { lat: c.lat, lon: c.lon } : null };
  });
  return { at: new Date().toISOString(), items };
}

/* ───────────── AI analysis (the App's primary function) ───────────── */
function buildPrompt(loc, river, rain, replay) {
  const facts = {
    location: `${loc.name}${loc.admin ? ", " + loc.admin : ""}${loc.country ? ", " + loc.country : ""}`,
    assessment_date: replay ? `${REPLAY.asOf} (historical replay of the June 2022 Sylhet flood)` : iso(new Date()),
    river: river ? {
      source: "GloFAS river discharge via Open-Meteo (m3/s), cell nearest main channel",
      current_flow: river.now, forecast_peak_14d: river.fcPeak, forecast_peak_date: river.peakDate, ensemble_upper_peak_14d: river.ensPeak,
      one_year_median: river.cell.median, one_year_p90: river.cell.p90, one_year_max: river.cell.max,
      peak_vs_p90_ratio: river.fcPeak && river.cell.p90 ? +(river.fcPeak / river.cell.p90).toFixed(2) : null,
      change_last_30d_pct: river.change30 != null ? +river.change30.toFixed(0) : null,
    } : "no river channel in GloFAS grid near this point",
    rainfall_mm: { past_3_days: +rain.past3.toFixed(1), next_7_days: +rain.next7.toFixed(1), wettest_day_ahead: +rain.maxDay.toFixed(1), max_precip_probability_pct: rain.maxProb, daily_next_7: rain.daily.map((x) => +(x || 0).toFixed(1)) },
  };
  return `You are Flood Sentinel, a flood early-warning analyst for Bangladesh and South Asia. Assess river-flood risk for the next 14 days using ONLY the data below. Be calibrated: dry-season low flows must be LOW; reserve SEVERE for flows forecast at or above the one-year maximum or extreme rainfall (>150 mm/day or >400 mm/week). Consider that GloFAS discharge already integrates upstream rain (e.g. Meghalaya for Sylhet).
Write for ordinary households with low disaster literacy: plain words, no jargon, every action concrete (what, where, when). Actions must match the level — LOW means reassurance and simple preparation, SEVERE means immediate protective steps.

DATA (JSON):
${JSON.stringify(facts, null, 1)}

Reply with ONLY a JSON object, no markdown, exactly these keys:
{"risk":"LOW|MODERATE|HIGH|SEVERE","confidence":"low|medium|high","headline_en":"one plain sentence","headline_bn":"same in natural Bangla","reasons_en":["3-4 short data-backed reasons citing numbers"],"reasons_bn":["same in Bangla"],"actions_en":["4-5 concrete household actions matched to the risk level"],"actions_bn":["same in Bangla"],"peak_window_en":"when risk peaks, e.g. '17-19 June'","peak_window_bn":"same in Bangla","sms_bn":"Bangla SMS alert under 160 characters for local residents","caveat_en":"one-sentence limitation","caveat_bn":"same in Bangla"}`;
}
function parseAI(text) {
  const m = text && text.match(/\{[\s\S]*\}/);
  if (!m) throw new Error("no JSON in AI reply");
  const o = JSON.parse(m[0]);
  if (!RISK_LEVELS.includes(o.risk)) o.risk = "MODERATE";
  for (const k of ["reasons_en", "reasons_bn", "actions_en", "actions_bn"]) if (!Array.isArray(o[k])) o[k] = [];
  return o;
}
async function analyse(prompt) {
  const reply = unwrap(await state.anna.llm.complete({ messages: [{ role: "user", content: { type: "text", text: prompt } }], maxTokens: 3000, temperature: 0.2 }));
  const text = reply?.content?.text ?? (Array.isArray(reply?.content) ? reply.content.map((c) => c.text || "").join("") : "");
  if (reply?.stopReason === "maxTokens" && !/\}\s*$/.test(text.trim())) throw new Error("AI reply was truncated — please retry");
  return parseAI(text);
}

/* ───────────── run ───────────── */
function setStep(name, status) { document.querySelectorAll("#progress li").forEach((li) => { if (li.dataset.step === name) li.className = status; }); }
function showError(msg) { const e = $("error"); e.textContent = msg; e.hidden = false; }

async function run(replay = false, loc = null) {
  if (state.busy) return;
  loc = replay ? REPLAY : (loc || state.loc);
  if (!loc) return;
  if (!replay) selectLoc(loc);
  showTab("check");
  state.busy = true;
  $("run").disabled = true; $("replay").disabled = true; $("homeCheck").disabled = true;
  $("error").hidden = true; $("result").hidden = true; $("progress").hidden = false;
  document.querySelectorAll("#progress li").forEach((li) => (li.className = ""));
  $("progress").scrollIntoView({ behavior: "smooth", block: "nearest" });
  const asOf = replay ? REPLAY.asOf : null;
  let river = null, rain = null;
  try {
    setStep("river", "active"); river = await loadRiver(loc, asOf); setStep("river", "done");
    setStep("rain", "active"); rain = await loadRain(loc, asOf); setStep("rain", "done");
  } catch (e) {
    $("progress").hidden = true;
    const cached = !replay && state.results[key(loc)];
    if (cached) { state.last = { ...cached, stale: true }; render(); }
    else showError(t("dataFail") + e.message);
    return finish();
  }
  setStep("ai", "active");
  let ai = null;
  if (!state.anna) showError(t("noHost"));
  else {
    try { ai = await analyse(buildPrompt(loc, river, rain, replay)); setStep("ai", "done"); }
    catch (e) { showError(t("aiFail") + (e.message || e)); }
  }
  $("progress").hidden = true;
  state.last = { loc, river, rain, ai, replay, at: new Date().toISOString(), stale: false };
  render();
  if (ai && !replay) {
    updateWatchRisk(loc, ai.risk);
    state.results[key(loc)] = { loc, river, rain, ai, replay: false, at: state.last.at };
    const keys = Object.keys(state.results); if (keys.length > 8) delete state.results[keys[0]];
    store("results", state.results);
    if (state.home && key(state.home) === key(loc)) renderHome();
  }
  if (state.anna && ai) {
    state.anna.window.set_title({ title: `Flood Sentinel — ${loc.name}: ${ai.risk}` }).catch(() => {});
    store("last", { name: loc.name, risk: ai.risk, at: state.last.at, replay });
  }
  finish();
}
function finish() { state.busy = false; $("run").disabled = !state.loc; $("replay").disabled = false; $("homeCheck").disabled = false; }

/* ───────────── render result ───────────── */
function render() {
  const L = state.last;
  if (!L) return;
  const { loc, river, rain, ai, replay } = L;
  $("result").hidden = false;
  $("replayBanner").hidden = !replay; $("replayBanner").textContent = t("replayBanner");
  $("staleBanner").hidden = !L.stale; $("staleBanner").textContent = `${t("stale")} ${fmtDT(L.at)}.`;
  $("rLoc").textContent = locLabel(loc) + (loc.admin && loc.admin !== loc.name ? `, ${loc.admin}` : "");
  $("rAsof").textContent = replay ? t("replayAsof") : `${t("asof")} ${fmtDT(L.at)}${ai ? ` · ${t("conf")}: ${ai.confidence}` : ""}`;
  const risk = ai?.risk;
  $("verdictCard").className = "card verdict " + (risk || "");
  $("rBadge").className = "badge big " + (risk || ""); $("rBadge").hidden = !ai;
  $("rIco").textContent = risk ? RISK[risk].ico : ""; $("rLevel").textContent = risk ? riskLabel(risk) : "";
  $("rHeadline").textContent = ai ? (state.lang === "bn" ? ai.headline_bn : ai.headline_en) : "";
  $("rHeadlineBn").textContent = ai ? (state.lang === "bn" ? ai.headline_en : ai.headline_bn) : "";
  const pw = ai ? (state.lang === "bn" ? ai.peak_window_bn || ai.peak_window_en : ai.peak_window_en) : "";
  $("rPeak").textContent = pw ? `${t("peakWindow")} ${pw}` : "";

  fillList("rDo", ai ? (state.lang === "bn" ? ai.actions_bn : ai.actions_en) : []);
  const sms = ai?.sms_bn || "";
  $("rSms").textContent = sms;
  $("rSmsCount").textContent = sms ? `${[...sms].length} ${t("smsChars")}` : "";
  $("waShare").href = sms ? `https://wa.me/?text=${encodeURIComponent(sms)}` : "#";
  $("waShare").hidden = !sms;

  drawResultMap(loc, river);
  $("rMapNote").textContent = river ? t("mapNote") : t("noRiver");

  const ratio = river?.fcPeak && river?.cell.p90 ? (river.fcPeak / river.cell.p90) * 100 : null;
  const metrics = [
    [t("mPeak"), river ? `${fmt(river.fcPeak, 1)} m³/s` : "—", river ? `${t("mNow")} ${fmt(river.now, 1)}${river.peakDate ? " · " + river.peakDate : ""}` : t("noRiver")],
    [t("mVsHigh"), ratio != null ? `${fmt(ratio)}%` : "—", river ? `${t("mOfP90")} (${fmt(river.cell.p90, 1)})` : ""],
    [t("mRain"), `${fmt(rain.next7)} mm`, `${fmt(rain.past3)} mm · ${t("past3")}`],
    [t("mRainMax"), `${fmt(rain.maxDay)} mm`, rain.maxProb != null ? `${fmt(rain.maxProb)}% ${t("mProb")}` : t("mObserved")],
  ];
  $("rMetrics").replaceChildren(...metrics.map(([k, v, s]) => { const d = el("div", "metric"); d.append(el("div", "k", k), el("div", "v", v), el("div", "s", s)); return d; }));
  $("rChart").replaceChildren(river ? chart(river) : el("p", "hint", t("noRiver")));
  fillList("rWhy", ai ? (state.lang === "bn" ? ai.reasons_bn : ai.reasons_en) : []);
  $("rCaveat").textContent = ai ? (state.lang === "bn" ? ai.caveat_bn : ai.caveat_en) || "" : "";
  $("watch").hidden = replay; $("setHomeHere").hidden = replay;
  $("watch").textContent = isWatched(loc) ? t("watchAdded") : t("watchAdd");
  const isHome = state.home && key(state.home) === key(loc);
  $("setHomeHere").textContent = isHome ? t("isHome") : t("setHomeHere"); $("setHomeHere").disabled = !!isHome;
}
function fillList(id, items) { $(id).replaceChildren(...items.map((x) => el("li", null, x))); }

function chart(r) {
  const W = 900, H = 220, P = { l: 52, r: 12, t: 14, b: 26 };
  const vals = r.flow.map((v) => v ?? null);
  const ymax = Math.max(r.cell.p90 || 0, r.ensPeak || 0, ...vals.filter((v) => v != null)) * 1.12 || 1;
  const x = (i) => P.l + (i / (vals.length - 1)) * (W - P.l - P.r);
  const y = (v) => H - P.b - (v / ymax) * (H - P.t - P.b);
  const pts = (from, to) => vals.slice(from, to + 1).map((v, k) => (v == null ? null : `${x(from + k).toFixed(1)},${y(v).toFixed(1)}`)).filter(Boolean).join(" ");
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("viewBox", `0 0 ${W} ${H}`); svg.setAttribute("role", "img"); svg.setAttribute("aria-label", t("chartTitle"));
  const add = (tag, attrs, text) => { const n = document.createElementNS(ns, tag); for (const k in attrs) n.setAttribute(k, attrs[k]); if (text) n.textContent = text; svg.append(n); return n; };
  for (let g = 0; g <= 4; g++) {
    const v = (ymax / 4) * g;
    add("line", { x1: P.l, x2: W - P.r, y1: y(v), y2: y(v), stroke: "var(--line)", "stroke-width": 1 });
    add("text", { x: P.l - 6, y: y(v) + 4, "text-anchor": "end", "font-size": 11, fill: "var(--muted)" }, fmt(v, v < 10 ? 1 : 0));
  }
  if (r.cell.p90) add("line", { x1: P.l, x2: W - P.r, y1: y(r.cell.p90), y2: y(r.cell.p90), stroke: "var(--p90)", "stroke-width": 1.5, "stroke-dasharray": "6 5" });
  add("line", { x1: x(r.ti), x2: x(r.ti), y1: P.t, y2: H - P.b, stroke: "var(--muted)", "stroke-width": 1, "stroke-dasharray": "2 4" });
  add("polyline", { points: pts(0, r.ti), fill: "none", stroke: "var(--obs)", "stroke-width": 2.5, "stroke-linejoin": "round" });
  add("polyline", { points: pts(r.ti, vals.length - 1), fill: "none", stroke: "var(--fc)", "stroke-width": 2.5, "stroke-linejoin": "round" });
  [0, r.ti, vals.length - 1].forEach((i, k) => add("text", { x: x(i), y: H - 8, "text-anchor": k === 0 ? "start" : k === 2 ? "end" : "middle", "font-size": 11, fill: "var(--muted)" }, r.time[i]?.slice(5)));
  return svg;
}

/* ───────────── maps (Leaflet, bundled) ───────────── */
const hasL = () => typeof window.L !== "undefined";
function baseMap(id, center, zoom) {
  if (!hasL()) return null;
  if (state.maps[id]) return state.maps[id];
  const m = L.map(id, { zoomControl: true, attributionControl: true, scrollWheelZoom: false }).setView(center, zoom);
  L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}", { maxZoom: 17, attribution: "Tiles © Esri" }).addTo(m);
  state.maps[id] = m;
  return m;
}
const pin = (cls, size = 14) => L.divIcon({ className: `fs-pin pin-${cls} pin-${size}`, html: "", iconSize: [size, size], iconAnchor: [size / 2, size / 2] });
function drawResultMap(loc, river) {
  const m = baseMap("rMap", [loc.lat, loc.lon], 11);
  if (!m) return;
  if (state.rLayer) state.rLayer.remove();
  const g = L.layerGroup().addTo(m);
  L.marker([loc.lat, loc.lon], { icon: pin("loc", 16) }).bindPopup(locLabel(loc)).addTo(g);
  if (river) {
    L.rectangle([[river.cell.lat - 0.025, river.cell.lon - 0.025], [river.cell.lat + 0.025, river.cell.lon + 0.025]], { color: "#f97316", weight: 1.5, fillOpacity: .15 }).addTo(g);
    L.marker([river.cell.lat, river.cell.lon], { icon: pin("cell", 14) }).bindPopup(`GloFAS cell · ${fmt(river.cell.median, 1)} m³/s median`).addTo(g);
    m.fitBounds(L.latLngBounds([[loc.lat, loc.lon], [river.cell.lat, river.cell.lon]]).pad(0.6));
  } else m.setView([loc.lat, loc.lon], 11);
  state.rLayer = g;
  setTimeout(() => m.invalidateSize(), 50);
}
function drawOverviewMap() {
  const m = baseMap("ovMap", [24.9, 90.6], 7);
  if (!m) return;
  if (state.ovLayer) state.ovLayer.remove();
  const g = L.layerGroup().addTo(m);
  const items = state.overview?.items || [];
  PRESETS.forEach((p) => {
    const it = items.find((x) => x.name === p.name);
    const mk = L.marker([p.lat, p.lon], { icon: pin(it ? it.level : "none", 18) }).addTo(g);
    mk.bindPopup(`<b>${locLabel(p)}</b><br>${it ? `${RISK[it.level].ico} ${riskLabel(it.level)}` : "…"}`);
    mk.on("click", () => run(false, p));
  });
  if (state.home && !PRESETS.some((p) => key(p) === key(state.home))) L.marker([state.home.lat, state.home.lon], { icon: pin("loc", 14) }).bindPopup(locLabel(state.home)).addTo(g);
  state.ovLayer = g;
  setTimeout(() => m.invalidateSize(), 50);
}

/* ───────────── overview & home ───────────── */
async function refreshOverview(force = false) {
  const fresh = state.overview && Date.now() - new Date(state.overview.at) < 3 * 3600e3;
  if (!force && fresh) { renderOverview(); return; }
  $("ovGrid").replaceChildren(...PRESETS.map(() => el("div", "ov skeleton", "…")));
  try {
    state.overview = await loadOverview();
    state.overview.cached = false;
    store("overview", state.overview);
  } catch (e) {
    if (state.overview) state.overview.cached = true;
    else { $("ovGrid").replaceChildren(el("p", "hint", t("ovFail") + " " + e.message)); $("ovSub").textContent = ""; drawOverviewMap(); return; }
  }
  renderOverview();
}
function renderOverview() {
  const ov = state.overview;
  if (!ov) return;
  $("ovSub").textContent = `${ov.cached ? t("ovCached") : t("ovUpdated")} ${fmtDT(ov.at)}`;
  const order = { SEVERE: 0, HIGH: 1, MODERATE: 2, LOW: 3 };
  const items = [...ov.items].sort((a, b) => order[a.level] - order[b.level]);
  $("ovGrid").replaceChildren(...items.map((it) => {
    const p = PRESETS.find((x) => x.name === it.name);
    const b = el("button", "ov"); b.type = "button";
    const left = el("div"); left.append(el("div", "n", locLabel(p)));
    const ratio = it.fcPeak && it.p90 ? Math.round((it.fcPeak / it.p90) * 100) : null;
    left.append(el("div", "s", ratio != null ? `${fmt(ratio)}% ${t("ofHigh")}${it.peakDate ? ` · ${t("peakIn")} ${it.peakDate.slice(5)}` : ""}` : `${fmt(it.rain7)} mm / 7d`));
    const lv = el("span", "lv " + it.level, `${RISK[it.level].ico} ${riskLabel(it.level)}`);
    b.append(left, lv); b.onclick = () => run(false, p);
    return b;
  }));
  drawOverviewMap();
}
function renderHome() {
  const h = state.home;
  $("homeSet").textContent = h ? t("homeChange") : t("homeSet");
  $("homeCheck").hidden = !h;
  $("homeSummary").hidden = !h;
  $("homeSub").textContent = h ? t("homeSubSet") : t("homeSubNone");
  if (!h) return;
  const r = state.results[key(h)];
  const box = $("homeSummary"); box.replaceChildren();
  box.append(el("b", null, locLabel(h) + (h.admin && h.admin !== h.name ? `, ${h.admin}` : "")));
  if (r?.ai) {
    box.append(el("span", "lv " + r.ai.risk, `${RISK[r.ai.risk].ico} ${riskLabel(r.ai.risk)}`));
    box.append(el("span", "hint", `${t("asof")} ${fmtDT(r.at)}`));
  }
}
function setHome(loc) {
  state.home = { name: loc.name, bn: loc.bn, admin: loc.admin, country: loc.country, lat: loc.lat, lon: loc.lon };
  store("home", state.home);
  renderHome(); drawOverviewMap(); render();
  setStatus(`${t("homeDone")} ${locLabel(state.home)}`);
}

/* ───────────── location picking ───────────── */
function selectLoc(loc) {
  state.loc = loc;
  const s = $("selected");
  s.replaceChildren(document.createTextNode(t("selected") + " "), el("b", null, locLabel(loc)), document.createTextNode(loc.admin && loc.admin !== loc.name ? `, ${loc.admin}` : ""));
  $("run").disabled = state.busy;
  document.querySelectorAll("#chips .chip").forEach((c) => c.classList.toggle("on", c.dataset.name === loc.name));
}
function renderChips(containerId, onPick, current) {
  $(containerId).replaceChildren(...PRESETS.map((p) => {
    const b = el("button", "chip", locLabel(p)); b.dataset.name = p.name; b.type = "button";
    b.onclick = () => onPick(p);
    if (current?.name === p.name) b.classList.add("on");
    return b;
  }));
}
async function geocode(q) {
  const d = await getJSON(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(q)}&count=8&language=en&format=json`, 10000);
  const rows = (d.results || []).map((r) => ({ name: r.name, admin: r.admin2 || r.admin1 || "", country: r.country || "", cc: r.country_code, lat: r.latitude, lon: r.longitude }));
  return rows.sort((a, b) => (b.cc === "BD") - (a.cc === "BD"));
}
function wireSearch(inputId, boxId, onPick) {
  const input = $(inputId), box = $(boxId);
  let timer, rows = [];
  input.addEventListener("input", () => {
    clearTimeout(timer);
    const q = input.value.trim();
    if (q.length < 2) { box.hidden = true; return; }
    timer = setTimeout(async () => {
      try { rows = await geocode(q); } catch { rows = []; }
      box.replaceChildren(...rows.map((r) => {
        const li = el("li", null, r.name);
        li.append(document.createTextNode(" "), el("small", null, [r.admin, r.country].filter(Boolean).join(", ")));
        li.onclick = () => { onPick(r); input.value = ""; box.hidden = true; };
        return li;
      }));
      box.hidden = rows.length === 0;
    }, 300);
  });
  input.addEventListener("keydown", (e) => { if (e.key === "Enter" && rows[0]) { onPick(rows[0]); input.value = ""; box.hidden = true; } });
  document.addEventListener("click", (e) => { if (!e.target.closest(".search")) box.hidden = true; });
}

/* ───────────── watchlist ───────────── */
const isWatched = (l) => state.watch.some((w) => key(w) === key(l));
function saveWatch() { store("watchlist", state.watch); renderWatch(); }
function toggleWatch() {
  const l = state.last?.loc; if (!l) return;
  if (isWatched(l)) state.watch = state.watch.filter((w) => key(w) !== key(l));
  else state.watch.push({ ...l, lastRisk: state.last.ai?.risk || null, lastAt: state.last.at });
  saveWatch(); render();
}
function updateWatchRisk(l, risk) { const w = state.watch.find((x) => key(x) === key(l)); if (w) { w.lastRisk = risk; w.lastAt = new Date().toISOString(); saveWatch(); } }
function renderWatch() {
  $("watchCard").hidden = state.watch.length === 0;
  $("watchList").replaceChildren(...state.watch.map((w) => {
    const li = el("li");
    const left = el("div"); left.append(el("b", null, locLabel(w)), document.createTextNode(w.admin ? `, ${w.admin}` : ""));
    const act = el("div", "actions");
    if (w.lastRisk) act.append(el("span", `mini lv ${w.lastRisk}`, `${RISK[w.lastRisk].ico} ${riskLabel(w.lastRisk)}`));
    const c = el("button", "ghost", t("check")); c.onclick = () => run(false, w);
    const x = el("button", "ghost", t("remove")); x.onclick = () => { state.watch = state.watch.filter((v) => key(v) !== key(w)); saveWatch(); };
    act.append(c, x); li.append(left, act);
    return li;
  }));
}

/* ───────────── preparedness ───────────── */
function renderPrep() {
  const wrap = $("prepList"); wrap.replaceChildren(); wrap.className = "prep";
  [["before", "prepBefore"], ["during", "prepDuring"], ["after", "prepAfter"]].forEach(([k, title]) => {
    wrap.append(el("h4", null, t(title)));
    PREP[k][state.lang].forEach((text, i) => {
      const id = `${k}-${i}`;
      const lab = el("label"); const cb = el("input"); cb.type = "checkbox"; cb.checked = !!state.prep[id];
      if (cb.checked) lab.classList.add("done");
      cb.onchange = () => { state.prep[id] = cb.checked; lab.classList.toggle("done", cb.checked); store("prep", state.prep); };
      lab.append(cb, el("span", null, text)); wrap.append(lab);
    });
  });
  $("levelsList").replaceChildren(...RISK_LEVELS.map((r) => {
    const li = el("li"); li.append(el("span", "lv " + r, `${RISK[r].ico} ${riskLabel(r)}`), el("span", null, state.lang === "bn" ? RISK[r].bnDesc : RISK[r].enDesc)); return li;
  }));
}

/* ───────────── tabs, language, theme ───────────── */
function showTab(name) {
  state.tab = name;
  document.querySelectorAll(".tab").forEach((b) => b.classList.toggle("on", b.dataset.tab === name));
  ["home", "check", "prep"].forEach((k) => ($(`tab-${k}`).hidden = k !== name));
  if (name === "home") setTimeout(() => state.maps.ovMap?.invalidateSize(), 30);
  if (name === "check") setTimeout(() => state.maps.rMap?.invalidateSize(), 30);
}
function applyLang(lang) {
  state.lang = lang === "bn" ? "bn" : "en";
  document.documentElement.lang = state.lang;
  document.querySelectorAll("[data-i18n]").forEach((n) => (n.textContent = t(n.dataset.i18n)));
  document.querySelectorAll("[data-i18n-ph]").forEach((n) => (n.placeholder = t(n.dataset.i18nPh)));
  document.querySelectorAll(".lang button").forEach((b) => b.classList.toggle("on", b.dataset.lang === state.lang));
  renderChips("chips", selectLoc, state.loc);
  renderChips("hchips", (p) => { setHome(p); closeHomeDlg(); }, state.home);
  if (state.loc) selectLoc(state.loc); else $("selected").textContent = t("noneSelected");
  renderWatch(); renderHome(); renderOverview(); renderPrep(); render();
}
function openHomeDlg() { $("homeDlg").hidden = false; $("hq").focus(); }
function closeHomeDlg() { $("homeDlg").hidden = true; }

/* ───────────── entry payload from the Anna assistant ───────────── */
async function handlePayload(p) {
  if (!p || typeof p !== "object") return;
  if (p.mode === "replay") return run(true);
  const name = p.location || p.place || p.upazila;
  if (!name) return;
  const q = String(name).toLowerCase();
  const preset = PRESETS.find((x) => x.name.toLowerCase().includes(q) || q.includes(x.admin.toLowerCase()));
  if (preset) return run(false, preset);
  try { const rows = await geocode(name); if (rows[0]) run(false, rows[0]); } catch {}
}

/* ───────────── boot ───────────── */
async function main() {
  document.querySelectorAll(".lang button").forEach((b) => (b.onclick = () => { applyLang(b.dataset.lang); store("lang", state.lang); }));
  document.querySelectorAll(".tab").forEach((b) => (b.onclick = () => showTab(b.dataset.tab)));
  $("run").onclick = () => run(false);
  $("replay").onclick = () => run(true);
  $("again").onclick = () => run(!!state.last?.replay, state.last?.loc);
  $("watch").onclick = toggleWatch;
  $("setHomeHere").onclick = () => state.last?.loc && setHome(state.last.loc);
  $("homeSet").onclick = openHomeDlg;
  $("homeCancel").onclick = closeHomeDlg;
  $("homeDlg").addEventListener("click", (e) => { if (e.target === $("homeDlg")) closeHomeDlg(); });
  $("homeCheck").onclick = () => state.home && run(false, state.home);
  $("ovRefresh").onclick = () => refreshOverview(true);
  $("copySms").onclick = async () => { try { await navigator.clipboard.writeText($("rSms").textContent); $("copySms").textContent = t("copied"); setTimeout(() => ($("copySms").textContent = t("copy")), 1500); } catch {} };
  wireSearch("q", "suggest", selectLoc);
  wireSearch("hq", "hsuggest", (r) => { setHome(r); closeHomeDlg(); });

  try {
    const { AnnaAppRuntime } = await import("/static/anna-apps/_sdk/latest/index.js");
    state.anna = await AnnaAppRuntime.connect();
  } catch { state.anna = null; }
  window.__fs = state;
  // Hydrate from the host's per-user KV store (storage.get), falling back to localStorage.
  const KEYS = ["watchlist", "home", "results", "prep", "overview", "lang"];
  const rs = {};
  if (state.anna) {
    const got = await Promise.all(KEYS.map((k) => state.anna.storage.get({ key: k }).then(unwrap).catch(() => null)));
    KEYS.forEach((k, i) => { if (got[i]?.exists) rs[k] = got[i].value; });
  }
  for (const k of KEYS) if (rs[k] == null) { const v = loadLS(k); if (v != null) rs[k] = v; }
  if (Array.isArray(rs.watchlist)) state.watch = rs.watchlist;
  if (rs.home && rs.home.lat) state.home = rs.home;
  if (rs.results && typeof rs.results === "object") state.results = rs.results;
  if (rs.prep && typeof rs.prep === "object") state.prep = rs.prep;
  if (rs.overview?.items) state.overview = { ...rs.overview, cached: true };
  const theme = state.anna?.theme;
  if (theme) document.documentElement.dataset.theme = theme;
  state.anna?.onThemeChange?.(({ theme }) => (document.documentElement.dataset.theme = theme));
  const lang = rs.lang || (String(state.anna?.locale || navigator.language).startsWith("bn") ? "bn" : "en");
  applyLang(lang);
  selectLoc(state.home || PRESETS[0]);
  if (!state.anna) showError(t("noHost"));
  state.anna?.on?.("entry_payload", handlePayload);

  const payload = state.anna?.entryPayload;
  refreshOverview(false);
  if (payload && typeof payload === "object" && (payload.mode || payload.location || payload.place || payload.upazila)) handlePayload(payload);
  else if (state.home && state.anna) {
    // Open straight to the user's own risk (skip if checked in the last 3 hours).
    const r = state.results[key(state.home)];
    if (!r || Date.now() - new Date(r.at) > 3 * 3600e3) run(false, state.home);
    else { state.last = { ...r, stale: false }; render(); }
  } else if (!state.home) openHomeDlg();
}
main();
