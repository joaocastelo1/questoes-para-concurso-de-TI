export const ESCRITORIO_SUBTOPICS = [
  "Excel / Calc",
  "Word / Writer",
  "PowerPoint / Impress",
  "Office / Geral",
];

const ESCRITORIO_BY_ID = {
  ae1: "Excel / Calc",
  ae2: "Excel / Calc",
  ae3: "Word / Writer",
  ae4: "Word / Writer",
  ae5: "Word / Writer",
  ae6: "Excel / Calc",
  ae7: "Word / Writer",
  ae8: "Excel / Calc",
  ae9: "Excel / Calc",
  ae10: "PowerPoint / Impress",
  ae11: "Excel / Calc",
  ae12: "Excel / Calc",
  ae13: "Excel / Calc",
  ae14: "PowerPoint / Impress",
  ae15: "Excel / Calc",
  ae16: "Excel / Calc",
  ae17: "Excel / Calc",
  ae18: "Excel / Calc",
  ae19: "Excel / Calc",
  ae20: "Excel / Calc",
  ae21: "Excel / Calc",
  ae22: "Excel / Calc",
  ae23: "Excel / Calc",
  ae24: "Excel / Calc",
  ae25: "Word / Writer",
  ae26: "Excel / Calc",
  ae27: "Excel / Calc",
  ae28: "Excel / Calc",
  ae29: "Excel / Calc",
  ae30: "Word / Writer",
  ae31: "Excel / Calc",
  ae32: "Office / Geral",
  ae33: "Excel / Calc",
  ae34: "Word / Writer",
  ae35: "Excel / Calc",
  ae36: "Excel / Calc",
  ae37: "PowerPoint / Impress",
  ae38: "Excel / Calc",
  ae39: "Excel / Calc",
};

export function getSubtopicsForTopic(topicId) {
  return topicId === "escritorio" ? ESCRITORIO_SUBTOPICS : [];
}

export function getSubtopic(question) {
  if (!question) return null;
  if (question.subtopic) return question.subtopic;
  if (question.topic === "escritorio") {
    return ESCRITORIO_BY_ID[question.id] || "Office / Geral";
  }
  return null;
}
