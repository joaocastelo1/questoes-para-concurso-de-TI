/* Subdivisões por assunto de cada disciplina.
   O mapeamento é feito por ID da questão para não alterar o schema enviado ao Supabase. */
const SUBTOPICS_BY_TOPIC = {
  matematica: {
    "Conjuntos e Problemas de Contagem": ["mat1", "mat2"],
    "MMC, MDC e Frações": ["mat3", "mat4", "mat6", "mat7"],
    "Números Inteiros e Porcentagem": ["mat5", "mat8", "mat9"],
    "Razão, Proporção e Juros": ["mat10", "mat13"],
    "Equações e Sistemas": ["mat11", "mat12"],
    "Grandezas, Geometria e Medidas": ["mat14", "mat15", "mat16", "mat17", "mat20"],
    "Sequências e Raciocínio Lógico": ["mat18", "mat19"],
  },
  hardware: {
    "Componentes e CPU": ["hw1", "hw11", "hw13", "hw23", "hw28", "hw37", "hw40", "hw49", "hw51", "hw55", "hw57", "hw58", "hw60", "hw64", "hw72"],
    "Memórias": ["hw2", "hw8", "hw16", "hw19", "hw22", "hw25", "hw29", "hw35", "hw41", "hw46", "hw52", "hw63", "hw68"],
    "Armazenamento": ["hw3", "hw14", "hw20", "hw21", "hw32", "hw34", "hw38", "hw42", "hw47", "hw56", "hw59", "hw66", "hw69"],
    "Periféricos e Portas": ["hw7", "hw12", "hw27", "hw43", "hw50", "hw53", "hw61", "hw67"],
    "Fonte e Energia": ["hw4", "hw30", "hw39", "hw44", "hw62", "hw71"],
    "Manutenção e Diagnóstico": ["hw5", "hw6", "hw9", "hw10", "hw15", "hw17", "hw18", "hw24", "hw26", "hw31", "hw33", "hw36", "hw45", "hw48", "hw54", "hw65", "hw70", "hw73"],
  },
  so: {
    "Linux: Comandos": ["so2", "so3", "so7", "so8", "so9", "so12", "so15", "so17", "so18", "so22", "so23", "so24", "so28", "so31", "so39", "so40", "so45", "so50", "so55", "so56", "so59", "so61", "so62", "so67", "so68"],
    "Windows: Atalhos e Recursos": ["so1", "so10", "so11", "so13", "so14", "so19", "so26", "so27", "so29", "so30", "so41", "so46", "so51", "so53", "so57", "so63", "so64", "so69", "so70"],
    "Sistemas de Arquivos e Drivers": ["so5", "so6", "so25", "so32", "so42", "so47", "so52", "so60", "so71"],
    "Usuários, Privilégios e UAC": ["so4", "so16", "so20", "so21", "so43", "so49", "so54", "so66"],
    "Conceitos de SO e Processos": ["so33", "so34", "so35", "so36", "so37", "so38", "so44", "so48", "so58", "so65", "so72"],
  },
  redes: {
    "Protocolos de Aplicação": ["rd2", "rd3", "rd8", "rd12", "rd22", "rd24", "rd25", "rd35", "rd36", "rd41", "rd51", "rd53", "rd54", "rd55", "rd57", "rd59", "rd63", "rd65", "rd69", "rd70"],
    "Modelos OSI e TCP/IP": ["rd4", "rd14", "rd20", "rd21", "rd37", "rd38", "rd42", "rd47", "rd67", "rd73"],
    "Endereçamento IP, Máscaras, NAT e MAC": ["rd5", "rd10", "rd11", "rd16", "rd18", "rd19", "rd27", "rd28", "rd34", "rd40", "rd43", "rd46", "rd48", "rd49", "rd56", "rd58", "rd64", "rd71"],
    "Equipamentos, Topologias e Cabeamento": ["rd1", "rd6", "rd7", "rd9", "rd13", "rd23", "rd29", "rd30", "rd32", "rd39", "rd44", "rd50", "rd52", "rd60", "rd61", "rd66", "rd72"],
    "VPN e Diagnóstico de Rede": ["rd15", "rd17", "rd26", "rd31", "rd33", "rd45", "rd62", "rd68", "rd74", "rd75"],
  },
  escritorio: {
    "Excel / Calc": ["ae1", "ae2", "ae6", "ae8", "ae9", "ae11", "ae12", "ae13", "ae15", "ae16", "ae17", "ae18", "ae19", "ae20", "ae21", "ae22", "ae23", "ae24", "ae26", "ae27", "ae28", "ae29", "ae31", "ae33", "ae35", "ae36", "ae38", "ae39", "ae40", "ae41", "ae42", "ae46", "ae47", "ae49", "ae50", "ae51", "ae54", "ae55", "ae56", "ae60", "ae61", "ae66", "ae67", "ae68", "ae71"],
    "Word / Writer": ["ae3", "ae4", "ae5", "ae7", "ae25", "ae30", "ae34", "ae43", "ae48", "ae53", "ae57", "ae59", "ae62", "ae63", "ae69"],
    "PowerPoint / Impress": ["ae10", "ae14", "ae37", "ae44", "ae52", "ae58", "ae64", "ae65", "ae70"],
    "Office / Geral": ["ae32", "ae45"],
  },
  internet: {
    "E-mail e Netiqueta": ["in2", "in3", "in4", "in7", "in13", "in14", "in19", "in23", "in29", "in39", "in40", "in45", "in57", "in62", "in65"],
    "Segurança na Web e E-mail": ["in10", "in15", "in26", "in32", "in37", "in42", "in56", "in61", "in67"],
    "Navegadores, URLs e Busca": ["in1", "in8", "in9", "in11", "in20", "in21", "in24", "in27", "in30", "in35", "in38", "in41", "in49", "in51", "in53", "in59", "in63"],
    "HTTP, HTTPS e Cookies": ["in5", "in12", "in17", "in18", "in22", "in28", "in33", "in34", "in36", "in43", "in46", "in47", "in50", "in52", "in54", "in58", "in64"],
    "Computação em Nuvem e Intranet": ["in6", "in16", "in25", "in31", "in44", "in48", "in55", "in60", "in66"],
  },
  seguranca: {
    "Malware e Golpes": ["sg1", "sg2", "sg6", "sg9", "sg11", "sg13", "sg15", "sg18", "sg21", "sg22", "sg24", "sg28", "sg33", "sg39", "sg48", "sg54", "sg57", "sg62", "sg66", "sg68", "sg69"],
    "Criptografia, Certificados e Assinatura Digital": ["sg12", "sg17", "sg19", "sg26", "sg29", "sg31", "sg41", "sg47", "sg56", "sg63", "sg70"],
    "Backup e Continuidade": ["sg4", "sg14", "sg20", "sg30", "sg36", "sg42", "sg46", "sg59", "sg64", "sg71"],
    "Contas, Senhas, Autenticação e Princípios": ["sg5", "sg8", "sg16", "sg23", "sg37", "sg38", "sg40", "sg45", "sg50", "sg51", "sg53", "sg55", "sg61"],
    "Firewall, VPN e Proteção de Rede": ["sg3", "sg25", "sg34", "sg35", "sg43", "sg52", "sg58", "sg65"],
    "Antivírus, Práticas e LGPD": ["sg7", "sg10", "sg27", "sg32", "sg44", "sg49", "sg60", "sg67", "sg72", "sg73"],
  },
  "bd-prog": {
    "SQL: Consultas e Cláusulas": ["bd1", "bd8", "bd14", "bd15", "bd18", "bd20", "bd22", "bd24", "bd26", "bd27", "bd31", "bd35", "bd38", "bd42", "bd43", "bd50", "bd53", "bd58", "bd63", "bd64", "bd69"],
    "SQL: Manipulação e Estrutura (DDL/DML)": ["bd3", "bd9", "bd10", "bd17", "bd21", "bd25", "bd30", "bd34", "bd37", "bd44", "bd54", "bd59", "bd65"],
    "Modelagem, Chaves e Normalização": ["bd2", "bd4", "bd11", "bd13", "bd23", "bd28", "bd29", "bd32", "bd33", "bd36", "bd39", "bd45", "bd48", "bd49", "bd55", "bd56", "bd60", "bd66", "bd71"],
    "Transações e Índices": ["bd40", "bd41", "bd47", "bd70"],
    "Programação e Lógica": ["bd5", "bd6", "bd7", "bd12", "bd16", "bd19", "bd46", "bd51", "bd52", "bd57", "bd61", "bd62", "bd67", "bd68", "bd72", "bd73"],
  },
  ia: {
    "Fundamentos de IA e Machine Learning": ["ia7", "ia12", "ia16", "ia19", "ia23", "ia27", "ia28", "ia33", "ia34", "ia39", "ia43", "ia47", "ia51", "ia52", "ia57", "ia58", "ia61", "ia62"],
    "IA Generativa, LLMs e Prompts": ["ia1", "ia4", "ia5", "ia9", "ia11", "ia21", "ia22", "ia25", "ia29", "ia36", "ia37", "ia40", "ia46", "ia48", "ia49", "ia53", "ia56", "ia60", "ia63", "ia64"],
    "PLN, Chatbots e Aplicações": ["ia13", "ia14", "ia24", "ia31", "ia41", "ia54", "ia65"],
    "Limitações, Viés e Avaliação": ["ia2", "ia8", "ia15", "ia17", "ia18", "ia26", "ia32", "ia35", "ia38", "ia42", "ia44", "ia45", "ia50", "ia55", "ia59", "ia66"],
    "Ética, Uso Responsável e no Trabalho": ["ia3", "ia6", "ia10", "ia20", "ia30"],
  },
  suporte: {
    "ITIL e Gestão de Serviços": ["sp1", "sp2", "sp7", "sp8", "sp13", "sp17", "sp19", "sp20", "sp23", "sp24", "sp26", "sp30", "sp31", "sp32", "sp35", "sp36", "sp37", "sp39", "sp40", "sp41", "sp45", "sp46", "sp47", "sp48", "sp50", "sp51", "sp55", "sp56", "sp57", "sp61", "sp62", "sp66", "sp67"],
    "Atendimento, Rotinas e Manutenção": ["sp3", "sp6", "sp11", "sp16", "sp22", "sp25", "sp29", "sp38", "sp42", "sp49", "sp52", "sp53", "sp60", "sp63", "sp68"],
    "LGPD e Proteção de Dados": ["sp4", "sp5", "sp9", "sp10", "sp12", "sp14", "sp15", "sp18", "sp21", "sp27", "sp28", "sp33", "sp34", "sp43", "sp44", "sp54", "sp58", "sp59", "sp64", "sp65", "sp69", "sp70"],
  },
  "pt-leitura": {
    "Compreensão e Ideia Principal": ["ptl1", "ptl4", "ptl6", "ptl8", "ptl9", "ptl11", "ptl15", "ptl18", "ptl20", "ptl24", "ptl25", "ptl29", "ptl71"],
    "Inferência e Pressuposição": ["ptl2", "ptl5", "ptl12", "ptl17", "ptl21", "ptl22", "ptl26", "ptl30", "ptl72", "ptl74"],
    "Leitura Crítica e Contexto": ["ptl13", "ptl16", "ptl19", "ptl23", "ptl28", "ptl75"],
    "Finalidade, Gêneros e Efeitos de Sentido": ["ptl3", "ptl7", "ptl10", "ptl14", "ptl27", "ptl73"],
    "COPESE: Leitura e Interpretação de Textos": ["ptl32", "ptl39", "ptl40", "ptl42", "ptl49", "ptl50", "ptl52", "ptl59", "ptl60", "ptl62", "ptl69", "ptl70"],
    "COPESE: Língua, Gramática e Sentido no Texto": ["ptl31", "ptl33", "ptl34", "ptl35", "ptl36", "ptl37", "ptl38", "ptl41", "ptl43", "ptl44", "ptl45", "ptl46", "ptl47", "ptl48", "ptl51", "ptl53", "ptl54", "ptl55", "ptl56", "ptl57", "ptl58", "ptl61", "ptl63", "ptl64", "ptl65", "ptl66", "ptl67", "ptl68"],
  },
  "pt-generos": {
    "Tipologia e Organização Textual": ["ptg3", "ptg4", "ptg5", "ptg6", "ptg9", "ptg10", "ptg11", "ptg16", "ptg17", "ptg25", "ptg26", "ptg32"],
    "Gêneros Jornalísticos e Opinativos": ["ptg2", "ptg7", "ptg8", "ptg12", "ptg14", "ptg19", "ptg22", "ptg24", "ptg27", "ptg28", "ptg31"],
    "Gêneros Instrucionais, Oficiais e Digitais": ["ptg1", "ptg13", "ptg15", "ptg18", "ptg20", "ptg21", "ptg23", "ptg29", "ptg30"],
  },
  "pt-coesao": {
    "Conectivos e Relações de Sentido": ["ptc2", "ptc3", "ptc4", "ptc5", "ptc7", "ptc8", "ptc9", "ptc12", "ptc13", "ptc14", "ptc17", "ptc19", "ptc20", "ptc21", "ptc24", "ptc25", "ptc26", "ptc28", "ptc31"],
    "Referenciação (Anáfora, Catáfora, Pronomes)": ["ptc1", "ptc6", "ptc11", "ptc16", "ptc22", "ptc27", "ptc30", "ptc32"],
    "Coesão Lexical, Elipse e Repetição": ["ptc10", "ptc15", "ptc18", "ptc23", "ptc29", "ptc33"],
  },
  "pt-recursos": {
    "Semântica e Figuras de Linguagem": ["ptr1", "ptr7", "ptr13", "ptr19", "ptr20", "ptr21", "ptr22", "ptr23", "ptr24", "ptr25", "ptr29", "ptr31"],
    "Pontuação": ["ptr5", "ptr9", "ptr11", "ptr12", "ptr26", "ptr30", "ptr32"],
    "Orações, Pronomes e Conectivos": ["ptr2", "ptr3", "ptr8", "ptr15", "ptr16", "ptr17", "ptr27"],
    "Tempos, Modos e Valores Verbais": ["ptr4", "ptr6", "ptr10", "ptr14", "ptr18", "ptr28", "ptr33"],
  },
  "pt-variacao": {
    "Tipos de Variação Linguística": ["ptv1", "ptv7", "ptv8", "ptv13", "ptv16", "ptv18", "ptv19", "ptv22", "ptv25", "ptv27", "ptv28", "ptv31"],
    "Norma-Padrão e Adequação": ["ptv2", "ptv3", "ptv5", "ptv6", "ptv9", "ptv10", "ptv11", "ptv14", "ptv15", "ptv20", "ptv21", "ptv24", "ptv26", "ptv30", "ptv32"],
    "Preconceito Linguístico e Diversidade": ["ptv4", "ptv12", "ptv17", "ptv23", "ptv29", "ptv33"],
  },
  "pt-reescrita": {
    "Ortografia, Acentuação e Crase": ["ptw3", "ptw8", "ptw11", "ptw15", "ptw20", "ptw21", "ptw25", "ptw26", "ptw27", "ptw32"],
    "Concordância Verbal e Nominal": ["ptw2", "ptw7", "ptw13", "ptw16", "ptw19", "ptw23", "ptw28", "ptw31"],
    "Regência e Emprego de Pronomes": ["ptw5", "ptw9", "ptw14", "ptw22", "ptw29", "ptw33"],
    "Pontuação e Estrutura de Frases": ["ptw4", "ptw17", "ptw18"],
    "Paráfrase e Reescrita com Sentido": ["ptw1", "ptw6", "ptw10", "ptw12", "ptw24", "ptw30", "ptw34"],
  },
};

const BY_ID = {};
for (const groups of Object.values(SUBTOPICS_BY_TOPIC)) {
  for (const [subtopic, ids] of Object.entries(groups)) {
    for (const id of ids) BY_ID[id] = subtopic;
  }
}

export function getSubtopicsForTopic(topicId) {
  const groups = SUBTOPICS_BY_TOPIC[topicId];
  return groups ? Object.keys(groups) : [];
}

export function getSubtopic(question) {
  if (!question) return null;
  if (question.subtopic) return question.subtopic;
  return BY_ID[question.id] || null;
}
