"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { initialDoctors } from "@/lib/data";
import { Plus, Stethoscope } from "lucide-react";

export default function DoctorsPage() {
    const [doctors] = useState(initialDoctors);

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight text-slate-900">Doctors</h2>
                    <p className="text-slate-500">Manage medical staff and specializations.</p>
                </div>
                <Button>
                    <Plus className="mr-2 h-4 w-4" /> Add Doctor
                </Button>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {doctors.map((doctor) => (
                    <Card key={doctor.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                        <CardHeader className="flex flex-row items-center space-y-0 pb-2 bg-slate-50/50">
                            <div className="h-12 w-12 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 font-bold mr-4">
                                <Stethoscope className="h-6 w-6" />
                            </div>
                            <div>
                                <CardTitle className="text-lg font-bold text-slate-900">{doctor.name}</CardTitle>
                                <p className="text-sm text-emerald-600 font-medium">{doctor.specialization}</p>
                            </div>
                        </CardHeader>
                        <CardContent className="pt-4">
                            <div className="flex justify-between items-center text-sm text-slate-500">
                                <span>ID: {doctor.id}</span>
                                <Button variant="ghost" size="sm">View Profile</Button>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}
