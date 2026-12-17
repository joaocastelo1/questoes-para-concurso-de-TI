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

export default function Dashboard({
  state,
  onOpenTopic,
  onGoTab,
  onResetAll,
  questions = QUESTIONS,
  flashcards = FLASHCARDS,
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
        <div className="flex items-end justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold sm:text-2xl">Trilhas por disciplina</h2>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Conteúdo conforme o edital. Clique para filtrar as questões.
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
          {TOPICS.map((topic) => {
            const topicQuestions = questions.filter((q) => q.topic === topic.id);
            const total = topicQuestions.length;
            const done = topicQuestions.filter(
              (q) => state.answered[q.id] !== undefined
            ).length;
            const correct = topicQuestions.filter(
              (q) => state.answered[q.id] === q.answer
            ).length;
            const pct = total ? Math.round((done / total) * 100) : 0;
            const acc = done ? Math.round((correct / done) * 100) : 0;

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
                  <span className="font-semibold leading-snug group-hover:text-blue-700 dark:group-hover:text-blue-300">
                    {topic.name}
                  </span>
                </div>

                <div className="mt-4 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                  <span>{total} questões</span>
                  <span>
                    {done} resolvida{done === 1 ? "" : "s"} · {pct}%
                  </span>
                </div>

                <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-blue-500 to-violet-500 transition-all"
                    style={{ width: `${pct}%` }}
                  />
                </div>

                <div className="mt-2 flex items-center justify-between text-[11px] text-slate-400 dark:text-slate-500">
                  <span>{correct} acerto(s)</span>
                  <span>{done ? `${acc}% de acerto` : "não iniciado"}</span>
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
              Apaga questões respondidas, favoritas, flashcards dominados e o histórico de
              simulados. O tema claro/escuro é mantido.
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
