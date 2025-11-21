import { Patient, Doctor, Appointment } from "@/types";

export const initialPatients: Patient[] = [
    {
        id: "1",
        name: "John Doe",
        dateOfBirth: "1985-05-15",
        gender: "Male",
        phone: "555-0101",
        address: "123 Main St, Springfield",
        medicalHistory: "Hypertension",
    },
    {
        id: "2",
        name: "Jane Smith",
        dateOfBirth: "1990-08-22",
        gender: "Female",
        phone: "555-0102",
        address: "456 Oak Ave, Springfield",
        medicalHistory: "None",
    },
];

export const initialDoctors: Doctor[] = [
    {
        id: "1",
        name: "Dr. Sarah Wilson",
        specialization: "Cardiology",
    },
    {
        id: "2",
        name: "Dr. Michael Chen",
        specialization: "Pediatrics",
    },
    {
        id: "3",
        name: "Dr. Emily Brown",
        specialization: "Neurology",
    },
];

export const initialAppointments: Appointment[] = [
    {
        id: "1",
        patientId: "1",
        doctorId: "1",
        date: "2023-10-25T10:00:00",
        status: "Scheduled",
        reason: "Regular checkup",
    },
];
