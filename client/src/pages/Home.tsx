import { useState } from "react";
import Registration from "./Registration";
import Exam from "./Exam";
import Results from "./Results";

type AppState = "registration" | "exam" | "results";

export default function Home() {
  const [appState, setAppState] = useState<AppState>("registration");
  const [studentName, setStudentName] = useState("");
  const [studentGrade, setStudentGrade] = useState("");
  const [answers, setAnswers] = useState<number[]>([]);

  const handleRegistrationSubmit = (name: string, grade: string) => {
    setStudentName(name);
    setStudentGrade(grade);
    setAppState("exam");
  };

  const handleExamComplete = (studentAnswers: number[]) => {
    setAnswers(studentAnswers);
    setAppState("results");
  };

  const handleRestart = () => {
    setStudentName("");
    setStudentGrade("");
    setAnswers([]);
    setAppState("registration");
  };

  return (
    <>
      {appState === "registration" && (
        <Registration onSubmit={handleRegistrationSubmit} />
      )}
      {appState === "exam" && (
        <Exam
          studentName={studentName}
          studentGrade={studentGrade}
          onComplete={handleExamComplete}
        />
      )}
      {appState === "results" && (
        <Results
          studentName={studentName}
          studentGrade={studentGrade}
          answers={answers}
          onRestart={handleRestart}
        />
      )}
    </>
  );
}
