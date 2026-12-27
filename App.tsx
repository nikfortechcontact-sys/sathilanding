import React, { useEffect, useRef, useState } from "react";
import {
  ShieldCheck, Home, Radio, Lock, Hospital, Pill, HeartHandshake, ArrowRight, Check,
  Star, MapPin, Menu, X, Play, Pause, Phone, CalendarCheck, UserCheck, ClipboardCheck,
  Wallet, BadgeCheck, ChevronDown, Sparkles, Clock, FileCheck2, HandHeart, Globe,
  Stethoscope, ClipboardList, AlertTriangle, XCircle, CheckCircle2
} from "lucide-react";
import heroImg from "./assets/f36e0a3b9feb836f-image_84743ae82aa2.webp";
import hospitalImg from "./assets/e8da915995f481b5-image_05b014a332f2.webp";
import medicineImg from "./assets/b78134978a476768-image_ab919a6eb7ad.webp";
import checkinImg from "./assets/f13426d44a27e734-image_eff892fe8c81.webp";
import womanImg from "./assets/992e95279c36b33a-image_d764e2079914.webp";
import manImg from "./assets/544fc1c62748a9ff-image_c2d23a4c4af6.webp";
import cine1 from "./assets/437c2c012b4031e2-image_a9b1590946ea.webp";
import cine2 from "./assets/fc1f68c57ef68282-image_454a5edcad7f.webp";
import cine3 from "./assets/6f0cefc77937d852-image_4a2248925355.webp";
import cine4 from "./assets/2ae2a069bf82b6b3-image_0131896343e6.webp";
import cine5 from "./assets/9417b04150abeddb-image_ab02b6e815f2.webp";
import logoHorizontal from "./assets/ad5fdd29b77ebe4a-saathi_logo_horizontal.png";
import logoTransparent from "./assets/266c2f3574aefcc9-saathi_logo_transparent.png";

type Lang = "en" | "hi" | "gu";
type Modal = null | "booking" | "service" | "become" | "privacy" | "terms" | "refund" | "payments";

const T: Record<Lang, any> = {
  en: {
    nav: ["Home","Care Services","How It Works","Our Saathis","Pricing","Family Stories","Contact"],
    book: "Book a Saathi", badge: "Trusted Elderly Care in Ahmedabad",
    h1a: "Maa-Papa are ", h1b: "not alone", h1c: " anymore.",
    heroDesc: "A verified local Saathi helps your parents with hospital visits, medicine collection and home check-ins. Stay connected through visit updates, wherever you live.",
    explore: "Explore Care Services",
    float1: ["Verified Saathi","Local assistance"], float2: ["Home Check-in","Friendly visits"], float3: ["Live Updates","Visit progress and proof"],
    trustRow: ["Identity-verified Saathis","Live visit updates","Payment protection"],
    servicesH: "Care for the moments that matter.", servicesSub: "Choose the help your parents need.",
    howH: "Book local help in four simple steps.", saathisH: "A familiar, verified helping hand.",
    liveH: "Stay close, even from far away.", payH: "Your visit. Your approval.",
    pricingH: "Clear pricing before you book.", storiesH: "What families say.",
    areasH: "Local help in Ahmedabad.", faqH: "Frequently Asked Questions",
    becomeH: "Help families stay connected.", finalH: "Give your parents a helping hand.",
    exploreService: "Explore Service", checkAvail: "Check Availability", contactSupport: "Contact Support",
    hospBadge: "Hospital Assist · Ahmedabad", hospH: "A helping hand for hospital visits.",
    hospDesc: "A verified local Saathi helps your parents during hospital visits, from registration and coordination to keeping you updated.",
    hospBook: "Book Hospital Assist", hospOther: "Explore other services",
    hospFloat: [["Verified Saathi","Identity-checked local help"],["Family Updates","Progress and proof shared"],["Appointment Help","Registration & coordination"]],
    hospFeatures: ["Hospital visit coordination","Appointment assistance","Registration & queue help","Doctor visit coordination (non-medical)","Medicine / report collection guidance","Family updates with proof"],
    hospSteps: ["Book visit","Saathi reaches home/hospital","Registration & waiting support","Consultation coordination","Reports/medicine guidance","Updates & proof shared","You approve"],
    hospIncludedT: "Included", hospNotT: "Not included",
    hospIncluded: ["Local assistance at the hospital","Coordination and waiting support","Family updates with proof"],
    hospNot: ["Medical advice or diagnosis","Treatment decisions","Emergency medical care"],
    hospNote: "A Saathi does not provide medical advice. In an emergency, contact the hospital or an ambulance directly.",
    hospTrust: ["Verified Saathis","Live updates","Payment protection — no approve, no payment"],
  },
  hi: {
    nav: ["होम","देखभाल सेवाएँ","यह कैसे काम करता है","हमारे साथी","कीमत","परिवारों की कहानियाँ","संपर्क"],
    book: "साथी बुक करें", badge: "अहमदाबाद में भरोसेमंद बुज़ुर्ग देखभाल",
    h1a: "माँ-पापा अब ", h1b: "अकेले नहीं", h1c: " हैं।",
    heroDesc: "एक सत्यापित स्थानीय साथी आपके माता-पिता की अस्पताल यात्रा, दवाई लाने और घर पर हाल-चाल जानने में मदद करता है। आप जहाँ भी रहें, विज़िट अपडेट से जुड़े रहें।",
    explore: "देखभाल सेवाएँ देखें",
    float1: ["सत्यापित साथी","स्थानीय सहायता"], float2: ["घर पर हाल-चाल","दोस्ताना मुलाकात"], float3: ["लाइव अपडेट","विज़िट की प्रगति और प्रमाण"],
    trustRow: ["पहचान-सत्यापित साथी","लाइव विज़िट अपडेट","भुगतान सुरक्षा"],
    servicesH: "उन पलों की देखभाल जो मायने रखते हैं।", servicesSub: "वह मदद चुनें जिसकी आपके माता-पिता को ज़रूरत है।",
    howH: "चार आसान चरणों में स्थानीय मदद बुक करें।", saathisH: "एक परिचित, सत्यापित मददगार हाथ।",
    liveH: "दूर रहकर भी करीब रहें।", payH: "आपकी विज़िट। आपकी मंज़ूरी।",
    pricingH: "बुकिंग से पहले स्पष्ट कीमत।", storiesH: "परिवार क्या कहते हैं।",
    areasH: "अहमदाबाद में स्थानीय मदद।", faqH: "अक्सर पूछे जाने वाले सवाल",
    becomeH: "परिवारों को जुड़े रहने में मदद करें।", finalH: "अपने माता-पिता को एक मददगार हाथ दें।",
    exploreService: "सेवा देखें", checkAvail: "उपलब्धता जाँचें", contactSupport: "सहायता से संपर्क करें",
    hospBadge: "अस्पताल सहायता · अहमदाबाद", hospH: "अस्पताल की यात्रा के लिए एक मददगार हाथ।",
    hospDesc: "एक सत्यापित स्थानीय साथी अस्पताल यात्रा के दौरान आपके माता-पिता की मदद करता है — पंजीकरण और समन्वय से लेकर आपको अपडेट देते रहने तक।",
    hospBook: "अस्पताल सहायता बुक करें", hospOther: "अन्य सेवाएँ देखें",
    hospFloat: [["सत्यापित साथी","पहचान-जाँची स्थानीय मदद"],["परिवार अपडेट","प्रगति और प्रमाण साझा"],["अपॉइंटमेंट मदद","पंजीकरण और समन्वय"]],
    hospFeatures: ["अस्पताल यात्रा समन्वय","अपॉइंटमेंट सहायता","पंजीकरण और कतार में मदद","डॉक्टर मुलाकात समन्वय (गैर-चिकित्सीय)","दवाई / रिपोर्ट लाने में मार्गदर्शन","प्रमाण के साथ परिवार अपडेट"],
    hospSteps: ["विज़िट बुक करें","साथी घर/अस्पताल पहुँचता है","पंजीकरण और प्रतीक्षा सहायता","परामर्श समन्वय","रिपोर्ट/दवाई मार्गदर्शन","अपडेट और प्रमाण साझा","आप मंज़ूरी देते हैं"],
    hospIncludedT: "शामिल है", hospNotT: "शामिल नहीं है",
    hospIncluded: ["अस्पताल में स्थानीय सहायता","समन्वय और प्रतीक्षा सहायता","प्रमाण के साथ परिवार अपडेट"],
    hospNot: ["चिकित्सीय सलाह या निदान","इलाज के निर्णय","आपातकालीन चिकित्सा देखभाल"],
    hospNote: "साथी चिकित्सीय सलाह नहीं देता। आपात स्थिति में सीधे अस्पताल या एम्बुलेंस से संपर्क करें।",
    hospTrust: ["सत्यापित साथी","लाइव अपडेट","भुगतान सुरक्षा — मंज़ूरी नहीं, भुगतान नहीं"],
  },
  gu: {
    nav: ["હોમ","સંભાળ સેવાઓ","તે કેવી રીતે કામ કરે છે","અમારા સાથી","કિંમત","પરિવારોની વાતો","સંપર્ક"],
    book: "સાથી બુક કરો", badge: "અમદાવાદમાં વિશ્વાસપાત્ર વડીલ સંભાળ",
    h1a: "મા-પાપા હવે ", h1b: "એકલા નથી", h1c: ".",
    heroDesc: "એક ચકાસાયેલ સ્થાનિક સાથી તમારા માતા-પિતાને હોસ્પિટલ મુલાકાત, દવા લાવવા અને ઘરે ખબરઅંતર પૂછવામાં મદદ કરે છે. તમે જ્યાં પણ રહો, મુલાકાતના અપડેટથી જોડાયેલા રહો.",
    explore: "સંભાળ સેવાઓ જુઓ",
    float1: ["ચકાસાયેલ સાથી","સ્થાનિક સહાય"], float2: ["ઘરે ખબરઅંતર","મૈત્રીપૂર્ણ મુલાકાત"], float3: ["લાઇવ અપડેટ","મુલાકાતની પ્રગતિ અને પુરાવો"],
    trustRow: ["ઓળખ-ચકાસાયેલ સાથી","લાઇવ મુલાકાત અપડેટ","ચુકવણી સુરક્ષા"],
    servicesH: "જે પળો મહત્વની છે તેની સંભાળ.", servicesSub: "તમારા માતા-પિતાને જોઈતી મદદ પસંદ કરો.",
    howH: "ચાર સરળ પગલામાં સ્થાનિક મદદ બુક કરો.", saathisH: "એક પરિચિત, ચકાસાયેલ મદદગાર હાથ.",
    liveH: "દૂર રહીને પણ નજીક રહો.", payH: "તમારી મુલાકાત. તમારી મંજૂરી.",
    pricingH: "બુકિંગ પહેલાં સ્પષ્ટ કિંમત.", storiesH: "પરિવારો શું કહે છે.",
    areasH: "અમદાવાદમાં સ્થાનિક મદદ.", faqH: "વારંવાર પૂછાતા પ્રશ્નો",
    becomeH: "પરિવારોને જોડાયેલા રહેવામાં મદદ કરો.", finalH: "તમારા માતા-પિતાને એક મદદગાર હાથ આપો.",
    exploreService: "સેવા જુઓ", checkAvail: "ઉપલબ્ધતા તપાસો", contactSupport: "સહાયનો સંપર્ક કરો",
    hospBadge: "હોસ્પિટલ સહાય · અમદાવાદ", hospH: "હોસ્પિટલ મુલાકાત માટે એક મદદગાર હાથ.",
    hospDesc: "એક ચકાસાયેલ સ્થાનિક સાથી હોસ્પિટલ મુલાકાત દરમિયાન તમારા માતા-પિતાને મદદ કરે છે — નોંધણી અને સંકલનથી લઈને તમને અપડેટ આપવા સુધી.",
    hospBook: "હોસ્પિટલ સહાય બુક કરો", hospOther: "અન્ય સેવાઓ જુઓ",
    hospFloat: [["ચકાસાયેલ સાથી","ઓળખ-ચકાસાયેલ સ્થાનિક મદદ"],["પરિવાર અપડેટ","પ્રગતિ અને પુરાવો શેર"],["એપોઇન્ટમેન્ટ મદદ","નોંધણી અને સંકલન"]],
    hospFeatures: ["હોસ્પિટલ મુલાકાત સંકલન","એપોઇન્ટમેન્ટ સહાય","નોંધણી અને કતારમાં મદદ","ડૉક્ટર મુલાકાત સંકલન (બિન-તબીબી)","દવા / રિપોર્ટ લાવવામાં માર્ગદર્શન","પુરાવા સાથે પરિવાર અપડેટ"],
    hospSteps: ["મુલાકાત બુક કરો","સાથી ઘરે/હોસ્પિટલ પહોંચે છે","નોંધણી અને રાહ જોવામાં સહાય","પરામર્શ સંકલન","રિપોર્ટ/દવા માર્ગદર્શન","અપડેટ અને પુરાવો શેર","તમે મંજૂરી આપો છો"],
    hospIncludedT: "સમાવેશ થાય છે", hospNotT: "સમાવેશ થતો નથી",
    hospIncluded: ["હોસ્પિટલમાં સ્થાનિક સહાય","સંકલન અને રાહ જોવામાં સહાય","પુરાવા સાથે પરિવાર અપડેટ"],
    hospNot: ["તબીબી સલાહ કે નિદાન","સારવારના નિર્ણયો","કટોકટી તબીબી સંભાળ"],
    hospNote: "સાથી તબીબી સલાહ આપતો નથી. કટોકટીમાં સીધો હોસ્પિટલ કે એમ્બ્યુલન્સનો સંપર્ક કરો.",
    hospTrust: ["ચકાસાયેલ સાથી","લાઇવ અપડેટ","ચુકવણી સુરક્ષા — મંજૂરી નહીં, ચુકવણી નહીં"],
  },
};

const AREAS = ["Satellite","Bodakdev","Prahlad Nagar","Vastrapur","Maninagar","Navrangpura","SG Highway","Bopal","Thaltej"];
const NAV_IDS = ["home","services","how","saathis","pricing","stories","contact"];

const SERVICES = [
  { id:"hospital", name:"Hospital Assist", img:hospitalImg, icon:Hospital, desc:"Local assistance during hospital visits",
    features:["Registration help","Coordination","Visit updates"],
    inclusions:["Help with registration and token queues","Coordination at departments and counters","Accompanying your parent through the visit","Live progress updates for the family","Visit summary and proof uploaded after completion"] },
  { id:"medicine", name:"Medicine & Lab Help", img:medicineImg, icon:Pill, desc:"Help with essential medicine and lab errands",
    features:["Medicine collection","Lab visit assistance","Proof"],
    inclusions:["Medicine collection from your chosen pharmacy","Lab visit assistance and sample drop support","Report collection help","Photo proof of purchase / submission","Updates at every step of the errand"] },
  { id:"checkin", name:"Home Check-in", img:checkinImg, icon:Home, desc:"A friendly visit to check in with your parents",
    features:["Home visits","Companionship","Family updates"],
    inclusions:["A friendly in-person home visit","Companionship and conversation over chai","Basic check on medicines and essentials at home","Family update after the visit","Any concerns flagged to you promptly"] },
];

const FAQS = [
  ["What is a Saathi?","A Saathi is a verified local assistant who helps your parents in person — with hospital visits, medicine and lab errands, and friendly home check-ins — while you follow the visit through updates."],
  ["How are Saathis verified?","Saathis go through identity and document verification before they can accept assignments. Verification status and visit history help families make informed decisions."],
  ["How do I book a visit?","Choose a service, pick a time and area, add your parent's details, and review the price before you confirm. A verified Saathi then accepts the assignment."],
  ["Can I follow the visit live?","Yes. You receive a clear timeline — Assigned, Accepted, On the way, Reached, Started and Proof uploaded — so you always know how the visit is progressing."],
  ["Can I approve the visit after reviewing proof?","Yes. Booking funds are held in escrow and released after you review the visit evidence and approve the completed service, according to the booking terms."],
  ["How do refunds work?","If a visit cannot be completed or is cancelled within the terms, eligible amounts are refunded as per the Refund Policy. See the policy in the footer for details."],
  ["Does a Saathi provide medical advice?","No. A Saathi provides local assistance and companionship only. They do not provide medical advice, diagnosis or treatment — please consult a qualified doctor for medical decisions."],
  ["How do I contact support?","Use the Contact Support option on this page or in the footer. Our team will help with bookings, visit updates and payment questions."],
  ["Can I book the same Saathi again?","Yes — if your parents liked their Saathi, you can request the same person again for future visits, subject to their availability."],
];

const STORIES = [
  { name:"Priya S.", city:"Toronto · parents in Satellite", date:"Sample review", stars:5,
    text:"I followed my father's hospital visit step by step from Canada. The updates and proof made it feel like I was right there with him." },
  { name:"Amit R.", city:"Bengaluru · mother in Maninagar", date:"Sample review", stars:5,
    text:"The home check-in is now a weekly ritual. Maa looks forward to the visit, and I get a reassuring update every single time." },
  { name:"Kavita M.", city:"Dubai · parents in Bodakdev", date:"Sample review", stars:5,
    text:"Medicines collected, lab reports picked up, photos shared — everything was transparent. Approving the visit after proof felt fair." },
];

const SAATHIS = [
  { name:"Meera (sample)", img:womanImg, rating:"4.9", services:["Home Check-in","Medicine & Lab Help"], area:"Satellite, Ahmedabad" },
  { name:"Rohan (sample)", img:manImg, rating:"4.8", services:["Hospital Assist","Medicine & Lab Help"], area:"Maninagar, Ahmedabad" },
  { name:"Anita (sample)", img:heroImg, rating:"New", services:["Home Check-in","Hospital Assist"], area:"Bodakdev, Ahmedabad" },
];

async function api(action: string, args: any) {
  const res = await fetch("actions", { method:"POST", headers:{"content-type":"application/json"}, body: JSON.stringify({action, args}) });
  const json = await res.json().catch(()=>({}));
  if (!res.ok || json.error) throw new Error(json.error || "Request failed");
  return json.data;
}

function Logo({ compact=false, onNavigate }: { light?: boolean; compact?: boolean; onNavigate?: () => void }) {
  return (
    <a href="#home" onClick={onNavigate} className="inline-flex shrink-0 min-w-0" aria-label="Saathi Care First — back to top">
      <img src={logoHorizontal} alt="Saathi Care First logo"
        className={(compact ? "h-10 sm:h-[52px]" : "h-10 sm:h-[52px] xl:h-[60px]") + " w-auto max-w-[150px] sm:max-w-none object-contain block bg-transparent"}/>
    </a>
  );
}

function PlayStoreBadge({ onClick, tone = "dark" }: { onClick: () => void; tone?: "dark" | "light" }) {
  return (
    <div className="max-w-full min-w-0">
      <p className="text-sm font-bold mb-2.5" style={{ color: tone === "light" ? "#d7ece3" : "var(--primary)" }}>
        Download the app from Play Store
      </p>
      <a
        href="#download-app"
        aria-label="Download Saathi app from Google Play"
        title="Replace with your real Play Store URL"
        onClick={(e) => { e.preventDefault(); onClick(); }}
        className="inline-block rounded-[10px] shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 max-w-full"
      >
        <svg viewBox="0 0 205 58" className="block w-[180px] sm:w-[205px] max-w-full h-auto" aria-hidden="true" focusable="false">
          <rect x="0.5" y="0.5" width="204" height="57" rx="10" fill="#000" stroke="rgba(255,255,255,0.25)" />
          <g transform="translate(13,13) scale(1.33)">
            <polygon points="3,2.5 3,21.5 10,12" fill="#00c3ff" stroke="#00c3ff" strokeWidth="1.4" strokeLinejoin="round" />
            <polygon points="3,2.5 14,8.2 10,12" fill="#00e07a" stroke="#00e07a" strokeWidth="1.4" strokeLinejoin="round" />
            <polygon points="14,8.2 20,12 14,15.8 10,12" fill="#ffce00" stroke="#ffce00" strokeWidth="1.4" strokeLinejoin="round" />
            <polygon points="3,21.5 14,15.8 10,12" fill="#ff3a44" stroke="#ff3a44" strokeWidth="1.4" strokeLinejoin="round" />
          </g>
          <text x="56" y="22" fill="#fff" fontSize="10" fontWeight="500" letterSpacing="1.8">GET IT ON</text>
          <text x="55" y="46" fill="#fff" fontSize="22" fontWeight="600"><tspan>Google Pl</tspan>{"\n"}<tspan>ay</tspan></text>
        </svg>
      </a>
    </div>
  );
}

function SectionHead({ title, sub }: { title: string; sub?: string }) {
  return (
    <div className="max-w-2xl mx-auto text-center mb-10 sm:mb-14 px-1">
      <h2 className="font-display font-semibold text-[clamp(1.75rem,5vw,3rem)] leading-[1.12] [overflow-wrap:anywhere]" style={{color:"var(--text)"}}>{title}</h2>
      {sub && <p className="mt-3 text-base sm:text-lg leading-relaxed" style={{color:"var(--muted)"}}>{sub}</p>}
      <div className="mt-5 flex items-center justify-center gap-2" aria-hidden="true">
        <span className="h-1 w-10 rounded-full" style={{background:"var(--mint)"}}/>
        <span className="h-2 w-2 rounded-full" style={{background:"var(--cta)"}}/>
        <span className="h-1 w-10 rounded-full" style={{background:"var(--mint)"}}/>
      </div>
    </div>
  );
}

const clamp01 = (v:number)=>Math.min(1,Math.max(0,v));
const CINE = [
  { img:cine1, alt:"A worried son in his office while his father needs to go to hospital", kicker:"Scene 01 · The dilemma",
    head:"Office me hu... aur Papa ko hospital jana hai.", sub:"Papa, main meeting me hu. Aap akele mat jao, please." },
  { img:cine2, alt:"Booking a verified Saathi for father from the phone", kicker:"Scene 02 · One tap",
    head:"Maine Saathi book kar diya.", sub:"Verified local help, booked from wherever you are." },
  { img:cine3, alt:"Saathi Rahul greeting father at the door", kicker:"Scene 03 · At the door",
    head:"Namaste Uncle, main Rahul, aapka Saathi. Hospital chalein?", sub:"A familiar, verified helping hand — right at home." },
  { img:cine4, alt:"Saathi helping father through the hospital visit", kicker:"Scene 04 · Live updates",
    head:"Bahar ka kaam, Saathi pe hai.", sub:"Every step shared with you, as it happens." },
  { img:cine5, alt:"Father relaxed at sunset after the hospital visit", kicker:"Scene 05 · Relief",
    head:"Saathi ne sab kar diya. Tu tension mat le.", sub:"Main kaam pe hu." },
];

function Cinematic({ onBook }: { onBook: ()=>void }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [p, setP] = useState(0);
  const [reduced] = useState(()=> typeof window!=="undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches);

  useEffect(()=>{
    if (reduced) return;
    let raf = 0, ticking = false;
    const update = ()=>{
      ticking = false;
      const el = wrapRef.current; if (!el) return;
      const total = el.offsetHeight - window.innerHeight;
      const top = el.getBoundingClientRect().top;
      setP(total>0 ? clamp01(-top/total) : 0);
    };
    const onScroll = ()=>{ if(!ticking){ ticking=true; raf=requestAnimationFrame(update);} };
    update();
    window.addEventListener("scroll", onScroll, { passive:true });
    window.addEventListener("resize", onScroll);
    return ()=>{ cancelAnimationFrame(raf); window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); };
  },[reduced]);

  const goTo = (i:number)=>{
    const el = wrapRef.current; if(!el) return;
    const total = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: el.offsetTop + (i/4)*total, behavior:"smooth" });
  };

  if (reduced) return (
    <section aria-label="The Saathi story" className="bg-[#041f1a]">
      {CINE.map((s,i)=>(
        <article key={s.head} className="relative min-h-[82svh] flex items-end overflow-hidden">
          <img src={s.img} alt={s.alt} className="absolute inset-0 w-full h-full object-cover max-w-full"/>
          <div className="absolute inset-0" style={{background:"linear-gradient(180deg,rgba(0,30,24,.15),rgba(0,30,24,.88) 82%)"}}/>
          <div className="relative p-5 sm:p-6 pb-14 text-white max-w-2xl min-w-0">
            <p className="text-xs font-extrabold tracking-[0.22em] uppercase" style={{color:"#ffb59f"}}>{s.kicker}</p>
            <h2 className="font-display font-semibold text-[clamp(1.7rem,6vw,3.2rem)] leading-[1.1] mt-3 [overflow-wrap:anywhere]">{s.head}</h2>
            <p className="mt-3 text-base sm:text-lg" style={{color:"#d7ece3"}}>{s.sub}</p>
            {i===4 && <button onClick={onBook} className="btn-cta mt-6 rounded-full px-6 sm:px-7 py-4 font-bold inline-flex items-center gap-2 min-h-[48px]">Book a Saathi <ArrowRight size={18}/></button>}
          </div>
        </article>
      ))}
    </section>
  );

  const sf = p*4;
  const active = Math.round(sf);

  return (
    <section ref={wrapRef} aria-label="The Saathi story" className="relative bg-[#041f1a]" style={{height:"520vh"}}>
      <div className="sticky overflow-hidden" style={{top:"var(--safe-area-inset-top, 0px)",height:"calc(100dvh - var(--safe-area-inset-top, 0px))",perspective:"1200px"}}>
        {CINE.map((s,i)=>{
          const d = sf - i;
          const ad = Math.abs(d);
          const opacity = clamp01((0.68-ad)/0.34);
          const lp = clamp01((d+0.55)/0.55);
          const kb = clamp01((d+0.7)/1.4);
          const words = s.head.split(" ");
          return (
            <article key={s.head} aria-hidden={active!==i}
              className="absolute inset-0 will-change-transform"
              style={{opacity, zIndex: 10-Math.round(ad*2), pointerEvents: active===i ? "auto" : "none",
                transform:`rotateX(${d*5}deg) rotateY(${d*-7}deg) scale(${1.04-ad*0.03})`, transformStyle:"preserve-3d"}}>
              <img src={s.img} alt={s.alt} className="absolute inset-0 w-full h-full object-cover will-change-transform max-w-full"
                style={{transform:`scale(${1.18-kb*0.18}) translateY(${-d*34}px) translateX(${d*-22}px)`}}/>
              <div className="absolute inset-0" style={{background:"linear-gradient(92deg,rgba(0,32,25,.82) 0%,rgba(0,32,25,.45) 46%,rgba(0,32,25,.08) 78%),linear-gradient(0deg,rgba(0,25,20,.78),transparent 46%)"}}/>

              {/* headline block */}
              <div className="absolute inset-0 flex items-end sm:items-center" style={{transform:`translateY(${d*-70}px)`,transformStyle:"preserve-3d"}}>
                <div className="px-5 sm:px-12 lg:px-20 pb-32 sm:pb-16 pt-20 sm:pt-24 max-w-[760px] w-full text-white min-w-0" style={{transform:"translateZ(55px)"}}>
                  <p className="inline-flex items-center gap-2.5 text-[11px] sm:text-xs font-extrabold tracking-[0.24em] uppercase" style={{color:"#ffb59f"}}>
                    <span className="h-[2px] w-7 sm:w-9 rounded shrink-0" style={{background:"var(--cta)"}}/>{s.kicker}
                  </p>
                  <h2 className="font-display font-semibold mt-3 sm:mt-4 text-[clamp(1.75rem,7.5vw,4.3rem)] leading-[1.06] [overflow-wrap:anywhere]">
                    {words.map((w,wi)=>{
                      const wp = clamp01((lp*1.25 - wi/Math.max(words.length,1)*0.55)/0.28);
                      return <span key={wi} className="inline-block will-change-transform"
                        style={{opacity:wp,transform:`translateY(${(1-wp)*34}px) rotateX(${(1-wp)*55}deg)`,marginRight:"0.26em"}}>{w}</span>;
                    })}
                  </h2>
                  <p className="mt-3 sm:mt-4 text-sm sm:text-xl leading-relaxed max-w-xl" style={{color:"#d7ece3",opacity:clamp01((lp-0.25)/0.3),transform:`translateY(${(1-clamp01((lp-0.25)/0.3))*20}px)`}}>{s.sub}</p>

                  {i===0 && (
                    <p className="mt-5 sm:mt-6 inline-flex items-center gap-2.5 rounded-full px-4 sm:px-5 py-3 font-extrabold text-sm sm:text-base text-white card-shadow-lg max-w-full" style={{background:"var(--cta)",opacity:clamp01((lp-0.45)/0.3),transform:`translateY(${(1-clamp01((lp-0.45)/0.3))*24}px) rotate(-1.2deg)`}}>
                      <AlertTriangle size={18} className="shrink-0"/> <span className="[overflow-wrap:anywhere]">Job chod ke jau? Ya Papa ko akele bheju?</span>
                    </p>
                  )}
                  {i===4 && (
                    <div style={{opacity:clamp01((lp-0.4)/0.3),transform:`translateY(${(1-clamp01((lp-0.4)/0.3))*24}px)`}}>
                      <button onClick={onBook} className="btn-cta mt-6 sm:mt-7 inline-flex items-center gap-2 rounded-full px-6 sm:px-8 py-4 font-bold text-base min-h-[48px]">
                        Book a Saathi <ArrowRight size={18}/>
                      </button>
                      <p className="mt-4 sm:mt-5 font-display text-base sm:text-2xl leading-snug" style={{color:"#ffe3d8"}}>You stay at work. Saathi handles the outside world.</p>
                    </div>
                  )}
                </div>
              </div>

              {/* floating foreground cards */}
              {i===1 && (
                <div className="absolute right-3 sm:right-[7%] left-3 sm:left-auto top-[15%] sm:top-[24%] sm:w-[min(78vw,320px)] rounded-[1.4rem] sm:rounded-[1.6rem] bg-white/95 backdrop-blur p-4 sm:p-5 card-shadow-lg will-change-transform max-w-[calc(100vw-24px)]"
                  style={{transform:`translateZ(90px) translateY(${(1-clamp01((lp-0.15)/0.35))*56 + d*-46}px) rotateY(-9deg) rotateX(4deg)`,opacity:clamp01((lp-0.15)/0.3)}}>
                  <p className="text-[11px] font-extrabold tracking-[0.18em] uppercase" style={{color:"var(--cta)"}}>Saathi · Parents Care</p>
                  <b className="font-display text-[20px] sm:text-[22px] block mt-1.5" style={{color:"var(--text)"}}>Book for Dad</b>
                  <div className="mt-3 sm:mt-4 space-y-2 sm:space-y-2.5 text-[13.5px] sm:text-[14.5px] font-bold" style={{color:"var(--primary)"}}>
                    {[["Verified Saathi",true],["Police Verified",true],["Aadhaar Verified",true]].map(([label]:any)=>(
                      <p key={label} className="flex items-center gap-2.5 rounded-xl px-3 sm:px-3.5 py-2 sm:py-2.5" style={{background:"var(--mint-soft)"}}>
                        <span className="grid place-items-center w-6 h-6 rounded-full text-white shrink-0" style={{background:"var(--primary)"}}><Check size={14} strokeWidth={3.5}/></span>{label}
                      </p>
                    ))}
                  </div>
                  <p className="mt-3 sm:mt-4 rounded-full text-center py-2.5 sm:py-3 font-bold text-white text-sm" style={{background:"var(--cta)"}}>Hospital Assist · Confirmed</p>
                </div>
              )}
              {i===2 && (
                <div className="absolute right-3 sm:right-[7%] left-3 sm:left-auto bottom-[26%] sm:bottom-[20%] rounded-2xl bg-white/95 backdrop-blur px-4 sm:px-5 py-3.5 sm:py-4 card-shadow-lg flex items-center gap-3 sm:gap-3.5 will-change-transform max-w-[calc(100vw-24px)]"
                  style={{transform:`translateZ(85px) translateY(${(1-clamp01((lp-0.3)/0.35))*48 + d*-42}px) rotateY(-8deg)`,opacity:clamp01((lp-0.3)/0.3)}}>
                  <span className="grid place-items-center w-10 sm:w-11 h-10 sm:h-11 rounded-xl shrink-0" style={{background:"var(--mint)",color:"var(--primary)"}}><ShieldCheck size={20}/></span>
                  <span className="min-w-0"><b className="block text-[14px] sm:text-[15px] [overflow-wrap:anywhere]" style={{color:"var(--text)"}}>Rahul · Verified Saathi</b>
                  <span className="text-[12px] sm:text-[13px]" style={{color:"var(--muted)"}}>At your parents' door</span></span>
                </div>
              )}
              {i===3 && (
                <div className="absolute right-3 sm:right-[6%] left-3 sm:left-auto top-[13%] sm:top-[19%] sm:w-[min(76vw,300px)] space-y-2 sm:space-y-2.5 max-w-[calc(100vw-24px)]" style={{transform:"translateZ(90px)",transformStyle:"preserve-3d"}}>
                  {["Reached Hospital","Doctor Done","Medicine Done"].map((n,ni)=>{
                    const np = clamp01((lp-0.18-ni*0.2)/0.22);
                    return (
                      <p key={n} className="flex items-center gap-3 rounded-2xl bg-white/95 backdrop-blur px-4 py-3 sm:py-3.5 font-bold text-[14px] sm:text-[15px] card-shadow-lg will-change-transform" style={{color:"var(--text)",opacity:np,transform:`translateX(${(1-np)*70}px) translateY(${d*-30}px) rotateY(-8deg)`}}>
                        <span className="grid place-items-center w-8 h-8 rounded-full text-white shrink-0" style={{background:"var(--primary)"}}><Check size={16} strokeWidth={3.5}/></span><span className="[overflow-wrap:anywhere]">{n}</span>
                        <span className="ml-auto text-[11px] font-extrabold tracking-wider shrink-0" style={{color:"var(--cta)"}}>LIVE</span>
                      </p>
                    );
                  })}
                  <p className="rounded-2xl px-4 py-3 text-[12px] sm:text-[13px] font-bold text-white card-shadow-lg will-change-transform"
                    style={{background:"var(--primary)",opacity:clamp01((lp-0.78)/0.2),transform:`translateX(${(1-clamp01((lp-0.78)/0.2))*70}px)`}}>
                    <Radio size={15} className="inline mr-2 -mt-0.5"/>LIVE updates · In-app chat only
                  </p>
                </div>
              )}
            </article>
          );
        })}

        {/* film grain + vignette + letterbox */}
        <div aria-hidden="true" className="absolute inset-0 z-20 pointer-events-none cine-grain"/>
        <div aria-hidden="true" className="absolute inset-0 z-20 pointer-events-none" style={{background:"radial-gradient(ellipse at center,transparent 52%,rgba(0,12,9,.55) 100%)"}}/>
        <div aria-hidden="true" className="absolute top-0 left-0 right-0 z-30 bg-black pointer-events-none" style={{height:`${26+Math.sin(p*Math.PI)*10}px`}}/>
        <div aria-hidden="true" className="absolute bottom-0 left-0 right-0 z-30 bg-black pointer-events-none" style={{height:`${26+Math.sin(p*Math.PI)*10}px`}}/>

        {/* progress + dots */}
        <div className="absolute z-40 left-4 sm:left-12 bottom-10 sm:bottom-14 flex items-center gap-3 sm:gap-4">
          <span className="text-white font-display font-semibold text-base sm:text-lg tabular-nums">{String(active+1).padStart(2,"0")}<span style={{color:"#8fb8aa"}}> / 05</span></span>
          <div className="flex items-center gap-1.5 sm:gap-2">
            {CINE.map((s,i)=>(
              <button key={s.kicker} onClick={()=>goTo(i)} aria-label={"Go to scene "+(i+1)} aria-current={active===i}
                className="rounded-full transition-all duration-300 min-h-[28px] min-w-[28px] grid place-items-center"
                style={{width:active===i?30:9,height:9,background:active===i?"var(--cta)":"rgba(255,255,255,.45)"}}/>
            ))}
          </div>
        </div>
        <div aria-hidden="true" className="absolute z-40 left-0 right-0 bottom-0 h-[3px]" style={{background:"rgba(255,255,255,.18)"}}>
          <div className="h-full will-change-transform" style={{background:"var(--cta)",transform:`scaleX(${p})`,transformOrigin:"left"}}/>
        </div>
        <p aria-hidden="true" className="absolute z-40 right-5 sm:right-12 bottom-12 sm:bottom-14 text-[11px] font-extrabold tracking-[0.24em] uppercase text-white/70 hidden sm:flex items-center gap-2">
          Scroll <ChevronDown size={15} className="anim-float"/>
        </p>
      </div>
    </section>
  );
}

export default function App() {
  const [lang, setLang] = useState<Lang>("en");
  const t = T[lang];
  const [menu, setMenu] = useState(false);
  const [modal, setModal] = useState<Modal>(null);
  const [service, setService] = useState(SERVICES[0]);
  const [faqOpen, setFaqOpen] = useState(0);
  const [area, setArea] = useState("Satellite");
  const [city, setCity] = useState("Ahmedabad");
  const [avail, setAvail] = useState<string | null>(null);
  const [step, setStep] = useState(2);
  const [playing, setPlaying] = useState(false);
  const timer = useRef<any>(null);
  const [playToast, setPlayToast] = useState(false);
  const playToastTimer = useRef<any>(null);
  const showPlayToast = () => {
    setPlayToast(true);
    clearTimeout(playToastTimer.current);
    playToastTimer.current = setTimeout(() => setPlayToast(false), 4500);
  };

  // booking form
  const [bk, setBk] = useState({ service:"Hospital Assist", area:"Satellite", date:"", parent:"", name:"", phone:"" });
  const [bkState, setBkState] = useState<"idle"|"saving"|"done"|"error">("idle");
  const [bkError, setBkError] = useState("");
  const bkKey = useRef("");
  // become form
  const [app, setApp] = useState({ name:"", phone:"", area:"Satellite" });
  const [appState, setAppState] = useState<"idle"|"saving"|"done"|"error">("idle");

  useEffect(() => { api("records.list", { collection:"bookings", limit:1 }).catch(()=>{}); }, []);

  // Favicon: the exact provided logo image, as-is
  useEffect(() => {
    let link = document.querySelector<HTMLLinkElement>("link[rel~='icon']");
    if (!link) { link = document.createElement("link"); link.rel = "icon"; document.head.appendChild(link); }
    link.type = "image/png";
    link.href = logoTransparent;
  }, []);
  useEffect(() => {
    if (!playing) return;
    timer.current = setInterval(() => setStep(s => { if (s >= 5) { setPlaying(false); return s; } return s + 1; }), 1100);
    return () => clearInterval(timer.current);
  }, [playing]);

  const openBooking = (svc?: string) => {
    if (svc) setBk(b => ({...b, service: svc}));
    setBkState("idle"); setBkError(""); bkKey.current = "";
    setModal("booking"); setMenu(false);
  };

  const submitBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!bk.parent.trim() || !bk.date) { setBkError("Please add your parent's name and a preferred date."); setBkState("error"); return; }
    setBkState("saving"); setBkError("");
    if (!bkKey.current) bkKey.current = "bk-" + Date.now() + "-" + Math.random().toString(36).slice(2,9);
    try {
      await api("records.create", { collection:"bookings", idempotency_key: bkKey.current,
        value:{ ...bk, lang, status:"requested", createdFrom:"landing" } });
      setBkState("done");
    } catch (err:any) {
      setBkState("error");
      setBkError("We couldn't save your booking request just now. Please check your connection and try again — no payment has been taken.");
    }
  };

  const submitApplication = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!app.name.trim() || !app.phone.trim()) { setAppState("error"); return; }
    setAppState("saving");
    try {
      await api("records.create", { collection:"saathi_applications",
        idempotency_key:"app-" + app.phone.replace(/\D/g,"") + "-" + app.area,
        value:{ ...app, status:"applied" } });
      setAppState("done");
    } catch { setAppState("error"); }
  };

  const steps = ["Assigned","Accepted","On the way","Reached","Started","Proof uploaded"];
  const inputCls = "w-full rounded-xl border px-4 py-3 text-[15px] bg-white min-h-[48px]";
  const inputStyle = { borderColor:"var(--line)", color:"var(--text)" } as React.CSSProperties;

  const langButtons = (dark=false) => (
    <div className="flex rounded-full p-1 shrink-0" style={{background: dark ? "rgba(255,255,255,.14)" : "var(--mint-soft)"}} role="group" aria-label="Language">
      {(["en","hi","gu"] as Lang[]).map(l => (
        <button key={l} onClick={()=>setLang(l)} aria-pressed={lang===l}
          className="px-2.5 sm:px-3 py-1.5 rounded-full text-[13px] font-bold transition min-h-[36px]"
          style={lang===l ? {background:"var(--primary)",color:"#fff"} : {color: dark ? "#fff" : "var(--primary)"}}>
          {l==="en"?"EN":l==="hi"?"हिं":"ગુ"}
        </button>
      ))}
    </div>
  );

  return (
    <div data-safe-area-inset-root className="min-h-screen overflow-x-clip w-full max-w-full"
      style={{boxSizing:"border-box", paddingTop:"var(--safe-area-inset-top, 0px)", background:"var(--bg)", color:"var(--text)"}}>

      {/* HEADER */}
      <header data-safe-area-sticky-top className="sticky z-40 backdrop-blur-md w-full max-w-full"
        style={{top:"var(--safe-area-inset-top, 0px)", background:"rgba(248,246,241,.92)", borderBottom:"1px solid var(--line)"}}>
        <div className="max-w-7xl mx-auto px-3 sm:px-6 py-2 flex items-center gap-2 sm:gap-3 min-w-0">
          <Logo />
          <nav className="hidden lg:flex items-center gap-3.5 xl:gap-6 mx-auto min-w-0" aria-label="Main">
            {t.nav.map((n:string,i:number)=>(
              <a key={n} href={"#"+NAV_IDS[i]} className="text-[13.5px] xl:text-[14.5px] font-semibold hover:opacity-70 transition whitespace-nowrap" style={{color:"var(--text)"}}>{n}</a>
            ))}
          </nav>
          <div className="flex items-center gap-2 sm:gap-2.5 ml-auto lg:ml-0 shrink-0">
            <div className="hidden xl:block">{langButtons()}</div>
            <button onClick={()=>openBooking()} className="btn-cta hidden sm:inline-flex items-center gap-1.5 rounded-full px-3.5 sm:px-4 xl:px-5 py-2.5 font-bold text-[13px] sm:text-[14px] xl:text-[14.5px] whitespace-nowrap min-h-[44px]">
              <span className="hidden md:inline">{t.book}</span><span className="md:hidden">Book</span> <ArrowRight size={16} className="shrink-0"/>
            </button>
            <button className="lg:hidden grid place-items-center w-11 h-11 min-h-[44px] min-w-[44px] rounded-full bg-white card-shadow shrink-0" onClick={()=>setMenu(!menu)} aria-label="Open menu" aria-expanded={menu}>
              {menu ? <X size={22}/> : <Menu size={22}/>}
            </button>
          </div>
        </div>
        {menu && (
          <nav className="lg:hidden px-3 sm:px-4 pb-5 pt-1 anim-pop w-full max-w-full" aria-label="Mobile">
            <div className="rounded-3xl bg-white card-shadow p-4 flex flex-col max-w-full">
              <div className="px-2 pb-3"><Logo compact onNavigate={()=>setMenu(false)}/></div>
              {t.nav.map((n:string,i:number)=>(
                <a key={n} href={"#"+NAV_IDS[i]} onClick={()=>setMenu(false)} className="py-3 px-2 font-semibold border-b last:border-0 flex justify-between items-center min-h-[44px]" style={{borderColor:"var(--line)"}}>
                  <span className="[overflow-wrap:anywhere]">{n}</span> <ArrowRight size={16} style={{color:"var(--cta)"}} className="shrink-0 ml-3"/>
                </a>
              ))}
              <div className="flex items-center justify-between pt-4 px-2 gap-3 flex-wrap">
                <span className="text-sm font-semibold flex items-center gap-2"><Globe size={16}/> Language</span>{langButtons()}
              </div>
              <button onClick={()=>openBooking()} className="btn-cta mt-4 rounded-full py-3.5 font-bold min-h-[48px] w-full">{t.book}</button>
            </div>
          </nav>
        )}
      </header>

      <main className="w-full max-w-full overflow-x-clip">
      {/* HERO */}
      <section id="home" className="relative overflow-hidden w-full max-w-full">
        <div aria-hidden="true" className="absolute -top-32 -left-32 w-72 sm:w-96 h-72 sm:h-96 rounded-full opacity-50" style={{background:"var(--mint)"}}/>
        <div aria-hidden="true" className="absolute top-40 right-[-120px] w-64 sm:w-80 h-64 sm:h-80 rounded-full opacity-30" style={{background:"#ffd9cd"}}/>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-8 sm:pt-16 pb-12 sm:pb-14 grid lg:grid-cols-[minmax(0,1fr),minmax(0,1fr)] gap-10 lg:gap-8 items-center">
          <div className="anim-fade-up min-w-0">
            <span className="inline-flex items-center gap-2 rounded-full bg-white card-shadow px-3.5 sm:px-4 py-2 text-[12px] sm:text-[13px] font-bold max-w-full" style={{color:"var(--primary)"}}>
              <span className="w-2 h-2 rounded-full pulse-dot shrink-0" style={{background:"var(--cta)"}}/> <span className="[overflow-wrap:anywhere]">{t.badge}</span>
            </span>
            <h1 className="font-display font-semibold mt-5 sm:mt-6 text-[clamp(2.1rem,8.5vw,4.6rem)] leading-[1.05] [overflow-wrap:anywhere]">
              {t.h1a}<span className="relative inline-block" style={{color:"var(--primary)"}}>{t.h1b}
                <svg className="absolute left-0 -bottom-1 w-full" height="10" viewBox="0 0 200 10" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M2 8 C 60 2, 140 2, 198 7" stroke="#FF6844" strokeWidth="5" fill="none" strokeLinecap="round"/>
                </svg></span>{t.h1c}
            </h1>
            <p className="mt-5 sm:mt-6 text-base sm:text-lg leading-relaxed max-w-xl" style={{color:"var(--muted)"}}>{t.heroDesc}</p>
            <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-3.5">
              <button onClick={()=>openBooking()} className="btn-cta inline-flex items-center justify-center gap-2 rounded-full px-6 sm:px-7 py-4 font-bold text-base min-h-[52px] w-full sm:w-auto">
                {t.book} <ArrowRight size={18} className="shrink-0"/>
              </button>
              <a href="#services" className="inline-flex items-center justify-center gap-2 rounded-full px-6 sm:px-7 py-4 font-bold text-base bg-white card-shadow lift min-h-[52px] w-full sm:w-auto" style={{color:"var(--primary)"}}>
                {t.explore}
              </a>
            </div>
            <div className="mt-7 sm:mt-8">
              <PlayStoreBadge onClick={showPlayToast} />
            </div>
            <ul className="mt-8 sm:mt-9 flex flex-wrap gap-x-5 sm:gap-x-6 gap-y-3">
              {t.trustRow.map((x:string)=>(
                <li key={x} className="flex items-center gap-2 text-sm font-semibold min-w-0">
                  <span className="grid place-items-center w-6 h-6 rounded-full shrink-0" style={{background:"var(--mint)",color:"var(--primary)"}}><Check size={14} strokeWidth={3}/></span><span className="[overflow-wrap:anywhere]">{x}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative anim-fade-up anim-delay-1 max-w-[560px] w-full mx-auto lg:ml-auto min-w-0 px-1 sm:px-0">
            <div aria-hidden="true" className="absolute -inset-2 sm:-inset-3 rounded-t-[999px] rounded-b-[2rem] sm:rounded-b-[2.5rem] rotate-2" style={{background:"var(--mint)"}}/>
            <img src={heroImg} alt="Elderly Indian couple sitting with a friendly Saathi in a warm Ahmedabad home"
              className="relative w-full max-w-full h-[360px] sm:h-[560px] object-cover rounded-t-[999px] rounded-b-[2rem] sm:rounded-b-[2.5rem] card-shadow-lg"/>
            <div className="anim-float absolute top-12 sm:top-16 left-2 sm:-left-8 bg-white/95 backdrop-blur rounded-2xl card-shadow px-3.5 sm:px-4 py-3 flex items-center gap-3 max-w-[200px] sm:max-w-[240px]">
              <span className="grid place-items-center w-9 sm:w-10 h-9 sm:h-10 rounded-xl shrink-0" style={{background:"var(--mint)",color:"var(--primary)"}}><ShieldCheck size={19}/></span>
              <span className="min-w-0"><b className="block text-[13px] sm:text-sm leading-tight [overflow-wrap:anywhere]">{t.float1[0]}</b><span className="text-[11px] sm:text-xs" style={{color:"var(--muted)"}}>{t.float1[1]}</span></span>
            </div>
            <div className="anim-float-slow absolute bottom-20 sm:bottom-24 right-2 sm:-right-6 bg-white/95 backdrop-blur rounded-2xl card-shadow px-3.5 sm:px-4 py-3 flex items-center gap-3 max-w-[200px] sm:max-w-[240px]">
              <span className="grid place-items-center w-9 sm:w-10 h-9 sm:h-10 rounded-xl shrink-0 text-white" style={{background:"var(--cta)"}}><Radio size={19}/></span>
              <span className="min-w-0"><b className="block text-[13px] sm:text-sm leading-tight [overflow-wrap:anywhere]">{t.float3[0]}</b><span className="text-[11px] sm:text-xs" style={{color:"var(--muted)"}}>{t.float3[1]}</span></span>
            </div>
            <div className="anim-float absolute -bottom-4 sm:-bottom-5 left-4 sm:left-10 rounded-2xl card-shadow px-3.5 sm:px-4 py-3 flex items-center gap-3 text-white max-w-[calc(100%-2rem)]" style={{background:"var(--primary)",animationDelay:"1.2s"}}>
              <span className="grid place-items-center w-9 sm:w-10 h-9 sm:h-10 rounded-xl shrink-0" style={{background:"rgba(255,255,255,.16)"}}><Home size={19}/></span>
              <span className="min-w-0"><b className="block text-[13px] sm:text-sm leading-tight [overflow-wrap:anywhere]">{t.float2[0]}</b><span className="text-[11px] sm:text-xs opacity-80">{t.float2[1]}</span></span>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section aria-label="Why families trust Saathi" className="mt-4 sm:mt-6 w-full max-w-full" style={{background:"var(--primary)"}}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {[
            [MapPin,"Local Assistance","Help for your parents in their city"],
            [ShieldCheck,"Verified Saathis","Identity and document verification"],
            [Radio,"Live Visit Updates","Follow visit progress and evidence"],
            [Lock,"Payment Protection","Escrow and approval based release"],
          ].map(([Icon,title,desc]:any)=>(
            <div key={title} className="rounded-3xl p-4 sm:p-5 flex gap-3.5 sm:gap-4 lift min-w-0" style={{background:"rgba(255,255,255,.08)",border:"1px solid rgba(255,255,255,.14)"}}>
              <span className="grid place-items-center w-11 sm:w-12 h-11 sm:h-12 rounded-2xl shrink-0" style={{background:"var(--mint)",color:"var(--primary)"}}><Icon size={21}/></span>
              <span className="min-w-0"><b className="text-white block text-[15px] sm:text-base [overflow-wrap:anywhere]">{title}</b><span className="text-[13px] sm:text-sm leading-snug block mt-1" style={{color:"#bfe0d4"}}>{desc}</span></span>
            </div>
          ))}
        </div>
      </section>

      {/* CINEMATIC 3D SCROLL STORY */}
      <Cinematic onBook={()=>openBooking()} />

      {/* SERVICES */}
      <section id="services" className="max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-24 w-full max-w-full">
        <SectionHead title={t.servicesH} sub={t.servicesSub}/>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {SERVICES.map(s=>(
            <article key={s.id} className="bg-white rounded-[1.6rem] sm:rounded-[1.8rem] overflow-hidden card-shadow lift flex flex-col min-w-0 max-w-full">
              <div className="img-zoom overflow-hidden relative">
                <img src={s.img} alt={s.name} className="w-full max-w-full h-52 sm:h-56 object-cover"/>
                <span className="absolute bottom-4 left-4 grid place-items-center w-11 sm:w-12 h-11 sm:h-12 rounded-2xl text-white card-shadow" style={{background:"var(--primary)"}}><s.icon size={21}/></span>
              </div>
              <div className="p-5 sm:p-6 flex flex-col flex-1 min-w-0">
                <h3 className="font-display font-semibold text-[22px] sm:text-2xl [overflow-wrap:anywhere]">{s.name}</h3>
                <p className="mt-2 text-[15px]" style={{color:"var(--muted)"}}>{s.desc}</p>
                <ul className="mt-4 space-y-2 flex-1">
                  {s.features.map(f=>(
                    <li key={f} className="flex gap-2.5 text-[15px] font-medium min-w-0">
                      <Check size={18} strokeWidth={3} style={{color:"var(--cta)"}} className="shrink-0 mt-0.5"/><span className="[overflow-wrap:anywhere]">{f}</span>
                    </li>
                  ))}
                </ul>
                <button onClick={()=>{ if (s.id==="hospital") { document.getElementById("hospital-assist")?.scrollIntoView({behavior:"smooth"}); } else { setService(s); setModal("service"); } }}
                  className="mt-6 inline-flex items-center justify-center gap-2 rounded-full py-3.5 font-bold transition hover:gap-3 min-h-[48px] w-full"
                  style={{background:"var(--mint-soft)",color:"var(--primary)"}}>
                  {t.exploreService} <ArrowRight size={17} className="shrink-0"/>
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* HOSPITAL ASSIST */}
      <section id="hospital-assist" className="max-w-7xl mx-auto px-4 sm:px-6 pb-14 sm:pb-24 w-full max-w-full">
        <div className="relative rounded-[1.6rem] sm:rounded-[2.2rem] p-5 sm:p-10 lg:p-12 overflow-hidden" style={{background:"linear-gradient(135deg,var(--mint-soft),#f3efe4)"}}>
          <div aria-hidden="true" className="absolute -top-24 -right-24 w-56 sm:w-72 h-56 sm:h-72 rounded-full opacity-60" style={{background:"var(--mint)"}}/>
          <div aria-hidden="true" className="absolute -bottom-28 -left-20 w-52 sm:w-64 h-52 sm:h-64 rounded-full opacity-40" style={{background:"#ffd9cd"}}/>
          <div className="relative grid lg:grid-cols-[minmax(0,1.05fr),minmax(0,0.95fr)] gap-10 lg:gap-10 items-center">
            <div className="anim-fade-up min-w-0">
              <span className="inline-flex items-center gap-2 rounded-full bg-white card-shadow px-3.5 sm:px-4 py-2 text-[12px] sm:text-[13px] font-bold max-w-full" style={{color:"var(--primary)"}}>
                <Hospital size={15} style={{color:"var(--cta)"}} className="shrink-0"/> <span className="[overflow-wrap:anywhere]">{t.hospBadge}</span>
              </span>
              <h2 className="font-display font-semibold mt-4 sm:mt-5 text-[clamp(1.85rem,6vw,3.2rem)] leading-[1.1] [overflow-wrap:anywhere]">{t.hospH}</h2>
              <p className="mt-4 text-base sm:text-lg leading-relaxed max-w-xl" style={{color:"var(--muted)"}}>{t.hospDesc}</p>

              <ul className="mt-6 sm:mt-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {t.hospFeatures.map((f:string,i:number)=>{
                  const Icon = [Hospital,CalendarCheck,ClipboardList,Stethoscope,Pill,FileCheck2][i];
                  return (
                    <li key={f} className="flex items-start gap-3 bg-white/85 rounded-2xl px-4 py-3.5 card-shadow lift min-w-0">
                      <span className="grid place-items-center w-9 h-9 rounded-xl shrink-0" style={{background:"var(--mint)",color:"var(--primary)"}}><Icon size={18}/></span>
                      <span className="font-semibold text-[14.5px] sm:text-[15px] leading-snug pt-1.5 [overflow-wrap:anywhere]">{f}</span>
                    </li>
                  );
                })}
              </ul>

              <ol className="mt-6 sm:mt-7 flex flex-wrap items-center gap-y-2.5" aria-label="How a hospital visit flows">
                {t.hospSteps.map((s:string,i:number)=>(
                  <li key={s} className="flex items-center min-w-0">
                    <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 sm:px-3.5 py-2 text-[12px] sm:text-[13px] font-bold card-shadow max-w-full">
                      <span className="grid place-items-center w-5 h-5 rounded-full text-[11px] font-extrabold text-white shrink-0" style={{background: i===t.hospSteps.length-1 ? "var(--cta)" : "var(--primary)"}}>{i+1}</span>
                      <span className="[overflow-wrap:anywhere]">{s}</span>
                    </span>
                    {i<t.hospSteps.length-1 && <ArrowRight size={14} className="mx-1 sm:mx-1.5 shrink-0" style={{color:"var(--cta)"}} aria-hidden="true"/>}
                  </li>
                ))}
              </ol>

              <div className="mt-6 sm:mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-white rounded-3xl p-5 card-shadow min-w-0">
                  <b className="flex items-center gap-2" style={{color:"var(--primary)"}}><CheckCircle2 size={19} className="shrink-0"/>{t.hospIncludedT}</b>
                  <ul className="mt-3 space-y-2">
                    {t.hospIncluded.map((x:string)=>(
                      <li key={x} className="flex gap-2.5 text-[14.5px] font-medium min-w-0"><Check size={17} strokeWidth={3} style={{color:"var(--cta)"}} className="shrink-0 mt-0.5"/><span className="[overflow-wrap:anywhere]">{x}</span></li>
                    ))}
                  </ul>
                </div>
                <div className="bg-white rounded-3xl p-5 card-shadow min-w-0" style={{border:"1.5px dashed #f0b7a4"}}>
                  <b className="flex items-center gap-2" style={{color:"#a03a1c"}}><XCircle size={19} className="shrink-0"/>{t.hospNotT}</b>
                  <ul className="mt-3 space-y-2">
                    {t.hospNot.map((x:string)=>(
                      <li key={x} className="flex gap-2.5 text-[14.5px] font-medium min-w-0"><X size={17} strokeWidth={3} style={{color:"#c65a3a"}} className="shrink-0 mt-0.5"/><span className="[overflow-wrap:anywhere]">{x}</span></li>
                    ))}
                  </ul>
                </div>
              </div>
              <p className="mt-4 rounded-2xl px-4 py-3.5 font-semibold text-[14px] sm:text-[14.5px] flex gap-3" style={{background:"#fff3e8",color:"#8a4a1e"}}>
                <AlertTriangle size={19} className="shrink-0 mt-0.5"/><span className="[overflow-wrap:anywhere]">{t.hospNote}</span>
              </p>

              <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-3.5">
                <button onClick={()=>openBooking("Hospital Assist")} className="btn-cta inline-flex items-center justify-center gap-2 rounded-full px-6 sm:px-7 py-4 font-bold min-h-[52px] w-full sm:w-auto">
                  {t.hospBook} <ArrowRight size={18} className="shrink-0"/>
                </button>
                <a href="#services" className="inline-flex items-center justify-center gap-2 rounded-full px-6 sm:px-7 py-4 font-bold bg-white card-shadow lift min-h-[52px] w-full sm:w-auto" style={{color:"var(--primary)"}}>
                  {t.hospOther}
                </a>
              </div>
              <ul className="mt-6 sm:mt-7 flex flex-wrap gap-2.5">
                {t.hospTrust.map((x:string,i:number)=>{
                  const Icon = [ShieldCheck,Radio,Lock][i];
                  return (
                    <li key={x} className="inline-flex items-center gap-2 rounded-full px-3.5 sm:px-4 py-2 text-[12px] sm:text-[13px] font-bold text-white max-w-full" style={{background:"var(--primary)"}}>
                      <Icon size={15} className="shrink-0"/><span className="[overflow-wrap:anywhere]">{x}</span>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="relative anim-fade-up anim-delay-1 max-w-[540px] w-full mx-auto lg:ml-auto min-w-0 px-1 sm:px-0">
              <div aria-hidden="true" className="absolute -inset-2 sm:-inset-3 rounded-t-[999px] rounded-b-[2rem] sm:rounded-b-[2.5rem] -rotate-2" style={{background:"var(--mint)"}}/>
              <img src={hospitalImg} alt="A verified Saathi helping elderly parents during a hospital visit in Ahmedabad"
                className="relative w-full max-w-full h-[380px] sm:h-[620px] lg:h-[700px] object-cover rounded-t-[999px] rounded-b-[2rem] sm:rounded-b-[2.5rem] card-shadow-lg"/>
              <div className="anim-float absolute top-14 sm:top-20 left-2 sm:-left-4 bg-white/95 backdrop-blur rounded-2xl card-shadow px-3.5 sm:px-4 py-3 flex items-center gap-3 max-w-[200px] sm:max-w-[240px]">
                <span className="grid place-items-center w-9 sm:w-10 h-9 sm:h-10 rounded-xl shrink-0" style={{background:"var(--mint)",color:"var(--primary)"}}><ShieldCheck size={19}/></span>
                <span className="min-w-0"><b className="block text-[13px] sm:text-sm leading-tight [overflow-wrap:anywhere]">{t.hospFloat[0][0]}</b><span className="text-[11px] sm:text-xs" style={{color:"var(--muted)"}}>{t.hospFloat[0][1]}</span></span>
              </div>
              <div className="anim-float-slow absolute top-[44%] sm:top-[46%] right-2 sm:-right-4 bg-white/95 backdrop-blur rounded-2xl card-shadow px-3.5 sm:px-4 py-3 flex items-center gap-3 max-w-[200px] sm:max-w-[240px]">
                <span className="grid place-items-center w-9 sm:w-10 h-9 sm:h-10 rounded-xl shrink-0 text-white" style={{background:"var(--cta)"}}><CalendarCheck size={19}/></span>
                <span className="min-w-0"><b className="block text-[13px] sm:text-sm leading-tight [overflow-wrap:anywhere]">{t.hospFloat[2][0]}</b><span className="text-[11px] sm:text-xs" style={{color:"var(--muted)"}}>{t.hospFloat[2][1]}</span></span>
              </div>
              <div className="anim-float absolute -bottom-4 sm:-bottom-5 left-4 sm:left-8 rounded-2xl card-shadow px-3.5 sm:px-4 py-3 flex items-center gap-3 text-white max-w-[calc(100%-2rem)]" style={{background:"var(--primary)",animationDelay:"1.1s"}}>
                <span className="grid place-items-center w-9 sm:w-10 h-9 sm:h-10 rounded-xl shrink-0" style={{background:"rgba(255,255,255,.16)"}}><Radio size={19}/></span>
                <span className="min-w-0"><b className="block text-[13px] sm:text-sm leading-tight [overflow-wrap:anywhere]">{t.hospFloat[1][0]}</b><span className="text-[11px] sm:text-xs opacity-80">{t.hospFloat[1][1]}</span></span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how" className="py-14 sm:py-24 w-full max-w-full" style={{background:"var(--mint-soft)"}}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHead title={t.howH}/>
          <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
            <div aria-hidden="true" className="hidden lg:block absolute top-9 left-[13%] right-[13%] border-t-[3px] border-dashed" style={{borderColor:"#9cc9ba"}}/>
            {[
              [ClipboardCheck,"Choose a service","Select the assistance and parent profile."],
              [CalendarCheck,"Book your visit","Choose a time and review the price."],
              [UserCheck,"Meet your Saathi","A verified partner accepts the assignment."],
              [FileCheck2,"Follow and approve","Review visit updates and proof."],
            ].map(([Icon,title,desc]:any,i:number)=>(
              <div key={title} className="relative text-center px-2 min-w-0">
                <div className="relative mx-auto w-[68px] sm:w-[72px] h-[68px] sm:h-[72px] rounded-full bg-white card-shadow grid place-items-center" style={{color:"var(--primary)"}}>
                  <Icon size={28}/>
                  <span className="absolute -top-1.5 -right-1.5 w-7 h-7 rounded-full text-white text-sm font-extrabold grid place-items-center" style={{background:"var(--cta)"}}>{i+1}</span>
                </div>
                <h3 className="font-display font-semibold text-lg sm:text-xl mt-4 sm:mt-5 [overflow-wrap:anywhere]">{title}</h3>
                <p className="mt-2 max-w-[260px] mx-auto text-[15px]" style={{color:"var(--muted)"}}>{desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-10 sm:mt-12 px-2">
            <button onClick={()=>openBooking()} className="btn-cta inline-flex items-center justify-center gap-2 rounded-full px-6 sm:px-7 py-4 font-bold min-h-[52px] w-full sm:w-auto">{t.book} <ArrowRight size={18} className="shrink-0"/></button>
          </div>
        </div>
      </section>

      {/* OUR SAATHIS */}
      <section id="saathis" className="max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-24 w-full max-w-full">
        <SectionHead title={t.saathisH}
          sub="Saathis provide local assistance for your parents. Verification and visit history help families make informed decisions."/>
        <p className="text-center -mt-6 mb-8 sm:mb-10 px-2"><span className="inline-flex items-center gap-2 text-[12px] sm:text-[13px] font-bold rounded-full px-3.5 sm:px-4 py-1.5 max-w-full" style={{background:"#fff3e8",color:"#b85a1e"}}>
          <Sparkles size={14} className="shrink-0"/> <span className="[overflow-wrap:anywhere]">Illustrative sample profiles — real approved partner data will appear once connected</span>
        </span></p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {SAATHIS.map(p=>(
            <article key={p.name} className="bg-white rounded-[1.6rem] sm:rounded-[1.8rem] overflow-hidden card-shadow lift min-w-0 max-w-full">
              <div className="img-zoom overflow-hidden"><img src={p.img} alt={"Saathi partner " + p.name} className="w-full max-w-full h-60 sm:h-64 object-cover object-top"/></div>
              <div className="p-5 sm:p-6 min-w-0">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display font-semibold text-[20px] sm:text-[22px] flex items-center gap-2 min-w-0 [overflow-wrap:anywhere]">{p.name}
                    <BadgeCheck size={19} style={{color:"var(--primary)"}} aria-label="Verified" className="shrink-0"/></h3>
                  <span className="inline-flex items-center gap-1 font-extrabold text-sm rounded-full px-2.5 py-1 shrink-0" style={{background:"#fff6e0",color:"#9a6b12"}}>
                    <Star size={14} fill="#d9a441" stroke="#d9a441"/>{p.rating}
                  </span>
                </div>
                <p className="mt-1.5 text-sm font-semibold flex items-center gap-1.5 min-w-0" style={{color:"var(--muted)"}}><MapPin size={15} className="shrink-0"/><span className="[overflow-wrap:anywhere]">{p.area}</span></p>
                <div className="flex flex-wrap gap-2 mt-4">
                  {p.services.map(s=><span key={s} className="text-[12px] sm:text-[13px] font-bold rounded-full px-3 py-1.5" style={{background:"var(--mint-soft)",color:"var(--primary)"}}>{s}</span>)}
                </div>
                <button onClick={()=>openBooking(p.services[0])} className="btn-teal w-full mt-6 rounded-full py-3.5 font-bold min-h-[48px]">{t.book}</button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* LIVE UPDATES */}
      <section className="py-14 sm:py-24 overflow-hidden w-full max-w-full" style={{background:"var(--primary)"}}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-[minmax(0,1fr),minmax(0,1fr)] gap-10 sm:gap-14 items-center">
          <div className="min-w-0">
            <h2 className="font-display font-semibold text-white text-[clamp(1.75rem,5vw,3rem)] leading-[1.12] [overflow-wrap:anywhere]">{t.liveH}</h2>
            <p className="mt-4 text-base sm:text-lg leading-relaxed max-w-lg" style={{color:"#bfe0d4"}}>
              Follow your parent's visit through a clear timeline with progress updates and uploaded proof.
            </p>
            <div className="flex flex-wrap gap-2 mt-7 sm:mt-8">
              {steps.map((s,i)=>(
                <button key={s} onClick={()=>{setStep(i);setPlaying(false);}} aria-pressed={step===i}
                  className="rounded-full px-3.5 sm:px-4 py-2 text-[13px] sm:text-sm font-bold transition min-h-[40px]"
                  style={i<=step ? {background:"var(--cta)",color:"#fff"} : {background:"rgba(255,255,255,.12)",color:"#d7ece3"}}>
                  {s}
                </button>
              ))}
            </div>
            <button onClick={()=>{ if(step>=5) setStep(0); setPlaying(!playing); }}
              className="mt-7 sm:mt-8 inline-flex items-center justify-center gap-2.5 bg-white rounded-full px-6 py-3.5 font-bold lift min-h-[48px] w-full sm:w-auto" style={{color:"var(--primary)"}}>
              {playing ? <Pause size={18}/> : <Play size={18}/>} {playing ? "Pause preview" : "Play visit preview"}
            </button>
            <p className="mt-4 text-sm" style={{color:"#9fc9ba"}}>Tap any stage, or press play to watch a visit unfold.</p>
          </div>
          <div className="mx-auto w-full max-w-[320px] sm:max-w-[340px] min-w-0">
            <div className="rounded-[2.4rem] sm:rounded-[2.6rem] p-2.5 sm:p-3 card-shadow-lg" style={{background:"#0b2e2a"}}>
              <div className="rounded-[2rem] sm:rounded-[2.1rem] overflow-hidden" style={{background:"var(--bg)"}}>
                <div className="px-4 sm:px-5 pt-5 sm:pt-6 pb-4 text-white" style={{background:"var(--primary)"}}>
                  <p className="text-[11px] sm:text-xs font-bold tracking-widest uppercase opacity-75">Live visit · Hospital Assist</p>
                  <p className="font-display font-semibold text-lg sm:text-xl mt-1 [overflow-wrap:anywhere]">Papa's hospital visit</p>
                  <p className="text-[13px] sm:text-sm opacity-85 flex items-center gap-1.5 mt-1"><MapPin size={14} className="shrink-0"/> Satellite, Ahmedabad</p>
                </div>
                <div className="px-4 sm:px-5 py-4 sm:py-5">
                  <div className="h-2 rounded-full overflow-hidden" style={{background:"var(--mint)"}}>
                    <div className="h-full rounded-full transition-all duration-700" style={{width:((step+1)/6*100)+"%",background:"var(--cta)"}}/>
                  </div>
                  <ol className="mt-4 sm:mt-5 space-y-1">
                    {steps.map((s,i)=>(
                      <li key={s} className="flex gap-3 sm:gap-3.5 min-w-0">
                        <div className="flex flex-col items-center shrink-0">
                          <span className="grid place-items-center w-8 h-8 rounded-full shrink-0 transition-all"
                            style={i<step ? {background:"var(--primary)",color:"#fff"} : i===step ? {background:"var(--cta)",color:"#fff"} : {background:"#e9e4d8",color:"#9aa79f"}}>
                            {i<step ? <Check size={16} strokeWidth={3}/> : <span className="text-xs font-extrabold">{i+1}</span>}
                          </span>
                          {i<5 && <span className="w-[3px] h-5 sm:h-6 rounded" style={{background: i<step ? "var(--primary)" : "#e9e4d8"}}/>}
                        </div>
                        <div className="pt-1 min-w-0">
                          <b className="block text-[14px] sm:text-[15px] [overflow-wrap:anywhere]" style={{color: i<=step ? "var(--text)" : "#9aa79f"}}>{s}</b>
                          {i===step && <span className="text-[12px] sm:text-[13px] block [overflow-wrap:anywhere]" style={{color:"var(--muted)"}}>
                            {["A Saathi is being matched","Your Saathi confirmed the visit","Your Saathi is heading to your parent","Your Saathi has arrived","Assistance is in progress","Proof is ready for your review"][i]}
                          </span>}
                        </div>
                      </li>
                    ))}
                  </ol>
                  {step>=5
                    ? <div className="mt-4 rounded-2xl p-4 flex gap-3 anim-pop" style={{background:"var(--mint-soft)"}}>
                        <FileCheck2 style={{color:"var(--primary)"}} className="shrink-0"/>
                        <p className="text-sm font-semibold [overflow-wrap:anywhere]">Proof uploaded. Review it and approve the visit to release payment.</p>
                      </div>
                    : <div className="mt-4 rounded-2xl p-4 flex gap-3 bg-white card-shadow">
                        <Clock style={{color:"var(--cta)"}} className="shrink-0"/>
                        <p className="text-sm font-semibold [overflow-wrap:anywhere]">Updates appear here as the visit progresses.</p>
                      </div>}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PAYMENT PROTECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-24 w-full max-w-full">
        <div className="rounded-[1.6rem] sm:rounded-[2.2rem] bg-white card-shadow p-6 sm:p-12 grid lg:grid-cols-[auto,minmax(0,1fr)] gap-8 sm:gap-10 items-center">
          <div className="mx-auto relative shrink-0">
            <div className="w-32 h-32 sm:w-44 sm:h-44 rounded-full grid place-items-center anim-float" style={{background:"linear-gradient(145deg,#f6d488,#d9a441)"}}>
              <Lock size={64} color="#fff" strokeWidth={1.8}/>
            </div>
            <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap text-[11px] sm:text-xs font-extrabold rounded-full px-3 sm:px-3.5 py-1.5 text-white" style={{background:"var(--primary)"}}>ESCROW PROTECTED</span>
          </div>
          <div className="min-w-0">
            <h2 className="font-display font-semibold text-[clamp(1.75rem,5vw,2.8rem)] leading-[1.12] [overflow-wrap:anywhere]">{t.payH}</h2>
            <p className="mt-4 text-base sm:text-lg leading-relaxed max-w-2xl" style={{color:"var(--muted)"}}>
              Booking funds are held in escrow. Review the visit evidence and approve the completed service according to the booking terms.
            </p>
            <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row sm:items-center gap-3">
              {[[Wallet,"Payment"],[Lock,"Funds held"],[BadgeCheck,"Approval and release"]].map(([Icon,label]:any,i:number)=>(
                <React.Fragment key={label}>
                  <div className="flex items-center gap-3 rounded-2xl px-4 sm:px-5 py-3.5 sm:py-4 font-bold text-[15px]" style={{background:"var(--mint-soft)",color:"var(--primary)"}}>
                    <Icon size={20} className="shrink-0"/><span className="[overflow-wrap:anywhere]">{label}</span>
                  </div>
                  {i<2 && <ArrowRight className="hidden sm:block shrink-0 rotate-90 sm:rotate-0 mx-auto sm:mx-0" style={{color:"var(--cta)"}}/>}
                </React.Fragment>
              ))}
            </div>
            <button onClick={()=>setModal("payments")} className="btn-teal mt-7 sm:mt-8 inline-flex items-center justify-center gap-2 rounded-full px-6 sm:px-7 py-3.5 font-bold min-h-[48px] w-full sm:w-auto">
              See How Payments Work <ArrowRight size={17} className="shrink-0"/>
            </button>
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="pb-14 sm:pb-24 w-full max-w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHead title={t.pricingH} sub="Prices come from live backend configuration for your city and area — you always see the full price before you confirm."/>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 items-stretch">
            {SERVICES.map((s,i)=>(
              <article key={s.id} className={"rounded-[1.6rem] sm:rounded-[1.8rem] p-6 sm:p-7 flex flex-col lift min-w-0 max-w-full " + (i===1 ? "text-white card-shadow-lg" : "bg-white card-shadow")}
                style={i===1 ? {background:"var(--primary)"} : {}}>
                <span className="grid place-items-center w-11 sm:w-12 h-11 sm:h-12 rounded-2xl shrink-0" style={i===1 ? {background:"rgba(255,255,255,.15)",color:"#fff"} : {background:"var(--mint)",color:"var(--primary)"}}><s.icon size={21}/></span>
                <h3 className="font-display font-semibold text-[22px] sm:text-2xl mt-4 sm:mt-5 [overflow-wrap:anywhere]">{s.name}</h3>
                <p className="mt-1.5 text-sm font-semibold flex items-center gap-1.5 min-w-0" style={{color: i===1 ? "#bfe0d4" : "var(--muted)"}}>
                  <MapPin size={15} className="shrink-0"/> <span className="[overflow-wrap:anywhere]">Ahmedabad · {AREAS[i*3]} & nearby</span>
                </p>
                <p className="font-display font-semibold text-[24px] sm:text-[26px] leading-tight mt-5 sm:mt-6">Price shown<br/>before booking</p>
                <p className="text-sm mt-1.5" style={{color: i===1 ? "#bfe0d4" : "var(--muted)"}}>From backend configuration · Trial price shown when available</p>
                <ul className="mt-5 sm:mt-6 space-y-2.5 flex-1">
                  {s.features.map(f=>(
                    <li key={f} className="flex gap-2.5 font-medium text-[15px] min-w-0">
                      <Check size={18} strokeWidth={3} style={{color:"var(--cta)"}} className="shrink-0 mt-0.5"/><span className="[overflow-wrap:anywhere]">{f}</span>
                    </li>
                  ))}
                  <li className="flex gap-2.5 font-medium text-[15px] min-w-0"><Check size={18} strokeWidth={3} style={{color:"var(--cta)"}} className="shrink-0 mt-0.5"/><span className="[overflow-wrap:anywhere]">Escrow payment protection</span></li>
                </ul>
                <button onClick={()=>openBooking(s.name)} className="btn-cta w-full mt-7 sm:mt-8 rounded-full py-4 font-bold min-h-[52px]">{t.book}</button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* STORIES */}
      <section id="stories" className="py-14 sm:py-24 w-full max-w-full" style={{background:"var(--mint-soft)"}}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHead title={t.storiesH}/>
          <p className="text-center -mt-6 mb-8 sm:mb-10 px-2"><span className="inline-flex items-center gap-2 text-[12px] sm:text-[13px] font-bold rounded-full px-3.5 sm:px-4 py-1.5 bg-white max-w-full" style={{color:"#b85a1e"}}>
            <Sparkles size={14} className="shrink-0"/> <span className="[overflow-wrap:anywhere]">Illustrative sample stories — published reviews will appear here once connected</span>
          </span></p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            {STORIES.map(r=>(
              <figure key={r.name} className="bg-white rounded-[1.6rem] sm:rounded-[1.8rem] p-6 sm:p-7 card-shadow lift flex flex-col min-w-0 max-w-full">
                <div className="flex gap-1" aria-label={r.stars + " star rating"}>
                  {Array.from({length:r.stars}).map((_,i)=><Star key={i} size={18} fill="#FF6844" stroke="#FF6844"/>)}
                </div>
                <blockquote className="mt-4 text-[16px] sm:text-[17px] leading-relaxed flex-1 [overflow-wrap:anywhere]">“{r.text}”</blockquote>
                <figcaption className="mt-6 pt-5 border-t min-w-0" style={{borderColor:"var(--line)"}}>
                  <b className="block [overflow-wrap:anywhere]">{r.name}</b>
                  <span className="text-sm block mt-0.5 [overflow-wrap:anywhere]" style={{color:"var(--muted)"}}>{r.city}</span>
                  <span className="text-[13px] block" style={{color:"var(--muted)"}}>{r.date}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* AREAS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-24 w-full max-w-full">
        <div className="grid lg:grid-cols-[minmax(0,1fr),minmax(0,1fr)] gap-10 sm:gap-12 items-center">
          <div className="min-w-0">
            <h2 className="font-display font-semibold text-[clamp(1.75rem,5vw,3rem)] leading-[1.12] [overflow-wrap:anywhere]">{t.areasH}</h2>
            <p className="mt-4 text-base sm:text-lg" style={{color:"var(--muted)"}}>Supported areas come from backend configuration. Pick your parents' neighbourhood to check availability.</p>
            <label className="block mt-7 sm:mt-8 text-sm font-bold mb-2" htmlFor="citySel">City</label>
            <select id="citySel" value={city} onChange={e=>{setCity(e.target.value);setAvail(null);}}
              className="w-full sm:w-72 rounded-full border px-5 py-3.5 font-semibold bg-white min-h-[48px]" style={inputStyle}>
              <option>Ahmedabad</option><option>Gandhinagar</option><option>Vadodara</option><option>Surat</option>
            </select>
            <div className="flex flex-wrap gap-2 sm:gap-2.5 mt-6 sm:mt-7">
              {AREAS.map(a=>(
                <button key={a} onClick={()=>{setArea(a);setAvail(null);}} aria-pressed={area===a}
                  className="rounded-full px-3.5 sm:px-4 py-2.5 font-bold text-[13px] sm:text-sm transition lift min-h-[44px]"
                  style={area===a ? {background:"var(--primary)",color:"#fff"} : {background:"#fff",color:"var(--text)",boxShadow:"0 4px 14px rgba(0,87,70,.08)"}}>
                  <MapPin size={14} className="inline mr-1 -mt-0.5"/>{a}
                </button>
              ))}
            </div>
            <button onClick={()=>setAvail(city==="Ahmedabad"
                ? `Good news — Saathi assistance is available in ${area}, Ahmedabad. Book a visit and a verified Saathi will be matched.`
                : `We're not in ${city} yet — Saathi currently serves Ahmedabad. We'll expand city by city.`)}
              className="btn-cta mt-7 sm:mt-8 inline-flex items-center justify-center gap-2 rounded-full px-6 sm:px-7 py-4 font-bold min-h-[52px] w-full sm:w-auto">
              {t.checkAvail} <ArrowRight size={18} className="shrink-0"/>
            </button>
            {avail && <p role="status" className="anim-pop mt-5 rounded-2xl p-4 font-semibold flex gap-3 max-w-xl text-[15px]" style={{background:"var(--mint-soft)",color:"var(--primary)"}}>
              <BadgeCheck className="shrink-0"/>{avail}</p>}
          </div>
          <div className="relative rounded-[1.6rem] sm:rounded-[2.2rem] overflow-hidden card-shadow-lg img-zoom min-w-0 max-w-full">
            <img src={checkinImg} alt="A Saathi visiting elderly parents at home in Ahmedabad" className="w-full max-w-full h-[340px] sm:h-[500px] object-cover"/>
            <div className="absolute bottom-4 sm:bottom-5 left-4 sm:left-5 right-4 sm:right-auto bg-white/95 backdrop-blur rounded-2xl card-shadow px-4 sm:px-5 py-3.5 sm:py-4 max-w-[calc(100%-2rem)]">
              <b className="flex items-center gap-2 text-[15px]"><MapPin size={16} style={{color:"var(--cta)"}} className="shrink-0"/><span className="[overflow-wrap:anywhere]">{area}, {city}</span></b>
              <span className="text-[13px] sm:text-sm block mt-0.5" style={{color:"var(--muted)"}}>Local Saathis who know the neighbourhood</span>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="pb-14 sm:pb-24 w-full max-w-full">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <SectionHead title={t.faqH}/>
          <div className="space-y-3 sm:space-y-3.5">
            {FAQS.map(([q,a],i)=>(
              <div key={q} className="bg-white rounded-3xl card-shadow overflow-hidden min-w-0">
                <button onClick={()=>setFaqOpen(faqOpen===i?-1:i)} aria-expanded={faqOpen===i}
                  className="w-full flex items-center justify-between gap-3 sm:gap-4 text-left px-5 sm:px-6 py-4 sm:py-5 font-bold text-[15px] sm:text-[16.5px] min-h-[56px]">
                  <span className="[overflow-wrap:anywhere]">{q}</span>
                  <span className="grid place-items-center w-9 h-9 min-h-[36px] min-w-[36px] rounded-full shrink-0 transition-transform" style={{background:"var(--mint-soft)",color:"var(--primary)",transform:faqOpen===i?"rotate(180deg)":"none"}}>
                    <ChevronDown size={19}/>
                  </span>
                </button>
                {faqOpen===i && <p className="px-5 sm:px-6 pb-5 sm:pb-6 leading-relaxed anim-pop text-[15px]" style={{color:"var(--muted)"}}>{a}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BECOME A SAATHI */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-14 sm:pb-24 w-full max-w-full">
        <div className="rounded-[1.6rem] sm:rounded-[2.2rem] overflow-hidden grid lg:grid-cols-[minmax(0,1fr),minmax(0,1fr)] card-shadow-lg" style={{background:"var(--primary)"}}>
          <div className="p-6 sm:p-12 text-white flex flex-col justify-center order-2 lg:order-1 min-w-0">
            <span className="inline-flex w-fit items-center gap-2 rounded-full px-4 py-1.5 text-[13px] font-bold max-w-full" style={{background:"rgba(255,255,255,.14)"}}>
              <HandHeart size={15} className="shrink-0"/> Become a Saathi
            </span>
            <h2 className="font-display font-semibold text-[clamp(1.75rem,5vw,2.9rem)] leading-[1.12] mt-4 sm:mt-5 [overflow-wrap:anywhere]">{t.becomeH}</h2>
            <p className="mt-4 text-base sm:text-lg leading-relaxed" style={{color:"#bfe0d4"}}>Join Saathi to provide local assistance to families in your city.</p>
            <ul className="mt-6 sm:mt-7 space-y-3">
              {["Flexible assignments near your home","Verified profile families can trust","Clear tasks and approval-based payment"].map(x=>(
                <li key={x} className="flex gap-3 font-medium text-[15px] min-w-0"><span className="grid place-items-center w-6 h-6 rounded-full shrink-0" style={{background:"var(--cta)"}}><Check size={14} strokeWidth={3}/></span><span className="[overflow-wrap:anywhere]">{x}</span></li>
              ))}
            </ul>
            <button onClick={()=>{setAppState("idle");setModal("become");}} className="btn-cta mt-7 sm:mt-9 w-full sm:w-fit inline-flex items-center justify-center gap-2 rounded-full px-6 sm:px-7 py-4 font-bold min-h-[52px]">
              Become a Saathi <ArrowRight size={18} className="shrink-0"/>
            </button>
          </div>
          <div className="img-zoom overflow-hidden order-1 lg:order-2 min-w-0">
            <img src={womanImg} alt="Friendly Saathi partner portrait" className="w-full max-w-full h-60 sm:h-72 lg:h-full object-cover object-top"/>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section id="contact" className="max-w-7xl mx-auto px-4 sm:px-6 pb-16 sm:pb-20 w-full max-w-full">
        <div className="relative rounded-[1.6rem] sm:rounded-[2.2rem] overflow-hidden card-shadow-lg min-w-0">
          <img src={heroImg} alt="" className="absolute inset-0 w-full max-w-full h-full object-cover"/>
          <div className="absolute inset-0" style={{background:"linear-gradient(100deg,rgba(0,61,49,.93) 30%,rgba(0,87,70,.55))"}}/>
          <div className="relative p-6 sm:p-14 max-w-2xl text-white min-w-0">
            <h2 className="font-display font-semibold text-[clamp(1.85rem,6vw,3.2rem)] leading-[1.1] [overflow-wrap:anywhere]">{t.finalH}</h2>
            <p className="mt-4 text-base sm:text-lg" style={{color:"#d7ece3"}}>Choose a service and arrange local assistance for your parents.</p>
            <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-3.5">
              <button onClick={()=>openBooking()} className="btn-cta inline-flex items-center justify-center gap-2 rounded-full px-6 sm:px-7 py-4 font-bold min-h-[52px] w-full sm:w-auto">{t.book} <ArrowRight size={18} className="shrink-0"/></button>
              <a href="mailto:support@saathi.example" className="inline-flex items-center justify-center gap-2 rounded-full px-6 sm:px-7 py-4 font-bold bg-white lift min-h-[52px] w-full sm:w-auto" style={{color:"var(--primary)"}}>
                <Phone size={17} className="shrink-0"/> {t.contactSupport}
              </a>
            </div>
            <div className="mt-7 sm:mt-8">
              <PlayStoreBadge onClick={showPlayToast} tone="light" />
            </div>
          </div>
        </div>
      </section>
      </main>

      {/* FOOTER */}
      <footer style={{background:"var(--primary-dark)"}} className="text-white w-full max-w-full overflow-x-clip">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14 grid gap-8 sm:gap-10 grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.4fr,1fr,1fr,1fr]">
          <div className="min-w-0">
            <a href="#home" className="inline-block rounded-3xl px-4 sm:px-5 py-3.5 sm:py-4 max-w-full" style={{background:"#F8F6F1"}} aria-label="Saathi Care First — back to top">
              <img src={logoTransparent} alt="Saathi Care First logo" className="w-[120px] sm:w-[140px] h-auto object-contain block bg-transparent max-w-full"/>
            </a>
            <p className="mt-4 leading-relaxed max-w-xs text-[15px]" style={{color:"#a9cdc0"}}>
              Verified local assistance for parents in Ahmedabad, with transparent visit updates for their families — wherever they live.
            </p>
            <div className="mt-5 sm:mt-6">{langButtons(true)}</div>
            <p className="mt-3 text-sm" style={{color:"#a9cdc0"}}>English / हिंदी / ગુજરાતી</p>
            <div className="mt-6 sm:mt-7">
              <PlayStoreBadge onClick={showPlayToast} tone="light" />
            </div>
          </div>
          <nav aria-label="Services" className="min-w-0">
            <b className="block mb-3 sm:mb-4">Care Services</b>
            {SERVICES.map(s=>(
              <button key={s.id} onClick={()=>{setService(s);setModal("service");}} className="block py-2 sm:py-1.5 hover:opacity-75 transition text-left min-h-[40px] sm:min-h-0" style={{color:"#cfe6dc"}}>{s.name}</button>
            ))}
            <a href="#pricing" className="block py-2 sm:py-1.5 hover:opacity-75 min-h-[40px] sm:min-h-0" style={{color:"#cfe6dc"}}>Pricing</a>
          </nav>
          <nav aria-label="Company" className="min-w-0">
            <b className="block mb-3 sm:mb-4">Saathi</b>
            <a href="#how" className="block py-2 sm:py-1.5 hover:opacity-75 min-h-[40px] sm:min-h-0" style={{color:"#cfe6dc"}}>How It Works</a>
            <a href="#saathis" className="block py-2 sm:py-1.5 hover:opacity-75 min-h-[40px] sm:min-h-0" style={{color:"#cfe6dc"}}>Our Saathis</a>
            <button onClick={()=>{setAppState("idle");setModal("become");}} className="block py-2 sm:py-1.5 hover:opacity-75 text-left min-h-[40px] sm:min-h-0" style={{color:"#cfe6dc"}}>Become a Saathi</button>
            <a href="mailto:support@saathi.example" className="block py-2 sm:py-1.5 hover:opacity-75 min-h-[40px] sm:min-h-0" style={{color:"#cfe6dc"}}>Contact Support</a>
          </nav>
          <nav aria-label="Policies" className="min-w-0">
            <b className="block mb-3 sm:mb-4">Policies</b>
            <button onClick={()=>setModal("privacy")} className="block py-2 sm:py-1.5 hover:opacity-75 text-left min-h-[40px] sm:min-h-0" style={{color:"#cfe6dc"}}>Privacy Policy</button>
            <button onClick={()=>setModal("terms")} className="block py-2 sm:py-1.5 hover:opacity-75 text-left min-h-[40px] sm:min-h-0" style={{color:"#cfe6dc"}}>Terms</button>
            <button onClick={()=>setModal("refund")} className="block py-2 sm:py-1.5 hover:opacity-75 text-left min-h-[40px] sm:min-h-0" style={{color:"#cfe6dc"}}>Refund Policy</button>
          </nav>
        </div>
        <div className="border-t" style={{borderColor:"rgba(255,255,255,.12)"}}>
          <p className="max-w-7xl mx-auto px-4 sm:px-6 py-5 text-[13px] sm:text-sm flex flex-col sm:flex-row flex-wrap gap-2 sm:justify-between" style={{color:"#8fb8aa"}}>
            <span>© {new Date().getFullYear()} Saathi · Care First · Ahmedabad</span>
            <span>A Saathi provides assistance, not medical advice.</span>
          </p>
        </div>
      </footer>

      {/* PLAY STORE PLACEHOLDER TOAST */}
      {playToast && (
        <div role="status" className="anim-pop fixed z-[60] left-3 right-3 sm:left-auto sm:right-6 bottom-4 sm:bottom-6 sm:max-w-sm rounded-3xl bg-black text-white card-shadow-lg px-4 sm:px-5 py-4 flex items-start gap-3 sm:gap-3.5 max-w-[calc(100vw-24px)]">
          <span className="grid place-items-center w-10 h-10 rounded-xl shrink-0" style={{background:"rgba(255,255,255,.14)"}}>
            <Play size={18} fill="#fff"/>
          </span>
          <span className="flex-1 min-w-0">
            <b className="block text-[15px]">Play Store link coming soon</b>
            <span className="block text-sm mt-0.5 [overflow-wrap:anywhere]" style={{color:"#cfe6dc"}}>Add your Play Store URL to connect this badge to the Saathi app listing.</span>
          </span>
          <button onClick={()=>setPlayToast(false)} aria-label="Dismiss" className="grid place-items-center w-9 h-9 min-h-[36px] min-w-[36px] rounded-full shrink-0 hover:bg-white/15 transition">
            <X size={16}/>
          </button>
        </div>
      )}

      {/* MODALS */}
      {modal && (
        <div className="fixed inset-0 z-50 overflow-y-auto pt-[max(1rem,var(--safe-area-inset-top, 0px))] pb-6 px-3 sm:px-4"
          style={{background:"rgba(11,46,42,.62)",backdropFilter:"blur(4px)"}} role="dialog" aria-modal="true"
          onClick={e=>{ if(e.target===e.currentTarget) setModal(null); }}>
          <div className="min-h-full flex items-center justify-center py-2">
            <div className="anim-pop bg-white w-full max-w-lg rounded-[1.4rem] sm:rounded-[1.8rem] card-shadow-lg overflow-hidden my-2 max-w-[calc(100vw-24px)]">
              <div className="flex items-start justify-between gap-3 sm:gap-4 px-5 sm:px-8 pt-5 sm:pt-6 min-w-0">
                <div className="min-w-0">
                {(modal==="booking" || modal==="become") && (
                  <div className="mb-3"><Logo compact onNavigate={()=>setModal(null)}/></div>
                )}
                <h2 className="font-display font-semibold text-[22px] sm:text-[26px] leading-tight [overflow-wrap:anywhere]">
                  {modal==="booking" && t.book}
                  {modal==="service" && service.name}
                  {modal==="become" && "Become a Saathi"}
                  {modal==="privacy" && "Privacy Policy"}
                  {modal==="terms" && "Terms of Service"}
                  {modal==="refund" && "Refund Policy"}
                  {modal==="payments" && "How Payments Work"}
                </h2>
                </div>
                <button onClick={()=>setModal(null)} aria-label="Close" className="grid place-items-center w-10 h-10 min-h-[44px] min-w-[44px] rounded-full shrink-0 lift" style={{background:"var(--mint-soft)",color:"var(--primary)"}}>
                  <X size={19}/>
                </button>
              </div>
              <div className="px-5 sm:px-8 pb-6 sm:pb-8 pt-3 min-w-0">

              {modal==="service" && (
                <div className="min-w-0">
                  <img src={service.img} alt={service.name} className="w-full max-w-full h-48 sm:h-52 object-cover rounded-3xl"/>
                  <p className="mt-5 text-base sm:text-lg" style={{color:"var(--muted)"}}>{service.desc}.</p>
                  <b className="block mt-6 mb-3">What's included</b>
                  <ul className="space-y-2.5">
                    {service.inclusions.map(x=>(
                      <li key={x} className="flex gap-2.5 min-w-0"><Check size={19} strokeWidth={3} style={{color:"var(--cta)"}} className="shrink-0 mt-0.5"/><span className="[overflow-wrap:anywhere]">{x}</span></li>
                    ))}
                  </ul>
                  <p className="mt-6 rounded-2xl p-4 font-semibold flex gap-3 text-[15px]" style={{background:"var(--mint-soft)",color:"var(--primary)"}}>
                    <Wallet className="shrink-0"/> Price shown before booking, from backend configuration for Ahmedabad.
                  </p>
                  <button onClick={()=>openBooking(service.name)} className="btn-cta w-full mt-6 rounded-full py-4 font-bold min-h-[52px]">{t.book}</button>
                </div>
              )}

              {modal==="booking" && (bkState==="done" ? (
                <div className="text-center py-4 min-w-0">
                  <span className="mx-auto grid place-items-center w-16 sm:w-20 h-16 sm:h-20 rounded-full anim-pop" style={{background:"var(--mint)",color:"var(--primary)"}}><BadgeCheck size={36}/></span>
                  <h3 className="font-display font-semibold text-[22px] sm:text-2xl mt-5 [overflow-wrap:anywhere]">Booking request received</h3>
                  <p className="mt-3 leading-relaxed text-[15px]" style={{color:"var(--muted)"}}>
                    {bk.service} for <b style={{color:"var(--text)"}}>{bk.parent}</b> in {bk.area}, Ahmedabad
                    {bk.date && <> on <b style={{color:"var(--text)"}}>{bk.date}</b></>}.
                    We'll confirm a verified Saathi and show the full price before any payment — no payment has been taken.
                  </p>
                  <button onClick={()=>setModal(null)} className="btn-teal mt-7 rounded-full px-8 py-3.5 font-bold min-h-[48px] w-full sm:w-auto">Done</button>
                </div>
              ) : (
                <form onSubmit={submitBooking} className="space-y-4 min-w-0">
                  <p className="text-[15px]" style={{color:"var(--muted)"}}>Tell us what your parents need. The full price is shown before you confirm — no payment now.</p>
                  <div>
                    <label className="text-sm font-bold block mb-1.5" htmlFor="bkService">Service</label>
                    <select id="bkService" value={bk.service} onChange={e=>setBk({...bk,service:e.target.value})} className={inputCls} style={inputStyle}>
                      {SERVICES.map(s=><option key={s.id}>{s.name}</option>)}
                    </select>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="min-w-0">
                      <label className="text-sm font-bold block mb-1.5" htmlFor="bkArea">Area in Ahmedabad</label>
                      <select id="bkArea" value={bk.area} onChange={e=>setBk({...bk,area:e.target.value})} className={inputCls} style={inputStyle}>
                        {AREAS.map(a=><option key={a}>{a}</option>)}
                      </select>
                    </div>
                    <div className="min-w-0">
                      <label className="text-sm font-bold block mb-1.5" htmlFor="bkDate">Preferred date</label>
                      <input id="bkDate" type="date" value={bk.date} onChange={e=>setBk({...bk,date:e.target.value})} className={inputCls} style={inputStyle}/>
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-bold block mb-1.5" htmlFor="bkParent">Parent's name</label>
                    <input id="bkParent" value={bk.parent} onChange={e=>setBk({...bk,parent:e.target.value})} placeholder="e.g. Rameshbhai Patel" className={inputCls} style={inputStyle}/>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="min-w-0">
                      <label className="text-sm font-bold block mb-1.5" htmlFor="bkName">Your name</label>
                      <input id="bkName" value={bk.name} onChange={e=>setBk({...bk,name:e.target.value})} placeholder="Your name" className={inputCls} style={inputStyle}/>
                    </div>
                    <div className="min-w-0">
                      <label className="text-sm font-bold block mb-1.5" htmlFor="bkPhone">Phone / WhatsApp</label>
                      <input id="bkPhone" value={bk.phone} onChange={e=>setBk({...bk,phone:e.target.value})} placeholder="+91 …" className={inputCls} style={inputStyle}/>
                    </div>
                  </div>
                  {bkState==="error" && <p role="alert" className="rounded-2xl p-4 font-semibold text-sm [overflow-wrap:anywhere]" style={{background:"#ffe9e2",color:"#a03a1c"}}>{bkError}</p>}
                  <button type="submit" disabled={bkState==="saving"} className="btn-cta w-full rounded-full py-4 font-bold disabled:opacity-60 min-h-[52px]">
                    {bkState==="saving" ? "Sending request…" : "Request this visit"}
                  </button>
                  <p className="text-[13px] text-center flex items-center justify-center gap-1.5 px-2" style={{color:"var(--muted)"}}>
                    <Lock size={14} className="shrink-0"/> Funds are held in escrow and released only after your approval.
                  </p>
                </form>
              ))}

              {modal==="become" && (appState==="done" ? (
                <div className="text-center py-4 min-w-0">
                  <span className="mx-auto grid place-items-center w-16 sm:w-20 h-16 sm:h-20 rounded-full" style={{background:"var(--mint)",color:"var(--primary)"}}><HeartHandshake size={34}/></span>
                  <h3 className="font-display font-semibold text-[22px] sm:text-2xl mt-5 [overflow-wrap:anywhere]">Application received</h3>
                  <p className="mt-3 text-[15px]" style={{color:"var(--muted)"}}>Thank you, {app.name}. Our team will contact you about identity and document verification for {app.area}.</p>
                  <button onClick={()=>setModal(null)} className="btn-teal mt-7 rounded-full px-8 py-3.5 font-bold min-h-[48px] w-full sm:w-auto">Done</button>
                </div>
              ) : (
                <div className="min-w-0">
                  <img src={manImg} alt="Saathi partner ready to help" className="w-full max-w-full h-44 sm:h-48 object-cover object-top rounded-3xl"/>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-6">
                    <div className="min-w-0">
                      <b className="block mb-2.5">Requirements</b>
                      <ul className="space-y-2 text-[15px]" style={{color:"var(--muted)"}}>
                        {["Live in or near your service area","Identity and document verification","Friendly, patient and reliable","Smartphone for visit updates"].map(x=>(
                          <li key={x} className="flex gap-2 min-w-0"><Check size={17} strokeWidth={3} style={{color:"var(--cta)"}} className="shrink-0 mt-0.5"/><span className="[overflow-wrap:anywhere]">{x}</span></li>
                        ))}
                      </ul>
                    </div>
                    <div className="min-w-0">
                      <b className="block mb-2.5">Benefits</b>
                      <ul className="space-y-2 text-[15px]" style={{color:"var(--muted)"}}>
                        {["Flexible local assignments","Meaningful work with families","Approval-based, protected payment","Build a trusted visit history"].map(x=>(
                          <li key={x} className="flex gap-2 min-w-0"><Check size={17} strokeWidth={3} style={{color:"var(--primary)"}} className="shrink-0 mt-0.5"/><span className="[overflow-wrap:anywhere]">{x}</span></li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <form onSubmit={submitApplication} className="space-y-4 mt-7 min-w-0">
                    <input aria-label="Your name" value={app.name} onChange={e=>setApp({...app,name:e.target.value})} placeholder="Your full name" className={inputCls} style={inputStyle}/>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <input aria-label="Phone" value={app.phone} onChange={e=>setApp({...app,phone:e.target.value})} placeholder="Phone / WhatsApp" className={inputCls} style={inputStyle}/>
                      <select aria-label="Your area" value={app.area} onChange={e=>setApp({...app,area:e.target.value})} className={inputCls} style={inputStyle}>
                        {AREAS.map(a=><option key={a}>{a}</option>)}
                      </select>
                    </div>
                    {appState==="error" && <p role="alert" className="rounded-2xl p-4 font-semibold text-sm [overflow-wrap:anywhere]" style={{background:"#ffe9e2",color:"#a03a1c"}}>Please add your name and phone, or try again in a moment.</p>}
                    <button type="submit" disabled={appState==="saving"} className="btn-cta w-full rounded-full py-4 font-bold disabled:opacity-60 min-h-[52px]">
                      {appState==="saving" ? "Sending…" : "Apply to become a Saathi"}
                    </button>
                  </form>
                </div>
              ))}

              {modal==="payments" && (
                <div className="space-y-4 leading-relaxed text-[15px]" style={{color:"var(--muted)"}}>
                  <p><b style={{color:"var(--text)"}}>1. Payment.</b> When you confirm a booking, you pay the price shown before booking.</p>
                  <p><b style={{color:"var(--text)"}}>2. Funds held.</b> Your money is held securely in escrow — it is not released to the Saathi yet.</p>
                  <p><b style={{color:"var(--text)"}}>3. Approval and release.</b> After the visit, review the timeline and uploaded proof. Approve the completed service and funds are released according to the booking terms. If something is wrong, contact support before approving.</p>
                  <button onClick={()=>openBooking()} className="btn-cta w-full rounded-full py-4 font-bold mt-2 min-h-[52px]">{t.book}</button>
                </div>
              )}

              {(modal==="privacy"||modal==="terms"||modal==="refund") && (
                <div className="space-y-4 leading-relaxed text-[15px]" style={{color:"var(--muted)"}}>
                  {modal==="privacy" && <>
                    <p>Saathi collects only the details needed to arrange assistance for your parents — such as names, contact details, service area and visit updates.</p>
                    <p>Visit updates and proof are shared with the family member who booked the visit. We do not sell personal information.</p>
                    <p>This is placeholder policy text for the landing page and will be replaced with the final published Privacy Policy before launch.</p>
                  </>}
                  {modal==="terms" && <>
                    <p>Saathi provides local assistance and companionship. A Saathi does not provide medical advice, diagnosis or treatment.</p>
                    <p>Bookings are confirmed when a verified Saathi accepts the assignment. Prices are shown before booking and payment is protected through escrow and approval-based release.</p>
                    <p>This is placeholder policy text for the landing page and will be replaced with the final published Terms before launch.</p>
                  </>}
                  {modal==="refund" && <>
                    <p>If a visit cannot be completed, or is cancelled within the booking terms, eligible amounts held in escrow are refunded to the original payment method.</p>
                    <p>If you are unhappy with a completed visit, contact support before approving release so we can review the visit evidence with you.</p>
                    <p>This is placeholder policy text for the landing page and will be replaced with the final published Refund Policy before launch.</p>
                  </>}
                  <button onClick={()=>setModal(null)} className="btn-teal w-full rounded-full py-3.5 font-bold mt-2 min-h-[48px]">Close</button>
                </div>
              )}

              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}


