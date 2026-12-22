/* Utilitários para interpretar editais em PDF: identifica a banca,
   extrai o conteúdo programático e relaciona as matérias com o banco de questões. */

import { TOPICS } from "./data";

const ACCENT_MAP = {
  á: "a",
  à: "a",
  â: "a",
  ã: "a",
  ä: "a",
  å: "a",
  é: "e",
  è: "e",
  ê: "e",
  ë: "e",
  í: "i",
  ì: "i",
  î: "i",
  ï: "i",
  ó: "o",
  ò: "o",
  ô: "o",
  õ: "o",
  ö: "o",
  ú: "u",
  ù: "u",
  û: "u",
  ü: "u",
  ç: "c",
  ñ: "n",
  ý: "y",
  ÿ: "y",
};

export function fold(value) {
  return Array.from(String(value || ""))
    .map((ch) => {
      if (ch.charCodeAt(0) < 128) return ch.toLowerCase();
      const lower = ch.toLowerCase();
      return ACCENT_MAP[lower] || lower;
    })
    .join("");
}

export const BANCA_PROFILES = [
  {
    id: "copese-ufpi",
    name: "COPESE/UFPI",
    aliases: [
      "copese/ufpi",
      "copese",
      "coordenadoria permanente de selecao e promocao de eventos",
      "universidade federal do piaui",
      "ufpi",
    ],
    style: "Múltipla escolha (A–E), com blocos de Língua Portuguesa e Conhecimentos Específicos.",
    profile:
      "Banca da Universidade Federal do Piauí. Costuma cobrar interpretação de texto, conceitos técnicos e enunciados diretos, com pegadinhas em detalhes, exceções e comandos.",
    tips: [
      "Leia o comando da questão com atenção: palavras como “exceto”, “incorreto” e “sempre” mudam a resposta.",
      "Treine interpretação de texto e reescrita, pois Língua Portuguesa costuma ter peso relevante.",
      "Revise atalhos, comandos e definições técnicas; a banca gosta de detalhes do dia a dia de TI.",
    ],
    questionStyle: "Objetiva (A–E)",
  },
  {
    id: "cebraspe",
    name: "CEBRASPE (CESPE)",
    aliases: ["cebraspe", "cespe", "centro de selecao e de promocao de eventos"],
    style: "Itens de julgamento (Certo/Errado) e, em alguns concursos, múltipla escolha.",
    profile:
      "Banca conhecida por itens de certo/errado com penalização por erro e por cobrar interpretação, exceções e literalidade de normas.",
    tips: [
      "Em itens Certo/Errado, cuidado com generalizações (“sempre”, “nunca”, “somente”).",
      "Só marque o que você domina: erro pode anular acerto.",
      "Treine leitura de enunciados longos e interpretação de situações-problema.",
    ],
    questionStyle: "Certo/Errado",
  },
  {
    id: "fcc",
    name: "FCC",
    aliases: ["fundacao carlos chagas", "fcc"],
    style: "Múltipla escolha (A–E), com forte cobrança de gramática normativa e letra da lei.",
    profile:
      "Banca tradicional, exigente em Língua Portuguesa, interpretação, concordância, regência e conhecimento literal de legislação.",
    tips: [
      "Revise gramática normativa e pegadinhas de concordância/regência.",
      "Estude a letra da lei e definições oficiais dos temas do edital.",
      "Elimine alternativas com termos extremos ou trocas sutis de conceito.",
    ],
    questionStyle: "Objetiva (A–E)",
  },
  {
    id: "vunesp",
    name: "VUNESP",
    aliases: ["vunesp", "fundacao para o vestibular da universidade estadual paulista"],
    style: "Múltipla escolha (A–E), com enunciados contextualizados.",
    profile:
      "Banca com questões bem redigidas, alternativas próximas e cobrança equilibrada entre teoria e aplicação prática.",
    tips: [
      "Compare as alternativas com calma: costumam diferir em detalhes.",
      "Pratique leitura de textos e situações-problema.",
      "Revise os tópicos básicos do edital antes de aprofundar exceções.",
    ],
    questionStyle: "Objetiva (A–E)",
  },
  {
    id: "fgv",
    name: "FGV",
    aliases: ["fundacao getulio vargas", "fgv"],
    style: "Múltipla escolha (A–E), com foco em interpretação e raciocínio.",
    profile:
      "Banca de alto nível, com enunciados contextuais, alternativas elaboradas e integração entre conceitos.",
    tips: [
      "Treine interpretação e leitura crítica de situações.",
      "Estude aplicações práticas, não apenas definições decoradas.",
      "Gerencie o tempo: os enunciados tendem a ser longos.",
    ],
    questionStyle: "Objetiva (A–E)",
  },
  {
    id: "cesgranrio",
    name: "CESGRANRIO",
    aliases: ["cesgranrio", "fundacao cesgranrio"],
    style: "Múltipla escolha (A–E), com questões diretas e bem distribuídas.",
    profile:
      "Banca com forte presença em concursos de empresas públicas e bancos, cobrando conceitos, cálculos e interpretação.",
    tips: [
      "Priorize os assuntos com maior incidência no cargo.",
      "Treine questões objetivas cronometradas.",
      "Revise conceitos básicos e detalhes de normas e ferramentas.",
    ],
    questionStyle: "Objetiva (A–E)",
  },
  {
    id: "ibfc",
    name: "IBFC",
    aliases: ["ibfc", "instituto brasileiro de formacao e capacitacao"],
    style: "Múltipla escolha (A–E), com enunciados objetivos.",
    profile:
      "Banca recorrente em concursos de prefeituras e órgãos públicos, com cobrança de conteúdo programático direto.",
    tips: [
      "Estude o conteúdo programático do edital ponto a ponto.",
      "Resolva provas anteriores da banca para a mesma área.",
      "Preste atenção em comandos como “é correto afirmar” e “exceto”.",
    ],
    questionStyle: "Objetiva (A–E)",
  },
  {
    id: "aocp",
    name: "Instituto AOCP",
    aliases: ["instituto aocp", "aocp"],
    style: "Múltipla escolha (A–E), com alternativas bem próximas.",
    profile:
      "Banca com questões técnicas objetivas e alternativas similares, exigindo atenção a detalhes.",
    tips: [
      "Leia todas as alternativas antes de decidir.",
      "Revise definições e diferenças entre conceitos parecidos.",
      "Treine questões comentadas para fixar pegadinhas.",
    ],
    questionStyle: "Objetiva (A–E)",
  },
  {
    id: "idecan",
    name: "IDECAN",
    aliases: ["idecan", "instituto de desenvolvimento educacional e cultural"],
    style: "Múltipla escolha (A–E), com foco em conceitos e detalhes.",
    profile:
      "Banca que costuma cobrar bastante definições, classificações e detalhes técnicos.",
    tips: [
      "Faça resumos com definições e classificações de cada tópico.",
      "Treine questões sobre detalhes e exceções.",
      "Revise o conteúdo programático completo do cargo.",
    ],
    questionStyle: "Objetiva (A–E)",
  },
  {
    id: "quadrix",
    name: "Quadrix",
    aliases: ["quadrix", "instituto quadrix"],
    style: "Múltipla escolha (A–E), com questões diretas e abrangentes.",
    profile:
      "Banca presente em muitos concursos de conselhos e prefeituras, com cobrança ampla do edital.",
    tips: [
      "Não deixe tópicos sem estudar: a distribuição costuma ser ampla.",
      "Pratique questões objetivas e controle o tempo.",
      "Revise pontos básicos de todas as disciplinas.",
    ],
    questionStyle: "Objetiva (A–E)",
  },
  {
    id: "consulplan",
    name: "Consulplan",
    aliases: ["consulplan", "instituto consulplan"],
    style: "Múltipla escolha (A–E), com enunciados contextualizados.",
    profile:
      "Banca com questões bem estruturadas e cobrança de interpretação e aplicação.",
    tips: [
      "Treine leitura de textos e casos práticos.",
      "Revise com questões comentadas.",
      "Fique atento às alternativas com detalhes sutis.",
    ],
    questionStyle: "Objetiva (A–E)",
  },
  {
    id: "ibade",
    name: "IBADE",
    aliases: ["ibade", "instituto brasileiro de apoio e desenvolvimento executivo"],
    style: "Múltipla escolha (A–E), com questões diretas.",
    profile:
      "Banca com provas objetivas e foco no conteúdo programático do edital.",
    tips: [
      "Siga o conteúdo programático do edital.",
      "Resolva provas anteriores da banca.",
      "Revise os conceitos mais cobrados na disciplina.",
    ],
    questionStyle: "Objetiva (A–E)",
  },
  {
    id: "fundatec",
    name: "FUNDATEC",
    aliases: ["fundatec", "fundacao universidade empresa de tecnologia e ciencias"],
    style: "Múltipla escolha (A–E), com questões técnicas e interpretativas.",
    profile:
      "Banca com questões bem elaboradas, alternativas próximas e cobrança de conceitos e legislação.",
    tips: [
      "Leia o enunciado até o final.",
      "Revise legislação e conceitos técnicos.",
      "Treine questões de provas anteriores.",
    ],
    questionStyle: "Objetiva (A–E)",
  },
  {
    id: "legalle",
    name: "Legalle Concursos",
    aliases: ["legalle", "legalle concursos"],
    style: "Múltipla escolha (A–E), com enunciados objetivos.",
    profile:
      "Banca com foco no conteúdo programático e questões de dificuldade equilibrada.",
    tips: [
      "Estude todos os itens do edital.",
      "Resolva questões de fixação.",
      "Revise os assuntos com maior peso.",
    ],
    questionStyle: "Objetiva (A–E)",
  },
];

export const GENERIC_BANCA = {
  id: "nao-identificada",
  name: "Banca não identificada",
  style: "Consulte o edital para confirmar o formato e os critérios de avaliação.",
  profile:
    "Não foi possível reconhecer a banca automaticamente no PDF. O conteúdo programático abaixo foi extraído do arquivo enviado.",
  tips: [
    "Confirme a banca e o formato da prova no edital oficial.",
    "Use o conteúdo programático extraído como roteiro de estudos.",
    "Resolva questões variadas para se adaptar a diferentes estilos de banca.",
  ],
  questionStyle: "Consulte o edital",
};

const CONTEXT_RE =
  /banca|organizadora|organizado|organizacao|comissao|elaboradora|elaboracao|realizacao|executora|responsavel/;

function countOccurrences(text, needle) {
  if (!needle) return 0;
  if (needle.length <= 4 && !needle.includes(" ")) {
    const escaped = needle.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const re = new RegExp(`(?:^|[^a-z0-9])${escaped}(?=$|[^a-z0-9])`, "g");
    return (text.match(re) || []).length;
  }
  let count = 0;
  let index = 0;
  while ((index = text.indexOf(needle, index)) !== -1) {
    count += 1;
    index += needle.length;
  }
  return count;
}

export function detectBanca(text, fileName = "") {
  const foldedText = fold(text);
  const foldedName = fold(fileName);
  let best = null;
  let evidence = "";

  for (const profile of BANCA_PROFILES) {
    let score = 0;
    let firstIndex = -1;
    let matchedAlias = "";

    for (const alias of profile.aliases) {
      const hits = countOccurrences(foldedText, alias);
      if (hits > 0) {
        score += hits * 2 + alias.length / 8;
        const idx = foldedText.indexOf(alias);
        if (firstIndex === -1 || idx < firstIndex) {
          firstIndex = idx;
          matchedAlias = alias;
        }
        if (idx !== -1) {
          const window = foldedText.slice(Math.max(0, idx - 120), idx + 160);
          if (CONTEXT_RE.test(window)) score += 5;
        }
      }
      const nameHits = countOccurrences(foldedName, alias);
      if (nameHits > 0) score += 4 + nameHits;
    }

    if (score > 0 && (!best || score > best.score)) {
      best = { profile, score, firstIndex, matchedAlias };
    }
  }

  if (!best) {
    return { ...GENERIC_BANCA, confidence: 0, evidence: "", detected: false };
  }

  if (best.firstIndex >= 0) {
    const start = Math.max(0, best.firstIndex - 60);
    evidence = String(text).slice(start, best.firstIndex + 140).replace(/\s+/g, " ").trim();
  }

  const confidence = Math.min(98, Math.round(58 + best.score * 6));

  return {
    ...best.profile,
    confidence,
    evidence,
    detected: true,
  };
}

export function detectCargos(text) {
  const lines = String(text || "")
    .split(/\r?\n/)
    .map((line) => line.replace(/\s+/g, " ").trim())
    .filter(Boolean);
  const found = [];
  const seen = new Set();

  const explicitRe = /(?:cargo|emprego|fun[cç][aã]o)\s*(?:p[uú]blico)?\s*(?:de\s+)?[:\-–]\s*(.+)$/i;
  const inlineRe = /(?:cargo|emprego|fun[cç][aã]o)\s+de\s+([A-ZÀ-Ú][^.;]{2,70})/i;

  for (const line of lines) {
    if (line.length > 160) continue;
    const match = line.match(explicitRe) || line.match(inlineRe);
    if (!match) continue;
    let value = match[1]
      .replace(/\s*\([^)]*\)\s*$/, "")
      .replace(/[.;]+$/, "")
      .replace(/\s{2,}/g, " ")
      .trim();
    if (!value || value.length < 3 || value.length > 90) continue;
    if (/^(?:publico|efetivo|temporario|em comissao|de provimento)/i.test(value)) continue;
    const key = fold(value);
    if (seen.has(key)) continue;
    seen.add(key);
    found.push(value);
    if (found.length >= 4) break;
  }

  return found;
}

const SUBJECT_DEFS = [
  {
    name: "Matemática e Raciocínio Lógico",
    pattern:
      /\b(?:matematica\s+e\s+raciocinio\s+logico(?:\s*[-–]\s*quantitativo|\s+e\s+quantitativo)?|raciocinio\s+logico(?:\s*[-–]\s*quantitativo|\s+e\s+quantitativo)?\s+e\s+matematica)\b/,
  },
  { name: "Matemática Financeira", pattern: /\bmatematica\s+financeira\b/ },
  { name: "Língua Portuguesa", pattern: /\b(?:lingua\s+portuguesa|portugues)\b/ },
  { name: "Raciocínio Lógico", pattern: /\b(?:raciocinio\s+logico(?:\s+e\s+quantitativo)?|raciocinio\s+quantitativo|logica\s+matematica|logica)\b/ },
  { name: "Matemática", pattern: /\bmatematica\b/ },
  { name: "Informática", pattern: /\b(?:(?:nocoes|conhecimentos?)\s+(?:de\s+|sobre\s+)?)?informatica\b/ },
  { name: "Tecnologia da Informação", pattern: /\btecnologia\s+da\s+informacao\b/ },
  { name: "Conhecimentos Específicos", pattern: /\bconhecimentos?\s+(?:especificos|tecnicos?)\b/ },
  { name: "Direito Constitucional", pattern: /\bdireito\s+constitucional\b/ },
  { name: "Direito Administrativo", pattern: /\bdireito\s+administrativo\b/ },
  { name: "Direito Processual Civil", pattern: /\bdireito\s+processual\s+civil\b/ },
  { name: "Direito Processual Penal", pattern: /\bdireito\s+processual\s+penal\b/ },
  { name: "Direito do Trabalho", pattern: /\bdireito\s+do\s+trabalho\b/ },
  { name: "Direito Tributário", pattern: /\bdireito\s+tributario\b/ },
  { name: "Direito Penal", pattern: /\bdireito\s+penal\b/ },
  { name: "Direito Civil", pattern: /\bdireito\s+civil\b/ },
  { name: "Administração Pública", pattern: /\badministracao\s+publica\b/ },
  { name: "Administração", pattern: /\badministracao\b/ },
  { name: "Legislação", pattern: /\blegis(?:lacao|lativo)\b/ },
  { name: "Ética", pattern: /\betica\b/ },
  { name: "Atualidades", pattern: /\batualidades\b/ },
  { name: "Conhecimentos Gerais", pattern: /\bconhecimentos?\s+gerais\b/ },
  { name: "Inglês", pattern: /\b(?:lingua\s+inglesa|ingles)\b/ },
  { name: "Espanhol", pattern: /\b(?:lingua\s+espanhola|espanhol)\b/ },
  { name: "Contabilidade", pattern: /\bcontabilidade\b/ },
  { name: "Economia", pattern: /\beconomia\b/ },
  { name: "Estatística", pattern: /\bestatistica\b/ },
  { name: "Banco de Dados", pattern: /\bbanco\s+de\s+dados\b/ },
  { name: "Redes de Computadores", pattern: /\bredes\s+de\s+computadores\b/ },
  { name: "Segurança da Informação", pattern: /\bseguranca\s+da\s+informacao\b/ },
  { name: "Sistemas Operacionais", pattern: /\bsistemas?\s+operacionais?\b/ },
  { name: "Engenharia de Software", pattern: /\bengenharia\s+de\s+software\b/ },
  { name: "Programação", pattern: /\bprogramacao\b/ },
  { name: "Governança de TI", pattern: /\bgovernanca\s+(?:de\s+)?(?:ti|tecnologia\s+da\s+informacao)\b/ },
  { name: "Gestão de Projetos", pattern: /\bgestao\s+de\s+projetos?\b/ },
  { name: "Arquitetura de Computadores", pattern: /\barquitetura\s+(?:e\s+organizacao\s+)?de\s+computadores?\b/ },
  { name: "Libras", pattern: /\b(?:libras|lingua\s+brasileira\s+de\s+sinais)\b/ },
  { name: "Redação Discursiva", pattern: /\b(?:redacao|prova\s+discursiva|estudo\s+de\s+caso)\b/ },
];

const ALLOWED_PREFIX_WORDS = new Set([
  "de",
  "da",
  "do",
  "das",
  "dos",
  "no",
  "na",
  "nos",
  "nas",
  "em",
  "e",
  "ou",
  "sobre",
  "para",
  "nocoes",
  "conhecimento",
  "conhecimentos",
  "basico",
  "basicos",
  "basica",
  "basicas",
  "gerais",
  "geral",
  "prova",
  "provas",
]);

const NON_SUBJECT_HEADING_RE =
  /^(?:anexo|apendice|conteudo|programa|observacao|observacoes|disposicoes|disposicao|cargo|empregos?|requisitos|atribuicoes|prova|provas|gabarito|resultado|cronograma|local|data|horario|sumario|indice|edital|aviso|retificacao|comunicado|tabela|quadro|anexos?|anexo\s+[ivx\d]+)\b/;

function allowedPrefix(prefix) {
  const cleaned = prefix.replace(/[-–—:.)\s]+/g, " ").trim();
  if (!cleaned) return true;
  const words = cleaned.split(" ").filter(Boolean);
  if (words.length > 3) return false;
  return words.every((word) => ALLOWED_PREFIX_WORDS.has(word));
}

function isUpperHeading(line) {
  const letters = line.replace(/[^A-Za-zÀ-ÿ]/g, "");
  if (letters.length < 3) return false;
  if (letters !== letters.toUpperCase()) return false;
  const words = line.trim().split(/\s+/);
  if (words.length > 8 || line.length > 72) return false;
  if (/[;,]/.test(line)) return false;
  if (/[.:]$/.test(line.trim())) return false;
  const folded = fold(line);
  const withoutNumber = folded.replace(/^\(?(?:[ivxlcdm]+|\d+)\)?[.)\-–:]\s*/, "");
  if (NON_SUBJECT_HEADING_RE.test(withoutNumber)) return false;
  if (/\b(?:sera|serao|devera|deverao|fica|ficam|para|com|que|dos\s+quais|na\s+forma)\b/.test(withoutNumber)) {
    return false;
  }
  return true;
}

function toTitleCase(value) {
  const small = new Set(["de", "da", "do", "das", "dos", "e", "em", "no", "na", "a", "o", "para", "com"]);
  const clean = value.replace(/[:.\-–\s]+$/g, "").replace(/\s+/g, " ").trim();
  return clean
    .split(" ")
    .map((word, index) => {
      if (word.length <= 3 && word === word.toUpperCase()) return word;
      const lower = word.toLowerCase();
      if (index > 0 && small.has(lower)) return lower;
      return lower.charAt(0).toUpperCase() + lower.slice(1);
    })
    .join(" ");
}

function matchSubjectHeading(line) {
  const cleanLine = line.replace(/\s+/g, " ").trim();
  const foldedLine = fold(cleanLine);
  const leadingMatch = foldedLine.match(
    /^\(?(\d+(?:\.\d+)*|[ivxlcdm]+|[a-z])\)?\s*[.)\-–:]\s*/
  );
  let bodyFold = foldedLine;
  let bodyOffset = 0;
  if (leadingMatch) {
    const token = leadingMatch[1];
    if (/\d+\.\d+/.test(token)) return null;
    if (/^[a-z]$/.test(token)) return null;
    bodyOffset = leadingMatch[0].length;
    bodyFold = foldedLine.slice(bodyOffset);
  }

  const questionMatch = foldedLine.match(/(\d{1,3})\s*(?:questoes?|itens?|pontos?)/);
  const questionCount = questionMatch ? Number(questionMatch[1]) : null;
  const upperLine = isUpperHeading(cleanLine);

  for (const def of SUBJECT_DEFS) {
    const match = bodyFold.match(def.pattern);
    if (!match || match.index === undefined) continue;
    if (match.index > 34) continue;
    const prefix = bodyFold.slice(0, match.index);
    if (!allowedPrefix(prefix)) continue;

    const restStart = bodyOffset + match.index + match[0].length;
    const rest = cleanLine.slice(restStart).replace(/^[\s:–—\-()]+/, "").trim();
    const foldedRest = fold(rest);
    const onlyMeta =
      !rest ||
      /^(?:\d{1,3}\s*)?(?:questoes?|itens?|pontos?)(?:\s*\d{1,3})?[\s;.,:()–\-0-9]*$/.test(
        foldedRest
      ) ||
      /^(?:peso|valor)\s*\d+(?:[.,]\d+)?[\s;.,:()–\-0-9]*$/.test(foldedRest);

    const headingLike =
      onlyMeta ||
      upperLine ||
      /:\s*$/.test(cleanLine) ||
      // Linhas numeradas com texto corrido em minúsculas costumam ser tópicos
      !leadingMatch;

    if (!headingLike) continue;

    return {
      name: def.name,
      rest: onlyMeta ? "" : rest,
      questionCount,
    };
  }

  if (upperLine) {
    const withoutNumber = cleanLine.replace(
      /^\(?(?:[IVXLCDM]+|\d+)\)?\s*[.)\-–:]\s*/,
      ""
    );
    return {
      name: toTitleCase(withoutNumber),
      rest: "",
      questionCount,
    };
  }

  return null;
}

function cleanTopic(raw) {
  let topic = String(raw || "")
    .replace(/\u00a0/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (!topic) return "";
  topic = topic.replace(/^[\-–—•·*▪◦º]+\s*/, "");
  for (let i = 0; i < 2; i += 1) {
    const next = topic.replace(
      /^(?:\(\s*\d+(?:\.\d+)*\s*\)|\d+(?:\.\d+)*(?:[.)\-–:])|[a-z]\)|[IVXLC]+[.)])\s*/i,
      ""
    );
    if (next === topic) break;
    topic = next;
  }
  topic = topic.replace(/^[\s:–—\-]+/, "").replace(/[;.]+$/g, "").trim();
  if (topic.length > 420) topic = `${topic.slice(0, 417).trim()}...`;
  return topic;
}

function splitIntoTopicChunks(text) {
  const cleaned = String(text || "").replace(/\u00a0/g, " ").trim();
  if (!cleaned) return [];
  const chunks = [];
  const semicolonParts = cleaned.split(/\s*;\s*/);
  for (const semi of semicolonParts) {
    const numbered = semi.split(/(?=(?:^|\s)\d{1,3}(?:\.\d+)*[.)]\s+(?=[A-Za-zÀ-ÿ]))/);
    for (const part of numbered) {
      const letterMatches = part.match(/(?:^|\s)[a-z]\)\s+/g);
      if (letterMatches && letterMatches.length >= 2) {
        const letters = part.split(/(?=(?:^|\s)[a-z]\)\s+)/);
        chunks.push(...letters);
      } else {
        chunks.push(part);
      }
    }
  }
  return chunks;
}

function addTopicsFromText(subject, text, seen) {
  const chunks = splitIntoTopicChunks(text);
  for (const chunk of chunks) {
    const topic = cleanTopic(chunk);
    if (!topic) continue;
    if (/\b(?:pagina|page)\s*\d+\s*(?:de\s*\d+)?$/i.test(fold(topic))) continue;
    if (/^\d+$/.test(topic)) continue;
    if (fold(topic).length < 3) continue;
    const key = fold(topic);
    if (seen.has(key)) continue;
    seen.add(key);
    subject.topics.push(topic);
    if (subject.topics.length >= 140) break;
  }
}

function findContentRange(lines) {
  const foldedLines = lines.map((line) => fold(line));
  const headingRe =
    /(?:conteudo\s+programatico|conteudos?\s+(?:das\s+)?provas?|conteudos?\s+programaticos?|programa\s+(?:de|das)\s+provas?|programa\s+de\s+estudo|dos\s+conteudos|anexo\s+[ivxlcdm\d]+\s*[-–:]?\s*(?:conteudo|programa))/;

  let start = -1;
  for (let i = 0; i < foldedLines.length; i += 1) {
    if (headingRe.test(foldedLines[i])) start = i;
  }
  if (start === -1) return { start: 0, end: lines.length, found: false };

  let end = lines.length;
  for (let i = start + 1; i < lines.length; i += 1) {
    const folded = foldedLines[i];
    if (/^\s*(?:anexo|apendice)\b/.test(folded) && !/conteudo|programa/.test(folded)) {
      end = i;
      break;
    }
  }
  if (end - start > 2600) end = start + 2600;
  return { start, end, found: true };
}

function createSubjectFactory() {
  const slugCounts = new Map();
  return function create(name, questionCount = null) {
    const base = fold(name)
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "materia";
    const count = (slugCounts.get(base) || 0) + 1;
    slugCounts.set(base, count);
    return {
      id: count === 1 ? base : `${base}-${count}`,
      name,
      topics: [],
      questionCount,
    };
  };
}

function parseInlineSubjects(contentText, createSubject) {
  const folded = fold(contentText);
  const matches = [];
  for (const def of SUBJECT_DEFS) {
    const re = new RegExp(def.pattern.source, "g");
    let match;
    while ((match = re.exec(folded)) !== null) {
      const start = match.index;
      if (start > 0) {
        const prev = folded[start - 1];
        const prev2 = start > 1 ? folded[start - 2] : "";
        const atBoundary =
          /[\n.;:!?]/.test(prev) ||
          (/\s/.test(prev) && /[\n.;:!?]/.test(prev2));
        if (!atBoundary) continue;
      }
      matches.push({ start, end: start + match[0].length, def });
      if (match[0].length === 0) re.lastIndex += 1;
    }
  }
  if (matches.length === 0) return [];

  matches.sort((a, b) => a.start - b.start || b.end - a.end);
  const filtered = [];
  let lastEnd = -1;
  for (const candidate of matches) {
    if (candidate.start < lastEnd) continue;
    filtered.push(candidate);
    lastEnd = candidate.end;
  }

  const subjects = [];
  for (let i = 0; i < filtered.length; i += 1) {
    const current = filtered[i];
    const next = filtered[i + 1];
    const segmentStart = current.end;
    const segmentEnd = next ? next.start : contentText.length;
    const segment = contentText.slice(segmentStart, segmentEnd).replace(/^[\s:–—\-()]+/, "");
    const subject = createSubject(current.def.name);
    const seen = new Set();
    addTopicsFromText(subject, segment, seen);
    if (subject.topics.length > 0) subjects.push(subject);
  }
  return subjects;
}

function collapseSubjectDuplicates(subjects) {
  const merged = [];
  const indexByKey = new Map();
  for (const subject of subjects) {
    const key = fold(subject.name);
    if (indexByKey.has(key)) {
      const target = merged[indexByKey.get(key)];
      const seen = new Set(target.topics.map((t) => fold(t)));
      for (const topic of subject.topics) {
        const tk = fold(topic);
        if (seen.has(tk)) continue;
        seen.add(tk);
        target.topics.push(topic);
      }
      if (!target.questionCount && subject.questionCount) {
        target.questionCount = subject.questionCount;
      }
    } else {
      indexByKey.set(key, merged.length);
      merged.push(subject);
    }
  }
  return merged;
}

export function parseEdital(rawText, { fileName = "", pageCount = 0 } = {}) {
  const text = String(rawText || "").replace(/\u0000/g, "").replace(/\r/g, "");
  const allLines = text
    .split("\n")
    .map((line) => line.replace(/\s+/g, " ").trim())
    .filter((line) => line.length > 0);

  const warnings = [];
  const banca = detectBanca(text, fileName);
  const cargos = detectCargos(text);

  let title = "";
  for (const line of allLines.slice(0, 80)) {
    const folded = fold(line);
    if (/\bedital\b/.test(folded) && line.length >= 8 && line.length <= 160) {
      title = line.replace(/^[\-–—•·*]+\s*/, "");
      break;
    }
  }
  if (!title) {
    const first = allLines.find((line) => line.length >= 8 && line.length <= 120);
    title = first || fileName.replace(/\.pdf$/i, "") || "Edital";
  }

  const range = findContentRange(allLines);
  const contentLines = allLines.slice(range.start, range.end);
  const contentText = contentLines.join("\n");

  const createSubject = createSubjectFactory();
  let subjects = [];
  let current = null;
  let currentSeen = null;

  for (const line of contentLines) {
    const heading = matchSubjectHeading(line);
    if (heading) {
      const questionCount = heading.questionCount;
      const nextSubject = createSubject(heading.name, questionCount);
      subjects.push(nextSubject);
      current = nextSubject;
      currentSeen = new Set();
      if (heading.rest) addTopicsFromText(current, heading.rest, currentSeen);
      continue;
    }
    if (current) {
      addTopicsFromText(current, line, currentSeen);
    }
  }

  subjects = subjects.filter((subject) => subject.topics.length > 0);

  if (subjects.length < 2) {
    const inline = parseInlineSubjects(contentText, createSubject);
    if (inline.length > subjects.length) {
      subjects = inline;
    }
  }

  subjects = collapseSubjectDuplicates(subjects).map((subject) => ({
    ...subject,
    topics: subject.topics.slice(0, 140),
  }));

  if (subjects.length === 0) {
    const fallback = createSubject("Conteúdo do edital");
    const seen = new Set();
    addTopicsFromText(fallback, contentText.slice(0, 18000), seen);
    if (fallback.topics.length === 0) {
      for (const line of contentLines.slice(0, 40)) {
        addTopicsFromText(fallback, line, seen);
      }
    }
    fallback.topics = fallback.topics.slice(0, 80);
    subjects = [fallback];
    warnings.push(
      "Não foi possível separar as matérias automaticamente. Os tópicos abaixo foram extraídos do conteúdo do PDF."
    );
  }

  if (!range.found) {
    warnings.push(
      "Não encontramos um título de “Conteúdo Programático” no PDF; tentamos identificar o conteúdo pelo texto do arquivo."
    );
  }

  if (!banca.detected) {
    warnings.push(
      "A banca não foi identificada automaticamente. Confira o edital ou escolha o perfil manualmente na lista."
    );
  }

  if (subjects.some((subject) => subject.topics.length === 0)) {
    subjects = subjects.filter((subject) => subject.topics.length > 0);
  }

  const topicCount = subjects.reduce((acc, subject) => acc + subject.topics.length, 0);

  return {
    fileName,
    pageCount,
    extractedAt: new Date().toISOString(),
    title,
    banca,
    cargos,
    subjects,
    warnings,
    stats: {
      subjectCount: subjects.length,
      topicCount,
      charCount: text.length,
    },
  };
}

const TOPIC_KEYWORDS = {
  hardware: ["hardware", "manutencao", "componentes", "cpu", "memoria", "periferico", "placa mae", "fonte", "ssd", "hd", "post", "bios", "uefi"],
  so: ["sistema operacional", "sistemas operacionais", "windows", "linux", "comandos", "shell", "arquivo", "processo", "usuario", "kernel"],
  redes: ["rede", "redes", "protocolo", "tcp", "ip", "dns", "dhcp", "roteador", "switch", "topologia", "cabead", "osi", "nat", "vpn", "ethernet"],
  seguranca: ["seguranca", "criptografia", "malware", "firewall", "backup", "antivirus", "phishing", "autenticacao", "lgpd", "vulnerabilidade"],
  escritorio: ["excel", "calc", "word", "writer", "powerpoint", "impress", "office", "libreoffice", "planilha", "editor de texto", "apresentacao"],
  internet: ["internet", "navegador", "browser", "correio eletronico", "email", "e-mail", "http", "https", "cookie", "url", "web", "nuvem"],
  "bd-prog": ["banco de dados", "sql", "programacao", "algoritmo", "logica de programacao", "modelagem", "tabela", "consulta", "java", "python", "javascript", "html", "css"],
  suporte: ["suporte", "atendimento", "itil", "sla", "help desk", "service desk", "incidente", "problema", "lgpd", "governanca"],
  ia: ["inteligencia artificial", "machine learning", "aprendizado de maquina", "rede neural", "ia generativa", "chatgpt", "llm"],
  matematica: ["matematica", "raciocinio logico", "raciocinio quantitativo", "logica matematica", "matematica financeira", "conjuntos", "porcentagem", "juros", "razao e proporcao", "regra de tres", "equacoes", "geometria", "algebra", "fracoes", "mmc", "mdc"],
};

const PT_TOPIC_ORDER = [
  "pt-leitura",
  "pt-reescrita",
  "pt-coesao",
  "pt-generos",
  "pt-recursos",
  "pt-variacao",
];

const BROAD_SUBJECTS = ["informatica", "conhecimentos especificos", "tecnologia da informacao", "conhecimentos tecnicos"];

export function matchTopicsForSubject(subjectName, topics = [], allTopics = TOPICS) {
  const nameFold = fold(subjectName);
  const bodyFold = fold(Array.isArray(topics) ? topics.join(" ") : "");
  const combined = `${nameFold} ${bodyFold}`;

  if (/\b(?:lingua portuguesa|portugues)\b/.test(nameFold)) {
    return PT_TOPIC_ORDER.map((id) => allTopics.find((t) => t.id === id)).filter(Boolean);
  }

  const scores = new Map();
  for (const [topicId, keywords] of Object.entries(TOPIC_KEYWORDS)) {
    let score = 0;
    for (const keyword of keywords) {
      if (nameFold.includes(keyword)) score += 6;
      if (bodyFold.includes(keyword)) score += 1;
    }
    if (score > 0) scores.set(topicId, score);
  }

  const broad = BROAD_SUBJECTS.some((term) => nameFold.includes(term));
  if (broad) {
    for (const topicId of Object.keys(TOPIC_KEYWORDS)) {
      if (!scores.has(topicId)) scores.set(topicId, 1);
    }
  }

  if (scores.size === 0) return [];

  return [...scores.entries()]
    .sort((a, b) => b[1] - a[1])
    .map(([topicId]) => allTopics.find((topic) => topic.id === topicId))
    .filter(Boolean)
    .slice(0, broad ? 8 : 4);
}

export function editalSignature(edital) {
  if (!edital) return "";
  return `${edital.fileName}|${edital.extractedAt}|${edital.stats?.topicCount || 0}`;
}
