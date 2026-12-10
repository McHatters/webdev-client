"use client";

import { useState } from "react";
import { FaPlus, FaTrash } from "react-icons/fa";
import RichTextEditor from "../../RichTextEditor";
import { QUESTION_TYPES, newId, type Question, type QuestionType } from "../../quizUtils";

export default function QuestionEditor({
  question,
  onSave,
  onCancel,
}: {
  question: Question;
  onSave: (question: Question) => void;
  onCancel: () => void;
}) {
  const [q, setQ] = useState<Question>(question);
  const input = "rounded border border-neutral-300 px-2 py-1";

  const setChoice = (choiceId: string, changes: Partial<Question["choices"][number]>) =>
    setQ({ ...q, choices: q.choices.map((c) => (c._id === choiceId ? { ...c, ...changes } : c)) });
  const markCorrect = (choiceId: string) =>
    setQ({ ...q, choices: q.choices.map((c) => ({ ...c, correct: c._id === choiceId })) });
  const setAnswer = (index: number, text: string) =>
    setQ({ ...q, answers: q.answers.map((a, i) => (i === index ? text : a)) });

  return (
    <div className="wd-question-editor rounded border border-neutral-400 bg-white">
      <div className="flex flex-wrap items-center gap-2 border-b border-neutral-300 bg-neutral-100 p-3">
        <input
          className={`${input} flex-1`}
          value={q.title}
          placeholder="Question title"
          onChange={(e) => setQ({ ...q, title: e.target.value })}
        />
        <select
          className={`${input} bg-white`}
          value={q.type}
          onChange={(e) => setQ({ ...q, type: e.target.value as QuestionType })}
        >
          {Object.entries(QUESTION_TYPES).map(([value, label]) => (
            <option key={value} value={value}>{label}</option>
          ))}
        </select>
        <label className="ml-auto flex items-center gap-1">
          pts:
          <input
            type="number"
            min={0}
            className={`${input} w-20`}
            value={q.points}
            onChange={(e) => setQ({ ...q, points: Number(e.target.value) })}
          />
        </label>
      </div>

      <div className="p-3">
        <p className="mb-2 text-sm text-neutral-600">
          {q.type === "MULTIPLE_CHOICE" && "Enter your question and multiple answers, then select the one correct answer."}
          {q.type === "TRUE_FALSE" && "Enter your question text, then select if True or False is the correct answer."}
          {q.type === "FILL_IN_BLANK" && "Enter your question text, then define all possible correct answers for the blank. Answers are not case sensitive."}
        </p>
        <h4 className="mb-1 font-semibold">Question:</h4>
        <RichTextEditor value={q.question} onChange={(html) => setQ({ ...q, question: html })} />

        <h4 className="mb-1 mt-4 font-semibold">Answers:</h4>
        {q.type === "MULTIPLE_CHOICE" && (
          <>
            {q.choices.map((choice) => (
              <div key={choice._id} className="mb-2 flex items-center gap-2">
                <input
                  type="radio"
                  name={`correct-${q._id}`}
                  checked={choice.correct}
                  onChange={() => markCorrect(choice._id)}
                  title="Correct answer"
                />
                <span className={`w-36 text-sm ${choice.correct ? "font-semibold text-green-700" : ""}`}>
                  {choice.correct ? "Correct Answer" : "Possible Answer"}
                </span>
                <textarea
                  rows={1}
                  className={`${input} flex-1`}
                  value={choice.text}
                  onChange={(e) => setChoice(choice._id, { text: e.target.value })}
                />
                <FaTrash
                  className="cursor-pointer text-red-600"
                  title="Remove answer"
                  onClick={() => setQ({ ...q, choices: q.choices.filter((c) => c._id !== choice._id) })}
                />
              </div>
            ))}
            <button
              type="button"
              className="flex items-center gap-1 text-sm text-red-600"
              onClick={() => setQ({ ...q, choices: [...q.choices, { _id: newId(), text: "", correct: q.choices.length === 0 }] })}
            >
              <FaPlus /> Add Another Answer
            </button>
          </>
        )}
        {q.type === "TRUE_FALSE" && (
          <div className="flex flex-col gap-2">
            {[true, false].map((value) => (
              <label key={String(value)} className={`flex items-center gap-2 ${q.correct === value ? "font-semibold text-green-700" : ""}`}>
                <input
                  type="radio"
                  name={`tf-${q._id}`}
                  checked={q.correct === value}
                  onChange={() => setQ({ ...q, correct: value })}
                />
                {value ? "True" : "False"}
              </label>
            ))}
          </div>
        )}
        {q.type === "FILL_IN_BLANK" && (
          <>
            {q.answers.map((answer, index) => (
              <div key={index} className="mb-2 flex items-center gap-2">
                <span className="w-36 text-sm">Possible Answer</span>
                <input
                  className={`${input} flex-1`}
                  value={answer}
                  onChange={(e) => setAnswer(index, e.target.value)}
                />
                <FaTrash
                  className="cursor-pointer text-red-600"
                  title="Remove answer"
                  onClick={() => setQ({ ...q, answers: q.answers.filter((_, i) => i !== index) })}
                />
              </div>
            ))}
            <button
              type="button"
              className="flex items-center gap-1 text-sm text-red-600"
              onClick={() => setQ({ ...q, answers: [...q.answers, ""] })}
            >
              <FaPlus /> Add Another Answer
            </button>
          </>
        )}

        <div className="mt-4 flex gap-2">
          <button type="button" onClick={onCancel} className="rounded border border-neutral-300 bg-neutral-100 px-3 py-1.5 text-sm">
            Cancel
          </button>
          <button type="button" onClick={() => onSave(q)} className="rounded bg-red-600 px-3 py-1.5 text-sm text-white">
            Update Question
          </button>
        </div>
      </div>
    </div>
  );
}
