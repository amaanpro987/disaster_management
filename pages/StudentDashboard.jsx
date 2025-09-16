
import React, { useState, useEffect } from "react";
import { Student, Module } from "@/entities/all";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Flame,
  Waves,
  Mountain,
  Wind,
  Trophy,
  Target,
  Play,
  AlertTriangle,
  Star,
  BookOpen,
  Eye,
  BarChart,
  Shield,
  Award,
  Sparkles
} from "lucide-react";

import ModuleCard from "../components/student/ModuleCard";
import ProgressTracker from "../components/student/ProgressTracker";
import Leaderboard from "../components/student/Leaderboard";
import StudentSidebar from "../components/student/StudentSidebar";

const disasterIcons = {
  fire: Flame,
  flood: Waves,
  earthquake: Mountain,
  cyclone: Wind,
};

export default function StudentDashboard() {
  const [student, setStudent] = useState(null);
  const [modules, setModules] = useState([]);
  const [students, setStudents] = useState([]);
  const [activePage, setActivePage] = useState('Modules');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    setIsLoading(true);
    try {
      // Ensure "Amaan Choudhari" is fetched as the primary student.
      const [studentData, moduleData, allStudents] = await Promise.all([
        Student.filter({ name: "Amaan Choudhari" }).then(data => data[0] || Student.list().then(d => d[0] || null)),
        Module.list(),
        Student.list('-total_xp', 10)
      ]);
      setStudent(studentData);
      setModules(moduleData);
      setStudents(allStudents);
    } catch (error) {
      console.error("Error loading dashboard data:", error);
    }
    setIsLoading(false);
  };

  const getCompletionPercentage = () => {
    if (!student || modules.length === 0) return 0;
    return Math.round(((student.completed_modules?.length || 0) / modules.length) * 100);
  };

  const getNextBadge = () => {
    const totalXP = student?.total_xp || 0;
    if (totalXP < 500) return { name: "Safety Scout", needed: 500 };
    if (totalXP < 1000) return { name: "Preparedness Pro", needed: 1000 };
    if (totalXP < 2000) return { name: "Disaster Expert", needed: 2000 };
    return { name: "Resilience Master", needed: 0 };
  };
  
  const renderContent = () => {
    switch(activePage) {
      case 'Leaderboard':
        return <Leaderboard students={students} currentUser={student} />;
      case 'Progress':
        return (
            <ProgressTracker 
              student={student}
              totalModules={modules.length}
              completionPercentage={getCompletionPercentage()}
              nextBadge={getNextBadge()}
            />
        );
      case 'AR Safety':
        return (
            <Card className="border-0 shadow-2xl bg-gradient-to-br from-purple-50 to-indigo-100 rounded-3xl overflow-hidden">
              <CardContent className="p-8 text-center">
                 <div className="w-20 h-20 bg-gradient-to-r from-purple-500 to-indigo-600 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-2xl">
                    <Eye className="w-10 h-10 text-white" />
                  </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">Augmented Reality Drills ✨</h3>
                <p className="text-gray-700 mb-6 text-lg">Experience fire and earthquake drills in your own environment with cutting-edge AR technology.</p>
                <Button className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white px-8 py-4 rounded-2xl shadow-xl hover:shadow-purple-500/25 transform hover:scale-105 transition-all duration-300">
                  <Play className="w-5 h-5 mr-2" />
                  Start AR Drill
                  <Sparkles className="w-4 h-4 ml-2" />
                </Button>
              </CardContent>
            </Card>
        );
      case 'Modules':
      default:
        return (
          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-6">
            {modules.slice(0, 4).map((module) => {
              const IconComponent = disasterIcons[module.disaster_type] || AlertTriangle;
              const isCompleted = student?.completed_modules.includes(module.id);
              
              return (
                <ModuleCard 
                  key={module.id}
                  module={module}
                  icon={IconComponent}
                  isCompleted={isCompleted}
                />
              );
            })}
          </div>
        );
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      <div className="p-4 md:p-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
              Welcome back, {student?.name || 'Student'}! 🌟
            </h1>
            <p className="text-xl text-gray-600">Your journey to becoming a resilience champion starts here.</p>
          </div>
          
          <div className="grid lg:grid-cols-4 gap-8">
            <div className="lg:col-span-1">
              <StudentSidebar activePage={activePage} setActivePage={setActivePage} />
            </div>

            <div className="lg:col-span-3 space-y-8">
               <ProgressTracker 
                  student={student}
                  totalModules={modules.length}
                  completionPercentage={getCompletionPercentage()}
                  nextBadge={getNextBadge()}
               />
              {renderContent()}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
