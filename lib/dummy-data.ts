import type {
  CaseFile,
  Conversation,
  FaqItem,
  GovernmentService,
  Testimonial,
  UploadedDocument,
} from "@/types";

export const legalCategories = [
  { id: "land", label: "Land Disputes", labelTelugu: "భూమి వివాదాలు" },
  { id: "property", label: "Property", labelTelugu: "ఆస్తి" },
  { id: "consumer", label: "Consumer Rights", labelTelugu: "వినియోగదారుల హక్కులు" },
  { id: "cyber-crime", label: "Cyber Crime", labelTelugu: "సైబర్ నేరం" },
  { id: "employment", label: "Employment", labelTelugu: "ఉద్యోగం" },
  { id: "family", label: "Family Law", labelTelugu: "కుటుంబ చట్టం" },
  { id: "rental", label: "Rental & Tenancy", labelTelugu: "అద్దె" },
  { id: "traffic", label: "Traffic", labelTelugu: "ట్రాఫిక్" },
  { id: "womens-rights", label: "Women's Rights", labelTelugu: "మహిళల హక్కులు" },
  { id: "govt-schemes", label: "Govt. Schemes", labelTelugu: "ప్రభుత్వ పథకాలు" },
  { id: "police-complaint", label: "Police Complaints", labelTelugu: "పోలీసు ఫిర్యాదులు" },
] as const;

export const conversations: Conversation[] = [
  {
    id: "c1",
    title: "Land boundary dispute with neighbor",
    titleTelugu: "పొరుగువారితో భూమి సరిహద్దు వివాదం",
    category: "land",
    updatedAt: "2 hours ago",
    preview: "He wants to know if a fence built 2 feet over the line is legal…",
  },
  {
    id: "c2",
    title: "Refund denied for defective phone",
    titleTelugu: "లోపభూయిష్ట ఫోన్‌కు వాపసు నిరాకరణ",
    category: "consumer",
    updatedAt: "Yesterday",
    preview: "Shop refused refund after 3 days, asking about Consumer Forum…",
  },
  {
    id: "c3",
    title: "Rental deposit not returned",
    titleTelugu: "అద్దె డిపాజిట్ వాపసు చేయలేదు",
    category: "rental",
    updatedAt: "2 days ago",
    preview: "Landlord kept ₹20,000 deposit citing 'wear and tear'…",
  },
  {
    id: "c4",
    title: "Understanding a court notice",
    titleTelugu: "కోర్టు నోటీసు అర్థం చేసుకోవడం",
    category: "property",
    updatedAt: "4 days ago",
    preview: "Received a notice about a property she co-owns with her brother…",
  },
  {
    id: "c5",
    title: "Online loan app harassment",
    titleTelugu: "ఆన్‌లైన్ లోన్ యాప్ వేధింపులు",
    category: "cyber-crime",
    updatedAt: "1 week ago",
    preview: "App is contacting his relatives after a missed payment…",
  },
];

export const suggestedPrompts = [
  {
    en: "My employer hasn't paid my salary for 2 months",
    te: "నా యజమాని 2 నెలలుగా జీతం ఇవ్వలేదు",
  },
  {
    en: "How do I file an FIR for a mobile theft?",
    te: "మొబైల్ దొంగతనానికి FIR ఎలా నమోదు చేయాలి?",
  },
  {
    en: "Landlord won't return my rental deposit",
    te: "ఇంటి యజమాని నా అద్దె డిపాజిట్ వాపసు ఇవ్వడం లేదు",
  },
  {
    en: "What are my rights if I receive a land acquisition notice?",
    te: "భూసేకరణ నోటీసు వస్తే నా హక్కులు ఏమిటి?",
  },
];

export const uploadedDocuments: UploadedDocument[] = [
  {
    id: "d1",
    name: "Sale_Deed_Warangal.pdf",
    type: "pdf",
    docKind: "sale-deed",
    sizeKb: 2380,
    status: "analyzed",
    extractedFields: {
      "Document No.": "4521/2019",
      "Registered On": "14 Jun 2019",
      "Sub-Registrar Office": "Warangal Urban",
      Survey: "Sy. No. 212/A",
      Extent: "3.5 acres",
    },
    missingFields: ["Encumbrance Certificate", "Mutation Copy"],
    uploadedAt: "3 minutes ago",
  },
  {
    id: "d2",
    name: "Court_Notice_Scan.jpg",
    type: "image",
    docKind: "court-notice",
    sizeKb: 640,
    status: "analyzed",
    extractedFields: {
      Court: "Additional District Court, Nizamabad",
      "Case No.": "OS 145/2024",
      "Hearing Date": "12 Aug 2026",
      "Notice Type": "Summons",
    },
    missingFields: ["Vakalatnama"],
    uploadedAt: "1 hour ago",
  },
  {
    id: "d3",
    name: "Rental_Agreement_HYD.pdf",
    type: "pdf",
    docKind: "rental-agreement",
    sizeKb: 1120,
    status: "processing",
    uploadedAt: "Just now",
  },
];

export const caseFiles: CaseFile[] = [
  {
    id: "case1",
    issueType: "land",
    title: "Land boundary dispute — Warangal survey no. 212/A",
    titleTelugu: "భూమి సరిహద్దు వివాదం — వరంగల్ సర్వే నం. 212/A",
    readinessScore: 68,
    rights: [
      "Right to peaceful possession under the Specific Relief Act",
      "Right to request a boundary re-survey from the Revenue Department",
      "Right to file a civil suit for permanent injunction",
    ],
    evidence: [
      { name: "Sale deed (registered)", status: "collected" },
      { name: "Latest pattadar passbook", status: "collected" },
      { name: "Revenue re-survey report", status: "pending" },
      { name: "Photographs of disputed fence", status: "collected" },
    ],
    nextAction: "Apply for a boundary re-survey (RoR) at the Mandal Revenue Office",
    timeline: [
      { date: "14 Jun 2019", label: "Property registered", done: true },
      { date: "02 May 2026", label: "Neighbor built encroaching fence", done: true },
      { date: "20 May 2026", label: "Complaint filed with local Panchayat", done: true },
      { date: "Pending", label: "Boundary re-survey by Revenue Dept.", done: false },
      { date: "Pending", label: "Civil suit filing (if unresolved)", done: false },
    ],
    documents: 2,
  },
  {
    id: "case2",
    issueType: "rental",
    title: "Rental deposit recovery — Hyderabad",
    titleTelugu: "అద్దె డిపాజిట్ రికవరీ — హైదరాబాద్",
    readinessScore: 41,
    rights: [
      "Right to itemized deductions under the AP/TS Tenancy rules",
      "Right to demand refund within 30 days of vacating",
    ],
    evidence: [
      { name: "Signed rental agreement", status: "collected" },
      { name: "Move-out photographs", status: "pending" },
      { name: "WhatsApp chat with landlord", status: "collected" },
    ],
    nextAction: "Send a formal written demand notice to the landlord",
    timeline: [
      { date: "01 Jan 2025", label: "Tenancy started", done: true },
      { date: "10 Jul 2026", label: "Vacated the property", done: true },
      { date: "Pending", label: "Formal demand notice", done: false },
      { date: "Pending", label: "Rent Authority complaint", done: false },
    ],
    documents: 1,
  },
];

export const governmentServices: GovernmentService[] = [
  {
    id: "g1",
    name: "Police Station",
    nameTelugu: "పోలీస్ స్టేషన్",
    description: "File FIRs, report crimes, and request police verification.",
    category: "Law & Order",
    icon: "shield",
    address: "Nearest jurisdiction police station",
    hours: "24x7",
    contact: "100 / 112",
    onlineUrl: "https://tspolice.gov.in",
  },
  {
    id: "g2",
    name: "MeeSeva",
    nameTelugu: "మీసేవ",
    description: "Certificates, income proof, caste certificates & 300+ e-services.",
    category: "Citizen Services",
    icon: "landmark",
    address: "Nearest MeeSeva / e-Seva centre",
    hours: "9:30 AM – 6:00 PM",
    contact: "1100",
    onlineUrl: "https://meeseva.telangana.gov.in",
  },
  {
    id: "g3",
    name: "Revenue Office (Tahsildar)",
    nameTelugu: "రెవెన్యూ కార్యాలయం",
    description: "Land records, pattadar passbook, mutation, RoR corrections.",
    category: "Land & Revenue",
    icon: "scroll-text",
    address: "Mandal Revenue Office (MRO)",
    hours: "10:00 AM – 5:00 PM",
    contact: "Mandal helpline",
  },
  {
    id: "g4",
    name: "District Court",
    nameTelugu: "జిల్లా న్యాయస్థానం",
    description: "Civil & criminal case filing, hearing schedules, e-Courts services.",
    category: "Judiciary",
    icon: "gavel",
    address: "District headquarters",
    hours: "10:30 AM – 4:30 PM",
    contact: "e-Courts helpdesk",
    onlineUrl: "https://ecourts.gov.in",
  },
  {
    id: "g5",
    name: "Consumer Forum",
    nameTelugu: "వినియోగదారుల ఫోరం",
    description: "File complaints on defective goods, services, and unfair trade.",
    category: "Consumer Affairs",
    icon: "scale",
    address: "District Consumer Disputes Redressal Commission",
    hours: "10:30 AM – 5:00 PM",
    contact: "1800-11-4000",
    onlineUrl: "https://consumerhelpline.gov.in",
  },
  {
    id: "g6",
    name: "Cyber Crime Cell",
    nameTelugu: "సైబర్ క్రైమ్ సెల్",
    description: "Report online fraud, harassment, and digital financial crimes.",
    category: "Law & Order",
    icon: "shield-alert",
    address: "State Cyber Crime Coordination Centre",
    hours: "24x7 (online)",
    contact: "1930",
    onlineUrl: "https://cybercrime.gov.in",
  },
  {
    id: "g7",
    name: "Legal Aid Services Authority",
    nameTelugu: "న్యాయ సేవా సంస్థ",
    description: "Free legal aid, lawyer referrals, and Lok Adalat scheduling.",
    category: "Judiciary",
    icon: "handshake",
    address: "District Legal Services Authority (DLSA)",
    hours: "10:00 AM – 5:00 PM",
    contact: "15100",
    onlineUrl: "https://nalsa.gov.in",
  },
];

export const faqItems: FaqItem[] = [
  {
    question: "Is NyayaMitra a lawyer or a law firm?",
    questionTelugu: "న్యాయమిత్ర ఒక లాయరా లేదా లా ఫర్మా?",
    answer:
      "No. NyayaMitra is an AI legal guidance platform, not a lawyer. It helps you understand your rights and the right next steps in simple Telugu, but it does not replace advice from a licensed advocate for filing or arguing a case.",
    answerTelugu:
      "కాదు. న్యాయమిత్ర ఒక AI న్యాయ మార్గదర్శక వేదిక, లాయర్ కాదు. ఇది మీ హక్కులను, తదుపరి చర్యలను సులభమైన తెలుగులో అర్థం చేసుకోవడానికి సహాయపడుతుంది, కానీ లైసెన్స్ పొందిన న్యాయవాది సలహాకు ప్రత్యామ్నాయం కాదు.",
  },
  {
    question: "Which languages does the assistant support?",
    questionTelugu: "సహాయకుడు ఏ భాషలకు మద్దతు ఇస్తుంది?",
    answer:
      "Telugu is the primary language for both voice and text, with English available as a secondary option. The architecture is built to extend to other Indian languages over time.",
    answerTelugu:
      "వాయిస్ మరియు టెక్స్ట్ రెండింటికీ తెలుగు ప్రధాన భాష, ఇంగ్లీష్ ద్వితీయ ఎంపికగా అందుబాటులో ఉంది. ఇతర భారతీయ భాషలకు విస్తరించేలా నిర్మాణం రూపొందించబడింది.",
  },
  {
    question: "Is my uploaded document data safe?",
    questionTelugu: "నేను అప్‌లోడ్ చేసిన పత్రాలు సురక్షితమేనా?",
    answer:
      "Documents are analyzed to extract relevant legal details and are handled with encryption in transit and at rest. You can delete any document and its extracted data at any time from your dashboard.",
    answerTelugu:
      "పత్రాలను సంబంధిత న్యాయపరమైన వివరాలను వెలికితీయడానికి విశ్లేషిస్తారు మరియు రవాణాలో మరియు నిల్వలో ఎన్‌క్రిప్షన్‌తో నిర్వహిస్తారు. మీరు ఎప్పుడైనా మీ డాష్‌బోర్డ్ నుండి ఏదైనా పత్రాన్ని తొలగించవచ్చు.",
  },
  {
    question: "Can I use NyayaMitra without typing, only by voice?",
    questionTelugu: "టైప్ చేయకుండా, వాయిస్ ద్వారా మాత్రమే వాడవచ్చా?",
    answer:
      "Yes. The Voice Assistant lets you speak your issue naturally in Telugu and receive a spoken response, designed for users who are more comfortable speaking than typing.",
    answerTelugu:
      "అవును. వాయిస్ అసిస్టెంట్ మీ సమస్యను తెలుగులో సహజంగా మాట్లాడటానికి మరియు మాట్లాడే సమాధానం పొందడానికి అనుమతిస్తుంది.",
  },
];

export const testimonials: Testimonial[] = [
  {
    name: "Lakshmi Narayana",
    role: "Farmer",
    location: "Warangal",
    quote:
      "I finally understood what my land papers meant, in my own language, without paying for a consultation just to ask a question.",
    quoteTelugu:
      "నా భూమి పత్రాలు అంటే ఏమిటో నా సొంత భాషలో అర్థం చేసుకున్నాను, ప్రశ్న అడగడానికే డబ్బు కట్టకుండా.",
  },
  {
    name: "Ayesha Begum",
    role: "Homemaker",
    location: "Nizamabad",
    quote:
      "The voice assistant guided me step by step on filing a consumer complaint. I didn't have to read a single English form.",
    quoteTelugu:
      "వినియోగదారుల ఫిర్యాదు నమోదు చేయడంలో వాయిస్ అసిస్టెంట్ నన్ను దశలవారీగా నడిపించింది.",
  },
  {
    name: "Ravi Teja",
    role: "College Student",
    location: "Vijayawada",
    quote:
      "Uploading my rental agreement and getting a plain-language summary of my deposit rights took less than two minutes.",
    quoteTelugu:
      "నా అద్దె ఒప్పందాన్ని అప్‌లోడ్ చేసి, డిపాజిట్ హక్కుల సారాంశం పొందడానికి రెండు నిమిషాల కంటే తక్కువ సమయం పట్టింది.",
  },
];

export const stats = [
  { value: "75M+", label: "Telugu Speakers Reached", labelTelugu: "తెలుగు మాట్లాడేవారు" },
  { value: "24×7", label: "AI Guidance", labelTelugu: "AI మార్గదర్శకత్వం" },
  { value: "11", label: "Legal Categories", labelTelugu: "న్యాయ విభాగాలు" },
  { value: "Voice", label: "First Experience", labelTelugu: "వాయిస్ ఫస్ట్" },
];
