import React, { useState, useEffect } from "react";
import { Alert, EmergencyContact } from "@/entities/all";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Phone, AlertTriangle, ShieldCheck, MapPin, Clock } from "lucide-react";
import AlertsPanel from "../components/student/AlertsPanel";

const quickSafetyTips = [
    { disaster: "Earthquake", instruction: "Drop, Cover, and Hold On.", icon: <ShieldCheck/> },
    { disaster: "Flood", instruction: "Move to higher ground immediately.", icon: <ShieldCheck/> },
    { disaster: "Fire", instruction: "Get out, stay out, and call for help.", icon: <ShieldCheck/> },
    { disaster: "Cyclone", instruction: "Stay indoors and away from windows.", icon: <ShieldCheck/> },
];

export default function EmergencyResponse() {
    const [alerts, setAlerts] = useState([]);
    const [contacts, setContacts] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            setIsLoading(true);
            const [alertData, contactData] = await Promise.all([
                Alert.filter({ active: true }, '-created_date', 5),
                EmergencyContact.list()
            ]);
            setAlerts(alertData);
            setContacts(contactData);
            setIsLoading(false);
        };
        fetchData();
    }, []);

    return (
        <div className="p-4 md:p-8 bg-red-50 min-h-screen">
            <div className="max-w-7xl mx-auto">
                <div className="mb-8 text-center">
                    <h1 className="text-4xl font-bold text-red-800 flex items-center justify-center gap-3">
                        <AlertTriangle className="w-10 h-10"/>
                        Emergency Response Hub
                    </h1>
                    <p className="text-red-700 mt-2">Live alerts and critical safety information.</p>
                </div>

                <div className="grid lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2 space-y-6">
                        {/* Live Alerts */}
                        <Card className="border-red-200">
                             <CardHeader>
                                <CardTitle className="text-2xl text-red-800 flex items-center gap-2"><AlertTriangle/> Live Alerts</CardTitle>
                             </CardHeader>
                            <CardContent>
                                {isLoading ? <p>Loading alerts...</p> : <AlertsPanel alerts={alerts} />}
                            </CardContent>
                        </Card>
                        
                        {/* Quick Safety Tips */}
                        <Card className="border-blue-200">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2 text-blue-800"><ShieldCheck/> Quick Safety Tips</CardTitle>
                            </CardHeader>
                            <CardContent className="grid md:grid-cols-2 gap-4">
                                {quickSafetyTips.map(tip => (
                                    <div key={tip.disaster} className="p-4 bg-blue-50 rounded-lg">
                                        <div className="font-bold text-blue-900 flex items-center gap-2">{tip.icon} {tip.disaster}</div>
                                        <p className="text-blue-800">{tip.instruction}</p>
                                    </div>
                                ))}
                            </CardContent>
                        </Card>
                    </div>
                    
                    {/* Emergency Contacts */}
                    <Card className="border-gray-300">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2"><Phone/> Emergency Contacts</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                            {isLoading ? <p>Loading contacts...</p> : contacts.map(contact => (
                                <div key={contact.id} className="flex justify-between items-center p-3 bg-gray-100 rounded-lg">
                                    <div>
                                        <p className="font-semibold">{contact.name}</p>
                                        <p className="text-sm text-gray-500">{contact.service_type.replace('_', ' ')}</p>
                                    </div>
                                    <Button size="sm" asChild>
                                        <a href={`tel:${contact.phone}`}>
                                            <Phone className="w-3 h-3 mr-2"/>
                                            Call
                                        </a>
                                    </Button>
                                </div>
                            ))}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}