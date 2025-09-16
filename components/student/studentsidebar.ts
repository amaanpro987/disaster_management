import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BookOpen, BarChart, Shield, Award, Eye } from 'lucide-react';

const navItems = [
    { name: 'Modules', icon: BookOpen, color: 'from-blue-500 to-blue-600' },
    { name: 'Leaderboard', icon: BarChart, color: 'from-green-500 to-green-600' },
    { name: 'Progress', icon: Award, color: 'from-purple-500 to-purple-600' },
    { name: 'AR Safety', icon: Eye, color: 'from-orange-500 to-orange-600' },
    { name: 'Virtual Drills', icon: Shield, color: 'from-red-500 to-red-600' },
];

export default function StudentSidebar({ activePage, setActivePage }) {
    return (
        <Card className="border-0 shadow-2xl rounded-3xl bg-white/80 backdrop-blur-sm">
            <CardContent className="p-6">
                <nav className="flex flex-col gap-3">
                    {navItems.map(item => (
                        <Button
                            key={item.name}
                            variant={activePage === item.name ? 'default' : 'ghost'}
                            className={`justify-start gap-4 h-14 text-lg font-semibold rounded-2xl transition-all duration-300 ${
                                activePage === item.name 
                                    ? `bg-gradient-to-r ${item.color} text-white shadow-xl hover:shadow-2xl transform scale-105`
                                    : 'hover:bg-gray-100 hover:shadow-lg transform hover:scale-105'
                            }`}
                            onClick={() => setActivePage(item.name)}
                        >
                            <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${
                                activePage === item.name ? 'bg-white/20' : 'bg-gray-100'
                            }`}>
                                <item.icon className={`w-5 h-5 ${
                                    activePage === item.name ? 'text-white' : 'text-gray-600'
                                }`} />
                            </div>
                            {item.name}
                        </Button>
                    ))}
                </nav>
            </CardContent>
        </Card>
    );
}