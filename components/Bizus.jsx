"use client";

import { useMemo, useState } from "react";
import { TOPICS, BIZUS, BANCA_COPESE } from "@/lib/data";

const selectClass =
  "rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200";

export default function Bizus() {
  const [topic, setTopic] = useState("all");

  const filtered = useMemo(
    () => BIZUS.filter((b) => topic === "all" || b.topic === topic),
    [topic]
  );

  return (
    <div className="animate-fade-in">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-black sm:text-3xl">Bizus & Banca</h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Macetes, pegadinhas clássicas e o raciocínio do examinador da COPESE/UFPI.
          </p>
        </div>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600 dark:bg-slate-900 dark:text-slate-300">
          {BIZUS.length} bizus · {BANCA_COPESE.pegadinhas.length} pegadinhas mapeadas
        </span>
      </div>

      {/* Perfil da banca */}
      <section className="mt-5 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="bg-gradient-to-br from-slate-900 via-indigo-900 to-violet-900 p-6 text-white sm:p-8">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide ring-1 ring-white/20">
            Pensando como o examinador
          </span>
          <h2 className="mt-3 text-xl font-black sm:text-2xl">{BANCA_COPESE.nome}</h2>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-indigo-100">
            {BANCA_COPESE.resumo}
          </p>
        </div>

        <div className="flex flex-wrap gap-2 p-5 sm:p-6">
          {BANCA_COPESE.perfil.map((item) => (
            <span
              key={item}
              className="rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-xs font-medium text-indigo-800 dark:border-indigo-500/30 dark:bg-indigo-500/10 dark:text-indigo-200"
            >
              {item}
            </span>
          ))}
        </div>
      </section>

      {/* Padrões de questão */}
      <section className="mt-8">
        <h2 className="text-xl font-bold sm:text-2xl">Como o examinador arma a questão</h2>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Reconheça o padrão e a resposta certa aparece mais rápido.
        </p>

        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {BANCA_COPESE.padroes.map((p) => (
            <div
              key={p.id}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
            >
              <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100">
                {p.titulo}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {p.descricao}
              </p>
              <div className="mt-3 rounded-xl bg-emerald-50 p-3 text-sm text-emerald-800 dark:bg-emerald-500/10 dark:text-emerald-200">
                <span className="font-semibold">Como furar: </span>
                {p.comoUsar}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Pegadinhas clássicas */}
      <section className="mt-8">
        <h2 className="text-xl font-bold sm:text-2xl">Pegadinhas clássicas</h2>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Onde a banca costuma trocar as definições — e qual é o gabarito.
        </p>

        <div className="mt-4 grid gap-3 lg:grid-cols-2">
          {BANCA_COPESE.pegadinhas.map((p) => (
            <div
              key={p.id}
              className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900"
            >
              <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                {p.tema}
              </span>
              <p className="mt-3 text-sm leading-relaxed text-rose-700 dark:text-rose-300">
                <span className="font-bold">Armadilha: </span>
                {p.armadilha}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-emerald-700 dark:text-emerald-300">
                <span className="font-bold">Gabarito: </span>
                {p.correta}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Estratégia de prova */}
      <section className="mt-8 rounded-2xl border border-blue-200 bg-blue-50/70 p-5 dark:border-blue-500/30 dark:bg-blue-500/5 sm:p-6">
        <h2 className="text-lg font-bold text-blue-900 dark:text-blue-100">
          Estratégia de prova
        </h2>
        <ol className="mt-3 space-y-2">
          {BANCA_COPESE.estrategia.map((item, i) => (
            <li key={item} className="flex gap-3 text-sm text-blue-900 dark:text-blue-100">
              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-blue-600 text-[11px] font-bold text-white">
                {i + 1}
              </span>
              <span className="pt-0.5 leading-relaxed">{item}</span>
            </li>
          ))}
        </ol>
      </section>

      {/* Bizus por disciplina */}
      <section className="mt-10">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold sm:text-2xl">Bizus por disciplina</h2>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Dica rápida, pegadinha e como o assunto costuma cair.
            </p>
          </div>
          <select
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className={selectClass}
            aria-label="Filtrar bizus por disciplina"
          >
            <option value="all">Todas as disciplinas</option>
            {TOPICS.map((t) => (
              <option key={t.id} value={t.id}>
                {t.priority}º · {t.name}
              </option>
            ))}
          </select>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((b) => {
            const topicInfo = TOPICS.find((t) => t.id === b.topic);
            return (
              <article
                key={b.id}
                className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="flex items-center gap-2">
                  <span
                    className="rounded-full px-2.5 py-1 text-[11px] font-semibold text-white"
                    style={{ backgroundColor: topicInfo?.color || "#475569" }}
                  >
                    {topicInfo?.name}
                  </span>
                </div>

                <h3 className="mt-3 text-sm font-bold text-slate-800 dark:text-slate-100">
                  {b.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {b.tip}
                </p>

                <div className="mt-3 rounded-xl bg-rose-50 p-3 text-sm leading-relaxed text-rose-800 dark:bg-rose-500/10 dark:text-rose-200">
                  <span className="font-semibold">Pegadinha: </span>
                  {b.pegadinha}
                </div>

                <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-semibold text-slate-600 dark:text-slate-300">
                    Como cai:{" "}
                  </span>
                  {b.comoCai}
                </p>
              </article>
            );
          })}
        </div>

        {filtered.length === 0 && (
          <div className="mt-6 rounded-2xl border border-dashed border-slate-300 p-10 text-center dark:border-slate-700">
            <p className="font-semibold">Nenhum bizu nesta disciplina.</p>
          </div>
        )}
      </section>
    </div>
  );
}
