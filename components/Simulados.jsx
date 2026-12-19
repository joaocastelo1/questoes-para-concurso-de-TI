"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { TOPICS } from "@/lib/data";
import { getSubtopic } from "@/lib/subtopics";
import QuestionText from "./QuestionText";
import {
  SIMULADO_BLOCKS,
  SIMULADO_PRESETS,
  SIMULADO_RULES,
  buildSimulado,
  evaluateSimulado,
  formatCountdown,
  formatDuration,
  getBlockLabel,
  getTopicName,
} from "@/lib/simulados";

const LETTERS = ["A", "B", "C", "D", "E"];
const ACTIVE_KEY = "infoconcurso.pi.simulado.active.v1";

const TOPIC_BY_ID = new Map(TOPICS.map((topic) => [topic.id, topic]));

const selectClass =
  "w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200";

function formatDateTime(value) {
  try {
    return new Date(value).toLocaleString("pt-BR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch (err) {
    return value || "";
  }
}

export default function Simulados({ questions = [], history = [], onFinish }) {
  const [phase, setPhase] = useState("list");
  const [exam, setExam] = useState(null);
  const [answers, setAnswers] = useState({});
  const [flags, setFlags] = useState({});
  const [index, setIndex] = useState(0);
  const [startedAt, setStartedAt] = useState(null);
  const [deadline, setDeadline] = useState(null);
  const [timeLeft, setTimeLeft] = useState(0);
  const [result, setResult] = useState(null);
  const [customCount, setCustomCount] = useState("50");
  const [customDuration, setCustomDuration] = useState("240");
  const [reviewFilter, setReviewFilter] = useState("all");

  const examRef = useRef(null);
  const answersRef = useRef({});
  const startedAtRef = useRef(null);
  const finishRef = useRef(() => {});
  const restoredRef = useRef(false);
  const finishedRef = useRef(false);

  examRef.current = exam;
  answersRef.current = answers;
  startedAtRef.current = startedAt;

  function finish(auto = false) {
    if (finishedRef.current) return;
    const currentExam = examRef.current;
    if (!currentExam) return;
    finishedRef.current = true;

    const evaluation = evaluateSimulado(currentExam, answersRef.current);
    const elapsed = startedAtRef.current
      ? Math.round((Date.now() - startedAtRef.current) / 1000)
      : 0;
    const timeUsedSec = Math.max(0, Math.min(currentExam.durationMin * 60, elapsed));

    const entry = {
      date: new Date().toISOString(),
      examId: currentExam.id,
      title: currentExam.title,
      total: evaluation.total,
      correct: evaluation.correct,
      points: evaluation.points,
      maxPoints: evaluation.maxPoints,
      pct: evaluation.pct,
      passed: evaluation.passed,
      durationMin: currentExam.durationMin,
      timeUsedSec,
      blocks: evaluation.blocks.map((block) => ({
        id: block.id,
        label: block.label,
        total: block.total,
        correct: block.correct,
        pct: block.pct,
        minPct: block.minPct,
        passed: block.passed,
      })),
    };

    setResult({ evaluation, answers: answersRef.current, timeUsedSec, auto });
    setReviewFilter("all");
    setPhase("result");

    try {
      localStorage.removeItem(ACTIVE_KEY);
    } catch (err) {
      /* armazenamento indisponível */
    }

    onFinish?.(entry);
  }

  finishRef.current = finish;

  const blockOfQuestion = useMemo(() => {
    const map = new Map();
    if (exam) {
      for (const block of exam.blocks) {
        for (const questionId of block.questionIds) map.set(questionId, block);
      }
    }
    return map;
  }, [exam]);

  const bestByExam = useMemo(() => {
    const map = new Map();
    for (const entry of history) {
      const pct =
        entry.maxPoints && entry.maxPoints > 0
          ? Math.round((entry.points / entry.maxPoints) * 100)
          : entry.total
            ? Math.round((entry.correct / entry.total) * 100)
            : 0;
      const previous = map.get(entry.examId);
      if (!previous || pct > previous.pct) {
        map.set(entry.examId, { pct, date: entry.date });
      }
    }
    return map;
  }, [history]);

  useEffect(() => {
    if (restoredRef.current || !questions?.length) return;
    restoredRef.current = true;

    try {
      const raw = localStorage.getItem(ACTIVE_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw);
      if (!saved || !Array.isArray(saved.questionIds) || !saved.questionIds.length) {
        localStorage.removeItem(ACTIVE_KEY);
        return;
      }

      const questionById = new Map(questions.map((question) => [question.id, question]));
      const blocks = (saved.blocks || [])
        .map((block) => ({
          id: block.id,
          label: block.label,
          minPct: block.minPct,
          questionIds: (block.questionIds || []).filter((id) => questionById.has(id)),
        }))
        .filter((block) => block.questionIds.length > 0);

      const examQuestions = blocks.flatMap((block) =>
        block.questionIds.map((id) => questionById.get(id))
      );

      if (!examQuestions.length) {
        localStorage.removeItem(ACTIVE_KEY);
        return;
      }

      const pointsPerQuestion = saved.pointsPerQuestion || SIMULADO_RULES.pointsPerQuestion;
      const restoredExam = {
        id: saved.examId || "restaurado",
        title: saved.title || "Simulado em andamento",
        seed: saved.seed,
        total: examQuestions.length,
        durationMin: saved.durationMin || SIMULADO_RULES.durationMin,
        pointsPerQuestion,
        maxPoints: examQuestions.length * pointsPerQuestion,
        questions: examQuestions,
        blocks,
      };

      const restoredAnswers = {};
      if (saved.answers && typeof saved.answers === "object") {
        for (const question of examQuestions) {
          const value = saved.answers[question.id];
          if (
            Number.isInteger(value) &&
            value >= 0 &&
            value < (question.options?.length || 0)
          ) {
            restoredAnswers[question.id] = value;
          }
        }
      }

      const restoredFlags = {};
      if (saved.flags && typeof saved.flags === "object") {
        for (const question of examQuestions) {
          if (saved.flags[question.id]) restoredFlags[question.id] = true;
        }
      }

      const savedStartedAt = Number(saved.startedAt) || Date.now();
      const savedDeadline =
        Number(saved.deadline) || savedStartedAt + restoredExam.durationMin * 60000;

      finishedRef.current = false;
      setExam(restoredExam);
      setAnswers(restoredAnswers);
      setFlags(restoredFlags);
      setIndex(
        Math.min(Math.max(0, Number(saved.index) || 0), Math.max(0, examQuestions.length - 1))
      );
      setStartedAt(savedStartedAt);
      setDeadline(savedDeadline);
      setTimeLeft(Math.max(0, Math.ceil((savedDeadline - Date.now()) / 1000)));
      setResult(null);
      setPhase("running");
    } catch (err) {
      try {
        localStorage.removeItem(ACTIVE_KEY);
      } catch (storageErr) {
        /* armazenamento indisponível */
      }
    }
  }, [questions]);

  useEffect(() => {
    if (phase !== "running" || !exam) return;
    try {
      localStorage.setItem(
        ACTIVE_KEY,
        JSON.stringify({
          examId: exam.id,
          title: exam.title,
          seed: exam.seed,
          durationMin: exam.durationMin,
          pointsPerQuestion: exam.pointsPerQuestion,
          questionIds: exam.questions.map((question) => question.id),
          blocks: exam.blocks.map((block) => ({
            id: block.id,
            label: block.label,
            minPct: block.minPct,
            questionIds: block.questionIds,
          })),
          answers,
          flags,
          index,
          startedAt,
          deadline,
        })
      );
    } catch (err) {
      /* armazenamento indisponível */
    }
  }, [phase, exam, answers, flags, index, startedAt, deadline]);

  useEffect(() => {
    if (phase !== "running" || !deadline) return;

    const tick = () => {
      const remaining = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
      setTimeLeft(remaining);
      if (remaining <= 0) finishRef.current(true);
    };

    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, [phase, deadline]);

  const launchExam = (newExam) => {
    if (!newExam || !newExam.total) return;
    finishedRef.current = false;
    const now = Date.now();
    setExam(newExam);
    setAnswers({});
    setFlags({});
    setIndex(0);
    setStartedAt(now);
    setDeadline(now + newExam.durationMin * 60000);
    setTimeLeft(newExam.durationMin * 60);
    setResult(null);
    setReviewFilter("all");
    setPhase("running");
  };

  const startPreset = (preset) => {
    const newExam = buildSimulado(questions, {
      id: preset.id,
      title: preset.title,
      seed: preset.seed,
      variant: preset.variant,
      count: SIMULADO_RULES.totalQuestions,
      durationMin: SIMULADO_RULES.durationMin,
    });
    launchExam(newExam);
  };

  const startCustom = () => {
    const count = Number(customCount);
    const durationMin = Number(customDuration);
    const newExam = buildSimulado(questions, {
      id: "personalizado",
      title: `Simulado Personalizado (${count} questões)`,
      seed: `custom-${Date.now()}`,
      variant: 0,
      count,
      durationMin,
    });
    launchExam(newExam);
  };

  const backToList = () => {
    finishedRef.current = true;
    setPhase("list");
    setExam(null);
    setResult(null);
    setAnswers({});
    setFlags({});
    setIndex(0);
    setStartedAt(null);
    setDeadline(null);
    setTimeLeft(0);
  };

  const abortExam = () => {
    if (
      typeof window !== "undefined" &&
      !window.confirm("Sair do simulado? O progresso desta prova em andamento será perdido.")
    ) {
      return;
    }
    try {
      localStorage.removeItem(ACTIVE_KEY);
    } catch (err) {
      /* armazenamento indisponível */
    }
    backToList();
  };

  const retryExam = () => {
    if (!exam) {
      backToList();
      return;
    }
    launchExam(exam);
  };

  const requestFinish = () => {
    const currentExam = examRef.current;
    if (!currentExam) return;
    const answeredCount = currentExam.questions.filter(
      (question) => answersRef.current[question.id] !== undefined
    ).length;
    const blankCount = currentExam.total - answeredCount;
    if (blankCount > 0) {
      const confirmed = window.confirm(
        `Ainda há ${blankCount} questão(ões) sem resposta. Deseja finalizar o simulado mesmo assim?`
      );
      if (!confirmed) return;
    }
    finish(false);
  };

  const choose = (questionId, optionIndex) => {
    setAnswers((previous) => ({ ...previous, [questionId]: optionIndex }));
  };

  const clearAnswer = (questionId) => {
    setAnswers((previous) => {
      const next = { ...previous };
      delete next[questionId];
      return next;
    });
  };

  const toggleFlag = (questionId) => {
    setFlags((previous) => {
      const next = { ...previous };
      if (next[questionId]) delete next[questionId];
      else next[questionId] = true;
      return next;
    });
  };

  if (phase === "list") {
    return (
      <div className="animate-fade-in">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="text-2xl font-black sm:text-3xl">Simulados completos</h1>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Provas no padrão COPESE/UFPI: 50 questões, 4 horas e correção com gabarito
              comentado.
            </p>
          </div>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600 dark:bg-slate-900 dark:text-slate-300">
            {history.length} tentativa(s) registrada(s)
          </span>
        </div>

        <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
                Questões
              </p>
              <p className="mt-0.5 text-lg font-black">{SIMULADO_RULES.totalQuestions}</p>
                  <p className="text-xs text-slate-400 dark:text-slate-500">objetivas, até 5 alternativas</p>
            </div>
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
                Duração
              </p>
              <p className="mt-0.5 text-lg font-black">4 horas</p>
              <p className="text-xs text-slate-400 dark:text-slate-500">com cronômetro regressivo</p>
            </div>
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
                Pontuação
              </p>
              <p className="mt-0.5 text-lg font-black">{SIMULADO_RULES.maxPoints} pontos</p>
              <p className="text-xs text-slate-400 dark:text-slate-500">
                2 pontos por questão
              </p>
            </div>
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
                Aprovação
              </p>
              <p className="mt-0.5 text-lg font-black">Mínimos por bloco</p>
              <p className="text-xs text-slate-400 dark:text-slate-500">
                40% LP · 40% CG · 50% Específicos
              </p>
            </div>
          </div>

          <details className="mt-4 rounded-xl bg-slate-50 p-4 dark:bg-slate-950/60">
            <summary className="cursor-pointer text-sm font-semibold text-slate-700 dark:text-slate-200">
              Ver composição da prova
            </summary>
            <div className="mt-3 grid gap-4 sm:grid-cols-3">
              {SIMULADO_BLOCKS.map((block) => {
                const total = block.topics.reduce((acc, topic) => acc + topic.count, 0);
                return (
                  <div key={block.id}>
                    <p className="text-xs font-bold uppercase tracking-wide text-slate-600 dark:text-slate-300">
                      {block.label} · {total} questões · mín. {block.minPct}%
                    </p>
                    <ul className="mt-2 space-y-1 text-xs text-slate-500 dark:text-slate-400">
                      {block.topics.map((topic) => (
                        <li key={topic.id} className="flex items-center justify-between gap-2">
                          <span>{getTopicName(topic.id)}</span>
                          <span className="font-semibold text-slate-700 dark:text-slate-200">
                            {topic.count}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </details>
        </section>

        <section className="mt-8">
          <h2 className="text-xl font-bold sm:text-2xl">Escolha um simulado</h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Cada simulado traz um conjunto diferente de questões do banco, sem repetição entre os
            cinco primeiros.
          </p>

          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SIMULADO_PRESETS.map((preset, presetIndex) => {
              const best = bestByExam.get(preset.id);
              return (
                <article
                  key={preset.id}
                  className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-blue-600 to-violet-600 text-xs font-black text-white shadow-lg shadow-blue-600/20">
                      {String(presetIndex + 1).padStart(2, "0")}
                    </span>
                    {best && (
                      <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300">
                        Melhor: {best.pct}%
                      </span>
                    )}
                  </div>

                  <h3 className="mt-3 text-lg font-black text-slate-900 dark:text-white">
                    {preset.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                    {preset.subtitle}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2 text-[11px] font-semibold">
                    <span className="rounded-full bg-slate-100 px-2.5 py-1 text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                      {SIMULADO_RULES.totalQuestions} questões
                    </span>
                    <span className="rounded-full bg-slate-100 px-2.5 py-1 text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                      4 horas
                    </span>
                    <span className="rounded-full bg-slate-100 px-2.5 py-1 text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                      {SIMULADO_RULES.maxPoints} pontos
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => startPreset(preset)}
                    className="mt-auto pt-5"
                  >
                    <span className="block w-full rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-4 py-3 text-center text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:opacity-95">
                      {best ? "Refazer simulado" : "Iniciar simulado"}
                    </span>
                  </button>
                </article>
              );
            })}
          </div>
        </section>

        <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6">
          <h2 className="text-xl font-bold sm:text-2xl">Simulado personalizado</h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Monte uma prova rápida mantendo a proporção de cada disciplina.
          </p>

          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300">
                Quantidade de questões
              </label>
              <select
                value={customCount}
                onChange={(event) => setCustomCount(event.target.value)}
                className={selectClass}
              >
                <option value="10">10 questões</option>
                <option value="20">20 questões</option>
                <option value="30">30 questões</option>
                <option value="40">40 questões</option>
                <option value="50">50 questões</option>
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300">
                Tempo de prova
              </label>
              <select
                value={customDuration}
                onChange={(event) => setCustomDuration(event.target.value)}
                className={selectClass}
              >
                <option value="30">30 minutos</option>
                <option value="60">1 hora</option>
                <option value="120">2 horas</option>
                <option value="240">4 horas</option>
              </select>
            </div>

            <div className="flex items-end">
              <button
                type="button"
                onClick={startCustom}
                className="w-full rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100"
              >
                Iniciar simulado personalizado
              </button>
            </div>
          </div>
        </section>

        {history.length > 0 && (
          <section className="mt-8">
            <h2 className="text-xl font-bold sm:text-2xl">Histórico de simulados completos</h2>
            <div className="mt-3 space-y-2">
              {history.slice(0, 10).map((entry) => {
                const pct =
                  entry.maxPoints && entry.maxPoints > 0
                    ? Math.round((entry.points / entry.maxPoints) * 100)
                    : Math.round((entry.correct / entry.total) * 100);
                return (
                  <div
                    key={`${entry.date}-${entry.examId}`}
                    className="flex flex-wrap items-center gap-3 rounded-2xl border border-slate-200 bg-white p-3.5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
                  >
                    <span
                      className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${
                        entry.passed
                          ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300"
                          : "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300"
                      }`}
                    >
                      {entry.passed ? "Aprovado" : "Abaixo dos mínimos"}
                    </span>
                    <span className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                      {entry.title}
                    </span>
                    <span className="text-sm text-slate-500 dark:text-slate-400">
                      {entry.correct}/{entry.total} acertos · {entry.points}/{entry.maxPoints} pontos
                      · {pct}%
                    </span>
                    <span className="ml-auto text-xs text-slate-400 dark:text-slate-500">
                      {formatDateTime(entry.date)}
                    </span>
                  </div>
                );
              })}
            </div>
          </section>
        )}
      </div>
    );
  }

  if (phase === "running" && exam) {
    const question = exam.questions[index];
    const topicInfo = TOPIC_BY_ID.get(question.topic);
    const block = blockOfQuestion.get(question.id);
    const selectedAnswer = answers[question.id];
    const answered = selectedAnswer !== undefined;
    const flagged = Boolean(flags[question.id]);
    const answeredCount = exam.questions.filter(
      (item) => answers[item.id] !== undefined
    ).length;
    const flaggedCount = exam.questions.filter((item) => flags[item.id]).length;
    const progressPct = exam.total ? Math.round((answeredCount / exam.total) * 100) : 0;
    const lowTime = timeLeft <= 300;

    return (
      <div className="animate-fade-in">
        <div className="flex flex-wrap items-center gap-3">
          <div className="min-w-0 flex-1">
            <h1 className="truncate text-lg font-black sm:text-xl">{exam.title}</h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {answeredCount} de {exam.total} respondidas · {flaggedCount} marcada(s) para revisão
            </p>
          </div>

          <div
            className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-sm font-bold tabular-nums ${
              lowTime
                ? "border-rose-300 bg-rose-50 text-rose-700 dark:border-rose-500/40 dark:bg-rose-500/10 dark:text-rose-300"
                : "border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
            }`}
          >
            <span className="text-[10px] font-semibold uppercase tracking-wide opacity-70">
              Tempo
            </span>
            {formatCountdown(timeLeft)}
          </div>

          <button
            type="button"
            onClick={requestFinish}
            className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-bold text-white transition hover:bg-blue-700"
          >
            Finalizar prova
          </button>

          <button
            type="button"
            onClick={abortExam}
            className="rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-500 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-800"
          >
            Sair
          </button>
        </div>

        <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
          <div
            className="h-full rounded-full bg-gradient-to-r from-blue-500 to-violet-500 transition-all"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,1fr)_280px]">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-slate-900 px-2.5 py-1 text-[11px] font-semibold text-white dark:bg-white dark:text-slate-900">
                Questão {index + 1} de {exam.total}
              </span>
              <span
                className="rounded-full px-2.5 py-1 text-[11px] font-semibold text-white"
                style={{ backgroundColor: topicInfo?.color || "#475569" }}
              >
                {topicInfo?.name}
              </span>
              <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                {question.difficulty}
              </span>
              {getSubtopic(question) && (
                <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                  {getSubtopic(question)}
                </span>
              )}
              {block && (
                <span className="rounded-full bg-blue-50 px-2.5 py-1 text-[11px] font-semibold text-blue-700 dark:bg-blue-500/10 dark:text-blue-300">
                  {block.label}
                </span>
              )}
            </div>

            <div className="mt-4">
              <QuestionText
                text={question.question}
                className="text-base font-semibold leading-relaxed sm:text-[17px]"
              />
            </div>

            <ul className="mt-5 grid gap-2.5">
              {question.options.map((option, optionIndex) => {
                const isSelected = selectedAnswer === optionIndex;
                return (
                  <li key={optionIndex}>
                    <button
                      type="button"
                      onClick={() => choose(question.id, optionIndex)}
                      className={`flex w-full items-start gap-3 rounded-xl border px-3.5 py-3 text-left text-sm transition ${
                        isSelected
                          ? "border-blue-500 bg-blue-50 text-slate-900 ring-2 ring-blue-500/20 dark:border-blue-400 dark:bg-blue-500/10 dark:text-slate-100"
                          : "border-slate-200 hover:border-blue-300 hover:bg-blue-50/50 dark:border-slate-700 dark:hover:border-blue-700 dark:hover:bg-blue-500/5"
                      }`}
                    >
                      <span
                        className={`grid h-6 w-6 shrink-0 place-items-center rounded-lg text-xs font-bold ${
                          isSelected
                            ? "bg-blue-600 text-white"
                            : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                        }`}
                      >
                        {LETTERS[optionIndex]}
                      </span>
                      <span className="pt-0.5 leading-relaxed">{option}</span>
                    </button>
                  </li>
                );
              })}
            </ul>

            <div className="mt-5 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => toggleFlag(question.id)}
                className={`rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                  flagged
                    ? "border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-500/40 dark:bg-amber-500/10 dark:text-amber-200"
                    : "border-slate-200 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                }`}
              >
                {flagged ? "Remover marcação" : "Marcar para revisar"}
              </button>
              {answered && (
                <button
                  type="button"
                  onClick={() => clearAnswer(question.id)}
                  className="rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-500 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-800"
                >
                  Limpar resposta
                </button>
              )}
              <span className="ml-auto text-xs text-slate-400 dark:text-slate-500">
                Sem correção durante a prova
              </span>
            </div>

            <div className="mt-5 flex items-center justify-between gap-2 border-t border-slate-100 pt-4 dark:border-slate-800">
              <button
                type="button"
                onClick={() => setIndex((current) => Math.max(0, current - 1))}
                disabled={index === 0}
                className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                Anterior
              </button>
              <button
                type="button"
                onClick={() => setIndex((current) => Math.min(exam.total - 1, current + 1))}
                disabled={index >= exam.total - 1}
                className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Próxima
              </button>
            </div>
          </div>

          <aside className="space-y-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 lg:sticky lg:top-24">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold">Cartão-resposta</h2>
                <span className="text-[11px] font-semibold text-slate-400">
                  {answeredCount}/{exam.total}
                </span>
              </div>

              <div className="mt-3 grid grid-cols-8 gap-1.5 sm:grid-cols-10 lg:grid-cols-8">
                {exam.questions.map((item, questionIndex) => {
                  const isCurrent = questionIndex === index;
                  const isAnswered = answers[item.id] !== undefined;
                  const isFlagged = Boolean(flags[item.id]);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setIndex(questionIndex)}
                      aria-label={`Ir para a questão ${questionIndex + 1}`}
                      className={`relative grid h-8 w-8 place-items-center rounded-lg text-[11px] font-bold transition ${
                        isAnswered
                          ? "bg-blue-600 text-white hover:bg-blue-700"
                          : "bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
                      } ${
                        isCurrent ? "ring-2 ring-blue-500 ring-offset-2 dark:ring-offset-slate-900" : ""
                      } ${isFlagged ? "outline outline-2 outline-offset-1 outline-amber-400" : ""}`}
                    >
                      {questionIndex + 1}
                      {isFlagged && (
                        <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-amber-400" />
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 flex flex-wrap gap-x-3 gap-y-1 text-[11px] text-slate-500 dark:text-slate-400">
                <span className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded bg-blue-600" /> Respondida
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded bg-slate-200 dark:bg-slate-700" /> Em branco
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400" /> Marcada
                </span>
              </div>
            </div>

            <p className="rounded-2xl border border-amber-200 bg-amber-50 p-3 text-[11px] leading-relaxed text-amber-800 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-200">
              A prova é salva automaticamente neste navegador. Ao terminar o tempo, ela é corrigida
              sozinha.
            </p>
          </aside>
        </div>
      </div>
    );
  }

  if (phase === "result" && result && exam) {
    const { evaluation, answers: resultAnswers, timeUsedSec, auto } = result;
    const numberOf = new Map(exam.questions.map((item, i) => [item.id, i + 1]));
    const reviewQuestions = exam.questions.filter((item) => {
      if (reviewFilter !== "wrong") return true;
      const chosen = resultAnswers[item.id];
      return chosen === undefined || chosen !== item.answer;
    });

    return (
      <div className="animate-fade-in">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="text-2xl font-black sm:text-3xl">Resultado do simulado</h1>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{exam.title}</p>
          </div>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600 dark:bg-slate-900 dark:text-slate-300">
            {formatDuration(timeUsedSec)} de {exam.durationMin} min
          </span>
        </div>

        {auto && (
          <p className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm font-semibold text-amber-800 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-200">
            O tempo da prova terminou e o simulado foi finalizado automaticamente.
          </p>
        )}

        <div className="mt-5 flex flex-col items-center gap-4 rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:flex-row sm:text-left">
          <div
            className={`grid h-28 w-28 shrink-0 place-items-center rounded-full border-8 ${
              evaluation.passed
                ? "border-emerald-100 dark:border-emerald-500/20"
                : "border-rose-100 dark:border-rose-500/20"
            }`}
          >
            <div className="text-center">
              <span
                className={`block text-2xl font-black ${
                  evaluation.passed
                    ? "text-emerald-600 dark:text-emerald-400"
                    : "text-rose-600 dark:text-rose-400"
                }`}
              >
                {evaluation.pct}%
              </span>
              <span className="text-[10px] font-semibold uppercase text-slate-400">
                {evaluation.points}/{evaluation.maxPoints} pts
              </span>
            </div>
          </div>

          <div>
            <p className="text-lg font-bold">
              {evaluation.correct} de {evaluation.total} corretas
            </p>
            <p className="mt-1.5 flex flex-wrap justify-center gap-2 text-xs font-semibold sm:justify-start">
              <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300">
                {evaluation.correct} acerto(s)
              </span>
              <span className="rounded-full bg-rose-50 px-2.5 py-1 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300">
                {evaluation.wrong} erro(s)
              </span>
              {evaluation.blank > 0 && (
                <span className="rounded-full bg-slate-100 px-2.5 py-1 text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                  {evaluation.blank} em branco
                </span>
              )}
            </p>
            <span
              className={`mt-2 inline-flex rounded-full px-2.5 py-1 text-xs font-bold text-white ${
                evaluation.passed ? "bg-emerald-600" : "bg-rose-600"
              }`}
            >
              {evaluation.passed ? "Aprovado no simulado" : "Abaixo dos mínimos"}
            </span>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              {evaluation.passed
                ? "Você atingiu os mínimos por bloco. Siga mantendo o ritmo e revise os erros."
                : "Reforce os blocos abaixo do mínimo e refaça o simulado para acompanhar a evolução."}
            </p>
          </div>

          <div className="flex flex-wrap gap-2 sm:ml-auto">
            <button
              type="button"
              onClick={backToList}
              className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              Voltar aos simulados
            </button>
            <button
              type="button"
              onClick={retryExam}
              className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              Refazer
            </button>
          </div>
        </div>

        <p className="mt-3 text-xs text-slate-400 dark:text-slate-500">
          Critério do simulado: mínimo de 40% em Língua Portuguesa, 40% em Conhecimentos Gerais e
          50% em Conhecimentos Específicos. Consulte o edital oficial para as regras do concurso.
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {evaluation.blocks.map((block) => (
            <div
              key={block.id}
              className={`rounded-2xl border p-4 shadow-sm ${
                block.passed
                  ? "border-emerald-200 bg-emerald-50/50 dark:border-emerald-500/30 dark:bg-emerald-500/5"
                  : "border-rose-200 bg-rose-50/50 dark:border-rose-500/30 dark:bg-rose-500/5"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-bold">{block.label}</h3>
                <span
                  className={`rounded-full px-2 py-0.5 text-[11px] font-bold text-white ${
                    block.passed ? "bg-emerald-600" : "bg-rose-600"
                  }`}
                >
                  {block.passed ? "Aprovado" : "Reprovado"}
                </span>
              </div>
              <p className="mt-2 text-2xl font-black">
                {block.correct}
                <span className="text-sm font-semibold text-slate-400">/{block.total}</span>
              </p>
              <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white dark:bg-slate-800">
                <div
                  className={`h-full rounded-full ${block.passed ? "bg-emerald-500" : "bg-rose-500"}`}
                  style={{ width: `${block.pct}%` }}
                />
              </div>
              <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
                {block.pct}% de acerto · mínimo {block.minPct}% ({block.minCorrect} de {block.total})
              </p>
            </div>
          ))}
        </div>

        <section className="mt-8">
          <h2 className="text-lg font-bold">Desempenho por disciplina</h2>
          <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {evaluation.topicStats.map((topic) => (
              <div
                key={topic.id}
                className="rounded-xl border border-slate-200 bg-white p-3.5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="flex items-center gap-2">
                  <span
                    className="grid h-7 w-7 shrink-0 place-items-center rounded-lg text-[10px] font-bold text-white"
                    style={{ backgroundColor: topic.color }}
                  >
                    {topic.abbr}
                  </span>
                  <span className="min-w-0 flex-1 truncate text-sm font-semibold">
                    {topic.name}
                  </span>
                  <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                    {topic.correct}/{topic.total}
                  </span>
                </div>
                <div className="mt-2 flex items-center gap-2">
                  <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                    <div
                      className={`h-full rounded-full ${
                        topic.pct >= 70 ? "bg-emerald-500" : topic.pct >= 50 ? "bg-amber-500" : "bg-rose-500"
                      }`}
                      style={{ width: `${topic.pct}%` }}
                    />
                  </div>
                  <span className="w-9 text-right text-[11px] font-bold text-slate-500 dark:text-slate-400">
                    {topic.pct}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-8">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold">Revisão comentada</h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Confira o gabarito e o comentário de cada questão.
              </p>
            </div>
            <div className="flex gap-1 rounded-full bg-slate-100 p-1 dark:bg-slate-900">
              <button
                type="button"
                onClick={() => setReviewFilter("all")}
                className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                  reviewFilter === "all"
                    ? "bg-white text-blue-700 shadow dark:bg-slate-800 dark:text-blue-300"
                    : "text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                }`}
              >
                Todas
              </button>
              <button
                type="button"
                onClick={() => setReviewFilter("wrong")}
                className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                  reviewFilter === "wrong"
                    ? "bg-white text-blue-700 shadow dark:bg-slate-800 dark:text-blue-300"
                    : "text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                }`}
              >
                Erradas e em branco
              </button>
            </div>
          </div>

          <div className="mt-3 space-y-3">
            {reviewQuestions.map((item) => {
              const chosen = resultAnswers[item.id];
              const blank = chosen === undefined;
              const ok = !blank && chosen === item.answer;
              const topicInfo = TOPIC_BY_ID.get(item.topic);
              return (
                <div
                  key={item.id}
                  className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`grid h-6 w-6 place-items-center rounded-full text-[11px] font-bold text-white ${
                        ok ? "bg-emerald-500" : blank ? "bg-slate-400" : "bg-rose-500"
                      }`}
                    >
                      {numberOf.get(item.id)}
                    </span>
                    <span
                      className="rounded-full px-2 py-0.5 text-[10px] font-semibold text-white"
                      style={{ backgroundColor: topicInfo?.color || "#475569" }}
                    >
                      {topicInfo?.name}
                    </span>
                    <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                      {getBlockLabel(item.topic)}
                    </span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                        ok
                          ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300"
                          : blank
                            ? "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                            : "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300"
                      }`}
                    >
                      {ok ? "Acertou" : blank ? "Em branco" : "Errou"}
                    </span>
                  </div>

                  <div className="mt-2">
                    <QuestionText text={item.question} className="text-sm font-semibold leading-relaxed" />
                  </div>

                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                    Sua resposta:{" "}
                    <strong
                      className={
                        ok
                          ? "text-emerald-600 dark:text-emerald-400"
                          : "text-rose-600 dark:text-rose-400"
                      }
                    >
                      {blank ? "—" : LETTERS[chosen]}
                    </strong>
                    {" · "}Gabarito:{" "}
                    <strong className="text-emerald-600 dark:text-emerald-400">
                      {LETTERS[item.answer]}
                    </strong>
                  </p>

                  {!ok && (
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                      Alternativa correta: {LETTERS[item.answer]}) {item.options[item.answer]}
                    </p>
                  )}

                  <p className="mt-2 rounded-lg bg-slate-50 p-3 text-sm leading-relaxed text-slate-600 dark:bg-slate-950/60 dark:text-slate-300">
                    {item.explanation}
                  </p>
                </div>
              );
            })}

            {reviewQuestions.length === 0 && (
              <div className="rounded-2xl border border-dashed border-slate-300 p-10 text-center dark:border-slate-700">
                <p className="font-semibold">Nenhuma questão errada ou em branco. Excelente!</p>
              </div>
            )}
          </div>
        </section>
      </div>
    );
  }

  return null;
}
