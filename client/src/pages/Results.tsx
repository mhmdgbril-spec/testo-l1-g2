import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { questions } from "@/lib/questions";
import { RotateCcw, Download, CheckCircle, XCircle, TrendingUp, AlertCircle, Award } from "lucide-react";
import Certificate from "@/components/Certificate";

interface ResultsProps {
  studentName: string;
  studentGrade: string;
  answers: number[];
  onRestart: () => void;
}

const PASSING_SCORE = 60;

export default function Results({ studentName, studentGrade, answers, onRestart }: ResultsProps) {
  const [expandedQuestion, setExpandedQuestion] = useState<number | null>(null);
  const [showCertificate, setShowCertificate] = useState(false);

  const correctAnswers = answers.filter((answer, index) => answer === questions[index].correctAnswer).length;
  const percentage = Math.round((correctAnswers / questions.length) * 100);
  const isPassed = percentage >= PASSING_SCORE;

  // حساب الإحصائيات
  const correctByCategory = {
    basic: 0,
    advanced: 0,
    practical: 0,
  };

  const categorizeQuestion = (index: number) => {
    if (index < 5) return "basic";
    if (index < 10) return "advanced";
    return "practical";
  };

  answers.forEach((answer, index) => {
    if (answer === questions[index].correctAnswer) {
      const category = categorizeQuestion(index);
      correctByCategory[category]++;
    }
  });

  const getGradeColor = () => {
    if (percentage >= 90) return "from-green-500 to-green-600";
    if (percentage >= 70) return "from-blue-500 to-blue-600";
    if (percentage >= 60) return "from-yellow-500 to-yellow-600";
    return "from-red-500 to-red-600";
  };

  const getGradeMessage = () => {
    if (percentage >= 90) return "ممتاز جداً! 🌟";
    if (percentage >= 70) return "جيد جداً! 👏";
    if (percentage >= 60) return "جيد! 👍";
    return "حاول مرة أخرى! 💪";
  };

  const handleDownloadResults = () => {
    const resultsText = `
═══════════════════════════════════════════════════════════
                    نتائج الاختبار
═══════════════════════════════════════════════════════════

معلومات الطالب:
─────────────────────────────────────────────────────────
الاسم: ${studentName}
الصف: ${studentGrade}
التاريخ: ${new Date().toLocaleDateString("ar-SA")}

النتائج الإجمالية:
─────────────────────────────────────────────────────────
النتيجة: ${correctAnswers}/${questions.length}
النسبة المئوية: ${percentage}%
التقييم: ${getGradeMessage()}

التفاصيل:
═══════════════════════════════════════════════════════════

${questions.map((q, index) => {
  const isCorrect = answers[index] === q.correctAnswer;
  return `
السؤال ${index + 1}: ${q.text}
───────────────────────────────────────────────────────────
الخيارات:
${q.options.map((opt, i) => `  ${i + 1}. ${opt}`).join("\n")}

إجابتك: ${q.options[answers[index]]}
الإجابة الصحيحة: ${q.options[q.correctAnswer]}
النتيجة: ${isCorrect ? "✓ صحيح" : "✗ خاطئ"}

الشرح: ${q.explanation}
`;
}).join("\n")}

═══════════════════════════════════════════════════════════
تم إنشاء التقرير بواسطة منصة الاختبار التعليمية
═══════════════════════════════════════════════════════════
    `;

    const element = document.createElement("a");
    element.setAttribute("href", "data:text/plain;charset=utf-8," + encodeURIComponent(resultsText));
    element.setAttribute("download", `نتائج_${studentName}_${new Date().toLocaleDateString("ar-SA")}.txt`);
    element.style.display = "none";
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  if (showCertificate && isPassed) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-orange-50 py-8 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <Button
              onClick={() => setShowCertificate(false)}
              variant="outline"
              className="h-10"
            >
              ← العودة إلى النتائج
            </Button>
          </div>
          <Certificate
            studentName={studentName}
            studentGrade={studentGrade}
            percentage={percentage}
            correctAnswers={correctAnswers}
            totalQuestions={questions.length}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-orange-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Score Card */}
        <div className={`bg-gradient-to-br ${getGradeColor()} rounded-2xl p-8 text-white shadow-xl mb-8 text-center animate-scale-in`}>
          <h2 className="text-5xl font-bold mb-2">{percentage}%</h2>
          <p className="text-2xl font-semibold mb-4">{getGradeMessage()}</p>
          <p className="text-lg opacity-90 mb-2">
            لقد أجبت بشكل صحيح على <span className="font-bold">{correctAnswers}</span> من <span className="font-bold">{questions.length}</span> أسئلة
          </p>
          <div className="flex justify-center gap-4 mt-4 text-sm">
            <div className="bg-white bg-opacity-20 px-4 py-2 rounded-lg">
              <p className="opacity-90">صحيح: {correctAnswers}</p>
            </div>
            <div className="bg-white bg-opacity-20 px-4 py-2 rounded-lg">
              <p className="opacity-90">خاطئ: {questions.length - correctAnswers}</p>
            </div>
          </div>
        </div>

        {/* Student Info */}
        <Card className="p-6 shadow-lg border-0 bg-white mb-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-right">
            <div>
              <p className="text-sm text-gray-600">الاسم</p>
              <p className="text-lg font-semibold text-gray-900">{studentName}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">الصف</p>
              <p className="text-lg font-semibold text-gray-900">{studentGrade}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">الإجابات الصحيحة</p>
              <p className="text-lg font-semibold text-green-600">{correctAnswers}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">الإجابات الخاطئة</p>
              <p className="text-lg font-semibold text-red-600">{questions.length - correctAnswers}</p>
            </div>
          </div>
        </Card>

        {/* Summary Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Card className="p-6 border-l-4 border-blue-500 bg-blue-50">
            <div className="flex items-center gap-3">
              <TrendingUp className="w-8 h-8 text-blue-600" />
              <div className="text-right">
                <p className="text-sm text-gray-600">المستوى الأساسي</p>
                <p className="text-2xl font-bold text-blue-600">{correctByCategory.basic}/5</p>
              </div>
            </div>
          </Card>
          <Card className="p-6 border-l-4 border-purple-500 bg-purple-50">
            <div className="flex items-center gap-3">
              <TrendingUp className="w-8 h-8 text-purple-600" />
              <div className="text-right">
                <p className="text-sm text-gray-600">المستوى المتقدم</p>
                <p className="text-2xl font-bold text-purple-600">{correctByCategory.advanced}/5</p>
              </div>
            </div>
          </Card>
          <Card className="p-6 border-l-4 border-orange-500 bg-orange-50">
            <div className="flex items-center gap-3">
              <TrendingUp className="w-8 h-8 text-orange-600" />
              <div className="text-right">
                <p className="text-sm text-gray-600">المستوى التطبيقي</p>
                <p className="text-2xl font-bold text-orange-600">{correctByCategory.practical}/4</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Detailed Results */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-6">
            <AlertCircle className="w-6 h-6 text-blue-600" />
            <h3 className="text-2xl font-bold text-gray-900">تفاصيل الإجابات</h3>
          </div>
          <div className="space-y-3">
            {questions.map((question, index) => {
              const isCorrect = answers[index] === question.correctAnswer;
              const studentAnswer = answers[index];
              const isExpanded = expandedQuestion === index;

              return (
                <div key={index}>
                  <button
                    onClick={() => setExpandedQuestion(isExpanded ? null : index)}
                    className={`w-full p-4 rounded-lg border-2 transition-all text-right ${
                      isCorrect
                        ? "border-green-200 bg-green-50 hover:bg-green-100"
                        : "border-red-200 bg-red-50 hover:bg-red-100"
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        {isCorrect ? (
                          <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0" />
                        ) : (
                          <XCircle className="w-6 h-6 text-red-600 flex-shrink-0" />
                        )}
                        <div className="text-right">
                          <p className="font-semibold text-gray-900">
                            السؤال {index + 1}
                          </p>
                          <p className="text-sm text-gray-600 mt-1">{question.text}</p>
                        </div>
                      </div>
                      <span className={`text-sm font-semibold px-3 py-1 rounded ${
                        isCorrect
                          ? "bg-green-200 text-green-800"
                          : "bg-red-200 text-red-800"
                      }`}>
                        {isCorrect ? "✓ صحيح" : "✗ خاطئ"}
                      </span>
                    </div>
                  </button>

                  {/* Expanded Details */}
                  {isExpanded && (
                    <div className={`p-4 border-t-2 ${
                      isCorrect ? "border-green-200 bg-green-50" : "border-red-200 bg-red-50"
                    }`}>
                      <div className="space-y-4">
                        {/* Student Answer */}
                        <div>
                          <p className="text-sm font-semibold text-gray-700 mb-2">إجابتك:</p>
                          <div className={`p-3 rounded-lg ${isCorrect ? "bg-green-100" : "bg-red-100"}`}>
                            <p className={`font-semibold ${isCorrect ? "text-green-900" : "text-red-900"}`}>
                              {question.options[studentAnswer]}
                            </p>
                          </div>
                        </div>

                        {/* Correct Answer (if wrong) */}
                        {!isCorrect && (
                          <div>
                            <p className="text-sm font-semibold text-gray-700 mb-2">الإجابة الصحيحة:</p>
                            <div className="p-3 rounded-lg bg-green-100">
                              <p className="font-semibold text-green-900">
                                {question.options[question.correctAnswer]}
                              </p>
                            </div>
                          </div>
                        )}

                        {/* All Options */}
                        <div>
                          <p className="text-sm font-semibold text-gray-700 mb-2">جميع الخيارات:</p>
                          <div className="space-y-2">
                            {question.options.map((option, i) => (
                              <div
                                key={i}
                                className={`p-2 rounded-lg text-sm ${
                                  i === question.correctAnswer
                                    ? "bg-green-200 text-green-900 font-semibold"
                                    : i === studentAnswer && !isCorrect
                                      ? "bg-red-200 text-red-900 font-semibold"
                                      : "bg-gray-200 text-gray-700"
                                }`}
                              >
                                {i + 1}. {option}
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Explanation */}
                        <div className="p-3 bg-blue-100 rounded-lg border-l-4 border-blue-500">
                          <p className="text-sm font-semibold text-blue-900 mb-1">💡 شرح:</p>
                          <p className="text-sm text-blue-800">{question.explanation}</p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4 justify-center flex-wrap mb-8">
          {isPassed && (
            <Button
              onClick={() => setShowCertificate(true)}
              className="flex items-center gap-2 h-12 px-6 bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-white font-semibold rounded-lg transition-all duration-300"
            >
              <Award className="w-5 h-5" />
              عرض الشهادة
            </Button>
          )}
          <Button
            onClick={handleDownloadResults}
            className="flex items-center gap-2 h-12 px-6 bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white font-semibold rounded-lg transition-all duration-300"
          >
            <Download className="w-5 h-5" />
            تحميل النتائج
          </Button>
          <Button
            onClick={onRestart}
            className="flex items-center gap-2 h-12 px-6 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold rounded-lg transition-all duration-300"
          >
            <RotateCcw className="w-5 h-5" />
            اختبار جديد
          </Button>
        </div>

        {/* Encouragement Message */}
        <div className="p-6 bg-blue-50 rounded-lg border border-blue-200 text-center">
          <p className="text-gray-700 text-lg">
            {isPassed
              ? "🎉 تهانينا! لقد اجتزت الاختبار بنجاح. استمر في التعلم والتطور!"
              : "📚 لا تستسلم! راجع المواضيع التي تحتاج إلى تحسين وحاول مرة أخرى. كل محاولة تقربك من النجاح!"}
          </p>
        </div>
      </div>

      <style>{`
        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        .animate-scale-in {
          animation: scaleIn 0.5s ease-out;
        }
      `}</style>
    </div>
  );
}
