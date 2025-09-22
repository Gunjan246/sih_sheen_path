'use client';

import { useState } from 'react';
import QuizResult from '@/components/QuizResult';

export default function TestQuizResult() {
  const [scores, setScores] = useState({
    Medical: 10,
    "Non-Medical": 8,
    Commerce: 8,
    Arts: 5,
    Vocational: 7
  });

  const handleRetake = () => {
    alert('Retake quiz clicked');
  };

  const handleFinish = () => {
    alert('View dashboard clicked');
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6 text-center">Test QuizResult Component</h1>
      
      <div className="mb-8 bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
        <h2 className="text-xl font-semibold mb-4">Adjust Scores for Testing</h2>
        <div className="space-y-4">
          {Object.entries(scores).map(([stream, score]) => (
            <div key={stream} className="flex items-center justify-between">
              <span className="text-gray-700 dark:text-gray-300 w-32">{stream}</span>
              <div className="flex items-center flex-1 mx-4">
                <input 
                  type="range" 
                  min="0" 
                  max="20" 
                  value={score}
                  onChange={(e) => setScores({
                    ...scores,
                    [stream]: parseInt(e.target.value)
                  })}
                  className="w-full"
                />
              </div>
              <span className="text-gray-700 dark:text-gray-300 font-medium w-8 text-right">
                {score}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-gray-50 dark:bg-gray-900 p-6 rounded-lg shadow-lg">
        <QuizResult 
          scores={scores} 
          onRetake={handleRetake}
          onFinish={handleFinish}
        />
      </div>
    </div>
  );
}