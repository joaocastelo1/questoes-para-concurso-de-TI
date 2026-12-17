"use client";

import { useEffect, useMemo, useState } from "react";
import { TOPICS, FLASHCARDS } from "@/lib/data";

function shuffle(array) {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const selectClass =
  "rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200";

export default function Flashcards({ state, onToggleKnown, flashcards = FLASHCARDS }) {
  const [topic, setTopic] = useState("all");
  const [seed, setSeed] = useState(0);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const deck = useMemo(() => {
    const base = flashcards.filter((f) => topic === "all" || f.topic === topic);
    return seed === 0 ? base : shuffle(base);
  }, [topic, seed, flashcards]);

  const safeIndex = deck.length ? Math.min(index, deck.length - 1) : 0;
  const card = deck[safeIndex];
  const known = card ? state.knownCards.includes(card.id) : false;
  const topicInfo = card ? TOPICS.find((t) => t.id === card.topic) : null;
  const knownInDeck = deck.filter((c) => state.knownCards.includes(c.id)).length;

  const goPrev = () => {
    setFlipped(false);
    setIndex((i) => Math.max(0, i - 1));
  };

  const goNext = () => {
    setFlipped(false);
    setIndex((i) => Math.min(deck.length - 1, i + 1));
  };

  const changeTopic = (value) => {
    setTopic(value);
    setIndex(0);
    setFlipped(false);
  };

  const doShuffle = () => {
    setSeed((s) => s + 1);
    setIndex(0);
    setFlipped(false);
  };

  useEffect(() => {
    const onKey = (e) => {
      const tag = e.target?.tagName;
      if (tag === "INPUT" || tag === "SELECT" || tag === "TEXTAREA") return;

      if (e.code === "Space") {
        e.preventDefault();
        setFlipped((f) => !f);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        setFlipped(false);
        setIndex((i) => Math.min(deck.length - 1, i + 1));
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        setFlipped(false);
        setIndex((i) => Math.max(0, i - 1));
      }
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [deck.length]);

  return (
    <div className="animate-fade-in">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-black sm:text-3xl">Flashcards</h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Memorização ativa: clique para revelar a resposta e marque o que já domina.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <select
            value={topic}
            onChange={(e) => changeTopic(e.target.value)}
            className={selectClass}
            aria-label="Filtrar flashcards por disciplina"
          >
            <option value="all">Todas as disciplinas</option>
            {TOPICS.map((t) => (
              <option key={t.id} value={t.id}>
                {t.priority}º · {t.name}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={doShuffle}
            className="rounded-xl border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            Embaralhar
          </button>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
        <span>
          Card {safeIndex + 1} de {deck.length}
        </span>
        <span>
          Dominados neste baralho: {knownInDeck}/{deck.length}
        </span>
      </div>

      <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
        <div
          className="h-full rounded-full bg-gradient-to-r from-blue-500 to-violet-500 transition-all"
          style={{ width: `${deck.length ? ((safeIndex + 1) / deck.length) * 100 : 0}%` }}
        />
      </div>

      {card ? (
        <>
          <div className="mt-5 [perspective:1400px]">
            <button
              type="button"
              onClick={() => setFlipped((f) => !f)}
              aria-label="Virar flashcard"
              className="block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-50 dark:focus-visible:ring-offset-slate-950"
            >
              <div
                className={`preserve-3d relative h-72 w-full transition-transform duration-500 sm:h-80 ${
                  flipped ? "rotate-y-180" : ""
                }`}
              >
                <div className="backface-hidden absolute inset-0 flex flex-col rounded-3xl border border-slate-200 bg-gradient-to-br from-white to-slate-50 p-6 shadow-soft dark:border-slate-800 dark:from-slate-900 dark:to-slate-950 sm:p-8">
                  <div className="flex items-center gap-2">
                    <span
                      className="rounded-full px-2.5 py-1 text-[11px] font-semibold text-white"
                      style={{ backgroundColor: topicInfo?.color || "#475569" }}
                    >
                      {topicInfo?.name}
                    </span>
                    {known && (
                      <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 ring-1 ring-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-300 dark:ring-emerald-500/30">
                        Dominado
                      </span>
                    )}
                  </div>

                  <div className="flex flex-1 items-center justify-center">
                    <p className="text-center text-xl font-bold leading-snug sm:text-2xl">
                      {card.front}
                    </p>
                  </div>

                  <p className="text-center text-xs text-slate-400 dark:text-slate-500">
                    Clique no card (ou pressione Espaço) para revelar
                  </p>
                </div>

                <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col rounded-3xl border border-blue-200 bg-gradient-to-br from-blue-600 to-violet-600 p-6 text-white shadow-soft dark:border-blue-700 sm:p-8">
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-white/20 px-2.5 py-1 text-[11px] font-semibold">
                      {topicInfo?.name}
                    </span>
                    {known && (
                      <span className="rounded-full bg-white/20 px-2.5 py-1 text-[11px] font-semibold">
                        Dominado
                      </span>
                    )}
                  </div>

                  <div className="flex flex-1 items-center justify-center overflow-y-auto">
                    <p className="text-center text-lg font-medium leading-relaxed sm:text-xl">
                      {card.back}
                    </p>
                  </div>

                  <p className="text-center text-xs text-blue-100">
                    Clique novamente para voltar à pergunta
                  </p>
                </div>
              </div>
            </button>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              onClick={goPrev}
              disabled={safeIndex === 0}
              className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              Anterior
            </button>

            <button
              type="button"
              onClick={() => setFlipped((f) => !f)}
              className="rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-700 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200"
            >
              Virar card
            </button>

            <button
              type="button"
              onClick={goNext}
              disabled={safeIndex >= deck.length - 1}
              className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              Próximo
            </button>

            <button
              type="button"
              onClick={() => onToggleKnown(card.id)}
              className={`rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                known
                  ? "border border-emerald-300 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 dark:border-emerald-500/40 dark:bg-emerald-500/10 dark:text-emerald-300"
                  : "bg-gradient-to-r from-emerald-600 to-teal-600 text-white hover:opacity-95"
              }`}
            >
              {known ? "Remover domínio" : "Marcar como dominado"}
            </button>
          </div>

          <p className="mt-4 text-center text-xs text-slate-400 dark:text-slate-500">
            Atalhos: setas para navegar, Espaço para virar.
          </p>
        </>
      ) : (
        <div className="mt-8 rounded-2xl border border-dashed border-slate-300 p-10 text-center dark:border-slate-700">
          <p className="font-semibold">Nenhum flashcard nesta disciplina.</p>
        </div>
      )}
    </div>
  );
}
