export interface Dossier {
  id: string;
  applicant_name: string;
  country: string;
  status: "pending" | "approved" | "rejected";
  passport_number: string;
  submitted_at: string;
}

export interface VisaFile {
  id: number;
  file_name: string;
  url: string;
  mime_type: string;
  size: number;
}