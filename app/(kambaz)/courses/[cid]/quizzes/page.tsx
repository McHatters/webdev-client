"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { FaPlus, FaRocket } from "react-icons/fa";
import { IoEllipsisVertical } from "react-icons/io5";
import { isFaculty, useAccountContext } from "../../../account/AccountContext";
import * as client from "../../client";
import { availability, formatDate, totalPoints, type Attempt, type Quiz } from "./quizUtils";

type SortKey = "name" | "due" | "available";

export default function Quizzes() {
  const { cid } = useParams<{ cid: string }>();
  const router = useRouter();
  const { currentUser } = useAccountContext();
  const faculty = isFaculty(currentUser);
  const [quizzes, setQuizzes] = useState<Quiz[]>([]);
  const [lastAttempts, setLastAttempts] = useState<Record<string, Attempt>>({});
  const [menuFor, setMenuFor] = useState<string | null>(null);
  const [sortKey, setSortKey] = useState<SortKey | null>(null);

  useEffect(() => {
    client.findQuizzesForCourse(cid).then(setQuizzes);
    if (currentUser && !faculty) {
      client.findMyLastQuizAttempts(cid).then(setLastAttempts);
    }
  }, [cid, currentUser, faculty]);

  const onAddQuiz = async () => {
    const created = await client.createQuizForCourse(cid, { title: "Unnamed Quiz" });
    router.push(`/courses/${cid}/quizzes/${created._id}/edit`);
  };
  const onDeleteQuiz = async (quizId: string) => {
    await client.deleteQuiz(quizId);
    setQuizzes(quizzes.filter((q) => q._id !== quizId));
  };
  const onTogglePublish = async (quiz: Quiz) => {
    const saved = await client.updateQuiz({ ...quiz, published: !quiz.published });
    setQuizzes(quizzes.map((q) => (q._id === quiz._id ? saved : q)));
  };

  const sorted = [...quizzes].sort((a, b) => {
    if (sortKey === "name") return a.title.localeCompare(b.title);
    if (sortKey === "due") return (a.due ?? "").localeCompare(b.due ?? "");
    if (sortKey === "available") return (a.available ?? "").localeCompare(b.available ?? "");
    return 0;
  });

  const menuItem = "block w-full px-4 py-2 text-left text-sm hover:bg-neutral-100";

  return (
    <div id="wd-quizzes">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <input
          placeholder="Search for Quiz"
          id="wd-search-quiz"
          className="rounded border py-1.5 px-3 text-sm"
        />
        {faculty && (
          <button
            id="wd-add-quiz"
            type="button"
            onClick={onAddQuiz}
            className="inline-flex items-center gap-1 rounded bg-red-600 px-3 py-1.5 text-sm font-medium text-white"
          >
            <FaPlus /> Quiz
          </button>
        )}
      </div>
      <h3
        id="wd-quizzes-title"
        className="mb-3 flex items-center justify-between rounded bg-neutral-200 p-3 text-lg"
      >
        <span>Assignment Quizzes</span>
        {sortKey && <span className="text-sm text-neutral-600">Sorted by {sortKey}</span>}
      </h3>
      {sorted.length === 0 && (
        <p id="wd-quizzes-empty" className="rounded border border-dashed border-neutral-400 p-4 text-neutral-600">
          {faculty
            ? <>No quizzes yet. Click the <b>+ Quiz</b> button to add a quiz.</>
            : "No quizzes are available in this course yet."}
        </p>
      )}
      <ul id="wd-quiz-list" className="m-0 list-none p-0">
        {sorted.map((quiz) => {
          const last = lastAttempts[quiz._id];
          return (
            <li
              key={quiz._id}
              className="wd-quiz-list-item mb-3 flex items-start gap-3 border border-neutral-300 border-l-[3px] border-l-green-600 bg-white p-3"
            >
              <FaRocket className="mt-1 shrink-0 text-xl text-green-700" />
              <div className="min-w-0">
                <Link
                  href={`/courses/${cid}/quizzes/${quiz._id}`}
                  className="wd-quiz-link font-semibold text-neutral-900 no-underline"
                >
                  {quiz.title}
                </Link>
                <div className="mt-1 text-sm text-neutral-600">
                  <b>{availability(quiz)}</b> | Due {formatDate(quiz.due)} | {totalPoints(quiz)} pts
                  {" "}| {quiz.questions.length} Questions
                  {!faculty && last && <> | Score: <b>{last.score}/{last.total}</b></>}
                </div>
              </div>
              {faculty && (
                <div className="relative ml-auto flex shrink-0 items-center gap-3">
                  <button
                    type="button"
                    className="wd-quiz-publish text-lg"
                    title={quiz.published ? "Published (click to unpublish)" : "Unpublished (click to publish)"}
                    onClick={() => onTogglePublish(quiz)}
                  >
                    {quiz.published ? "✅" : "🚫"}
                  </button>
                  <IoEllipsisVertical
                    className="wd-quiz-menu cursor-pointer text-xl"
                    onClick={() => setMenuFor(menuFor === quiz._id ? null : quiz._id)}
                  />
                  {menuFor === quiz._id && (
                    <>
                      <div className="fixed inset-0 z-10" onClick={() => setMenuFor(null)} />
                      <div className="wd-quiz-context-menu absolute right-0 top-7 z-20 w-56 rounded border border-neutral-300 bg-white shadow-lg">
                        <button type="button" className={menuItem}
                          onClick={() => router.push(`/courses/${cid}/quizzes/${quiz._id}`)}>
                          Edit
                        </button>
                        <button type="button" className={`${menuItem} text-red-600`}
                          onClick={() => { setMenuFor(null); onDeleteQuiz(quiz._id); }}>
                          Delete
                        </button>
                        <button type="button" className={menuItem}
                          onClick={() => { setMenuFor(null); onTogglePublish(quiz); }}>
                          {quiz.published ? "Unpublish" : "Publish"}
                        </button>
                        <div className="border-t border-neutral-200 px-4 pt-2 text-xs uppercase text-neutral-500">Sort</div>
                        {(["name", "due", "available"] as SortKey[]).map((key) => (
                          <button key={key} type="button" className={menuItem}
                            onClick={() => { setSortKey(key); setMenuFor(null); }}>
                            Sort by {key === "name" ? "name" : key === "due" ? "due date" : "available date"}
                          </button>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
