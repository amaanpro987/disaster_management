import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BarChart, FileText, Shield, AlertTriangle, Settings } from 'lucide-react';

const navItems = [
    { name: 'Overview', icon: BarChart },
    { name: 'Drill Reports', icon: FileText },
    { name: 'Safety Score', icon: Shield },
    { name: 'Alerts', icon: AlertTriangle },
    { name: 'Reports', icon: Settings },
];

export default function AdminSidebar({ activePage, setActivePage }) {
    return (
        <Card className="p-4 border-0 shadow-lg">
            <CardContent className="p-2">
                <nav className="flex flex-col gap-2">
                    {navItems.map(item => (
                        <Button
                            key={item.name}
                            variant={activePage === item.name ? 'default' : 'ghost'}
                            className="justify-start gap-3 h-12 text-md"
                            onClick={() => setActivePage(item.name)}
                        >
                            <item.icon className="w-5 h-5" />
                            {item.name}
                        </Button>
                    ))}
                </nav>
            </CardContent>
        </Card>
    );
}