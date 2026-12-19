"use client";

import { useMemo, useState } from "react";
import { TOPICS, QUESTIONS } from "@/lib/data";
import { getSubtopic, getSubtopicsForTopic } from "@/lib/subtopics";
import QuestionText from "./QuestionText";

const LETTERS = ["A", "B", "C", "D", "E"];

const DIFF_STYLE = {
  "Fácil":
    "bg-emerald-50 text-emerald-700 ring-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-300 dark:ring-emerald-500/30",
  "Médio":
    "bg-amber-50 text-amber-700 ring-amber-200 dark:bg-amber-500/10 dark:text-amber-300 dark:ring-amber-500/30",
  "Difícil":
    "bg-rose-50 text-rose-700 ring-rose-200 dark:bg-rose-500/10 dark:text-rose-300 dark:ring-rose-500/30",
};

const selectClass =
  "rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200";

export default function Questions({
  state,
  topic,
  onTopicChange,
  onAnswer,
  onReset,
  onToggleFavorite,
  questions = QUESTIONS,
}) {
  const [difficulty, setDifficulty] = useState("all");
  const [search, setSearch] = useState("");
  const [onlyFav, setOnlyFav] = useState(false);
  const [subtopic, setSubtopic] = useState("all");

  const subtopicOptions = getSubtopicsForTopic(topic);
  const topicQuestions = useMemo(
    () => questions.filter((q) => q.topic === topic),
    [questions, topic]
  );
  const subtopicCounts = useMemo(() => {
    const counts = {};
    for (const s of subtopicOptions) {
      counts[s] = topicQuestions.filter((q) => getSubtopic(q) === s).length;
    }
    return counts;
  }, [topicQuestions, subtopicOptions]);

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();

    return questions.filter((q) => {
      if (topic !== "all" && q.topic !== topic) return false;
      if (subtopic !== "all" && getSubtopic(q) !== subtopic) {
        return false;
      }
      if (difficulty !== "all" && q.difficulty !== difficulty) return false;
      if (onlyFav && !state.favorites.includes(q.id)) return false;
      if (term) {
        const haystack = [q.question, q.explanation, ...q.options]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(term)) return false;
      }
      return true;
    });
  }, [topic, subtopic, difficulty, onlyFav, search, state.favorites, questions]);

  const resetFilters = () => {
    onTopicChange("all");
    setDifficulty("all");
    setSearch("");
    setOnlyFav(false);
    setSubtopic("all");
  };

  const answeredFiltered = filtered.filter(
    (q) => state.answered[q.id] !== undefined
  );
  const correctFiltered = answeredFiltered.filter(
    (q) => state.answered[q.id] === q.answer
  ).length;
  const wrongFiltered = answeredFiltered.length - correctFiltered;
  const filteredAccuracy = answeredFiltered.length
    ? Math.round((correctFiltered / answeredFiltered.length) * 100)
    : 0;
  const allDone = filtered.length > 0 && answeredFiltered.length === filtered.length;

  const redoFiltered = () => {
    answeredFiltered.forEach((q) => onReset(q.id));
  };

  return (
    <div className="animate-fade-in">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-black sm:text-3xl">Questões comentadas</h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Resolva e confira o comentário de cada alternativa.
          </p>
        </div>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600 dark:bg-slate-900 dark:text-slate-300">
          {filtered.length} de {questions.length} questões
        </span>
      </div>

      <div className="mt-5 flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:flex-row sm:flex-wrap sm:items-center">
        <select
          value={topic}
          onChange={(e) => {
            onTopicChange(e.target.value);
            setSubtopic("all");
          }}
          className={selectClass}
          aria-label="Filtrar por disciplina"
        >
          <option value="all">Todas as disciplinas</option>
          {TOPICS.map((t) => (
            <option key={t.id} value={t.id}>
              {t.priority}º · {t.name}
            </option>
          ))}
        </select>

        <select
          value={difficulty}
          onChange={(e) => setDifficulty(e.target.value)}
          className={selectClass}
          aria-label="Filtrar por dificuldade"
        >
          <option value="all">Todas as dificuldades</option>
          <option value="Fácil">Fácil</option>
          <option value="Médio">Médio</option>
          <option value="Difícil">Difícil</option>
        </select>

        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Buscar por palavra-chave..."
          className={`${selectClass} sm:min-w-[220px] sm:flex-1`}
          aria-label="Buscar questões"
        />

        <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-600 dark:border-slate-700 dark:text-slate-300">
          <input
            type="checkbox"
            checked={onlyFav}
            onChange={(e) => setOnlyFav(e.target.checked)}
            className="h-4 w-4 accent-blue-600"
          />
          Somente favoritas
        </label>

        <button
          type="button"
          onClick={resetFilters}
          className="rounded-xl border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
        >
          Limpar
        </button>
      </div>

      {subtopicOptions.length > 0 && (
        <div className="mt-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              Assunto
            </span>
            <button
              type="button"
              onClick={() => setSubtopic("all")}
              className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                subtopic === "all"
                  ? "border-blue-600 bg-blue-600 text-white"
                  : "border-slate-200 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              }`}
            >
              Todos ({topicQuestions.length})
            </button>
            {subtopicOptions.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSubtopic(s)}
                className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                  subtopic === s
                    ? "border-blue-600 bg-blue-600 text-white"
                    : "border-slate-200 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                }`}
              >
                {s} ({subtopicCounts[s] || 0})
              </button>
            ))}
          </div>
        </div>
      )}

      {filtered.length > 0 && (
        <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
            <span className="font-semibold text-slate-700 dark:text-slate-200">
              Seu progresso neste filtro
            </span>
            <span className="text-slate-500 dark:text-slate-400">
              {answeredFiltered.length} de {filtered.length} respondida(s)
            </span>
            <span className="font-semibold text-emerald-600 dark:text-emerald-400">
              {correctFiltered} acerto(s)
            </span>
            <span className="font-semibold text-rose-600 dark:text-rose-400">
              {wrongFiltered} erro(s)
            </span>
            {answeredFiltered.length > 0 && (
              <span className="text-slate-500 dark:text-slate-400">
                {filteredAccuracy}% de aproveitamento
              </span>
            )}
            {answeredFiltered.length > 0 && (
              <button
                type="button"
                onClick={redoFiltered}
                className="ml-auto rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                Refazer respondidas
              </button>
            )}
          </div>
          <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
            <div
              className="h-full rounded-full bg-gradient-to-r from-blue-500 to-violet-500 transition-all"
              style={{
                width: `${filtered.length ? (answeredFiltered.length / filtered.length) * 100 : 0}%`,
              }}
            />
          </div>
          {allDone && (
            <div className="mt-3 rounded-xl border border-emerald-300 bg-emerald-50 p-3 text-sm dark:border-emerald-500/40 dark:bg-emerald-500/10">
              <p className="font-bold text-emerald-800 dark:text-emerald-200">
                Você concluiu estas questões!
              </p>
              <p className="mt-1 text-emerald-700 dark:text-emerald-300">
                Foram {filtered.length} questões:{" "}
                <strong>{correctFiltered} acerto(s)</strong> e{" "}
                <strong>{wrongFiltered} erro(s)</strong> — aproveitamento de{" "}
                {filteredAccuracy}%.
              </p>
            </div>
          )}
        </div>
      )}

      {filtered.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-slate-300 p-10 text-center dark:border-slate-700">
          <p className="font-semibold text-slate-700 dark:text-slate-200">
            Nenhuma questão encontrada
          </p>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Ajuste os filtros ou limpe a busca para ver todas as questões.
          </p>
        </div>
      ) : (
        <div className="mt-5 space-y-4">
          {filtered.map((q, idx) => {
            const topicInfo = TOPICS.find((t) => t.id === q.topic);
            const questionSubtopic = getSubtopic(q);
            const answered = state.answered[q.id];
            const isAnswered = answered !== undefined;
            const isCorrect = answered === q.answer;
            const isFav = state.favorites.includes(q.id);

            return (
              <article
                key={q.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold text-white"
                    style={{ backgroundColor: topicInfo?.color || "#475569" }}
                  >
                    {topicInfo?.name}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1 ${
                      DIFF_STYLE[q.difficulty] || ""
                    }`}
                  >
                    {q.difficulty}
                  </span>
                  {questionSubtopic && (
                    <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                      {questionSubtopic}
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={() => onToggleFavorite(q.id)}
                    aria-pressed={isFav}
                    title={isFav ? "Remover dos favoritos" : "Favoritar questão"}
                    className={`ml-auto inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold transition ${
                      isFav
                        ? "border-amber-300 bg-amber-50 text-amber-700 dark:border-amber-500/40 dark:bg-amber-500/10 dark:text-amber-300"
                        : "border-slate-200 text-slate-500 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-800"
                    }`}
                  >
                    <StarIcon filled={isFav} />
                    {isFav ? "Favorita" : "Favoritar"}
                  </button>
                </div>

                <div className="mt-3">
                  <QuestionText
                    text={q.question}
                    prefix={<span className="mr-1 text-slate-400">{idx + 1}.</span>}
                    className="text-[15px] font-semibold leading-relaxed"
                  />
                </div>

                <ul className="mt-4 grid gap-2">
                  {q.options.map((opt, i) => {
                    const selected = answered === i;
                    const correct = i === q.answer;
                    let optionClass =
                      "border-slate-200 hover:border-blue-300 hover:bg-blue-50/60 dark:border-slate-700 dark:hover:border-blue-700 dark:hover:bg-blue-500/5";
                    let letterClass =
                      "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300";

                    if (isAnswered) {
                      if (correct) {
                        optionClass =
                          "border-emerald-400 bg-emerald-50 dark:border-emerald-500/60 dark:bg-emerald-500/10";
                        letterClass =
                          "bg-emerald-500 text-white";
                      } else if (selected) {
                        optionClass =
                          "border-rose-400 bg-rose-50 dark:border-rose-500/60 dark:bg-rose-500/10";
                        letterClass = "bg-rose-500 text-white";
                      } else {
                        optionClass =
                          "border-slate-200 opacity-70 dark:border-slate-700";
                      }
                    }

                    return (
                      <li key={i}>
                        <button
                          type="button"
                          onClick={() => {
                            if (!isAnswered) onAnswer(q.id, i);
                          }}
                          className={`flex w-full items-start gap-3 rounded-xl border px-3 py-2.5 text-left text-sm transition ${optionClass} ${
                            isAnswered ? "cursor-default" : ""
                          }`}
                        >
                          <span
                            className={`grid h-6 w-6 shrink-0 place-items-center rounded-lg text-xs font-bold ${letterClass}`}
                          >
                            {LETTERS[i]}
                          </span>
                          <span className="pt-0.5 leading-relaxed">{opt}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>

                {isAnswered && (
                  <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60">
                    <p
                      className={`text-sm font-bold ${
                        isCorrect
                          ? "text-emerald-600 dark:text-emerald-400"
                          : "text-rose-600 dark:text-rose-400"
                      }`}
                    >
                      {isCorrect
                        ? "Resposta correta!"
                        : `Resposta incorreta. Gabarito: ${LETTERS[q.answer]}.`}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      <span className="font-semibold text-slate-800 dark:text-slate-100">
                        Comentário:{" "}
                      </span>
                      {q.explanation}
                    </p>
                    <button
                      type="button"
                      onClick={() => onReset(q.id)}
                      className="mt-3 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-600 transition hover:bg-white dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                    >
                      Refazer questão
                    </button>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}

function StarIcon({ filled }) {
  return (
    <svg
      width="13"
      height="13"
      viewBox="0 0 24 24"
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  );
}
