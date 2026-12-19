"use client";

import { TOPICS, QUESTIONS, FLASHCARDS } from "@/lib/data";

function quizBadgeClass(pct) {
  if (pct >= 80) return "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300";
  if (pct >= 60) return "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300";
  return "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300";
}

function formatDate(value) {
  try {
    return new Date(value).toLocaleString("pt-BR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch (err) {
    return "—";
  }
}

function dayKey(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

const LEVELS = {
  strong: {
    label: "Ponto forte",
    badge: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
    bar: "from-emerald-500 to-teal-500",
  },
  developing: {
    label: "Em desenvolvimento",
    badge: "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
    bar: "from-amber-500 to-orange-500",
  },
  weak: {
    label: "Ponto fraco",
    badge: "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300",
    bar: "from-rose-500 to-red-500",
  },
  none: {
    label: "Não iniciado",
    badge: "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300",
    bar: "from-blue-500 to-violet-500",
  },
};

const PROB_STYLE = {
  "Muito alta": "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300",
  Alta: "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
  Média: "bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300",
};

export default function Dashboard({
  state,
  onOpenTopic,
  onGoTab,
  onResetAll,
  questions = QUESTIONS,
  flashcards = FLASHCARDS,
  simuladoHistory = [],
}) {
  const byId = new Map(questions.map((q) => [q.id, q]));
  const answeredIds = Object.keys(state.answered).filter((id) => byId.has(id));
  const answeredCount = answeredIds.length;
  const correctCount = answeredIds.reduce(
    (acc, id) => acc + (state.answered[id] === byId.get(id).answer ? 1 : 0),
    0
  );
  const wrongCount = answeredCount - correctCount;
  const pendingCount = questions.length - answeredCount;
  const accuracy = answeredCount ? Math.round((correctCount / answeredCount) * 100) : 0;
  const overallProgress = questions.length
    ? Math.round((answeredCount / questions.length) * 100)
    : 0;

  const knownIds = new Set(flashcards.map((f) => f.id));
  const knownCount = state.knownCards.filter((id) => knownIds.has(id)).length;
  const totalCards = flashcards.length;
  const flashProgress = totalCards ? Math.round((knownCount / totalCards) * 100) : 0;

  const quizzes = state.quizHistory || [];
  const bestQuiz = quizzes.reduce(
    (best, h) => Math.max(best, Math.round((h.correct / h.total) * 100)),
    0
  );
  const avgQuiz = quizzes.length
    ? Math.round(
        quizzes.reduce((acc, h) => acc + (h.correct / h.total) * 100, 0) /
          quizzes.length
      )
    : 0;
  const quizQuestions = quizzes.reduce((acc, h) => acc + h.total, 0);
  const quizCorrect = quizzes.reduce((acc, h) => acc + h.correct, 0);

  const bestSimuladoPct = simuladoHistory.reduce((best, h) => {
    const pct =
      h.maxPoints && h.maxPoints > 0
        ? Math.round((h.points / h.maxPoints) * 100)
        : h.total
          ? Math.round((h.correct / h.total) * 100)
          : 0;
    return Math.max(best, pct);
  }, 0);

  const answerLog = Array.isArray(state.answerLog) ? state.answerLog : [];
  const logTotal = answerLog.length;
  const logCorrect = answerLog.filter((e) => e.correct).length;
  const logWrong = logTotal - logCorrect;
  const logAccuracy = logTotal ? Math.round((logCorrect / logTotal) * 100) : 0;

  const now = new Date();
  const evolutionDays = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i);
    const key = dayKey(d);
    const dayEntries = answerLog.filter((e) => dayKey(new Date(e.date)) === key);
    const dayCorrect = dayEntries.filter((e) => e.correct).length;
    evolutionDays.push({
      key,
      label: d.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" }),
      total: dayEntries.length,
      correct: dayCorrect,
    });
  }
  const maxDayTotal = Math.max(1, ...evolutionDays.map((d) => d.total));

  const topicStats = TOPICS.map((topic) => {
    const topicQuestions = questions.filter((q) => q.topic === topic.id);
    const total = topicQuestions.length;
    const doneList = topicQuestions.filter((q) => state.answered[q.id] !== undefined);
    const done = doneList.length;
    const correct = doneList.filter((q) => state.answered[q.id] === q.answer).length;
    const wrong = done - correct;
    const acc = done ? Math.round((correct / done) * 100) : 0;
    const progress = total ? Math.round((done / total) * 100) : 0;
    let level = "none";
    if (done > 0) {
      if (acc >= 70) level = "strong";
      else if (acc >= 50) level = "developing";
      else level = "weak";
    }
    return { ...topic, total, done, correct, wrong, acc, progress, level };
  });

  const strengths = topicStats
    .filter((t) => t.level === "strong")
    .sort((a, b) => b.acc - a.acc || b.done - a.done);
  const weaknesses = topicStats
    .filter((t) => t.level === "weak")
    .sort((a, b) => a.acc - b.acc || b.done - a.done);

  const stats = [
    {
      label: "Questões resolvidas",
      value: `${answeredCount}/${questions.length}`,
      hint: `${overallProgress}% do total`,
    },
    {
      label: "Aproveitamento",
      value: answeredCount ? `${accuracy}%` : "—",
      hint: `${correctCount} acerto(s) · ${wrongCount} erro(s)`,
    },
    {
      label: "Flashcards dominados",
      value: `${knownCount}/${totalCards}`,
      hint: `${flashProgress}% do baralho`,
    },
    {
      label: "Melhor quiz",
      value: bestQuiz ? `${bestQuiz}%` : "—",
      hint: `média ${avgQuiz}% · ${quizzes.length} simulado(s)`,
    },
  ];

  return (
    <div className="animate-fade-in">
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-700 via-indigo-600 to-violet-600 p-7 text-white shadow-soft sm:p-10">
        <div className="pointer-events-none absolute -right-12 -top-16 h-56 w-56 rounded-full bg-white/10 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-20 left-1/3 h-48 w-48 rounded-full bg-fuchsia-400/20 blur-2xl" />

        <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-blue-50 ring-1 ring-white/20">
          Concurso Unificado do Piauí · COPESE/UFPI
        </span>

        <h1 className="mt-4 max-w-2xl text-3xl font-black leading-tight sm:text-4xl">
          Sua aprovação em{" "}
          <span className="bg-gradient-to-r from-amber-200 to-yellow-400 bg-clip-text text-transparent">
            Técnico de Informática
          </span>
        </h1>

        <p className="mt-3 max-w-xl text-sm leading-relaxed text-blue-100 sm:text-base">
          Acompanhe seu desempenho, resolva questões comentadas, faça simulados e revise
          com flashcards. Todo o progresso fica salvo automaticamente neste navegador.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => onGoTab("questoes")}
            className="rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-blue-700 shadow-lg shadow-blue-900/20 transition hover:-translate-y-0.5 hover:bg-blue-50"
          >
            Resolver questões
          </button>
          <button
            type="button"
            onClick={() => onGoTab("simulados")}
            className="rounded-xl bg-amber-400 px-5 py-2.5 text-sm font-bold text-slate-950 shadow-lg shadow-amber-900/20 transition hover:-translate-y-0.5 hover:bg-amber-300"
          >
            Simulado completo
          </button>
          <button
            type="button"
            onClick={() => onGoTab("quiz")}
            className="rounded-xl border border-white/30 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/20"
          >
            Fazer um quiz
          </button>
          <button
            type="button"
            onClick={() => onGoTab("flashcards")}
            className="rounded-xl border border-white/30 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            Revisar flashcards
          </button>
          <button
            type="button"
            onClick={() => onGoTab("bizus")}
            className="rounded-xl border border-white/30 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            Bizus e banca
          </button>
        </div>
      </section>

      <section className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <div
            key={s.label}
            className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
          >
            <p className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
              {s.label}
            </p>
            <p className="mt-1 text-2xl font-black text-slate-900 dark:text-white">{s.value}</p>
            <p className="text-xs text-slate-400 dark:text-slate-500">{s.hint}</p>
          </div>
        ))}
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-bold sm:text-2xl">Seu desempenho</h2>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Veja como está sua evolução nas questões, simulados e flashcards.
        </p>

        <div className="mt-4 grid gap-4 lg:grid-cols-3">
          <div className="flex items-center gap-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div
              className="grid h-32 w-32 shrink-0 place-items-center rounded-full"
              style={{
                background: `conic-gradient(#2563eb ${accuracy * 3.6}deg, rgba(148,163,184,0.25) ${
                  accuracy * 3.6
                }deg)`,
              }}
            >
              <div className="grid h-24 w-24 place-items-center rounded-full bg-white text-center dark:bg-slate-900">
                <div>
                  <p className="text-2xl font-black text-slate-900 dark:text-white">
                    {answeredCount ? `${accuracy}%` : "—"}
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">de acerto</p>
                </div>
              </div>
            </div>
            <div className="space-y-2 text-sm">
              <p className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                {correctCount} acerto(s)
              </p>
              <p className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-500" />
                {wrongCount} erro(s)
              </p>
              <p className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                <span className="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-slate-600" />
                {pendingCount} não resolvida(s)
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100">Andamento</h3>
            <div className="mt-4 space-y-4">
              <div>
                <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
                  <span>Questões</span>
                  <span>{overallProgress}%</span>
                </div>
                <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-blue-500 to-violet-500 transition-all"
                    style={{ width: `${overallProgress}%` }}
                  />
                </div>
                <p className="mt-1 text-[11px] text-slate-400 dark:text-slate-500">
                  {answeredCount} de {questions.length} resolvidas
                </p>
              </div>

              <div>
                <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
                  <span>Flashcards</span>
                  <span>{flashProgress}%</span>
                </div>
                <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 transition-all"
                    style={{ width: `${flashProgress}%` }}
                  />
                </div>
                <p className="mt-1 text-[11px] text-slate-400 dark:text-slate-500">
                  {knownCount} de {totalCards} dominados
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100">
              Simulados
            </h3>
            <div className="mt-4 grid grid-cols-2 gap-3 text-center">
              <div className="rounded-xl bg-slate-50 p-3 dark:bg-slate-950/60">
                <p className="text-xl font-black text-slate-900 dark:text-white">{quizzes.length}</p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">realizados</p>
              </div>
              <div className="rounded-xl bg-slate-50 p-3 dark:bg-slate-950/60">
                <p className="text-xl font-black text-slate-900 dark:text-white">{avgQuiz}%</p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">média</p>
              </div>
              <div className="rounded-xl bg-slate-50 p-3 dark:bg-slate-950/60">
                <p className="text-xl font-black text-slate-900 dark:text-white">{bestQuiz}%</p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">melhor</p>
              </div>
              <div className="rounded-xl bg-slate-50 p-3 dark:bg-slate-950/60">
                <p className="text-xl font-black text-slate-900 dark:text-white">
                  {quizCorrect}/{quizQuestions}
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">acertos</p>
              </div>
            </div>
            <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
              Simulados completos:{" "}
              <strong className="text-slate-700 dark:text-slate-200">{simuladoHistory.length}</strong>
              {simuladoHistory.length > 0 && (
                <>
                  {" "}
                  · melhor{" "}
                  <strong className="text-slate-700 dark:text-slate-200">{bestSimuladoPct}%</strong>
                </>
              )}
            </p>
          </div>
        </div>

        {quizzes.length > 0 && (
          <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100">
              Histórico de simulados
            </h3>
            <ul className="mt-3 divide-y divide-slate-100 dark:divide-slate-800">
              {quizzes.slice(0, 8).map((h, i) => {
                const pct = Math.round((h.correct / h.total) * 100);
                const topicInfo = TOPICS.find((t) => t.id === h.topic);
                return (
                  <li key={`${h.date}-${i}`} className="flex flex-wrap items-center gap-2 py-2.5 text-sm">
                    <span className="font-semibold text-slate-800 dark:text-slate-100">
                      {h.correct}/{h.total}
                    </span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${quizBadgeClass(pct)}`}
                    >
                      {pct}%
                    </span>
                    <span className="text-slate-500 dark:text-slate-400">
                      {topicInfo ? topicInfo.name : "Todas as disciplinas"}
                    </span>
                    <span className="ml-auto text-xs text-slate-400 dark:text-slate-500">
                      {formatDate(h.date)}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-bold sm:text-2xl">Monitoramento do desenvolvimento</h2>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Acompanhe sua evolução ao longo dos dias e descubra onde focar os estudos.
        </p>

        <div className="mt-4 grid gap-4 lg:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 lg:col-span-2">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100">
                  Evolução nos últimos 7 dias
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Cada barra mostra acertos (verde) e erros (vermelho) por dia.
                </p>
              </div>
              <div className="flex flex-wrap gap-2 text-[11px] font-semibold">
                <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300">
                  {logCorrect} acerto(s)
                </span>
                <span className="rounded-full bg-rose-50 px-2.5 py-1 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300">
                  {logWrong} erro(s)
                </span>
                <span className="rounded-full bg-slate-100 px-2.5 py-1 text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                  {logTotal ? `${logAccuracy}% de aproveitamento` : "sem registros"}
                </span>
              </div>
            </div>

            <div className="mt-5 flex h-40 items-end gap-2">
              {evolutionDays.map((day) => {
                const height = day.total
                  ? Math.max((day.total / maxDayTotal) * 100, 8)
                  : 4;
                const correctPct = day.total
                  ? (day.correct / day.total) * 100
                  : 0;
                return (
                  <div
                    key={day.key}
                    className="flex h-full flex-1 flex-col items-center justify-end gap-1.5"
                    title={`${day.total} resposta(s), ${day.correct} acerto(s)`}
                  >
                    <span className="text-[10px] font-semibold text-slate-400 dark:text-slate-500">
                      {day.total || ""}
                    </span>
                    <div className="flex h-28 w-full items-end">
                      <div
                        className="relative w-full overflow-hidden rounded-t-lg bg-slate-100 dark:bg-slate-800"
                        style={{ height: `${height}%` }}
                      >
                        {day.total > 0 && (
                          <>
                            <div
                              className="absolute inset-x-0 bottom-0 bg-rose-400"
                              style={{ height: `${100 - correctPct}%` }}
                            />
                            <div
                              className="absolute inset-x-0 bottom-0 bg-emerald-500"
                              style={{ height: `${correctPct}%` }}
                            />
                          </>
                        )}
                      </div>
                    </div>
                    <span className="text-[10px] font-medium text-slate-500 dark:text-slate-400">
                      {day.label}
                    </span>
                  </div>
                );
              })}
            </div>

            {logTotal === 0 && (
              <p className="mt-3 text-xs text-slate-400 dark:text-slate-500">
                Responda questões na aba Questões para começar a registrar sua evolução.
              </p>
            )}
          </div>

          <div className="grid gap-4">
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-4 dark:border-emerald-500/30 dark:bg-emerald-500/5">
              <h3 className="text-sm font-bold text-emerald-800 dark:text-emerald-200">
                Pontos fortes
              </h3>
              {strengths.length === 0 ? (
                <p className="mt-2 text-xs text-emerald-700/70 dark:text-emerald-300/70">
                  Ainda sem pontos fortes: acerte 70% ou mais em uma disciplina para aparecer aqui.
                </p>
              ) : (
                <ul className="mt-2 space-y-2">
                  {strengths.slice(0, 4).map((t) => (
                    <li key={t.id} className="flex items-center gap-2 text-sm">
                      <span className="flex-1 truncate font-medium text-slate-700 dark:text-slate-200">
                        {t.name}
                      </span>
                      <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-bold text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
                        {t.acc}%
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="rounded-2xl border border-rose-200 bg-rose-50/50 p-4 dark:border-rose-500/30 dark:bg-rose-500/5">
              <h3 className="text-sm font-bold text-rose-800 dark:text-rose-200">
                Pontos fracos
              </h3>
              {weaknesses.length === 0 ? (
                <p className="mt-2 text-xs text-rose-700/70 dark:text-rose-300/70">
                  Nenhum ponto fraco registrado até agora. Continue treinando!
                </p>
              ) : (
                <ul className="mt-2 space-y-2">
                  {weaknesses.slice(0, 4).map((t) => (
                    <li key={t.id} className="flex items-center gap-2 text-sm">
                      <span className="flex-1 truncate font-medium text-slate-700 dark:text-slate-200">
                        {t.name}
                      </span>
                      <span className="rounded-full bg-rose-100 px-2 py-0.5 text-[11px] font-bold text-rose-700 dark:bg-rose-500/15 dark:text-rose-300">
                        {t.acc}%
                      </span>
                      <button
                        type="button"
                        onClick={() => onOpenTopic(t.id)}
                        className="rounded-lg bg-rose-600 px-2 py-1 text-[11px] font-semibold text-white transition hover:bg-rose-700"
                      >
                        Treinar
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-bold sm:text-2xl">
          Assuntos por probabilidade de cair na prova
        </h2>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Ordem estimada com base no padrão de incidência da banca COPESE/UFPI para
          Técnico de Informática. Estude de cima para baixo e clique para treinar.
        </p>

        <ol className="mt-4 space-y-2">
          {TOPICS.map((topic) => (
            <li key={topic.id}>
              <button
                type="button"
                onClick={() => onOpenTopic(topic.id)}
                className="flex w-full flex-wrap items-center gap-3 rounded-2xl border border-slate-200 bg-white p-3.5 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-700"
              >
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-slate-100 text-xs font-black text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                  {topic.priority}º
                </span>
                <span
                  className="grid h-9 w-9 shrink-0 place-items-center rounded-xl text-[11px] font-bold text-white"
                  style={{ backgroundColor: topic.color }}
                >
                  {topic.abbr}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold text-slate-800 dark:text-slate-100">
                    {topic.name}
                  </span>
                  <span className="mt-0.5 block text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {topic.note}
                  </span>
                </span>
                <span
                  className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold ${PROB_STYLE[topic.probability] || ""}`}
                >
                  {topic.probability}
                </span>
              </button>
            </li>
          ))}
        </ol>

        <p className="mt-3 text-xs text-slate-400 dark:text-slate-500">
          Estimativa pedagógica baseada no edital e no histórico da banca; confirme os pesos
          e o conteúdo programático no edital oficial.
        </p>
      </section>

      <section className="mt-10">
        <div className="flex items-end justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold sm:text-2xl">Trilhas por disciplina</h2>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Conteúdo conforme o edital, na ordem de probabilidade. Clique para filtrar as questões.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onGoTab("questoes")}
            className="hidden rounded-lg border border-slate-200 px-3 py-1.5 text-sm font-medium text-slate-600 transition hover:bg-slate-100 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-900 sm:block"
          >
            Ver todas
          </button>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {topicStats.map((topic) => {
            const levelInfo = LEVELS[topic.level];
            return (
              <button
                key={topic.id}
                type="button"
                onClick={() => onOpenTopic(topic.id)}
                className="group rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-700"
              >
                <div className="flex items-center gap-3">
                  <span
                    className="grid h-10 w-10 shrink-0 place-items-center rounded-xl text-xs font-bold text-white"
                    style={{ backgroundColor: topic.color }}
                  >
                    {topic.abbr}
                  </span>
                  <span className="flex-1 font-semibold leading-snug group-hover:text-blue-700 dark:group-hover:text-blue-300">
                    {topic.name}
                  </span>
                  <span className="rounded-lg bg-slate-100 px-2 py-1 text-[11px] font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                    {topic.priority}º
                  </span>
                </div>

                <div className="mt-2.5">
                  <span
                    className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${PROB_STYLE[topic.probability] || ""}`}
                  >
                    Probabilidade {topic.probability.toLowerCase()}
                  </span>
                </div>

                <div className="mt-3 flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span>{topic.total} questões</span>
                  <span>
                    {topic.done} resolvida{topic.done === 1 ? "" : "s"} · {topic.progress}%
                  </span>
                </div>

                <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                  <div
                    className={`h-full rounded-full bg-gradient-to-r ${levelInfo.bar} transition-all`}
                    style={{ width: `${topic.progress}%` }}
                  />
                </div>

                <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-[11px]">
                  <span className="text-slate-500 dark:text-slate-400">
                    {topic.done ? `${topic.acc}% de acerto · ${topic.correct} acerto(s) / ${topic.wrong} erro(s)` : "não iniciado"}
                  </span>
                  <span className={`rounded-full px-2 py-0.5 font-semibold ${levelInfo.badge}`}>
                    {levelInfo.label}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {state.favorites.length > 0 && (
        <p className="mt-8 text-sm text-slate-500 dark:text-slate-400">
          Você tem <strong className="text-slate-700 dark:text-slate-200">{state.favorites.length}</strong>{" "}
          questão(ões) favoritada(s). Use o filtro &quot;Somente favoritas&quot; na aba Questões.
        </p>
      )}

      <section className="mt-10 rounded-2xl border border-rose-200 bg-rose-50/70 p-5 dark:border-rose-500/30 dark:bg-rose-500/5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-rose-800 dark:text-rose-200">
              Resetar progresso
            </h2>
            <p className="mt-1 text-sm text-rose-700/80 dark:text-rose-300/80">
              Apaga questões respondidas, favoritas, flashcards dominados, histórico de
              simulados e o monitoramento de evolução. O tema claro/escuro é mantido.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              if (
                typeof window !== "undefined" &&
                window.confirm(
                  "Tem certeza que deseja apagar todo o seu progresso? Esta ação não pode ser desfeita."
                )
              ) {
                onResetAll();
              }
            }}
            className="rounded-xl bg-rose-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-rose-700"
          >
            Resetar tudo
          </button>
        </div>
      </section>
    </div>
  );
}
