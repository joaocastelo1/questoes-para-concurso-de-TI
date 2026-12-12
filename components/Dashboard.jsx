"use client";

import { TOPICS, QUESTIONS, FLASHCARDS } from "@/lib/data";

export default function Dashboard({
  state,
  onOpenTopic,
  onGoTab,
  questions = QUESTIONS,
  flashcards = FLASHCARDS,
}) {
  const answeredCount = Object.keys(state.answered).length;
  const knownCount = state.knownCards.length;
  const favoriteCount = state.favorites.length;
  const bestQuiz = state.quizHistory.reduce(
    (best, h) => Math.max(best, Math.round((h.correct / h.total) * 100)),
    0
  );

  const stats = [
    { label: "Questões comentadas", value: questions.length, hint: "9 disciplinas do edital" },
    { label: "Questões resolvidas", value: answeredCount, hint: `${questions.length - answeredCount} restantes` },
    { label: "Flashcards dominados", value: `${knownCount}/${flashcards.length}`, hint: "memorização ativa" },
    { label: "Melhor quiz", value: bestQuiz ? `${bestQuiz}%` : "—", hint: `${state.quizHistory.length} simulado(s)` },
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
          Estude pelo edital com questões comentadas, simulados rápidos e flashcards.
          Todo o seu progresso fica salvo automaticamente neste navegador.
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
            const total = questions.filter((q) => q.topic === topic.id).length;
            const done = questions.filter(
              (q) => q.topic === topic.id && state.answered[q.id] !== undefined
            ).length;
            const pct = total ? Math.round((done / total) * 100) : 0;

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
              </button>
            );
          })}
        </div>
      </section>

      {favoriteCount > 0 && (
        <p className="mt-8 text-sm text-slate-500 dark:text-slate-400">
          Você tem <strong className="text-slate-700 dark:text-slate-200">{favoriteCount}</strong>{" "}
          questão(ões) favoritada(s). Use o filtro &quot;Somente favoritas&quot; na aba Questões.
        </p>
      )}
    </div>
  );
}
