export type Language = "te" | "en";

export type LegalCategory =
  | "land"
  | "property"
  | "consumer"
  | "cyber-crime"
  | "employment"
  | "family"
  | "rental"
  | "traffic"
  | "womens-rights"
  | "govt-schemes"
  | "police-complaint";

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
  streaming?: boolean;
}

export interface Conversation {
  id: string;
  title: string;
  titleTelugu: string;
  category: LegalCategory;
  updatedAt: string;
  preview: string;
}

export interface UploadedDocument {
  id: string;
  name: string;
  type: "pdf" | "image";
  docKind:
    | "court-notice"
    | "sale-deed"
    | "land-record"
    | "rental-agreement"
    | "fir"
    | "other";
  sizeKb: number;
  status: "processing" | "analyzed" | "error";
  extractedFields?: Record<string, string>;
  missingFields?: string[];
  uploadedAt: string;
}

export interface GovernmentService {
  id: string;
  name: string;
  nameTelugu: string;
  description: string;
  category: string;
  icon: string;
  address: string;
  hours: string;
  contact: string;
  onlineUrl?: string;
}

export interface CaseFile {
  id: string;
  issueType: LegalCategory;
  title: string;
  titleTelugu: string;
  readinessScore: number;
  rights: string[];
  evidence: { name: string; status: "collected" | "pending" }[];
  nextAction: string;
  timeline: { date: string; label: string; done: boolean }[];
  documents: number;
}

export interface FaqItem {
  question: string;
  questionTelugu: string;
  answer: string;
  answerTelugu: string;
}

export interface Testimonial {
  name: string;
  role: string;
  location: string;
  quote: string;
  quoteTelugu: string;
}
