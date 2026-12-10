export type QuestionType = "MULTIPLE_CHOICE" | "TRUE_FALSE" | "FILL_IN_BLANK";

export type Choice = { _id: string; text: string; correct: boolean };

export type Question = {
  _id: string;
  type: QuestionType;
  title: string;
  points: number;
  question: string;
  choices: Choice[];
  correct: boolean;
  answers: string[];
};

export type Quiz = {
  _id: string;
  course: string;
  title: string;
  description: string;
  published: boolean;
  quizType: string;
  assignmentGroup: string;
  shuffleAnswers: boolean;
  timeLimit: number;
  multipleAttempts: boolean;
  howManyAttempts: number;
  showCorrectAnswers: string;
  accessCode: string;
  oneQuestionAtATime: boolean;
  webcamRequired: boolean;
  lockQuestionsAfterAnswering: boolean;
  due?: string;
  available?: string;
  until?: string;
  questions: Question[];
};

// answers: { [questionId]: choiceId | boolean | string }
export type Answers = Record<string, string | boolean>;

export type Attempt = {
  _id: string;
  attempt: number;
  answers: Answers;
  results: Record<string, boolean>;
  score: number;
  total: number;
  submittedAt: string;
};

export const QUIZ_TYPES: Record<string, string> = {
  GRADED_QUIZ: "Graded Quiz",
  PRACTICE_QUIZ: "Practice Quiz",
  GRADED_SURVEY: "Graded Survey",
  UNGRADED_SURVEY: "Ungraded Survey",
};

export const ASSIGNMENT_GROUPS: Record<string, string> = {
  QUIZZES: "Quizzes",
  EXAMS: "Exams",
  ASSIGNMENTS: "Assignments",
  PROJECT: "Project",
};

export const SHOW_CORRECT_ANSWERS: Record<string, string> = {
  IMMEDIATELY: "Immediately after submitting",
  AFTER_DUE_DATE: "After the due date",
  NEVER: "Never",
};

export const QUESTION_TYPES: Record<QuestionType, string> = {
  MULTIPLE_CHOICE: "Multiple Choice",
  TRUE_FALSE: "True/False",
  FILL_IN_BLANK: "Fill in the Blank",
};

export const newId = () => crypto.randomUUID();

export const newQuestion = (): Question => ({
  _id: newId(),
  type: "MULTIPLE_CHOICE",
  title: "New Question",
  points: 1,
  question: "",
  choices: [
    { _id: newId(), text: "", correct: true },
    { _id: newId(), text: "", correct: false },
  ],
  correct: true,
  answers: [""],
});

export const totalPoints = (quiz: { questions: Question[] }) =>
  quiz.questions.reduce((sum, q) => sum + (Number(q.points) || 0), 0);

// Today's local date as YYYY-MM-DD, the same format as <input type="date">.
const today = () => new Date().toLocaleDateString("en-CA");

export const formatDate = (date?: string) =>
  date ? new Date(`${date}T00:00:00`).toLocaleDateString() : "—";

// "Closed" after the Until date, "Available" between Available and Until,
// "Not available until <date>" before the Available date.
export const availability = (quiz: Quiz) => {
  if (quiz.available && today() < quiz.available) {
    return `Not available until ${formatDate(quiz.available)}`;
  }
  if (quiz.until && today() > quiz.until) {
    return "Closed";
  }
  return "Available";
};

export const attemptsAllowed = (quiz: Quiz) =>
  quiz.multipleAttempts ? quiz.howManyAttempts : 1;

export const canShowCorrectAnswers = (quiz: Quiz) => {
  if (quiz.showCorrectAnswers === "IMMEDIATELY") return true;
  if (quiz.showCorrectAnswers === "AFTER_DUE_DATE") {
    return !!quiz.due && today() > quiz.due;
  }
  return false;
};
