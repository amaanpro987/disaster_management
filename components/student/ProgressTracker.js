import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Trophy, Target, Zap, Star } from "lucide-react";

export default function ProgressTracker({ student, totalModules, completionPercentage, nextBadge }) {
  return (
    <Card className="border-0 shadow-2xl bg-gradient-to-r from-blue-600 via-purple-600 to-green-600 text-white rounded-3xl overflow-hidden relative">
      {/* Pink accent elements */}
      <div className="absolute top-4 right-4 w-20 h-20 rounded-full opacity-20" style={{backgroundColor: '#EFC3CA'}}></div>
      <div className="absolute bottom-4 left-4 w-16 h-16 rounded-full opacity-15" style={{backgroundColor: '#EFC3CA'}}></div>
      
      <CardContent className="p-8 relative">
        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center md:text-left">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-white/20 rounded-2xl flex items-center justify-center">
                <Trophy className="w-6 h-6 text-yellow-300" />
              </div>
              <h3 className="text-xl font-bold">Learning Progress</h3>
            </div>
            <div className="text-4xl font-black mb-2">{completionPercentage}%</div>
            <p className="opacity-90 text-lg">
              {student?.completed_modules?.length || 0} of {totalModules} modules completed
            </p>
          </div>

          <div className="text-center md:text-left">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-white/20 rounded-2xl flex items-center justify-center">
                <Zap className="w-6 h-6 text-yellow-300" />
              </div>
              <h3 className="text-xl font-bold">Experience Points</h3>
            </div>
            <div className="text-4xl font-black mb-2">{student?.total_xp || 0}</div>
            <p className="opacity-90 text-lg">Total XP earned</p>
          </div>

          <div className="text-center md:text-left">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-white/20 rounded-2xl flex items-center justify-center">
                <Target className="w-6 h-6 text-yellow-300" />
              </div>
              <h3 className="text-xl font-bold">Next Goal</h3>
            </div>
            <div className="text-xl font-bold mb-2 flex items-center gap-2">
              <Star className="w-5 h-5" style={{color: '#EFC3CA'}} />
              {nextBadge.name}
            </div>
            <p className="opacity-90 text-lg">
              {nextBadge.needed > 0 ? `${nextBadge.needed} XP needed` : 'Achieved! 🎉'}
            </p>
          </div>
        </div>

        <div className="mt-8">
          <div className="flex justify-between text-lg mb-3 opacity-90">
            <span>Overall Progress</span>
            <span>{completionPercentage}% Complete</span>
          </div>
          <div className="bg-white/20 rounded-full h-4 overflow-hidden">
            <div 
              className="h-full rounded-full transition-all duration-1000 ease-out shadow-lg"
              style={{ 
                width: `${completionPercentage}%`,
                background: `linear-gradient(to right, #EFC3CA, #FFA726)` 
              }}
            ></div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}