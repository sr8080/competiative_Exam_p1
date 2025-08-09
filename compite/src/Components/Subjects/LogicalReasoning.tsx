import React, { useState } from 'react'
import Sidebar from '../Sidebar'
import { logicalQuestions } from '../questions';
import QuestionCard from '../layout/QuestionCard';



const Logical = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const currentQuestion = logicalQuestions[currentIndex];

  const handleOptionSelect = (option: string) => {
    setSelectedOption(option);
    if (option === currentQuestion.correctAnswer) {
      setScore(score + 1);
    }

    // Auto move to next question after 1.5 seconds
    setTimeout(() => {
      if (currentIndex + 1 < logicalQuestions.length) {
        setCurrentIndex(currentIndex + 1);
        setSelectedOption(null);
      } else {
        setShowResult(true);
      }
    }, 1500);
  };

  if (showResult) {
    return (
      <div className="text-center mt-10">
        <h2 className="text-3xl font-bold mb-4">Test Completed!</h2>
        <p className="text-xl">You scored {score} out of {logicalQuestions.length}</p>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto mt-10">
      <h2 className="text-xl font-semibold mb-4">
        Question {currentIndex + 1} of {logicalQuestions.length}
      </h2>
      <QuestionCard
        question={currentQuestion.question}
        options={currentQuestion.options}
        selected={selectedOption || undefined}
        onSelect={handleOptionSelect}
      />
    </div>
  );
};

const LogicalReasoning = () => {
  return (
 <div className="flex min-h-screen">
      {/* Sidebar on the left */}
      <Sidebar />

      {/* Main content area */}
      <main className="flex-1 bg-gray-50 pt-16 p-4">
<Logical/>        

      </main>
    </div>
  )
}

export default LogicalReasoning