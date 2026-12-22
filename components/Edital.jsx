"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  BANCA_PROFILES,
  GENERIC_BANCA,
  editalSignature,
  matchTopicsForSubject,
  parseEdital,
} from "@/lib/edital";
import MateriaPronta from "./MateriaPronta";

const STORAGE_KEY = "infoconcurso.pi.edital.v1";
const PROGRESS_KEY = "infoconcurso.pi.edital.progress.v1";
const MAX_FILE_SIZE = 50 * 1024 * 1024;

let pdfjsPromise = null;

async function loadPdfJs() {
  if (!pdfjsPromise) {
    pdfjsPromise = import("pdfjs-dist").then((pdfjs) => {
      pdfjs.GlobalWorkerOptions.workerSrc = new URL(
        "pdfjs-dist/build/pdf.worker.min.mjs",
        import.meta.url
      ).toString();
      return pdfjs;
    });
  }
  return pdfjsPromise;
}

async function extractTextFromPdf(file, onProgress) {
  const pdfjs = await loadPdfJs();
  const buffer = await file.arrayBuffer();
  const loadingTask = pdfjs.getDocument({
    data: new Uint8Array(buffer),
    isEvalSupported: false,
    useWorkerFetch: false,
  });
  const pdf = await loadingTask.promise;
  const pageCount = pdf.numPages;
  const pages = [];

  try {
    for (let pageNumber = 1; pageNumber <= pageCount; pageNumber += 1) {
      onProgress?.(pageNumber, pageCount);
      const page = await pdf.getPage(pageNumber);
      const content = await page.getTextContent();
      const lines = [];
      let currentLine = "";
      let lastY = null;

      for (const item of content.items) {
        if (typeof item.str !== "string") continue;
        const str = item.str;
        const y = Array.isArray(item.transform) ? item.transform[5] : null;

        if (
          currentLine &&
          lastY !== null &&
          y !== null &&
          Math.abs(y - lastY) > 3
        ) {
          lines.push(currentLine);
          currentLine = "";
        }

        if (item.hasEOL) {
          if (
            currentLine &&
            str &&
            !/\s$/.test(currentLine) &&
            !/^\s/.test(str)
          ) {
            currentLine += " ";
          }
          currentLine += str;
          if (currentLine.trim()) lines.push(currentLine);
          currentLine = "";
        } else {
          if (
            currentLine &&
            str &&
            !/\s$/.test(currentLine) &&
            !/^\s/.test(str)
          ) {
            currentLine += " ";
          }
          currentLine += str;
        }
        if (y !== null) lastY = y;
      }

      if (currentLine.trim()) lines.push(currentLine);
      pages.push(lines.join("\n"));
      page.cleanup?.();
    }
  } finally {
    await pdf.destroy?.();
  }

  return { text: pages.join("\n"), pageCount };
}

function fileSizeLabel(bytes) {
  if (!bytes && bytes !== 0) return "";
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1).replace(".", ",")} MB`;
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

export default function Edital({ onOpenTopic, onStartQuiz }) {
  const [hydrated, setHydrated] = useState(false);
  const [edital, setEdital] = useState(null);
  const [progress, setProgress] = useState({});
  const [selectedSubjectId, setSelectedSubjectId] = useState(null);
  const [loading, setLoading] = useState(null);
  const [error, setError] = useState("");
  const [dragOver, setDragOver] = useState(false);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.subjects) && parsed.subjects.length > 0) {
          setEdital(parsed);
          setSelectedSubjectId(parsed.subjects[0].id);
        }
      }
      const rawProgress = localStorage.getItem(PROGRESS_KEY);
      if (rawProgress) {
        const parsedProgress = JSON.parse(rawProgress);
        if (parsedProgress && typeof parsedProgress === "object") {
          setProgress(parsedProgress);
        }
      }
    } catch (err) {
      /* dados locais inválidos: ignora */
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      if (edital) localStorage.setItem(STORAGE_KEY, JSON.stringify(edital));
      else localStorage.removeItem(STORAGE_KEY);
    } catch (err) {
      /* armazenamento indisponível */
    }
  }, [edital, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
    } catch (err) {
      /* armazenamento indisponível */
    }
  }, [progress, hydrated]);

  const signature = useMemo(() => editalSignature(edital), [edital]);

  const selectedSubject = useMemo(() => {
    if (!edital?.subjects?.length) return null;
    return (
      edital.subjects.find((subject) => subject.id === selectedSubjectId) ||
      edital.subjects[0]
    );
  }, [edital, selectedSubjectId]);

  const selectedChecked = useMemo(() => {
    if (!selectedSubject) return [];
    const list = progress?.[signature]?.[selectedSubject.id];
    return Array.isArray(list) ? list : [];
  }, [progress, signature, selectedSubject]);

  const selectedMappedTopics = useMemo(() => {
    if (!selectedSubject) return [];
    return matchTopicsForSubject(selectedSubject.name, selectedSubject.topics);
  }, [selectedSubject]);

  const processFile = async (file) => {
    if (!file) return;
    setError("");

    const isPdf =
      file.type === "application/pdf" || /\.pdf$/i.test(file.name || "");
    if (!isPdf) {
      setError("Envie um arquivo em PDF (.pdf).");
      return;
    }
    if (file.size > MAX_FILE_SIZE) {
      setError("O PDF é muito grande. Envie um arquivo de até 50 MB.");
      return;
    }

    setLoading({ fileName: file.name, current: 0, total: 0, phase: "reading" });

    try {
      const { text, pageCount } = await extractTextFromPdf(file, (current, total) => {
        setLoading({ fileName: file.name, current, total, phase: "extracting" });
      });

      if (!text || text.replace(/\s+/g, " ").trim().length < 60) {
        throw new Error(
          "Não foi possível extrair texto deste PDF. Ele pode ser digitalizado (imagem). Envie um PDF com texto selecionável ou aplique OCR antes."
        );
      }

      setLoading({ fileName: file.name, current: pageCount, total: pageCount, phase: "parsing" });
      const parsed = parseEdital(text, { fileName: file.name, pageCount });
      setEdital(parsed);
      setSelectedSubjectId(parsed.subjects[0]?.id || null);
      setCopied(false);
      setLoading(null);

      if (inputRef.current) inputRef.current.value = "";
    } catch (err) {
      const message =
        err?.name === "PasswordException"
          ? "Este PDF está protegido por senha. Remova a proteção e tente novamente."
          : err?.name === "InvalidPDFException"
            ? "O arquivo enviado não parece ser um PDF válido."
            : err?.message || "Não foi possível ler o PDF. Tente novamente.";
      setError(message);
      setLoading(null);
    }
  };

  const onInputChange = (event) => {
    const file = event.target.files?.[0];
    if (file) processFile(file);
  };

  const onDrop = (event) => {
    event.preventDefault();
    setDragOver(false);
    const file = event.dataTransfer?.files?.[0];
    if (file) processFile(file);
  };

  const selectSubject = (subjectId) => {
    setSelectedSubjectId(subjectId);
    setCopied(false);
  };

  const toggleTopic = (index) => {
    if (!selectedSubject) return;
    setProgress((prev) => {
      const currentSig = prev[signature] || {};
      const currentList = Array.isArray(currentSig[selectedSubject.id])
        ? currentSig[selectedSubject.id]
        : [];
      const nextList = currentList.includes(index)
        ? currentList.filter((i) => i !== index)
        : [...currentList, index];
      return {
        ...prev,
        [signature]: { ...currentSig, [selectedSubject.id]: nextList },
      };
    });
  };

  const setAllTopics = (checked) => {
    if (!selectedSubject) return;
    const indices = checked ? selectedSubject.topics.map((_, i) => i) : [];
    setProgress((prev) => ({
      ...prev,
      [signature]: {
        ...(prev[signature] || {}),
        [selectedSubject.id]: indices,
      },
    }));
  };

  const copyContent = async () => {
    if (!selectedSubject) return;
    const text = selectedSubject.topics
      .map((topic, index) => `${index + 1}. ${topic}`)
      .join("\n");
    try {
      await navigator.clipboard.writeText(`${selectedSubject.name}\n\n${text}`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch (err) {
      setError("Não foi possível copiar o conteúdo para a área de transferência.");
    }
  };

  const changeBanca = (bancaId) => {
    if (!edital) return;
    const profile =
      bancaId === GENERIC_BANCA.id
        ? GENERIC_BANCA
        : BANCA_PROFILES.find((item) => item.id === bancaId);
    if (!profile) return;
    const nextBanca =
      profile.id === GENERIC_BANCA.id
        ? { ...GENERIC_BANCA, confidence: 0, evidence: "", detected: false }
        : { ...profile, confidence: 100, evidence: edital.banca?.evidence || "", detected: true };
    setEdital((prev) => ({ ...prev, banca: nextBanca }));
  };

  const removeEdital = () => {
    if (
      typeof window !== "undefined" &&
      !window.confirm("Remover o edital analisado e o progresso de estudo dele?")
    ) {
      return;
    }
    setEdital(null);
    setSelectedSubjectId(null);
    setError("");
    setProgress((prev) => {
      if (!prev[signature]) return prev;
      const next = { ...prev };
      delete next[signature];
      return next;
    });
    if (inputRef.current) inputRef.current.value = "";
  };

  const uploadArea = (
    <label
      htmlFor="edital-pdf-input"
      onDragOver={(event) => {
        event.preventDefault();
        setDragOver(true);
      }}
      onDragLeave={() => setDragOver(false)}
      onDrop={onDrop}
      className={`flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed px-5 py-10 text-center transition ${
        dragOver
          ? "border-blue-500 bg-blue-50 dark:border-blue-400 dark:bg-blue-500/10"
          : "border-slate-300 bg-white hover:border-blue-400 hover:bg-blue-50/40 dark:border-slate-700 dark:bg-slate-900 dark:hover:border-blue-500 dark:hover:bg-blue-500/5"
      }`}
    >
      <input
        ref={inputRef}
        id="edital-pdf-input"
        type="file"
        accept="application/pdf,.pdf"
        className="sr-only"
        onChange={onInputChange}
      />
      <span className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-blue-600 to-violet-600 text-white shadow-lg shadow-blue-600/20">
        <UploadIcon />
      </span>
      <span className="mt-4 text-base font-bold text-slate-800 dark:text-slate-100">
        {dragOver ? "Solte o PDF aqui" : "Arraste o edital em PDF ou clique para escolher"}
      </span>
      <span className="mt-1 text-xs text-slate-500 dark:text-slate-400">
        PDF com texto selecionável · até 50 MB · o arquivo não sai do seu navegador
      </span>
    </label>
  );

  const loadingPanel = loading && (
    <div className="mt-5 rounded-2xl border border-blue-200 bg-blue-50/60 p-5 dark:border-blue-500/30 dark:bg-blue-500/10">
      <div className="flex items-center gap-3">
        <span className="h-5 w-5 animate-spin rounded-full border-2 border-blue-600 border-t-transparent dark:border-blue-300 dark:border-t-transparent" />
        <div className="min-w-0">
          <p className="truncate text-sm font-bold text-blue-800 dark:text-blue-200">
            {loading.phase === "reading" && "Preparando o PDF..."}
            {loading.phase === "extracting" &&
              (loading.total
                ? `Lendo página ${loading.current} de ${loading.total}...`
                : "Lendo o PDF...")}
            {loading.phase === "parsing" && "Identificando banca e conteúdo programático..."}
          </p>
          <p className="truncate text-xs text-blue-700/80 dark:text-blue-300/80">
            {loading.fileName}
          </p>
        </div>
      </div>
      {loading.phase === "extracting" && loading.total > 0 && (
        <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-blue-100 dark:bg-blue-500/20">
          <div
            className="h-full rounded-full bg-gradient-to-r from-blue-600 to-violet-600 transition-all"
            style={{ width: `${Math.round((loading.current / loading.total) * 100)}%` }}
          />
        </div>
      )}
    </div>
  );

  if (!hydrated) {
    return (
      <div className="animate-fade-in">
        <h1 className="text-2xl font-black sm:text-3xl">Edital em PDF</h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Carregando seu edital...
        </p>
      </div>
    );
  }

  const checkedCount = selectedSubject
    ? selectedChecked.filter((index) => index >= 0 && index < selectedSubject.topics.length)
        .length
    : 0;
  const progressPct = selectedSubject?.topics?.length
    ? Math.round((checkedCount / selectedSubject.topics.length) * 100)
    : 0;

  return (
    <div className="animate-fade-in">
      <input
        ref={inputRef}
        id="edital-pdf-input"
        type="file"
        accept="application/pdf,.pdf"
        className="sr-only"
        onChange={onInputChange}
      />
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-black sm:text-3xl">Edital em PDF</h1>
          <p className="mt-1 max-w-2xl text-sm text-slate-500 dark:text-slate-400">
            Envie qualquer edital em PDF para identificar a banca, gerar o conteúdo
            programático e escolher a matéria para estudar.
          </p>
        </div>
        {edital && (
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              disabled={Boolean(loading)}
              onClick={() => inputRef.current?.click()}
              className="rounded-lg border border-blue-200 px-3 py-1.5 text-xs font-semibold text-blue-700 transition hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-blue-500/30 dark:text-blue-300 dark:hover:bg-blue-500/10"
            >
              Trocar PDF
            </button>
            <button
              type="button"
              disabled={Boolean(loading)}
              onClick={removeEdital}
              className="rounded-lg border border-rose-200 px-3 py-1.5 text-xs font-semibold text-rose-600 transition hover:bg-rose-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-rose-500/30 dark:text-rose-300 dark:hover:bg-rose-500/10"
            >
              Remover edital
            </button>
          </div>
        )}
      </div>

      {error && (
        <div className="mt-5 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-300">
          {error}
        </div>
      )}

      {loading && loadingPanel}

      {!edital && !loading && (
        <>
          <div className="mt-5 max-w-3xl">{uploadArea}</div>
          <div className="mt-6 grid max-w-3xl gap-3 sm:grid-cols-3">
            {[
              {
                step: "1",
                title: "Envie o PDF",
                text: "Qualquer edital de concurso com texto selecionável.",
              },
              {
                step: "2",
                title: "Banca + conteúdo",
                text: "Identificamos a banca e extraímos as matérias e tópicos do edital.",
              },
              {
                step: "3",
                title: "Escolha e estude",
                text: "Selecione uma matéria, marque o que já estudou e pratique questões.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900"
              >
                <span className="grid h-7 w-7 place-items-center rounded-lg bg-blue-50 text-xs font-black text-blue-700 dark:bg-blue-500/10 dark:text-blue-300">
                  {item.step}
                </span>
                <h3 className="mt-2 text-sm font-bold text-slate-800 dark:text-slate-100">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </>
      )}

      {edital && (
        <>
          <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400 dark:text-slate-500">
                  Edital analisado
                </p>
                <h2 className="mt-1 break-words text-lg font-black leading-snug text-slate-900 dark:text-white">
                  {edital.title}
                </h2>
                <p className="mt-1 break-all text-xs text-slate-500 dark:text-slate-400">
                  {edital.fileName}
                  {edital.pageCount ? ` · ${edital.pageCount} página(s)` : ""} ·{" "}
                  {formatDate(edital.extractedAt)}
                </p>
              </div>
              <div className="flex flex-wrap gap-2 text-[11px] font-semibold">
                <span className="rounded-full bg-blue-50 px-2.5 py-1 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300">
                  {edital.stats.subjectCount} matéria(s)
                </span>
                <span className="rounded-full bg-violet-50 px-2.5 py-1 text-violet-700 dark:bg-violet-500/10 dark:text-violet-300">
                  {edital.stats.topicCount} tópico(s)
                </span>
                {edital.cargos?.length > 0 && (
                  <span className="rounded-full bg-slate-100 px-2.5 py-1 text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                    {edital.cargos[0]}
                  </span>
                )}
              </div>
            </div>
          </section>

          {edital.warnings?.length > 0 && (
            <div className="mt-4 space-y-2">
              {edital.warnings.map((warning, index) => (
                <p
                  key={index}
                  className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-2.5 text-xs leading-relaxed text-amber-800 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-200"
                >
                  {warning}
                </p>
              ))}
            </div>
          )}

          <section className="mt-5 grid gap-4 lg:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-900 via-indigo-950 to-blue-950 p-5 text-white shadow-soft dark:border-slate-800 lg:col-span-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-blue-100">
                  Banca
                </span>
                {edital.banca?.confidence > 0 && (
                  <span className="rounded-full bg-emerald-400/20 px-2.5 py-1 text-[11px] font-semibold text-emerald-200">
                    {edital.banca.confidence}% de confiança
                  </span>
                )}
                {edital.banca?.questionStyle && (
                  <span className="rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-blue-100">
                    {edital.banca.questionStyle}
                  </span>
                )}
              </div>
              <h2 className="mt-3 text-2xl font-black">{edital.banca?.name}</h2>
              <p className="mt-1.5 text-sm font-medium text-blue-100">
                {edital.banca?.style}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-blue-100/85">
                {edital.banca?.profile}
              </p>

              {edital.banca?.evidence && (
                <p className="mt-3 rounded-xl bg-white/10 px-3 py-2 text-xs leading-relaxed text-blue-50/90">
                  Trecho identificado no PDF: “{edital.banca.evidence}”
                </p>
              )}

              <div className="mt-4 flex flex-wrap items-center gap-2">
                <label
                  htmlFor="edital-banca-select"
                  className="text-xs font-medium text-blue-100/80"
                >
                  Banca identificada:
                </label>
                <select
                  id="edital-banca-select"
                  value={
                    BANCA_PROFILES.some((item) => item.id === edital.banca?.id)
                      ? edital.banca.id
                      : GENERIC_BANCA.id
                  }
                  onChange={(event) => changeBanca(event.target.value)}
                  className="rounded-lg border border-white/20 bg-white/10 px-2.5 py-1.5 text-xs font-semibold text-white outline-none transition focus:border-white/60"
                >
                  <option value={GENERIC_BANCA.id} className="text-slate-900">
                    Banca não identificada
                  </option>
                  {BANCA_PROFILES.map((profile) => (
                    <option key={profile.id} value={profile.id} className="text-slate-900">
                      {profile.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100">
                Dicas para essa banca
              </h3>
              <ul className="mt-3 space-y-2.5">
                {(edital.banca?.tips || []).map((tip, index) => (
                  <li
                    key={index}
                    className="flex gap-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300"
                  >
                    <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-blue-100 text-[9px] font-black text-blue-700 dark:bg-blue-500/15 dark:text-blue-300">
                      {index + 1}
                    </span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className="mt-9">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <h2 className="text-xl font-bold sm:text-2xl">Conteúdo do edital</h2>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  Escolha uma matéria para ver os tópicos gerados e organizar seus estudos.
                </p>
              </div>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600 dark:bg-slate-900 dark:text-slate-300">
                {edital.subjects.length} matéria(s)
              </span>
            </div>

            <div className="mt-4 grid gap-4 lg:grid-cols-[320px_minmax(0,1fr)]">
              <div className="space-y-2">
                {edital.subjects.map((subject) => {
                  const active = selectedSubject?.id === subject.id;
                  const subjectChecked = progress?.[signature]?.[subject.id];
                  const doneCount = Array.isArray(subjectChecked)
                    ? subjectChecked.filter(
                        (index) => index >= 0 && index < subject.topics.length
                      ).length
                    : 0;
                  const pct = subject.topics.length
                    ? Math.round((doneCount / subject.topics.length) * 100)
                    : 0;

                  return (
                    <button
                      key={subject.id}
                      type="button"
                      onClick={() => selectSubject(subject.id)}
                      className={`w-full rounded-2xl border p-3.5 text-left shadow-sm transition ${
                        active
                          ? "border-blue-400 bg-blue-50/70 ring-2 ring-blue-500/20 dark:border-blue-500/60 dark:bg-blue-500/10"
                          : "border-slate-200 bg-white hover:border-blue-300 hover:bg-blue-50/40 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-700 dark:hover:bg-blue-500/5"
                      }`}
                    >
                      <span className="flex items-start justify-between gap-2">
                        <span
                          className={`text-sm font-bold leading-snug ${
                            active
                              ? "text-blue-800 dark:text-blue-200"
                              : "text-slate-800 dark:text-slate-100"
                          }`}
                        >
                          {subject.name}
                        </span>
                        <span className="shrink-0 rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                          {subject.topics.length} tópico(s)
                        </span>
                      </span>
                      <span className="mt-2 flex items-center gap-2">
                        <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                          <span
                            className="block h-full rounded-full bg-gradient-to-r from-blue-500 to-violet-500 transition-all"
                            style={{ width: `${pct}%` }}
                          />
                        </span>
                        <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400">
                          {pct}%
                        </span>
                      </span>
                      {subject.questionCount ? (
                        <span className="mt-1.5 inline-block rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-semibold text-amber-700 dark:bg-amber-500/10 dark:text-amber-300">
                          {subject.questionCount} questão(ões) no edital
                        </span>
                      ) : null}
                    </button>
                  );
                })}
              </div>

              {selectedSubject && (
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400 dark:text-slate-500">
                        Matéria selecionada
                      </p>
                      <h3 className="mt-1 text-xl font-black leading-snug text-slate-900 dark:text-white">
                        {selectedSubject.name}
                      </h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={copyContent}
                        className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                      >
                        {copied ? "Copiado!" : "Copiar conteúdo"}
                      </button>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                      {selectedSubject.topics.length} tópico(s)
                    </span>
                    {selectedSubject.questionCount ? (
                      <span className="rounded-full bg-amber-50 px-2.5 py-1 text-[11px] font-semibold text-amber-700 dark:bg-amber-500/10 dark:text-amber-300">
                        {selectedSubject.questionCount} questão(ões) prevista(s)
                      </span>
                    ) : null}
                    <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300">
                      {checkedCount}/{selectedSubject.topics.length} estudado(s) · {progressPct}%
                    </span>
                  </div>

                  <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-blue-500 to-violet-500 transition-all"
                      style={{ width: `${progressPct}%` }}
                    />
                  </div>

                  <div className="mt-5 rounded-2xl border border-blue-100 bg-blue-50/50 p-4 dark:border-blue-500/20 dark:bg-blue-500/5">
                    <p className="text-xs font-bold uppercase tracking-wide text-blue-800 dark:text-blue-200">
                      Estudar esta matéria
                    </p>
                    {selectedMappedTopics.length > 0 ? (
                      <>
                        <p className="mt-1 text-xs text-blue-700/80 dark:text-blue-300/80">
                          Pratique com as questões do banco relacionadas a esta matéria:
                        </p>
                        <div className="mt-3 flex flex-wrap gap-2">
                          {selectedMappedTopics.map((topic) => (
                            <button
                              key={topic.id}
                              type="button"
                              onClick={() => onOpenTopic(topic.id)}
                              className="flex items-center gap-2 rounded-xl border border-blue-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-blue-500"
                            >
                              <span
                                className="h-2.5 w-2.5 rounded-full"
                                style={{ backgroundColor: topic.color }}
                              />
                              Praticar {topic.name}
                            </button>
                          ))}
                        </div>
                        <div className="mt-3 flex flex-wrap gap-2">
                          <button
                            type="button"
                            onClick={() => onStartQuiz?.(selectedMappedTopics[0].id)}
                            className="rounded-xl bg-blue-600 px-3.5 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-blue-700"
                          >
                            Fazer quiz desta matéria
                          </button>
                          <button
                            type="button"
                            onClick={() => onOpenTopic("all")}
                            className="rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-600 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                          >
                            Ver todas as questões
                          </button>
                        </div>
                      </>
                    ) : (
                      <>
                        <p className="mt-1 text-xs text-blue-700/80 dark:text-blue-300/80">
                          Não encontramos questões específicas desta matéria no banco local.
                          Você ainda pode usar o conteúdo abaixo como roteiro e praticar questões gerais.
                        </p>
                        <div className="mt-3 flex flex-wrap gap-2">
                          <button
                            type="button"
                            onClick={() => onOpenTopic("all")}
                            className="rounded-xl bg-blue-600 px-3.5 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-blue-700"
                          >
                            Ver questões disponíveis
                          </button>
                          <button
                            type="button"
                            onClick={() => onStartQuiz?.("all")}
                            className="rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-600 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                          >
                            Fazer quiz geral
                          </button>
                        </div>
                      </>
                    )}
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
                    <h4 className="text-sm font-bold text-slate-800 dark:text-slate-100">
                      Conteúdo programático
                    </h4>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => setAllTopics(true)}
                        className="rounded-lg border border-slate-200 px-2.5 py-1 text-[11px] font-semibold text-slate-500 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-800"
                      >
                        Marcar todos
                      </button>
                      <button
                        type="button"
                        onClick={() => setAllTopics(false)}
                        className="rounded-lg border border-slate-200 px-2.5 py-1 text-[11px] font-semibold text-slate-500 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-800"
                      >
                        Limpar
                      </button>
                    </div>
                  </div>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    Marque os tópicos conforme for estudando. O progresso fica salvo neste navegador.
                  </p>

                  <ul className="mt-3 space-y-2">
                    {selectedSubject.topics.map((topic, index) => {
                      const isChecked = selectedChecked.includes(index);
                      return (
                        <li key={`${selectedSubject.id}-${index}`}>
                          <label
                            className={`flex cursor-pointer items-start gap-3 rounded-xl border px-3.5 py-3 text-sm leading-relaxed transition ${
                              isChecked
                                ? "border-emerald-200 bg-emerald-50/60 text-slate-500 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-slate-400"
                                : "border-slate-200 bg-slate-50/40 text-slate-700 hover:border-blue-300 dark:border-slate-800 dark:bg-slate-950/40 dark:text-slate-200 dark:hover:border-blue-700"
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={isChecked}
                              onChange={() => toggleTopic(index)}
                              className="mt-0.5 h-4 w-4 shrink-0 accent-emerald-600"
                            />
                            <span className={isChecked ? "line-through" : ""}>
                              <span className="mr-1.5 text-[11px] font-bold text-slate-400 dark:text-slate-500">
                                {index + 1}.
                              </span>
                              {topic}
                            </span>
                          </label>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}
            </div>
          </section>
        </>
      )}

      <MateriaPronta />
    </div>
  );
}

function UploadIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="17 8 12 3 7 8" />
      <line x1="12" y1="3" x2="12" y2="15" />
    </svg>
  );
}
