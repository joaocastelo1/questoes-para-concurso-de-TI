"use client";

import { useEffect, useMemo, useState } from "react";
import { MATEMATICA_TRACK, countTrackTopics } from "@/lib/materias";

const STORAGE_KEY = "infoconcurso.pi.materias.progress.v1";

const PRIORITY_STYLE = {
  ALTA: "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300",
  MÉDIA: "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
  BAIXA: "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300",
};

function topicKey(groupIndex, topicIndex) {
  return `${groupIndex}:${topicIndex}`;
}

export default function MateriaPronta({ track = MATEMATICA_TRACK }) {
  const [hydrated, setHydrated] = useState(false);
  const [open, setOpen] = useState(false);
  const [checkedKeys, setCheckedKeys] = useState(() => new Set());
  const [openGroups, setOpenGroups] = useState(() => ({
    [track.groups[0]?.label || "1"]: true,
  }));
  const [copied, setCopied] = useState(false);

  const totalTopics = useMemo(() => countTrackTopics(track), [track]);
  const checkedCount = checkedKeys.size;
  const progressPct = totalTopics ? Math.round((checkedCount / totalTopics) * 100) : 0;

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        const list = parsed?.[track.id];
        if (Array.isArray(list)) setCheckedKeys(new Set(list));
      }
    } catch (err) {
      /* dados locais inválidos: ignora */
    }
    setHydrated(true);
  }, [track.id]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      let parsed = {};
      try {
        parsed = raw ? JSON.parse(raw) : {};
      } catch (err) {
        parsed = {};
      }
      parsed[track.id] = [...checkedKeys];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
    } catch (err) {
      /* armazenamento indisponível */
    }
  }, [checkedKeys, hydrated, track.id]);

  const toggleOpen = () => {
    setOpen((value) => {
      if (!value) {
        setOpenGroups((prev) => {
          const hasOpen = Object.values(prev).some(Boolean);
          return hasOpen ? prev : { [track.groups[0]?.label || "1"]: true };
        });
      }
      return !value;
    });
  };

  const toggleTopic = (key) => {
    setCheckedKeys((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  const toggleGroup = (label) => {
    setOpenGroups((prev) => ({ ...prev, [label]: !prev[label] }));
  };

  const setAll = (checked) => {
    if (!checked) {
      setCheckedKeys(new Set());
      return;
    }
    const keys = [];
    track.groups.forEach((group, gi) => {
      group.topics.forEach((_, ti) => keys.push(topicKey(gi, ti)));
    });
    setCheckedKeys(new Set(keys));
  };

  const copyContent = async () => {
    const lines = [track.name, ""];
    track.groups.forEach((group) => {
      lines.push(`${group.label}. ${group.title}${group.priority ? ` (${group.priority})` : ""}`);
      group.topics.forEach((topic) => {
        const label = topic.label ? `${topic.label} ` : "• ";
        lines.push(`${label}${topic.name}${topic.priority ? ` (${topic.priority})` : ""}`);
      });
      lines.push("");
    });
    lines.push("Ordem recomendada de estudo:");
    track.studyPlan.forEach((item, index) => lines.push(`${index + 1}. ${item}`));

    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch (err) {
      /* clipboard indisponível */
    }
  };

  return (
    <section className="mt-10">
      <div>
        <h2 className="text-xl font-bold sm:text-2xl">Matérias prontas para estudar</h2>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Trilhas com conteúdo já organizado, prioridades por tópico e ordem recomendada de estudo.
        </p>
      </div>

      <div className="mt-4 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center">
          <span
            className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl text-sm font-black text-white shadow-lg"
            style={{ backgroundColor: track.color }}
          >
            {track.abbr}
          </span>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-base font-black text-slate-900 dark:text-white sm:text-lg">
                {track.name}
              </h3>
              <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300">
                Trilha pronta
              </span>
            </div>
            <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
              {track.description}
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-2 text-[11px] font-semibold">
              <span className="rounded-full bg-slate-100 px-2.5 py-1 text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                {track.groups.length} módulos
              </span>
              <span className="rounded-full bg-slate-100 px-2.5 py-1 text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                {totalTopics} tópicos
              </span>
              <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300">
                {checkedCount}/{totalTopics} estudado(s) · {progressPct}%
              </span>
            </div>
            <div className="mt-2 h-1.5 w-full max-w-md overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
              <div
                className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 transition-all"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>

          <button
            type="button"
            onClick={toggleOpen}
            className="shrink-0 rounded-xl bg-gradient-to-r from-teal-600 to-emerald-600 px-4 py-2.5 text-sm font-bold text-white shadow-lg shadow-teal-600/20 transition hover:opacity-95"
          >
            {open ? "Fechar matéria" : "Estudar matéria"}
          </button>
        </div>

        {open && (
          <div className="border-t border-slate-200 bg-slate-50/40 p-5 dark:border-slate-800 dark:bg-slate-950/30 sm:p-6">
            <div className="grid gap-5 lg:grid-cols-[300px_minmax(0,1fr)]">
              <div className="space-y-4">
                <div className="rounded-2xl border border-teal-200 bg-teal-50/60 p-4 dark:border-teal-500/30 dark:bg-teal-500/5">
                  <h4 className="text-sm font-bold text-teal-900 dark:text-teal-200">
                    Ordem recomendada
                  </h4>
                  <p className="mt-1 text-xs text-teal-800/80 dark:text-teal-300/80">
                    Comece por estes blocos, nesta sequência:
                  </p>
                  <ol className="mt-3 space-y-2">
                    {track.studyPlan.map((item, index) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs leading-relaxed text-teal-900 dark:text-teal-100"
                      >
                        <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-teal-600 text-[10px] font-black text-white">
                          {index + 1}
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={copyContent}
                    className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
                  >
                    {copied ? "Copiado!" : "Copiar conteúdo"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setAll(true)}
                    className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
                  >
                    Marcar todos
                  </button>
                  <button
                    type="button"
                    onClick={() => setAll(false)}
                    className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
                  >
                    Limpar
                  </button>
                </div>
              </div>

              <div className="space-y-3">
                {track.groups.map((group, gi) => {
                  const isOpen = Boolean(openGroups[group.label]);
                  const groupKeys = group.topics.map((_, ti) => topicKey(gi, ti));
                  const groupDone = groupKeys.filter((key) => checkedKeys.has(key)).length;

                  return (
                    <div
                      key={group.label}
                      className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900"
                    >
                      <button
                        type="button"
                        onClick={() => toggleGroup(group.label)}
                        className="flex w-full items-center gap-3 px-4 py-3 text-left transition hover:bg-slate-50 dark:hover:bg-slate-800/60"
                      >
                        <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-slate-100 text-xs font-black text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                          {group.label}
                        </span>
                        <span className="min-w-0 flex-1 text-sm font-bold text-slate-800 dark:text-slate-100">
                          {group.title}
                        </span>
                        {group.priority && (
                          <span
                            className={`hidden rounded-full px-2 py-0.5 text-[10px] font-bold sm:inline ${
                              PRIORITY_STYLE[group.priority] || PRIORITY_STYLE.MÉDIA
                            }`}
                          >
                            {group.priority}
                          </span>
                        )}
                        <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                          {groupDone}/{group.topics.length}
                        </span>
                        <span
                          className={`text-slate-400 transition-transform dark:text-slate-500 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        >
                          <ChevronIcon />
                        </span>
                      </button>

                      {isOpen && (
                        <ul className="space-y-1.5 border-t border-slate-100 p-3 dark:border-slate-800">
                          {group.topics.map((topic, ti) => {
                            const key = topicKey(gi, ti);
                            const isChecked = checkedKeys.has(key);
                            return (
                              <li key={key}>
                                <label
                                  className={`flex cursor-pointer items-start gap-2.5 rounded-xl border px-3 py-2.5 text-sm transition ${
                                    isChecked
                                      ? "border-emerald-200 bg-emerald-50/60 text-slate-500 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-slate-400"
                                      : "border-transparent bg-slate-50/70 text-slate-700 hover:border-teal-200 hover:bg-teal-50/40 dark:bg-slate-950/40 dark:text-slate-200 dark:hover:border-teal-700"
                                  }`}
                                >
                                  <input
                                    type="checkbox"
                                    checked={isChecked}
                                    onChange={() => toggleTopic(key)}
                                    className="mt-0.5 h-4 w-4 shrink-0 accent-emerald-600"
                                  />
                                  {topic.label ? (
                                    <span className="mt-0.5 w-9 shrink-0 text-[11px] font-bold text-slate-400 dark:text-slate-500">
                                      {topic.label}
                                    </span>
                                  ) : (
                                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-300 dark:bg-slate-600" />
                                  )}
                                  <span
                                    className={`min-w-0 flex-1 leading-relaxed ${
                                      isChecked ? "line-through" : ""
                                    }`}
                                  >
                                    {topic.name}
                                  </span>
                                  {topic.priority && (
                                    <span
                                      className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold ${
                                        PRIORITY_STYLE[topic.priority] || PRIORITY_STYLE.MÉDIA
                                      }`}
                                    >
                                      {topic.priority}
                                    </span>
                                  )}
                                </label>
                              </li>
                            );
                          })}
                        </ul>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function ChevronIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}
