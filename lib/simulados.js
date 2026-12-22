import { TOPICS } from "./data";

export const SIMULADO_RULES = {
  totalQuestions: 50,
  durationMin: 240,
  pointsPerQuestion: 2,
  maxPoints: 100,
};

export const SIMULADO_BLOCKS = [
  {
    id: "pt",
    label: "Língua Portuguesa",
    minPct: 40,
    topics: [
      { id: "pt-leitura", count: 2 },
      { id: "pt-generos", count: 1 },
      { id: "pt-coesao", count: 2 },
      { id: "pt-recursos", count: 2 },
      { id: "pt-variacao", count: 1 },
      { id: "pt-reescrita", count: 2 },
    ],
  },
  {
    id: "geral",
    label: "Conhecimentos Gerais",
    minPct: 40,
    topics: [
      { id: "escritorio", count: 3 },
      { id: "internet", count: 2 },
      { id: "suporte", count: 3 },
      { id: "matematica", count: 2 },
    ],
  },
  {
    id: "especifico",
    label: "Conhecimentos Específicos",
    minPct: 50,
    topics: [
      { id: "hardware", count: 5 },
      { id: "so", count: 5 },
      { id: "redes", count: 6 },
      { id: "seguranca", count: 5 },
      { id: "bd-prog", count: 6 },
      { id: "ia", count: 3 },
    ],
  },
];

export const SIMULADO_PRESETS = [
  {
    id: "sim-01",
    title: "Simulado Completo 01",
    subtitle: "Primeiro treino completo com todas as disciplinas do edital.",
    seed: "cpi-completo",
    variant: 0,
  },
  {
    id: "sim-02",
    title: "Simulado Completo 02",
    subtitle: "Novo conjunto de questões para testar sua constância.",
    seed: "cpi-completo",
    variant: 1,
  },
  {
    id: "sim-03",
    title: "Simulado Completo 03",
    subtitle: "Prova completa com foco em resistência e controle de tempo.",
    seed: "cpi-completo",
    variant: 2,
  },
  {
    id: "sim-04",
    title: "Simulado Completo 04",
    subtitle: "Treino de véspera: todas as disciplinas na mesma prova.",
    seed: "cpi-completo",
    variant: 3,
  },
  {
    id: "sim-05",
    title: "Simulado Completo 05",
    subtitle: "Revisão final com questões ainda não usadas nos outros treinos.",
    seed: "cpi-completo",
    variant: 4,
  },
];

const TOPIC_BY_ID = new Map(TOPICS.map((topic) => [topic.id, topic]));

const BLOCK_BY_TOPIC = new Map();
for (const block of SIMULADO_BLOCKS) {
  for (const topic of block.topics) BLOCK_BY_TOPIC.set(topic.id, block);
}

export function getBlockByTopic(topicId) {
  return BLOCK_BY_TOPIC.get(topicId) || null;
}

export function getBlockLabel(topicId) {
  return BLOCK_BY_TOPIC.get(topicId)?.label || "";
}

export function getTopicName(topicId) {
  return TOPIC_BY_ID.get(topicId)?.name || topicId;
}

export function getBlueprintTotal(blueprint = SIMULADO_BLOCKS) {
  return blueprint.reduce(
    (acc, block) => acc + block.topics.reduce((sum, topic) => sum + topic.count, 0),
    0
  );
}

function hashString(value) {
  let hash = 2166136261;
  for (let i = 0; i < value.length; i++) {
    hash ^= value.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function mulberry32(seed) {
  let state = seed >>> 0;
  return function next() {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function seededShuffle(items, seedNumber) {
  const copy = [...items];
  const random = mulberry32(seedNumber);
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function pickSlice(items, count, variant) {
  if (!variant) return items.slice(0, count);
  const start = (variant * count) % items.length;
  if (start + count <= items.length) return items.slice(start, start + count);
  return [...items.slice(start), ...items.slice(0, start + count - items.length)].slice(0, count);
}

function scaleBlueprint(count) {
  const baseTotal = getBlueprintTotal();
  const target = Math.max(1, Math.min(Number(count) || baseTotal, 200));
  const rows = [];
  let order = 0;

  for (const block of SIMULADO_BLOCKS) {
    for (const topic of block.topics) {
      const exact = (target * topic.count) / baseTotal;
      const base = Math.floor(exact);
      rows.push({
        blockId: block.id,
        blockLabel: block.label,
        minPct: block.minPct,
        topicId: topic.id,
        base,
        frac: exact - base,
        order: order++,
      });
    }
  }

  const assigned = rows.reduce((acc, row) => acc + row.base, 0);
  const remaining = target - assigned;
  const ranked = [...rows].sort((a, b) => b.frac - a.frac || a.order - b.order);
  for (let i = 0; i < remaining; i++) ranked[i].base += 1;

  return SIMULADO_BLOCKS.map((block) => ({
    id: block.id,
    label: block.label,
    minPct: block.minPct,
    topics: rows
      .filter((row) => row.blockId === block.id && row.base > 0)
      .map((row) => ({ id: row.topicId, count: row.base })),
  })).filter((block) => block.topics.length > 0);
}

export function buildSimulado(questions, options = {}) {
  const {
    seed = "cpi-simulado",
    variant = 0,
    count = SIMULADO_RULES.totalQuestions,
    durationMin = SIMULADO_RULES.durationMin,
    id = "simulado",
    title = "Simulado",
  } = options;

  const targetCount = Math.max(1, Math.min(Number(count) || SIMULADO_RULES.totalQuestions, 200));
  const blueprint =
    targetCount === getBlueprintTotal() ? SIMULADO_BLOCKS : scaleBlueprint(targetCount);

  const pool = (questions || []).filter(
    (question) => Array.isArray(question.options) && question.options.length >= 2
  );

  const byTopic = new Map();
  for (const question of pool) {
    if (!byTopic.has(question.topic)) byTopic.set(question.topic, []);
    byTopic.get(question.topic).push(question);
  }
  for (const list of byTopic.values()) {
    list.sort((a, b) => String(a.id).localeCompare(String(b.id)));
  }

  const usedIds = new Set();
  const plan = blueprint.map((block) => {
    const slots = block.topics.reduce((acc, topic) => acc + topic.count, 0);
    const questionIds = [];

    for (const topic of block.topics) {
      const topicPool = byTopic.get(topic.id) || [];
      const shuffled = seededShuffle(topicPool, hashString(`${seed}|${topic.id}`));
      const picked = pickSlice(shuffled, topic.count, Number(variant) || 0);
      for (const question of picked) {
        if (usedIds.has(question.id)) continue;
        usedIds.add(question.id);
        questionIds.push(question.id);
      }
    }

    return {
      id: block.id,
      label: block.label,
      minPct: block.minPct,
      slots,
      questionIds,
    };
  });

  const fallbackPool = pool.filter((question) => !usedIds.has(question.id));
  const fallbackShuffled = seededShuffle(fallbackPool, hashString(`${seed}|fallback|${variant}`));
  let cursor = 0;

  for (const block of plan) {
    while (block.questionIds.length < block.slots && cursor < fallbackShuffled.length) {
      const question = fallbackShuffled[cursor++];
      if (usedIds.has(question.id)) continue;
      usedIds.add(question.id);
      block.questionIds.push(question.id);
    }
  }

  const questionById = new Map(pool.map((question) => [question.id, question]));
  const blocks = plan
    .map((block) => ({
      id: block.id,
      label: block.label,
      minPct: block.minPct,
      questionIds: block.questionIds.filter((questionId) => questionById.has(questionId)),
    }))
    .filter((block) => block.questionIds.length > 0);

  const examQuestions = blocks.flatMap((block) =>
    block.questionIds.map((questionId) => questionById.get(questionId))
  );

  return {
    id,
    title,
    seed,
    variant,
    total: examQuestions.length,
    durationMin,
    pointsPerQuestion: SIMULADO_RULES.pointsPerQuestion,
    maxPoints: examQuestions.length * SIMULADO_RULES.pointsPerQuestion,
    questions: examQuestions,
    blocks,
  };
}

export function evaluateSimulado(exam, answers = {}) {
  const questionById = new Map((exam.questions || []).map((question) => [question.id, question]));
  const safeAnswers = answers && typeof answers === "object" ? answers : {};

  const blocks = (exam.blocks || []).map((block) => {
    const total = block.questionIds.length;
    let correct = 0;
    for (const questionId of block.questionIds) {
      const question = questionById.get(questionId);
      if (question && safeAnswers[questionId] === question.answer) correct += 1;
    }
    const pct = total ? Math.round((correct / total) * 100) : 0;
    const minCorrect = Math.ceil((block.minPct * total) / 100 - 1e-9);
    return {
      id: block.id,
      label: block.label,
      total,
      correct,
      pct,
      minPct: block.minPct,
      minCorrect,
      passed: correct >= minCorrect,
    };
  });

  const total = (exam.questions || []).length;
  const correct = blocks.reduce((acc, block) => acc + block.correct, 0);
  const answered = (exam.questions || []).filter(
    (question) => safeAnswers[question.id] !== undefined && safeAnswers[question.id] !== null
  ).length;
  const blank = total - answered;
  const wrong = answered - correct;
  const points = correct * (exam.pointsPerQuestion || SIMULADO_RULES.pointsPerQuestion);
  const maxPoints = total * (exam.pointsPerQuestion || SIMULADO_RULES.pointsPerQuestion);

  const topicStats = [];
  for (const topic of TOPICS) {
    const topicQuestions = (exam.questions || []).filter((question) => question.topic === topic.id);
    if (!topicQuestions.length) continue;
    const topicCorrect = topicQuestions.filter(
      (question) => safeAnswers[question.id] === question.answer
    ).length;
    topicStats.push({
      id: topic.id,
      name: topic.name,
      abbr: topic.abbr,
      color: topic.color,
      total: topicQuestions.length,
      correct: topicCorrect,
      pct: Math.round((topicCorrect / topicQuestions.length) * 100),
    });
  }

  return {
    total,
    correct,
    wrong,
    blank,
    answered,
    points,
    maxPoints,
    pct: total ? Math.round((correct / total) * 100) : 0,
    passed: blocks.every((block) => block.passed),
    blocks,
    topicStats,
  };
}

export function formatDuration(totalSeconds) {
  const seconds = Math.max(0, Math.round(Number(totalSeconds) || 0));
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;
  if (hours > 0) return `${hours}h ${String(minutes).padStart(2, "0")}min`;
  return `${minutes}min ${String(secs).padStart(2, "0")}s`;
}

export function formatCountdown(totalSeconds) {
  const seconds = Math.max(0, Math.floor(Number(totalSeconds) || 0));
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;
  if (hours > 0) {
    return `${hours}:${String(minutes).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  }
  return `${String(minutes).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}
