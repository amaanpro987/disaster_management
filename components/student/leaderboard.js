import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Trophy } from 'lucide-react';

export default function Leaderboard({ students, currentUser }) {
  return (
    <Card className="border-0 shadow-lg" style={{backgroundColor: '#EFC3CA11'}}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-2xl font-bold">
          <Trophy className="w-6 h-6 text-yellow-500" />
          Leaderboard
        </CardTitle>
        <p className="text-gray-600">Top performers based on XP earned.</p>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {students.map((student, index) => (
            <div
              key={student_id}
              className={`flex items-center justify-between p-4 rounded-lg transition-all duration-300 hover:scale-102 ${
                currentUser?.id === student_id 
                  ? 'border-2 shadow-lg' 
                  : 'shadow-md hover:shadow-lg'
              }`}
              style={{
                backgroundColor: currentUser?.id === student_id ? '#EFC3CA66' : '#EFC3CA22',
                borderColor: currentUser?.id === student_id ? '#EFC3CA' : 'transparent'
              }}
            >
              <div className="flex items-center gap-4">
                <span className={`font-bold text-lg w-8 text-center ${index < 3 ? 'text-yellow-600' : 'text-gray-500'}`}>
                  {index + 1}
                </span>
                <div className="w-10 h-10 rounded-full flex items-center justify-center shadow-md" style={{backgroundColor: '#EFC3CA88'}}>
                    <span className="font-medium text-gray-700">{student.name.charAt(0)}</span>
                </div>
                <div>
                  <p className="font-semibold">{student.name}</p>
                  <p className="text-sm text-gray-500">{student.school_name}</p>
                </div>
              </div>
              <div className="font-bold text-lg text-blue-600">{student.total_xp} XP</div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}