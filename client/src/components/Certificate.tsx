import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { Download, Share2, Printer } from "lucide-react";
import html2canvas from "html2canvas";

interface CertificateProps {
  studentName: string;
  studentGrade: string;
  percentage: number;
  correctAnswers: number;
  totalQuestions: number;
}

export default function Certificate({
  studentName,
  studentGrade,
  percentage,
  correctAnswers,
  totalQuestions,
}: CertificateProps) {
  const certificateRef = useRef<HTMLDivElement>(null);

  const getGradeText = () => {
    if (percentage >= 90) return "ممتاز";
    if (percentage >= 70) return "جيد جداً";
    if (percentage >= 60) return "جيد";
    return "مقبول";
  };

  const handlePrint = () => {
    if (certificateRef.current) {
      const printWindow = window.open("", "", "height=600,width=800");
      if (printWindow) {
        printWindow.document.write(certificateRef.current.innerHTML);
        printWindow.document.close();
        printWindow.print();
      }
    }
  };

  const handleDownload = async () => {
    if (certificateRef.current) {
      try {
        const canvas = await html2canvas(certificateRef.current, {
          scale: 2,
          backgroundColor: "#ffffff",
        });
        const link = document.createElement("a");
        link.href = canvas.toDataURL("image/png");
        link.download = `شهادة_${studentName}_${new Date().toLocaleDateString("ar-SA")}.png`;
        link.click();
      } catch (error) {
        console.error("Error generating certificate:", error);
      }
    }
  };

  const handleShare = async () => {
    const shareText = `🎓 لقد أكملت اختبار "البيانات والمعلومات والمعرفة" بنجاح!\n\nالاسم: ${studentName}\nالنسبة المئوية: ${percentage}%\nالنتيجة: ${correctAnswers}/${totalQuestions}\n\n✨ جرّب الاختبار الآن! 📚`;

    if (navigator.share) {
      try {
        await navigator.share({
          title: "شهادة إتمام اختبار",
          text: shareText,
        });
      } catch (error) {
        console.error("Error sharing:", error);
      }
    } else {
      // Fallback: Copy to clipboard
      navigator.clipboard.writeText(shareText);
      alert("تم نسخ النص إلى الحافظة!");
    }
  };

  return (
    <div className="space-y-6">
      {/* Certificate */}
      <div
        ref={certificateRef}
        className="w-full max-w-4xl mx-auto bg-white p-8 rounded-lg shadow-2xl border-8 border-gradient-to-r from-blue-500 via-purple-500 to-pink-500"
        style={{
          backgroundImage: `
            linear-gradient(135deg, rgba(59, 130, 246, 0.05) 0%, rgba(168, 85, 247, 0.05) 50%, rgba(236, 72, 153, 0.05) 100%)
          `,
        }}
      >
        {/* Header Decoration */}
        <div className="text-center mb-8">
          <div className="flex justify-center gap-4 mb-4">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white text-xl">
              ⭐
            </div>
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center text-white text-xl">
              🎓
            </div>
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-pink-500 to-pink-600 flex items-center justify-center text-white text-xl">
              ⭐
            </div>
          </div>
        </div>

        {/* Certificate Content */}
        <div className="text-center space-y-6">
          {/* Title */}
          <div>
            <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 mb-2">
              شهادة إتمام
            </h1>
            <p className="text-gray-600 text-lg">Certificate of Completion</p>
          </div>

          {/* Divider */}
          <div className="flex justify-center gap-2">
            <div className="w-12 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"></div>
            <div className="w-12 h-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"></div>
            <div className="w-12 h-1 bg-gradient-to-r from-pink-500 to-blue-500 rounded-full"></div>
          </div>

          {/* Message */}
          <p className="text-gray-700 text-lg">
            يُقِرّ هذا بأن الطالب الموهوب
          </p>

          {/* Student Name */}
          <div className="py-4 border-b-2 border-t-2 border-gray-300">
            <p className="text-3xl font-bold text-blue-600">{studentName}</p>
          </div>

          {/* Achievement Text */}
          <div className="space-y-3">
            <p className="text-gray-700 text-lg">
              قد أكمل بنجاح اختبار
            </p>
            <p className="text-2xl font-bold text-purple-600">
              البيانات والمعلومات والمعرفة
            </p>
            <p className="text-gray-700">من الصف: <span className="font-semibold">{studentGrade}</span></p>
          </div>

          {/* Results */}
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-lg border border-blue-200">
            <div className="grid grid-cols-3 gap-4">
              <div>
                <p className="text-gray-600 text-sm">النسبة المئوية</p>
                <p className="text-3xl font-bold text-blue-600">{percentage}%</p>
              </div>
              <div>
                <p className="text-gray-600 text-sm">النتيجة</p>
                <p className="text-3xl font-bold text-purple-600">{correctAnswers}/{totalQuestions}</p>
              </div>
              <div>
                <p className="text-gray-600 text-sm">التقييم</p>
                <p className="text-3xl font-bold text-pink-600">{getGradeText()}</p>
              </div>
            </div>
          </div>

          {/* Date and Signature */}
          <div className="pt-6 space-y-4">
            <p className="text-gray-600">
              التاريخ: <span className="font-semibold">{new Date().toLocaleDateString("ar-SA")}</span>
            </p>
            <div className="flex justify-center gap-8">
              <div className="text-center">
                <div className="w-32 h-12 border-t-2 border-gray-400 mx-auto mb-2"></div>
                <p className="text-sm text-gray-600">التوقيع الرقمي</p>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="pt-6 border-t border-gray-300">
            <p className="text-sm text-gray-500">
              منصة الاختبار التعليمية | Educational Testing Platform
            </p>
            <p className="text-xs text-gray-400 mt-2">
              هذه الشهادة تثبت إتمام الطالب للاختبار بنجاح
            </p>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-4 justify-center flex-wrap max-w-4xl mx-auto">
        <Button
          onClick={handlePrint}
          className="flex items-center gap-2 h-12 px-6 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold rounded-lg transition-all duration-300"
        >
          <Printer className="w-5 h-5" />
          طباعة الشهادة
        </Button>
        <Button
          onClick={handleDownload}
          className="flex items-center gap-2 h-12 px-6 bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white font-semibold rounded-lg transition-all duration-300"
        >
          <Download className="w-5 h-5" />
          تحميل الشهادة
        </Button>
        <Button
          onClick={handleShare}
          className="flex items-center gap-2 h-12 px-6 bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 text-white font-semibold rounded-lg transition-all duration-300"
        >
          <Share2 className="w-5 h-5" />
          مشاركة الشهادة
        </Button>
      </div>
    </div>
  );
}
