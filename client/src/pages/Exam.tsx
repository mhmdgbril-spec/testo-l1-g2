import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { questions } from "@/lib/questions";
import { ChevronRight } from "lucide-react";

interface ExamProps {
  studentName: string;
  studentGrade: string;
  onComplete: (answers: number[]) => void;
}

export default function Exam({ studentName, studentGrade, onComplete }: ExamProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<number[]>(new Array(questions.length).fill(-1));
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);

  const currentQuestion = questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / questions.length) * 100;
  const isAnswered = answers[currentQuestionIndex] !== -1;

  const handleSelectAnswer = (optionIndex: number) => {
    setSelectedAnswer(optionIndex);
    const newAnswers = [...answers];
    newAnswers[currentQuestionIndex] = optionIndex;
    setAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer(answers[currentQuestionIndex + 1] === -1 ? null : answers[currentQuestionIndex + 1]);
    } else {
      onComplete(answers);
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
      setSelectedAnswer(answers[currentQuestionIndex - 1] === -1 ? null : answers[currentQuestionIndex - 1]);
    }
  };

  const handleFinish = () => {
    onComplete(answers);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-orange-50 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h2 className="text-xl font-bold text-gray-900">{studentName}</h2>
              <p className="text-sm text-gray-600">{studentGrade}</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-600">السؤال</p>
              <p className="text-2xl font-bold text-blue-600">
                {currentQuestionIndex + 1}/{questions.length}
              </p>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="space-y-2">
            <Progress value={progress} className="h-2" />
            <p className="text-xs text-gray-500 text-center">{Math.round(progress)}% مكتمل</p>
          </div>
        </div>

        {/* Question Card */}
        <Card className="p-8 shadow-lg border-0 bg-white mb-8 animate-slide-in">
          {/* Question Text */}
          <h3 className="text-xl font-semibold text-gray-900 mb-8 text-right leading-relaxed">
            {currentQuestion.text}
          </h3>

          {/* Options */}
          <div className="space-y-3">
            {currentQuestion.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleSelectAnswer(index)}
                className={`w-full p-4 rounded-lg border-2 transition-all duration-300 text-right font-medium ${
                  selectedAnswer === index
                    ? "border-blue-500 bg-blue-50 text-blue-900 shadow-md"
                    : "border-gray-200 bg-white text-gray-900 hover:border-blue-300 hover:bg-blue-50"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span>{option}</span>
                  <div
                    className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                      selectedAnswer === index
                        ? "border-blue-500 bg-blue-500"
                        : "border-gray-300 bg-white"
                    }`}
                  >
                    {selectedAnswer === index && (
                      <div className="w-2 h-2 bg-white rounded-full"></div>
                    )}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </Card>

        {/* Navigation Buttons */}
        <div className="flex gap-4 justify-between">
          <Button
            onClick={handlePrevious}
            disabled={currentQuestionIndex === 0}
            variant="outline"
            className="flex-1 h-12 font-semibold"
          >
            السابق
          </Button>

          {currentQuestionIndex === questions.length - 1 ? (
            <Button
              onClick={handleFinish}
              disabled={!isAnswered}
              className="flex-1 h-12 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-semibold rounded-lg transition-all duration-300"
            >
              إنهاء الاختبار
            </Button>
          ) : (
            <Button
              onClick={handleNext}
              disabled={!isAnswered}
              className="flex-1 h-12 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold rounded-lg transition-all duration-300 flex items-center justify-center gap-2"
            >
              التالي
              <ChevronRight className="w-4 h-4" />
            </Button>
          )}
        </div>

        {/* Question Indicators */}
        <div className="mt-8 flex gap-2 justify-center flex-wrap">
          {questions.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setCurrentQuestionIndex(index);
                setSelectedAnswer(answers[index] === -1 ? null : answers[index]);
              }}
              className={`w-10 h-10 rounded-lg font-semibold transition-all ${
                index === currentQuestionIndex
                  ? "bg-blue-500 text-white shadow-md"
                  : answers[index] !== -1
                    ? "bg-green-100 text-green-700 border border-green-300"
                    : "bg-gray-200 text-gray-600 hover:bg-gray-300"
              }`}
            >
              {index + 1}
            </button>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-slide-in {
          animation: slideIn 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}
