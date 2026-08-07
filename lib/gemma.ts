/**
 * Gemma API integration layer — Enhanced Legal & IPC Case Study Analyzer.
 *
 * This module isolates calls to the Gemma inference backend.
 * It provides structured IPC analysis, legal section identification, case study evaluation,
 * required evidence checklist, and actionable next steps.
 */

export interface GemmaRequest {
  prompt: string;
  language: "te" | "en";
  history?: { role: "user" | "assistant"; content: string }[];
}

export interface GemmaResponse {
  text: string;
  category?: string;
  ipcSections?: string[];
}

const MOCK_LATENCY_MS = 550;

/**
 * Non-streaming call to Gemma backend.
 */
export async function askGemma(request: GemmaRequest): Promise<GemmaResponse> {
  await new Promise((r) => setTimeout(r, MOCK_LATENCY_MS));
  return {
    text: buildIpcAnalysisReply(request),
  };
}

/**
 * Streaming call used by the chat UI.
 */
export async function* streamGemma(
  request: GemmaRequest
): AsyncGenerator<string> {
  const full = buildIpcAnalysisReply(request);
  const chunks = full.split(" ");
  for (const chunk of chunks) {
    await new Promise((r) => setTimeout(r, 25));
    yield chunk + " ";
  }
}

function buildIpcAnalysisReply(request: GemmaRequest): string {
  const isTelugu = request.language === "te";
  const promptLower = request.prompt.toLowerCase();

  // Pattern matching for realistic IPC legal case study analysis
  let ipcDetails = "";
  let analysis = "";

  if (promptLower.includes("cheat") || promptLower.includes("fraud") || promptLower.includes("money") || promptLower.includes("మోసం")) {
    if (isTelugu) {
      ipcDetails = `📌 **వర్తించే భారతీయ శిక్షా స్మృతి (IPC) సెక్షన్లు:**
- **IPC సెక్షన్ 420 (చేటింగ్ & ఆస్తిని అప్పగించమని ప్రేరేపించడం):** ఎవరైనా ఉద్దేశపూర్వకంగా మోసం చేసి, ఆస్తిని పొందడానికి ప్రయత్నించినప్పుడు వర్తిస్తుంది. శిక్ష: 7 సంవత్సరాల వరకు జైలు శిక్ష మరియు జరిమానా.
- **IPC సెక్షన్ 406 (నేరపూరిత విశ్వాసఘాతుకం / Criminal Breach of Trust):** అప్పగించిన డబ్బు లేదా ఆస్తిని దుర్వినియోగం చేసినప్పుడు.`;
      analysis = `🔍 **కేసు విశ్లేషణ (Case Study Analysis):**
మీరు పేర్కొన్న మోసం/ఆర్థిక వివాదం ప్రాథమికంగా IPC 420 & 406 పరిధిలోకి వస్తుంది. యజమాని లేదా అవతలి వ్యక్తి మోసపూరిత ఉద్దేశంతో వ్యవహరించినట్లు ప్రాథమిక సాక్ష్యాధారాలు అవసరం.

📋 **అవసరమైన సాక్ష్యాధారాలు (Required Evidence):**
1. ఆర్థిక లావాదేవీల రశీదులు లేదా బ్యాంక్ స్టేట్‌మెంట్లు.
2. WhatsApp చాట్‌లు, ఇమెయిల్‌లు లేదా రాతపూర్వక ఒప్పందాలు.
3. ప్రత్యక్ష సాక్షుల ప్రకటనలు.

⚖️ **తదుపరి న్యాయపరమైన చర్యలు (Actionable Steps):**
1. పరిధిలోని పోలీస్ స్టేషన్‌లో ఎఫ్‌ఐఆర్ (FIR) నమోదుకు రాతపూర్వక ఫిర్యాదు ఇవ్వండి.
2. పోలీసులు చర్య తీసుకోకపోతే, క్రిమినల్ ప్రొసీజర్ కోడ్ (CrPC) 156(3) ప్రకారం మేజిస్ట్రేట్ కోర్టును సంప్రదించవచ్చు.`;
    } else {
      ipcDetails = `📌 **Applicable Indian Penal Code (IPC) Sections:**
- **IPC Section 420 (Cheating and dishonestly inducing delivery of property):** Applies when someone intentionally deceives another to gain money or property. Punishment: Up to 7 years imprisonment + fine.
- **IPC Section 406 (Punishment for Criminal Breach of Trust):** Applies when entrusted property or money is dishonestly misappropriated.`;
      analysis = `🔍 **Case Study Analysis:**
The dispute/fraud outlined falls primarily under IPC Sections 420 and 406. To establish a strong case, proving fraudulent intent at the time of agreement or transaction is crucial.

📋 **Required Evidence:**
1. Bank statements, payment receipts, or UPI transaction history.
2. Written communication (WhatsApp messages, Emails, Agreements).
3. Statements of witnesses present during agreement.

⚖️ **Recommended Next Steps:**
1. File a formal written complaint for FIR registration at the local Police Station or Cyber Crime Cell.
2. If police delay action, approach the Judicial Magistrate under Section 156(3) CrPC.`;
    }
  } else if (promptLower.includes("land") || promptLower.includes("fence") || promptLower.includes("property") || promptLower.includes("భూమి") || promptLower.includes("సరిహద్దు")) {
    if (isTelugu) {
      ipcDetails = `📌 **వర్తించే భారతీయ శిక్షా స్మృతి (IPC) సెక్షన్లు:**
- **IPC సెక్షన్ 441 & 447 (నేరపూరిత అక్రమ ప్రవేశం / Criminal Trespass):** ఇతరుల ఆస్తిలోకి లేదా భూమిలోకి అక్రమంగా ప్రవేశించి ఆక్రమించడం. శిక్ష: 3 నెలల జైలు లేదా జరిమానా.
- **IPC సెక్షన్ 425 & 427 (నష్టం కలిగించడం / Mischief causing damage):** సరిహద్దు గట్లు లేదా కంచెను తొలగించి నష్టం కలిగించడం.`;
      analysis = `🔍 **కేసు విశ్లేషణ (Case Study Analysis):**
భూమి సరిహద్దు ఆక్రమణ మరియు ఆస్తి నష్టం క్రిమినల్ ట్రెస్పాస్ క్రిందికి వస్తాయి. సివిల్ కోర్టు దావా లేదా రెవెన్యూ రీ-సర్వే ద్వారా దీనిని వేగంగా పరిష్కరించవచ్చు.

📋 **అవసరమైన సాక్ష్యాధారాలు (Required Evidence):**
1. నమోదు చేయబడిన సేల్ డీడ్ (Sale Deed) మరియు పట్టాదార్ పాస్‌బుక్.
2. సరిహద్దుల లొకేషన్ ఫోటోగ్రాఫ్‌లు & వీడియోలు.
3. మండల రెవెన్యూ అధికారి (MRO) సర్వే రిపోర్ట్.

⚖️ **తదుపరి న్యాయపరమైన చర్యలు (Actionable Steps):**
1. మీ మండల రెవెన్యూ కార్యాలయంలో (MRO) రీ-సర్వే కోసం దరఖాస్తు చేయండి.
2. స్థానిక పోలీస్ స్టేషన్‌లో IPC 447 కింద కంప్లైంట్ ఇవ్వండి.`;
    } else {
      ipcDetails = `📌 **Applicable Indian Penal Code (IPC) Sections:**
- **IPC Section 441 & 447 (Criminal Trespass):** Unlawful entry into or encroachment upon another's land/property.
- **IPC Section 425 & 427 (Mischief causing damage):** Destroying fences, boundary markers, or property causing loss.`;
      analysis = `🔍 **Case Study Analysis:**
Boundary encroachments constitute Criminal Trespass under IPC 447 along with civil property rights violation under the Specific Relief Act.

📋 **Required Evidence:**
1. Registered Sale Deed and Land Revenue/Pattadar Passbook.
2. Photographs/Videos of the encroached area and fence.
3. Revenue Department Survey & Boundary Measurement Report.

⚖️ **Recommended Next Steps:**
1. Apply for an official boundary re-survey with the Tahsildar/MRO.
2. Issue a legal notice to the neighbor and file a Police Complaint under IPC 447.`;
    }
  } else {
    if (isTelugu) {
      ipcDetails = `📌 **సాధారణ IPC చట్టపరమైన మార్గదర్శకత్వం:**
ఈ రకమైన సమస్యలను విశ్లేషించడానికి **భారతీయ శిక్షా స్మృతి (IPC)** లోని ప్రాథమిక నేరములు మరియు వాటి సెక్షన్లు (ఉదాహరణకు: IPC 323 - గాయపరచడం, IPC 504 - శాంతికి భంగం కలిగించడం, IPC 506 - బెదిరింపులు) వర్తిస్తాయి.`;
      analysis = `🔍 **కేసు విశ్లేషణ (Case Study Analysis):**
అందించిన సమాచారం ఆధారంగా, ఈ కేసు విశ్లేషణలో కింది అంశాలు కీలకం:

📋 **అవసరమైన పత్రాలు & సాక్ష్యాలు:**
- సంఘటనకు సంబంధించిన రాతపూర్వక వివరాలు & ఆధారాలు.
- ప్రత్యక్ష సాక్షుల ఐడెంటిటీ మరియు వివరాలు.

⚖️ **సలహా:**
సరియైన IPC సెక్షన్లను నిర్ధారించడానికి మరియు తగిన FIR ఎంట్రీ చేయడానికి స్థానిక ఉచిత న్యాయ సేవా సంస్థ (DLSA) లేదా లాయర్‌ను సంప్రదించండి.`;
    } else {
      ipcDetails = `📌 **General IPC Legal Framework Guidance:**
For general disputes, relevant **Indian Penal Code (IPC)** provisions (such as IPC Section 323 for hurt, IPC Section 504 for intentional insult, or IPC Section 506 for criminal intimidation) may apply based on the specific facts.`;
      analysis = `🔍 **Case Study Analysis:**
Based on the details provided:

📋 **Required Documents & Evidence:**
- Documented timeline of events with supporting evidence.
- Eyewitness statements or official documentation.

⚖️ **Recommendation:**
To verify exact IPC section applicability and file an effective petition/FIR, consult with the Legal Aid Services Authority (DLSA) or a licensed advocate.`;
    }
  }

  return `${ipcDetails}\n\n${analysis}\n\n⚠️ *${
    isTelugu
      ? "గమనిక: ఇది AI ఆధారిత సాధారణ న్యాయ అవగాహన మాత్రమే. చట్టపరమైన ప్రాతినిధ్యం కోసం న్యాయవాదిని సంప్రదించండి."
      : "Disclaimer: This is AI-generated general legal guidance, not formal legal counsel."
  }*`;
}
