"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { FaPencilAlt } from "react-icons/fa";
import axios from "axios";
import { isFaculty, useAccountContext } from "../../../../../account/AccountContext";
import * as client from "../../../../client";
import {
  attemptsAllowed, canShowCorrectAnswers,
  type Answers, type Attempt, type Question, type Quiz,
} from "../../quizUtils";

type Result = { results: Record<string, boolean>; score: number; total: number; submittedAt?: string };

export default function TakeQuizPage() {
  return (
    <Suspense>
      <TakeQuiz />
    </Suspense>
  );
}

function TakeQuiz() {
  const { cid, qid } = useParams<{ cid: string; qid: string }>();
  const searchParams = useSearchParams();
  const router = useRouter();
  const { currentUser } = useAccountContext();
  const faculty = isFaculty(currentUser);
  const preview = faculty;
  const startNew = searchParams.get("new") === "1";

  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [answers, setAnswers] = useState<Answers>({});
  const [result, setResult] = useState<Result | null>(null);
  const [attemptCount, setAttemptCount] = useState(0);
  const [accessCode, setAccessCode] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const [current, setCurrent] = useState(0);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    client.findQuizById(qid).then((loaded: Quiz) => {
      if (loaded.shuffleAnswers) {
        loaded.questions = loaded.questions.map((q) => ({
          ...q,
          choices: [...q.choices].sort(() => Math.random() - 0.5),
        }));
      }
      setQuiz(loaded);
    });
    if (currentUser && !faculty) {
      client.findMyQuizAttempts(qid).then(({ count, last }: { count: number; last: Attempt | null }) => {
        setAttemptCount(count);
        if (!startNew && last) {
          setAnswers(last.answers);
          setResult(last);
        }
      });
    }
  }, [qid, currentUser, faculty, startNew]);

  if (!quiz) return null;

  const submitted = !!result;
  const needsCode = !preview && !!quiz.accessCode && !unlocked && !submitted;
  const outOfAttempts = !preview && !submitted && attemptCount >= attemptsAllowed(quiz);
  const showCorrect = preview || canShowCorrectAnswers(quiz);
  const questions = quiz.oneQuestionAtATime && !submitted ? [quiz.questions[current]].filter(Boolean) : quiz.questions;

  const submit = async () => {
    setError("");
    setSubmitting(true);
    try {
      if (preview) {
        setResult(await client.gradeQuizPreview(qid, answers));
      } else {
        const attempt = await client.submitQuizAttempt(qid, answers, accessCode);
        if (quiz.showCorrectAnswers === "NEVER") {
          router.push(`/courses/${cid}/quizzes/${qid}`);
          return;
        }
        setAttemptCount(attempt.attempt);
        setResult(attempt);
      }
    } catch (e) {
      setSubmitting(false);
      setError(axios.isAxiosError(e) ? e.response?.data?.message ?? e.message : "Unable to submit");
    }
  };

  return (
    <div id="wd-take-quiz" className="max-w-3xl">
      <h2 className="mb-2 text-2xl font-semibold">{quiz.title}</h2>
      {preview && (
        <p id="wd-quiz-preview-banner" className="mb-3 rounded bg-red-100 px-3 py-2 text-red-800">
          This is a preview of the published version of the quiz. Answers are not saved.
        </p>
      )}
      {result && (
        <div id="wd-quiz-score" className="mb-4 rounded border border-neutral-300 bg-neutral-50 p-3">
          Score: <b>{result.score} / {result.total}</b>
          {result.submittedAt && <> — submitted {new Date(result.submittedAt).toLocaleString()}</>}
          {!preview && <> — attempt {attemptCount} of {attemptsAllowed(quiz)}</>}
        </div>
      )}
      {error && <p className="mb-3 rounded bg-red-100 px-3 py-2 text-red-800">{error}</p>}

      {outOfAttempts && !result ? (
        <p>You have used all your attempts for this quiz.</p>
      ) : needsCode ? (
        <div className="flex items-center gap-2">
          <input
            id="wd-quiz-access-code"
            placeholder="Access code"
            className="rounded border border-neutral-300 px-3 py-1.5"
            value={accessCode}
            onChange={(e) => setAccessCode(e.target.value)}
          />
          <button type="button" className="rounded bg-red-600 px-3 py-1.5 text-white"
            onClick={() => (accessCode === quiz.accessCode ? setUnlocked(true) : setError("Incorrect access code"))}>
            Begin
          </button>
        </div>
      ) : (
        <>
          {questions.map((question) => (
            <QuestionView
              key={question._id}
              number={quiz.questions.indexOf(question) + 1}
              question={question}
              answer={answers[question._id]}
              onAnswer={(value) => setAnswers({ ...answers, [question._id]: value })}
              correct={result ? result.results[question._id] : undefined}
              showCorrect={showCorrect}
            />
          ))}
          {quiz.oneQuestionAtATime && !submitted && quiz.questions.length > 1 && (
            <div className="mb-3 flex justify-between">
              <button type="button" disabled={current === 0} onClick={() => setCurrent(current - 1)}
                className="rounded border border-neutral-300 px-3 py-1.5 disabled:opacity-40">◀ Previous</button>
              <span>Question {current + 1} of {quiz.questions.length}</span>
              <button type="button" disabled={current === quiz.questions.length - 1} onClick={() => setCurrent(current + 1)}
                className="rounded border border-neutral-300 px-3 py-1.5 disabled:opacity-40">Next ▶</button>
            </div>
          )}
          {!submitted && (
            <div className="flex justify-end">
              <button type="button" id="wd-submit-quiz" onClick={submit} disabled={submitting}
                className="rounded bg-red-600 px-4 py-2 text-white disabled:opacity-50">
                Submit Quiz
              </button>
            </div>
          )}
        </>
      )}

      <div className="mt-6 flex gap-2">
        {preview && (
          <Link href={`/courses/${cid}/quizzes/${qid}/edit?tab=questions`} id="wd-quiz-preview-edit"
            className="inline-flex items-center gap-1 rounded border border-neutral-300 bg-neutral-100 px-3 py-1.5 text-neutral-900 no-underline">
            <FaPencilAlt /> Edit Quiz
          </Link>
        )}
        <Link href={`/courses/${cid}/quizzes/${qid}`} className="rounded border border-neutral-300 px-3 py-1.5 text-neutral-900 no-underline">
          Back to Quizzes
        </Link>
      </div>
    </div>
  );
}

function QuestionView({
  number, question, answer, onAnswer, correct, showCorrect,
}: {
  number: number;
  question: Question;
  answer: string | boolean | undefined;
  onAnswer: (value: string | boolean) => void;
  correct: boolean | undefined;
  showCorrect: boolean;
}) {
  const graded = correct !== undefined;
  const border = !graded ? "border-neutral-300" : correct ? "border-green-600" : "border-red-600";
  const answerClass = (isCorrectOption: boolean, selected: boolean) =>
    graded && showCorrect && isCorrectOption
      ? "font-semibold text-green-700"
      : graded && selected && !correct
        ? "text-red-700 line-through"
        : "";

  return (
    <div className={`wd-quiz-question mb-4 rounded border-2 ${border} bg-white`}>
      <div className="flex items-center gap-2 border-b border-neutral-300 bg-neutral-100 p-3">
        {graded && (correct
          ? <span className="text-green-700" title="Correct">✓</span>
          : <span className="text-red-700" title="Incorrect">✗</span>)}
        <b>Question {number}: {question.title}</b>
        <span className="ml-auto">{question.points} pts</span>
      </div>
      <div className="p-3">
        <div className="mb-3" dangerouslySetInnerHTML={{ __html: question.question }} />
        {question.type === "MULTIPLE_CHOICE" && question.choices.map((choice) => (
          <label key={choice._id} className={`mb-1 flex items-center gap-2 ${answerClass(choice.correct, answer === choice._id)}`}>
            <input type="radio" name={`answer-${question._id}`} disabled={graded}
              checked={answer === choice._id} onChange={() => onAnswer(choice._id)} />
            {choice.text}
          </label>
        ))}
        {question.type === "TRUE_FALSE" && [true, false].map((value) => (
          <label key={String(value)} className={`mb-1 flex items-center gap-2 ${answerClass(question.correct === value, answer === value)}`}>
            <input type="radio" name={`answer-${question._id}`} disabled={graded}
              checked={answer === value} onChange={() => onAnswer(value)} />
            {value ? "True" : "False"}
          </label>
        ))}
        {question.type === "FILL_IN_BLANK" && (
          <>
            <input
              className={`rounded border px-3 py-1.5 ${graded ? (correct ? "border-green-600" : "border-red-600") : "border-neutral-300"}`}
              disabled={graded}
              value={typeof answer === "string" ? answer : ""}
              onChange={(e) => onAnswer(e.target.value)}
            />
            {graded && showCorrect && !correct && (
              <div className="mt-1 text-sm text-green-700">Correct answers: {question.answers.join(", ")}</div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
