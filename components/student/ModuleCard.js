import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CheckCircle, Clock, Star, Sparkles } from "lucide-react";

export default function ModuleCard({ module, icon: IconComponent, isCompleted }) {
  const difficultyColors = {
    beginner: "bg-gradient-to-r from-green-100 to-green-200 text-green-800 border-green-300",
    intermediate: "bg-gradient-to-r from-yellow-100 to-yellow-200 text-yellow-800 border-yellow-300",
    advanced: "bg-gradient-to-r from-red-100 to-red-200 text-red-800 border-red-300"
  };

  const disasterColors = {
    fire: "from-red-500 to-orange-500",
    flood: "from-blue-500 to-cyan-500", 
    earthquake: "from-purple-500 to-pink-500",
    cyclone: "from-gray-500 to-blue-500"
  };

  return (
    <Card className={`border-0 shadow-2xl hover:shadow-3xl transform hover:scale-105 transition-all duration-300 rounded-3xl overflow-hidden ${
      isCompleted 
        ? 'bg-gradient-to-br from-green-50 to-green-100 border border-green-200' 
        : 'bg-gradient-to-br from-white to-pink-50 hover:from-blue-50 hover:to-pink-100'
    }`} style={!isCompleted ? {backgroundColor: '#EFC3CA11'} : {}}>
      <CardContent className="p-8">
        <div className="flex items-start justify-between mb-6">
          <div className={`w-16 h-16 rounded-2xl flex items-center justify-center shadow-xl ${
            isCompleted 
              ? 'bg-gradient-to-r from-green-500 to-green-600' 
              : `bg-gradient-to-r ${disasterColors[module.disaster_type] || 'from-blue-500 to-blue-600'}`
          }`}>
            {isCompleted ? (
              <CheckCircle className="w-8 h-8 text-white" />
            ) : (
              <IconComponent className="w-8 h-8 text-white" />
            )}
          </div>
          <Badge className={`${difficultyColors[module.difficulty_level]} border font-semibold px-3 py-1 rounded-2xl`} style={{backgroundColor: '#EFC3CA44', color: '#4A5568', borderColor: '#EFC3CA'}}>
            {module.difficulty_level}
          </Badge>
        </div>

        <h3 className="font-black text-xl text-gray-900 mb-3 leading-tight">
          {module.title}
        </h3>
        <p className="text-gray-600 mb-6 leading-relaxed">
          {module.description}
        </p>

        <div className="flex items-center justify-between mb-6 text-sm">
          <div className="flex items-center gap-2 text-gray-500 px-3 py-2 rounded-2xl" style={{backgroundColor: '#EFC3CA33'}}>
            <Clock className="w-4 h-4" />
            <span className="font-medium">{module.duration_minutes} min</span>
          </div>
          <div className="flex items-center gap-2 text-orange-600 bg-orange-100 px-3 py-2 rounded-2xl">
            <Star className="w-4 h-4" />
            <span className="font-bold">{module.xp_reward} XP</span>
          </div>
        </div>

        <Button 
          className={`w-full py-3 rounded-2xl font-bold text-lg shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 ${
            isCompleted 
              ? 'bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800' 
              : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700'
          }`}
          disabled={isCompleted}
        >
          {isCompleted ? (
            <>
              <CheckCircle className="w-5 h-5 mr-2" />
              Completed! 
            </>
          ) : (
            <>
              <Sparkles className="w-5 h-5 mr-2" />
              Start Module
            </>
          )}
        </Button>
      </CardContent>
    </Card>
  );
}