export type UserRole = "visiteur" | "proprietaire" | "reparateur" | "admin";

export type RequestStatus = "BROUILLON" | "SOUMISE" | "DEVIS_RECUS" | "PLANIFIEE" | "ANNULEE";

export type QuoteStatus = "EN_ATTENTE" | "ACCEPTE" | "REFUSE" | "RETIRE" | "EXPIRE";

export interface Category {
  id: string;
  name: string;
}

export interface User {
  userid: string;
  email: string;
  mdp: string;
  nom: string;
  role: UserRole;
  isActive: boolean;
}

export interface RepairerProfile {
  repaireId: string;
  presentation: string;
  categoryIds: string[];
  serviceArea: string;
  availability: string;
  isVerified: boolean;
}

export interface RepairRequest {
  userId: string;
  proprietaireId: string;
  categoryId: string;
  titre: string;
  description: string;
  location: string;
  availability: string;
  status: RequestStatus;
  acceptedQuoteId?: string;
}

export interface Quote {
  id: string;
  requestId: string;
  repairerId: string;
  Devis: string;
  Prix: number;
  Duree: string;
  validUntil: string;
  status: QuoteStatus;
}