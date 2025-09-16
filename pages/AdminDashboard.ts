import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Users,
  AlertTriangle,
  BarChart,
  PieChart,
  FileText,
  Shield,
  Phone,
} from "lucide-react";
import { Bar, BarChart as RechartsBarChart, Pie, PieChart as RechartsPieChart, ResponsiveContainer, XAxis, YAxis, Tooltip, Cell } from 'recharts';
import AdminSidebar from "../components/admin/AdminSidebar";

const drillData = [
  { name: 'Participated', value: 400, fill: '#43A047'},
  { name: 'Not Participated', value: 100, fill: '#EFC3CA' },
];

const preparednessData = [
  { name: 'Grade 6', score: 75, fill: '#1E88E5' },
  { name: 'Grade 7', score: 85, fill: '#1E88E5' },
  { name: 'Grade 8', score: 60, fill: '#EFC3CA' },
  { name: 'Grade 9', score: 90, fill: '#1E88E5' },
  { name: 'Grade 10', score: 82, fill: '#43A047' },
];

const emergencyContacts = [
    { name: "National Emergency", number: "112" },
    { name: "Fire Department", number: "101" },
    { name: "Police", number: "100" },
    { name: "Medical", number: "102" }
];

export default function AdminDashboard() {
  const [activePage, setActivePage] = useState('Overview');

  const renderContent = () => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="lg:col-span-2 border-0 shadow-lg">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><BarChart className="w-5 h-5 text-blue-600"/> Preparedness Score by Grade</CardTitle>
                </CardHeader>
                <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                        <RechartsBarChart data={preparednessData}>
                            <XAxis dataKey="name" />
                            <YAxis />
                            <Tooltip />
                            <Bar dataKey="score" />
                        </RechartsBarChart>
                    </ResponsiveContainer>
                </CardContent>
            </Card>

            <Card className="border-0 shadow-lg" style={{backgroundColor: '#EFC3CA11'}}>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><PieChart className="w-5 h-5 text-green-600"/> Drill Participation Rate</CardTitle>
                </CardHeader>
                <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                        <RechartsPieChart>
                            <Pie data={drillData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                                {drillData.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.fill} />)}
                            </Pie>
                            <Tooltip />
                        </RechartsPieChart>
                    </ResponsiveContainer>
                </CardContent>
            </Card>

            <Card className="lg:col-span-3 bg-red-50 border-red-200 shadow-lg">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-red-800"><AlertTriangle className="w-5 h-5"/> Emergency Actions</CardTitle>
                </CardHeader>
                <CardContent className="flex items-center justify-between">
                    <p className="text-red-700">Push a critical alert to all students and staff immediately.</p>
                    <Button className="bg-red-600 hover:bg-red-700 text-white font-bold animate-pulse shadow-lg">
                        <AlertTriangle className="w-4 h-4 mr-2"/>
                        Send Red Alert
                    </Button>
                </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><Phone className="w-5 h-5 text-blue-600"/> Quick Emergency Contacts</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                    {emergencyContacts.map(contact => (
                        <div key={contact.name} className="flex justify-between items-center p-3 rounded-lg transition-all duration-300 hover:scale-102" style={{backgroundColor: '#EFC3CA22'}}>
                            <span className="font-medium">{contact.name}</span>
                            <Button size="sm" className="bg-blue-600 hover:bg-blue-700 shadow-md" asChild>
                                <a href={`tel:${contact.number}`}>
                                    <Phone className="w-3 h-3 mr-2" />
                                    Call
                                </a>
                            </Button>
                        </div>
                    ))}
                </CardContent>
            </Card>
        </div>
    );
  };
  
  return (
    <div className="p-4 md:p-8 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Admin Dashboard: Preparedness Index
          </h1>
          <p className="text-gray-600">Monitor and manage your institution's disaster readiness.</p>
        </div>
        
        <div className="grid lg:grid-cols-4 gap-6">
          <div className="lg:col-span-1">
            <AdminSidebar activePage={activePage} setActivePage={setActivePage} />
          </div>

          <div className="lg:col-span-3">
            {renderContent()}
          </div>
        </div>
      </div>
    </div>
  );
}