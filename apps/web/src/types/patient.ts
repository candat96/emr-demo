// ============================================================
// Patient Administration — Full Type Definitions
// Module 01: Quan ly Benh nhan
// ============================================================

export type Gender = 'male' | 'female' | 'other';

export type PatientStatus = 'active' | 'inactive' | 'deceased';

export type BloodType = 'A+' | 'A-' | 'B+' | 'B-' | 'AB+' | 'AB-' | 'O+' | 'O-';

export type AllergySeverity = 'mild' | 'moderate' | 'severe' | 'life_threatening';

export type AllergyType =
  | 'drug'
  | 'food'
  | 'chemical'
  | 'environment'
  | 'latex'
  | 'other';

export type AllergyStatus = 'active' | 'inactive' | 'confirmed' | 'unconfirmed';

export type MedicalHistoryStatus =
  | 'active_treatment'
  | 'resolved'
  | 'chronic'
  | 'unknown';

export type MaritalStatus =
  | 'single'
  | 'married'
  | 'divorced'
  | 'widowed'
  | 'unknown';

export type InsuranceStatus = 'active' | 'expired' | 'expiring_soon' | 'unverified';

export type RelationshipType =
  | 'parent'
  | 'spouse'
  | 'child'
  | 'sibling'
  | 'grandparent'
  | 'relative'
  | 'friend'
  | 'other';

// ============================================================
// Address
// ============================================================

export interface Province {
  code: string;
  name: string;
}

export interface District {
  code: string;
  name: string;
  provinceCode: string;
}

export interface Ward {
  code: string;
  name: string;
  districtCode: string;
}

export interface Address {
  streetAddress: string;
  wardCode: string;
  wardName: string;
  districtCode: string;
  districtName: string;
  provinceCode: string;
  provinceName: string;
  fullAddress: string;
}

// ============================================================
// Emergency Contact
// ============================================================

export interface EmergencyContact {
  id: string;
  fullName: string;
  relationship: RelationshipType;
  relationshipLabel: string;
  phone: string;
  address?: string;
  priority: number;
}

// ============================================================
// Insurance
// ============================================================

export interface Insurance {
  id: string;
  cardNumber: string;
  registeredHospitalCode: string;
  registeredHospitalName: string;
  effectiveDate: string;
  expiryDate: string;
  copayRate: number;
  status: InsuranceStatus;
  isPrimary: boolean;
  type: 'bhyt' | 'private';
  providerName?: string;
}

// ============================================================
// Allergy
// ============================================================

export interface Allergy {
  id: string;
  substance: string;
  type: AllergyType;
  typeLabel: string;
  severity: AllergySeverity;
  severityLabel: string;
  status: AllergyStatus;
  statusLabel: string;
  reaction: string;
  onsetDate?: string;
  notes?: string;
}

// ============================================================
// Medical History
// ============================================================

export interface MedicalHistory {
  id: string;
  diseaseName: string;
  icdCode?: string;
  diagnosedDate?: string;
  status: MedicalHistoryStatus;
  statusLabel: string;
  treatmentFacility?: string;
  notes?: string;
}

// ============================================================
// Encounter (visit) — lightweight for history display
// ============================================================

export interface EncounterHistory {
  id: string;
  encounterDate: string;
  department: string;
  doctor: string;
  chiefComplaint: string;
  diagnosis: string;
  icdCode?: string;
  status: 'completed' | 'in_progress' | 'cancelled';
  statusLabel: string;
  encounterType: 'outpatient' | 'inpatient' | 'emergency';
  encounterTypeLabel: string;
}

// ============================================================
// Patient
// ============================================================

export interface Patient {
  id: string;
  mrn: string;
  lastName: string;
  firstName: string;
  fullName: string;
  dateOfBirth: string;
  gender: Gender;
  genderLabel: string;
  nationalId?: string;
  phone: string;
  email?: string;
  bloodType?: BloodType;
  ethnicity?: string;
  nationality: string;
  occupation?: string;
  maritalStatus?: MaritalStatus;
  maritalStatusLabel?: string;
  address?: Address;
  emergencyContacts: EmergencyContact[];
  insurance: Insurance[];
  allergies: Allergy[];
  medicalHistory: MedicalHistory[];
  encounterHistory: EncounterHistory[];
  status: PatientStatus;
  statusLabel: string;
  photoUrl?: string;
  tags?: string[];
  totalEncounters: number;
  lastVisitDate?: string;
  createdAt: string;
  updatedAt: string;
}

// ============================================================
// List / Search Params
// ============================================================

export interface PatientListParams {
  page: number;
  pageSize: number;
  search?: string;
  gender?: Gender;
  status?: PatientStatus;
  hasInsurance?: boolean;
  hasAllergy?: boolean;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export interface PatientListResponse {
  data: Patient[];
  total: number;
  page: number;
  pageSize: number;
}

// ============================================================
// Form Input Types
// ============================================================

export interface PatientFormInput {
  lastName: string;
  firstName: string;
  dateOfBirth: string;
  gender: Gender;
  nationalId?: string;
  phone: string;
  email?: string;
  bloodType?: BloodType;
  ethnicity?: string;
  nationality: string;
  occupation?: string;
  maritalStatus?: MaritalStatus;
  address: {
    streetAddress: string;
    provinceCode: string;
    districtCode: string;
    wardCode: string;
  };
  insuranceCardNumber?: string;
  insuranceRegisteredHospitalCode?: string;
  insuranceRegisteredHospitalName?: string;
  insuranceEffectiveDate?: string;
  insuranceExpiryDate?: string;
  insuranceCopayRate?: number;
  allergies: Array<{
    substance: string;
    type: AllergyType;
    severity: AllergySeverity;
    reaction: string;
  }>;
  medicalHistory: Array<{
    diseaseName: string;
    icdCode?: string;
    diagnosedDate?: string;
    status: MedicalHistoryStatus;
    notes?: string;
  }>;
}
