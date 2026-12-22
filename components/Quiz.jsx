"use client";

import { useMemo, useState } from "react";
import { TOPICS, QUESTIONS } from "@/lib/data";
import { getSubtopic, getSubtopicsForTopic } from "@/lib/subtopics";
import QuestionText from "./QuestionText";

const LETTERS = ["A", "B", "C", "D", "E"];

const selectClass =
  "w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200";

function shuffle(array) {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export default function Quiz({ onFinish, questions = QUESTIONS, initialTopic = "all" }) {
  const [phase, setPhase] = useState("setup");
  const [topic, setTopic] = useState(
    initialTopic && TOPICS.some((t) => t.id === initialTopic) ? initialTopic : "all"
  );
  const [subtopic, setSubtopic] = useState("all");
  const [difficulty, setDifficulty] = useState("all");
  const [count, setCount] = useState("10");
  const [list, setList] = useState([]);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [result, setResult] = useState(null);

  const subtopicOptions = getSubtopicsForTopic(topic);

  const pool = useMemo(
    () =>
      questions.filter(
        (q) =>
          (topic === "all" || q.topic === topic) &&
          (subtopic === "all" || getSubtopic(q) === subtopic) &&
          (difficulty === "all" || q.difficulty === difficulty)
      ),
    [topic, subtopic, difficulty, questions]
  );

  const begin = (questions) => {
    setList(questions);
    setIndex(0);
    setSelected(null);
    setAnswers([]);
    setResult(null);
    setPhase("running");
  };

  const start = () => {
    const shuffled = shuffle(pool);
    const amount = count === "all" ? shuffled.length : Math.min(Number(count), shuffled.length);
    begin(shuffled.slice(0, amount));
  };

  const repeat = () => {
    begin(shuffle(list));
  };

  const choose = (i) => {
    if (selected !== null) return;
    setSelected(i);
    setAnswers((prev) => [...prev, i]);
  };

  const next = () => {
    if (selected === null) return;

    if (index + 1 >= list.length) {
      const correct = answers.reduce(
        (acc, ans, i) => acc + (ans === list[i].answer ? 1 : 0),
        0
      );
      const entry = {
        date: new Date().toISOString(),
        total: list.length,
        correct,
        topic,
      };
      setResult({ correct, total: list.length, answers: [...answers] });
      onFinish(entry);
      setPhase("result");
      return;
    }

    setIndex((i) => i + 1);
    setSelected(null);
  };

  if (phase === "setup") {
    return (
      <div className="animate-fade-in">
        <h1 className="text-2xl font-black sm:text-3xl">Quiz</h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Monte um simulado com correção imediata e comentários.
        </p>

        <div className="mt-6 max-w-2xl rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300">
                Disciplina
              </label>
              <select
                value={topic}
                onChange={(e) => {
                  setTopic(e.target.value);
                  setSubtopic("all");
                }}
                className={selectClass}
              >
                <option value="all">Todas as disciplinas</option>
                {TOPICS.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.priority}º · {t.name}
                  </option>
                ))}
              </select>
            </div>

            {subtopicOptions.length > 0 && (
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300">
                  Assunto
                </label>
                <select
                  value={subtopic}
                  onChange={(e) => setSubtopic(e.target.value)}
                  className={selectClass}
                >
                  <option value="all">Todos os assuntos</option>
                  {subtopicOptions.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300">
                Dificuldade
              </label>
              <select
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value)}
                className={selectClass}
              >
                <option value="all">Todas</option>
                <option value="Fácil">Fácil</option>
                <option value="Médio">Médio</option>
                <option value="Difícil">Difícil</option>
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300">
                Quantidade de questões
              </label>
              <select value={count} onChange={(e) => setCount(e.target.value)} className={selectClass}>
                <option value="5">5 questões</option>
                <option value="10">10 questões</option>
                <option value="15">15 questões</option>
                <option value="20">20 questões</option>
                <option value="all">Todas disponíveis</option>
              </select>
            </div>

            <div className="flex items-end">
              <div className="w-full rounded-xl bg-slate-50 px-3 py-2.5 text-sm text-slate-500 dark:bg-slate-950/60 dark:text-slate-400">
                <strong className="text-slate-800 dark:text-slate-100">{pool.length}</strong>{" "}
                questão(ões) disponível(is)
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={start}
            disabled={pool.length === 0}
            className="mt-5 w-full rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-4 py-3 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Iniciar quiz
          </button>

          {pool.length === 0 && (
            <p className="mt-3 text-center text-sm text-rose-600 dark:text-rose-400">
              Não há questões com esses filtros. Altere as opções.
            </p>
          )}
        </div>

        <p className="mt-4 max-w-2xl text-xs text-slate-400 dark:text-slate-500">
          Dica: as questões são embaralhadas a cada simulado, então você pode repetir o quiz
          várias vezes sem decorar a ordem.
        </p>
      </div>
    );
  }

  if (phase === "result" && result) {
    const pct = Math.round((result.correct / result.total) * 100);
    const message =
      pct >= 80
        ? "Excelente desempenho!"
        : pct >= 60
          ? "Bom caminho, siga revisando."
          : "Hora de reforçar os estudos.";

    return (
      <div className="animate-fade-in">
        <h1 className="text-2xl font-black sm:text-3xl">Resultado do quiz</h1>

        <div className="mt-5 flex flex-col items-center gap-4 rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:flex-row sm:text-left">
          <div className="grid h-28 w-28 shrink-0 place-items-center rounded-full border-8 border-blue-100 dark:border-blue-500/20">
            <span className="text-2xl font-black text-blue-600 dark:text-blue-400">{pct}%</span>
          </div>
          <div>
            <p className="text-lg font-bold">
              {result.correct} de {result.total} corretas
            </p>
            <p className="mt-1.5 flex flex-wrap justify-center gap-2 text-xs font-semibold sm:justify-start">
              <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300">
                {result.correct} acerto(s)
              </span>
              <span className="rounded-full bg-rose-50 px-2.5 py-1 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300">
                {result.total - result.correct} erro(s)
              </span>
            </p>
            <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">{message}</p>
          </div>
          <div className="flex flex-wrap gap-2 sm:ml-auto">
            <button
              type="button"
              onClick={repeat}
              className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              Repetir
            </button>
            <button
              type="button"
              onClick={() => setPhase("setup")}
              className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              Novo quiz
            </button>
          </div>
        </div>

        <h2 className="mt-8 text-lg font-bold">Revisão comentada</h2>
        <div className="mt-3 space-y-3">
          {list.map((q, i) => {
            const chosen = result.answers[i];
            const ok = chosen === q.answer;
            return (
              <div
                key={q.id}
                className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900"
              >
                <QuestionText
                  text={q.question}
                  prefix={
                    <span
                      className={`mr-2 inline-grid h-5 w-5 place-items-center rounded-full text-[11px] font-bold text-white ${
                        ok ? "bg-emerald-500" : "bg-rose-500"
                      }`}
                    >
                      {i + 1}
                    </span>
                  }
                  className="text-sm font-semibold"
                />
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                  Sua resposta:{" "}
                  <strong className={ok ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400"}>
                    {LETTERS[chosen]}
                  </strong>
                  {" · "}
                  Correta:{" "}
                  <strong className="text-emerald-600 dark:text-emerald-400">
                    {LETTERS[q.answer]}
                  </strong>
                </p>
                <p className="mt-2 rounded-lg bg-slate-50 p-3 text-sm leading-relaxed text-slate-600 dark:bg-slate-950/60 dark:text-slate-300">
                  {q.explanation}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  const q = list[index];
  const answered = selected !== null;
  const topicInfo = TOPICS.find((t) => t.id === q.topic);

  return (
    <div className="animate-fade-in">
      <div className="flex items-center justify-between gap-3">
        <h1 className="text-xl font-black sm:text-2xl">
          Questão {index + 1}
          <span className="text-slate-400"> / {list.length}</span>
        </h1>
        <button
          type="button"
          onClick={() => setPhase("setup")}
          className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-500 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-800"
        >
          Sair
        </button>
      </div>

      <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
        <div
          className="h-full rounded-full bg-gradient-to-r from-blue-500 to-violet-500 transition-all"
          style={{ width: `${((index + (answered ? 1 : 0)) / list.length) * 100}%` }}
        />
      </div>

      <div className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className="rounded-full px-2.5 py-1 text-[11px] font-semibold text-white"
            style={{ backgroundColor: topicInfo?.color || "#475569" }}
          >
            {topicInfo?.name}
          </span>
          <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
            {q.difficulty}
          </span>
          {getSubtopic(q) && (
            <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
              {getSubtopic(q)}
            </span>
          )}
        </div>

        <div className="mt-4">
          <QuestionText text={q.question} className="text-base font-semibold leading-relaxed" />
        </div>

        <ul className="mt-5 grid gap-2.5">
          {q.options.map((opt, i) => {
            const isSelected = selected === i;
            const isCorrect = i === q.answer;
            let cls =
              "border-slate-200 hover:border-blue-300 hover:bg-blue-50/60 dark:border-slate-700 dark:hover:border-blue-700 dark:hover:bg-blue-500/5";
            let letter =
              "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300";

            if (answered) {
              if (isCorrect) {
                cls = "border-emerald-400 bg-emerald-50 dark:border-emerald-500/60 dark:bg-emerald-500/10";
                letter = "bg-emerald-500 text-white";
              } else if (isSelected) {
                cls = "border-rose-400 bg-rose-50 dark:border-rose-500/60 dark:bg-rose-500/10";
                letter = "bg-rose-500 text-white";
              } else {
                cls = "border-slate-200 opacity-70 dark:border-slate-700";
              }
            }

            return (
              <li key={i}>
                <button
                  type="button"
                  onClick={() => choose(i)}
                  className={`flex w-full items-start gap-3 rounded-xl border px-3.5 py-3 text-left text-sm transition ${cls} ${
                    answered ? "cursor-default" : ""
                  }`}
                >
                  <span
                    className={`grid h-6 w-6 shrink-0 place-items-center rounded-lg text-xs font-bold ${letter}`}
                  >
                    {LETTERS[i]}
                  </span>
                  <span className="pt-0.5 leading-relaxed">{opt}</span>
                </button>
              </li>
            );
          })}
        </ul>

        {answered && (
          <div className="mt-4 rounded-xl bg-slate-50 p-4 dark:bg-slate-950/60">
            <p
              className={`text-sm font-bold ${
                selected === q.answer
                  ? "text-emerald-600 dark:text-emerald-400"
                  : "text-rose-600 dark:text-rose-400"
              }`}
            >
              {selected === q.answer
                ? "Resposta correta!"
                : `Resposta incorreta. Gabarito: ${LETTERS[q.answer]}.`}
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {q.explanation}
            </p>
          </div>
        )}

        <div className="mt-5 flex justify-end">
          <button
            type="button"
            onClick={next}
            disabled={!answered}
            className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {index + 1 >= list.length ? "Ver resultado" : "Próxima questão"}
          </button>
        </div>
      </div>
    </div>
  );
}
