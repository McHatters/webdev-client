"use client";

import { Suspense, useEffect, useState } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { FaPencilAlt, FaPlus, FaTrash } from "react-icons/fa";
import RichTextEditor from "../../RichTextEditor";
import QuestionEditor from "./QuestionEditor";
import * as client from "../../../../client";
import {
  ASSIGNMENT_GROUPS, QUESTION_TYPES, QUIZ_TYPES, SHOW_CORRECT_ANSWERS,
  newQuestion, totalPoints, type Question, type Quiz,
} from "../../quizUtils";

export default function QuizEditorPage() {
  return (
    <Suspense>
      <QuizEditor />
    </Suspense>
  );
}

function QuizEditor() {
  const { cid, qid } = useParams<{ cid: string; qid: string }>();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [tab, setTab] = useState(searchParams.get("tab") === "questions" ? "questions" : "details");
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [editing, setEditing] = useState<string[]>([]);

  useEffect(() => {
    client.findQuizById(qid).then(setQuiz);
  }, [qid]);

  if (!quiz) return null;

  const listPath = `/courses/${cid}/quizzes`;
  const set = (changes: Partial<Quiz>) => setQuiz({ ...quiz, ...changes });
  const input = "rounded border border-neutral-300 px-3 py-1.5";
  const label = "pt-1.5 pr-4 text-right align-top font-semibold";

  const save = async () => {
    await client.updateQuiz(quiz);
    router.push(`${listPath}/${qid}`);
  };
  const saveAndPublish = async () => {
    await client.updateQuiz({ ...quiz, published: true });
    router.push(listPath);
  };
  const cancel = () => router.push(listPath);

  const addQuestion = () => set({ questions: [...quiz.questions, newQuestion()] });
  const updateQuestion = (question: Question) => {
    set({ questions: quiz.questions.map((q) => (q._id === question._id ? question : q)) });
    setEditing(editing.filter((id) => id !== question._id));
  };
  const deleteQuestion = (questionId: string) =>
    set({ questions: quiz.questions.filter((q) => q._id !== questionId) });

  const tabClass = (name: string) =>
    `rounded-t border px-4 py-2 ${tab === name ? "border-neutral-300 border-b-white bg-white" : "border-transparent text-red-600"}`;

  return (
    <div id="wd-quiz-editor" className="max-w-4xl">
      <div className="mb-3 flex items-center justify-end gap-4 border-b border-neutral-300 pb-2">
        <span>Points <b>{totalPoints(quiz)}</b></span>
        <span>{quiz.published ? "✅ Published" : "🚫 Not Published"}</span>
      </div>
      <div className="-mb-px flex gap-1">
        <button type="button" id="wd-quiz-details-tab" className={tabClass("details")} onClick={() => setTab("details")}>
          Details
        </button>
        <button type="button" id="wd-quiz-questions-tab" className={tabClass("questions")} onClick={() => setTab("questions")}>
          Questions
        </button>
      </div>
      <div className="mb-4 border-t border-neutral-300 pt-4">
        {tab === "details" ? (
          <div id="wd-quiz-details-editor">
            <input
              id="wd-quiz-title"
              className={`${input} mb-3 w-full`}
              value={quiz.title}
              onChange={(e) => set({ title: e.target.value })}
            />
            <div className="mb-1">Quiz Instructions:</div>
            <RichTextEditor id="wd-quiz-description" value={quiz.description} onChange={(html) => set({ description: html })} />
            <table className="mt-4 w-full">
              <tbody>
                <tr>
                  <td className={label}>Quiz Type</td>
                  <td className="pb-3">
                    <select className={`${input} bg-white`} value={quiz.quizType}
                      onChange={(e) => set({ quizType: e.target.value })}>
                      {Object.entries(QUIZ_TYPES).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                    </select>
                  </td>
                </tr>
                <tr>
                  <td className={label}>Points</td>
                  <td className="pb-3 pt-1.5">{totalPoints(quiz)} <span className="text-sm text-neutral-500">(sum of question points)</span></td>
                </tr>
                <tr>
                  <td className={label}>Assignment Group</td>
                  <td className="pb-3">
                    <select className={`${input} bg-white`} value={quiz.assignmentGroup}
                      onChange={(e) => set({ assignmentGroup: e.target.value })}>
                      {Object.entries(ASSIGNMENT_GROUPS).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                    </select>
                  </td>
                </tr>
                <tr>
                  <td className={label}>Options</td>
                  <td className="pb-3">
                    <label className="mb-2 flex items-center gap-2">
                      <input type="checkbox" checked={quiz.shuffleAnswers}
                        onChange={(e) => set({ shuffleAnswers: e.target.checked })} />
                      Shuffle Answers
                    </label>
                    <label className="mb-2 flex items-center gap-2">
                      Time Limit
                      <input type="number" min={0} className={`${input} w-20`} value={quiz.timeLimit}
                        onChange={(e) => set({ timeLimit: Number(e.target.value) })} />
                      Minutes
                    </label>
                    <div className="mb-2 rounded border border-neutral-300 p-2">
                      <label className="flex items-center gap-2">
                        <input type="checkbox" checked={quiz.multipleAttempts}
                          onChange={(e) => set({ multipleAttempts: e.target.checked })} />
                        Allow Multiple Attempts
                      </label>
                      {quiz.multipleAttempts && (
                        <label className="mt-2 flex items-center gap-2">
                          How Many Attempts
                          <input type="number" min={1} className={`${input} w-20`} value={quiz.howManyAttempts}
                            onChange={(e) => set({ howManyAttempts: Number(e.target.value) })} />
                        </label>
                      )}
                    </div>
                    <label className="mb-2 flex items-center gap-2">
                      Show Correct Answers
                      <select className={`${input} bg-white`} value={quiz.showCorrectAnswers}
                        onChange={(e) => set({ showCorrectAnswers: e.target.value })}>
                        {Object.entries(SHOW_CORRECT_ANSWERS).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                      </select>
                    </label>
                    <label className="mb-2 flex items-center gap-2">
                      Access Code
                      <input className={input} value={quiz.accessCode} placeholder="None"
                        onChange={(e) => set({ accessCode: e.target.value })} />
                    </label>
                    <label className="mb-2 flex items-center gap-2">
                      <input type="checkbox" checked={quiz.oneQuestionAtATime}
                        onChange={(e) => set({ oneQuestionAtATime: e.target.checked })} />
                      One Question at a Time
                    </label>
                    <label className="mb-2 flex items-center gap-2">
                      <input type="checkbox" checked={quiz.webcamRequired}
                        onChange={(e) => set({ webcamRequired: e.target.checked })} />
                      Webcam Required
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="checkbox" checked={quiz.lockQuestionsAfterAnswering}
                        onChange={(e) => set({ lockQuestionsAfterAnswering: e.target.checked })} />
                      Lock Questions After Answering
                    </label>
                  </td>
                </tr>
                <tr>
                  <td className={label}>Assign</td>
                  <td className="pb-3">
                    <div className="rounded border border-neutral-300 p-3">
                      <label htmlFor="wd-quiz-due" className="font-semibold">Due</label>
                      <input id="wd-quiz-due" type="date" className={`${input} mb-2 block w-full`} value={quiz.due ?? ""}
                        onChange={(e) => set({ due: e.target.value })} />
                      <div className="flex gap-2">
                        <div className="flex-1">
                          <label htmlFor="wd-quiz-available" className="font-semibold">Available from</label>
                          <input id="wd-quiz-available" type="date" className={`${input} block w-full`} value={quiz.available ?? ""}
                            onChange={(e) => set({ available: e.target.value })} />
                        </div>
                        <div className="flex-1">
                          <label htmlFor="wd-quiz-until" className="font-semibold">Until</label>
                          <input id="wd-quiz-until" type="date" className={`${input} block w-full`} value={quiz.until ?? ""}
                            onChange={(e) => set({ until: e.target.value })} />
                        </div>
                      </div>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        ) : (
          <div id="wd-quiz-questions-editor">
            {quiz.questions.length === 0 && (
              <p className="mb-3 text-neutral-600">This quiz has no questions yet. Click <b>+ New Question</b> to add one.</p>
            )}
            <ul className="m-0 list-none p-0">
              {quiz.questions.map((question, index) => (
                <li key={question._id} className="mb-3">
                  {editing.includes(question._id) ? (
                    <QuestionEditor
                      question={question}
                      onSave={updateQuestion}
                      onCancel={() => setEditing(editing.filter((id) => id !== question._id))}
                    />
                  ) : (
                    <div className="wd-question-preview rounded border border-neutral-300 bg-white">
                      <div className="flex items-center gap-2 border-b border-neutral-300 bg-neutral-100 p-3">
                        <b>Question {index + 1}: {question.title}</b>
                        <span className="text-sm text-neutral-600">({QUESTION_TYPES[question.type]})</span>
                        <span className="ml-auto">{question.points} pts</span>
                        <FaPencilAlt className="cursor-pointer text-blue-600" title="Edit question"
                          onClick={() => setEditing([...editing, question._id])} />
                        <FaTrash className="cursor-pointer text-red-600" title="Delete question"
                          onClick={() => deleteQuestion(question._id)} />
                      </div>
                      <div className="p-3" dangerouslySetInnerHTML={{ __html: question.question || "<i>No question text yet</i>" }} />
                    </div>
                  )}
                </li>
              ))}
            </ul>
            <div className="flex justify-center">
              <button type="button" id="wd-new-question" onClick={addQuestion}
                className="inline-flex items-center gap-1 rounded border border-neutral-300 bg-neutral-100 px-3 py-1.5">
                <FaPlus /> New Question
              </button>
            </div>
          </div>
        )}
      </div>
      <div className="flex justify-end gap-2 border-t border-neutral-300 pt-3">
        <button type="button" id="wd-quiz-cancel" onClick={cancel}
          className="rounded border border-neutral-300 bg-neutral-100 px-3 py-1.5 text-sm">
          Cancel
        </button>
        <button type="button" id="wd-quiz-save-publish" onClick={saveAndPublish}
          className="rounded border border-neutral-300 bg-neutral-100 px-3 py-1.5 text-sm">
          Save &amp; Publish
        </button>
        <button type="button" id="wd-quiz-save" onClick={save}
          className="rounded bg-red-600 px-3 py-1.5 text-sm text-white">
          Save
        </button>
      </div>
    </div>
  );
}
