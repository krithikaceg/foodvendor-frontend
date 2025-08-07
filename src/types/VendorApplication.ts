export interface VendorApplication {
  id: number;
  applicant_name: string;
  facility_type: string;
  status: string;
  address: string;
  latitude: number;
  longitude: number;
  approved: string | null;
  expiration_date: string | null;
}

export interface ApiResponse {
  message?: string;
}
