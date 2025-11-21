"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { initialAppointments, initialDoctors, initialPatients } from "@/lib/data";
import { Plus, Calendar, Clock, CheckCircle, XCircle } from "lucide-react";

export default function AppointmentsPage() {
    const [appointments] = useState(initialAppointments);

    const getPatientName = (id: string) => initialPatients.find(p => p.id === id)?.name || "Unknown";
    const getDoctorName = (id: string) => initialDoctors.find(d => d.id === id)?.name || "Unknown";

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'Scheduled': return 'text-blue-600 bg-blue-50';
            case 'Completed': return 'text-emerald-600 bg-emerald-50';
            case 'Cancelled': return 'text-red-600 bg-red-50';
            default: return 'text-slate-600 bg-slate-50';
        }
    };

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight text-slate-900">Appointments</h2>
                    <p className="text-slate-500">Schedule and manage patient appointments.</p>
                </div>
                <Button>
                    <Plus className="mr-2 h-4 w-4" /> New Appointment
                </Button>
            </div>

            <div className="space-y-4">
                {appointments.map((appointment) => (
                    <Card key={appointment.id} className="hover:shadow-md transition-shadow">
                        <CardContent className="p-6 flex items-center justify-between">
                            <div className="flex items-center space-x-4">
                                <div className="h-12 w-12 rounded-lg bg-purple-100 flex items-center justify-center text-purple-600">
                                    <Calendar className="h-6 w-6" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-slate-900">{getPatientName(appointment.patientId)}</h3>
                                    <p className="text-sm text-slate-500">with {getDoctorName(appointment.doctorId)}</p>
                                </div>
                            </div>

                            <div className="flex items-center space-x-8">
                                <div className="flex items-center text-slate-600">
                                    <Clock className="mr-2 h-4 w-4" />
                                    <span className="text-sm">{new Date(appointment.date).toLocaleString()}</span>
                                </div>
                                <div className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(appointment.status)}`}>
                                    {appointment.status}
                                </div>
                            </div>

                            <div className="flex space-x-2">
                                <Button variant="ghost" size="sm" className="text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50">
                                    <CheckCircle className="h-4 w-4" />
                                </Button>
                                <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700 hover:bg-red-50">
                                    <XCircle className="h-4 w-4" />
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}
