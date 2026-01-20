import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { BookOpen } from "lucide-react";

interface RegistrationProps {
  onSubmit: (name: string, grade: string) => void;
}

export default function Registration({ onSubmit }: RegistrationProps) {
  const [name, setName] = useState("");
  const [grade, setGrade] = useState("");
  const [errors, setErrors] = useState<{ name?: string; grade?: string }>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: { name?: string; grade?: string } = {};

    if (!name.trim()) {
      newErrors.name = "الرجاء إدخال اسمك";
    }
    if (!grade.trim()) {
      newErrors.grade = "الرجاء إدخال صفك";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    onSubmit(name, grade);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-orange-50 flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8 animate-fade-in">
          <div className="flex justify-center mb-4">
            <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-full p-4 shadow-lg">
              <BookOpen className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">منصة الاختبار</h1>
          <p className="text-gray-600">اختبار البيانات والمعلومات والمعرفة</p>
        </div>

        {/* Registration Card */}
        <Card className="p-8 shadow-lg border-0 bg-white">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name Input */}
            <div className="space-y-2">
              <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                اسمك الكامل
              </label>
              <Input
                id="name"
                type="text"
                placeholder="أدخل اسمك"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (errors.name) setErrors({ ...errors, name: undefined });
                }}
                className={`h-12 text-right placeholder:text-right ${
                  errors.name ? "border-red-500 focus:ring-red-500" : ""
                }`}
                dir="rtl"
              />
              {errors.name && <p className="text-sm text-red-500">{errors.name}</p>}
            </div>

            {/* Grade Input */}
            <div className="space-y-2">
              <label htmlFor="grade" className="block text-sm font-medium text-gray-700">
                صفك الدراسي
              </label>
              <Input
                id="grade"
                type="text"
                placeholder="مثال: الصف الأول الثانوي"
                value={grade}
                onChange={(e) => {
                  setGrade(e.target.value);
                  if (errors.grade) setErrors({ ...errors, grade: undefined });
                }}
                className={`h-12 text-right placeholder:text-right ${
                  errors.grade ? "border-red-500 focus:ring-red-500" : ""
                }`}
                dir="rtl"
              />
              {errors.grade && <p className="text-sm text-red-500">{errors.grade}</p>}
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              className="w-full h-12 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 shadow-md"
            >
              ابدأ الاختبار
            </Button>
          </form>

          {/* Info Box */}
          <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
            <p className="text-sm text-blue-900 text-center">
              ✓ الاختبار يتكون من <span className="font-semibold">10 أسئلة</span>
            </p>
            <p className="text-sm text-blue-900 text-center mt-1">
              ✓ ستحصل على <span className="font-semibold">النتائج فوراً</span> بعد الانتهاء
            </p>
          </div>
        </Card>

        {/* Footer */}
        <div className="text-center mt-8 text-sm text-gray-500">
          <p>اختبر معلوماتك عن البيانات والمعلومات والمعرفة</p>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fadeIn 0.6s ease-out;
        }
      `}</style>
    </div>
  );
}
