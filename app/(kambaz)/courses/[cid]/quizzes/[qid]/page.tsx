"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { FaPencilAlt } from "react-icons/fa";
import { isFaculty, useAccountContext } from "../../../../account/AccountContext";
import * as client from "../../../client";
import {
  ASSIGNMENT_GROUPS, QUIZ_TYPES, SHOW_CORRECT_ANSWERS,
  attemptsAllowed, availability, formatDate, totalPoints,
  type Attempt, type Quiz,
} from "../quizUtils";

const yesNo = (value: boolean) => (value ? "Yes" : "No");

export default function QuizDetails() {
  const { cid, qid } = useParams<{ cid: string; qid: string }>();
  const { currentUser } = useAccountContext();
  const faculty = isFaculty(currentUser);
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [attempts, setAttempts] = useState<{ count: number; last: Attempt | null }>({ count: 0, last: null });

  useEffect(() => {
    client.findQuizById(qid).then(setQuiz);
    if (currentUser && !faculty) {
      client.findMyQuizAttempts(qid).then(setAttempts);
    }
  }, [qid, currentUser, faculty]);

  if (!quiz) return null;

  const base = `/courses/${cid}/quizzes/${qid}`;
  const button = "inline-flex items-center gap-1 rounded border border-neutral-300 bg-neutral-100 px-3 py-1.5 text-sm";

  if (!faculty) {
    const left = attemptsAllowed(quiz) - attempts.count;
    const open = availability(quiz) === "Available";
    return (
      <div id="wd-quiz-details" className="max-w-3xl">
        <h2 className="mb-2 text-2xl font-semibold">{quiz.title}</h2>
        <div className="mb-3 text-sm text-neutral-600">
          Due {formatDate(quiz.due)} | {totalPoints(quiz)} pts | {quiz.questions.length} Questions
          {" "}| Time Limit {quiz.timeLimit} Minutes | Attempts used {attempts.count} of {attemptsAllowed(quiz)}
        </div>
        <div className="mb-4" dangerouslySetInnerHTML={{ __html: quiz.description }} />
        {left > 0 && open ? (
          <Link href={`${base}/take?new=1`} id="wd-start-quiz"
            className="rounded bg-red-600 px-4 py-2 text-white no-underline">
            {attempts.count === 0 ? "Start Quiz" : "Take the Quiz Again"}
          </Link>
        ) : (
          <p className="text-neutral-600">
            {!open ? availability(quiz) : "You have used all your attempts for this quiz."}
          </p>
        )}
        {attempts.last && (
          <p className="mt-4">
            Last attempt: <b>{attempts.last.score}/{attempts.last.total}</b> on{" "}
            {new Date(attempts.last.submittedAt).toLocaleString()}.{" "}
            {quiz.showCorrectAnswers !== "NEVER" && (
              <Link href={`${base}/take`} id="wd-view-last-attempt" className="text-red-600">
                View your answers
              </Link>
            )}
          </p>
        )}
      </div>
    );
  }

  const rows: [string, string | number][] = [
    ["Quiz Type", QUIZ_TYPES[quiz.quizType]],
    ["Points", totalPoints(quiz)],
    ["Assignment Group", ASSIGNMENT_GROUPS[quiz.assignmentGroup]],
    ["Shuffle Answers", yesNo(quiz.shuffleAnswers)],
    ["Time Limit", `${quiz.timeLimit} Minutes`],
    ["Multiple Attempts", yesNo(quiz.multipleAttempts)],
    ["How Many Attempts", quiz.multipleAttempts ? quiz.howManyAttempts : 1],
    ["Show Correct Answers", SHOW_CORRECT_ANSWERS[quiz.showCorrectAnswers] ?? quiz.showCorrectAnswers],
    ["Access Code", quiz.accessCode || "None"],
    ["One Question at a Time", yesNo(quiz.oneQuestionAtATime)],
    ["Webcam Required", yesNo(quiz.webcamRequired)],
    ["Lock Questions After Answering", yesNo(quiz.lockQuestionsAfterAnswering)],
  ];

  return (
    <div id="wd-quiz-details" className="max-w-3xl">
      <div className="mb-3 flex justify-center gap-2 border-b border-neutral-300 pb-3">
        <Link href={`${base}/take?preview=1`} id="wd-quiz-preview" className={`${button} no-underline text-neutral-900`}>
          Preview
        </Link>
        <Link href={`${base}/edit`} id="wd-quiz-edit" className={`${button} no-underline text-neutral-900`}>
          <FaPencilAlt /> Edit
        </Link>
      </div>
      <h2 className="mb-4 text-2xl font-semibold">
        {quiz.title}{" "}
        <span className="text-base font-normal">{quiz.published ? "✅ Published" : "🚫 Not Published"}</span>
      </h2>
      <table id="wd-quiz-summary" className="mb-6">
        <tbody>
          {rows.map(([label, value]) => (
            <tr key={label}>
              <td className="py-1 pr-4 text-right font-semibold">{label}</td>
              <td className="py-1">{value}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <table className="w-full border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-neutral-300">
            <th className="py-1">Due</th>
            <th className="py-1">For</th>
            <th className="py-1">Available from</th>
            <th className="py-1">Until</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="py-1">{formatDate(quiz.due)}</td>
            <td className="py-1">Everyone</td>
            <td className="py-1">{formatDate(quiz.available)}</td>
            <td className="py-1">{formatDate(quiz.until)}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
