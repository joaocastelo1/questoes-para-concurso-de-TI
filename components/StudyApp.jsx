"use client";

import { useEffect, useState } from "react";
import Dashboard from "./Dashboard";
import Questions from "./Questions";
import Quiz from "./Quiz";
import Simulados from "./Simulados";
import Flashcards from "./Flashcards";
import Bizus from "./Bizus";
import Edital from "./Edital";
import { useQuestionBank } from "@/lib/useQuestionBank";

const STORAGE_KEY = "infoconcurso.pi.v2";

const DEFAULT_STATE = {
  answered: {},
  favorites: [],
  knownCards: [],
  quizHistory: [],
  simuladoHistory: [],
  answerLog: [],
  theme: "light",
};

const TABS = [
  { id: "dashboard", label: "Painel" },
  { id: "edital", label: "Edital PDF" },
  { id: "questoes", label: "Questões" },
  { id: "simulados", label: "Simulados" },
  { id: "quiz", label: "Quiz" },
  { id: "flashcards", label: "Flashcards" },
  { id: "bizus", label: "Bizus & Banca" },
];

export default function StudyApp() {
  const [state, setState] = useState(DEFAULT_STATE);
  const [ready, setReady] = useState(false);
  const [tab, setTab] = useState("dashboard");
  const [questionsTopic, setQuestionsTopic] = useState("all");
  const [quizSetup, setQuizSetup] = useState({ topic: "all", key: 0 });
  const { questions, flashcards, source } = useQuestionBank();

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        setState({ ...DEFAULT_STATE, ...parsed });
      }
    } catch (err) {
      /* estado corrompido: ignora */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (err) {
      /* armazenamento indisponível */
    }
    document.documentElement.classList.toggle("dark", state.theme === "dark");
  }, [state, ready]);

  const answerQuestion = (id, choice) => {
    setState((s) => {
      const question = questions.find((q) => q.id === id);
      const logEntry = question
        ? {
            date: new Date().toISOString(),
            questionId: id,
            topic: question.topic,
            correct: choice === question.answer,
          }
        : null;
      const answerLog = logEntry
        ? [...(s.answerLog || []), logEntry].slice(-2000)
        : s.answerLog || [];
      return {
        ...s,
        answered: { ...s.answered, [id]: choice },
        answerLog,
      };
    });
  };

  const resetQuestion = (id) => {
    setState((s) => {
      const answered = { ...s.answered };
      delete answered[id];
      return { ...s, answered };
    });
  };

  const toggleFavorite = (id) => {
    setState((s) => ({
      ...s,
      favorites: s.favorites.includes(id)
        ? s.favorites.filter((f) => f !== id)
        : [...s.favorites, id],
    }));
  };

  const toggleKnownCard = (id) => {
    setState((s) => ({
      ...s,
      knownCards: s.knownCards.includes(id)
        ? s.knownCards.filter((c) => c !== id)
        : [...s.knownCards, id],
    }));
  };

  const addQuizResult = (entry) => {
    setState((s) => ({
      ...s,
      quizHistory: [entry, ...s.quizHistory].slice(0, 30),
    }));
  };

  const addSimuladoResult = (entry) => {
    setState((s) => ({
      ...s,
      simuladoHistory: [entry, ...(s.simuladoHistory || [])].slice(0, 30),
    }));
  };

  const toggleTheme = () => {
    setState((s) => ({ ...s, theme: s.theme === "dark" ? "light" : "dark" }));
  };

  const resetAll = () => {
    setState((s) => ({ ...DEFAULT_STATE, theme: s.theme }));
  };

  const openTopic = (topicId) => {
    setQuestionsTopic(topicId);
    setTab("questoes");
  };

  const openQuiz = (topicId = "all") => {
    setQuizSetup((prev) => ({ topic: topicId, key: prev.key + 1 }));
    setTab("quiz");
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
      <header className="sticky top-0 z-30 border-b border-slate-200/70 bg-white/85 backdrop-blur dark:border-slate-800 dark:bg-slate-950/85">
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3">
          <button
            type="button"
            onClick={() => setTab("dashboard")}
            className="flex items-center gap-3 text-left"
          >
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-blue-600 to-violet-600 text-sm font-bold text-white shadow-lg shadow-blue-600/25">
              TI
            </span>
            <span className="leading-tight">
              <span className="block text-sm font-bold sm:text-base">InfoConcurso PI</span>
              <span className="block text-[11px] text-slate-500 dark:text-slate-400 sm:text-xs">
                Técnico de Informática · COPESE/UFPI
              </span>
            </span>
          </button>

          <nav className="ml-auto hidden items-center gap-1 rounded-full bg-slate-100 p-1 dark:bg-slate-900 sm:flex">
            {TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
                  tab === t.id
                    ? "bg-white text-blue-700 shadow dark:bg-slate-800 dark:text-blue-300"
                    : "text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                }`}
              >
                {t.label}
              </button>
            ))}
          </nav>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Alternar tema"
            title="Alternar tema"
            className="ml-auto grid h-10 w-10 place-items-center rounded-full border border-slate-200 text-slate-600 transition hover:bg-slate-100 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-900 sm:ml-2"
          >
            {state.theme === "dark" ? <SunIcon /> : <MoonIcon />}
          </button>
        </div>

        <nav className="flex gap-1 overflow-x-auto px-4 pb-3 sm:hidden">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`whitespace-nowrap rounded-full px-3.5 py-1.5 text-sm font-medium transition ${
                tab === t.id
                  ? "bg-blue-600 text-white shadow"
                  : "bg-slate-100 text-slate-600 dark:bg-slate-900 dark:text-slate-300"
              }`}
            >
              {t.label}
            </button>
          ))}
        </nav>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">
        {tab === "dashboard" && (
          <Dashboard
            state={state}
            onOpenTopic={openTopic}
            onGoTab={setTab}
            onResetAll={resetAll}
            questions={questions}
            flashcards={flashcards}
            simuladoHistory={state.simuladoHistory || []}
          />
        )}

        {tab === "edital" && (
          <Edital onOpenTopic={openTopic} onStartQuiz={openQuiz} />
        )}

        {tab === "questoes" && (
          <Questions
            state={state}
            topic={questionsTopic}
            onTopicChange={setQuestionsTopic}
            onAnswer={answerQuestion}
            onReset={resetQuestion}
            onToggleFavorite={toggleFavorite}
            questions={questions}
          />
        )}

        {tab === "simulados" && (
          <Simulados
            questions={questions}
            history={state.simuladoHistory || []}
            onFinish={addSimuladoResult}
          />
        )}

        {tab === "quiz" && (
          <Quiz
            key={quizSetup.key}
            initialTopic={quizSetup.topic}
            onFinish={addQuizResult}
            questions={questions}
          />
        )}

        {tab === "flashcards" && (
          <Flashcards
            state={state}
            onToggleKnown={toggleKnownCard}
            flashcards={flashcards}
          />
        )}

        {tab === "bizus" && <Bizus />}
      </main>

      <footer className="border-t border-slate-200 bg-white py-6 dark:border-slate-800 dark:bg-slate-950">
        <div className="mx-auto max-w-6xl px-4 text-center text-xs text-slate-500 dark:text-slate-400">
          <p>
            Conteúdo de estudo baseado no edital do Concurso Unificado do Piauí (COPESE/UFPI) —
            Técnico de Informática.
          </p>
          <p className="mt-1">
            Progresso salvo apenas neste navegador.{" "}
            {source === "remote"
              ? "Questões carregadas do banco online (Supabase)."
              : "Usando o banco de questões local."}{" "}
            Material de apoio, não substitui o edital oficial.
          </p>
        </div>
      </footer>
    </div>
  );
}

function SunIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.66 6.34l1.41-1.41" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}
