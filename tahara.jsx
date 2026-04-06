import { useState, useEffect } from "react";

const COLORS = {
  cream: "#FDF6EE",
  terracotta: "#C4704F",
  terracottaLight: "#E8956D",
  sage: "#7A9E7E",
  sageLight: "#A8C5AB",
  dustyRose: "#D4A5A5",
  warmBrown: "#6B3D2E",
  gold: "#C9A84C",
  offWhite: "#FAF3EB",
  textDark: "#2D1B14",
  textMid: "#7A5C52",
};

const FONTS = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=DM+Sans:wght@300;400;500&display=swap');
`;

const CYCLE_PHASES = {
  menstruation: { label: "Menstruatie", color: COLORS.terracotta, days: [1, 2, 3, 4, 5] },
  follicular: { label: "Folliculair", color: COLORS.dustyRose, days: [6, 7, 8, 9, 10, 11] },
  ovulation: { label: "Ovulatie", color: COLORS.gold, days: [12, 13, 14, 15, 16] },
  luteal: { label: "Luteaal", color: COLORS.sage, days: [17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28] },
};

const NUTRITION_BY_PHASE = {
  menstruation: {
    title: "Menstruatiefase",
    subtitle: "Voed & herstel",
    tips: [
      { icon: "🫘", text: "IJzerrijke voeding: linzen, spinazie, rood vlees" },
      { icon: "🫚", text: "Omega-3: zalm, walnoten, lijnzaad — vermindert krampen" },
      { icon: "🍫", text: "Pure chocolade (70%+) voor magnesium" },
      { icon: "🍵", text: "Gemberthee en kaneel voor pijnverlichting" },
      { icon: "💧", text: "Extra hydratatie — minimaal 2,5L water" },
    ],
    avoid: ["Alcohol", "Cafeïne", "Gezouten snacks", "Suiker"],
  },
  follicular: {
    title: "Folliculaire fase",
    subtitle: "Opbouwen & floreren",
    tips: [
      { icon: "🥗", text: "Lichte, verse groenten en spruitjes" },
      { icon: "🥚", text: "Eiwitrijke voeding voor oestrogeenproductie" },
      { icon: "🥜", text: "Gefermenteerde voeding: yoghurt, kefir" },
      { icon: "🫐", text: "Antioxidanten: bessen, kleurrijke groenten" },
      { icon: "🌿", text: "Vlaszaad ter ondersteuning oestrogeen" },
    ],
    avoid: ["Zwaar bewerkte voeding", "Te veel rood vlees"],
  },
  ovulation: {
    title: "Ovulatiefase",
    subtitle: "Energie & gloed",
    tips: [
      { icon: "🥦", text: "Kruisbloemige groenten: broccoli, bloemkool" },
      { icon: "🍋", text: "Vezelrijke voeding voor leverdetox" },
      { icon: "🫑", text: "Ontstekingsremmend: kurkuma, groene groenten" },
      { icon: "🐟", text: "Lichte eiwitten: kip, vis, tofu" },
      { icon: "🍓", text: "Vers fruit voor energie en hydratatie" },
    ],
    avoid: ["Processed food", "Alcohol", "Veel zuivel"],
  },
  luteal: {
    title: "Luteale fase",
    subtitle: "Stabiliseer & kalmeer",
    tips: [
      { icon: "🍠", text: "Complexe koolhydraten: zoete aardappel, haver" },
      { icon: "🥑", text: "Gezonde vetten voor progesteronbalans" },
      { icon: "🌰", text: "Magnesium: pompoenpitten, amandelen" },
      { icon: "🍌", text: "Vitamine B6: bananen, kip, kikkererwten" },
      { icon: "🫖", text: "Kruidenthee: valeriaan, passiebloem voor rust" },
    ],
    avoid: ["Suiker", "Zout", "Alcohol", "Veel cafeïne"],
  },
};

const MOODS = ["😊", "😐", "😔", "😤", "😰", "🥰", "😴", "✨"];
const ENERGY_LEVELS = [1, 2, 3, 4, 5];

const ISLAMIC_QUICK = [
  { q: "Hoe lang duurt de minimale menstruatie?", a: "Volgens de Hanbali-madhab is het minimum 1 dag en nacht (24 uur), en het maximum 15 dagen. Bij de Hanafi-madhab is het minimum 3 dagen." },
  { q: "Mag ik Quran lezen tijdens mijn periode?", a: "Er is verschil van mening onder de geleerden. De meerderheid staat het lezen zonder aanraking niet toe. Wel is dhikr, du'a en het luisteren naar Quran toegestaan. Raadpleeg een scholar voor jouw specifieke situatie." },
  { q: "Wat is istihadha (onregelmatig bloedverlies)?", a: "Istihadha is bloedverlies buiten de menstruatiecyclus, buiten nifas. Deze vrouw blijft ritueel rein en verricht haar gebeden. De regels zijn complex — raadpleeg een faqiha." },
  { q: "Wanneer ben ik tahir (rein)?", a: "Je bent tahir wanneer het bloedverlies volledig gestopt is én je ghusl hebt verricht. Het teken van reiniging is droge of witte afscheiding na het bloed." },
];

const styles = `
  ${FONTS}
  * { box-sizing: border-box; margin: 0; padding: 0; }
  
  .tahara-app {
    font-family: 'DM Sans', sans-serif;
    background: ${COLORS.cream};
    min-height: 100vh;
    color: ${COLORS.textDark};
  }

  .header {
    background: ${COLORS.warmBrown};
    padding: 20px 24px 16px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    position: relative;
    overflow: hidden;
  }

  .header::before {
    content: '';
    position: absolute;
    top: -30px; right: -30px;
    width: 120px; height: 120px;
    border-radius: 50%;
    background: rgba(201,168,76,0.15);
  }

  .header-title {
    font-family: 'Cormorant Garamond', serif;
    font-size: 28px;
    font-weight: 300;
    color: ${COLORS.cream};
    letter-spacing: 2px;
  }

  .header-subtitle {
    font-size: 11px;
    color: rgba(253,246,238,0.6);
    letter-spacing: 3px;
    text-transform: uppercase;
    margin-top: 2px;
  }

  .header-arabic {
    font-size: 22px;
    color: ${COLORS.gold};
    opacity: 0.8;
  }

  .nav {
    display: flex;
    background: white;
    border-bottom: 1px solid rgba(196,112,79,0.1);
    overflow-x: auto;
    scrollbar-width: none;
  }

  .nav::-webkit-scrollbar { display: none; }

  .nav-btn {
    flex: 1;
    min-width: 72px;
    padding: 12px 8px;
    border: none;
    background: transparent;
    font-family: 'DM Sans', sans-serif;
    font-size: 10px;
    font-weight: 500;
    color: ${COLORS.textMid};
    cursor: pointer;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
    letter-spacing: 0.5px;
    text-transform: uppercase;
    transition: all 0.2s;
    border-bottom: 2px solid transparent;
  }

  .nav-btn.active {
    color: ${COLORS.terracotta};
    border-bottom-color: ${COLORS.terracotta};
  }

  .nav-icon { font-size: 18px; }

  .page { padding: 20px 16px; max-width: 480px; margin: 0 auto; }

  /* CYCLE PAGE */
  .phase-card {
    background: white;
    border-radius: 20px;
    padding: 20px;
    margin-bottom: 16px;
    box-shadow: 0 2px 12px rgba(107,61,46,0.06);
  }

  .phase-badge {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 6px 14px;
    border-radius: 20px;
    font-size: 12px;
    font-weight: 500;
    margin-bottom: 12px;
  }

  .phase-dot { width: 8px; height: 8px; border-radius: 50%; }

  .cycle-day-big {
    font-family: 'Cormorant Garamond', serif;
    font-size: 72px;
    font-weight: 300;
    line-height: 1;
    color: ${COLORS.terracotta};
  }

  .cycle-day-label {
    font-size: 12px;
    color: ${COLORS.textMid};
    text-transform: uppercase;
    letter-spacing: 2px;
    margin-top: 4px;
  }

  .calendar-grid {
    display: grid;
    grid-template-columns: repeat(7, 1fr);
    gap: 4px;
    margin-top: 16px;
  }

  .cal-day {
    aspect-ratio: 1;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 11px;
    font-weight: 400;
    cursor: pointer;
    transition: all 0.15s;
    color: ${COLORS.textDark};
  }

  .cal-day:hover { transform: scale(1.1); }
  .cal-day.today { font-weight: 600; outline: 2px solid ${COLORS.terracotta}; outline-offset: 1px; }
  .cal-day.period { background: ${COLORS.terracotta}; color: white; }
  .cal-day.fertile { background: ${COLORS.sageLight}; }
  .cal-day.ovulation-day { background: ${COLORS.gold}; color: white; }

  .log-section {
    background: white;
    border-radius: 20px;
    padding: 20px;
    margin-bottom: 16px;
    box-shadow: 0 2px 12px rgba(107,61,46,0.06);
  }

  .section-title {
    font-family: 'Cormorant Garamond', serif;
    font-size: 20px;
    font-weight: 400;
    margin-bottom: 4px;
    color: ${COLORS.warmBrown};
  }

  .section-sub {
    font-size: 12px;
    color: ${COLORS.textMid};
    margin-bottom: 16px;
  }

  .period-toggle-row {
    display: flex;
    gap: 10px;
  }

  .toggle-btn {
    flex: 1;
    padding: 12px;
    border-radius: 12px;
    border: 1.5px solid;
    font-family: 'DM Sans', sans-serif;
    font-size: 13px;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.2s;
  }

  .toggle-btn.yes {
    border-color: ${COLORS.terracotta};
    background: ${COLORS.terracotta};
    color: white;
  }

  .toggle-btn.no {
    border-color: ${COLORS.sage};
    background: transparent;
    color: ${COLORS.sage};
  }

  .flow-picker {
    display: flex;
    gap: 8px;
    margin-top: 12px;
  }

  .flow-btn {
    flex: 1;
    padding: 8px;
    border-radius: 10px;
    border: 1.5px solid rgba(196,112,79,0.2);
    background: transparent;
    font-size: 11px;
    font-family: 'DM Sans', sans-serif;
    cursor: pointer;
    color: ${COLORS.textMid};
    transition: all 0.2s;
    text-align: center;
  }

  .flow-btn.active {
    background: ${COLORS.terracottaLight};
    border-color: ${COLORS.terracotta};
    color: white;
  }

  /* MOOD PAGE */
  .mood-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 10px;
    margin-bottom: 16px;
  }

  .mood-btn {
    aspect-ratio: 1;
    border-radius: 16px;
    border: 2px solid transparent;
    background: white;
    font-size: 28px;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 2px 8px rgba(107,61,46,0.06);
    transition: all 0.2s;
  }

  .mood-btn:hover { transform: scale(1.08); }
  .mood-btn.selected { border-color: ${COLORS.terracotta}; background: rgba(196,112,79,0.08); }

  .energy-bar {
    display: flex;
    gap: 8px;
    align-items: center;
    margin: 16px 0;
  }

  .energy-dot {
    width: 36px; height: 36px;
    border-radius: 50%;
    border: 2px solid rgba(196,112,79,0.2);
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 11px;
    font-weight: 600;
    color: ${COLORS.textMid};
    transition: all 0.2s;
  }

  .energy-dot.active {
    background: ${COLORS.terracotta};
    border-color: ${COLORS.terracotta};
    color: white;
  }

  .energy-label {
    font-size: 12px;
    color: ${COLORS.textMid};
    margin-left: 8px;
  }

  .notes-input {
    width: 100%;
    padding: 12px 14px;
    border-radius: 12px;
    border: 1.5px solid rgba(196,112,79,0.15);
    background: ${COLORS.offWhite};
    font-family: 'DM Sans', sans-serif;
    font-size: 13px;
    color: ${COLORS.textDark};
    resize: none;
    outline: none;
    transition: border-color 0.2s;
    min-height: 80px;
  }

  .notes-input:focus { border-color: ${COLORS.terracotta}; }

  .save-btn {
    width: 100%;
    padding: 14px;
    border-radius: 14px;
    border: none;
    background: ${COLORS.terracotta};
    color: white;
    font-family: 'DM Sans', sans-serif;
    font-size: 14px;
    font-weight: 500;
    cursor: pointer;
    margin-top: 16px;
    transition: all 0.2s;
    letter-spacing: 0.5px;
  }

  .save-btn:hover { background: ${COLORS.warmBrown}; transform: translateY(-1px); }
  .save-btn:active { transform: translateY(0); }

  /* LOG HISTORY */
  .log-entry {
    display: flex;
    align-items: center;
    gap: 14px;
    padding: 12px 0;
    border-bottom: 1px solid rgba(196,112,79,0.08);
  }

  .log-date-badge {
    min-width: 44px;
    text-align: center;
  }

  .log-date-day {
    font-family: 'Cormorant Garamond', serif;
    font-size: 22px;
    font-weight: 400;
    color: ${COLORS.terracotta};
    line-height: 1;
  }

  .log-date-mon {
    font-size: 10px;
    text-transform: uppercase;
    letter-spacing: 1px;
    color: ${COLORS.textMid};
  }

  .log-details { flex: 1; }
  .log-mood-emoji { font-size: 18px; }
  .log-note { font-size: 12px; color: ${COLORS.textMid}; margin-top: 2px; }

  /* NUTRITION */
  .phase-selector {
    display: flex;
    gap: 8px;
    margin-bottom: 20px;
    overflow-x: auto;
    padding-bottom: 4px;
    scrollbar-width: none;
  }

  .phase-chip {
    padding: 8px 16px;
    border-radius: 20px;
    border: 1.5px solid;
    font-size: 11px;
    font-weight: 500;
    font-family: 'DM Sans', sans-serif;
    cursor: pointer;
    white-space: nowrap;
    transition: all 0.2s;
    letter-spacing: 0.3px;
  }

  .nutrition-tip {
    display: flex;
    align-items: flex-start;
    gap: 12px;
    padding: 12px 0;
    border-bottom: 1px solid rgba(196,112,79,0.07);
  }

  .tip-icon { font-size: 22px; flex-shrink: 0; margin-top: 1px; }
  .tip-text { font-size: 13px; line-height: 1.5; color: ${COLORS.textDark}; }

  .avoid-section {
    background: rgba(196,112,79,0.06);
    border-radius: 14px;
    padding: 14px 16px;
    margin-top: 16px;
  }

  .avoid-title {
    font-size: 11px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 1.5px;
    color: ${COLORS.terracotta};
    margin-bottom: 10px;
  }

  .avoid-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }

  .avoid-tag {
    padding: 4px 12px;
    border-radius: 20px;
    background: white;
    font-size: 11px;
    color: ${COLORS.textMid};
    border: 1px solid rgba(196,112,79,0.15);
  }

  /* ISLAMIC Q&A */
  .islamic-header {
    background: linear-gradient(135deg, ${COLORS.warmBrown} 0%, #3D1F14 100%);
    border-radius: 20px;
    padding: 24px 20px;
    margin-bottom: 20px;
    text-align: center;
    position: relative;
    overflow: hidden;
  }

  .islamic-header::before {
    content: '✦';
    position: absolute;
    font-size: 80px;
    opacity: 0.05;
    top: -10px; right: -10px;
    color: ${COLORS.gold};
  }

  .bismillah {
    font-family: 'Cormorant Garamond', serif;
    font-size: 22px;
    font-weight: 300;
    color: ${COLORS.gold};
    letter-spacing: 3px;
    margin-bottom: 8px;
    font-style: italic;
  }

  .islamic-desc {
    font-size: 12px;
    color: rgba(253,246,238,0.7);
    line-height: 1.6;
  }

  .quick-q-section {
    margin-bottom: 20px;
  }

  .quick-q-label {
    font-size: 11px;
    text-transform: uppercase;
    letter-spacing: 2px;
    color: ${COLORS.textMid};
    font-weight: 600;
    margin-bottom: 12px;
  }

  .quick-q-item {
    background: white;
    border-radius: 14px;
    padding: 14px 16px;
    margin-bottom: 8px;
    box-shadow: 0 2px 8px rgba(107,61,46,0.05);
    cursor: pointer;
    border: 1.5px solid transparent;
    transition: all 0.2s;
  }

  .quick-q-item.expanded { border-color: rgba(201,168,76,0.3); }

  .quick-q-question {
    font-size: 13px;
    font-weight: 500;
    color: ${COLORS.warmBrown};
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 8px;
  }

  .quick-q-chevron { 
    color: ${COLORS.gold}; 
    font-size: 12px; 
    flex-shrink: 0;
    transition: transform 0.2s;
  }

  .quick-q-chevron.open { transform: rotate(180deg); }

  .quick-q-answer {
    font-size: 12px;
    color: ${COLORS.textMid};
    line-height: 1.7;
    margin-top: 10px;
    padding-top: 10px;
    border-top: 1px solid rgba(201,168,76,0.15);
  }

  .disclaimer {
    background: rgba(201,168,76,0.08);
    border-left: 3px solid ${COLORS.gold};
    padding: 10px 14px;
    border-radius: 0 10px 10px 0;
    font-size: 11px;
    color: ${COLORS.textMid};
    line-height: 1.6;
    margin-bottom: 20px;
  }

  .ai-chat-section {
    background: white;
    border-radius: 20px;
    padding: 20px;
    box-shadow: 0 2px 12px rgba(107,61,46,0.06);
  }

  .chat-messages {
    min-height: 80px;
    max-height: 280px;
    overflow-y: auto;
    margin-bottom: 14px;
    padding-right: 4px;
  }

  .chat-bubble {
    padding: 10px 14px;
    border-radius: 14px;
    font-size: 13px;
    line-height: 1.6;
    margin-bottom: 8px;
    max-width: 90%;
    animation: fadeUp 0.3s ease;
  }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(6px); }
    to { opacity: 1; transform: translateY(0); }
  }

  .bubble-user {
    background: ${COLORS.terracotta};
    color: white;
    margin-left: auto;
    border-radius: 14px 14px 4px 14px;
  }

  .bubble-ai {
    background: ${COLORS.offWhite};
    color: ${COLORS.textDark};
    border: 1px solid rgba(196,112,79,0.1);
    border-radius: 4px 14px 14px 14px;
  }

  .bubble-loading {
    display: flex;
    gap: 4px;
    align-items: center;
    padding: 12px 14px;
  }

  .dot-pulse {
    width: 6px; height: 6px;
    border-radius: 50%;
    background: ${COLORS.terracotta};
    animation: pulse 1.2s ease-in-out infinite;
  }

  .dot-pulse:nth-child(2) { animation-delay: 0.2s; }
  .dot-pulse:nth-child(3) { animation-delay: 0.4s; }

  @keyframes pulse {
    0%, 60%, 100% { transform: scale(1); opacity: 0.4; }
    30% { transform: scale(1.3); opacity: 1; }
  }

  .chat-input-row {
    display: flex;
    gap: 8px;
  }

  .chat-input {
    flex: 1;
    padding: 10px 14px;
    border-radius: 12px;
    border: 1.5px solid rgba(196,112,79,0.15);
    background: ${COLORS.offWhite};
    font-family: 'DM Sans', sans-serif;
    font-size: 13px;
    outline: none;
    transition: border-color 0.2s;
    color: ${COLORS.textDark};
  }

  .chat-input:focus { border-color: ${COLORS.terracotta}; }

  .chat-send-btn {
    width: 40px; height: 40px;
    border-radius: 12px;
    border: none;
    background: ${COLORS.terracotta};
    color: white;
    font-size: 16px;
    cursor: pointer;
    transition: all 0.2s;
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .chat-send-btn:hover { background: ${COLORS.warmBrown}; }
  .chat-send-btn:disabled { opacity: 0.5; cursor: not-allowed; }

  .toast {
    position: fixed;
    bottom: 24px;
    left: 50%;
    transform: translateX(-50%) translateY(0);
    background: ${COLORS.warmBrown};
    color: ${COLORS.cream};
    padding: 10px 20px;
    border-radius: 20px;
    font-size: 13px;
    font-weight: 500;
    z-index: 999;
    animation: slideUp 0.3s ease, fadeOut 0.4s ease 2s forwards;
    white-space: nowrap;
  }

  @keyframes slideUp {
    from { transform: translateX(-50%) translateY(20px); opacity: 0; }
    to { transform: translateX(-50%) translateY(0); opacity: 1; }
  }

  @keyframes fadeOut {
    to { opacity: 0; transform: translateX(-50%) translateY(10px); }
  }

  .stats-row {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    gap: 10px;
    margin-bottom: 16px;
  }

  .stat-card {
    background: white;
    border-radius: 16px;
    padding: 14px 12px;
    text-align: center;
    box-shadow: 0 2px 8px rgba(107,61,46,0.05);
  }

  .stat-num {
    font-family: 'Cormorant Garamond', serif;
    font-size: 28px;
    font-weight: 400;
    color: ${COLORS.terracotta};
    line-height: 1;
  }

  .stat-label {
    font-size: 10px;
    color: ${COLORS.textMid};
    text-transform: uppercase;
    letter-spacing: 0.8px;
    margin-top: 4px;
  }
`;

const getDayPhase = (cycleDay) => {
  for (const [key, phase] of Object.entries(CYCLE_PHASES)) {
    if (phase.days.includes(cycleDay)) return { key, ...phase };
  }
  return { key: "menstruation", ...CYCLE_PHASES.menstruation };
};

const MONTH_DAYS_NL = ["Ma", "Di", "Wo", "Do", "Vr", "Za", "Zo"];

export default function TaharaApp() {
  const [activeTab, setActiveTab] = useState("cycle");
  const [cycleDay, setCycleDay] = useState(3);
  const [periodActive, setPeriodActive] = useState(true);
  const [flow, setFlow] = useState("matig");
  const [selectedMood, setSelectedMood] = useState(null);
  const [energyLevel, setEnergyLevel] = useState(null);
  const [notes, setNotes] = useState("");
  const [logs, setLogs] = useState([
    { date: "3 apr", mood: "😊", energy: 4, note: "Voelde me goed vandaag", period: true },
    { date: "2 apr", mood: "😔", energy: 2, note: "Vermoeid, krampen", period: true },
    { date: "1 apr", mood: "😴", energy: 1, note: "", period: true },
  ]);
  const [nutritionPhase, setNutritionPhase] = useState("menstruation");
  const [expandedQ, setExpandedQ] = useState(null);
  const [chatMessages, setChatMessages] = useState([
    { role: "ai", text: "As-salamu alaykum! Ik ben jouw islamitische fiqh-assistent voor vrouwenzaken. Stel gerust je vraag over tahara, menstruatie of gerelateerde fiqh-kwesties." }
  ]);
  const [chatInput, setChatInput] = useState("");
  const [chatLoading, setChatLoading] = useState(false);
  const [toast, setToast] = useState(null);

  const currentPhase = getDayPhase(cycleDay);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2600);
  };

  const saveLog = () => {
    if (!selectedMood && !energyLevel) return;
    const today = new Date().toLocaleDateString("nl-NL", { day: "numeric", month: "short" });
    setLogs(prev => [{
      date: today,
      mood: selectedMood || "😐",
      energy: energyLevel || 3,
      note: notes,
      period: periodActive,
    }, ...prev.slice(0, 19)]);
    setSelectedMood(null);
    setEnergyLevel(null);
    setNotes("");
    showToast("Opgeslagen ✓");
  };

  const sendChat = async () => {
    if (!chatInput.trim() || chatLoading) return;
    const userMsg = chatInput.trim();
    setChatInput("");
    setChatMessages(prev => [...prev, { role: "user", text: userMsg }]);
    setChatLoading(true);

    try {
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: `Je bent een vriendelijke en respectvolle islamitische fiqh-assistent gespecialiseerd in vrouwenzaken zoals tahara (reinheid), menstruatie (hayd), nifas (kraamvloeien), en istihadha. 
          Je geeft informatie gebaseerd op de vier klassieke madhabs (Hanafi, Maliki, Shafi'i, Hanbali) en vermeldt altijd welke madhab wordt bedoeld als er meningsverschillen zijn.
          Gebruik altijd vriendelijke, toegankelijke taal. Sluit complexe vragen altijd af met het advies om een gekwalificeerde scholar of faqiha te raadplegen.
          Antwoord in het Nederlands tenzij de gebruiker een andere taal gebruikt.
          Houd antwoorden beknopt maar volledig — max 150 woorden.`,
          messages: [
            ...chatMessages.filter(m => m.role !== "loading").map(m => ({
              role: m.role === "user" ? "user" : "assistant",
              content: m.text
            })),
            { role: "user", content: userMsg }
          ]
        })
      });

      const data = await response.json();
      const aiText = data.content?.[0]?.text || "Sorry, er ging iets mis. Probeer het opnieuw.";
      setChatMessages(prev => [...prev, { role: "ai", text: aiText }]);
    } catch {
      setChatMessages(prev => [...prev, { role: "ai", text: "Er is een verbindingsfout. Probeer het opnieuw." }]);
    }
    setChatLoading(false);
  };

  const phaseColors = {
    menstruation: COLORS.terracotta,
    follicular: COLORS.dustyRose,
    ovulation: COLORS.gold,
    luteal: COLORS.sage,
  };

  // Simple calendar — show 28 days
  const calDays = Array.from({ length: 28 }, (_, i) => i + 1);
  const periodDays = [1, 2, 3, 4, 5];
  const fertileDays = [10, 11, 12, 13, 14, 15, 16];
  const ovDay = 14;

  return (
    <>
      <style>{styles}</style>
      <div className="tahara-app">
        {/* Header */}
        <div className="header">
          <div>
            <div className="header-title">Tahara</div>
            <div className="header-subtitle">Jouw cyclus, jouw ritme</div>
          </div>
          <div className="header-arabic">طَهَارَة</div>
        </div>

        {/* Nav */}
        <div className="nav">
          {[
            { id: "cycle", icon: "🌙", label: "Cyclus" },
            { id: "mood", icon: "💭", label: "Dagboek" },
            { id: "nutrition", icon: "🥗", label: "Voeding" },
            { id: "islamic", icon: "📿", label: "Fiqh" },
          ].map(tab => (
            <button
              key={tab.id}
              className={`nav-btn ${activeTab === tab.id ? "active" : ""}`}
              onClick={() => setActiveTab(tab.id)}
            >
              <span className="nav-icon">{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </div>

        {/* CYCLE TAB */}
        {activeTab === "cycle" && (
          <div className="page">
            {/* Stats */}
            <div className="stats-row">
              <div className="stat-card">
                <div className="stat-num">{cycleDay}</div>
                <div className="stat-label">Cyclus dag</div>
              </div>
              <div className="stat-card">
                <div className="stat-num">28</div>
                <div className="stat-label">Gem. cyclus</div>
              </div>
              <div className="stat-card">
                <div className="stat-num">{28 - cycleDay}</div>
                <div className="stat-label">Dagen rest</div>
              </div>
            </div>

            {/* Phase card */}
            <div className="phase-card">
              <div
                className="phase-badge"
                style={{ background: phaseColors[currentPhase.key] + "18", color: phaseColors[currentPhase.key] }}
              >
                <span className="phase-dot" style={{ background: phaseColors[currentPhase.key] }}></span>
                {currentPhase.label}fase
              </div>
              <div style={{ display: "flex", alignItems: "flex-end", gap: 12 }}>
                <div>
                  <div className="cycle-day-big">{cycleDay}</div>
                  <div className="cycle-day-label">dag van je cyclus</div>
                </div>
                <div style={{ marginBottom: 8, flex: 1 }}>
                  <input
                    type="range"
                    min="1" max="28"
                    value={cycleDay}
                    onChange={e => setCycleDay(+e.target.value)}
                    style={{ width: "100%", accentColor: COLORS.terracotta }}
                  />
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, color: COLORS.textMid }}>
                    <span>Dag 1</span><span>Dag 28</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Calendar */}
            <div className="phase-card">
              <div className="section-title">April 2026</div>
              <div style={{ display: "flex", gap: 0, marginBottom: 8 }}>
                {MONTH_DAYS_NL.map(d => (
                  <div key={d} style={{ flex: 1, textAlign: "center", fontSize: 10, color: COLORS.textMid, fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.5 }}>{d}</div>
                ))}
              </div>
              <div className="calendar-grid">
                {/* offset for April 2026 starting Wednesday */}
                {[1, 2].map(i => <div key={`e${i}`} />)}
                {calDays.map(d => {
                  const isPeriod = periodDays.includes(d);
                  const isFertile = fertileDays.includes(d) && !isPeriod;
                  const isOvul = d === ovDay;
                  const isToday = d === 6;
                  return (
                    <div
                      key={d}
                      className={`cal-day ${isPeriod ? "period" : ""} ${isFertile ? "fertile" : ""} ${isOvul ? "ovulation-day" : ""} ${isToday ? "today" : ""}`}
                    >
                      {d}
                    </div>
                  );
                })}
              </div>
              <div style={{ display: "flex", gap: 16, marginTop: 12, flexWrap: "wrap" }}>
                {[
                  { color: COLORS.terracotta, label: "Menstruatie" },
                  { color: COLORS.sageLight, label: "Vruchtbaar" },
                  { color: COLORS.gold, label: "Ovulatie" },
                ].map(l => (
                  <div key={l.label} style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 11, color: COLORS.textMid }}>
                    <div style={{ width: 8, height: 8, borderRadius: "50%", background: l.color }} />
                    {l.label}
                  </div>
                ))}
              </div>
            </div>

            {/* Period log */}
            <div className="log-section">
              <div className="section-title">Log vandaag</div>
              <div className="section-sub">Heb je vandaag je periode?</div>
              <div className="period-toggle-row">
                <button
                  className={`toggle-btn ${periodActive ? "yes" : ""}`}
                  style={!periodActive ? { borderColor: COLORS.terracotta, color: COLORS.terracotta } : {}}
                  onClick={() => setPeriodActive(true)}
                >
                  Ja
                </button>
                <button
                  className={`toggle-btn no`}
                  style={!periodActive ? { background: COLORS.sage, color: "white" } : {}}
                  onClick={() => setPeriodActive(false)}
                >
                  Nee
                </button>
              </div>
              {periodActive && (
                <div className="flow-picker">
                  {["licht", "matig", "zwaar", "zeer zwaar"].map(f => (
                    <button
                      key={f}
                      className={`flow-btn ${flow === f ? "active" : ""}`}
                      onClick={() => setFlow(f)}
                    >
                      {f}
                    </button>
                  ))}
                </div>
              )}
              <button className="save-btn" onClick={() => showToast("Periode gelogd ✓")}>
                Opslaan
              </button>
            </div>
          </div>
        )}

        {/* MOOD TAB */}
        {activeTab === "mood" && (
          <div className="page">
            <div className="log-section">
              <div className="section-title">Hoe voel je je?</div>
              <div className="section-sub">Kies je stemming van vandaag</div>
              <div className="mood-grid">
                {MOODS.map(m => (
                  <button
                    key={m}
                    className={`mood-btn ${selectedMood === m ? "selected" : ""}`}
                    onClick={() => setSelectedMood(m)}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>

            <div className="log-section">
              <div className="section-title">Energieniveau</div>
              <div className="energy-bar">
                {ENERGY_LEVELS.map(l => (
                  <div
                    key={l}
                    className={`energy-dot ${energyLevel >= l ? "active" : ""}`}
                    onClick={() => setEnergyLevel(l)}
                  >
                    {l}
                  </div>
                ))}
                <span className="energy-label">
                  {energyLevel === 1 ? "Uitgeput" : energyLevel === 2 ? "Moe" : energyLevel === 3 ? "Normaal" : energyLevel === 4 ? "Goed" : energyLevel === 5 ? "Top!" : ""}
                </span>
              </div>
            </div>

            <div className="log-section">
              <div className="section-title">Notitie</div>
              <textarea
                className="notes-input"
                placeholder="Hoe was je dag? Lichamelijke klachten, gedachten..."
                value={notes}
                onChange={e => setNotes(e.target.value)}
              />
              <button className="save-btn" onClick={saveLog}>Opslaan in dagboek</button>
            </div>

            {/* History */}
            <div className="log-section">
              <div className="section-title">Recente logs</div>
              {logs.map((log, i) => (
                <div key={i} className="log-entry">
                  <div className="log-date-badge">
                    <div className="log-date-day">{log.date.split(" ")[0]}</div>
                    <div className="log-date-mon">{log.date.split(" ")[1]}</div>
                  </div>
                  <div className="log-details">
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <span className="log-mood-emoji">{log.mood}</span>
                      <div style={{ display: "flex", gap: 2 }}>
                        {[1,2,3,4,5].map(l => (
                          <div key={l} style={{
                            width: 6, height: 6, borderRadius: "50%",
                            background: l <= log.energy ? COLORS.terracotta : "rgba(196,112,79,0.15)"
                          }} />
                        ))}
                      </div>
                      {log.period && (
                        <span style={{
                          fontSize: 10, padding: "2px 8px", borderRadius: 10,
                          background: "rgba(196,112,79,0.1)", color: COLORS.terracotta
                        }}>
                          periode
                        </span>
                      )}
                    </div>
                    {log.note ? <div className="log-note">{log.note}</div> : null}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* NUTRITION TAB */}
        {activeTab === "nutrition" && (
          <div className="page">
            <div className="phase-selector">
              {Object.entries(CYCLE_PHASES).map(([key, phase]) => (
                <button
                  key={key}
                  className="phase-chip"
                  style={{
                    borderColor: phaseColors[key],
                    background: nutritionPhase === key ? phaseColors[key] : "transparent",
                    color: nutritionPhase === key ? "white" : phaseColors[key],
                  }}
                  onClick={() => setNutritionPhase(key)}
                >
                  {phase.label}
                </button>
              ))}
            </div>

            <div className="phase-card">
              <div
                className="phase-badge"
                style={{ background: phaseColors[nutritionPhase] + "18", color: phaseColors[nutritionPhase] }}
              >
                <span className="phase-dot" style={{ background: phaseColors[nutritionPhase] }}></span>
                {NUTRITION_BY_PHASE[nutritionPhase].title}
              </div>
              <div style={{ fontSize: 13, color: COLORS.textMid, marginBottom: 16, fontStyle: "italic" }}>
                {NUTRITION_BY_PHASE[nutritionPhase].subtitle}
              </div>

              {NUTRITION_BY_PHASE[nutritionPhase].tips.map((tip, i) => (
                <div key={i} className="nutrition-tip">
                  <span className="tip-icon">{tip.icon}</span>
                  <span className="tip-text">{tip.text}</span>
                </div>
              ))}

              <div className="avoid-section">
                <div className="avoid-title">Beter vermijden</div>
                <div className="avoid-tags">
                  {NUTRITION_BY_PHASE[nutritionPhase].avoid.map(a => (
                    <span key={a} className="avoid-tag">{a}</span>
                  ))}
                </div>
              </div>
            </div>

            <div className="phase-card">
              <div className="section-title">Hydratatie tip</div>
              <div style={{ fontSize: 13, color: COLORS.textMid, lineHeight: 1.7 }}>
                💧 Drink minimaal <strong>2 liter water</strong> per dag. Voeg citroen, komkommer of munt toe voor extra ontgiftende werking. Kruidenthee (gember, kamille, brandnetel) telt ook mee.
              </div>
            </div>
          </div>
        )}

        {/* ISLAMIC Q&A TAB */}
        {activeTab === "islamic" && (
          <div className="page">
            <div className="islamic-header">
              <div className="bismillah">بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيْمِ</div>
              <div className="islamic-desc">
                Islamitische fiqh over vrouwenzaken — tahara, hayd, nifas en istihadha. Gebaseerd op klassieke madhabs.
              </div>
            </div>

            <div className="disclaimer">
              ⚠️ Deze informatie is algemeen educatief. Raadpleeg altijd een gekwalificeerde scholar of faqiha voor persoonlijke fiqh-vragen.
            </div>

            <div className="quick-q-section">
              <div className="quick-q-label">Veelgestelde vragen</div>
              {ISLAMIC_QUICK.map((item, i) => (
                <div
                  key={i}
                  className={`quick-q-item ${expandedQ === i ? "expanded" : ""}`}
                  onClick={() => setExpandedQ(expandedQ === i ? null : i)}
                >
                  <div className="quick-q-question">
                    {item.q}
                    <span className={`quick-q-chevron ${expandedQ === i ? "open" : ""}`}>▼</span>
                  </div>
                  {expandedQ === i && (
                    <div className="quick-q-answer">{item.a}</div>
                  )}
                </div>
              ))}
            </div>

            <div className="ai-chat-section">
              <div className="section-title">Stel je vraag</div>
              <div className="section-sub">Powered by AI · altijd scholar raadplegen</div>

              <div className="chat-messages">
                {chatMessages.map((msg, i) => (
                  <div
                    key={i}
                    className={`chat-bubble ${msg.role === "user" ? "bubble-user" : "bubble-ai"}`}
                  >
                    {msg.text}
                  </div>
                ))}
                {chatLoading && (
                  <div className="chat-bubble bubble-ai bubble-loading">
                    <div className="dot-pulse" />
                    <div className="dot-pulse" />
                    <div className="dot-pulse" />
                  </div>
                )}
              </div>

              <div className="chat-input-row">
                <input
                  className="chat-input"
                  placeholder="Bijv: wanneer begin ik met bidden na hayd?"
                  value={chatInput}
                  onChange={e => setChatInput(e.target.value)}
                  onKeyDown={e => e.key === "Enter" && sendChat()}
                />
                <button className="chat-send-btn" onClick={sendChat} disabled={chatLoading}>
                  →
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {toast && <div className="toast">{toast}</div>}
    </>
  );
}
