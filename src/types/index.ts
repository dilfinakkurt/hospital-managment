export interface Patient {
  id: string;
  name: string;
  dateOfBirth: string;
  gender: 'Male' | 'Female' | 'Other';
  phone: string;
  address: string;
  medicalHistory?: string;
}

export interface Doctor {
  id: string;
  name: string;
  specialization: string;
  image?: string;
}

export interface Appointment {
  id: string;
  patientId: string;
  doctorId: string;
  date: string;
  status: 'Scheduled' | 'Completed' | 'Cancelled';
  reason: string;
}
