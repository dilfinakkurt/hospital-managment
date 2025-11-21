"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { initialPatients } from "@/lib/data";
import { Plus, Search, User } from "lucide-react";

export default function PatientsPage() {
    const [searchTerm, setSearchTerm] = useState("");
    const [patients] = useState(initialPatients);

    const filteredPatients = patients.filter((patient) =>
        patient.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight text-slate-900">Patients</h2>
                    <p className="text-slate-500">Manage patient records and history.</p>
                </div>
                <Link href="/patients/new">
                    <Button>
                        <Plus className="mr-2 h-4 w-4" /> Add Patient
                    </Button>
                </Link>
            </div>

            <div className="flex items-center space-x-2">
                <div className="relative flex-1 max-w-sm">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-500" />
                    <Input
                        placeholder="Search patients..."
                        className="pl-9"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {filteredPatients.map((patient) => (
                    <Card key={patient.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                        <CardHeader className="flex flex-row items-center space-y-0 pb-2 bg-slate-50/50">
                            <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold mr-4">
                                {patient.name.charAt(0)}
                            </div>
                            <div>
                                <CardTitle className="text-base font-bold text-slate-900">{patient.name}</CardTitle>
                                <p className="text-xs text-slate-500">{patient.gender}, {new Date().getFullYear() - new Date(patient.dateOfBirth).getFullYear()} years</p>
                            </div>
                        </CardHeader>
                        <CardContent className="pt-4 space-y-2 text-sm">
                            <div className="flex items-center text-slate-600">
                                <span className="font-medium w-20">Phone:</span>
                                <span>{patient.phone}</span>
                            </div>
                            <div className="flex items-center text-slate-600">
                                <span className="font-medium w-20">History:</span>
                                <span className="truncate">{patient.medicalHistory || "None"}</span>
                            </div>
                            <div className="pt-2">
                                <Button variant="outline" size="sm" className="w-full">View Details</Button>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}
