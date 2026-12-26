/* Conteúdo baseado no edital do Concurso Unificado do Piauí (COPESE/UFPI)
   Cargo: Técnico de Informática. */

/* Ordem dos assuntos por probabilidade de incidência na prova (estimativa baseada
   no padrão da banca COPESE/UFPI para Técnico de Informática). */
export const TOPICS = [
  { id: "pt-leitura", name: "Português: Leitura e Interpretação", abbr: "PL", color: "#be123c", priority: 1, probability: "Muito alta", note: "Interpretação de texto costuma ser o bloco com mais questões de Língua Portuguesa, presente em praticamente toda prova." },
  { id: "hardware", name: "Hardware e Manutenção", abbr: "HW", color: "#2563eb", priority: 2, probability: "Muito alta", note: "Base do cargo de Técnico de Informática: componentes, montagem, manutenção e periféricos aparecem com frequência." },
  { id: "so", name: "Windows e Linux", abbr: "SO", color: "#0ea5e9", priority: 3, probability: "Muito alta", note: "Sistemas operacionais, comandos e configurações são cobrados em quase todos os concursos de TI de nível técnico." },
  { id: "redes", name: "Redes de Computadores", abbr: "RD", color: "#0891b2", priority: 4, probability: "Muito alta", note: "Protocolos, endereçamento IP, equipamentos e topologias têm alta incidência em provas da COPESE para TI." },
  { id: "seguranca", name: "Segurança da Informação", abbr: "SG", color: "#dc2626", priority: 5, probability: "Muito alta", note: "Malwares, backup, criptografia, firewall e boas práticas são presença recorrente." },
  { id: "escritorio", name: "Aplicativos de Escritório", abbr: "AE", color: "#16a34a", priority: 6, probability: "Alta", note: "Word/Writer, Excel/Calc e PowerPoint/Impress costumam render várias questões objetivas." },
  { id: "internet", name: "Internet e Correio Eletrônico", abbr: "IN", color: "#65a30d", priority: 7, probability: "Alta", note: "Navegadores, busca, e-mail, HTTP/HTTPS e netiqueta aparecem com frequência." },
  { id: "matematica", name: "Matemática e Raciocínio Lógico", abbr: "MA", color: "#0d9488", priority: 8, probability: "Alta", note: "Conjuntos, números, porcentagem, proporção, juros, álgebra, equações, geometria e raciocínio lógico, com trilha pronta e prioridades por tópico." },
  { id: "pt-reescrita", name: "Português: Reescrita e Convenções", abbr: "PE", color: "#1d4ed8", priority: 9, probability: "Alta", note: "Concordância, regência, crase e pontuação são cobradas em reescrita de frases." },
  { id: "pt-coesao", name: "Português: Coesão e Relações de Sentido", abbr: "PC", color: "#4d7c0f", priority: 10, probability: "Alta", note: "Conectivos e referenciação são muito cobrados em interpretação e reescrita." },
  { id: "bd-prog", name: "Banco de Dados e Programação", abbr: "BD", color: "#d97706", priority: 11, probability: "Alta", note: "SQL, modelagem e lógica de programação têm incidência relevante para o cargo." },
  { id: "pt-recursos", name: "Português: Recursos Linguísticos", abbr: "PR", color: "#7e22ce", priority: 12, probability: "Média", note: "Figuras de linguagem, funções e recursos expressivos aparecem em menor escala." },
  { id: "pt-generos", name: "Português: Gêneros e Organização Textual", abbr: "PG", color: "#c2410c", priority: 13, probability: "Média", note: "Gêneros textuais e estrutura de textos costumam ser cobrados de forma aplicada na leitura." },
  { id: "suporte", name: "Suporte, Atendimento e LGPD", abbr: "SP", color: "#db2777", priority: 14, probability: "Média", note: "ITIL, atendimento, SLA e LGPD vêm ganhando espaço em editais recentes." },
  { id: "ia", name: "Inteligência Artificial", abbr: "IA", color: "#7c3aed", priority: 15, probability: "Média", note: "Conceitos de IA e aprendizado de máquina são tema emergente e podem aparecer em nível introdutório." },
  { id: "pt-variacao", name: "Português: Variação e Adequação", abbr: "PV", color: "#0f766e", priority: 16, probability: "Média", note: "Variação linguística e adequação aparecem em questões pontuais de Língua Portuguesa." }
];

export const QUESTIONS = [
  /* ---------------- HARDWARE E MANUTENÇÃO ---------------- */
  {
    id: "hw1", topic: "hardware", difficulty: "Fácil",
    question: "Qual componente do computador é responsável por executar as instruções dos programas e realizar os cálculos?",
    options: ["Memória RAM", "Unidade Central de Processamento (CPU)", "Disco rígido (HD)", "Fonte de alimentação"],
    answer: 1,
    explanation: "A CPU (processador) interpreta e executa as instruções, realizando operações aritméticas e lógicas. A RAM armazena dados temporariamente, o HD/SSD guarda dados de forma permanente e a fonte converte/fornece energia."
  },
  {
    id: "hw2", topic: "hardware", difficulty: "Fácil",
    question: "A memória RAM é classificada como volátil porque:",
    options: ["Armazena dados permanentemente", "Perde seu conteúdo quando o computador é desligado", "Só funciona com conexão à internet", "É mais lenta que o disco rígido"],
    answer: 1,
    explanation: "A RAM é uma memória de acesso aleatório volátil: seu conteúdo é perdido ao desligar ou reiniciar a máquina. Por isso é necessário salvar os arquivos em mídias não voláteis (HD, SSD, pendrive)."
  },
  {
    id: "hw3", topic: "hardware", difficulty: "Médio",
    question: "Qual é a principal diferença entre um SSD e um HD tradicional?",
    options: ["O SSD usa memória flash e não possui partes móveis", "O SSD só armazena dados temporários", "O HD é mais rápido em leitura e escrita", "O SSD não pode ser usado como unidade de inicialização"],
    answer: 0,
    explanation: "O SSD utiliza memória flash, sem partes móveis, oferecendo maior velocidade, menor consumo e mais resistência a impactos. O HD usa discos magnéticos giratórios e cabeças de leitura, sendo geralmente mais lento."
  },
  {
    id: "hw4", topic: "hardware", difficulty: "Médio",
    question: "A função da fonte de alimentação em um computador desktop é:",
    options: ["Armazenar o sistema operacional", "Converter a corrente alternada da rede elétrica em corrente contínua para os componentes", "Realizar a comunicação com a internet", "Processar os dados de entrada"],
    answer: 1,
    explanation: "A fonte converte a tensão alternada (AC) da tomada em tensões contínuas (DC) adequadas aos componentes internos, como placa-mãe, CPU e discos."
  },
  {
    id: "hw5", topic: "hardware", difficulty: "Fácil",
    question: "Uma prática de manutenção preventiva em computadores é:",
    options: ["Trocar o processador a cada mês", "Realizar limpeza periódica dos componentes e verificar a ventilação", "Formatar o computador toda semana", "Desligar o equipamento diretamente na tomada"],
    answer: 1,
    explanation: "A manutenção preventiva busca evitar falhas: limpeza de poeira, verificação de ventoinhas e temperatura, atualização de drivers e substituição programada de peças críticas. Formatar ou trocar peças sem necessidade não é preventiva."
  },
  {
    id: "hw6", topic: "hardware", difficulty: "Médio",
    question: "O POST (Power-On Self-Test) é executado:",
    options: ["Durante a instalação do sistema operacional", "Na inicialização do computador, para testar componentes básicos de hardware", "Somente quando há conexão com a internet", "Ao abrir um programa de escritório"],
    answer: 1,
    explanation: "O POST é o autoteste realizado pela BIOS/UEFI ao ligar o computador. Ele verifica memória, processador, dispositivos de entrada/saída e outros componentes essenciais antes de carregar o sistema operacional."
  },
  {
    id: "hw7", topic: "hardware", difficulty: "Fácil",
    question: "São exemplos de periféricos de entrada, saída e entrada/saída, respectivamente:",
    options: ["Teclado, monitor e impressora multifuncional", "Monitor, teclado e mouse", "Impressora, scanner e caixa de som", "Mouse, caixa de som e teclado"],
    answer: 0,
    explanation: "Teclado é entrada; monitor é saída; impressora multifuncional pode digitalizar (entrada) e imprimir (saída), caracterizando entrada/saída. As demais alternativas misturam categorias."
  },

  /* ---------------- WINDOWS E LINUX ---------------- */
  {
    id: "so1", topic: "so", difficulty: "Fácil",
    question: "No Windows 10/11, qual combinação de teclas abre diretamente o Gerenciador de Tarefas?",
    options: ["Ctrl + Alt + Del", "Ctrl + Shift + Esc", "Alt + F4", "Win + R"],
    answer: 1,
    explanation: "Ctrl + Shift + Esc abre o Gerenciador de Tarefas diretamente. Ctrl + Alt + Del abre a tela de segurança com opções; Alt + F4 fecha a janela ativa; Win + R abre a caixa Executar."
  },
  {
    id: "so2", topic: "so", difficulty: "Fácil",
    question: "No Linux, qual comando lista o conteúdo de um diretório?",
    options: ["cd", "ls", "pwd", "mkdir"],
    answer: 1,
    explanation: "ls lista arquivos e diretórios. Já cd altera o diretório, pwd mostra o caminho atual e mkdir cria diretórios."
  },
  {
    id: "so3", topic: "so", difficulty: "Médio",
    question: "No Linux, o comando chmod é utilizado para:",
    options: ["Alterar permissões de arquivos e diretórios", "Criar partições no disco", "Instalar drivers automaticamente", "Listar processos em execução"],
    answer: 0,
    explanation: "chmod (change mode) altera as permissões de leitura, escrita e execução de arquivos e diretórios, por exemplo chmod +x script.sh para torná-lo executável."
  },
  {
    id: "so4", topic: "so", difficulty: "Médio",
    question: "O princípio do menor privilégio, aplicado ao gerenciamento de contas de usuário, recomenda que:",
    options: ["Todos os usuários tenham perfil de administrador", "Cada usuário tenha apenas as permissões necessárias às suas funções", "As senhas sejam compartilhadas entre a equipe", "Não existam contas de usuário"],
    answer: 1,
    explanation: "O menor privilégio reduz riscos de segurança ao conceder a cada usuário somente as permissões necessárias. Evita alterações indevidas e limita o impacto de contas comprometidas."
  },
  {
    id: "so5", topic: "so", difficulty: "Fácil",
    question: "No Windows, o NTFS é:",
    options: ["Um tipo de conector de vídeo", "Um sistema de arquivos", "Um navegador de internet", "Um protocolo de e-mail"],
    answer: 1,
    explanation: "NTFS (New Technology File System) é o sistema de arquivos padrão das versões modernas do Windows, com suporte a permissões, journaling e criptografia."
  },
  {
    id: "so6", topic: "so", difficulty: "Médio",
    question: "Qual é a finalidade da instalação de drivers em um sistema operacional?",
    options: ["Aumentar o espaço em disco", "Permitir que o sistema operacional se comunique corretamente com o hardware", "Criar cópias de segurança automáticas", "Bloquear anúncios na internet"],
    answer: 1,
    explanation: "Drivers são softwares que fazem a ponte entre o sistema operacional e os dispositivos de hardware, garantindo o funcionamento correto de placas, impressoras, etc."
  },

  /* ---------------- REDES ---------------- */
  {
    id: "rd1", topic: "redes", difficulty: "Fácil",
    question: "Qual equipamento interliga redes distintas e escolhe a melhor rota para encaminhar os pacotes?",
    options: ["Hub", "Switch", "Roteador", "Repetidor"],
    answer: 2,
    explanation: "O roteador atua na camada de rede, interligando redes diferentes e decidindo rotas com base no endereço IP. O switch opera na camada de enlace; o hub apenas repete sinais."
  },
  {
    id: "rd2", topic: "redes", difficulty: "Fácil",
    question: "O protocolo responsável por traduzir nomes de domínio em endereços IP é o:",
    options: ["DHCP", "DNS", "FTP", "SMTP"],
    answer: 1,
    explanation: "DNS (Domain Name System) converte nomes como exemplo.com em endereços IP. O DHCP atribui IPs automaticamente, o FTP transfere arquivos e o SMTP envia e-mails."
  },
  {
    id: "rd3", topic: "redes", difficulty: "Médio",
    question: "O DHCP tem como principal função:",
    options: ["Criptografar o tráfego da rede", "Atribuir automaticamente endereços IP e outras configurações aos dispositivos", "Bloquear acessos indevidos", "Traduzir nomes de domínio"],
    answer: 1,
    explanation: "O DHCP (Dynamic Host Configuration Protocol) entrega automaticamente IP, máscara, gateway e DNS aos dispositivos, facilitando a administração da rede."
  },
  {
    id: "rd4", topic: "redes", difficulty: "Médio",
    question: "No modelo TCP/IP, as camadas são:",
    options: ["Física, Enlace, Rede, Transporte e Aplicação", "Acesso à Rede, Internet, Transporte e Aplicação", "Aplicação, Apresentação, Sessão, Transporte, Rede, Enlace e Física", "Entrada, Processamento, Saída e Rede"],
    answer: 1,
    explanation: "O modelo TCP/IP possui 4 camadas: Acesso à Rede (ou Host/Rede), Internet, Transporte e Aplicação. A alternativa com 7 camadas corresponde ao modelo OSI."
  },
  {
    id: "rd5", topic: "redes", difficulty: "Fácil",
    question: "Qual dos endereços abaixo é um endereço IP privado?",
    options: ["8.8.8.8", "192.168.0.10", "200.147.0.1", "172.15.0.1"],
    answer: 1,
    explanation: "São faixas privadas: 10.0.0.0/8, 172.16.0.0/12 e 192.168.0.0/16. O endereço 192.168.0.10 pertence à faixa privada. Já 8.8.8.8 e 200.147.0.1 são públicos e 172.15.0.1 está fora da faixa privada 172.16-172.31."
  },
  {
    id: "rd6", topic: "redes", difficulty: "Médio",
    question: "Para aumentar a segurança de uma rede sem fio, recomenda-se utilizar:",
    options: ["WEP, por ser mais antigo", "Rede aberta sem senha", "WPA2 ou WPA3 com senha forte", "Filtro de endereço MAC como única proteção"],
    answer: 2,
    explanation: "WPA2 e WPA3 são protocolos de segurança mais robustos que o antigo WEP. O filtro de MAC pode ser contornado e não substitui a criptografia adequada."
  },
  {
    id: "rd7", topic: "redes", difficulty: "Médio",
    question: "O cabo de par trançado utilizado em redes Ethernet liga-se ao conector:",
    options: ["RJ-11", "RJ-45", "USB-C", "BNC"],
    answer: 1,
    explanation: "O cabo de par trançado (UTP/STP) usa o conector RJ-45. O RJ-11 é usado em telefonia, o BNC em cabos coaxiais antigos e o USB-C em dispositivos diversos."
  },
  {
    id: "rd8", topic: "redes", difficulty: "Fácil",
    question: "A porta padrão do protocolo HTTP é a:",
    options: ["21", "25", "80", "443"],
    answer: 2,
    explanation: "HTTP utiliza a porta 80; HTTPS usa a 443. A porta 21 é FTP e a 25 é SMTP."
  },

  /* ---------------- APLICATIVOS DE ESCRITÓRIO ---------------- */
  {
    id: "ae1", topic: "escritorio", difficulty: "Fácil",
    question: "No Microsoft Excel, para somar os valores do intervalo A1 até A10 utiliza-se:",
    options: ["=SOMA(A1:A10)", "=TOTAL(A1;A10)", "=SOMA(A1;A10)", "=ADICIONAR(A1:A10)"],
    answer: 0,
    explanation: "A função correta é =SOMA(A1:A10), em que os dois-pontos indicam o intervalo contínuo de células. O ponto e vírgula separaria argumentos isolados."
  },
  {
    id: "ae2", topic: "escritorio", difficulty: "Médio",
    question: "No Excel, a referência $A$1 é do tipo:",
    options: ["Relativa", "Absoluta", "Mista apenas em linha", "Inválida"],
    answer: 1,
    explanation: "O símbolo $ antes da coluna e da linha fixa ambas as coordenadas, caracterizando referência absoluta. Ao copiar a fórmula, $A$1 permanece inalterada."
  },
  {
    id: "ae3", topic: "escritorio", difficulty: "Fácil",
    question: "No LibreOffice, o aplicativo equivalente ao Microsoft Word é o:",
    options: ["Calc", "Impress", "Writer", "Base"],
    answer: 2,
    explanation: "Writer é o editor de textos; Calc corresponde ao Excel; Impress ao PowerPoint; e Base ao Access."
  },
  {
    id: "ae4", topic: "escritorio", difficulty: "Médio",
    question: "A mala direta, disponível em editores de texto, serve para:",
    options: ["Compactar arquivos", "Gerar documentos personalizados a partir de uma base de dados", "Corrigir erros ortográficos automaticamente", "Criar apresentações de slides"],
    answer: 1,
    explanation: "A mala direta combina um documento-modelo com uma fonte de dados (planilha, banco) para produzir vários documentos personalizados, como cartas e etiquetas."
  },
  {
    id: "ae5", topic: "escritorio", difficulty: "Fácil",
    question: "No LibreOffice Writer, a extensão padrão de um documento de texto é:",
    options: [".xlsx", ".odt", ".ods", ".pptx"],
    answer: 1,
    explanation: "O formato nativo do Writer é ODT (Open Document Text). XLSX e ODS são planilhas e PPTX é apresentação."
  },
  {
    id: "ae6", topic: "escritorio", difficulty: "Médio",
    question: "No Excel, a função PROCV (VLOOKUP) é utilizada para:",
    options: ["Contar células vazias", "Procurar um valor na primeira coluna de um intervalo e retornar um valor de outra coluna", "Somar apenas valores negativos", "Criar gráficos automaticamente"],
    answer: 1,
    explanation: "PROCV procura um valor na primeira coluna do intervalo e devolve o valor correspondente de outra coluna, sendo útil para cruzar dados entre tabelas."
  },
  {
    id: "ae7", topic: "escritorio", difficulty: "Fácil",
    question: "No editor de textos, o atalho Ctrl + Z tem a função de:",
    options: ["Salvar o documento", "Desfazer a última ação", "Copiar o texto selecionado", "Imprimir"],
    answer: 1,
    explanation: "Ctrl + Z desfaz a última ação. Ctrl + S salva, Ctrl + C copia e Ctrl + P imprime."
  },

  /* ---------------- INTERNET E CORREIO ---------------- */
  {
    id: "in1", topic: "internet", difficulty: "Fácil",
    question: "Qual é a diferença entre navegador e mecanismo de busca?",
    options: ["São sinônimos", "O navegador acessa páginas; o mecanismo de busca localiza conteúdo na web", "O mecanismo de busca acessa páginas; o navegador apenas armazena senhas", "O navegador só funciona offline"],
    answer: 1,
    explanation: "O navegador (Chrome, Firefox, Edge) é o programa que interpreta e exibe páginas. O mecanismo de busca (Google, Bing) é um serviço web que encontra conteúdos. Um é acessado por meio do outro."
  },
  {
    id: "in2", topic: "internet", difficulty: "Médio",
    question: "No envio de e-mails, o protocolo SMTP é responsável por:",
    options: ["Receber mensagens", "Enviar mensagens", "Armazenar arquivos na nuvem", "Traduzir nomes de domínio"],
    answer: 1,
    explanation: "SMTP (Simple Mail Transfer Protocol) envia e-mails. Para recebimento são usados POP3 ou IMAP. DNS traduz nomes e serviços de nuvem armazenam arquivos."
  },
  {
    id: "in3", topic: "internet", difficulty: "Médio",
    question: "A diferença entre POP3 e IMAP no recebimento de e-mails é que:",
    options: ["POP3 mantém as mensagens sincronizadas no servidor; IMAP as baixa e remove", "IMAP mantém as mensagens sincronizadas no servidor; POP3 geralmente as baixa", "Ambos servem apenas para enviar e-mails", "Não há diferença prática"],
    answer: 1,
    explanation: "IMAP mantém as mensagens no servidor e sincroniza entre dispositivos. POP3 normalmente baixa as mensagens para o dispositivo, podendo removê-las do servidor. SMTP é para envio."
  },
  {
    id: "in4", topic: "internet", difficulty: "Fácil",
    question: "Ao usar o campo Cco (BCC) em um e-mail, o remetente:",
    options: ["Envia cópia para si mesmo", "Oculta os endereços dos destinatários entre si", "Anexa arquivos automaticamente", "Criptografa a mensagem"],
    answer: 1,
    explanation: "Cco (Cópia Carbono Oculta / BCC) envia a mensagem sem revelar aos demais destinatários quem foram os outros. É útil para proteger a privacidade em listas."
  },
  {
    id: "in5", topic: "internet", difficulty: "Fácil",
    question: "O protocolo HTTPS se diferencia do HTTP por:",
    options: ["Ser mais rápido em todas as situações", "Utilizar criptografia na comunicação entre navegador e servidor", "Não permitir acesso a sites públicos", "Funcionar apenas em dispositivos móveis"],
    answer: 1,
    explanation: "HTTPS utiliza TLS/SSL para criptografar a comunicação, protegendo dados em trânsito. É indicado, por exemplo, em login e compras."
  },
  {
    id: "in6", topic: "internet", difficulty: "Fácil",
    question: "São exemplos de armazenamento em nuvem e ferramentas de colaboração, respectivamente:",
    options: ["Google Drive e Microsoft Teams", "Word e Excel", "Firefox e Chrome", "Windows e Linux"],
    answer: 0,
    explanation: "Google Drive, OneDrive e Dropbox são serviços de armazenamento em nuvem. Teams, Google Workspace e Slack são ferramentas de colaboração."
  },

  /* ---------------- SEGURANÇA DA INFORMAÇÃO ---------------- */
  {
    id: "sg1", topic: "seguranca", difficulty: "Fácil",
    question: "Phishing é uma técnica que consiste em:",
    options: ["Criptografar dados para pedir resgate", "Enganar o usuário para obter informações sensíveis por meio de mensagens falsas", "Aumentar a velocidade da internet", "Fazer backup automático dos arquivos"],
    answer: 1,
    explanation: "Phishing é uma fraude de engenharia social: o criminoso se passa por instituição confiável (banco, empresa) para induzir a vítima a fornecer senhas, dados de cartão ou clicar em links maliciosos."
  },
  {
    id: "sg2", topic: "seguranca", difficulty: "Fácil",
    question: "Ransomware é um tipo de código malicioso que:",
    options: ["Apenas exibe anúncios", "Criptografa os dados da vítima e exige pagamento de resgate", "Melhora o desempenho do computador", "Remove vírus do sistema"],
    answer: 1,
    explanation: "Ransomware sequestra os dados, geralmente criptografando-os, e exige pagamento para liberar o acesso. A melhor defesa é backup atualizado e desconfiar de anexos e links suspeitos."
  },
  {
    id: "sg3", topic: "seguranca", difficulty: "Médio",
    question: "A principal função de um firewall é:",
    options: ["Armazenar senhas", "Filtrar o tráfego de rede, permitindo ou bloqueando conexões conforme regras", "Fazer backup dos arquivos", "Traduzir endereços IP em nomes"],
    answer: 1,
    explanation: "O firewall controla o tráfego de entrada e saída com base em regras de segurança, ajudando a bloquear acessos não autorizados."
  },
  {
    id: "sg4", topic: "seguranca", difficulty: "Médio",
    question: "A estratégia de backup 3-2-1 recomenda:",
    options: ["3 senhas, 2 usuários e 1 administrador", "3 cópias dos dados, em 2 mídias diferentes, sendo 1 fora do local", "3 backups por dia, 2 por semana e 1 por mês", "3 antivírus, 2 firewalls e 1 servidor"],
    answer: 1,
    explanation: "3-2-1 significa manter 3 cópias dos dados, em 2 tipos de mídia diferentes, com 1 cópia externa (fora do local), aumentando a proteção contra perdas."
  },
  {
    id: "sg5", topic: "seguranca", difficulty: "Fácil",
    question: "Qual prática contribui para a segurança das contas de usuário?",
    options: ["Usar a mesma senha em todos os serviços", "Compartilhar senhas por e-mail", "Usar autenticação em dois fatores e senhas fortes e únicas", "Anotar senhas em papel visível"],
    answer: 2,
    explanation: "Senhas fortes e exclusivas por serviço, somadas à autenticação em dois fatores, dificultam acessos indevidos. Reutilizar senhas amplia o impacto de vazamentos."
  },
  {
    id: "sg6", topic: "seguranca", difficulty: "Médio",
    question: "Engenharia social é:",
    options: ["Uma técnica de programação", "A manipulação psicológica de pessoas para obter informações ou acesso", "Um tipo de cabeamento de rede", "Um método de compactação de arquivos"],
    answer: 1,
    explanation: "Engenharia social explora a confiança e a falta de atenção das pessoas para obter dados ou acesso, por telefone, e-mail ou contato direto. A conscientização é a principal defesa."
  },

  /* ---------------- BANCO DE DADOS E PROGRAMAÇÃO ---------------- */
  {
    id: "bd1", topic: "bd-prog", difficulty: "Fácil",
    question: "Em SQL, qual comando é utilizado para consultar dados em uma tabela?",
    options: ["INSERT", "UPDATE", "SELECT", "DELETE"],
    answer: 2,
    explanation: "SELECT realiza consultas e retorna dados. INSERT insere, UPDATE atualiza e DELETE remove registros."
  },
  {
    id: "bd2", topic: "bd-prog", difficulty: "Fácil",
    question: "A chave primária de uma tabela tem a função de:",
    options: ["Permitir valores repetidos", "Identificar de forma única cada registro", "Armazenar imagens", "Criptografar os dados"],
    answer: 1,
    explanation: "A chave primária identifica unicamente cada linha da tabela, não permitindo valores nulos ou duplicados."
  },
  {
    id: "bd3", topic: "bd-prog", difficulty: "Médio",
    question: "Em SQL, o comando INSERT INTO é utilizado para:",
    options: ["Criar uma tabela", "Inserir novos registros em uma tabela", "Excluir uma tabela", "Conceder permissões"],
    answer: 1,
    explanation: "INSERT INTO adiciona novos registros. CREATE TABLE cria tabelas, DROP TABLE exclui e GRANT concede permissões."
  },
  {
    id: "bd4", topic: "bd-prog", difficulty: "Médio",
    question: "A normalização de um banco de dados tem como objetivo principal:",
    options: ["Aumentar a redundância dos dados", "Reduzir redundâncias e evitar anomalias de inserção, atualização e exclusão", "Diminuir a segurança", "Eliminar a necessidade de chaves"],
    answer: 1,
    explanation: "A normalização organiza os dados em tabelas para reduzir redundância e inconsistências, aplicando formas normais (1FN, 2FN, 3FN...)."
  },
  {
    id: "bd5", topic: "bd-prog", difficulty: "Fácil",
    question: "Um algoritmo pode ser definido como:",
    options: ["Um componente de hardware", "Uma sequência finita e ordenada de passos para resolver um problema", "Um tipo de banco de dados", "Um protocolo de rede"],
    answer: 1,
    explanation: "Algoritmo é uma sequência finita de instruções bem definidas que, executadas, resolvem um problema ou realizam uma tarefa."
  },
  {
    id: "bd6", topic: "bd-prog", difficulty: "Fácil",
    question: "Em lógica de programação, uma estrutura de repetição é utilizada para:",
    options: ["Tomar decisões condicionais", "Executar um bloco de comandos várias vezes", "Declarar constantes", "Comentar o código"],
    answer: 1,
    explanation: "Estruturas de repetição (for, while, do-while) executam um bloco repetidamente enquanto uma condição for atendida. Condicionais (if/else) tomam decisões."
  },
  {
    id: "bd7", topic: "bd-prog", difficulty: "Médio",
    question: "O operador lógico E (AND) resulta em verdadeiro somente quando:",
    options: ["Pelo menos uma condição é verdadeira", "Ambas as condições são verdadeiras", "Ambas as condições são falsas", "As condições são diferentes"],
    answer: 1,
    explanation: "O E (AND) só é verdadeiro se todos os operandos forem verdadeiros. O OU (OR) é verdadeiro se ao menos um for verdadeiro."
  },
  {
    id: "bd8", topic: "bd-prog", difficulty: "Médio",
    question: "Em SQL, a cláusula JOIN é utilizada para:",
    options: ["Combinar registros de duas ou mais tabelas relacionadas", "Excluir registros duplicados", "Criar índices", "Alterar a senha do banco"],
    answer: 0,
    explanation: "JOIN combina linhas de tabelas com base em uma condição de relacionamento (geralmente chave estrangeira), permitindo consultas com dados de várias tabelas."
  },

  /* ---------------- INTELIGÊNCIA ARTIFICIAL ---------------- */
  {
    id: "ia1", topic: "ia", difficulty: "Fácil",
    question: "A IA generativa caracteriza-se por:",
    options: ["Apenas classificar dados existentes", "Criar novos conteúdos, como textos, imagens e códigos, a partir de padrões aprendidos", "Substituir totalmente o julgamento humano", "Funcionar somente sem internet"],
    answer: 1,
    explanation: "A IA generativa produz novos conteúdos (texto, imagem, áudio, código) com base em padrões aprendidos em grandes volumes de dados. Ela não substitui automaticamente a revisão humana."
  },
  {
    id: "ia2", topic: "ia", difficulty: "Médio",
    question: "Uma limitação importante das ferramentas de IA generativa é:",
    options: ["Nunca erram", "Podem gerar informações falsas ou imprecisas, conhecidas como alucinações", "Não precisam de dados para funcionar", "Não conseguem produzir texto"],
    answer: 1,
    explanation: "Modelos de IA generativa podem produzir respostas plausíveis, porém incorretas (alucinações). Por isso, é essencial verificar informações em fontes confiáveis."
  },
  {
    id: "ia3", topic: "ia", difficulty: "Médio",
    question: "Sobre o uso ético e responsável da IA no trabalho, é correto afirmar que:",
    options: ["Dados pessoais e sensíveis podem ser inseridos livremente em qualquer ferramenta", "Deve-se evitar inserir dados sensíveis e sempre revisar as respostas geradas", "A IA dispensa a responsabilidade humana pelas decisões", "Não há necessidade de citar o uso de IA"],
    answer: 1,
    explanation: "O uso responsável envolve proteger dados sensíveis, respeitar a LGPD, revisar resultados e manter a responsabilidade humana sobre as decisões e entregas."
  },
  {
    id: "ia4", topic: "ia", difficulty: "Fácil",
    question: "Em IA generativa, um prompt é:",
    options: ["O resultado gerado pela IA", "A instrução ou pergunta fornecida ao modelo", "Um tipo de vírus", "Um componente de hardware"],
    answer: 1,
    explanation: "Prompt é o comando, pergunta ou instrução dado ao modelo de IA. Prompts claros e específicos tendem a produzir melhores respostas."
  },
  {
    id: "ia5", topic: "ia", difficulty: "Médio",
    question: "Os grandes modelos de linguagem (LLMs) são treinados principalmente para:",
    options: ["Substituir bancos de dados relacionais", "Compreender e gerar linguagem natural a partir de padrões estatísticos", "Controlar diretamente o hardware do computador", "Gerenciar redes de computadores"],
    answer: 1,
    explanation: "LLMs aprendem padrões em grandes volumes de texto para compreender e gerar linguagem natural, servindo de base a assistentes e ferramentas de IA generativa."
  },
  {
    id: "ia6", topic: "ia", difficulty: "Médio",
    question: "No suporte técnico, o uso de assistentes de IA deve ser acompanhado de:",
    options: ["Confiança total, sem verificação", "Revisão humana e validação das informações antes de aplicá-las", "Envio de todos os dados dos usuários ao modelo", "Substituição imediata de toda a equipe"],
    answer: 1,
    explanation: "A IA pode apoiar triagem, sugestões e respostas, mas as informações devem ser validadas por um profissional, pois o modelo pode errar ou desconhecer o contexto local."
  },

  /* ---------------- SUPORTE, ATENDIMENTO E LGPD ---------------- */
  {
    id: "sp1", topic: "suporte", difficulty: "Fácil",
    question: "O ITIL é:",
    options: ["Um sistema operacional", "Um conjunto de boas práticas para gerenciamento de serviços de TI", "Um tipo de firewall", "Uma linguagem de programação"],
    answer: 1,
    explanation: "ITIL (Information Technology Infrastructure Library) reúne boas práticas para gerenciamento de serviços de TI, cobrindo incidentes, requisições, mudanças e níveis de serviço."
  },
  {
    id: "sp2", topic: "suporte", difficulty: "Fácil",
    question: "Um SLA (Acordo de Nível de Serviço) define:",
    options: ["A senha do administrador", "Os níveis esperados de serviço, como prazos de atendimento e disponibilidade", "O layout do data center", "A marca dos computadores"],
    answer: 1,
    explanation: "O SLA formaliza expectativas entre prestador e cliente, como tempos de resposta, prazos de resolução e níveis de disponibilidade."
  },
  {
    id: "sp3", topic: "suporte", difficulty: "Fácil",
    question: "O primeiro nível de suporte (help desk) normalmente é responsável por:",
    options: ["Desenvolver novos sistemas", "Registrar chamados e resolver demandas simples, encaminhando as complexas", "Administrar o banco de dados", "Definir a arquitetura de rede"],
    answer: 1,
    explanation: "O nível 1 faz o atendimento inicial, registra tickets, resolve problemas simples e encaminha casos complexos aos níveis 2 e 3."
  },
  {
    id: "sp4", topic: "suporte", difficulty: "Médio",
    question: "A LGPD (Lei Geral de Proteção de Dados Pessoais) corresponde à:",
    options: ["Lei 8.112/1990", "Lei 13.709/2018", "Lei 12.527/2011", "Lei 9.784/1999"],
    answer: 1,
    explanation: "A LGPD é a Lei 13.709/2018, que dispõe sobre o tratamento de dados pessoais no Brasil. A 12.527 é a Lei de Acesso à Informação e a 8.112 trata do regime jurídico dos servidores federais."
  },
  {
    id: "sp5", topic: "suporte", difficulty: "Médio",
    question: "Segundo a LGPD, dado pessoal sensível é aquele que:",
    options: ["Está publicado em redes sociais", "Envolve origem racial ou étnica, convicção religiosa, dados de saúde, biometria, entre outros", "É sempre público", "Não possui nenhuma proteção legal"],
    answer: 1,
    explanation: "Dados sensíveis incluem informações sobre origem racial/étnica, convicção religiosa, opinião política, filiação sindical, saúde, vida sexual, dados genéticos e biométricos, exigindo proteção reforçada."
  },
  {
    id: "sp6", topic: "suporte", difficulty: "Fácil",
    question: "Uma boa prática no atendimento ao usuário é:",
    options: ["Usar termos técnicos incompreensíveis", "Ouvir com atenção, registrar o chamado e comunicar-se de forma clara", "Interromper o usuário constantemente", "Ignorar chamados repetidos"],
    answer: 1,
    explanation: "Escuta ativa, registro adequado e comunicação clara e cordial são essenciais para um bom atendimento e para a resolução eficiente dos chamados."
  },
  {
    id: "sp7", topic: "suporte", difficulty: "Fácil",
    question: "Em gestão de serviços de TI, um ticket (chamado) serve para:",
    options: ["Armazenar arquivos pessoais", "Registrar e acompanhar uma solicitação ou incidente", "Criar senhas de usuário", "Instalar o sistema operacional"],
    answer: 1,
    explanation: "O ticket documenta a solicitação, o histórico de atendimento e o status, permitindo rastreabilidade, cumprimento de prazos e melhoria contínua."
  },

  /* ---------------- HARDWARE E MANUTENÇÃO (AMPLIAÇÃO) ---------------- */
  {
    id: "hw8", topic: "hardware", difficulty: "Médio",
    question: "A memória cache do processador é utilizada para:",
    options: ["Armazenar permanentemente o sistema operacional", "Guardar temporariamente dados e instruções acessados com frequência, reduzindo o tempo de acesso à RAM", "Converter corrente alternada em contínua", "Conectar o computador à internet"],
    answer: 1,
    explanation: "A cache é uma memória rápida e pequena, integrada ou próxima à CPU, que mantém dados e instruções usados com frequência para diminuir a latência em relação à RAM."
  },
  {
    id: "hw9", topic: "hardware", difficulty: "Fácil",
    question: "Qual é a função principal da BIOS/UEFI?",
    options: ["Gerenciar os arquivos do usuário", "Inicializar o hardware e carregar o sistema operacional", "Editar textos e planilhas", "Filtrar o tráfego da rede"],
    answer: 1,
    explanation: "A BIOS/UEFI executa o POST, inicializa os componentes e localiza o dispositivo de inicialização para carregar o sistema operacional."
  },
  {
    id: "hw10", topic: "hardware", difficulty: "Médio",
    question: "A manutenção corretiva caracteriza-se por:",
    options: ["Realizar limpezas e verificações periódicas para evitar falhas", "Atuar após a ocorrência de um defeito, corrigindo ou substituindo o componente", "Formatar o computador semanalmente", "Atualizar o antivírus diariamente"],
    answer: 1,
    explanation: "A manutenção corretiva ocorre depois da falha, com diagnóstico e reparo/substituição. A preventiva antecipa-se aos problemas com ações periódicas."
  },
  {
    id: "hw11", topic: "hardware", difficulty: "Fácil",
    question: "A placa-mãe (motherboard) tem como função:",
    options: ["Interligar e permitir a comunicação entre os componentes do computador", "Armazenar os arquivos do usuário permanentemente", "Executar os programas do sistema", "Fornecer conexão à internet sem fio"],
    answer: 0,
    explanation: "A placa-mãe é a base que conecta CPU, memória, discos, placas de expansão e periféricos, permitindo a comunicação entre eles por meio de barramentos."
  },

  /* ---------------- WINDOWS E LINUX (AMPLIAÇÃO) ---------------- */
  {
    id: "so7", topic: "so", difficulty: "Fácil",
    question: "No Linux, o comando pwd é utilizado para:",
    options: ["Listar o conteúdo de um diretório", "Exibir o caminho do diretório atual", "Criar um novo diretório", "Remover arquivos"],
    answer: 1,
    explanation: "pwd (print working directory) mostra o caminho completo do diretório em que o usuário está. ls lista, mkdir cria e rm remove."
  },
  {
    id: "so8", topic: "so", difficulty: "Fácil",
    question: "No Linux, o comando rm é utilizado para:",
    options: ["Remover arquivos e diretórios", "Renomear arquivos", "Copiar arquivos entre diretórios", "Exibir processos em execução"],
    answer: 0,
    explanation: "rm (remove) exclui arquivos e, com a opção -r, diretórios e seu conteúdo. Renomear/mover é feito com mv e copiar com cp."
  },
  {
    id: "so9", topic: "so", difficulty: "Médio",
    question: "No Linux, o usuário com privilégios administrativos máximos é chamado de:",
    options: ["root", "admin", "guest", "sudo"],
    answer: 0,
    explanation: "O root é o superusuário do Linux. sudo é o comando que permite executar tarefas com privilégios de root. admin e guest são nomes comuns de contas, mas não o superusuário."
  },
  {
    id: "so10", topic: "so", difficulty: "Fácil",
    question: "No Windows, a Lixeira serve para:",
    options: ["Armazenar temporariamente arquivos excluídos, permitindo restaurá-los", "Aumentar o espaço da memória RAM", "Instalar atualizações do sistema", "Gerenciar as impressoras da rede"],
    answer: 0,
    explanation: "A Lixeira guarda arquivos excluídos até serem esvaziados, possibilitando a restauração. Ela não amplia memória nem realiza atualizações."
  },

  /* ---------------- REDES (AMPLIAÇÃO) ---------------- */
  {
    id: "rd9", topic: "redes", difficulty: "Médio",
    question: "Qual dispositivo opera na camada de enlace e encaminha quadros com base no endereço MAC?",
    options: ["Roteador", "Switch", "Hub", "Modem"],
    answer: 1,
    explanation: "O switch é um equipamento de camada de enlace que aprende os endereços MAC e encaminha os quadros apenas à porta de destino. O roteador atua na camada de rede; o hub apenas repete sinais."
  },
  {
    id: "rd10", topic: "redes", difficulty: "Fácil",
    question: "O endereço MAC de uma interface de rede é:",
    options: ["Um endereço lógico atribuído pelo DHCP", "Um endereço físico único gravado no adaptador de rede", "O nome de domínio do computador", "O número da porta TCP utilizada"],
    answer: 1,
    explanation: "O MAC é um endereço físico de 48 bits gravado pelo fabricante no adaptador, usado na camada de enlace. O IP é lógico e pode ser atribuído pelo DHCP."
  },
  {
    id: "rd11", topic: "redes", difficulty: "Médio",
    question: "A máscara de sub-rede 255.255.255.0 corresponde, em notação CIDR, a:",
    options: ["/8", "/16", "/24", "/32"],
    answer: 2,
    explanation: "255.255.255.0 possui 24 bits 1, correspondendo a /24. /8 equivale a 255.0.0.0, /16 a 255.255.0.0 e /32 a um único host."
  },
  {
    id: "rd12", topic: "redes", difficulty: "Fácil",
    question: "O protocolo utilizado para transferência de arquivos entre cliente e servidor é o:",
    options: ["FTP", "SMTP", "DNS", "DHCP"],
    answer: 0,
    explanation: "FTP (File Transfer Protocol) transfere arquivos. SFTP/FTPS acrescentam criptografia. SMTP envia e-mails, DNS resolve nomes e DHCP distribui IPs."
  },

  /* ---------------- APLICATIVOS DE ESCRITÓRIO (AMPLIAÇÃO) ---------------- */
  {
    id: "ae8", topic: "escritorio", difficulty: "Fácil",
    question: "No Excel, a função MÉDIA é utilizada para:",
    options: ["Calcular a média aritmética dos valores de um intervalo", "Somar todos os valores", "Retornar o maior valor", "Contar células preenchidas"],
    answer: 0,
    explanation: "MÉDIA calcula a média aritmética dos valores. SOMA soma, MÁXIMO retorna o maior e CONT.VALORES conta células preenchidas."
  },
  {
    id: "ae9", topic: "escritorio", difficulty: "Médio",
    question: "No Excel, a referência $A1 é classificada como:",
    options: ["Relativa", "Absoluta", "Mista (coluna fixa e linha relativa)", "Inválida"],
    answer: 2,
    explanation: "Com $ apenas na coluna, a coluna A permanece fixa e a linha varia ao copiar a fórmula: é uma referência mista. $A$1 seria absoluta e A1 relativa."
  },
  {
    id: "ae10", topic: "escritorio", difficulty: "Fácil",
    question: "No PowerPoint e no LibreOffice Impress, a tecla F5 normalmente:",
    options: ["Inicia a apresentação de slides", "Salva o arquivo", "Fecha o programa", "Insere um novo slide"],
    answer: 0,
    explanation: "F5 inicia a apresentação a partir do primeiro slide. Salvar é Ctrl+S, fechar é Alt+F4 e inserir slide é Ctrl+M."
  },
  {
    id: "ae11", topic: "escritorio", difficulty: "Médio",
    question: "No Excel, o recurso 'Congelar Painéis' serve para:",
    options: ["Manter linhas ou colunas visíveis enquanto a planilha é rolada", "Imprimir a planilha em preto e branco", "Calcular totais automaticamente", "Criar gráficos dinâmicos"],
    answer: 0,
    explanation: "Congelar Painéis fixa linhas/colunas (como o cabeçalho) para que permaneçam visíveis durante a rolagem, facilitando a leitura de tabelas grandes."
  },

  /* ---------------- INTERNET E CORREIO (AMPLIAÇÃO) ---------------- */
  {
    id: "in7", topic: "internet", difficulty: "Médio",
    question: "No e-mail, a diferença entre Cc e Cco é que:",
    options: ["No Cc os destinatários são visíveis entre si; no Cco eles ficam ocultos", "No Cco os destinatários são visíveis; no Cc ficam ocultos", "Ambos ocultam os destinatários", "Não há diferença entre os campos"],
    answer: 0,
    explanation: "Cc (cópia carbono) expõe os endereços a todos os destinatários; Cco (cópia carbono oculta) mantém os endereços ocultos entre si, preservando a privacidade."
  },
  {
    id: "in8", topic: "internet", difficulty: "Médio",
    question: "A navegação privada/anônima do navegador:",
    options: ["Impede que o histórico e os cookies sejam salvos localmente, mas não torna o usuário anônimo na rede", "Oculta completamente o endereço IP do usuário", "Criptografa todo o tráfego da internet", "Impede qualquer rastreamento por sites e provedores"],
    answer: 0,
    explanation: "O modo privado apenas evita o registro local de histórico e cookies ao encerrar a sessão. O IP continua visível para sites e provedores, e o tráfego não é anonimizado."
  },
  {
    id: "in9", topic: "internet", difficulty: "Fácil",
    question: "Uma URL é:",
    options: ["O endereço que identifica um recurso na web", "Um tipo de vírus de e-mail", "Um programa navegador", "O protocolo de envio de mensagens"],
    answer: 0,
    explanation: "URL (Uniform Resource Locator) é o endereço que localiza um recurso na web, indicando protocolo, domínio e caminho, como https://exemplo.com/pagina."
  },
  {
    id: "in10", topic: "internet", difficulty: "Fácil",
    question: "Ao receber um e-mail com anexo suspeito, a conduta mais segura é:",
    options: ["Não abrir o anexo e verificar a procedência da mensagem", "Abrir imediatamente para conferir o conteúdo", "Encaminhar o anexo a todos os contatos", "Desativar o antivírus para evitar bloqueios"],
    answer: 0,
    explanation: "Anexos suspeitos podem conter malware. O correto é não abri-los, confirmar a origem por outro canal e, se necessário, reportar ao setor de segurança."
  },

  /* ---------------- SEGURANÇA DA INFORMAÇÃO (AMPLIAÇÃO) ---------------- */
  {
    id: "sg7", topic: "seguranca", difficulty: "Fácil",
    question: "Um software antivírus tem como função principal:",
    options: ["Detectar e remover códigos maliciosos", "Aumentar a velocidade da internet", "Criar backups automáticos de todos os arquivos", "Traduzir nomes de domínio em IPs"],
    answer: 0,
    explanation: "O antivírus identifica e elimina malwares (vírus, trojans, ransomware etc.), preferencialmente com atualização constante das assinaturas e verificação periódica."
  },
  {
    id: "sg8", topic: "seguranca", difficulty: "Médio",
    question: "A autenticação de dois fatores (2FA) aumenta a segurança porque:",
    options: ["Exige um segundo fator além da senha, como código ou biometria", "Dispensa o uso de senha", "Compartilha a senha entre os usuários", "Criptografa automaticamente o disco rígido"],
    answer: 0,
    explanation: "Com 2FA, mesmo que a senha seja descoberta, o invasor ainda precisa do segundo fator (aplicativo, SMS, token, biometria) para acessar a conta."
  },
  {
    id: "sg9", topic: "seguranca", difficulty: "Médio",
    question: "Um ataque de força bruta caracteriza-se por:",
    options: ["Tentar repetidamente combinações de senha até acertar", "Criptografar os dados e exigir resgate", "Interceptar fisicamente o cabo de rede", "Enganar o usuário por telefone"],
    answer: 0,
    explanation: "A força bruta testa inúmeras combinações de senha de forma automatizada. Senhas longas, bloqueio após tentativas e 2FA dificultam esse ataque."
  },
  {
    id: "sg10", topic: "seguranca", difficulty: "Fácil",
    question: "Sobre segurança da informação, assinale a prática INCORRETA:",
    options: ["Usar senhas fortes e únicas", "Manter sistemas e antivírus atualizados", "Clicar em links de remetentes desconhecidos sem verificar", "Realizar backups periódicos"],
    answer: 2,
    explanation: "Clicar em links desconhecidos expõe o usuário a phishing e malware. As demais são boas práticas: senhas fortes, atualizações e backups regulares."
  },

  /* ---------------- BANCO DE DADOS E PROGRAMAÇÃO (AMPLIAÇÃO) ---------------- */
  {
    id: "bd9", topic: "bd-prog", difficulty: "Fácil",
    question: "Em SQL, o comando UPDATE é utilizado para:",
    options: ["Atualizar registros existentes em uma tabela", "Inserir novos registros", "Excluir registros", "Criar uma nova tabela"],
    answer: 0,
    explanation: "UPDATE altera valores de registros existentes, geralmente com a cláusula WHERE para definir quais linhas serão modificadas. INSERT insere e DELETE remove."
  },
  {
    id: "bd10", topic: "bd-prog", difficulty: "Médio",
    question: "Em SQL, para remover todos os registros de uma tabela mantendo sua estrutura, utiliza-se:",
    options: ["DELETE FROM tabela", "DROP TABLE tabela", "ALTER TABLE tabela", "CREATE TABLE tabela"],
    answer: 0,
    explanation: "DELETE remove registros e mantém a tabela. DROP TABLE exclui a tabela inteira (estrutura e dados); ALTER altera a estrutura; CREATE cria."
  },
  {
    id: "bd11", topic: "bd-prog", difficulty: "Fácil",
    question: "Um banco de dados relacional organiza as informações em:",
    options: ["Tabelas compostas por linhas e colunas", "Arquivos de texto sem estrutura", "Imagens e vídeos apenas", "Pastas e subpastas do sistema operacional"],
    answer: 0,
    explanation: "No modelo relacional, os dados ficam em tabelas (relações) formadas por linhas (registros) e colunas (atributos), relacionadas por chaves."
  },
  {
    id: "bd12", topic: "bd-prog", difficulty: "Fácil",
    question: "Na programação, uma variável é:",
    options: ["Um espaço na memória que armazena um valor que pode mudar durante a execução", "Um valor que nunca se altera", "Uma estrutura de repetição", "Um tipo de protocolo de rede"],
    answer: 0,
    explanation: "Variável é um nome associado a uma posição de memória cujo conteúdo pode mudar. Uma constante, por sua vez, mantém o valor fixo após a definição."
  },
  {
    id: "bd13", topic: "bd-prog", difficulty: "Médio",
    question: "A chave estrangeira (FK) em um banco de dados serve para:",
    options: ["Estabelecer relacionamento entre tabelas, referenciando a chave primária de outra tabela", "Identificar unicamente cada registro na própria tabela", "Criptografar os dados da tabela", "Ordenar automaticamente os registros"],
    answer: 0,
    explanation: "A chave estrangeira referencia a chave primária de outra tabela, criando o vínculo entre elas e garantindo a integridade referencial."
  },

  /* ---------------- INTELIGÊNCIA ARTIFICIAL (AMPLIAÇÃO) ---------------- */
  {
    id: "ia7", topic: "ia", difficulty: "Médio",
    question: "O aprendizado de máquina (machine learning) é uma área da IA que:",
    options: ["Permite que sistemas aprendam padrões a partir de dados para fazer previsões ou decisões", "Apenas armazena grandes volumes de dados", "Substitui exclusivamente o hardware dos computadores", "Gerencia a infraestrutura de redes"],
    answer: 0,
    explanation: "Machine learning usa algoritmos que aprendem padrões nos dados, permitindo classificar, prever ou tomar decisões sem programação explícita para cada caso."
  },
  {
    id: "ia8", topic: "ia", difficulty: "Médio",
    question: "Um risco associado ao uso indiscriminado de IA é:",
    options: ["A presença de vieses nos resultados e o uso indevido de dados pessoais", "O aumento automático da segurança de todo o sistema", "A eliminação total de erros humanos", "A redução garantida de custos em qualquer cenário"],
    answer: 0,
    explanation: "Modelos podem reproduzir vieses presentes nos dados e expor informações se dados sensíveis forem usados. Por isso, exige governança, revisão e conformidade com a LGPD."
  },
  {
    id: "ia9", topic: "ia", difficulty: "Fácil",
    question: "A sigla LLM, no contexto de IA, significa:",
    options: ["Large Language Model (grande modelo de linguagem)", "Long Logical Memory", "Local Learning Machine", "Linked List Model"],
    answer: 0,
    explanation: "LLM designa Large Language Model, modelo treinado em grandes volumes de texto para compreender e gerar linguagem natural, base de assistentes como chatbots."
  },
  {
    id: "ia10", topic: "ia", difficulty: "Fácil",
    question: "Ao usar IA generativa para produzir um documento oficial, recomenda-se:",
    options: ["Revisar e validar o conteúdo gerado antes de utilizá-lo", "Publicar o texto imediatamente, sem revisão", "Inserir dados pessoais sensíveis no prompt", "Confiar totalmente na resposta, pois a IA não erra"],
    answer: 0,
    explanation: "A IA pode gerar erros e alucinações; a responsabilidade final é humana. Deve-se revisar, conferir fontes e evitar inserir dados sensíveis."
  },

  /* ---------------- SUPORTE, ATENDIMENTO E LGPD (AMPLIAÇÃO) ---------------- */
  {
    id: "sp8", topic: "suporte", difficulty: "Médio",
    question: "Na gestão de serviços de TI, um incidente é:",
    options: ["Uma interrupção ou degradação não planejada de um serviço", "Uma solicitação de novo equipamento", "Uma mudança planejada na infraestrutura", "Uma cópia de segurança programada"],
    answer: 0,
    explanation: "Incidente é a interrupção não planejada ou queda de qualidade de um serviço. Pedidos de novos recursos são requisições de serviço, tratados de forma distinta."
  },
  {
    id: "sp9", topic: "suporte", difficulty: "Médio",
    question: "Segundo a LGPD, o tratamento de dados pessoais deve observar:",
    options: ["Finalidade específica e uma base legal, como consentimento ou obrigação legal", "Coleta ilimitada de dados sem justificativa", "Livre uso de dados sensíveis sem restrições", "Ausência de qualquer registro das operações"],
    answer: 0,
    explanation: "A LGPD exige finalidade determinada e uma das bases legais (consentimento, cumprimento de obrigação legal, interesse público etc.), além de transparência e segurança."
  },
  {
    id: "sp10", topic: "suporte", difficulty: "Médio",
    question: "De acordo com a LGPD, o titular dos dados é:",
    options: ["A pessoa natural a quem se referem os dados pessoais", "A empresa que coleta os dados", "O servidor onde os dados são armazenados", "O software que processa os dados"],
    answer: 0,
    explanation: "Titular é a pessoa natural a quem se referem os dados pessoais. O controlador decide sobre o tratamento e o operador realiza o tratamento em nome do controlador."
  },
  {
    id: "sp11", topic: "suporte", difficulty: "Fácil",
    question: "No atendimento ao usuário, empatia e escuta ativa contribuem para:",
    options: ["Melhorar a comunicação e a resolução do problema", "Aumentar o tempo de atendimento sem benefício", "Reduzir o registro de chamados", "Evitar que o usuário relate o problema"],
    answer: 0,
    explanation: "Ouvir com atenção, demonstrar empatia e comunicar-se de forma clara fortalecem a confiança e ajudam a identificar corretamente a necessidade do usuário."
  },
  {
    id: "sp12", topic: "suporte", difficulty: "Médio",
    question: "No Brasil, a autoridade responsável por fiscalizar e aplicar a LGPD é a:",
    options: ["ANPD (Autoridade Nacional de Proteção de Dados)", "ANATEL", "BACEN", "CGU"],
    answer: 0,
    explanation: "A ANPD é a autarquia federal responsável por zelar pela proteção de dados pessoais e por fiscalizar o cumprimento da LGPD. ANATEL regula telecomunicações, BACEN o sistema financeiro e a CGU o controle interno."
  },

  /* ---------------- HARDWARE E MANUTENÇÃO (AMPLIAÇÃO 2) ---------------- */
  {
    id: "hw12", topic: "hardware", difficulty: "Fácil",
    question: "Qual porta é comumente utilizada para conectar monitor e transmite simultaneamente vídeo e áudio?",
    options: ["VGA", "HDMI", "PS/2", "RJ-45"],
    answer: 1,
    explanation: "A HDMI transmite vídeo e áudio por um único cabo. A VGA transmite apenas vídeo analógico, a PS/2 é usada para teclado/mouse antigos e a RJ-45 para cabos de rede."
  },
  {
    id: "hw13", topic: "hardware", difficulty: "Médio",
    question: "O overclocking consiste em:",
    options: ["Reduzir a temperatura do gabinete", "Aumentar a frequência de operação de um componente acima do padrão de fábrica", "Trocar o sistema de arquivos do disco", "Instalar um segundo sistema operacional"],
    answer: 1,
    explanation: "Overclocking eleva a frequência (clock) do processador, da memória ou da placa de vídeo além do padrão, aumentando o desempenho, mas também o calor e o consumo, exigindo refrigeração adequada."
  },
  {
    id: "hw14", topic: "hardware", difficulty: "Difícil",
    question: "A tecnologia NVMe, utilizada em SSDs modernos, é projetada para operar sobre a interface:",
    options: ["IDE/PATA", "USB 2.0", "PCI Express (PCIe)", "PS/2"],
    answer: 2,
    explanation: "O NVMe (Non-Volatile Memory Express) foi criado para explorar a alta velocidade do barramento PCIe, oferecendo desempenho muito superior ao dos SSDs SATA."
  },

  /* ---------------- WINDOWS E LINUX (AMPLIAÇÃO 2) ---------------- */
  {
    id: "so11", topic: "so", difficulty: "Fácil",
    question: "No Windows, qual combinação de teclas abre a caixa Executar?",
    options: ["Win + E", "Win + R", "Ctrl + R", "Alt + Tab"],
    answer: 1,
    explanation: "Win + R abre a caixa Executar, onde é possível digitar comandos como cmd, notepad ou control. Win + E abre o Explorador de Arquivos."
  },
  {
    id: "so12", topic: "so", difficulty: "Médio",
    question: "No Linux, o comando chown é utilizado para:",
    options: ["Alterar o proprietário de arquivos e diretórios", "Alterar permissões de leitura e escrita", "Listar processos em execução", "Criar partições no disco"],
    answer: 0,
    explanation: "chown (change owner) altera o proprietário (e opcionalmente o grupo) de arquivos e diretórios. A alteração de permissões é feita com chmod."
  },
  {
    id: "so13", topic: "so", difficulty: "Fácil",
    question: "No Windows, o Explorador de Arquivos serve para:",
    options: ["Gerenciar arquivos, pastas e unidades de armazenamento", "Editar imagens profissionalmente", "Criar bancos de dados relacionais", "Configurar regras de firewall"],
    answer: 0,
    explanation: "O Explorador de Arquivos permite navegar, criar, mover, copiar e excluir arquivos e pastas, além de acessar unidades locais e de rede."
  },

  /* ---------------- REDES (AMPLIAÇÃO 2) ---------------- */
  {
    id: "rd13", topic: "redes", difficulty: "Fácil",
    question: "Qual dispositivo converte os sinais digitais do computador em sinais adequados à linha de transmissão e vice-versa?",
    options: ["Switch", "Modem", "Repetidor", "Firewall"],
    answer: 1,
    explanation: "O modem (modulador/demodulador) converte sinais digitais em analógicos e vice-versa, permitindo a comunicação com a operadora. O switch interliga dispositivos e o firewall filtra tráfego."
  },
  {
    id: "rd14", topic: "redes", difficulty: "Médio",
    question: "A principal diferença entre TCP e UDP é que o TCP:",
    options: ["É orientado a conexão e confiável, com controle de entrega", "É mais rápido por não corrigir erros", "Não utiliza portas de comunicação", "Só funciona em redes locais"],
    answer: 0,
    explanation: "O TCP estabelece conexão, confirma a entrega e reordena pacotes, sendo confiável. O UDP não garante entrega nem ordem, mas é mais leve e rápido, usado em streaming e jogos."
  },
  {
    id: "rd15", topic: "redes", difficulty: "Médio",
    question: "Qual comando é utilizado para testar a conectividade com outro host em uma rede?",
    options: ["ping", "mkdir", "tar", "chmod"],
    answer: 0,
    explanation: "ping envia mensagens ICMP (echo request) e mede o tempo de resposta, ajudando a verificar se um host está acessível e a latência da rede."
  },

  /* ---------------- APLICATIVOS DE ESCRITÓRIO (AMPLIAÇÃO 2) ---------------- */
  {
    id: "ae12", topic: "escritorio", difficulty: "Fácil",
    question: "No Excel, qual função retorna o maior valor de um intervalo?",
    options: ["MÍNIMO", "MÁXIMO", "MÉDIA", "CONT.NÚM"],
    answer: 1,
    explanation: "MÁXIMO retorna o maior valor do intervalo. MÍNIMO retorna o menor, MÉDIA calcula a média e CONT.NÚM conta células numéricas."
  },
  {
    id: "ae13", topic: "escritorio", difficulty: "Médio",
    question: "No Excel, a alça de preenchimento serve para:",
    options: ["Copiar ou estender fórmulas e sequências para células vizinhas", "Alterar a cor da fonte", "Inserir gráficos automaticamente", "Bloquear a planilha com senha"],
    answer: 0,
    explanation: "Arrastar a alça de preenchimento (pequeno quadrado no canto da célula) propaga fórmulas, valores e sequências, ajustando referências relativas automaticamente."
  },
  {
    id: "ae14", topic: "escritorio", difficulty: "Fácil",
    question: "A extensão padrão de uma apresentação criada no LibreOffice Impress é:",
    options: [".odt", ".ods", ".odp", ".odg"],
    answer: 2,
    explanation: "ODP (Open Document Presentation) é o formato nativo do Impress. ODT é texto (Writer), ODS é planilha (Calc) e ODG é desenho (Draw)."
  },

  /* ---------------- INTERNET E CORREIO (AMPLIAÇÃO 2) ---------------- */
  {
    id: "in11", topic: "internet", difficulty: "Fácil",
    question: "A sigla WWW significa:",
    options: ["World Wide Web", "Web Wide World", "World Web Work", "Wide Web World"],
    answer: 0,
    explanation: "WWW (World Wide Web) é o sistema de documentos interligados por hiperlinks acessível pela internet. Ela é um dos serviços disponíveis na rede, não a rede em si."
  },
  {
    id: "in12", topic: "internet", difficulty: "Médio",
    question: "Os cookies de navegador são:",
    options: ["Pequenos arquivos que armazenam informações para lembrar preferências e sessões", "Programas antivírus embutidos no navegador", "Cabos utilizados na conexão de rede", "Endereços IP fixos dos servidores"],
    answer: 0,
    explanation: "Cookies são pequenos dados gravados pelo navegador para manter sessões, preferências e personalizações. Alguns podem ser usados para rastreamento, por isso há controles de privacidade."
  },
  {
    id: "in13", topic: "internet", difficulty: "Fácil",
    question: "Ao usar a opção Responder a todos em um e-mail, a mensagem é enviada:",
    options: ["Somente ao remetente original", "Ao remetente e a todos os demais destinatários do campo Para/Cc", "A todos os contatos da agenda", "Ao servidor de e-mail apenas"],
    answer: 1,
    explanation: "Responder a todos envia a resposta ao remetente e também aos demais destinatários listados em Para e Cc. Use com cautela para não enviar a mensagem a quem não deveria."
  },

  /* ---------------- SEGURANÇA DA INFORMAÇÃO (AMPLIAÇÃO 2) ---------------- */
  {
    id: "sg11", topic: "seguranca", difficulty: "Fácil",
    question: "Um cavalo de troia (trojan) caracteriza-se por:",
    options: ["Disfarçar-se de programa legítimo para enganar o usuário e executar ações maliciosas", "Criptografar os dados e pedir resgate", "Sobrecarregar um site com acessos", "Apenas exibir anúncios publicitários"],
    answer: 0,
    explanation: "O trojan se apresenta como um software útil ou legítimo, mas executa ações maliciosas, como abrir portas, roubar dados ou instalar outros malwares. Ransomware e DoS são categorias distintas."
  },
  {
    id: "sg12", topic: "seguranca", difficulty: "Médio",
    question: "A criptografia assimétrica baseia-se no uso de:",
    options: ["Uma única chave compartilhada por todos", "Um par de chaves: uma pública e uma privada", "Apenas senhas de texto simples", "Compactação de arquivos"],
    answer: 1,
    explanation: "Na criptografia assimétrica, a chave pública cifra os dados e a chave privada correspondente os decifra (ou vice-versa para assinaturas), sem necessidade de compartilhar a chave privada."
  },
  {
    id: "sg13", topic: "seguranca", difficulty: "Médio",
    question: "Um ataque de negação de serviço (DoS) tem como objetivo:",
    options: ["Sobrecarregar um serviço ou servidor até torná-lo indisponível", "Roubar fisicamente o equipamento", "Aumentar a velocidade da rede", "Instalar atualizações no sistema"],
    answer: 0,
    explanation: "O DoS (e sua variante distribuída, DDoS) envia grande volume de requisições para esgotar recursos, deixando o serviço indisponível para usuários legítimos."
  },

  /* ---------------- BANCO DE DADOS E PROGRAMAÇÃO (AMPLIAÇÃO 2) ---------------- */
  {
    id: "bd14", topic: "bd-prog", difficulty: "Fácil",
    question: "Em SQL, qual cláusula é utilizada para filtrar registros em uma consulta?",
    options: ["ORDER BY", "WHERE", "GROUP BY", "VALUES"],
    answer: 1,
    explanation: "WHERE define a condição que os registros devem satisfazer para serem retornados. ORDER BY ordena, GROUP BY agrupa e VALUES insere dados."
  },
  {
    id: "bd15", topic: "bd-prog", difficulty: "Médio",
    question: "Em SQL, a cláusula ORDER BY é utilizada para:",
    options: ["Ordenar o resultado da consulta por uma ou mais colunas", "Inserir novos registros", "Criar chave primária", "Excluir uma tabela"],
    answer: 0,
    explanation: "ORDER BY classifica o resultado, podendo usar ASC (crescente, padrão) ou DESC (decrescente), por exemplo: SELECT * FROM alunos ORDER BY nome ASC."
  },
  {
    id: "bd16", topic: "bd-prog", difficulty: "Médio",
    question: "Em lógica de programação, a estrutura condicional if/else serve para:",
    options: ["Executar um bloco de código conforme uma condição seja verdadeira ou falsa", "Repetir um bloco indefinidamente", "Declarar apenas constantes", "Criar tabelas em um banco de dados"],
    answer: 0,
    explanation: "if/else permite escolher entre caminhos diferentes com base em uma condição booleana, controlando o fluxo do programa. Repetições são feitas com estruturas de laço (for, while)."
  },

  /* ---------------- INTELIGÊNCIA ARTIFICIAL (AMPLIAÇÃO 2) ---------------- */
  {
    id: "ia11", topic: "ia", difficulty: "Fácil",
    question: "Assistentes como ChatGPT são exemplos de:",
    options: ["Bancos de dados relacionais", "Ferramentas de IA generativa baseadas em grandes modelos de linguagem", "Sistemas operacionais", "Protocolos de rede"],
    answer: 1,
    explanation: "ChatGPT e similares usam grandes modelos de linguagem (LLMs) para gerar respostas em linguagem natural, classificando-se como IA generativa."
  },
  {
    id: "ia12", topic: "ia", difficulty: "Médio",
    question: "No aprendizado de máquina supervisionado, o modelo é treinado com:",
    options: ["Dados sem nenhum rótulo", "Dados rotulados, com exemplos de entrada e saída esperada", "Apenas imagens", "Regras definidas manualmente pelo usuário"],
    answer: 1,
    explanation: "O aprendizado supervisionado utiliza pares de entrada e saída esperada (rótulos) para que o modelo aprenda a mapear novos exemplos. O não supervisionado trabalha sem rótulos."
  },
  {
    id: "ia13", topic: "ia", difficulty: "Médio",
    question: "A sigla PLN (ou NLP, em inglês) refere-se a:",
    options: ["Processamento de Linguagem Natural", "Programação de Núcleos Lineares", "Protocolo de Níveis Lógicos", "Planejamento de Novas Linguagens"],
    answer: 0,
    explanation: "PLN/NLP é o campo da IA dedicado à interação entre computadores e linguagem humana, abrangendo tradução, análise de sentimento, resumo e geração de texto."
  },

  /* ---------------- SUPORTE, ATENDIMENTO E LGPD (AMPLIAÇÃO 2) ---------------- */
  {
    id: "sp13", topic: "suporte", difficulty: "Fácil",
    question: "Na gestão de serviços de TI, um problema (problem) é:",
    options: ["A causa raiz de um ou mais incidentes", "Uma solicitação de novo equipamento", "Um backup programado", "Um tipo de firewall"],
    answer: 0,
    explanation: "O problema é a causa subjacente, ainda desconhecida ou não resolvida, que origina incidentes. Gerenciar problemas busca eliminá-los para evitar recorrências."
  },
  {
    id: "sp14", topic: "suporte", difficulty: "Médio",
    question: "Segundo a LGPD, o controlador é:",
    options: ["A pessoa natural a quem se referem os dados", "Quem toma as decisões sobre o tratamento de dados pessoais", "O equipamento onde os dados ficam armazenados", "O usuário final do sistema"],
    answer: 1,
    explanation: "O controlador decide sobre as finalidades e os meios do tratamento de dados pessoais. O operador realiza o tratamento em nome do controlador, e o titular é a pessoa a quem os dados se referem."
  },
  {
    id: "sp15", topic: "suporte", difficulty: "Médio",
    question: "É um direito do titular previsto na LGPD:",
    options: ["Solicitar a correção ou a exclusão de seus dados pessoais, observadas as hipóteses legais", "Alterar os dados de outros titulares livremente", "Exigir a exclusão de qualquer dado público sem análise", "Impedir que a empresa cumpra obrigações legais"],
    answer: 0,
    explanation: "A LGPD garante direitos como confirmação da existência de tratamento, acesso, correção, anonimização, portabilidade e exclusão de dados, respeitadas as bases legais e obrigações de retenção."
  },

  /* ---------------- HARDWARE E MANUTENÇÃO (NÍVEL COPESE) ---------------- */
  {
    id: "hw15", topic: "hardware", difficulty: "Fácil",
    question: "Qual componente armazena o firmware responsável pela inicialização do computador?",
    options: ["BIOS/UEFI", "Memória cache", "SSD", "Fonte de alimentação"],
    answer: 0,
    explanation: "A BIOS/UEFI é o firmware gravado na placa-mãe que inicializa o hardware e localiza o dispositivo de boot. A cache acelera a CPU, o SSD armazena arquivos e a fonte fornece energia."
  },
  {
    id: "hw16", topic: "hardware", difficulty: "Médio",
    question: "A principal diferença entre memória ROM e memória RAM é que a ROM:",
    options: ["É volátil e perde os dados ao desligar", "É não volátil e mantém o conteúdo sem energia", "Só existe em notebooks", "É mais rápida que a memória cache"],
    answer: 1,
    explanation: "A ROM é não volátil: mantém o conteúdo mesmo sem energia e costuma guardar o firmware. A RAM é volátil e perde os dados ao desligar, sendo usada como memória de trabalho."
  },
  {
    id: "hw17", topic: "hardware", difficulty: "Médio",
    question: "Quando o computador liga, não exibe imagem e emite bipes, esses bipes geralmente indicam:",
    options: ["Falha do sistema operacional", "Códigos de diagnóstico de hardware emitidos pelo POST", "Atualização do antivírus", "Excesso de arquivos na Lixeira"],
    answer: 1,
    explanation: "Os bipes fazem parte dos códigos de diagnóstico do POST. A quantidade e o padrão dos bipes variam conforme o fabricante da BIOS/UEFI e ajudam a identificar falhas como memória ou placa de vídeo."
  },
  {
    id: "hw18", topic: "hardware", difficulty: "Difícil",
    question: "O tipo de manutenção que substitui um componente antes da falha, com base no monitoramento de sua condição e vida útil, é a manutenção:",
    options: ["Corretiva", "Preventiva", "Preditiva", "Emergencial"],
    answer: 2,
    explanation: "A manutenção preditiva usa monitoramento e análise de dados (temperatura, vibração, desgaste) para prever falhas e intervir antes que ocorram. A preventiva é periódica e a corretiva ocorre após o defeito."
  },

  /* ---------------- WINDOWS E LINUX (NÍVEL COPESE) ---------------- */
  {
    id: "so14", topic: "so", difficulty: "Fácil",
    question: "No Windows, qual ferramenta é utilizada para gerenciar discos, partições e volumes?",
    options: ["Gerenciamento de Disco", "Bloco de Notas", "Paint", "Calculadora"],
    answer: 0,
    explanation: "O Gerenciamento de Disco permite criar, redimensionar, formatar e excluir partições e volumes, além de verificar o status dos discos. Os demais programas não têm essa função."
  },
  {
    id: "so15", topic: "so", difficulty: "Médio",
    question: "No Linux, o comando grep é utilizado para:",
    options: ["Buscar padrões de texto em arquivos ou na entrada padrão", "Renomear arquivos", "Criar usuários", "Montar partições"],
    answer: 0,
    explanation: "grep filtra linhas que correspondem a um padrão, por exemplo: grep erro arquivo.log. Renomear/mover usa mv, criar usuários usa useradd e montar partições usa mount."
  },
  {
    id: "so16", topic: "so", difficulty: "Médio",
    question: "No Windows, o UAC (Controle de Conta de Usuário) tem a função de:",
    options: ["Solicitar confirmação ou elevação de privilégios antes de ações administrativas", "Aumentar a memória RAM disponível", "Criar backups automáticos na nuvem", "Gerenciar as impressoras da rede"],
    answer: 0,
    explanation: "O UAC alerta e pede confirmação quando um programa tenta realizar alterações que exigem privilégios de administrador, reduzindo o impacto de softwares maliciosos."
  },
  {
    id: "so17", topic: "so", difficulty: "Difícil",
    question: "No Linux, qual comando exibe os processos em execução e o consumo de recursos em tempo real?",
    options: ["top", "ls", "cp", "chmod"],
    answer: 0,
    explanation: "top (ou htop, se instalado) mostra processos ativos, uso de CPU, memória e carga do sistema em tempo real. ls lista arquivos, cp copia e chmod altera permissões."
  },

  /* ---------------- REDES (NÍVEL COPESE) ---------------- */
  {
    id: "rd16", topic: "redes", difficulty: "Fácil",
    question: "Qual é a função do gateway padrão em uma rede?",
    options: ["Encaminhar o tráfego destinado a redes externas", "Atribuir nomes aos computadores", "Armazenar páginas web", "Converter arquivos em PDF"],
    answer: 0,
    explanation: "O gateway padrão é o endereço do roteador usado quando o destino não pertence à rede local. Ele encaminha os pacotes para outras redes, inclusive a internet."
  },
  {
    id: "rd17", topic: "redes", difficulty: "Médio",
    question: "Uma VPN (Virtual Private Network) serve para:",
    options: ["Criar um túnel criptografado sobre a internet, preservando a privacidade do tráfego", "Aumentar a velocidade do processador", "Substituir o antivírus", "Formatar o disco rígido"],
    answer: 0,
    explanation: "A VPN cria um túnel criptografado entre o dispositivo e o servidor VPN, protegendo os dados em trânsito e mascarando o IP de origem. Ela não substitui antivírus nem aumenta a CPU."
  },
  {
    id: "rd18", topic: "redes", difficulty: "Médio",
    question: "Um endereço IPv4 é composto por quantos bits?",
    options: ["16 bits", "32 bits", "64 bits", "128 bits"],
    answer: 1,
    explanation: "O IPv4 tem 32 bits, representados em quatro octetos (por exemplo, 192.168.0.1). O IPv6 usa 128 bits."
  },
  {
    id: "rd19", topic: "redes", difficulty: "Difícil",
    question: "A técnica NAT (Network Address Translation) permite:",
    options: ["Traduzir endereços IP privados em um endereço público para acesso à internet", "Criptografar todo o tráfego da rede", "Aumentar a largura de banda do link", "Criar VLANs automaticamente"],
    answer: 0,
    explanation: "O NAT traduz endereços privados da rede interna para um endereço público no roteador, permitindo que vários dispositivos compartilhem um único IP público. Criptografia e VLANs são conceitos distintos."
  },

  /* ---------------- APLICATIVOS DE ESCRITÓRIO (NÍVEL COPESE) ---------------- */
  {
    id: "ae15", topic: "escritorio", difficulty: "Fácil",
    question: "No Microsoft Excel, qual atalho salva a planilha?",
    options: ["Ctrl + B", "Ctrl + S", "Ctrl + P", "Ctrl + X"],
    answer: 1,
    explanation: "Ctrl + S salva o arquivo. Ctrl + B abre a busca (localizar), Ctrl + P imprime e Ctrl + X recorta o conteúdo selecionado."
  },
  {
    id: "ae16", topic: "escritorio", difficulty: "Médio",
    question: "No Excel, a função SE (IF) é utilizada para:",
    options: ["Retornar um valor conforme uma condição seja verdadeira ou falsa", "Somar intervalos", "Ordenar dados", "Inserir imagens"],
    answer: 0,
    explanation: "A função SE testa uma condição e retorna um valor se verdadeira e outro se falsa, por exemplo: =SE(A1>=7;\"Aprovado\";\"Reprovado\"). Somar é SOMA, ordenar é um recurso de classificação."
  },
  {
    id: "ae17", topic: "escritorio", difficulty: "Médio",
    question: "No Excel, uma Tabela Dinâmica serve para:",
    options: ["Resumir, organizar e analisar grandes volumes de dados", "Criar mala direta", "Compactar arquivos", "Alterar a senha da planilha"],
    answer: 0,
    explanation: "A Tabela Dinâmica (PivotTable) resume e cruza dados, permitindo agrupar, filtrar e calcular totais sem alterar a planilha original."
  },
  {
    id: "ae18", topic: "escritorio", difficulty: "Difícil",
    question: "No Excel, a função PROCV não consegue retornar valores que estejam à esquerda da coluna de busca porque:",
    options: ["Ela procura na primeira coluna do intervalo e retorna valores de colunas à direita", "O Excel não aceita números na busca", "A célula precisa estar mesclada", "Ela só funciona no LibreOffice"],
    answer: 0,
    explanation: "O PROCV busca o valor na primeira coluna do intervalo e retorna de uma coluna à direita. Para buscar à esquerda, usam-se ÍNDICE/CORRESP ou, em versões mais novas, PROCX (XLOOKUP)."
  },

  /* ---------------- INTERNET E CORREIO (NÍVEL COPESE) ---------------- */
  {
    id: "in14", topic: "internet", difficulty: "Fácil",
    question: "Em uma mensagem de e-mail, o campo Assunto serve para:",
    options: ["Resumir o conteúdo da mensagem", "Anexar arquivos", "Definir o destinatário principal", "Criptografar a mensagem"],
    answer: 0,
    explanation: "O Assunto resume o tema da mensagem e ajuda o destinatário a identificar e priorizar o e-mail. Destinatários ficam em Para/Cc/Cco e anexos em campo próprio."
  },
  {
    id: "in15", topic: "internet", difficulty: "Médio",
    question: "Um link encurtado recebido por mensagem deve ser tratado com cautela porque:",
    options: ["Pode ocultar o destino real e levar a sites maliciosos", "Sempre aumenta a velocidade da internet", "Impede o uso de antivírus", "Só funciona em computadores antigos"],
    answer: 0,
    explanation: "Encurtadores escondem a URL original, dificultando saber para onde o link leva. É importante verificar a procedência e, se possível, pré-visualizar o destino antes de clicar."
  },
  {
    id: "in16", topic: "internet", difficulty: "Médio",
    question: "Computação em nuvem (cloud computing) consiste em:",
    options: ["Usar recursos de TI (armazenamento, processamento, software) via internet sob demanda", "Guardar dados apenas em pen drives", "Um tipo de cabo de rede", "Um programa que só funciona offline"],
    answer: 0,
    explanation: "Na nuvem, recursos como armazenamento, servidores e aplicativos são fornecidos pela internet, com elasticidade e pagamento conforme o uso (ou planos gratuitos)."
  },
  {
    id: "in17", topic: "internet", difficulty: "Difícil",
    question: "Ao acessar um site com HTTPS e ver o cadeado no navegador, isso indica que:",
    options: ["A conexão entre navegador e servidor é criptografada", "O site é necessariamente confiável e livre de golpes", "O site não utiliza cookies", "Todo o conteúdo do site é verdadeiro"],
    answer: 0,
    explanation: "O HTTPS garante criptografia e integridade da conexão, mas não atesta a idoneidade do site. Um site malicioso também pode usar HTTPS; é preciso avaliar o domínio e o contexto."
  },

  /* ---------------- SEGURANÇA DA INFORMAÇÃO (NÍVEL COPESE) ---------------- */
  {
    id: "sg14", topic: "seguranca", difficulty: "Fácil",
    question: "Qual é a finalidade de um backup?",
    options: ["Recuperar dados em caso de perda, falha ou ataque", "Aumentar a velocidade do computador", "Instalar programas automaticamente", "Bloquear anúncios na internet"],
    answer: 0,
    explanation: "O backup cria cópias de segurança para permitir a recuperação dos dados após exclusão acidental, falha de hardware, ransomware ou desastre. Deve ser testado e mantido atualizado."
  },
  {
    id: "sg15", topic: "seguranca", difficulty: "Médio",
    question: "Um keylogger é um tipo de software que:",
    options: ["Registra as teclas digitadas para capturar senhas e dados", "Cria backups automáticos", "Filtra o tráfego da rede", "Traduz nomes de domínio"],
    answer: 0,
    explanation: "O keylogger monitora e registra o que é digitado, podendo roubar senhas e informações sensíveis. Antivírus, atualizações e cautela com programas desconhecidos ajudam a preveni-lo."
  },
  {
    id: "sg16", topic: "seguranca", difficulty: "Médio",
    question: "Qual é a recomendação adequada para o uso de senhas?",
    options: ["Usar senhas longas, únicas por serviço e combinar com autenticação em dois fatores", "Usar a mesma senha em todos os serviços", "Usar apenas o primeiro nome", "Compartilhar senhas por e-mail com colegas"],
    answer: 0,
    explanation: "Senhas longas e exclusivas reduzem o impacto de vazamentos, e o 2FA adiciona uma camada extra. Reutilizar ou compartilhar senhas amplia os riscos."
  },
  {
    id: "sg17", topic: "seguranca", difficulty: "Difícil",
    question: "A assinatura digital de um documento tem como objetivo garantir:",
    options: ["Autenticidade do autor e integridade do conteúdo", "Que o documento é válido em qualquer país automaticamente", "A compactação do arquivo", "O aumento da velocidade de download"],
    answer: 0,
    explanation: "A assinatura digital usa criptografia assimétrica e funções de hash para comprovar quem assinou e se o conteúdo foi alterado. Aspectos legais variam conforme a legislação e o certificado utilizado."
  },

  /* ---------------- BANCO DE DADOS E PROGRAMAÇÃO (NÍVEL COPESE) ---------------- */
  {
    id: "bd17", topic: "bd-prog", difficulty: "Fácil",
    question: "Em SQL, qual comando cria uma nova tabela?",
    options: ["CREATE TABLE", "INSERT INTO", "SELECT", "UPDATE"],
    answer: 0,
    explanation: "CREATE TABLE define uma nova tabela com suas colunas e tipos. INSERT insere dados, SELECT consulta e UPDATE atualiza registros."
  },
  {
    id: "bd18", topic: "bd-prog", difficulty: "Médio",
    question: "Em SQL, a palavra-chave DISTINCT é utilizada para:",
    options: ["Remover registros duplicados do resultado", "Ordenar os registros", "Agrupar por data", "Criar índices"],
    answer: 0,
    explanation: "SELECT DISTINCT retorna apenas valores únicos, eliminando linhas repetidas do resultado. Ordenação é feita com ORDER BY e agrupamento com GROUP BY."
  },
  {
    id: "bd19", topic: "bd-prog", difficulty: "Médio",
    question: "Uma linguagem de programação de alto nível caracteriza-se por:",
    options: ["Ser mais próxima da linguagem humana e independente dos detalhes do hardware", "Ser escrita apenas em código binário", "Ser um tipo de banco de dados", "Ser um protocolo de rede"],
    answer: 0,
    explanation: "Linguagens de alto nível (Python, Java, JavaScript) são mais legíveis e abstraem o hardware, sendo traduzidas por compiladores ou interpretadores. Linguagem de máquina é binária e de baixo nível."
  },
  {
    id: "bd20", topic: "bd-prog", difficulty: "Difícil",
    question: "Em SQL, qual cláusula permite filtrar resultados de grupos após o uso de GROUP BY?",
    options: ["WHERE", "HAVING", "ORDER BY", "LIMIT"],
    answer: 1,
    explanation: "O WHERE filtra linhas antes do agrupamento; o HAVING filtra os grupos após o GROUP BY, podendo usar funções de agregação, como HAVING COUNT(*) > 5."
  },

  /* ---------------- INTELIGÊNCIA ARTIFICIAL (NÍVEL COPESE) ---------------- */
  {
    id: "ia14", topic: "ia", difficulty: "Fácil",
    question: "Um chatbot é:",
    options: ["Um programa que conversa com o usuário, muitas vezes usando IA", "Um tipo de hardware de rede", "Um banco de dados relacional", "Um antivírus"],
    answer: 0,
    explanation: "Chatbots simulam conversas com o usuário para tirar dúvidas, atender e automatizar tarefas. Podem usar regras simples ou modelos de IA generativa."
  },
  {
    id: "ia15", topic: "ia", difficulty: "Médio",
    question: "No contexto de IA, viés (bias) é:",
    options: ["A tendência do modelo a reproduzir distorções presentes nos dados de treinamento", "Um erro de digitação no prompt", "Um tipo de criptografia", "Uma falha de energia"],
    answer: 0,
    explanation: "Se os dados de treino contêm preconceitos ou desbalanceamentos, o modelo pode reproduzi-los, gerando resultados injustos. Por isso são necessários curadoria de dados e monitoramento."
  },
  {
    id: "ia16", topic: "ia", difficulty: "Médio",
    question: "O aprendizado de máquina não supervisionado caracteriza-se por:",
    options: ["Treinar com dados sem rótulos, buscando padrões e agrupamentos", "Treinar apenas com respostas prontas", "Ser um tipo de senha", "Uma técnica de backup"],
    answer: 0,
    explanation: "No aprendizado não supervisionado não há saída esperada; o algoritmo busca estruturas e padrões nos dados, como agrupamentos (clusters) e redução de dimensionalidade."
  },
  {
    id: "ia17", topic: "ia", difficulty: "Difícil",
    question: "Em machine learning, overfitting ocorre quando o modelo:",
    options: ["Se ajusta demais aos dados de treino e tem baixo desempenho em dados novos", "Usa pouca memória durante o treino", "Não aprende nenhum padrão", "É mais rápido que o esperado"],
    answer: 0,
    explanation: "No overfitting, o modelo memoriza particularidades do treino e perde capacidade de generalização. Técnicas como validação cruzada, regularização e mais dados ajudam a mitigar."
  },

  /* ---------------- SUPORTE, ATENDIMENTO E LGPD (NÍVEL COPESE) ---------------- */
  {
    id: "sp16", topic: "suporte", difficulty: "Fácil",
    question: "Qual canal é geralmente utilizado para registrar e acompanhar solicitações de suporte?",
    options: ["Sistema de tickets/chamados", "Fórum público de discussões", "Redes sociais pessoais", "Painéis de anúncios"],
    answer: 0,
    explanation: "O sistema de tickets registra a solicitação, o histórico e o status, garantindo rastreabilidade e cumprimento de prazos. Redes sociais e fóruns não são canais formais de atendimento."
  },
  {
    id: "sp17", topic: "suporte", difficulty: "Médio",
    question: "Em gestão de TI, um KPI é:",
    options: ["Um indicador-chave de desempenho", "Um tipo de firewall", "Uma linguagem de programação", "Um modelo de banco de dados"],
    answer: 0,
    explanation: "KPI (Key Performance Indicator) é um indicador usado para medir o desempenho de processos e serviços, como tempo médio de atendimento e taxa de resolução no primeiro contato."
  },
  {
    id: "sp18", topic: "suporte", difficulty: "Médio",
    question: "Segundo a LGPD, o operador é:",
    options: ["Quem realiza o tratamento de dados em nome do controlador", "O titular dos dados pessoais", "A autoridade nacional de proteção de dados", "O usuário final do sistema"],
    answer: 0,
    explanation: "O operador trata dados pessoais em nome do controlador e conforme suas instruções. O controlador decide sobre o tratamento, o titular é a pessoa a quem os dados se referem e a ANPD fiscaliza."
  },
  {
    id: "sp19", topic: "suporte", difficulty: "Difícil",
    question: "No ITIL, qual é a principal diferença entre incidente e requisição de serviço?",
    options: ["Incidente é uma interrupção ou degradação não planejada; requisição é um pedido comum de serviço", "São exatamente sinônimos", "Requisição é sempre uma falha grave", "Incidente é apenas um elogio do usuário"],
    answer: 0,
    explanation: "Incidente interrompe ou degrada um serviço e deve ser restaurado o quanto antes. Requisição de serviço é um pedido padronizado do usuário, como acesso, instalação ou informação, tratado por fluxo próprio."
  },

  /* ---------------- ESTILO COPESE (PEGADINHAS E CASOS PRÁTICOS) ---------------- */
  {
    id: "hw19", topic: "hardware", difficulty: "Médio",
    question: "Qual das alternativas abaixo apresenta uma informação INCORRETA sobre a memória RAM?",
    options: ["É uma memória volátil, pois perde o conteúdo ao desligar o computador", "Armazena temporariamente os dados e programas em execução", "Mantém os dados gravados mesmo após a interrupção da energia elétrica", "Quanto maior sua capacidade, mais programas podem ficar abertos simultaneamente, em geral"],
    answer: 2,
    explanation: "Pegadinha clássica: a RAM é volátil e perde os dados sem energia. Quem mantém dados desligado é o armazenamento não volátil (HD, SSD, ROM). As demais alternativas são verdadeiras, mas o comando pede a INCORRETA."
  },
  {
    id: "hw20", topic: "hardware", difficulty: "Médio",
    question: "Sobre SSD e HD, assinale a alternativa correta.",
    options: ["O HD utiliza memória flash e não possui partes móveis", "O SSD utiliza discos magnéticos giratórios, por isso é mais lento", "O SSD utiliza memória flash, não possui partes móveis e costuma ser mais rápido que o HD", "O SSD é volátil e precisa de energia para manter os dados"],
    answer: 2,
    explanation: "O SSD usa memória flash, sem partes móveis: mais rápido, resistente e econômico. O HD usa discos magnéticos e cabeças de leitura/escrita. A banca troca as características dos dois."
  },
  {
    id: "hw21", topic: "hardware", difficulty: "Difícil",
    question: "Sobre RAID, assinale a alternativa INCORRETA.",
    options: ["RAID 0 distribui os dados entre discos (striping) para melhorar o desempenho", "RAID 1 espelha os dados, oferecendo redundância", "RAID 0 oferece redundância e protege os dados em caso de falha de um disco", "RAID 5 utiliza paridade para permitir recuperação diante da falha de um disco"],
    answer: 2,
    explanation: "RAID 0 NÃO tem redundância: se um disco falhar, os dados podem ser perdidos. RAID 1 espelha e RAID 5 usa paridade. O comando pede a INCORRETA."
  },
  {
    id: "so18", topic: "so", difficulty: "Médio",
    question: "No Linux, o comando chmod destina-se a:",
    options: ["Alterar o proprietário de arquivos e diretórios", "Alterar as permissões de leitura, escrita e execução", "Listar os arquivos do diretório atual", "Encerrar um processo em execução"],
    answer: 1,
    explanation: "chmod (change mode) altera permissões (rwx). Quem altera o proprietário é o chown; listar é ls; encerrar processo é kill. A banca troca chmod por chown."
  },
  {
    id: "so19", topic: "so", difficulty: "Médio",
    question: "No Windows 10/11, qual atalho abre diretamente o Gerenciador de Tarefas?",
    options: ["Ctrl + Alt + Del", "Ctrl + Shift + Esc", "Win + R", "Alt + F4"],
    answer: 1,
    explanation: "Ctrl + Shift + Esc abre direto o Gerenciador de Tarefas. Ctrl + Alt + Del abre a tela de segurança; Win + R abre o Executar; Alt + F4 fecha a janela ativa."
  },
  {
    id: "so20", topic: "so", difficulty: "Médio",
    question: "Assinale a alternativa correta sobre o princípio do menor privilégio.",
    options: ["Todos os usuários devem possuir perfil de administrador para agilizar o suporte", "Cada usuário deve receber apenas as permissões necessárias às suas funções", "As senhas devem ser compartilhadas entre a equipe de TI", "O princípio se aplica apenas a servidores, nunca a estações de trabalho"],
    answer: 1,
    explanation: "O menor privilégio limita cada usuário ao necessário para sua função, reduzindo riscos. Dar administrador a todos e compartilhar senhas são más práticas e aparecem como distratores."
  },
  {
    id: "rd20", topic: "redes", difficulty: "Médio",
    question: "Qual protocolo da camada de transporte é orientado à conexão e oferece entrega confiável?",
    options: ["UDP", "TCP", "IP", "ICMP"],
    answer: 1,
    explanation: "TCP é orientado à conexão (handshake) e confiável. UDP não tem conexão nem garantia; IP é da camada de rede; ICMP é usado para diagnóstico."
  },
  {
    id: "rd21", topic: "redes", difficulty: "Médio",
    question: "Sobre o modelo OSI, assinale a alternativa correta.",
    options: ["Possui 4 camadas, assim como o TCP/IP", "A camada de transporte é responsável pelo roteamento entre redes", "Possui 7 camadas, sendo a camada de rede responsável pelo endereçamento lógico e pelo roteamento", "A camada física cuida da apresentação dos dados ao usuário"],
    answer: 2,
    explanation: "O OSI tem 7 camadas; a camada de rede cuida do endereçamento lógico (IP) e do roteamento. O TCP/IP tem 4 camadas. A banca mistura OSI e TCP/IP e troca as funções das camadas."
  },
  {
    id: "rd22", topic: "redes", difficulty: "Médio",
    question: "Um estagiário precisa configurar o recebimento de e-mails mantendo as mensagens sincronizadas entre o computador e o celular. Qual protocolo deve utilizar?",
    options: ["POP3", "IMAP", "SMTP", "HTTP"],
    answer: 1,
    explanation: "IMAP mantém as mensagens no servidor e sincroniza entre dispositivos. POP3 baixa as mensagens; SMTP é para envio; HTTP é para páginas web."
  },
  {
    id: "ae19", topic: "escritorio", difficulty: "Médio",
    question: "No Excel, a fórmula =$A$1+B1 contém, respectivamente, referências:",
    options: ["relativa e absoluta", "absoluta e relativa", "absoluta e mista", "mista e relativa"],
    answer: 1,
    explanation: "$A$1 é absoluta (fixa coluna e linha); B1 é relativa (muda ao copiar). As mistas são $A1 ou A$1, que fixam apenas uma parte."
  },
  {
    id: "ae20", topic: "escritorio", difficulty: "Fácil",
    question: "No LibreOffice, qual aplicativo corresponde ao Microsoft Excel e qual extensão padrão de planilha utiliza?",
    options: ["Writer, .odt", "Impress, .odp", "Calc, .ods", "Base, .odb"],
    answer: 2,
    explanation: "Calc equivale ao Excel e usa .ods (Open Document Spreadsheet). Writer = Word (.odt); Impress = PowerPoint (.odp); Base = Access (.odb)."
  },
  {
    id: "ae21", topic: "escritorio", difficulty: "Difícil",
    question: "Sobre a função PROCV no Excel, assinale a alternativa INCORRETA.",
    options: ["Procura um valor na primeira coluna de um intervalo", "Pode retornar o dado de uma coluna especificada da mesma linha", "Só funciona para buscar valores na horizontal, em linhas", "O argumento de correspondência exata pode ser indicado por FALSO ou 0"],
    answer: 2,
    explanation: "PROCV é busca vertical (coluna); a busca horizontal é feita por PROCH. O comando pede a INCORRETA, então a alternativa que descreve busca horizontal é o gabarito."
  },
  {
    id: "in18", topic: "internet", difficulty: "Fácil",
    question: "O cadeado exibido ao lado do endereço HTTPS indica que:",
    options: ["o site foi auditado e é confiável", "a conexão entre o navegador e o servidor é criptografada", "o site não pode conter golpes", "o computador está livre de vírus"],
    answer: 1,
    explanation: "HTTPS usa TLS e criptografa a conexão. O cadeado não atesta a idoneidade do site nem indica que o computador está livre de malware. Pegadinha recorrente."
  },
  {
    id: "in19", topic: "internet", difficulty: "Fácil",
    question: "Ao enviar um e-mail, qual campo oculta os endereços dos destinatários entre si?",
    options: ["Para", "Cc", "Cco", "Assunto"],
    answer: 2,
    explanation: "Cco (cópia oculta / BCC) oculta os destinatários entre si. Cc mostra a todos quem foi copiado; Para é o destinatário principal; Assunto é o título da mensagem."
  },
  {
    id: "in20", topic: "internet", difficulty: "Médio",
    question: "Assinale a alternativa que apresenta, respectivamente, um exemplo de navegador e um de mecanismo de busca.",
    options: ["Google e Chrome", "Firefox e Google", "Bing e Edge", "Chrome e Firefox"],
    answer: 1,
    explanation: "Firefox é navegador e Google é mecanismo de busca. Chrome e Firefox são navegadores; Bing é buscador e Edge é navegador; a banca inverte os conceitos."
  },
  {
    id: "sg18", topic: "seguranca", difficulty: "Médio",
    question: "Qual tipo de malware se autorreplica pela rede sem precisar de um arquivo hospedeiro?",
    options: ["Vírus", "Worm", "Trojan", "Spyware"],
    answer: 1,
    explanation: "O worm se autorreplica pela rede sem hospedeiro. O vírus depende de um arquivo/programa; o trojan se disfarça de legítimo; o spyware espiona o usuário."
  },
  {
    id: "sg19", topic: "seguranca", difficulty: "Médio",
    question: "Sobre criptografia, assinale a alternativa correta.",
    options: ["Na criptografia simétrica, a mesma chave é usada para cifrar e decifrar", "Na criptografia assimétrica, usa-se uma única chave secreta compartilhada", "O hash permite recuperar o conteúdo original por meio de uma chave privada", "A assinatura digital garante confidencialidade, mas não autenticidade"],
    answer: 0,
    explanation: "Simétrica usa uma única chave; assimétrica usa par público/privado; hash é irreversível; assinatura digital garante autenticidade e integridade. A banca troca simétrica por assimétrica."
  },
  {
    id: "sg20", topic: "seguranca", difficulty: "Médio",
    question: "Uma organização mantém 3 cópias dos dados, em 2 mídias diferentes, com 1 cópia fora do local. Essa prática corresponde à regra de backup:",
    options: ["2-2-2", "3-2-1", "1-2-3", "5-3-1"],
    answer: 1,
    explanation: "A regra 3-2-1 recomenda 3 cópias, em 2 mídias diferentes, com 1 cópia offsite. A banca costuma inverter os números para confundir."
  },
  {
    id: "bd21", topic: "bd-prog", difficulty: "Médio",
    question: "Qual comando SQL apaga completamente uma tabela, incluindo sua estrutura?",
    options: ["DELETE FROM tabela;", "TRUNCATE TABLE tabela;", "DROP TABLE tabela;", "UPDATE tabela SET ...;"],
    answer: 2,
    explanation: "DROP TABLE remove a tabela e sua estrutura. DELETE remove linhas (aceita WHERE); TRUNCATE esvazia a tabela mantendo a estrutura; UPDATE altera registros."
  },
  {
    id: "bd22", topic: "bd-prog", difficulty: "Médio",
    question: "Em SQL, qual cláusula filtra grupos após o uso do GROUP BY?",
    options: ["WHERE", "HAVING", "ORDER BY", "JOIN"],
    answer: 1,
    explanation: "HAVING filtra grupos depois do GROUP BY. WHERE filtra linhas antes do agrupamento; ORDER BY ordena; JOIN combina tabelas."
  },
  {
    id: "bd23", topic: "bd-prog", difficulty: "Médio",
    question: "Sobre chaves em bancos de dados relacionais, assinale a alternativa correta.",
    options: ["A chave primária pode conter valores nulos e duplicados", "A chave estrangeira referencia a chave primária de outra tabela, garantindo integridade referencial", "Uma tabela não pode ter chave primária composta", "A chave estrangeira impede qualquer relacionamento entre tabelas"],
    answer: 1,
    explanation: "A chave estrangeira referencia a primária de outra tabela e garante integridade referencial. A primária é única e não nula; pode ser composta (várias colunas)."
  },
  {
    id: "ia18", topic: "ia", difficulty: "Fácil",
    question: "Quando um modelo de IA gera uma resposta plausível, mas incorreta, ocorre:",
    options: ["overfitting", "alucinação", "backup", "criptografia"],
    answer: 1,
    explanation: "Alucinação é a resposta plausível porém falsa ou imprecisa. Overfitting é o modelo decorar o treino e generalizar mal; backup e criptografia são conceitos de outra área."
  },
  {
    id: "ia19", topic: "ia", difficulty: "Médio",
    question: "No aprendizado supervisionado, os dados de treinamento:",
    options: ["não possuem rótulos", "possuem entrada e saída esperada (rótulos)", "são usados apenas para recompensar um agente", "dispensam avaliação de desempenho"],
    answer: 1,
    explanation: "No supervisionado, cada exemplo tem entrada e saída esperada (rótulo). Sem rótulos é não supervisionado; recompensas caracterizam aprendizado por reforço."
  },
  {
    id: "ia20", topic: "ia", difficulty: "Médio",
    question: "Assinale a alternativa correta sobre o uso ético de IA generativa no serviço público.",
    options: ["Pode-se inserir qualquer dado pessoal em ferramentas públicas, pois a resposta é automática", "As respostas devem ser revisadas por um responsável humano antes de serem utilizadas", "A IA substitui integralmente a responsabilidade do servidor", "Não há necessidade de observar a LGPD ao usar IA"],
    answer: 1,
    explanation: "O uso responsável exige revisão humana, proteção de dados (LGPD) e responsabilidade da instituição. Inserir dados pessoais sem base legal e delegar a decisão à IA são distratores."
  },
  {
    id: "sp20", topic: "suporte", difficulty: "Médio",
    question: "No ITIL, um pedido de instalação de software feito por um usuário é classificado como:",
    options: ["incidente", "requisição de serviço", "problema", "mudança emergencial"],
    answer: 1,
    explanation: "Pedido padrão do usuário (instalação, acesso, informação) é requisição de serviço. Incidente é interrupção/degradação; problema é a causa dos incidentes."
  },
  {
    id: "sp21", topic: "suporte", difficulty: "Médio",
    question: "Segundo a LGPD, quem decide sobre as finalidades e os meios do tratamento de dados pessoais?",
    options: ["O titular", "O operador", "O controlador", "A ANPD"],
    answer: 2,
    explanation: "O controlador decide sobre finalidades e meios do tratamento. O operador trata em nome do controlador; o titular é a pessoa a quem os dados se referem; a ANPD fiscaliza."
  },
  {
    id: "sp22", topic: "suporte", difficulty: "Fácil",
    question: "Qual é uma boa prática no atendimento de suporte ao usuário?",
    options: ["Registrar o chamado no sistema de tickets, coletando informações e registrando a solicitação", "Reiniciar o computador do usuário sem avisar", "Compartilhar a senha do usuário com toda a equipe", "Encerrar o atendimento sem registrar o que foi feito"],
    answer: 0,
    explanation: "Registrar o chamado garante rastreabilidade, histórico e cumprimento de prazos. As demais alternativas violam boas práticas de atendimento e segurança."
  },

  /* ---------------- LÍNGUA PORTUGUESA: LEITURA E INTERPRETAÇÃO ---------------- */
  {
    id: "ptl1", topic: "pt-leitura", difficulty: "Fácil",
    question: "A diferença entre compreensão e interpretação de um texto está em que:",
    options: ["compreender é extrair o que está no texto; interpretar é construir sentidos a partir de informações explícitas e implícitas, sem fugir das pistas textuais", "compreender é inventar sentidos; interpretar é copiar o texto", "ambas se limitam a localizar palavras soltas", "interpretar dispensa o texto e depende apenas da opinião do leitor"],
    answer: 0,
    explanation: "Compreensão localiza e decifra informações; interpretação vai além, construindo sentidos a partir das pistas do texto e do contexto. Interpretar não é inventar: é preciso respeitar o que o texto autoriza."
  },
  {
    id: "ptl2", topic: "pt-leitura", difficulty: "Médio",
    question: "Leia o trecho: 'Chovia forte naquela noite. João olhou para o guarda-chuva esquecido no canto e sorriu.' Qual inferência é compatível com o texto?",
    options: ["João ficou preocupado porque não tinha guarda-chuva", "O guarda-chuva poderia ser útil por causa da chuva", "João não percebeu que estava chovendo", "Chovia pouco e por isso João sorriu"],
    answer: 1,
    explanation: "A chuva forte e o guarda-chuva esquecido permitem inferir que ele poderia ser útil. O texto não diz que João não tinha guarda-chuva (ele estava no canto), nem que não percebeu a chuva."
  },
  {
    id: "ptl3", topic: "pt-leitura", difficulty: "Médio",
    question: "A finalidade principal de uma bula de medicamento é:",
    options: ["narrar uma história de superação", "orientar o uso seguro e correto do medicamento", "convencer o leitor a comprar o produto por meio da emoção", "divulgar a opinião pessoal do autor sobre saúde"],
    answer: 1,
    explanation: "A bula tem função orientadora/instrucional: informar composição, indicações, posologia, contraindicações e cuidados. Não confunda finalidade (para que serve) com assunto (sobre o que fala)."
  },
  {
    id: "ptl4", topic: "pt-leitura", difficulty: "Médio",
    question: "Uma informação explícita, em um texto, é aquela que:",
    options: ["está claramente declarada na superfície textual", "precisa ser deduzida de pistas do texto", "depende apenas do conhecimento prévio do leitor", "nunca aparece escrita no texto"],
    answer: 0,
    explanation: "Informação explícita está declarada; informação implícita precisa ser inferida a partir de marcas textuais (conectivos, escolhas lexicais, contexto). A banca costuma trocar as duas."
  },
  {
    id: "ptl5", topic: "pt-leitura", difficulty: "Difícil",
    question: "Considere o enunciado: 'Embora estivesse frio, Pedro foi à praia.' Pode-se inferir do texto que:",
    options: ["Pedro não foi à praia", "fazer frio e ir à praia podiam ser vistos como situações contrárias", "a praia estava fechada", "Pedro sentiu calor"],
    answer: 1,
    explanation: "O conectivo 'embora' marca concessão: indica fato que poderia impedir a ação principal, mas não impede. O texto afirma que Pedro foi à praia, apesar do frio. Nada diz sobre a praia estar fechada ou sobre calor."
  },
  {
    id: "ptl6", topic: "pt-leitura", difficulty: "Médio",
    question: "O tema de um texto corresponde:",
    options: ["à ideia central sobre a qual o texto se desenvolve", "à primeira palavra do texto", "à opinião pessoal do leitor", "aos exemplos isolados usados no texto"],
    answer: 0,
    explanation: "Tema é o assunto/ideia central. Não confundir com título (que pode ser metafórico) nem com tese (ponto de vista defendido em textos argumentativos)."
  },

  /* ---------------- LÍNGUA PORTUGUESA: GÊNEROS E ORGANIZAÇÃO TEXTUAL ---------------- */
  {
    id: "ptg1", topic: "pt-generos", difficulty: "Fácil",
    question: "O gênero textual cuja finalidade predominante é instruir o leitor sobre como realizar uma tarefa, com verbos no imperativo e sequência de passos, é:",
    options: ["a receita culinária ou o manual de instruções", "a crônica humorística", "o poema lírico", "a reportagem investigativa"],
    answer: 0,
    explanation: "Gêneros instrucionais (receita, manual, bula, tutorial) apresentam organização sequencial e verbos no imperativo. A finalidade é orientar a execução de uma tarefa."
  },
  {
    id: "ptg2", topic: "pt-generos", difficulty: "Médio",
    question: "A notícia e a reportagem diferem, entre outros aspectos, porque:",
    options: ["a notícia é sempre ficcional; a reportagem é sempre em verso", "a notícia costuma ser mais breve e centrada no fato, enquanto a reportagem aprofunda o tema com contextualização, dados e fontes", "ambas dispensam a função informativa", "a reportagem nunca apresenta opinião ou fontes"],
    answer: 1,
    explanation: "Notícia: relato factual, objetivo e conciso, geralmente respondendo o quê, quem, quando, onde, como e por quê. Reportagem: aprofundamento, contexto, dados, entrevistas e, às vezes, análise."
  },
  {
    id: "ptg3", topic: "pt-generos", difficulty: "Médio",
    question: "Um texto dissertativo-argumentativo caracteriza-se por:",
    options: ["narrar uma sequência de acontecimentos com personagens e tempo", "defender um ponto de vista com argumentos, organizado em tese, desenvolvimento e conclusão", "descrever apenas características físicas de um objeto", "listar passos para executar uma tarefa"],
    answer: 1,
    explanation: "O dissertativo-argumentativo defende uma tese com argumentos e chega a uma conclusão. Narrar fatos é do tipo narrativo; caracterizar é do descritivo; ensinar procedimentos é do instrucional."
  },
  {
    id: "ptg4", topic: "pt-generos", difficulty: "Médio",
    question: "A coerência textual diz respeito:",
    options: ["apenas à correção ortográfica das palavras", "ao uso de conectivos na superfície do texto", "ao sentido global do texto, à relação lógica entre as ideias e à ausência de contradições", "à quantidade de parágrafos"],
    answer: 2,
    explanation: "Coerência é a lógica global do texto (ideias que se relacionam e não se contradizem). Coesão é a articulação na superfície (conectivos, pronomes, repetição, substituição). A banca troca as duas."
  },
  {
    id: "ptg5", topic: "pt-generos", difficulty: "Médio",
    question: "A sequência de acontecimentos de uma narração, com situação inicial, complicação, clímax e desfecho, é chamada de:",
    options: ["enredo", "tese", "argumento", "descrição"],
    answer: 0,
    explanation: "Enredo é a trama narrada, com seus conflitos e desfecho. Tese e argumento pertencem ao texto argumentativo; descrição caracteriza seres, objetos ou cenários."
  },
  {
    id: "ptg6", topic: "pt-generos", difficulty: "Difícil",
    question: "Sobre a organização de um texto argumentativo, assinale a alternativa correta.",
    options: ["A tese é sempre a conclusão e não pode aparecer no início", "Os argumentos devem ser organizados de modo a sustentar a tese, com progressão e relação lógica entre as partes", "A conclusão deve introduzir um assunto totalmente novo, sem relação com a tese", "A coerência é dispensável desde que haja conectivos"],
    answer: 1,
    explanation: "Os argumentos sustentam a tese e o texto precisa progredir de forma lógica. A tese pode aparecer no início ou no fim; a conclusão deve retomar a tese, sem trazer assunto desconectado; conectivos não substituem coerência."
  },

  /* ---------------- LÍNGUA PORTUGUESA: COESÃO E RELAÇÕES DE SENTIDO ---------------- */
  {
    id: "ptc1", topic: "pt-coesao", difficulty: "Fácil",
    question: "Em 'Maria comprou um livro. Ela adora ler.', o pronome 'Ela' retoma:",
    options: ["o livro", "Maria", "a leitura", "a compra"],
    answer: 1,
    explanation: "O pronome 'Ela' faz referência anafórica a Maria, termo já mencionado. A referenciação por pronomes evita repetições e garante a coesão do texto."
  },
  {
    id: "ptc2", topic: "pt-coesao", difficulty: "Médio",
    question: "No período 'Estudou muito, portanto foi aprovado', o conectivo 'portanto' estabelece relação de:",
    options: ["causa", "conclusão", "oposição", "condição"],
    answer: 1,
    explanation: "'Portanto' é conectivo conclusivo: apresenta uma conclusão em relação à ideia anterior. Causa seria 'porque'; oposição seria 'mas'; condição seria 'se'."
  },
  {
    id: "ptc3", topic: "pt-coesao", difficulty: "Médio",
    question: "Em 'Embora estivesse cansado, terminou o trabalho', o conectivo 'embora' introduz ideia de:",
    options: ["concessão", "causa", "finalidade", "conclusão"],
    answer: 0,
    explanation: "'Embora' marca concessão: um fato que poderia impedir a ação principal, mas não impede. É uma das relações mais cobradas em provas."
  },
  {
    id: "ptc4", topic: "pt-coesao", difficulty: "Médio",
    question: "Leia: 'O time jogou mal. Consequentemente, perdeu a partida.' O conectivo 'consequentemente' indica:",
    options: ["oposição", "consequência", "alternância", "explicação"],
    answer: 1,
    explanation: "'Consequentemente' e 'por isso' indicam consequência do que foi dito antes. Oposição seria 'mas'; alternância seria 'ou'; explicação seria 'pois'."
  },
  {
    id: "ptc5", topic: "pt-coesao", difficulty: "Médio",
    question: "Assinale a alternativa em que o conectivo foi empregado com valor de CAUSA.",
    options: ["Saiu cedo, mas chegou atrasado.", "Como choveu forte, as aulas foram suspensas.", "Se estudar, será aprovado.", "Apesar do frio, saiu de casa."],
    answer: 1,
    explanation: "Em 'Como choveu forte, as aulas foram suspensas', 'como' tem valor causal (porque choveu forte). 'Mas' e 'apesar' indicam oposição/concessão; 'se' indica condição."
  },
  {
    id: "ptc6", topic: "pt-coesao", difficulty: "Difícil",
    question: "Em 'João disse a Pedro que seu carro estava sujo', há ambiguidade no pronome 'seu', pois:",
    options: ["não está claro se o carro é de João ou de Pedro", "o pronome não existe em português", "o verbo não aceita complemento", "a frase não tem sujeito"],
    answer: 0,
    explanation: "O possessivo 'seu' pode remeter tanto a João quanto a Pedro, gerando ambiguidade. É um problema de coesão/referenciação, que uma reescrita pode resolver (ex.: o carro de Pedro)."
  },

  /* ---------------- LÍNGUA PORTUGUESA: RECURSOS LINGUÍSTICOS ---------------- */
  {
    id: "ptr1", topic: "pt-recursos", difficulty: "Médio",
    question: "Em 'Não posso deixar de dizer que você está errado', a expressão 'não posso deixar de' produz o sentido de:",
    options: ["negar que você esteja errado", "reforçar o dever de dizer que você está errado", "indicar dúvida", "expressar concessão"],
    answer: 1,
    explanation: "A dupla negação 'não... deixar de' não anula a afirmação: equivale a 'tenho de dizer', reforçando a obrigação de dizer. A banca explora o sentido resultante da combinação de negativas."
  },
  {
    id: "ptr2", topic: "pt-recursos", difficulty: "Médio",
    question: "Em 'O menino que correu ganhou a prova', o vocábulo 'que' retoma:",
    options: ["a prova", "o menino", "correu", "ganhou"],
    answer: 1,
    explanation: "'Que' é pronome relativo e retoma o antecedente 'o menino' (o menino correu / o menino ganhou a prova). Nem todo 'que' é pronome relativo: também pode ser conjunção."
  },
  {
    id: "ptr3", topic: "pt-recursos", difficulty: "Médio",
    question: "Em 'O professor, que era exigente, aprovou todos', as vírgulas indicam que a oração 'que era exigente':",
    options: ["restringe o sentido, indicando que só o professor exigente aprovou", "explica/acrescenta informação sobre o professor, sendo uma oração adjetiva explicativa", "enumera vários professores", "é um vocativo"],
    answer: 1,
    explanation: "Com vírgulas, a oração adjetiva é explicativa (acrescenta informação). Sem vírgulas, 'O professor que era exigente aprovou todos' seria restritiva, limitando o antecedente. A pontuação muda o sentido."
  },
  {
    id: "ptr4", topic: "pt-recursos", difficulty: "Médio",
    question: "Em 'Farei o relatório amanhã', a forma verbal 'farei' expressa:",
    options: ["ação concluída no passado", "ação futura em relação ao momento da fala", "ação habitual no presente", "hipótese irreal no passado"],
    answer: 1,
    explanation: "'Farei' é futuro do presente do indicativo, indicando ação posterior ao momento da fala. 'Ação habitual' seria presente; 'concluída no passado' seria pretérito perfeito."
  },
  {
    id: "ptr5", topic: "pt-recursos", difficulty: "Médio",
    question: "No período 'Choveu muito; as ruas ficaram alagadas.', o ponto e vírgula foi usado para:",
    options: ["separar apenas itens de uma enumeração", "separar orações relacionadas, marcando pausa intermediária e ligação de sentido", "introduzir uma explicação", "encerrar o texto"],
    answer: 1,
    explanation: "O ponto e vírgula separa orações ou itens, com pausa maior que a vírgula e menor que o ponto, mantendo a relação de sentido. Aqui há relação de consequência entre as orações."
  },
  {
    id: "ptr6", topic: "pt-recursos", difficulty: "Difícil",
    question: "Em 'Se eu tivesse estudado, teria passado', as formas verbais 'tivesse estudado' e 'teria passado' expressam, respectivamente:",
    options: ["fato real no presente e futuro", "hipótese irreal no passado e consequência hipotética", "ação habitual e ordem", "certeza do passado e presente"],
    answer: 1,
    explanation: "'Tivesse estudado' (pretérito mais-que-perfeito composto do subjuntivo) aponta hipótese não realizada no passado; 'teria passado' (futuro do pretérito composto) indica a consequência hipotética."
  },

  /* ---------------- LÍNGUA PORTUGUESA: VARIAÇÃO E ADEQUAÇÃO ---------------- */
  {
    id: "ptv1", topic: "pt-variacao", difficulty: "Fácil",
    question: "A variação linguística que ocorre quando uma pessoa muda a forma de falar conforme a situação (formal ou informal) é chamada de variação:",
    options: ["diatópica (regional)", "diastrática (social)", "diafásica (estilo/situação)", "histórica"],
    answer: 2,
    explanation: "Diafásica = registro/estilo conforme a situação comunicativa. Diatópica = região; diastrática = grupo social; histórica = mudança ao longo do tempo."
  },
  {
    id: "ptv2", topic: "pt-variacao", difficulty: "Médio",
    question: "Em uma redação oficial, espera-se o uso de:",
    options: ["gírias e abreviações típicas da internet", "norma padrão, clareza e adequação ao contexto formal", "linguagem regional fechada, incompreensível aos demais", "frases incompletas e ambíguas"],
    answer: 1,
    explanation: "A redação oficial exige norma padrão, clareza, objetividade e adequação à situação formal. Gírias, abreviações e ambiguidades comprometem a comunicação institucional."
  },
  {
    id: "ptv3", topic: "pt-variacao", difficulty: "Médio",
    question: "Dizer que 'não existe erro na fala, mas inadequação à norma' significa que:",
    options: ["todas as variedades são legítimas como sistemas linguísticos, mas a norma padrão é exigida em contextos formais", "ninguém precisa aprender a norma padrão", "a fala dos jovens é sempre errada", "a escrita deve reproduzir exatamente a oralidade"],
    answer: 0,
    explanation: "Cada variedade tem regras próprias e é legítima. O que existe é adequação ou inadequação ao contexto (formal/informal). Em situações que exigem o padrão, espera-se a norma prestigiada."
  },
  {
    id: "ptv4", topic: "pt-variacao", difficulty: "Médio",
    question: "O preconceito linguístico caracteriza-se por:",
    options: ["valorizar a diversidade de variedades", "julgar negativamente determinadas variedades com base em critérios sociais, e não linguísticos", "descrever cientificamente as regras da língua", "adequar a linguagem ao contexto"],
    answer: 1,
    explanation: "Preconceito linguístico é o julgamento negativo de uma variedade (sotaque, gíria, fala rural) por razões sociais, tratando diferença como inferioridade. Não se confunde com adequação ao contexto."
  },
  {
    id: "ptv5", topic: "pt-variacao", difficulty: "Médio",
    question: "Assinale a alternativa em que há adequação da linguagem à situação comunicativa.",
    options: ["Mensagem a um ministro: 'E aí, mano, tá tudo certo?'", "E-mail a um professor: 'Prezado professor, envio em anexo o trabalho solicitado.'", "Relatório técnico: 'O bagulho deu ruim.'", "Prova oficial: 'Vou te mandar a resposta depois.'"],
    answer: 1,
    explanation: "O e-mail ao professor usa registro formal e cortês, adequado à situação. As demais alternativas empregam linguagem incompatível com o contexto institucional ou acadêmico."
  },
  {
    id: "ptv6", topic: "pt-variacao", difficulty: "Médio",
    question: "Sobre oralidade e escrita, assinale a alternativa correta.",
    options: ["A escrita é apenas a transcrição mecânica da fala", "Oralidade e escrita são modalidades distintas, com características próprias, e não há hierarquia de valor entre elas", "A fala é sempre mais complexa que a escrita", "Não existe variação na língua escrita"],
    answer: 1,
    explanation: "Fala e escrita são modalidades diferentes, cada uma com estratégias próprias; nenhuma é superior à outra. A escrita não é mera transcrição da fala e também apresenta variação."
  },

  /* ---------------- LÍNGUA PORTUGUESA: REESCRITA E CONVENÇÕES ---------------- */
  {
    id: "ptw1", topic: "pt-reescrita", difficulty: "Médio",
    question: "Parafrasear um texto significa:",
    options: ["copiá-lo integralmente", "reescrevê-lo com outras palavras, preservando o sentido essencial", "resumi-lo a uma única palavra", "mudar seu sentido intencionalmente"],
    answer: 1,
    explanation: "Paráfrase é a reescrita que mantém o sentido essencial com outras palavras e construções. Copiar é transcrição; alterar o sentido desvirtua a paráfrase."
  },
  {
    id: "ptw2", topic: "pt-reescrita", difficulty: "Médio",
    question: "Assinale a frase com concordância verbal correta.",
    options: ["Fazem dez anos que ele partiu.", "Faz dez anos que ele partiu.", "Houveram muitos acidentes na estrada.", "Aconteceram um acidente na estrada."],
    answer: 1,
    explanation: "'Fazer' indicando tempo decorrido e 'haver' indicando existência são impessoais e ficam no singular: 'Faz dez anos', 'Houve muitos acidentes'. Já 'acontecer' concorda com o sujeito: 'Aconteceu um acidente'."
  },
  {
    id: "ptw3", topic: "pt-reescrita", difficulty: "Médio",
    question: "Assinale a alternativa em que o acento grave (crase) está empregado corretamente.",
    options: ["Vou à escola.", "Vou à pé.", "Entreguei o livro à ele.", "Fui à Brasília."],
    answer: 0,
    explanation: "Crase = preposição 'a' + artigo 'a' antes de palavra feminina determinada: 'Vou à escola'. Não há crase antes de palavra masculina ('a pé'), de pronome pessoal ('a ele') nem de nome de cidade sem artigo ('a Brasília')."
  },
  {
    id: "ptw4", topic: "pt-reescrita", difficulty: "Médio",
    question: "Assinale a frase em que a vírgula está empregada corretamente.",
    options: ["Mesmo cansado, o aluno terminou a prova.", "O aluno, terminou a prova mesmo cansado.", "Terminou, a prova mesmo cansado o aluno.", "Mesmo, cansado o aluno terminou a prova."],
    answer: 0,
    explanation: "A oração adverbial deslocada ('Mesmo cansado') é separada por vírgula. As demais vírgulas separam indevidamente sujeito e verbo ou verbo e complemento."
  },
  {
    id: "ptw5", topic: "pt-reescrita", difficulty: "Médio",
    question: "Assinale a alternativa com regência verbal correta conforme a norma padrão.",
    options: ["Assisti o filme ontem.", "Assisti ao filme ontem.", "Preferi mais estudar do que descansar.", "Obedeceu seu pai."],
    answer: 1,
    explanation: "No sentido de ver/presenciar, 'assistir' exige a preposição 'a': 'Assisti ao filme'. 'Preferir' não admite 'mais' (preferir X a Y); 'obedecer' pede 'a' (obedeceu ao pai)."
  },
  {
    id: "ptw6", topic: "pt-reescrita", difficulty: "Difícil",
    question: "Considere: 'Não se pode negar que os avanços tecnológicos trouxeram benefícios, mas também geraram desafios.' Qual reescrita preserva o sentido original?",
    options: ["Os avanços tecnológicos trouxeram apenas benefícios, sem desafios.", "Embora os avanços tecnológicos tenham trazido benefícios, também geraram desafios.", "Os avanços tecnológicos não trouxeram benefícios, portanto geraram desafios.", "Os avanços tecnológicos geraram desafios, pois não trouxeram benefícios."],
    answer: 1,
    explanation: "O original reconhece benefícios e, ao mesmo tempo, desafios (oposição/adição). 'Embora... também' mantém esse contraste com adição. As demais alternativas distorcem o sentido (só benefícios ou nenhum benefício)."
  },

  /* ---------------- LOTE EXTRA — HARDWARE ---------------- */
  {
    id: "hw22", topic: "hardware", difficulty: "Médio",
    question: "A memória cache tem como principal função:",
    options: ["Controlar a energia fornecida pela fonte", "Guardar temporariamente dados e instruções de uso frequente, reduzindo o tempo de acesso à RAM", "Armazenar dados permanentemente", "Conectar o computador à internet"],
    answer: 1,
    explanation: "A cache é uma memória rápida e pequena, próxima à CPU, que guarda dados e instruções usados com frequência para reduzir a espera pela RAM. Não é permanente nem controla energia."
  },
  {
    id: "hw23", topic: "hardware", difficulty: "Fácil",
    question: "A placa-mãe é responsável por:",
    options: ["Executar o sistema operacional", "Armazenar arquivos do usuário", "Interligar e permitir a comunicação entre CPU, memória, discos e periféricos", "Converter energia AC em DC"],
    answer: 2,
    explanation: "A placa-mãe interliga os componentes e permite a comunicação entre eles. Quem executa o SO é o conjunto CPU/memória; arquivos ficam em mídias de armazenamento; a fonte converte AC em DC."
  },
  {
    id: "hw24", topic: "hardware", difficulty: "Médio",
    question: "Qual é a função da BIOS/UEFI?",
    options: ["Inicializar o hardware e localizar o sistema operacional durante o boot", "Gerenciar arquivos e pastas do Windows", "Impedir acessos não autorizados à rede", "Compactar dados do HD"],
    answer: 0,
    explanation: "BIOS/UEFI realiza o POST, inicializa os componentes e localiza o gerenciador de boot para carregar o sistema operacional. Gerenciar arquivos é do SO; segurança de rede é do firewall."
  },
  {
    id: "hw25", topic: "hardware", difficulty: "Médio",
    question: "Sobre a memória ROM, assinale a alternativa correta.",
    options: ["É volátil e perde os dados ao desligar", "É usada como principal memória de trabalho", "Só existe em computadores sem disco rígido", "É não volátil e costuma guardar o firmware do sistema"],
    answer: 3,
    explanation: "A ROM é não volátil: mantém o conteúdo sem energia e costuma guardar o firmware (BIOS/UEFI). A memória de trabalho é a RAM; a ROM existe nos mais variados equipamentos."
  },
  {
    id: "hw26", topic: "hardware", difficulty: "Médio",
    question: "Um usuário reclama que o computador está desligando sozinho após alguns minutos de uso pesado. Qual suspeita é mais adequada?",
    options: ["Excesso de arquivos na área de trabalho", "Falta de refrigeração ou fonte inadequada, causando superaquecimento", "Senha fraca do Windows", "Navegador desatualizado"],
    answer: 1,
    explanation: "Desligamentos em uso pesado sugerem superaquecimento ou fonte insuficiente. Arquivos na área de trabalho, senha fraca e navegador desatualizado não causam esse sintoma típico de hardware."
  },
  {
    id: "hw27", topic: "hardware", difficulty: "Fácil",
    question: "Qual alternativa apresenta corretamente um dispositivo de entrada e um de saída, respectivamente?",
    options: ["Monitor e teclado", "Mouse e caixa de som", "Scanner e impressora", "Microfone e webcam"],
    answer: 2,
    explanation: "Scanner é entrada (digitaliza) e impressora é saída (imprime). Monitor, mouse, caixa de som e webcam estão trocados nas demais alternativas."
  },

  /* ---------------- LOTE EXTRA — SO ---------------- */
  {
    id: "so21", topic: "so", difficulty: "Médio",
    question: "No Windows, o que é o UAC (Controle de Conta de Usuário)?",
    options: ["Um tipo de antivírus", "Um sistema de arquivos", "Um navegador", "Pede confirmação/elevação de privilégios antes de ações administrativas"],
    answer: 3,
    explanation: "O UAC exibe um aviso solicitando confirmação ou credenciais de administrador antes de alterações que exigem privilégios elevados, ajudando a prevenir ações maliciosas."
  },
  {
    id: "so22", topic: "so", difficulty: "Fácil",
    question: "No Linux, qual comando exibe o caminho do diretório atual?",
    options: ["cd", "pwd", "ls", "mkdir"],
    answer: 1,
    explanation: "pwd (print working directory) mostra o caminho completo do diretório atual. cd altera de diretório; ls lista; mkdir cria diretório."
  },
  {
    id: "so23", topic: "so", difficulty: "Médio",
    question: "No Linux, qual comando altera o proprietário de um arquivo ou diretório?",
    options: ["chmod", "chgrp", "chown", "passwd"],
    answer: 2,
    explanation: "chown (change owner) altera o proprietário (e grupo). chmod altera permissões; chgrp altera o grupo; passwd altera senha."
  },
  {
    id: "so24", topic: "so", difficulty: "Médio",
    question: "No Linux, para buscar a palavra 'erro' dentro de um arquivo de log, qual comando é mais adequado?",
    options: ["grep", "ls", "cp", "rm"],
    answer: 0,
    explanation: "grep busca padrões de texto em arquivos ou na entrada padrão, filtrando linhas que contêm o termo. ls lista, cp copia e rm remove."
  },
  {
    id: "so25", topic: "so", difficulty: "Médio",
    question: "No Windows, o sistema de arquivos NTFS oferece recursos como:",
    options: ["Apenas armazenamento em nuvem", "Permissões de segurança, journaling e criptografia", "Execução nativa de programas Linux sem emulação", "Compactação de rede"],
    answer: 1,
    explanation: "NTFS é o sistema de arquivos moderno do Windows, com permissões, journaling, criptografia (EFS) e cotas. Armazenamento em nuvem e rede são outros conceitos."
  },
  {
    id: "so26", topic: "so", difficulty: "Difícil",
    question: "Ao reinstalar o Windows, qual afirmação é correta sobre a preservação de arquivos?",
    options: ["A instalação do Windows apaga sempre todas as partições do disco sem opção", "Não é necessário backup porque o Windows restaura tudo da nuvem", "Backup não é recomendado antes de instalar", "A formatação da partição onde o sistema será instalado apaga os dados apenas dela; arquivos em outras partições não são apagados automaticamente, mas devem ter backup"],
    answer: 3,
    explanation: "Em regra, a formatação atinge a partição escolhida para o sistema; outras partições não são apagadas automaticamente. Ainda assim, backup prévio é indispensável diante de riscos de erro humano ou falha."
  },

  /* ---------------- LOTE EXTRA — REDES ---------------- */
  {
    id: "rd23", topic: "redes", difficulty: "Fácil",
    question: "Qual dispositivo encaminha pacotes entre redes diferentes com base no endereço IP?",
    options: ["Hub", "Switch", "Roteador", "Repetidor"],
    answer: 2,
    explanation: "O roteador atua na camada de rede e escolhe rotas com base no endereço IP. Hub e repetidor apenas repetem sinais; o switch encaminha frames por MAC na camada 2."
  },
  {
    id: "rd24", topic: "redes", difficulty: "Médio",
    question: "O protocolo DNS tem por função:",
    options: ["Atribuir automaticamente endereços IP", "Criptografar o tráfego web", "Transferir arquivos entre computadores", "Traduzir nomes de domínio em endereços IP"],
    answer: 3,
    explanation: "DNS (Domain Name System) resolve nomes como exemplo.com para endereços IP. Quem atribui IP automaticamente é o DHCP; criptografia web é TLS; transferência de arquivos é FTP e afins."
  },
  {
    id: "rd25", topic: "redes", difficulty: "Médio",
    question: "O protocolo DHCP é utilizado para:",
    options: ["Traduzir nomes de domínio em IP", "Atribuir automaticamente IP, máscara, gateway e DNS aos dispositivos", "Sincronizar e-mails", "Proteger a rede contra vírus"],
    answer: 1,
    explanation: "DHCP distribui automaticamente configuração de rede (IP, máscara, gateway e DNS). DNS traduz nomes; e-mail usa SMTP/POP3/IMAP; antivírus é outra categoria."
  },
  {
    id: "rd26", topic: "redes", difficulty: "Médio",
    question: "O que é uma VPN?",
    options: ["Um tipo de cabo de rede", "Um protocolo de e-mail", "Rede privada virtual que cria um túnel criptografado sobre uma rede pública", "Um sistema de arquivos em rede local"],
    answer: 2,
    explanation: "VPN (Virtual Private Network) estabelece um túnel criptografado sobre uma rede pública, protegendo os dados em trânsito e permitindo acesso remoto seguro."
  },
  {
    id: "rd27", topic: "redes", difficulty: "Médio",
    question: "Qual faixa de endereços IP é reservada para redes privadas?",
    options: ["8.8.8.0/24", "200.1.0.0/16", "192.168.0.0/16", "172.32.0.0/16"],
    answer: 2,
    explanation: "As faixas privadas são 10.0.0.0/8, 172.16.0.0/12 e 192.168.0.0/16. 8.8.8.0/24 e 200.1.0.0/16 são públicas; 172.32.0.0/16 está fora do /12 privado."
  },
  {
    id: "rd28", topic: "redes", difficulty: "Difícil",
    question: "Sobre IPv6, assinale a alternativa correta.",
    options: ["Utiliza endereços de 32 bits como o IPv4", "Utiliza endereços de 128 bits, ampliando a disponibilidade de endereços em relação ao IPv4", "Não suporta configuração automática de endereços", "Foi criado para substituir o TCP pelo UDP"],
    answer: 1,
    explanation: "IPv6 usa 128 bits (contra 32 bits do IPv4), ampliando enormemente o espaço de endereçamento, e suporta autoconfiguração (SLAAC). Não substitui TCP por UDP."
  },

  /* ---------------- LOTE EXTRA — ESCRITÓRIO ---------------- */
  {
    id: "ae22", topic: "escritorio", difficulty: "Fácil",
    question: "No Excel, a função SE tem como objetivo:",
    options: ["Somar um intervalo", "Procurar um valor em uma tabela", "Retornar um valor conforme uma condição seja verdadeira ou falsa", "Contar células vazias"],
    answer: 2,
    explanation: "SE(condição; valor_se_verdadeiro; valor_se_falso) retorna um valor conforme a condição. Somar é SOMA; procurar é PROCV/PROCH; contar é CONT.NÚM/CONT.VALORES."
  },
  {
    id: "ae23", topic: "escritorio", difficulty: "Fácil",
    question: "No Excel, a fórmula =MÉDIA(A1:A4) calcula:",
    options: ["A soma dos valores", "A média aritmética dos valores do intervalo", "O maior valor", "A quantidade de células preenchidas"],
    answer: 1,
    explanation: "MÉDIA soma os valores numéricos e divide pela quantidade, dando a média aritmética. Soma é SOMA; maior valor é MÁXIMO; contagem é CONT.NÚM."
  },
  {
    id: "ae24", topic: "escritorio", difficulty: "Médio",
    question: "Para manter linhas e colunas visíveis ao rolar uma planilha no Excel, utiliza-se o recurso de:",
    options: ["Congelar Painéis", "Mala Direta", "Tabela Dinâmica", "Subtotal"],
    answer: 0,
    explanation: "Congelar Painéis fixa linhas e/ou colunas para que permaneçam visíveis durante a rolagem. Mala direta é do Word; tabela dinâmica resume dados; subtotal agrega valores."
  },
  {
    id: "ae25", topic: "escritorio", difficulty: "Fácil",
    question: "No LibreOffice Writer, a extensão padrão dos documentos de texto é:",
    options: [".docx", ".ods", ".odp", ".odt"],
    answer: 3,
    explanation: "Writer usa .odt (Open Document Text). .ods é do Calc, .odp do Impress e .docx é o formato do Word (também compatível com o Writer)."
  },
  {
    id: "ae26", topic: "escritorio", difficulty: "Médio",
    question: "Para apagar apenas o conteúdo das células, mantendo a estrutura e a formatação no Excel, o usuário deve usar:",
    options: ["Limpar Conteúdos", "Excluir Células", "Excluir Planilha", "Salvar Como"],
    answer: 0,
    explanation: "Limpar Conteúdos apaga os dados sem remover células nem formatação. Excluir Células remove a célula e desloca as vizinhas; Excluir Planilha apaga a planilha inteira."
  },
  {
    id: "ae27", topic: "escritorio", difficulty: "Médio",
    question: "Em uma planilha, a célula A1 contém 10 e B1 contém =A1*2. Se A1 for alterada para 15, o valor de B1 será:",
    options: ["10", "15", "20", "30"],
    answer: 3,
    explanation: "A fórmula referencia A1 dinamicamente e é recalculada: 15 * 2 = 30. Como B1 não foi transformada em valor fixo, ela acompanha a alteração de A1."
  },

  /* ---------------- LOTE EXTRA — INTERNET ---------------- */
  {
    id: "in21", topic: "internet", difficulty: "Fácil",
    question: "O que significa a sigla WWW?",
    options: ["World Wide Web", "Wide Web World", "Web World Wide", "World Web Wide"],
    answer: 0,
    explanation: "WWW significa World Wide Web: sistema de documentos interligados por hiperlinks, acessados por navegadores."
  },
  {
    id: "in22", topic: "internet", difficulty: "Médio",
    question: "O que são cookies no navegador?",
    options: ["Vírus que apagam arquivos", "Pequenos arquivos que armazenam dados de sessão e preferências do usuário", "Programas que aceleram a internet", "Endereços IP inválidos"],
    answer: 1,
    explanation: "Cookies são pequenos arquivos gravados pelo site no navegador para lembrar sessões, preferências e outras informações. Não são vírus nem aceleram a conexão."
  },
  {
    id: "in23", topic: "internet", difficulty: "Fácil",
    question: "Qual protocolo é usado para o ENVIO de mensagens de e-mail?",
    options: ["POP3", "IMAP", "SMTP", "FTP"],
    answer: 2,
    explanation: "SMTP (Simple Mail Transfer Protocol) envia mensagens. POP3 e IMAP são usados para recebimento; FTP transfere arquivos."
  },
  {
    id: "in24", topic: "internet", difficulty: "Médio",
    question: "O modo anônimo/privado do navegador:",
    options: ["Torna o usuário totalmente anônimo na internet", "Criptografa todo o tráfego da máquina", "Impede a instalação de cookies por qualquer site", "Evita o registro local do histórico, mas não torna o usuário invisível na rede"],
    answer: 3,
    explanation: "O modo anônimo evita que o navegador guarde histórico, cookies e formulários localmente. O IP continua visível na rede e o provedor pode registrar o acesso, portanto não há anonimato total."
  },
  {
    id: "in25", topic: "internet", difficulty: "Fácil",
    question: "A computação em nuvem caracteriza-se por:",
    options: ["Uso de recursos de TI sob demanda via internet", "Execução de programas apenas sem conexão", "Armazenamento exclusivo em disquetes", "Eliminação da necessidade de redes"],
    answer: 0,
    explanation: "Nuvem é o fornecimento de recursos de TI (armazenamento, processamento, software) sob demanda via internet, com elasticidade e pagamento conforme o uso."
  },
  {
    id: "in26", topic: "internet", difficulty: "Médio",
    question: "Ao receber um e-mail com link suspeito pedindo atualização urgente de senha, a conduta mais adequada é:",
    options: ["Clicar e informar a senha para evitar bloqueio", "Não clicar no link e acessar o site diretamente pelo endereço oficial, confirmando com o setor responsável", "Encaminhar o e-mail a colegas pedindo que cliquem", "Responder ao remetente com a senha atual"],
    answer: 1,
    explanation: "O e-mail é típico de phishing. Não se deve clicar no link nem fornecer a senha; o correto é acessar o site pelo endereço oficial e confirmar a informação com o setor responsável."
  },

  /* ---------------- LOTE EXTRA — SEGURANÇA ---------------- */
  {
    id: "sg21", topic: "seguranca", difficulty: "Fácil",
    question: "O que é phishing?",
    options: ["Técnica de compactar arquivos", "Método de backup em nuvem", "Tipo de firewall físico", "Fraude que busca obter dados sensíveis por mensagens ou páginas falsas"],
    answer: 3,
    explanation: "Phishing é uma fraude de engenharia social que imita fontes legítimas (e-mails, sites, mensagens) para induzir o usuário a fornecer dados como senhas e cartões."
  },
  {
    id: "sg22", topic: "seguranca", difficulty: "Fácil",
    question: "O que é ransomware?",
    options: ["Malware que criptografa os dados e exige pagamento de resgate", "Programa que melhora o desempenho do PC", "Tipo de senha forte", "Protocolo de e-mail seguro"],
    answer: 0,
    explanation: "Ransomware sequestra os dados, geralmente por criptografia, e cobra resgate para liberá-los. A prevenção inclui backups atualizados e não abrir anexos suspeitos."
  },
  {
    id: "sg23", topic: "seguranca", difficulty: "Médio",
    question: "A autenticação de dois fatores (2FA) aumenta a segurança porque:",
    options: ["Dispensa o uso de senha", "Exige um segundo fator além da senha, como código ou biometria", "Guarda a senha em texto aberto", "Torna desnecessário atualizar o sistema"],
    answer: 1,
    explanation: "A 2FA combina algo que o usuário sabe (senha) com outro fator, como código temporário, aplicativo autenticador ou biometria, dificultando acessos indevidos mesmo com a senha vazada."
  },
  {
    id: "sg24", topic: "seguranca", difficulty: "Médio",
    question: "O que é engenharia social?",
    options: ["Um tipo de criptografia", "Uma forma de instalar atualizações", "Manipulação psicológica de pessoas para obter informações ou acesso", "Um método de compactação"],
    answer: 2,
    explanation: "Engenharia social explora a confiança e a pressa das pessoas para obter informações ou acesso indevido, sem necessariamente usar falhas técnicas."
  },
  {
    id: "sg25", topic: "seguranca", difficulty: "Médio",
    question: "Sobre firewall, assinale a alternativa correta.",
    options: ["Substitui integralmente o antivírus e o backup", "É um dispositivo apenas de armazenamento", "Impede todo acesso à internet sem exceção", "Filtra o tráfego de rede conforme regras, permitindo ou bloqueando conexões"],
    answer: 3,
    explanation: "O firewall controla o tráfego com base em regras. Não substitui antivírus ou backup e não basta bloquear tudo: ele permite ou bloqueia conforme a política definida."
  },
  {
    id: "sg26", topic: "seguranca", difficulty: "Difícil",
    question: "A assinatura digital de um documento garante:",
    options: ["Sigilo total do documento a terceiros", "Autenticidade do autor e integridade do conteúdo", "Disponibilidade permanente do servidor", "Anonimato do signatário"],
    answer: 1,
    explanation: "A assinatura digital, baseada em criptografia assimétrica e hash, garante autenticidade (quem assinou) e integridade (não foi alterado). Ela não garante sigilo nem anonimato."
  },

  /* ---------------- LOTE EXTRA — BD E PROGRAMAÇÃO ---------------- */
  {
    id: "bd24", topic: "bd-prog", difficulty: "Fácil",
    question: "Em SQL, o comando SELECT é utilizado para:",
    options: ["Inserir dados", "Apagar tabelas", "Consultar dados", "Conceder permissões"],
    answer: 2,
    explanation: "SELECT consulta/retorna dados. Inserir é INSERT; apagar tabela é DROP; conceder permissões é GRANT."
  },
  {
    id: "bd25", topic: "bd-prog", difficulty: "Fácil",
    question: "Em SQL, o comando INSERT INTO serve para:",
    options: ["Inserir registros em uma tabela", "Consultar registros", "Ordenar resultados", "Criar índices"],
    answer: 0,
    explanation: "INSERT INTO insere novas linhas em uma tabela. Consultar é SELECT; ordenar é ORDER BY; criar índice é CREATE INDEX."
  },
  {
    id: "bd26", topic: "bd-prog", difficulty: "Fácil",
    question: "Em SQL, qual cláusula ordena o resultado de uma consulta?",
    options: ["GROUP BY", "WHERE", "HAVING", "ORDER BY"],
    answer: 3,
    explanation: "ORDER BY ordena o resultado (ASC ou DESC). GROUP BY agrupa; WHERE filtra linhas; HAVING filtra grupos."
  },
  {
    id: "bd27", topic: "bd-prog", difficulty: "Médio",
    question: "Em SQL, DISTINCT é usado para:",
    options: ["Ordenar os registros", "Remover registros duplicados do resultado", "Agrupar registros", "Filtrar por condição"],
    answer: 1,
    explanation: "SELECT DISTINCT elimina linhas duplicadas do resultado. Ordenar é ORDER BY; agrupar é GROUP BY; filtrar é WHERE/HAVING."
  },
  {
    id: "bd28", topic: "bd-prog", difficulty: "Médio",
    question: "O que é normalização em banco de dados?",
    options: ["Processo de criptografar a tabela", "Cópia de segurança do banco", "Conjunto de regras para reduzir redundância e evitar anomalias", "Junção de duas tabelas sem critério"],
    answer: 2,
    explanation: "A normalização organiza as tabelas em formas normais para reduzir redundância e evitar anomalias de inserção, atualização e exclusão."
  },
  {
    id: "bd29", topic: "bd-prog", difficulty: "Difícil",
    question: "Em um esquema relacional, a integridade referencial garante que:",
    options: ["Todos os campos sejam do tipo texto", "Não existam índices na tabela", "Toda tabela tenha exatamente duas colunas", "Valores de uma chave estrangeira correspondam a chaves primárias existentes (ou sejam nulos, se permitido)"],
    answer: 3,
    explanation: "A integridade referencial assegura que a chave estrangeira aponte para uma chave primária válida (ou seja nula, quando permitido), evitando relacionamentos órfãos."
  },

  /* ---------------- LOTE EXTRA — IA ---------------- */
  {
    id: "ia21", topic: "ia", difficulty: "Fácil",
    question: "O que é um prompt?",
    options: ["Um tipo de vírus", "A instrução ou pergunta fornecida ao modelo de IA", "Um banco de dados relacional", "Um protocolo de rede"],
    answer: 1,
    explanation: "Prompt é a entrada/instrução dada ao modelo de IA. A qualidade e a clareza do prompt influenciam diretamente a resposta gerada."
  },
  {
    id: "ia22", topic: "ia", difficulty: "Fácil",
    question: "O que são LLMs?",
    options: ["Grandes modelos de linguagem treinados para compreender e gerar texto", "Planilhas eletrônicas", "Sistemas operacionais", "Protocolos de e-mail"],
    answer: 0,
    explanation: "LLM é a sigla de Large Language Model: modelo de linguagem de grande porte treinado em grandes volumes de texto para compreender e gerar linguagem natural."
  },
  {
    id: "ia23", topic: "ia", difficulty: "Médio",
    question: "Machine learning é:",
    options: ["Um tipo de hardware de impressão", "Uma linguagem de marcação", "Área da IA em que algoritmos aprendem padrões a partir de dados", "Um padrão de cabo de rede"],
    answer: 2,
    explanation: "Machine learning é a área da IA em que algoritmos aprendem padrões a partir de dados para fazer previsões ou decisões, sem serem programados explicitamente para cada caso."
  },
  {
    id: "ia24", topic: "ia", difficulty: "Médio",
    question: "O que é um chatbot baseado em IA?",
    options: ["Um tipo de firewall", "Um formato de imagem", "Um banco de dados relacional", "Sistema que conversa com usuários em linguagem natural para responder ou executar tarefas"],
    answer: 3,
    explanation: "Chatbot é um sistema que interage por linguagem natural. Com IA, pode compreender intenções, responder perguntas e executar tarefas, sempre sujeito a limitações e revisão."
  },
  {
    id: "ia25", topic: "ia", difficulty: "Médio",
    question: "Assinale a alternativa correta sobre IA generativa.",
    options: ["Só realiza cálculos aritméticos simples", "Pode criar textos, imagens e códigos a partir de padrões aprendidos", "Não apresenta limitações nem erros", "Funciona apenas sem internet em qualquer caso"],
    answer: 1,
    explanation: "IA generativa cria novos conteúdos (texto, imagem, áudio, código) com base em padrões aprendidos. Tem limitações, pode errar (alucinar) e não é infalível."
  },
  {
    id: "ia26", topic: "ia", difficulty: "Difícil",
    question: "O que é viés em modelos de IA?",
    options: ["Um erro de digitação do usuário", "Uma técnica de criptografia", "Tendência a reproduzir distorções ou preconceitos presentes nos dados de treinamento", "Um tipo de conexão de rede"],
    answer: 2,
    explanation: "Viés é a tendência do modelo a reproduzir distorções, estereótipos ou preconceitos dos dados de treino, podendo gerar resultados injustos ou discriminatórios."
  },

  /* ---------------- LOTE EXTRA — SUPORTE ---------------- */
  {
    id: "sp23", topic: "suporte", difficulty: "Fácil",
    question: "O que é SLA?",
    options: ["Sistema Local de Arquivos", "Acordo de Nível de Serviço", "Software Livre Aberto", "Servidor de Longa Atividade"],
    answer: 1,
    explanation: "SLA (Service Level Agreement) é o acordo que define níveis de serviço esperados, como prazos, disponibilidade e tempos de resposta."
  },
  {
    id: "sp24", topic: "suporte", difficulty: "Fácil",
    question: "O que é ITIL?",
    options: ["Uma linguagem de programação", "Um sistema operacional", "Um protocolo de rede", "Conjunto de boas práticas para gerenciamento de serviços de TI"],
    answer: 3,
    explanation: "ITIL é um framework de boas práticas para gerenciamento de serviços de TI, cobrindo incidentes, requisições, problemas, mudanças e níveis de serviço."
  },
  {
    id: "sp25", topic: "suporte", difficulty: "Médio",
    question: "No atendimento de suporte, o primeiro nível (N1) geralmente:",
    options: ["Registra chamados, resolve demandas simples e encaminha as complexas", "Desenvolve o sistema", "Define o orçamento da empresa", "Instala apenas servidores de banco de dados"],
    answer: 0,
    explanation: "O N1 faz o primeiro contato, registra o chamado, resolve demandas simples e escalona as complexas para N2/N3."
  },
  {
    id: "sp26", topic: "suporte", difficulty: "Fácil",
    question: "O que é um KPI?",
    options: ["Um tipo de cabo", "Um protocolo de internet", "Indicador-chave de desempenho", "Um formato de arquivo"],
    answer: 2,
    explanation: "KPI (Key Performance Indicator) é um indicador-chave de desempenho usado para medir processos e serviços, como tempo médio de atendimento e taxa de resolução."
  },
  {
    id: "sp27", topic: "suporte", difficulty: "Médio",
    question: "Segundo a LGPD, o titular dos dados é:",
    options: ["O setor que decide o tratamento", "A pessoa natural a quem se referem os dados pessoais", "O fornecedor de tecnologia", "A autoridade fiscalizadora"],
    answer: 1,
    explanation: "Titular é a pessoa natural a quem os dados pessoais se referem. Quem decide o tratamento é o controlador; a fiscalização cabe à ANPD."
  },
  {
    id: "sp28", topic: "suporte", difficulty: "Médio",
    question: "Segundo a LGPD, dados pessoais sensíveis incluem:",
    options: ["Apenas nome e endereço", "Somente dados financeiros", "Exclusivamente dados públicos de empresas", "Dados de origem racial ou étnica, convicção religiosa, saúde, biometria, entre outros"],
    answer: 3,
    explanation: "Dados sensíveis são aqueles sobre origem racial/étnica, convicção religiosa, opinião política, saúde, biometria, genética e vida sexual, entre outros, com proteção reforçada."
  },

  /* ---------------- LOTE EXTRA — LÍNGUA PORTUGUESA: LEITURA ---------------- */
  {
    id: "ptl7", topic: "pt-leitura", difficulty: "Médio",
    question: "Em relação à leitura, o conhecimento prévio do leitor:",
    options: ["Deve ser usado para confirmar hipóteses, mas precisa ser confrontado com o texto", "Permite atribuir ao texto qualquer sentido desejado", "Impede a compreensão", "Nunca influencia a interpretação"],
    answer: 0,
    explanation: "O conhecimento prévio ajuda a formular hipóteses, mas a interpretação deve ser validada pelas pistas do texto. Não se pode atribuir qualquer sentido que o texto não autorize."
  },
  {
    id: "ptl8", topic: "pt-leitura", difficulty: "Médio",
    question: "Em um texto, a ideia principal costuma estar localizada:",
    options: ["Sempre na última frase", "Em qualquer parte, podendo vir no início, no meio ou no fim, e nem sempre no primeiro parágrafo", "Sempre no título", "Apenas em textos literários"],
    answer: 1,
    explanation: "A ideia principal pode aparecer em diferentes posições, dependendo da organização do texto. O título pode sugerir o tema, mas não substitui a leitura."
  },
  {
    id: "ptl9", topic: "pt-leitura", difficulty: "Médio",
    question: "Qual é a função do título em relação ao texto?",
    options: ["Substituir a leitura completa", "Provar a tese sem argumentos", "Antecipar ou sintetizar o assunto, podendo ser metafórico e não revelar todo o conteúdo", "Definir o gênero textual de forma obrigatória"],
    answer: 2,
    explanation: "O título pode antecipar ou resumir o assunto, mas pode ser metafórico ou instigante, sem revelar todo o conteúdo. Ele não substitui a leitura nem determina sozinho o gênero."
  },
  {
    id: "ptl10", topic: "pt-leitura", difficulty: "Difícil",
    question: "Leia: 'A cidade amanheceu cinzenta. Nas ruas, poucos carros; nas calçadas, silêncio.' A descrição contribui para criar a ideia de:",
    options: ["Movimento intenso e alegria", "Excesso de população", "Festa popular", "Atmosfera de quietude e talvez melancolia"],
    answer: 3,
    explanation: "Os elementos 'cinzenta', 'poucos carros' e 'silêncio' constroem uma atmosfera de quietude e possível melancolia. As demais opções contrariam as pistas do texto."
  },
  {
    id: "ptl11", topic: "pt-leitura", difficulty: "Fácil",
    question: "A leitura do enunciado de uma questão deve considerar, sobretudo:",
    options: ["O comando (o que se pede) e as restrições nele contidas, como 'incorreta' ou 'exceto'", "Apenas a alternativa mais longa", "Somente palavras desconhecidas", "A opinião do leitor sobre o tema"],
    answer: 0,
    explanation: "Identificar o comando e suas restrições evita erros como marcar a alternativa correta quando o enunciado pede a INCORRETA. É a principal estratégia para furar pegadinhas da banca."
  },
  {
    id: "ptl12", topic: "pt-leitura", difficulty: "Médio",
    question: "Assinale a alternativa que apresenta uma informação IMPLÍCITA no enunciado 'Mesmo com a chuva, a festa continuou'.",
    options: ["Houve chuva.", "A chuva poderia ter interrompido a festa, mas isso não ocorreu.", "A festa terminou antes da chuva.", "Não choveu durante a festa."],
    answer: 1,
    explanation: "'Houve chuva' está explícito. A ideia de que a chuva poderia interromper a festa é inferida do conectivo 'mesmo com', que indica concessão: o fato contrário não impediu a continuidade."
  },

  /* ---------------- LOTE EXTRA — LÍNGUA PORTUGUESA: GÊNEROS ---------------- */
  {
    id: "ptg7", topic: "pt-generos", difficulty: "Médio",
    question: "A crônica é um gênero que:",
    options: ["Apresenta apenas dados estatísticos", "Narra situações do cotidiano, geralmente com tom leve, humor ou reflexão", "É sempre escrita em versos", "Tem função exclusivamente jurídica"],
    answer: 1,
    explanation: "A crônica parte de fatos cotidianos e os aborda com leveza, humor, crítica ou reflexão. Não se limita a versos nem a dados estatísticos."
  },
  {
    id: "ptg8", topic: "pt-generos", difficulty: "Médio",
    question: "O artigo de opinião caracteriza-se por:",
    options: ["Informar fatos sem opinião", "Listar instruções de montagem", "Apresentar o ponto de vista do autor sobre um tema atual, com argumentos", "Narrar uma história fictícia longa"],
    answer: 2,
    explanation: "O artigo de opinião defende o ponto de vista do autor sobre tema atual, com argumentos e linguagem persuasiva. A notícia, em geral, busca informar sem opinião explícita."
  },
  {
    id: "ptg9", topic: "pt-generos", difficulty: "Fácil",
    question: "A organização de um texto em parágrafos contribui para:",
    options: ["Tornar o texto mais longo sem sentido", "Eliminar a necessidade de coesão", "Substituir a pontuação", "Distribuir as ideias em blocos, facilitando a progressão e a compreensão do tema"],
    answer: 3,
    explanation: "Os parágrafos organizam as ideias em blocos temáticos, favorecendo a progressão e a leitura. Não eliminam a coesão nem substituem a pontuação."
  },
  {
    id: "ptg10", topic: "pt-generos", difficulty: "Médio",
    question: "Progressão temática em um texto significa que:",
    options: ["As informações avançam e se desenvolvem, sem repetições desnecessárias, mantendo relação com o tema", "O texto retorna sempre à mesma frase", "As ideias são apresentadas de forma aleatória", "O texto não apresenta tema definido"],
    answer: 0,
    explanation: "Progressão temática é o desenvolvimento gradual das ideias, mantendo relação com o tema e evitando repetições desnecessárias ou saltos desconexos."
  },
  {
    id: "ptg11", topic: "pt-generos", difficulty: "Difícil",
    question: "Assinale a alternativa correta sobre a coerência em um texto argumentativo.",
    options: ["Basta usar conectivos para garantir coerência", "As partes devem manter relação lógica com a tese, evitando contradições e digressões desconectadas", "A coerência depende apenas da ortografia", "Quanto mais assuntos diferentes, mais coerente o texto"],
    answer: 1,
    explanation: "Coerência é a relação lógica entre as partes e a tese. Conectivos ajudam na coesão, mas não garantem coerência se o texto se contradizer ou fugir do tema."
  },
  {
    id: "ptg12", topic: "pt-generos", difficulty: "Fácil",
    question: "O gênero cuja função predominante é informar sobre um acontecimento recente com linguagem objetiva é:",
    options: ["O poema", "A receita", "A notícia", "O conto fantástico"],
    answer: 2,
    explanation: "A notícia relata um fato recente de interesse público com objetividade, priorizando informações essenciais (o quê, quem, quando, onde, como e por quê)."
  },

  /* ---------------- LOTE EXTRA — LÍNGUA PORTUGUESA: COESÃO ---------------- */
  {
    id: "ptc7", topic: "pt-coesao", difficulty: "Fácil",
    question: "Em 'O aluno estudou muito, logo foi aprovado', o conectivo 'logo' expressa:",
    options: ["Oposição", "Causa", "Alternância", "Conclusão"],
    answer: 3,
    explanation: "'Logo' é conectivo conclusivo: apresenta a conclusão decorrente da ideia anterior. Oposição seria 'mas'; causa seria 'porque'; alternância seria 'ou'."
  },
  {
    id: "ptc8", topic: "pt-coesao", difficulty: "Médio",
    question: "Em 'Estude, pois a prova será difícil', o conectivo 'pois' introduz:",
    options: ["Explicação/causa em relação à oração anterior", "Oposição", "Condição", "Concessão"],
    answer: 0,
    explanation: "'Pois' introduz explicação ou causa para o que foi dito antes: estude porque a prova será difícil. Oposição seria 'mas'; condição 'se'; concessão 'embora'."
  },
  {
    id: "ptc9", topic: "pt-coesao", difficulty: "Fácil",
    question: "No período 'Se você se esforçar, conseguirá o emprego', a oração iniciada por 'Se' expressa:",
    options: ["Causa", "Condição", "Conclusão", "Finalidade"],
    answer: 1,
    explanation: "A conjunção 'se' introduz uma oração condicional: o esforço é a condição para conseguir o emprego. Causa seria 'porque'; finalidade 'para que'."
  },
  {
    id: "ptc10", topic: "pt-coesao", difficulty: "Médio",
    question: "A substituição lexical contribui para a coesão quando:",
    options: ["Se repetem as mesmas palavras sem necessidade", "Se introduzem assuntos desconexos", "Um termo é retomado por sinônimo, hiperônimo ou expressão equivalente, evitando repetição", "Se usa apenas linguagem figurada"],
    answer: 2,
    explanation: "Substituir um termo por sinônimo, hiperônimo (ex.: 'flor' por 'rosa') ou expressão equivalente retoma a ideia sem repetição, contribuindo para a coesão."
  },
  {
    id: "ptc11", topic: "pt-coesao", difficulty: "Médio",
    question: "Em 'Os jovens adoram tecnologia. Essa geração está sempre conectada.', a expressão 'Essa geração' retoma:",
    options: ["'tecnologia'", "'conectada'", "'adoram'", "'Os jovens'"],
    answer: 3,
    explanation: "'Essa geração' retoma 'Os jovens' por expressão equivalente, mantendo o referente e evitando repetição. É um caso de coesão por substituição lexical."
  },
  {
    id: "ptc12", topic: "pt-coesao", difficulty: "Médio",
    question: "Assinale a alternativa em que o conectivo está empregado com valor de OPOSIÇÃO.",
    options: ["Aproveitou a viagem, embora estivesse cansado.", "Estudou pouco, mas foi aprovado.", "Como fazia frio, ficou em casa.", "Portanto, devemos estudar."],
    answer: 1,
    explanation: "'Mas' é conectivo adversativo, marcando oposição: estudou pouco, porém foi aprovado. 'Embora' indica concessão; 'como' indica causa; 'portanto' indica conclusão."
  },

  /* ---------------- LOTE EXTRA — LÍNGUA PORTUGUESA: RECURSOS ---------------- */
  {
    id: "ptr7", topic: "pt-recursos", difficulty: "Médio",
    question: "Em 'Ele é um leão para trabalhar', a palavra 'leão' foi empregada em sentido:",
    options: ["Denotativo (literal)", "Conotativo (figurado)", "Pejorativo obrigatório", "Técnico-científico"],
    answer: 1,
    explanation: "No contexto, 'leão' não designa o animal literalmente, mas alguém forte/valente, em sentido conotativo (figurado)."
  },
  {
    id: "ptr8", topic: "pt-recursos", difficulty: "Médio",
    question: "No enunciado 'A menina leu o livro que a professora indicou', o pronome 'que' retoma:",
    options: ["'a menina'", "'a professora'", "'o livro'", "'leu'"],
    answer: 2,
    explanation: "'Que' é pronome relativo e retoma o antecedente 'o livro': a professora indicou o livro. Não retoma 'a menina' nem 'a professora'."
  },
  {
    id: "ptr9", topic: "pt-recursos", difficulty: "Fácil",
    question: "Assinale a alternativa em que a vírgula separa corretamente um vocativo.",
    options: ["João venha, aqui!", "João venha aqui!", "Venha, João aqui.", "João, venha aqui!"],
    answer: 3,
    explanation: "Vocativo é o termo que chama o interlocutor e deve ser isolado por vírgula: 'João, venha aqui!'. As demais posições separam indevidamente termos da oração."
  },
  {
    id: "ptr10", topic: "pt-recursos", difficulty: "Médio",
    question: "No período 'Quando chegamos, a aula já havia começado', a forma 'havia começado' indica:",
    options: ["Ação anterior a outra ação passada (pretérito mais-que-perfeito composto)", "Ação futura", "Presente habitual", "Ordem imperativa"],
    answer: 0,
    explanation: "'Havia começado' é pretérito mais-que-perfeito composto: indica ação ocorrida antes de outra ação passada (chegamos)."
  },
  {
    id: "ptr11", topic: "pt-recursos", difficulty: "Médio",
    question: "A pontuação em 'Não, espere.' altera o sentido em relação a 'Não espere.' porque:",
    options: ["As duas têm exatamente o mesmo sentido", "A primeira expressa negação seguida de pedido para esperar; a segunda é uma ordem para não esperar", "A vírgula não modifica nada", "A primeira é uma pergunta"],
    answer: 1,
    explanation: "Em 'Não, espere', 'não' nega algo anterior e depois vem o pedido 'espere'. Em 'Não espere', 'não' nega o verbo 'esperar': ordem para não esperar. A pontuação muda o sentido."
  },
  {
    id: "ptr12", topic: "pt-recursos", difficulty: "Difícil",
    question: "Em 'As crianças, que estavam cansadas, dormiram cedo', as vírgulas indicam que:",
    options: ["Apenas as crianças cansadas dormiram cedo", "Há um vocativo", "A informação sobre o cansaço é uma explicação adicional sobre todas as crianças", "A oração é restritiva"],
    answer: 2,
    explanation: "Com vírgulas, a oração adjetiva é explicativa: acrescenta a informação de que todas as crianças estavam cansadas. Sem vírgulas, seria restritiva (só as cansadas dormiram cedo)."
  },

  /* ---------------- LOTE EXTRA — LÍNGUA PORTUGUESA: VARIAÇÃO ---------------- */
  {
    id: "ptv7", topic: "pt-variacao", difficulty: "Fácil",
    question: "A variação linguística decorrente da diferença entre épocas (palavras usadas antigamente e hoje) é chamada de:",
    options: ["Regional", "Social", "Situacional", "Histórica"],
    answer: 3,
    explanation: "Variação histórica (ou diacrônica) ocorre ao longo do tempo. Regional é diatópica; social é diastrática; situacional é diafásica."
  },
  {
    id: "ptv8", topic: "pt-variacao", difficulty: "Médio",
    question: "Assinale a alternativa que exemplifica variação regional (diatópica).",
    options: ["Expressões típicas de diferentes regiões do país, como 'mandioca' e 'macaxeira'", "Uso de linguagem formal por um advogado em audiência", "Mudança de estilo ao falar com amigos e com o chefe", "Uso de palavras antigas em documentos"],
    answer: 0,
    explanation: "Variação diatópica é a diferença regional: 'mandioca' e 'macaxeira' designam o mesmo alimento em regiões distintas. As demais alternativas exemplificam estilo, adequação ou variação histórica."
  },
  {
    id: "ptv9", topic: "pt-variacao", difficulty: "Médio",
    question: "Sobre a relação entre oralidade e escrita, é correto afirmar que:",
    options: ["A escrita reproduz exatamente a fala", "A escrita possui características próprias e não deve ser confundida com transcrição da fala", "A fala não tem regras", "A oralidade é sempre inferior à escrita"],
    answer: 1,
    explanation: "Oralidade e escrita são modalidades distintas, cada uma com características próprias. A escrita não é mera transcrição da fala, e não há hierarquia de valor entre elas."
  },
  {
    id: "ptv10", topic: "pt-variacao", difficulty: "Fácil",
    question: "Em uma mensagem informal a um amigo, o uso de gírias é:",
    options: ["Sempre condenável em qualquer situação", "Proibido pela gramática", "Adequado ao contexto, desde que não prejudique a compreensão", "Obrigatório"],
    answer: 2,
    explanation: "A gíria é adequada em contextos informais entre interlocutores próximos, desde que a comunicação funcione. Em contextos formais, pode ser inadequada."
  },
  {
    id: "ptv11", topic: "pt-variacao", difficulty: "Médio",
    question: "Assinale a alternativa em que a linguagem está INADEQUADA ao contexto formal de um ofício.",
    options: ["Informamos que a documentação foi recebida.", "Solicitamos a gentileza de responder até sexta-feira.", "Encaminhamos o processo para análise.", "Fala sério, o prazo já era."],
    answer: 3,
    explanation: "'Fala sério, o prazo já era' é marcadamente informal e inadequada a um ofício. As demais frases usam registro compatível com a comunicação oficial."
  },
  {
    id: "ptv12", topic: "pt-variacao", difficulty: "Médio",
    question: "A afirmação 'não existe língua sem regras' significa que:",
    options: ["Toda variedade linguística possui regras próprias de funcionamento", "Apenas a norma padrão tem regras", "A fala é livre de qualquer sistematização", "As línguas não variam"],
    answer: 0,
    explanation: "Toda variedade é um sistema com regras próprias (fonológicas, morfológicas, sintáticas). O que varia é a valorização social das variedades, não a existência de regras."
  },

  /* ---------------- LOTE EXTRA — LÍNGUA PORTUGUESA: REESCRITA ---------------- */
  {
    id: "ptw7", topic: "pt-reescrita", difficulty: "Médio",
    question: "Assinale a frase com concordância nominal correta.",
    options: ["Segue anexo as cópias do contrato.", "Seguem anexas as cópias do contrato.", "Seguem anexo as cópias do contrato.", "Anexo segue as cópias do contrato."],
    answer: 1,
    explanation: "'Anexo' concorda em gênero e número com 'as cópias' (feminino plural): 'Seguem anexas as cópias'. As demais alternativas faltam com a concordância."
  },
  {
    id: "ptw8", topic: "pt-reescrita", difficulty: "Médio",
    question: "Assinale a alternativa em que a ortografia e a acentuação estão corretas.",
    options: ["O relatorio foi analizado e aprovado.", "O relatório foi analisado e aprovado.", "O relatório foi analizado e aprovado.", "O relatorio foi analisado e aprovado."],
    answer: 1,
    explanation: "O correto é 'relatório' (com acento agudo) e 'analisado' (com s, não z). As demais alternativas trazem pelo menos um erro de acentuação ou ortografia."
  },
  {
    id: "ptw9", topic: "pt-reescrita", difficulty: "Médio",
    question: "Assinale a frase em que a regência nominal está correta.",
    options: ["Tenho necessidade em ajuda.", "Tenho necessidade com ajuda.", "Tenho necessidade de ajuda.", "Tenho necessidade por ajuda."],
    answer: 2,
    explanation: "O substantivo 'necessidade' rege a preposição 'de': 'necessidade de ajuda'. As demais preposições são inadequadas à norma padrão."
  },
  {
    id: "ptw10", topic: "pt-reescrita", difficulty: "Médio",
    question: "Assinale a reescrita que mantém o sentido de 'O projeto, embora caro, foi aprovado'.",
    options: ["O projeto foi aprovado porque era caro.", "O projeto não foi aprovado por ser caro.", "O projeto caro aprovou o orçamento.", "O projeto foi aprovado mesmo sendo caro."],
    answer: 3,
    explanation: "'Embora caro' é concessão: o projeto foi aprovado apesar do custo. 'Mesmo sendo caro' preserva esse sentido. 'Porque era caro' muda a relação para causa."
  },
  {
    id: "ptw11", topic: "pt-reescrita", difficulty: "Médio",
    question: "Assinale a frase correta quanto ao uso do acento grave (crase).",
    options: ["Entreguei o documento à diretora.", "Entreguei o documento à ela.", "Entreguei o documento à pé.", "Entreguei o documento à todos."],
    answer: 0,
    explanation: "Há crase em 'à diretora' (preposição a + artigo a, feminino determinado). Não há crase antes de pronome pessoal ('a ela'), palavra masculina ('a pé') nem pronome indefinido ('a todos')."
  },
  {
    id: "ptw12", topic: "pt-reescrita", difficulty: "Difícil",
    question: "Assinale a alternativa que apresenta reescrita com sentido preservado de 'Não é possível afirmar que o resultado seja definitivo'.",
    options: ["O resultado é definitivamente certo.", "O resultado pode não ser definitivo.", "O resultado nunca será definitivo.", "O resultado é definitivo e inquestionável."],
    answer: 1,
    explanation: "A frase original afirma que não se pode garantir a definitividade do resultado, ou seja, ele pode não ser definitivo. 'Nunca será' é radical demais e as demais afirmam certeza."
  },

  /* ---------------- LOTE EXTRA 2 — HARDWARE ---------------- */
  {
    id: "hw28", topic: "hardware", difficulty: "Médio",
    question: "A unidade GHz indicada em um processador refere-se a:",
    options: ["Capacidade de armazenamento", "Quantidade de núcleos", "Frequência de clock, em bilhões de ciclos por segundo", "Tamanho da memória cache"],
    answer: 2,
    explanation: "GHz (gigahertz) mede a frequência de clock, ou seja, bilhões de ciclos por segundo. Núcleos e cache são características distintas do processador."
  },
  {
    id: "hw29", topic: "hardware", difficulty: "Médio",
    question: "Sobre os tipos de memória, assinale a alternativa correta.",
    options: ["Registradores e cache são mais rápidos que a RAM, que por sua vez é mais rápida que o HD", "O HD é mais rápido que a RAM", "A RAM é mais lenta que o pendrive", "A cache é a memória mais lenta do sistema"],
    answer: 0,
    explanation: "A hierarquia de velocidade é: registradores > cache > RAM > SSD > HD. Quanto mais próxima da CPU, mais rápida e menor é a memória."
  },
  {
    id: "hw30", topic: "hardware", difficulty: "Fácil",
    question: "A fonte de alimentação do computador:",
    options: ["Armazena o sistema operacional", "Converte a corrente alternada da rede em corrente contínua para os componentes", "Executa os programas do usuário", "Faz a comunicação com a internet"],
    answer: 1,
    explanation: "A fonte converte AC (tomada) em DC (tensões contínuas) para alimentar placa-mãe, CPU, discos e demais componentes."
  },
  {
    id: "hw31", topic: "hardware", difficulty: "Médio",
    question: "O POST (Power-On Self-Test) ocorre:",
    options: ["Ao abrir um programa de escritório", "Durante a instalação do sistema operacional", "Na inicialização, testando componentes básicos de hardware", "Somente quando há conexão com a internet"],
    answer: 2,
    explanation: "O POST é executado pela BIOS/UEFI ao ligar o computador, verificando memória, processador e dispositivos essenciais antes de carregar o sistema operacional."
  },
  {
    id: "hw32", topic: "hardware", difficulty: "Fácil",
    question: "O pen drive é um dispositivo de armazenamento:",
    options: ["Volátil, pois perde os dados sem energia", "Óptico, como um CD", "Magnético, como um HD", "Não volátil, baseado em memória flash"],
    answer: 3,
    explanation: "O pen drive usa memória flash, é não volátil e mantém os dados sem energia. CD é óptico e HD é magnético."
  },
  {
    id: "hw33", topic: "hardware", difficulty: "Médio",
    question: "Qual componente costuma armazenar o firmware responsável por iniciar o computador?",
    options: ["A memória RAM", "O chip de ROM/BIOS (ou UEFI)", "O disco rígido externo", "A placa de vídeo"],
    answer: 1,
    explanation: "O firmware de inicialização fica em um chip de ROM (BIOS/UEFI). A RAM é volátil; o disco externo e a placa de vídeo não guardam esse firmware de boot."
  },

  /* ---------------- LOTE EXTRA 2 — SO ---------------- */
  {
    id: "so27", topic: "so", difficulty: "Fácil",
    question: "No Windows, o atalho Win + E abre:",
    options: ["O Gerenciador de Tarefas", "A caixa Executar", "O Explorador de Arquivos", "O menu Iniciar"],
    answer: 2,
    explanation: "Win + E abre o Explorador de Arquivos. O Gerenciador de Tarefas é Ctrl + Shift + Esc; a caixa Executar é Win + R."
  },
  {
    id: "so28", topic: "so", difficulty: "Médio",
    question: "No Linux, o comando rm -r é utilizado para:",
    options: ["Remover arquivos e diretórios recursivamente", "Renomear arquivos", "Listar diretórios", "Criar diretórios"],
    answer: 0,
    explanation: "rm remove arquivos; com -r (recursivo), remove diretórios e todo o seu conteúdo. Renomear é mv; listar é ls; criar diretório é mkdir."
  },
  {
    id: "so29", topic: "so", difficulty: "Fácil",
    question: "O Gerenciador de Tarefas do Windows permite:",
    options: ["Editar textos e planilhas", "Monitorar processos, uso de CPU e memória e encerrar programas", "Criar partições no disco", "Instalar drivers automaticamente"],
    answer: 1,
    explanation: "O Gerenciador de Tarefas mostra processos em execução, uso de recursos e permite encerrar aplicativos. Criar partições é do Gerenciamento de Disco."
  },
  {
    id: "so30", topic: "so", difficulty: "Fácil",
    question: "No Windows, a extensão típica de arquivos executáveis é:",
    options: [".txt", ".jpg", ".pdf", ".exe"],
    answer: 3,
    explanation: ".exe indica arquivo executável no Windows. .txt é texto, .jpg é imagem e .pdf é documento portátil."
  },
  {
    id: "so31", topic: "so", difficulty: "Médio",
    question: "No Linux, o diretório /home normalmente contém:",
    options: ["Arquivos pessoais dos usuários", "Os arquivos do sistema operacional", "Os dispositivos de hardware", "A lixeira do sistema"],
    answer: 0,
    explanation: "/home abriga os diretórios pessoais dos usuários. Arquivos essenciais do sistema ficam em /etc, /bin, /usr; dispositivos aparecem em /dev."
  },
  {
    id: "so32", topic: "so", difficulty: "Difícil",
    question: "Sobre sistemas de arquivos, assinale a alternativa correta.",
    options: ["FAT32 não possui limite de tamanho por arquivo", "FAT32 limita arquivos a cerca de 4 GB", "NTFS não suporta permissões de segurança", "ext4 é o sistema de arquivos padrão do Windows"],
    answer: 1,
    explanation: "FAT32 tem limite de cerca de 4 GB por arquivo. NTFS suporta permissões e criptografia; ext4 é padrão em Linux, não no Windows."
  },

  /* ---------------- LOTE EXTRA 2 — REDES ---------------- */
  {
    id: "rd29", topic: "redes", difficulty: "Médio",
    question: "A topologia em que todos os dispositivos se conectam a um ponto central, como um switch, é chamada de:",
    options: ["Barramento", "Anel", "Estrela", "Malha"],
    answer: 2,
    explanation: "Na topologia estrela, os dispositivos se ligam a um nó central (switch/hub). Barramento usa um cabo comum; anel forma um ciclo; malha interliga vários pontos."
  },
  {
    id: "rd30", topic: "redes", difficulty: "Fácil",
    question: "O cabo de par trançado utiliza, tipicamente, o conector:",
    options: ["RJ-11", "RJ-45", "BNC", "USB"],
    answer: 1,
    explanation: "Cabos de par trançado (Ethernet) usam conector RJ-45. RJ-11 é de telefone; BNC é de cabo coaxial; USB é de periféricos."
  },
  {
    id: "rd31", topic: "redes", difficulty: "Fácil",
    question: "Qual comando é usado para testar a conectividade e medir a latência até outro host?",
    options: ["ping", "ipconfig", "mkdir", "chmod"],
    answer: 0,
    explanation: "ping envia pacotes ICMP e mede o tempo de resposta, testando conectividade e latência. ipconfig mostra configuração; mkdir/chmod são comandos de sistema de arquivos."
  },
  {
    id: "rd32", topic: "redes", difficulty: "Fácil",
    question: "Uma LAN é uma rede:",
    options: ["De longa distância entre países", "Local, de abrangência limitada, como em um prédio ou escritório", "Exclusivamente sem fio", "Que só funciona com a internet"],
    answer: 1,
    explanation: "LAN (Local Area Network) é uma rede local de abrangência limitada. Redes de longa distância são WAN; LAN pode ser com fio, sem fio ou mista."
  },
  {
    id: "rd33", topic: "redes", difficulty: "Médio",
    question: "No Windows, o comando ipconfig serve para:",
    options: ["Exibir a configuração de rede, como IP, máscara e gateway", "Criar usuários", "Formatar o disco", "Instalar programas"],
    answer: 0,
    explanation: "ipconfig exibe (e permite renovar) a configuração de rede, incluindo IP, máscara, gateway e DNS. Não cria usuários nem formata discos."
  },
  {
    id: "rd34", topic: "redes", difficulty: "Médio",
    question: "A máscara de sub-rede 255.255.255.0 corresponde a:",
    options: ["/16 e permite 65.534 hosts", "/24 e permite 254 hosts utilizáveis", "/8 e permite 16 milhões de hosts", "/32 e permite apenas 1 host"],
    answer: 1,
    explanation: "255.255.255.0 tem 24 bits de rede (/24), totalizando 256 endereços: 254 hosts utilizáveis, além de rede e broadcast."
  },

  /* ---------------- LOTE EXTRA 2 — ESCRITÓRIO ---------------- */
  {
    id: "ae28", topic: "escritorio", difficulty: "Fácil",
    question: "No Excel, para somar um intervalo de células usa-se a função:",
    options: ["MÉDIA", "SE", "SOMA", "PROCV"],
    answer: 2,
    explanation: "SOMA soma os valores de um intervalo (ex.: =SOMA(A1:A10)). MÉDIA calcula média; SE testa condição; PROCV busca valores."
  },
  {
    id: "ae29", topic: "escritorio", difficulty: "Fácil",
    question: "A função MÁXIMO, no Excel, retorna:",
    options: ["O menor valor de um intervalo", "O maior valor de um intervalo", "A média dos valores", "A quantidade de células"],
    answer: 1,
    explanation: "MÁXIMO retorna o maior valor do intervalo; MÍNIMO retorna o menor. MÉDIA e CONT.NÚM têm outras funções."
  },
  {
    id: "ae30", topic: "escritorio", difficulty: "Médio",
    question: "No Word, o recurso que gera documentos personalizados combinando um modelo com uma base de dados é:",
    options: ["Mala Direta", "Tabela Dinâmica", "Macro", "Controle de Alterações"],
    answer: 0,
    explanation: "Mala Direta combina um documento-modelo com dados (planilha/lista) para gerar cópias personalizadas, como cartas e etiquetas."
  },
  {
    id: "ae31", topic: "escritorio", difficulty: "Médio",
    question: "No Excel, o símbolo $ em $A$1 serve para:",
    options: ["Indicar erro na fórmula", "Fixar a referência (referência absoluta)", "Somar valores", "Criar um comentário"],
    answer: 1,
    explanation: "$A$1 é referência absoluta: coluna e linha não mudam ao copiar a fórmula. A1 é relativa; $A1 e A$1 são mistas."
  },
  {
    id: "ae32", topic: "escritorio", difficulty: "Fácil",
    question: "Qual atalho desfaz a última ação no Office?",
    options: ["Ctrl + C", "Ctrl + V", "Ctrl + X", "Ctrl + Z"],
    answer: 3,
    explanation: "Ctrl + Z desfaz. Ctrl + C copia, Ctrl + V cola e Ctrl + X recorta."
  },
  {
    id: "ae33", topic: "escritorio", difficulty: "Médio",
    question: "Sobre a Tabela Dinâmica no Excel, assinale a alternativa correta.",
    options: ["Permite resumir e analisar grandes volumes de dados, sem alterar a base original", "Apaga permanentemente os dados originais", "Só funciona com uma única célula", "Substitui o sistema operacional"],
    answer: 0,
    explanation: "A Tabela Dinâmica resume, agrupa e cruza dados de forma interativa, sem modificar a base original. É uma ferramenta de análise, não de exclusão."
  },

  /* ---------------- LOTE EXTRA 2 — INTERNET ---------------- */
  {
    id: "in27", topic: "internet", difficulty: "Fácil",
    question: "Um hyperlink é:",
    options: ["Um elemento que direciona para outra página ou recurso", "Um vírus de computador", "Um tipo de cabo de rede", "Um formato de imagem"],
    answer: 0,
    explanation: "Hyperlink (link) é um elemento clicável que leva a outra página, seção ou recurso. É a base da navegação na web."
  },
  {
    id: "in28", topic: "internet", difficulty: "Fácil",
    question: "HTTP significa:",
    options: ["HyperText Transfer Protocol", "High Transfer Text Program", "Hyper Transfer Text Protocol", "Home Text Transfer Program"],
    answer: 0,
    explanation: "HTTP é a sigla de HyperText Transfer Protocol, protocolo de transferência de hipertexto usado na web (o HTTPS adiciona TLS)."
  },
  {
    id: "in29", topic: "internet", difficulty: "Médio",
    question: "Qual campo de e-mail deve ser usado para enviar a mesma mensagem a várias pessoas sem que os endereços apareçam entre si?",
    options: ["Para", "Cc", "Cco", "Assunto"],
    answer: 2,
    explanation: "Cco (cópia oculta/BCC) envia a mensagem sem revelar os endereços dos destinatários entre si. Cc mostra os endereços a todos."
  },
  {
    id: "in30", topic: "internet", difficulty: "Fácil",
    question: "Download é o processo de:",
    options: ["Enviar dados do dispositivo para o servidor", "Receber dados do servidor para o dispositivo do usuário", "Apagar dados do servidor", "Compactar arquivos no servidor"],
    answer: 1,
    explanation: "Download é receber dados (servidor → usuário). O envio (usuário → servidor) é upload."
  },
  {
    id: "in31", topic: "internet", difficulty: "Médio",
    question: "Uma intranet é:",
    options: ["Uma rede pública mundial", "Um tipo de e-mail", "Uma rede privada interna de uma organização, com acesso restrito", "Um navegador de internet"],
    answer: 2,
    explanation: "Intranet é uma rede privada interna, geralmente acessível apenas por membros da organização, usada para compartilhar informações e serviços."
  },
  {
    id: "in32", topic: "internet", difficulty: "Médio",
    question: "Sobre navegadores e segurança, assinale a alternativa correta.",
    options: ["O cadeado do HTTPS garante que o site é idôneo", "O cadeado do HTTPS indica conexão criptografada, mas não garante que o site seja confiável", "Sites HTTPS não podem ser falsos", "O modo anônimo impede todo rastreamento na rede"],
    answer: 1,
    explanation: "O cadeado indica conexão criptografada via TLS, não a idoneidade do site. Sites falsos também podem usar HTTPS; o modo anônimo não impede rastreamento na rede."
  },

  /* ---------------- LOTE EXTRA 2 — SEGURANÇA ---------------- */
  {
    id: "sg27", topic: "seguranca", difficulty: "Fácil",
    question: "Um antivírus tem como função:",
    options: ["Detectar e remover programas maliciosos", "Aumentar a velocidade da internet", "Criar backups automáticos de arquivos", "Gerenciar usuários do sistema"],
    answer: 0,
    explanation: "O antivírus detecta, bloqueia e remove malwares. Backup e gestão de usuários são funções distintas, embora complementares à segurança."
  },
  {
    id: "sg28", topic: "seguranca", difficulty: "Médio",
    question: "Um ataque de força bruta consiste em:",
    options: ["Enviar e-mails falsos em massa", "Tentar automaticamente várias combinações de senha até acertar", "Criptografar os dados e pedir resgate", "Instalar um programa disfarçado de legítimo"],
    answer: 1,
    explanation: "Força bruta testa muitas combinações de senha de forma automatizada. E-mails falsos são phishing; criptografia com resgate é ransomware; disfarce é trojan."
  },
  {
    id: "sg29", topic: "seguranca", difficulty: "Fácil",
    question: "Criptografia é a técnica que:",
    options: ["Transforma dados em formato ilegível para proteger informações", "Apaga os dados permanentemente", "Compacta arquivos para ocupar menos espaço", "Aumenta a velocidade da rede"],
    answer: 0,
    explanation: "Criptografia codifica os dados com uma chave, tornando-os ilegíveis a quem não tem acesso, protegendo a confidencialidade."
  },
  {
    id: "sg30", topic: "seguranca", difficulty: "Médio",
    question: "Qual prática ajuda a proteger os dados contra perda definitiva?",
    options: ["Usar a mesma senha em todos os sistemas", "Desligar o computador diretamente na tomada", "Manter backups regulares e testados", "Compartilhar arquivos por e-mail pessoal"],
    answer: 2,
    explanation: "Backups regulares e testados permitem recuperar dados após falhas, ataques ou erros. Reutilizar senhas e compartilhar por canais inadequados aumentam o risco."
  },
  {
    id: "sg31", topic: "seguranca", difficulty: "Médio",
    question: "Um certificado digital serve para:",
    options: ["Atestar a identidade de um site ou usuário e viabilizar conexões seguras e assinaturas", "Armazenar arquivos na nuvem", "Compactar imagens", "Acelerar o processador"],
    answer: 0,
    explanation: "O certificado digital vincula uma identidade a uma chave pública, viabilizando HTTPS e assinaturas digitais com autenticidade e integridade."
  },
  {
    id: "sg32", topic: "seguranca", difficulty: "Médio",
    question: "Sobre a LGPD e a segurança da informação, assinale a alternativa correta.",
    options: ["O tratamento de dados deve adotar medidas de segurança para proteger contra acessos não autorizados", "Dados pessoais podem ser divulgados livremente", "A LGPD só se aplica a empresas estrangeiras", "A segurança da informação é responsabilidade exclusiva do setor de TI"],
    answer: 0,
    explanation: "A LGPD exige medidas técnicas e administrativas de segurança. A proteção de dados é responsabilidade de toda a organização, não apenas da TI."
  },

  /* ---------------- LOTE EXTRA 2 — BD E PROGRAMAÇÃO ---------------- */
  {
    id: "bd30", topic: "bd-prog", difficulty: "Fácil",
    question: "Em SQL, qual comando atualiza registros existentes em uma tabela?",
    options: ["INSERT", "UPDATE", "DELETE", "SELECT"],
    answer: 1,
    explanation: "UPDATE altera registros existentes (geralmente com WHERE). INSERT insere, DELETE remove e SELECT consulta."
  },
  {
    id: "bd31", topic: "bd-prog", difficulty: "Médio",
    question: "Em SQL, qual cláusula filtra registros antes do agrupamento?",
    options: ["HAVING", "ORDER BY", "WHERE", "JOIN"],
    answer: 2,
    explanation: "WHERE filtra linhas antes do GROUP BY. HAVING filtra grupos depois do agrupamento; ORDER BY ordena; JOIN combina tabelas."
  },
  {
    id: "bd32", topic: "bd-prog", difficulty: "Fácil",
    question: "Uma chave primária é:",
    options: ["Um campo que identifica unicamente cada registro, sem valores nulos ou duplicados", "Um campo que pode se repetir livremente", "Um campo que sempre aceita nulos", "Um índice opcional sem função de identificação"],
    answer: 0,
    explanation: "A chave primária identifica cada registro de forma única e não admite nulos nem duplicados. Pode ser simples ou composta."
  },
  {
    id: "bd33", topic: "bd-prog", difficulty: "Médio",
    question: "Uma chave estrangeira é:",
    options: ["Um campo que referencia a chave primária de outra tabela", "Um campo que nunca se relaciona com outra tabela", "Um tipo de índice de texto", "Uma senha de acesso ao banco"],
    answer: 0,
    explanation: "A chave estrangeira referencia a chave primária de outra tabela, criando relacionamento e garantindo integridade referencial."
  },
  {
    id: "bd34", topic: "bd-prog", difficulty: "Fácil",
    question: "Em SQL, o comando CREATE TABLE serve para:",
    options: ["Criar uma nova tabela, definindo colunas e tipos", "Consultar dados", "Excluir registros", "Conceder permissões"],
    answer: 0,
    explanation: "CREATE TABLE cria a estrutura da tabela (colunas, tipos e restrições). Consultar é SELECT; excluir registros é DELETE; permissões é GRANT."
  },
  {
    id: "bd35", topic: "bd-prog", difficulty: "Médio",
    question: "Sobre JOIN em SQL, assinale a alternativa correta.",
    options: ["Combina registros de tabelas relacionadas com base em uma condição de junção", "Apaga uma tabela do banco", "Cria um backup automático", "Define a senha do usuário"],
    answer: 0,
    explanation: "JOIN combina linhas de duas ou mais tabelas relacionadas por uma condição (ex.: igualdade entre chave estrangeira e primária)."
  },

  /* ---------------- LOTE EXTRA 2 — IA ---------------- */
  {
    id: "ia27", topic: "ia", difficulty: "Fácil",
    question: "Inteligência Artificial é o campo que busca:",
    options: ["Simular capacidades humanas, como aprender e resolver problemas, em máquinas", "Substituir todos os computadores por calculadoras", "Apenas armazenar dados em nuvem", "Criar redes físicas de computadores"],
    answer: 0,
    explanation: "IA busca desenvolver sistemas capazes de realizar tarefas que exigem inteligência humana, como aprender, raciocinar e reconhecer padrões."
  },
  {
    id: "ia28", topic: "ia", difficulty: "Médio",
    question: "O aprendizado supervisionado utiliza:",
    options: ["Dados sem rótulos", "Dados rotulados, com entrada e saída esperada", "Apenas recompensas e punições", "Nenhum dado de treinamento"],
    answer: 1,
    explanation: "No supervisionado, o modelo aprende com exemplos rotulados (entrada + saída esperada). Sem rótulos é não supervisionado; recompensas caracterizam reforço."
  },
  {
    id: "ia29", topic: "ia", difficulty: "Médio",
    question: "Um modelo de linguagem é treinado principalmente para:",
    options: ["Armazenar arquivos do usuário", "Compreender e gerar texto, prevendo sequências de palavras", "Controlar o hardware do computador", "Gerenciar redes de computadores"],
    answer: 1,
    explanation: "Modelos de linguagem aprendem padrões estatísticos do texto e são usados para compreender e gerar linguagem natural, prevendo o próximo token."
  },
  {
    id: "ia30", topic: "ia", difficulty: "Médio",
    question: "Qual cuidado é essencial ao usar IA no trabalho?",
    options: ["Confiar cegamente em todas as respostas", "Inserir dados sensíveis em qualquer ferramenta pública", "Revisar as respostas e proteger dados sensíveis", "Dispensar a conferência humana"],
    answer: 2,
    explanation: "As respostas da IA podem conter erros (alucinações) e dados sensíveis exigem proteção (LGPD). O uso responsável inclui revisão humana e cuidado com informações."
  },
  {
    id: "ia31", topic: "ia", difficulty: "Médio",
    question: "PLN (Processamento de Linguagem Natural) é o campo da IA que:",
    options: ["Lida com a linguagem humana, como tradução e análise de texto", "Cuida da refrigeração de servidores", "Cria cabos de rede", "Gerencia bancos de dados relacionais"],
    answer: 0,
    explanation: "PLN (NLP) trata da interação entre computadores e linguagem humana: tradução, análise de sentimentos, resumos, chatbots, entre outros."
  },
  {
    id: "ia32", topic: "ia", difficulty: "Médio",
    question: "Sobre alucinação em IA, assinale a alternativa correta.",
    options: ["É uma resposta plausível, porém falsa ou imprecisa, gerada pelo modelo", "É um erro de hardware do computador", "É uma técnica de backup", "É um tipo de firewall"],
    answer: 0,
    explanation: "Alucinação é quando o modelo gera informação que parece convincente, mas está errada ou sem base nos fatos. Por isso a revisão humana é importante."
  },

  /* ---------------- LOTE EXTRA 2 — SUPORTE ---------------- */
  {
    id: "sp29", topic: "suporte", difficulty: "Fácil",
    question: "O objetivo central do atendimento de suporte é:",
    options: ["Resolver a demanda do usuário com eficiência, registro e cordialidade", "Aumentar o número de chamados abertos", "Evitar o contato com o usuário", "Delegar toda demanda ao setor financeiro"],
    answer: 0,
    explanation: "O suporte busca resolver a demanda com eficiência, mantendo registro, comunicação clara e cordialidade, e encaminhando o que for necessário."
  },
  {
    id: "sp30", topic: "suporte", difficulty: "Médio",
    question: "No ITIL, um incidente é:",
    options: ["Uma interrupção ou degradação não planejada de um serviço", "Um pedido padrão de informação", "Uma alteração planejada", "Um elogio do usuário"],
    answer: 0,
    explanation: "Incidente é a interrupção ou degradação não planejada de um serviço. Pedido padrão é requisição; alteração planejada é mudança."
  },
  {
    id: "sp31", topic: "suporte", difficulty: "Médio",
    question: "A gestão de mudanças tem como objetivo:",
    options: ["Controlar alterações no ambiente de TI, avaliando riscos e impactos", "Impedir qualquer alteração na empresa", "Aumentar o número de falhas", "Substituir o atendimento ao usuário"],
    answer: 0,
    explanation: "Gestão de mudanças planeja, avalia riscos e controla alterações para reduzir impactos negativos, sem impedir mudanças necessárias."
  },
  {
    id: "sp32", topic: "suporte", difficulty: "Médio",
    question: "A finalidade de uma base de conhecimento no suporte é:",
    options: ["Armazenar soluções e procedimentos para consulta e reutilização", "Guardar apenas senhas dos usuários", "Substituir todos os técnicos", "Registrar apenas dados financeiros"],
    answer: 0,
    explanation: "A base de conhecimento reúne soluções e procedimentos para agilizar atendimentos e padronizar respostas, sem armazenar senhas ou substituir pessoas."
  },
  {
    id: "sp33", topic: "suporte", difficulty: "Fácil",
    question: "A LGPD é a lei que trata de:",
    options: ["Proteção de dados pessoais (Lei 13.709/2018)", "Trânsito e transporte", "Licitações públicas", "Direitos autorais"],
    answer: 0,
    explanation: "A LGPD (Lei Geral de Proteção de Dados, Lei 13.709/2018) disciplina o tratamento de dados pessoais no Brasil."
  },
  {
    id: "sp34", topic: "suporte", difficulty: "Médio",
    question: "Segundo a LGPD, a ANPD é:",
    options: ["A autoridade nacional que regula e fiscaliza a proteção de dados", "Uma empresa privada de tecnologia", "O titular dos dados", "O operador de dados"],
    answer: 0,
    explanation: "A ANPD (Autoridade Nacional de Proteção de Dados) regula, orienta e fiscaliza o cumprimento da LGPD. Não se confunde com titular ou operador."
  },

  /* ---------------- LOTE EXTRA 2 — LÍNGUA PORTUGUESA: LEITURA ---------------- */
  {
    id: "ptl13", topic: "pt-leitura", difficulty: "Médio",
    question: "A leitura que relaciona o texto ao seu contexto de produção e aos interesses envolvidos é chamada de:",
    options: ["Leitura ingênua", "Leitura crítica", "Leitura silenciosa", "Leitura oral"],
    answer: 1,
    explanation: "Leitura crítica analisa o texto em seu contexto, identificando intenções, interesses e relações de poder, indo além da decodificação."
  },
  {
    id: "ptl14", topic: "pt-leitura", difficulty: "Fácil",
    question: "Em 'Ele chegou atrasado porque perdeu o ônibus', a relação de sentido entre as orações é de:",
    options: ["Oposição", "Causa", "Conclusão", "Finalidade"],
    answer: 1,
    explanation: "'Porque' introduz a causa do atraso: perdeu o ônibus. Oposição seria 'mas'; conclusão 'portanto'; finalidade 'para que'."
  },
  {
    id: "ptl15", topic: "pt-leitura", difficulty: "Médio",
    question: "Qual pergunta melhor orienta a identificação da finalidade de um texto?",
    options: ["Para que esse texto foi produzido?", "Quantas palavras há no texto?", "Quem é o autor do texto?", "Em que ano o texto foi impresso?"],
    answer: 0,
    explanation: "A finalidade é a função comunicativa do texto. Perguntar 'para que foi produzido' ajuda a identificar se informa, convence, instrui, narra ou emociona."
  },
  {
    id: "ptl16", topic: "pt-leitura", difficulty: "Difícil",
    question: "Leia: 'A tecnologia aproxima quem está longe, mas afasta quem está perto.' O enunciado explora:",
    options: ["Uma relação de causa e efeito", "Um paradoxo construído por oposições", "Uma enumeração de exemplos", "Uma instrução de uso"],
    answer: 1,
    explanation: "O enunciado cria um paradoxo ao opor 'aproxima' e 'afasta' em relação a 'longe' e 'perto', produzindo um efeito de contraste e reflexão."
  },
  {
    id: "ptl17", topic: "pt-leitura", difficulty: "Médio",
    question: "Para ser válida, uma inferência deve:",
    options: ["Basear-se em pistas do texto e no contexto, sem extrapolar o que ele autoriza", "Ignorar o texto e usar apenas a opinião do leitor", "Contradizer as informações explícitas", "Depender exclusivamente do título"],
    answer: 0,
    explanation: "Inferência válida é sustentada por pistas textuais e pelo contexto. Não pode contrariar o texto nem se apoiar apenas na opinião do leitor."
  },
  {
    id: "ptl18", topic: "pt-leitura", difficulty: "Médio",
    question: "Ao resumir um texto, é essencial:",
    options: ["Copiar todas as frases do original", "Preservar as ideias principais e a relação lógica entre elas", "Acrescentar opiniões pessoais", "Eliminar a conclusão"],
    answer: 1,
    explanation: "Resumo deve condensar as ideias principais e manter a relação lógica, sem copiar tudo nem inserir opiniões pessoais."
  },

  /* ---------------- LOTE EXTRA 2 — LÍNGUA PORTUGUESA: GÊNEROS ---------------- */
  {
    id: "ptg13", topic: "pt-generos", difficulty: "Médio",
    question: "A diferença entre resumo e resenha é que:",
    options: ["O resumo apresenta as ideias principais; a resenha inclui também apreciação crítica", "São exatamente a mesma coisa", "A resenha apenas copia o texto", "O resumo sempre traz opinião do autor"],
    answer: 0,
    explanation: "Resumo condensa as ideias principais; resenha, além do resumo, apresenta avaliação crítica com argumentos."
  },
  {
    id: "ptg14", topic: "pt-generos", difficulty: "Médio",
    question: "O editorial de um jornal caracteriza-se por:",
    options: ["Expressar a opinião institucional do veículo sobre um tema atual", "Relatar um fato sem qualquer opinião", "Listar instruções de uso", "Narrar uma história fictícia"],
    answer: 0,
    explanation: "O editorial representa a posição do veículo sobre tema relevante, com caráter argumentativo e opinativo institucional."
  },
  {
    id: "ptg15", topic: "pt-generos", difficulty: "Fácil",
    question: "A função predominante de um anúncio publicitário é:",
    options: ["Informar dados científicos", "Persuadir o público a consumir ou adotar algo", "Ensinar um procedimento", "Registrar leis e normas"],
    answer: 1,
    explanation: "A publicidade tem função persuasiva: busca convencer o público a consumir um produto ou adotar uma ideia, usando recursos verbais e visuais."
  },
  {
    id: "ptg16", topic: "pt-generos", difficulty: "Médio",
    question: "Um texto expositivo costuma apresentar:",
    options: ["Apresentação do tema, desenvolvimento explicativo e conclusão", "Apenas diálogos entre personagens", "Somente uma lista de compras", "Uma única frase sem desenvolvimento"],
    answer: 0,
    explanation: "O texto expositivo apresenta e explica um tema de forma organizada: introdução, desenvolvimento e conclusão, sem necessariamente defender uma tese."
  },
  {
    id: "ptg17", topic: "pt-generos", difficulty: "Difícil",
    question: "A intertextualidade é:",
    options: ["O diálogo entre textos, por citação, paródia, alusão e outros recursos", "A ausência de relação entre textos", "Um erro de ortografia", "Um tipo de pontuação"],
    answer: 0,
    explanation: "Intertextualidade é a relação entre textos: citações, paródias, alusões, referências. Um texto dialoga com outros, ampliando sentidos."
  },
  {
    id: "ptg18", topic: "pt-generos", difficulty: "Fácil",
    question: "Um texto instrucional organiza-se, tipicamente, em:",
    options: ["Sequência de passos ou etapas para executar uma tarefa", "Argumentos contra uma tese", "Descrição de personagens", "Versos e estrofes"],
    answer: 0,
    explanation: "Textos instrucionais (manuais, receitas, tutoriais) organizam-se em etapas sequenciais, com verbos no imperativo e linguagem clara."
  },

  /* ---------------- LOTE EXTRA 2 — LÍNGUA PORTUGUESA: COESÃO ---------------- */
  {
    id: "ptc13", topic: "pt-coesao", difficulty: "Fácil",
    question: "Em 'Ele não estudou; por isso, foi reprovado', 'por isso' indica:",
    options: ["Causa", "Consequência", "Oposição", "Condição"],
    answer: 1,
    explanation: "'Por isso' introduz consequência do fato anterior: não estudou → foi reprovado. Causa seria 'porque'; oposição 'mas'."
  },
  {
    id: "ptc14", topic: "pt-coesao", difficulty: "Fácil",
    question: "Em 'Ou você estuda, ou você trabalha', o conectivo 'ou' indica:",
    options: ["Adição", "Conclusão", "Alternância", "Finalidade"],
    answer: 2,
    explanation: "'Ou... ou' marca alternância/exclusão entre opções. Adição seria 'e'; conclusão 'portanto'; finalidade 'para que'."
  },
  {
    id: "ptc15", topic: "pt-coesao", difficulty: "Médio",
    question: "A elipse, como recurso de coesão, consiste em:",
    options: ["Repetir palavras sem necessidade", "Omitir um termo já compreensível no contexto", "Usar apenas sinônimos", "Introduzir um novo assunto"],
    answer: 1,
    explanation: "Elipse é a omissão de um termo que pode ser recuperado pelo contexto, evitando repetições e mantendo a coesão."
  },
  {
    id: "ptc16", topic: "pt-coesao", difficulty: "Fácil",
    question: "Em 'Comprei o carro que sonhava. Ele é vermelho.', o pronome 'Ele' retoma:",
    options: ["o carro", "o sonho", "a compra", "o vermelho"],
    answer: 0,
    explanation: "'Ele' retoma 'o carro', referente anterior. Trata-se de referenciação anafórica por pronome."
  },
  {
    id: "ptc17", topic: "pt-coesao", difficulty: "Médio",
    question: "Assinale a alternativa em que o conectivo estabelece relação de FINALIDADE.",
    options: ["Estudou para que fosse aprovado.", "Estudou, mas não foi aprovado.", "Como estudou, foi aprovado.", "Se estudar, será aprovado."],
    answer: 0,
    explanation: "'Para que' indica finalidade (objetivo). 'Mas' é oposição; 'como' é causa; 'se' é condição."
  },
  {
    id: "ptc18", topic: "pt-coesao", difficulty: "Médio",
    question: "A repetição intencional de palavras em um texto pode:",
    options: ["Reforçar uma ideia ou criar efeito de sentido", "Sempre prejudicar a compreensão", "Eliminar a coesão", "Impedir a progressão temática"],
    answer: 0,
    explanation: "A repetição pode ser recurso expressivo, reforçando ideias ou criando ritmo/ênfase. Não é necessariamente um defeito."
  },

  /* ---------------- LOTE EXTRA 2 — LÍNGUA PORTUGUESA: RECURSOS ---------------- */
  {
    id: "ptr13", topic: "pt-recursos", difficulty: "Médio",
    question: "Em 'O sol sorriu para a cidade', há a figura de linguagem chamada:",
    options: ["Personificação (prosopopeia)", "Hipérbole", "Metonímia", "Eufemismo"],
    answer: 0,
    explanation: "Atribuir ação humana ('sorriu') ao sol é personificação/prosopopeia. Hipérbole é exagero; metonímia é troca por proximidade; eufemismo suaviza."
  },
  {
    id: "ptr14", topic: "pt-recursos", difficulty: "Médio",
    question: "O uso do imperativo em 'Faça sua inscrição' indica:",
    options: ["Orientação, pedido ou ordem ao interlocutor", "Ação passada concluída", "Hipótese irreal", "Descrição de um objeto"],
    answer: 0,
    explanation: "O imperativo expressa ordem, pedido, conselho ou orientação dirigida ao interlocutor. Não indica passado nem hipótese."
  },
  {
    id: "ptr15", topic: "pt-recursos", difficulty: "Médio",
    question: "Em 'Entreguei-lhe o livro', o pronome 'lhe' funciona como:",
    options: ["Sujeito", "Objeto direto", "Objeto indireto", "Adjunto adnominal"],
    answer: 2,
    explanation: "'Lhe' é pronome oblíquo que exerce função de objeto indireto (entreguei o livro A alguém). O objeto direto seria 'o' (Entreguei-o)."
  },
  {
    id: "ptr16", topic: "pt-recursos", difficulty: "Médio",
    question: "Em 'Não sei se ele virá', o 'se' é:",
    options: ["Pronome reflexivo", "Conjunção integrante", "Partícula apassivadora", "Índice de indeterminação do sujeito"],
    answer: 1,
    explanation: "O 'se' introduz uma oração subordinada substantiva objetiva direta ('se ele virá'), funcionando como conjunção integrante."
  },
  {
    id: "ptr17", topic: "pt-recursos", difficulty: "Difícil",
    question: "Em 'Ele falou com a diretora e com o coordenador', a repetição da preposição 'com' serve para:",
    options: ["Garantir clareza na coordenação dos complementos", "Criar uma pergunta", "Indicar futuro", "Marcar o plural"],
    answer: 0,
    explanation: "A repetição da preposição deixa claro que ambos os termos são complementos de 'falou com', evitando ambiguidade na coordenação."
  },
  {
    id: "ptr18", topic: "pt-recursos", difficulty: "Médio",
    question: "Em 'Amanhã, quando você chegar, eu já terei saído', a forma 'terei saído' indica:",
    options: ["Ação futura anterior a outra ação futura", "Ação passada concluída", "Presente habitual", "Ordem imperativa"],
    answer: 0,
    explanation: "'Terei saído' é futuro do presente composto e indica ação que estará concluída antes de outra ação futura (sua chegada)."
  },

  /* ---------------- LOTE EXTRA 2 — LÍNGUA PORTUGUESA: VARIAÇÃO ---------------- */
  {
    id: "ptv13", topic: "pt-variacao", difficulty: "Médio",
    question: "A construção 'nós vai', presente em certas variedades do português, deve ser analisada como:",
    options: ["Erro absoluto, sem qualquer regra", "Variação linguística com regras próprias, embora não corresponda à norma padrão", "Influência de língua estrangeira", "Impossibilidade de comunicação"],
    answer: 1,
    explanation: "É uma variedade com funcionamento próprio, comum em registros informais. Não corresponde à norma padrão, mas não é 'ausência de regras'."
  },
  {
    id: "ptv14", topic: "pt-variacao", difficulty: "Médio",
    question: "A norma-padrão é:",
    options: ["A variedade de prestígio, usada em contextos formais e ensinada na escola", "A única variedade correta da língua", "A fala espontânea dos jovens", "Um conjunto de gírias"],
    answer: 0,
    explanation: "A norma-padrão é a variedade de prestígio, associada à escrita formal e ao ensino, mas não é a única variedade legítima da língua."
  },
  {
    id: "ptv15", topic: "pt-variacao", difficulty: "Fácil",
    question: "Adequar a linguagem significa:",
    options: ["Escolher o registro conforme o contexto, o interlocutor e a finalidade", "Usar sempre a mesma linguagem em qualquer situação", "Falar apenas em linguagem informal", "Evitar a comunicação escrita"],
    answer: 0,
    explanation: "Adequação é ajustar o registro (formal/informal, técnico/coloquial) à situação, ao interlocutor e ao objetivo da comunicação."
  },
  {
    id: "ptv16", topic: "pt-variacao", difficulty: "Médio",
    question: "A variação social (diastrática) relaciona-se a:",
    options: ["Grupos sociais, escolaridade, faixa etária e outros fatores sociais", "Apenas diferenças entre países", "Mudanças ocorridas ao longo dos séculos", "A situação formal ou informal do discurso"],
    answer: 0,
    explanation: "Variação diastrática decorre de fatores sociais (grupo, escolaridade, idade). Regional é diatópica; histórica é diacrônica; situacional é diafásica."
  },
  {
    id: "ptv17", topic: "pt-variacao", difficulty: "Médio",
    question: "O preconceito linguístico pode se manifestar quando:",
    options: ["Se ridiculariza o modo de falar de determinada região ou grupo social", "Se valoriza a diversidade linguística", "Se estuda a norma padrão", "Se registra cientificamente a variação"],
    answer: 0,
    explanation: "Ridicularizar ou desqualificar a fala de um grupo/região é preconceito linguístico, pois trata diferença como inferioridade."
  },
  {
    id: "ptv18", topic: "pt-variacao", difficulty: "Fácil",
    question: "O fato de a língua mudar ao longo do tempo é:",
    options: ["Natural e esperado, caracterizando a variação histórica", "Um sinal de decadência da língua", "Proibido pela gramática", "Um erro dos falantes"],
    answer: 0,
    explanation: "A mudança linguística é natural e contínua, caracterizando a variação histórica (diacrônica). Não significa decadência nem erro."
  },

  /* ---------------- LOTE EXTRA 2 — LÍNGUA PORTUGUESA: REESCRITA ---------------- */
  {
    id: "ptw13", topic: "pt-reescrita", difficulty: "Fácil",
    question: "Assinale a frase com concordância verbal correta.",
    options: ["Os alunos chegou cedo.", "Os aluno chegaram cedo.", "Os alunos chegaram cedo.", "Os aluno chegou cedo."],
    answer: 2,
    explanation: "O verbo concorda com o sujeito 'os alunos' (3ª pessoa do plural): 'chegaram'. As demais alternativas apresentam erro de concordância."
  },
  {
    id: "ptw14", topic: "pt-reescrita", difficulty: "Médio",
    question: "Assinale a frase com emprego correto do pronome.",
    options: ["Entre eu e você, o assunto está resolvido.", "Entre mim e você, o assunto está resolvido.", "Para eu, o assunto está resolvido.", "Sem mim fazer nada, o assunto foi resolvido."],
    answer: 1,
    explanation: "Após preposição, usa-se 'mim' quando não há verbo: 'Entre mim e você'. Com verbo no infinitivo, usa-se 'eu' ('sem eu fazer'). 'Para eu' só antes de verbo."
  },
  {
    id: "ptw15", topic: "pt-reescrita", difficulty: "Médio",
    question: "Assinale a alternativa com uso correto do acento grave (crase).",
    options: ["Refiro-me àquela situação.", "Refiro-me à ele.", "Refiro-me à uma situação.", "Refiro-me à pé."],
    answer: 0,
    explanation: "Há crase em 'àquela' (a + aquela). Não há crase antes de pronome pessoal ('a ele'), de artigo indefinido ('a uma') nem de palavra masculina ('a pé')."
  },
  {
    id: "ptw16", topic: "pt-reescrita", difficulty: "Médio",
    question: "Assinale a frase com concordância verbal correta conforme a norma padrão.",
    options: ["Haviam muitos livros na estante.", "Havia muitos livros na estante.", "Houveram problemas na prova.", "Fazem dois anos que ele saiu."],
    answer: 1,
    explanation: "'Haver' e 'fazer' indicando existência/tempo são impessoais e ficam no singular: 'Havia muitos livros', 'Houve problemas', 'Faz dois anos'."
  },
  {
    id: "ptw17", topic: "pt-reescrita", difficulty: "Difícil",
    question: "Assinale a alternativa que reescreve 'Os alunos que estudaram foram aprovados' mantendo o sentido restritivo.",
    options: ["Os alunos, que estudaram, foram aprovados.", "Somente os alunos que estudaram foram aprovados.", "Os alunos foram aprovados e estudaram.", "Todos os alunos estudaram e foram aprovados."],
    answer: 1,
    explanation: "Sem vírgulas, a oração é restritiva: apenas os alunos que estudaram foram aprovados. 'Somente...' preserva essa restrição; com vírgulas, a oração seria explicativa."
  },
  {
    id: "ptw18", topic: "pt-reescrita", difficulty: "Fácil",
    question: "Assinale a frase com pontuação correta.",
    options: ["Maria minha amiga chegou.", "Maria, minha amiga chegou.", "Maria, minha amiga, chegou.", "Maria minha amiga, chegou."],
    answer: 2,
    explanation: "O aposto explicativo 'minha amiga' deve ser isolado por vírgulas: 'Maria, minha amiga, chegou.'"
  },

  /* ---------------- LOTE EXTRA 3 — HARDWARE ---------------- */
  {
    id: "hw34", topic: "hardware", difficulty: "Fácil",
    question: "Qual componente é responsável por armazenar dados de forma permanente, mantendo-os mesmo com o computador desligado?",
    options: ["Memória RAM", "Memória cache", "Unidade de armazenamento (SSD ou HD)", "Registradores da CPU"],
    answer: 2,
    explanation: "RAM, cache e registradores são memórias voláteis (perdem os dados sem energia). O armazenamento secundário (SSD/HD) mantém os dados de forma persistente."
  },
  {
    id: "hw35", topic: "hardware", difficulty: "Médio",
    question: "A memória cache da CPU caracteriza-se por:",
    options: ["Ser lenta e de grande capacidade, como um HD externo", "Ser uma memória volátil, rápida e pequena, que reduz a latência entre a CPU e a RAM", "Armazenar arquivos permanentemente", "Substituir a fonte de alimentação"],
    answer: 1,
    explanation: "A cache é volátil, muito rápida e pequena, armazenando dados e instruções frequentemente acessados para diminuir a espera da CPU."
  },
  {
    id: "hw36", topic: "hardware", difficulty: "Médio",
    question: "Qual firmware é responsável por inicializar o hardware ao ligar o computador e dar início ao carregamento do sistema operacional?",
    options: ["BIOS/UEFI", "Driver de dispositivo", "Gerenciador de tarefas", "Interpretador de comandos"],
    answer: 0,
    explanation: "BIOS/UEFI realiza o POST, inicializa dispositivos e localiza o carregador de boot do SO. Drivers controlam dispositivos após o SO iniciar."
  },
  {
    id: "hw37", topic: "hardware", difficulty: "Médio",
    question: "A principal função do barramento PCI Express (PCIe) é:",
    options: ["Armazenar arquivos do usuário", "Interligar dispositivos de alta velocidade, como placas de vídeo e SSDs NVMe, à placa-mãe", "Converter corrente alternada em contínua", "Gerenciar permissões de usuários"],
    answer: 1,
    explanation: "PCIe é um barramento serial de alta largura de banda para expansão (GPU, SSD NVMe, placas de rede). Armazenamento é função do SSD/HD e a conversão CA/CC é da fonte."
  },
  {
    id: "hw38", topic: "hardware", difficulty: "Difícil",
    question: "Sobre os SSDs, o que significa NVMe?",
    options: ["Um padrão de formatação de arquivos", "Um tipo de memória volátil", "Um conector exclusivo de HDs magnéticos", "Um protocolo de comunicação de alto desempenho e baixa latência, tipicamente usado sobre PCIe"],
    answer: 3,
    explanation: "NVMe (Non-Volatile Memory Express) é um protocolo otimizado para memória flash, via PCIe. Não é formato de arquivo (NTFS/ext4) nem conector físico (M.2 é formato/conector)."
  },
  {
    id: "hw39", topic: "hardware", difficulty: "Fácil",
    question: "Qual dispositivo converte a corrente alternada (CA) da rede elétrica em corrente contínua (CC) utilizada pelos componentes do computador?",
    options: ["Fonte de alimentação", "No-break", "Estabilizador", "Placa-mãe"],
    answer: 0,
    explanation: "A fonte (PSU) retifica CA em CC e fornece tensões reguladas. O estabilizador ajusta a tensão e o no-break fornece reserva de energia, mas não são os responsáveis pela conversão CA/CC dos componentes."
  },

  /* ---------------- LOTE EXTRA 3 — SISTEMAS OPERACIONAIS ---------------- */
  {
    id: "so33", topic: "so", difficulty: "Fácil",
    question: "Qual é a principal função de um sistema operacional?",
    options: ["Compilar programas-fonte", "Gerenciar os recursos de hardware e oferecer abstração e interface para programas e usuários", "Armazenar dados permanentemente", "Executar apenas cálculos matemáticos"],
    answer: 1,
    explanation: "O SO gerencia CPU, memória, arquivos e dispositivos, servindo de intermediário entre hardware e aplicações. Compilar é tarefa de compiladores e armazenar dados é do armazenamento."
  },
  {
    id: "so34", topic: "so", difficulty: "Médio",
    question: "Em sistemas operacionais, um processo é:",
    options: ["Um programa em execução, com contexto, memória e recursos associados", "Um arquivo de configuração do kernel", "Um tipo de memória cache", "Um dispositivo de entrada e saída"],
    answer: 0,
    explanation: "Programa é um arquivo estático; processo é o programa em execução, com PCB, espaço de endereçamento e recursos alocados."
  },
  {
    id: "so35", topic: "so", difficulty: "Médio",
    question: "Sobre threads de um mesmo processo, é correto afirmar:",
    options: ["Não compartilham nenhum dado entre si", "Compartilham o espaço de endereçamento e recursos do processo, mas possuem pilha e contexto de execução próprios", "Correspondem sempre a processos independentes", "São inevitavelmente mais lentas que processos"],
    answer: 1,
    explanation: "Threads do mesmo processo compartilham memória global, arquivos abertos e código, mas cada uma tem pilha, registradores e estado próprios. São mais leves que processos."
  },
  {
    id: "so36", topic: "so", difficulty: "Médio",
    question: "Qual é a função do escalonador (scheduler) de CPU?",
    options: ["Traduzir endereços virtuais em físicos", "Controlar permissões de acesso a arquivos", "Decidir qual processo ou thread pronto usará a CPU e por quanto tempo", "Compactar dados na memória"],
    answer: 2,
    explanation: "O escalonador escolhe o próximo processo pronto conforme a política (ex.: round-robin, prioridade). Tradução de endereços é da MMU e permissões são do sistema de arquivos."
  },
  {
    id: "so37", topic: "so", difficulty: "Médio",
    question: "O fenômeno do thrashing (trepidação) ocorre quando:",
    options: ["O SO passa a maior parte do tempo movimentando páginas entre RAM e disco devido à escassez de memória física, degradando o desempenho", "O processador aumenta a frequência de clock", "O disco rígido é substituído por SSD", "Vários usuários acessam o mesmo arquivo simultaneamente"],
    answer: 0,
    explanation: "Com pouca memória física, o SO faz swap excessivo de páginas, levando a CPU a esperar E/S quase o tempo todo. O desempenho cai drasticamente."
  },
  {
    id: "so38", topic: "so", difficulty: "Difícil",
    question: "Em sistemas operacionais, um deadlock caracteriza-se por:",
    options: ["Um erro de gravação no disco", "Uma situação em que processos ficam bloqueados permanentemente à espera de recursos retidos por outros processos do ciclo", "Um tipo de interrupção de hardware", "Uma técnica de paginação"],
    answer: 1,
    explanation: "Deadlock surge com condições como exclusão mútua, posse e espera, não preempção e espera circular. Diferente de starvation, o bloqueio é permanente no ciclo."
  },

  /* ---------------- LOTE EXTRA 3 — REDES ---------------- */
  {
    id: "rd35", topic: "redes", difficulty: "Fácil",
    question: "Qual protocolo fornece automaticamente endereços IP e outras configurações de rede aos dispositivos?",
    options: ["DNS", "HTTP", "DHCP", "FTP"],
    answer: 2,
    explanation: "DHCP atribui IP, máscara, gateway e DNS dinamicamente. DNS resolve nomes, HTTP transfere páginas e FTP transfere arquivos."
  },
  {
    id: "rd36", topic: "redes", difficulty: "Fácil",
    question: "A principal função do DNS é:",
    options: ["Traduzir nomes de domínio em endereços IP", "Atribuir endereços MAC aos dispositivos", "Criptografar o tráfego da rede", "Enviar e receber e-mails"],
    answer: 0,
    explanation: "DNS (Domain Name System) resolve nomes como www.gov.br para endereços IP. Endereços MAC são atribuídos na fabricação e criptografia é função do TLS, por exemplo."
  },
  {
    id: "rd37", topic: "redes", difficulty: "Médio",
    question: "No modelo TCP/IP, os protocolos TCP e IP atuam, respectivamente, nas camadas:",
    options: ["Aplicação e transporte", "Transporte e internet", "Internet e transporte", "Enlace e física"],
    answer: 1,
    explanation: "TCP pertence à camada de transporte (portas, conexão, confiabilidade); IP pertence à camada de internet (endereçamento lógico e roteamento)."
  },
  {
    id: "rd38", topic: "redes", difficulty: "Médio",
    question: "Comparando TCP e UDP, assinale a afirmação correta.",
    options: ["Ambos são orientados a conexão e garantem a entrega", "UDP é orientado a conexão e confiável; TCP não", "TCP é orientado a conexão e confiável; UDP não é orientado a conexão e não garante entrega", "TCP é usado em streaming por ter menor latência que UDP"],
    answer: 2,
    explanation: "TCP usa handshake, confirmações e retransmissão (confiável). UDP não estabelece conexão e tem menor overhead/latência, sendo usado em streaming, VoIP e DNS."
  },
  {
    id: "rd39", topic: "redes", difficulty: "Médio",
    question: "Qual é a função típica de um switch de camada 2?",
    options: ["Roteiar pacotes entre redes distintas com base em endereços IP", "Encaminhar quadros Ethernet com base em endereços MAC dentro de uma LAN", "Converter sinais analógicos em digitais", "Atribuir endereços IP automaticamente"],
    answer: 1,
    explanation: "O switch L2 aprende MACs e encaminha quadros na mesma rede local. Roteamento por IP é função do roteador (camada 3); DHCP é serviço de servidor."
  },
  {
    id: "rd40", topic: "redes", difficulty: "Difícil",
    question: "Sobre a rede 192.168.1.0/24, é correto afirmar:",
    options: ["Possui 254 endereços utilizáveis para hosts, pois rede (.0) e broadcast (.255) são reservados", "Possui 256 endereços utilizáveis, todos para hosts", "Sua máscara de sub-rede é 255.255.0.0", "Pertence à classe A de endereçamento"],
    answer: 0,
    explanation: "/24 corresponde a 255.255.255.0, com 2^8 = 256 endereços; 254 utilizáveis para hosts (excluem-se endereço de rede e broadcast). É classe C (privada)."
  },

  /* ---------------- LOTE EXTRA 3 — ESCRITÓRIO ---------------- */
  {
    id: "ae34", topic: "escritorio", difficulty: "Fácil",
    question: "No Microsoft Word (ou LibreOffice Writer), qual recurso facilita a padronização de títulos e a geração automática de sumário?",
    options: ["Mala direta", "Controle de alterações", "Estilos e títulos (Títulos/Heading + Sumário automático)", "Quebra de página"],
    answer: 2,
    explanation: "Aplicar estilos de título permite gerar e atualizar o sumário automaticamente, mantendo a padronização. Mala direta cria documentos personalizados em massa."
  },
  {
    id: "ae35", topic: "escritorio", difficulty: "Médio",
    question: "No Excel/Calc, qual função soma os valores de um intervalo que atendem a um critério?",
    options: ["SOMA (SUM)", "SOMASE (SUMIF)", "CONT.NÚM (COUNT)", "MÉDIA (AVERAGE)"],
    answer: 1,
    explanation: "SOMASE/SUMIF soma apenas as células que satisfazem o critério. Para vários critérios, usa-se SOMASES/SUMIFS."
  },
  {
    id: "ae36", topic: "escritorio", difficulty: "Médio",
    question: "No Excel/Calc, a referência $A$1 é uma referência:",
    options: ["Relativa, que muda ao copiar a fórmula", "Mista, que fixa apenas a coluna", "Absoluta, que mantém coluna e linha ao copiar a fórmula", "Externa, que aponta para outra pasta de trabalho"],
    answer: 2,
    explanation: "O cifrão antes da coluna e da linha ($A$1) fixa ambas na cópia da fórmula. $A1 seria mista (fixa coluna) e A$1 também mista (fixa linha)."
  },
  {
    id: "ae37", topic: "escritorio", difficulty: "Médio",
    question: "No PowerPoint/Impress, qual recurso permite definir layout, fontes e cores para serem aplicados de forma consistente a todos os slides?",
    options: ["Comentários", "Transições", "Slide Mestre (Slide Master)", "Mala direta"],
    answer: 2,
    explanation: "O Slide Mestre concentra os estilos e layouts que os slides herdam, garantindo padronização. Transições são efeitos entre slides."
  },
  {
    id: "ae38", topic: "escritorio", difficulty: "Médio",
    question: "No Excel, o que faz a função PROCV (VLOOKUP)?",
    options: ["Soma valores de uma coluna", "Procura um valor na primeira coluna de um intervalo e retorna um valor da mesma linha em outra coluna", "Conta células vazias", "Ordena a planilha automaticamente"],
    answer: 1,
    explanation: "PROCV/VLOOKUP pesquisa um valor na primeira coluna do intervalo e retorna o dado da coluna especificada na mesma linha. Para busca em qualquer direção, há ÍNDICE+CORRESP/XLOOKUP."
  },
  {
    id: "ae39", topic: "escritorio", difficulty: "Fácil",
    question: "Qual é o formato padrão de arquivo de planilha do LibreOffice Calc?",
    options: [".docx", ".ods", ".pptx", ".odt"],
    answer: 1,
    explanation: ".ods é o formato OpenDocument Spreadsheet. .odt é texto, .docx e .pptx são formatos do Microsoft Office."
  },

  /* ---------------- LOTE EXTRA 3 — INTERNET ---------------- */
  {
    id: "in33", topic: "internet", difficulty: "Fácil",
    question: "O que caracteriza o HTTPS em relação ao HTTP?",
    options: ["É um protocolo exclusivo para e-mails", "É um formato de imagem", "É o HTTP com criptografia via TLS/SSL, protegendo os dados em trânsito", "É um protocolo de rede sem fio"],
    answer: 2,
    explanation: "HTTPS = HTTP sobre TLS/SSL, garantindo confidencialidade e integridade entre navegador e servidor. Não significa que o site seja confiável em conteúdo."
  },
  {
    id: "in34", topic: "internet", difficulty: "Médio",
    question: "No contexto da navegação web, o que são cookies?",
    options: ["Vírus que apagam arquivos do computador", "Componentes físicos do computador", "Pequenos dados armazenados pelo navegador a pedido do site, usados para sessão, preferências ou rastreamento", "Um tipo de firewall"],
    answer: 2,
    explanation: "Cookies são arquivos de texto/dados do site no navegador. Podem ser necessários (sessão) ou usados para rastreamento/publicidade, exigindo controle de privacidade."
  },
  {
    id: "in35", topic: "internet", difficulty: "Fácil",
    question: "Na URL https://www.gov.br/pi/pt-br/assuntos/noticias, qual parte corresponde ao domínio?",
    options: ["https", "www.gov.br", "/pi/pt-br/assuntos/noticias", "noticias"],
    answer: 1,
    explanation: "O domínio é www.gov.br. 'https' é o esquema/protocolo e o restante é o caminho do recurso."
  },
  {
    id: "in36", topic: "internet", difficulty: "Médio",
    question: "Qual método HTTP envia dados no corpo da requisição, em vez de anexá-los à URL?",
    options: ["GET", "HEAD", "DELETE", "POST"],
    answer: 3,
    explanation: "POST envia dados no corpo (ex.: formulários), evitando exposição na URL. GET envia parâmetros na query string. Nenhum dos dois é cifrado por si só — isso depende do HTTPS."
  },
  {
    id: "in37", topic: "internet", difficulty: "Médio",
    question: "Ao receber um e-mail dizendo que sua senha expirou e pedindo para clicar em um link, a conduta mais segura é:",
    options: ["Clicar no link e digitar a senha imediatamente", "Responder ao e-mail informando a senha", "Não clicar no link e acessar o serviço diretamente pelo endereço oficial, conferindo o remetente", "Encaminhar o e-mail para todos os contatos"],
    answer: 2,
    explanation: "É um padrão de phishing. Acessar o site oficialmente e verificar o remetente evita a captura de credenciais. Nunca envie senha por e-mail."
  },
  {
    id: "in38", topic: "internet", difficulty: "Fácil",
    question: "Em um mecanismo de busca, qual operador é usado para procurar uma expressão exata?",
    options: ["-", "OR", "*", "Aspas duplas ('expressão')"],
    answer: 3,
    explanation: "Aspas duplas delimitam a expressão exata. O sinal de menos exclui um termo, OR alterna termos e o asterisco costuma ser curinga."
  },

  /* ---------------- LOTE EXTRA 3 — SEGURANÇA ---------------- */
  {
    id: "sg33", topic: "seguranca", difficulty: "Fácil",
    question: "Phishing é um golpe que consiste em:",
    options: ["Aumentar a velocidade da rede", "Enganar o usuário com mensagens ou sites falsos para obter dados sensíveis", "Criptografar o disco rígido", "Fazer backup dos dados"],
    answer: 1,
    explanation: "Phishing simula comunicações legítimas (bancos, órgãos públicos) para capturar senhas e dados. Criptografia de disco não tem relação com o golpe."
  },
  {
    id: "sg34", topic: "seguranca", difficulty: "Médio",
    question: "A principal função de um firewall é:",
    options: ["Aumentar a largura de banda da internet", "Armazenar senhas de forma segura", "Filtrar o tráfego de rede conforme regras de segurança", "Realizar backup automático em nuvem"],
    answer: 2,
    explanation: "Firewall controla pacotes/conexões de entrada e saída com base em regras (portas, IPs, aplicações). Não elimina vírus nem substitui antivírus/backup."
  },
  {
    id: "sg35", topic: "seguranca", difficulty: "Médio",
    question: "Sobre VPN (Virtual Private Network), é correto afirmar:",
    options: ["Torna o computador imune a malwares", "Substitui o antivírus e o firewall", "Cria um túnel criptografado entre o dispositivo e a rede, protegendo os dados em trânsito", "É um tipo de senha de acesso"],
    answer: 2,
    explanation: "A VPN cifra o tráfego do dispositivo até o servidor VPN, protegendo dados em redes públicas. Não impede infecção por malware nem substitui outras camadas de segurança."
  },
  {
    id: "sg36", topic: "seguranca", difficulty: "Médio",
    question: "A regra de backup 3-2-1 recomenda:",
    options: ["3 cópias dos dados, em 2 mídias diferentes, com 1 cópia fora do local (offsite)", "3 senhas, 2 usuários e 1 computador", "3 antivírus, 2 firewalls e 1 VPN", "3 backups por mês, 2 em nuvem e 1 local"],
    answer: 0,
    explanation: "3 cópias, em 2 tipos de mídia distintos, sendo 1 externa (offsite) reduz riscos de perda por falha, ataque ou desastre local."
  },
  {
    id: "sg37", topic: "seguranca", difficulty: "Médio",
    question: "Em um sistema, a forma adequada de armazenar senhas no banco de dados é:",
    options: ["Texto puro", "Codificação Base64", "Criptografia simétrica reversível simples", "Hash forte com salt (ex.: bcrypt ou Argon2)"],
    answer: 3,
    explanation: "Hash é irreversível e o salt dificulta ataques de tabela/rainbow. Base64 é codificação, não proteção; criptografia reversível permite recuperar a senha."
  },
  {
    id: "sg38", topic: "seguranca", difficulty: "Difícil",
    question: "Qual é a diferença entre autenticação e autorização?",
    options: ["São conceitos sinônimos", "Autenticação verifica a identidade; autorização define o que o usuário autenticado pode acessar/fazer", "Autorização verifica a identidade; autenticação define permissões", "Ambas tratam apenas da criptografia dos dados em repouso"],
    answer: 1,
    explanation: "Autenticação = 'quem é você' (senha, token, biometria). Autorização = 'o que você pode fazer' (permissões/papéis)."
  },

  /* ---------------- LOTE EXTRA 3 — BANCO DE DADOS E PROGRAMAÇÃO ---------------- */
  {
    id: "bd36", topic: "bd-prog", difficulty: "Fácil",
    question: "Em um banco de dados relacional, a chave primária (PK) de uma tabela tem a função de:",
    options: ["Permitir valores nulos", "Criar backup automático", "Definir o índice de compressão", "Identificar unicamente cada registro"],
    answer: 3,
    explanation: "A PK identifica cada linha de forma única e não admite nulos. Garante integridade de entidade."
  },
  {
    id: "bd37", topic: "bd-prog", difficulty: "Fácil",
    question: "Qual comando SQL altera dados já existentes em uma tabela?",
    options: ["SELECT", "CREATE", "ALTER", "UPDATE"],
    answer: 3,
    explanation: "UPDATE modifica registros existentes (geralmente com WHERE). ALTER altera a estrutura da tabela; CREATE cria objetos; SELECT consulta."
  },
  {
    id: "bd38", topic: "bd-prog", difficulty: "Médio",
    question: "Em SQL, o INNER JOIN entre duas tabelas retorna:",
    options: ["Todos os registros da tabela da esquerda, com nulos quando não há correspondência", "Todos os registros de ambas as tabelas sem condição", "Apenas os registros que atendem à condição de junção nas duas tabelas", "Somente as colunas da tabela da direita"],
    answer: 2,
    explanation: "INNER JOIN retorna a interseção conforme a condição ON. LEFT JOIN mantém todos da esquerda; CROSS JOIN combina todos sem condição."
  },
  {
    id: "bd39", topic: "bd-prog", difficulty: "Médio",
    question: "Para que uma tabela esteja na Terceira Forma Normal (3FN), é necessário:",
    options: ["Que não exista chave primária", "Que todos os campos sejam multivalorados", "Que exista apenas uma tabela no banco", "Que esteja na 2FN e não possua dependências transitivas de atributos não-chave em relação à chave"],
    answer: 3,
    explanation: "3FN = 2FN + eliminação de dependências transitivas (atributo não-chave dependendo de outro não-chave). Multivalorados remetem à 1FN."
  },
  {
    id: "bd40", topic: "bd-prog", difficulty: "Médio",
    question: "Nas propriedades ACID de transações, a Durabilidade (D) garante que:",
    options: ["As alterações confirmadas (commit) permanecem persistidas mesmo após falha ou reinício do SGBD", "A transação nunca falha", "As transações sejam executadas em paralelo sem bloqueios", "Os dados são apagados após o commit"],
    answer: 0,
    explanation: "Durabilidade = após o commit, os dados são persistentes (via logs/journal). Atomicidade = tudo ou nada; Consistência = regras respeitadas; Isolamento = transações concorrentes não interferem entre si."
  },
  {
    id: "bd41", topic: "bd-prog", difficulty: "Difícil",
    question: "Qual é o principal efeito da criação de um índice em uma coluna de tabela?",
    options: ["Garante automaticamente a unicidade da coluna", "Elimina a necessidade de chave primária", "Acelera consultas que filtram ou ordenam por essa coluna, com custo adicional de espaço e em operações de escrita", "Reduz o tamanho físico da tabela"],
    answer: 2,
    explanation: "Índices aceleram leituras (WHERE/ORDER BY/JOIN), mas consomem espaço e tornam INSERT/UPDATE/DELETE mais lentos. Unicidade só é automática em índice UNIQUE/constraint."
  },

  /* ---------------- LOTE EXTRA 3 — INTELIGÊNCIA ARTIFICIAL ---------------- */
  {
    id: "ia33", topic: "ia", difficulty: "Fácil",
    question: "O aprendizado de máquina supervisionado caracteriza-se por:",
    options: ["Agrupar dados sem qualquer rótulo", "Treinar com dados rotulados, em que as saídas esperadas são conhecidas", "Usar apenas regras fixas programadas manualmente", "Dispensar dados de treinamento"],
    answer: 1,
    explanation: "No supervisionado há pares entrada-saída (rótulos) para o modelo aprender a mapear. O não supervisionado trabalha sem rótulos (ex.: agrupamento)."
  },
  {
    id: "ia34", topic: "ia", difficulty: "Médio",
    question: "A tarefa de agrupar clientes semelhantes sem rótulos prévios é exemplo de:",
    options: ["Aprendizado supervisionado", "Aprendizado não supervisionado (clustering)", "Programação orientada a objetos", "Compilação"],
    answer: 1,
    explanation: "Clustering é aprendizado não supervisionado, pois descobre grupos pela similaridade sem respostas conhecidas."
  },
  {
    id: "ia35", topic: "ia", difficulty: "Médio",
    question: "O overfitting (sobreajuste) ocorre quando o modelo:",
    options: ["Não consegue aprender nem os dados de treino", "Tem desempenho perfeito em qualquer conjunto", "Aprende demais os dados de treino, inclusive ruído, e generaliza mal para dados novos", "É treinado sem dados"],
    answer: 2,
    explanation: "Overfitting = baixo erro no treino e alto erro em validação/teste. Combate-se com mais dados, regularização, validação cruzada e modelos mais simples."
  },
  {
    id: "ia36", topic: "ia", difficulty: "Médio",
    question: "Sobre modelos de linguagem de grande porte (LLMs), é correto afirmar que:",
    options: ["Suas respostas são sempre verdadeiras e dispensam verificação", "Geram texto a partir de padrões aprendidos e podem produzir informações incorretas (alucinações)", "Não utilizam dados de treinamento", "Funcionam apenas com regras if/else"],
    answer: 1,
    explanation: "LLMs produzem texto estatisticamente plausível, não uma base de fatos garantida; por isso podem 'alucinar' e exigem checagem."
  },
  {
    id: "ia37", topic: "ia", difficulty: "Fácil",
    question: "Em IA generativa, um prompt é:",
    options: ["O arquivo executável do modelo", "Um tipo de placa de vídeo", "O texto ou instrução fornecido ao modelo para orientar a resposta", "O resultado do treinamento"],
    answer: 2,
    explanation: "Prompt é a entrada/instrução do usuário (pergunta, contexto, formato desejado). A saída é a resposta gerada."
  },
  {
    id: "ia38", topic: "ia", difficulty: "Difícil",
    question: "Em uma classificação binária com classes desbalanceadas (ex.: 95% negativos e 5% positivos), qual avaliação é mais adequada?",
    options: ["Apenas acurácia", "Precisão, recall, F1-score e matriz de confusão", "Tamanho do arquivo do modelo", "Tempo de treinamento"],
    answer: 1,
    explanation: "A acurácia pode ser alta apenas por sempre prever a classe majoritária. Precisão, recall, F1 e matriz de confusão mostram o desempenho na classe minoritária."
  },

  /* ---------------- LOTE EXTRA 3 — SUPORTE ---------------- */
  {
    id: "sp35", topic: "suporte", difficulty: "Fácil",
    question: "Na ITIL, qual é a diferença entre incidente e problema?",
    options: ["São sinônimos", "Incidente é a interrupção ou degradação de um serviço; problema é a causa raiz de um ou mais incidentes", "Problema é sempre mais simples que um incidente", "Incidente é uma mudança planejada"],
    answer: 1,
    explanation: "Incidente afeta o serviço agora e deve ser restaurado rapidamente; problema investiga a causa raiz para evitar recorrência."
  },
  {
    id: "sp36", topic: "suporte", difficulty: "Médio",
    question: "Em gestão de serviços de TI, o que é um SLA?",
    options: ["Um tipo de antivírus", "Um protocolo de rede", "Um acordo que define níveis de serviço acordados, como prazos e disponibilidade", "Uma linguagem de programação"],
    answer: 2,
    explanation: "SLA (Service Level Agreement) formaliza metas de atendimento (tempo de resposta/solução, disponibilidade) entre a TI e o cliente."
  },
  {
    id: "sp37", topic: "suporte", difficulty: "Fácil",
    question: "Qual é uma boa prática no registro de um chamado de suporte?",
    options: ["Fechar o chamado sem registrar a solução", "Culpar o usuário no relatório", "Omitir o status do atendimento", "Registrar descrição do problema, ações realizadas e solução final"],
    answer: 3,
    explanation: "O registro completo garante rastreabilidade, histórico para problemas recorrentes e continuidade do atendimento por outros níveis."
  },
  {
    id: "sp38", topic: "suporte", difficulty: "Médio",
    question: "A manutenção preventiva de computadores tem como objetivo:",
    options: ["Corrigir falhas somente depois que o equipamento quebra", "Aumentar os custos de suporte", "Formatar as máquinas mensalmente", "Evitar falhas por meio de verificações, limpezas e atualizações periódicas"],
    answer: 3,
    explanation: "Preventiva antecipa problemas (poeira, atualizações, disco, backups). Corretiva atua após a falha; preditiva monitora indicadores."
  },
  {
    id: "sp39", topic: "suporte", difficulty: "Médio",
    question: "Na gestão de incidentes, o escalonamento (escalation) consiste em:",
    options: ["Excluir o chamado do sistema", "Encaminhar o atendimento a um nível mais especializado ou autorizado quando necessário", "Transferir o problema para o usuário", "Reiniciar o computador do cliente"],
    answer: 1,
    explanation: "Escalonamento funcional leva o caso a especialistas; hierárquico envolve gestores/fornecedores. Serve para cumprir prazos e resolver casos complexos."
  },
  {
    id: "sp40", topic: "suporte", difficulty: "Difícil",
    question: "Sobre a documentação de suporte (tickets), é correto afirmar que:",
    options: ["Serve apenas para fins contábeis", "Pode ser descartada assim que o usuário desliga o computador", "Deve conter informações rastreáveis e status atualizado, permitindo acompanhamento e histórico", "Não precisa identificar o usuário ou o equipamento"],
    answer: 2,
    explanation: "Tickets rastreáveis (solicitante, ativo, histórico, status) permitem gestão, auditoria e base de conhecimento. São registros do serviço, não simples contabilidade."
  },

  /* ---------------- LOTE EXTRA 3 — LÍNGUA PORTUGUESA: LEITURA ---------------- */
  {
    id: "ptl19", topic: "pt-leitura", difficulty: "Fácil",
    question: "Realizar uma leitura crítica de um texto significa:",
    options: ["Aceitar integralmente o que o autor afirma", "Memorizar o texto para repeti-lo", "Questionar argumentos, identificar pressupostos e avaliar a consistência das informações", "Ler apenas o título e o primeiro parágrafo"],
    answer: 2,
    explanation: "Leitura crítica examina o que está dito, como está dito e o que se pretende com isso, avaliando argumentos e possíveis intenções."
  },
  {
    id: "ptl20", topic: "pt-leitura", difficulty: "Médio",
    question: "Em 'O aluno que não entregou o trabalho ficou de recuperação', a informação de que o aluno não entregou o trabalho é:",
    options: ["Explícita, pois está afirmada no texto", "Uma inferência sem pista linguística", "Contrária ao texto", "Uma pressuposição não afirmada"],
    answer: 0,
    explanation: "A oração 'que não entregou o trabalho' está escrita no enunciado: é informação explícita. Não confunda com inferência (dedução a partir do dito)."
  },
  {
    id: "ptl21", topic: "pt-leitura", difficulty: "Médio",
    question: "Leia: 'Depois de três horas de reunião, todos saíram sem uma decisão.' O trecho permite inferir que:",
    options: ["A reunião terminou sem que se chegasse a uma decisão", "A reunião foi cancelada", "Todos decidiram rapidamente", "A decisão foi unânime"],
    answer: 0,
    explanation: "A expressão 'saíram sem uma decisão' indica que o objetivo de decidir não foi alcançado, embora a reunião tenha ocorrido por três horas."
  },
  {
    id: "ptl22", topic: "pt-leitura", difficulty: "Médio",
    question: "A pressuposição presente em 'Pedro parou de fumar' é que:",
    options: ["Pedro nunca fumou", "Pedro fumava anteriormente", "Pedro vai começar a fumar", "Pedro detesta cigarros"],
    answer: 1,
    explanation: "O verbo 'parar de' pressupõe que a ação era praticada antes. A pressuposição é uma informação tomada como verdadeira pelo enunciador."
  },
  {
    id: "ptl23", topic: "pt-leitura", difficulty: "Difícil",
    question: "Em 'A empresa cresceu, mas demitiu funcionários', o conectivo 'mas' indica que o segundo fato:",
    options: ["Confirma o primeiro", "Contraria a expectativa positiva criada pelo primeiro", "É consequência lógica do primeiro", "Indica a causa do primeiro"],
    answer: 1,
    explanation: "'Crescer' cria expectativa de geração de empregos; 'demitiu' quebra essa expectativa. 'Mas' marca oposição/contraste argumentativo."
  },
  {
    id: "ptl24", topic: "pt-leitura", difficulty: "Médio",
    question: "Para localizar uma informação específica em um texto longo, a estratégia mais adequada é:",
    options: ["Ler palavra por palavra desde o início sem objetivo", "Ler apenas a última linha do texto", "Leitura seletiva (skimming/scanning), usando palavras-chave e títulos", "Ignorar subtítulos e negritos"],
    answer: 2,
    explanation: "Skimming dá visão geral; scanning busca termos específicos. Títulos, negritos e palavras-chave orientam a localização rápida da informação."
  },

  /* ---------------- LOTE EXTRA 3 — LÍNGUA PORTUGUESA: GÊNEROS ---------------- */
  {
    id: "ptg19", topic: "pt-generos", difficulty: "Médio",
    question: "Em relação à notícia, a reportagem costuma:",
    options: ["Ser mais curta e sem título", "Aprofundar o tema com contextualização, dados e possíveis fontes variadas", "Não apresentar fatos", "Ser escrita apenas em versos"],
    answer: 1,
    explanation: "A notícia é mais objetiva e breve; a reportagem amplia o tema com entrevistas, dados, antecedentes e consequências."
  },
  {
    id: "ptg20", topic: "pt-generos", difficulty: "Médio",
    question: "O requerimento é um gênero textual pertencente ao domínio:",
    options: ["Jornalístico", "Publicitário", "Literário", "Administrativo/oficial"],
    answer: 3,
    explanation: "Requerimento é um documento administrativo formal para solicitar algo a uma autoridade/instituição. Segue estrutura como identificação, exposição do pedido, data e assinatura."
  },
  {
    id: "ptg21", topic: "pt-generos", difficulty: "Fácil",
    question: "A finalidade predominante de uma receita culinária é:",
    options: ["Emocionar o leitor", "Narrar uma história de ficção", "Defender uma opinião", "Instruir sobre o modo de preparo de um prato"],
    answer: 3,
    explanation: "Receita é gênero instrucional: apresenta ingredientes e sequência de procedimentos (verbos no imperativo/infinitivo)."
  },
  {
    id: "ptg22", topic: "pt-generos", difficulty: "Médio",
    question: "A carta do leitor caracteriza-se por:",
    options: ["Ser escrita por um leitor a um veículo de comunicação, comentando ou opinando sobre conteúdo publicado", "Ser uma obra literária extensa", "Ser um documento exclusivamente jurídico", "Nunca expressar opinião"],
    answer: 0,
    explanation: "É gênero argumentativo do domínio jornalístico: o leitor manifesta concordância, discordância ou esclarecimento sobre matéria publicada."
  },
  {
    id: "ptg23", topic: "pt-generos", difficulty: "Médio",
    question: "O post de blog é um gênero digital que geralmente apresenta:",
    options: ["Linguagem técnica sem interação", "Obrigatoriamente formato impresso", "Estrutura fixa de requerimento", "Título chamativo, texto de extensão variável e possibilidade de comentários"],
    answer: 3,
    explanation: "Posts de blog são publicações digitais, muitas vezes com tom pessoal/informal, links, imagens e espaço para comentários."
  },
  {
    id: "ptg24", topic: "pt-generos", difficulty: "Difícil",
    question: "Assinale a associação correta entre gênero e finalidade.",
    options: ["Verbete de dicionário — definir/explicar o significado de um termo", "Notícia — defender a opinião do autor", "Crônica — instruir sobre montagem de móveis", "Editorial — narrar uma lenda"],
    answer: 0,
    explanation: "Verbete define termos. Notícia informa, editorial opina, crônica aborda fatos do cotidiano com estilo literário e manual instrui."
  },

  /* ---------------- LOTE EXTRA 3 — LÍNGUA PORTUGUESA: COESÃO ---------------- */
  {
    id: "ptc19", topic: "pt-coesao", difficulty: "Médio",
    question: "Em 'O candidato estudou bastante. Assim, conseguiu a aprovação.', o conectivo 'assim' introduz:",
    options: ["Finalidade", "Concessão", "Alternância", "Conclusão"],
    answer: 3,
    explanation: "'Assim' equivale a 'portanto, por isso': tira uma conclusão do que foi dito antes. Finalidade seria 'para que'; concessão, 'embora'."
  },
  {
    id: "ptc20", topic: "pt-coesao", difficulty: "Médio",
    question: "Assinale a alternativa em que o conectivo expressa CONDIÇÃO.",
    options: ["Porque choveu, a prova foi adiada.", "Caso chova, a prova será adiada.", "Embora chova, a prova ocorrerá.", "Choveu, portanto a prova foi adiada."],
    answer: 1,
    explanation: "'Caso' equivale a 'se': introduz condição. 'Porque' é causa, 'embora' é concessão e 'portanto' é conclusão."
  },
  {
    id: "ptc21", topic: "pt-coesao", difficulty: "Médio",
    question: "No período 'Trabalhou tanto que adoeceu', a expressão 'tanto que' indica:",
    options: ["Causa", "Finalidade", "Concessão", "Consequência"],
    answer: 3,
    explanation: "A oração 'que adoeceu' é consequência da intensidade de trabalho ('tanto que'). Causa seria 'porque trabalhou'."
  },
  {
    id: "ptc22", topic: "pt-coesao", difficulty: "Difícil",
    question: "Em 'O governo anunciou medidas. Estas, porém, não agradaram à população.', o pronome 'estas' refere-se a:",
    options: ["À população", "Ao governo", "Às medidas anunciadas", "Às consequências futuras"],
    answer: 2,
    explanation: "'Estas' é anafórico e retoma 'medidas' (termo mais próximo e compatível). 'Porém' marca oposição entre o anúncio e a reação."
  },
  {
    id: "ptc23", topic: "pt-coesao", difficulty: "Médio",
    question: "Em 'Maria foi ao mercado; comprou frutas e legumes; voltou para casa.', qual recurso de coesão atua nas orações seguintes?",
    options: ["Catáfora", "Hipérbole", "Metonímia", "Elipse do sujeito 'Maria'"],
    answer: 3,
    explanation: "O sujeito 'Maria' fica subentendido nas orações seguintes (elipse), mantendo a continuidade sem repetição. Catáfora é a referência antecipada."
  },
  {
    id: "ptc24", topic: "pt-coesao", difficulty: "Médio",
    question: "Em 'Ainda que seja difícil, vale a pena tentar', a locução 'ainda que' estabelece relação de:",
    options: ["Concessão", "Causa", "Condição", "Consequência"],
    answer: 0,
    explanation: "'Ainda que' equivale a 'embora': admite um obstáculo que não impede a conclusão principal. Condição seria 'desde que'/'se'."
  },

  /* ---------------- LOTE EXTRA 3 — LÍNGUA PORTUGUESA: RECURSOS ---------------- */
  {
    id: "ptr19", topic: "pt-recursos", difficulty: "Médio",
    question: "Em 'Li Machado de Assis no ensino médio', a figura de linguagem é:",
    options: ["Hipérbole", "Comparação", "Metonímia (autor pela obra)", "Antítese"],
    answer: 2,
    explanation: "Usa-se o autor para indicar a obra. Na metáfora há comparação implícita; na hipérbole, exagero."
  },
  {
    id: "ptr20", topic: "pt-recursos", difficulty: "Médio",
    question: "Em 'Ele correu como um foguete', ocorre:",
    options: ["Metáfora", "Comparação (símile)", "Metonímia", "Personificação"],
    answer: 1,
    explanation: "A presença do conectivo comparativo 'como' caracteriza comparação. Sem 'como' ('Ele é um foguete'), seria metáfora."
  },
  {
    id: "ptr21", topic: "pt-recursos", difficulty: "Médio",
    question: "A figura que suaviza uma expressão desagradável, como em 'ele passou desta para melhor', é:",
    options: ["Ironia", "Pleonasmo", "Sinestesia", "Eufemismo"],
    answer: 3,
    explanation: "Eufemismo substitui termos duros/desagradáveis por expressões mais suaves (morreu → passou desta para melhor)."
  },
  {
    id: "ptr22", topic: "pt-recursos", difficulty: "Médio",
    question: "A construção 'subir para cima' é exemplo de:",
    options: ["Antítese", "Hipérbole", "Onomatopeia", "Pleonasmo vicioso (redundância)"],
    answer: 3,
    explanation: "Há redundância desnecessária, pois 'subir' já indica movimento para cima. Pleonasmo literário, por sua vez, pode ser intencional e expressivo."
  },
  {
    id: "ptr23", topic: "pt-recursos", difficulty: "Médio",
    question: "Dizer 'Que bela chuva!' durante uma tempestade que alagou a cidade é exemplo de:",
    options: ["Eufemismo", "Metonímia", "Pleonasmo", "Ironia"],
    answer: 3,
    explanation: "A ironia expressa o contrário do que se diz literalmente, apoiada no contexto."
  },
  {
    id: "ptr24", topic: "pt-recursos", difficulty: "Médio",
    question: "Em 'A guerra e a paz dividem o mundo', a figura que contrapõe ideias opostas é:",
    options: ["Pleonasmo", "Metonímia", "Eufemismo", "Antítese"],
    answer: 3,
    explanation: "Antítese contrapõe termos/ideias de sentidos opostos ('guerra' x 'paz')."
  },

  /* ---------------- LOTE EXTRA 3 — LÍNGUA PORTUGUESA: VARIAÇÃO ---------------- */
  {
    id: "ptv19", topic: "pt-variacao", difficulty: "Médio",
    question: "A variação situacional (diafásica) manifesta-se quando o falante:",
    options: ["Altera o registro conforme a situação formal ou informal", "Muda de região geográfica", "Modifica a língua ao longo dos séculos", "Pertence a diferentes grupos sociais"],
    answer: 0,
    explanation: "Diafásica = estilo/registro conforme a situação (formal x informal). Diatópica é regional; diacrônica é histórica; diastrática é social."
  },
  {
    id: "ptv20", topic: "pt-variacao", difficulty: "Fácil",
    question: "Assinale a alternativa adequada a uma comunicação formal, como um ofício.",
    options: ["E aí, mano, beleza?", "Valeu, falou!", "Tô na correria, depois a gente vê.", "Prezado senhor, solicito a gentileza de informar..."],
    answer: 3,
    explanation: "Ofício exige norma padrão, tratamento respeitoso e clareza. Gírias e abreviações são inadequadas nesse contexto."
  },
  {
    id: "ptv21", topic: "pt-variacao", difficulty: "Médio",
    question: "Sobre norma-padrão e variedades linguísticas, é correto afirmar:",
    options: ["Somente a norma-padrão é correta", "Todas as variedades são legítimas, mas a norma-padrão é exigida em determinados contextos formais", "Quem fala variedades não padrão não consegue se comunicar", "A linguagem informal deveria ser proibida"],
    answer: 1,
    explanation: "Não há variedade 'sem regras'; todas cumprem função comunicativa. A norma-padrão é a variedade de prestígio exigida em situações formais."
  },
  {
    id: "ptv22", topic: "pt-variacao", difficulty: "Médio",
    question: "A variação diacrônica (histórica) é exemplificada por:",
    options: ["Sotaques de diferentes regiões", "Gírias de grupos jovens", "Uso de linguagem formal em um ofício", "Palavras que mudaram de forma ou sentido com o tempo, como 'botica' e 'farmácia'"],
    answer: 3,
    explanation: "Diacronia = mudança ao longo do tempo. Sotaques regionais são diatópicos, gírias são diastráticas e o registro formal é diafásico."
  },
  {
    id: "ptv23", topic: "pt-variacao", difficulty: "Difícil",
    question: "Uma campanha que ridicularize o modo de falar de uma região comete:",
    options: ["Preconceito linguístico", "Adequação diafásica", "Mudança diacrônica", "Variação regional legítima"],
    answer: 0,
    explanation: "Tratar a variedade de uma região como inferior/engraçada é preconceito linguístico, pois hierarquiza variedades legítimas."
  },
  {
    id: "ptv24", topic: "pt-variacao", difficulty: "Médio",
    question: "O uso de gírias em letras de música e redes sociais evidencia que:",
    options: ["A língua portuguesa está se degradando", "As gírias são erros que devem ser eliminados", "A língua não possui norma padrão", "A língua se adapta a contextos informais e a grupos sociais, o que é próprio da variação linguística"],
    answer: 3,
    explanation: "Gírias são manifestação de variação (social/situacional) adequada a certos contextos. Não representam empobrecimento nem ausência de norma."
  },

  /* ---------------- LOTE EXTRA 3 — LÍNGUA PORTUGUESA: REESCRITA ---------------- */
  {
    id: "ptw19", topic: "pt-reescrita", difficulty: "Médio",
    question: "Assinale a alternativa com concordância verbal correta.",
    options: ["Faltou poucos minutos para o fim.", "Faltaram poucos minutos para o fim.", "Houveram falhas no sistema.", "Fazem dois anos que ele saiu."],
    answer: 1,
    explanation: "Em 'faltar' com sentido de 'restar', o verbo concorda com o sujeito 'poucos minutos' → 'Faltaram'. 'Haver' e 'fazer' indicando existência/tempo são impessoais: 'Houve falhas', 'Faz dois anos'."
  },
  {
    id: "ptw20", topic: "pt-reescrita", difficulty: "Médio",
    question: "Assinale a alternativa com emprego correto de 'por que / porque / porquê'.",
    options: ["Não sei porquê ele saiu.", "Ele saiu porquê estava cansado.", "Não sei por que ele saiu.", "Ele saiu por que estava cansado."],
    answer: 2,
    explanation: "'Por que' separado = preposição + pronome interrogativo ('Não sei por que ele saiu'). 'Porque' junto = conjunção causal; 'porquê' = substantivo ('o porquê'); 'por quê' = fim da frase."
  },
  {
    id: "ptw21", topic: "pt-reescrita", difficulty: "Difícil",
    question: "Assinale a frase com emprego correto da crase.",
    options: ["Vou à Bahia amanhã.", "Vou a Bahia amanhã.", "Vou à Brasília amanhã.", "Entreguei o livro à ele."],
    answer: 0,
    explanation: "'Bahia' admite artigo (a Bahia), logo a + a = à. 'Brasília' não admite artigo ('a Brasília'); antes de pronome pessoal ('a ele') não há crase."
  },
  {
    id: "ptw22", topic: "pt-reescrita", difficulty: "Médio",
    question: "Assinale a alternativa com regência verbal correta conforme a norma padrão.",
    options: ["Assisti o filme ontem.", "Assisti ao filme ontem.", "Obedeceu o regulamento.", "Preferiu mais estudar do que trabalhar."],
    answer: 1,
    explanation: "'Assistir' no sentido de ver pede preposição 'a' (assistir ao filme). 'Obedecer' pede 'a' (ao regulamento) e 'preferir' pede 'a' (preferir estudar a trabalhar), sem 'mais... do que'."
  },
  {
    id: "ptw23", topic: "pt-reescrita", difficulty: "Fácil",
    question: "Assinale a frase com concordância nominal correta.",
    options: ["Segue anexo as planilhas.", "As planilhas segue anexa.", "Anexo seguem as planilhas.", "Seguem anexas as planilhas."],
    answer: 3,
    explanation: "'Anexo' concorda com o substantivo ('anexas' com 'planilhas') e o verbo concorda com o sujeito 'as planilhas' → 'Seguem anexas'."
  },
  {
    id: "ptw24", topic: "pt-reescrita", difficulty: "Médio",
    question: "Assinale a reescrita que preserva o sentido de 'Ele estudou muito, por isso foi aprovado'.",
    options: ["Ele estudou muito, embora tenha sido aprovado.", "Ele foi aprovado, mas estudou muito.", "Ele estudou muito, ou foi aprovado.", "Ele foi aprovado porque estudou muito."],
    answer: 3,
    explanation: "'Por isso' indica consequência/causa: estudar muito → ser aprovado. 'Porque' mantém a relação causal. 'Embora' e 'mas' mudariam o sentido."
  },

  /* ---------------- HARDWARE E MANUTENÇÃO (EXTRA) ---------------- */
  {
    id: "hw40", topic: "hardware", difficulty: "Fácil",
    question: "Qual componente é responsável por executar as instruções dos programas e coordenar as demais partes do computador?",
    options: ["Unidade Central de Processamento (CPU)", "Memória RAM", "Disco rígido (HD)", "Fonte de alimentação"],
    answer: 0,
    explanation: "A CPU interpreta e executa as instruções e coordena o fluxo de dados entre os componentes. A RAM guarda dados temporários, o HD/SSD guarda permanentemente e a fonte fornece energia."
  },
  {
    id: "hw41", topic: "hardware", difficulty: "Fácil",
    question: "Qual tipo de memória é volátil, ou seja, perde os dados quando o computador é desligado?",
    options: ["Memória RAM", "Memória ROM", "SSD", "Disco rígido (HD)"],
    answer: 0,
    explanation: "A RAM é volátil: seu conteúdo é perdido ao desligar a máquina. ROM, SSD e HD são memórias não voláteis."
  },
  {
    id: "hw42", topic: "hardware", difficulty: "Médio",
    question: "Qual tecnologia de armazenamento utiliza memória flash e não possui partes móveis?",
    options: ["SSD", "HD tradicional", "CD-ROM", "Fita magnética"],
    answer: 0,
    explanation: "O SSD usa memória flash, sem partes móveis, oferecendo mais velocidade e resistência a impactos que o HD magnético."
  },
  {
    id: "hw43", topic: "hardware", difficulty: "Médio",
    question: "Qual conector transmite vídeo digital e áudio por um único cabo para o monitor?",
    options: ["HDMI", "VGA", "PS/2", "RJ-11"],
    answer: 0,
    explanation: "O HDMI transmite vídeo e áudio digitais. O VGA é analógico e não leva áudio; PS/2 é para teclado/mouse e RJ-11 para telefonia."
  },
  {
    id: "hw44", topic: "hardware", difficulty: "Fácil",
    question: "Qual componente converte a corrente alternada da rede elétrica em tensões contínuas adequadas ao computador?",
    options: ["Fonte de alimentação", "Estabilizador", "Nobreak", "Cooler"],
    answer: 0,
    explanation: "A fonte converte a tensão AC da tomada em tensões DC usadas pelos componentes internos."
  },
  {
    id: "hw45", topic: "hardware", difficulty: "Fácil",
    question: "Qual cuidado é essencial antes de abrir o gabinete do computador para manutenção?",
    options: ["Desligar o equipamento e desconectar da tomada", "Manter o computador ligado para testar as peças", "Remover o cooler com o equipamento em funcionamento", "Segurar a fonte de alimentação com as duas mãos"],
    answer: 0,
    explanation: "Antes da manutenção, deve-se desligar e desconectar o equipamento da tomada para evitar choques e danos aos componentes."
  },

  /* ---------------- WINDOWS E LINUX (EXTRA) ---------------- */
  {
    id: "so39", topic: "so", difficulty: "Fácil",
    question: "No Linux, qual comando lista o conteúdo de um diretório?",
    options: ["ls", "cd", "pwd", "mkdir"],
    answer: 0,
    explanation: "'ls' lista arquivos e diretórios; 'cd' muda de diretório; 'pwd' mostra o caminho atual; 'mkdir' cria diretório."
  },
  {
    id: "so40", topic: "so", difficulty: "Fácil",
    question: "No Linux, qual comando exibe o caminho completo do diretório atual?",
    options: ["pwd", "ls", "cd", "rm"],
    answer: 0,
    explanation: "'pwd' (print working directory) mostra o caminho do diretório em que o usuário está."
  },
  {
    id: "so41", topic: "so", difficulty: "Médio",
    question: "No Windows, qual atalho abre diretamente o Gerenciador de Tarefas?",
    options: ["Ctrl + Shift + Esc", "Ctrl + Alt + Del", "Alt + F4", "Win + E"],
    answer: 0,
    explanation: "Ctrl + Shift + Esc abre o Gerenciador de Tarefas diretamente. Ctrl + Alt + Del abre a tela de segurança; Win + E abre o Explorador de Arquivos."
  },
  {
    id: "so42", topic: "so", difficulty: "Médio",
    question: "Qual sistema de arquivos é comum em instalações Linux e suporta journaling?",
    options: ["ext4", "FAT32", "NTFS", "exFAT"],
    answer: 0,
    explanation: "O ext4 é um sistema de arquivos nativo do Linux com suporte a journaling. FAT32 e exFAT têm limitações; NTFS é típico do Windows."
  },
  {
    id: "so43", topic: "so", difficulty: "Fácil",
    question: "No Linux, qual comando permite alterar a senha de um usuário?",
    options: ["passwd", "chmod", "chown", "sudo"],
    answer: 0,
    explanation: "'passwd' altera a senha; 'chmod' muda permissões; 'chown' muda o proprietário; 'sudo' executa comandos com privilégios elevados."
  },
  {
    id: "so44", topic: "so", difficulty: "Fácil",
    question: "Qual é a principal função de um sistema operacional?",
    options: ["Gerenciar os recursos de hardware e software do computador", "Criar planilhas eletrônicas", "Navegar na internet", "Compactar arquivos"],
    answer: 0,
    explanation: "O sistema operacional gerencia recursos (CPU, memória, arquivos, dispositivos) e fornece a base para os programas."
  },

  /* ---------------- REDES DE COMPUTADORES (EXTRA) ---------------- */
  {
    id: "rd41", topic: "redes", difficulty: "Médio",
    question: "Qual protocolo é usado para transferência de arquivos entre cliente e servidor?",
    options: ["FTP", "SMTP", "SNMP", "ICMP"],
    answer: 0,
    explanation: "O FTP transfere arquivos. SMTP envia e-mails, SNMP gerencia dispositivos e ICMP é usado em diagnóstico (ping)."
  },
  {
    id: "rd42", topic: "redes", difficulty: "Médio",
    question: "Em qual camada do modelo OSI atua o protocolo IP?",
    options: ["Camada de rede", "Camada física", "Camada de enlace", "Camada de transporte"],
    answer: 0,
    explanation: "O IP pertence à camada de rede (camada 3), responsável pelo endereçamento lógico e roteamento."
  },
  {
    id: "rd43", topic: "redes", difficulty: "Fácil",
    question: "Quantos bits possui um endereço IPv4?",
    options: ["32 bits", "16 bits", "64 bits", "128 bits"],
    answer: 0,
    explanation: "O IPv4 tem 32 bits, divididos em quatro octetos. O IPv6 possui 128 bits."
  },
  {
    id: "rd44", topic: "redes", difficulty: "Fácil",
    question: "Qual equipamento encaminha pacotes entre redes diferentes com base no endereço IP?",
    options: ["Roteador", "Hub", "Switch", "Repetidor"],
    answer: 0,
    explanation: "O roteador opera na camada de rede e encaminha pacotes entre redes distintas usando endereços IP."
  },
  {
    id: "rd45", topic: "redes", difficulty: "Fácil",
    question: "Qual comando é usado para testar a conectividade com um host na rede?",
    options: ["ping", "ipconfig", "netstat", "tracert"],
    answer: 0,
    explanation: "O 'ping' envia mensagens ICMP para verificar se um host está acessível."
  },
  {
    id: "rd46", topic: "redes", difficulty: "Médio",
    question: "Qual protocolo resolve endereços IP em endereços MAC em uma rede local?",
    options: ["ARP", "DNS", "DHCP", "ICMP"],
    answer: 0,
    explanation: "O ARP descobre o endereço MAC correspondente a um IP na rede local. DNS resolve nomes; DHCP distribui IPs."
  },

  /* ---------------- APLICATIVOS DE ESCRITÓRIO (EXTRA) ---------------- */
  {
    id: "ae40", topic: "escritorio", difficulty: "Fácil",
    question: "No Excel, qual função soma os valores de um intervalo de células?",
    options: ["SOMA", "MÉDIA", "CONT.VALORES", "SE"],
    answer: 0,
    explanation: "A função SOMA (SUM) adiciona os valores do intervalo. MÉDIA calcula a média e CONT.VALORES conta células preenchidas."
  },
  {
    id: "ae41", topic: "escritorio", difficulty: "Fácil",
    question: "Qual símbolo deve iniciar uma fórmula no Excel?",
    options: ["=", "+", "@", "#"],
    answer: 0,
    explanation: "Toda fórmula no Excel começa com o sinal de igual (=)."
  },
  {
    id: "ae42", topic: "escritorio", difficulty: "Médio",
    question: "Qual tipo de referência permanece fixa ao copiar uma fórmula para outras células?",
    options: ["Absoluta ($A$1)", "Relativa (A1)", "Mista (A$1)", "Externa"],
    answer: 0,
    explanation: "A referência absoluta usa '$' antes da coluna e da linha ($A$1) e não se altera ao copiar a fórmula."
  },
  {
    id: "ae43", topic: "escritorio", difficulty: "Fácil",
    question: "No Word, qual recurso ajuda a corrigir erros de ortografia e gramática do texto?",
    options: ["Verificação ortográfica e gramatical", "Mala direta", "Controle de alterações", "Sumário automático"],
    answer: 0,
    explanation: "A verificação ortográfica e gramatical sinaliza e sugere correções de erros no texto."
  },
  {
    id: "ae44", topic: "escritorio", difficulty: "Fácil",
    question: "No PowerPoint, qual tecla inicia a apresentação de slides a partir do primeiro slide?",
    options: ["F5", "F2", "F7", "F12"],
    answer: 0,
    explanation: "F5 inicia a apresentação desde o começo; Shift + F5 começa a partir do slide atual."
  },
  {
    id: "ae45", topic: "escritorio", difficulty: "Fácil",
    question: "Qual é o formato padrão de documento do Microsoft Word a partir da versão 2007?",
    options: [".docx", ".doc", ".txt", ".rtf"],
    answer: 0,
    explanation: "O formato padrão do Word 2007 em diante é o .docx, baseado em XML."
  },

  /* ---------------- INTERNET E CORREIO ELETRÔNICO (EXTRA) ---------------- */
  {
    id: "in39", topic: "internet", difficulty: "Médio",
    question: "Qual campo de um e-mail oculta os destinatários uns dos outros?",
    options: ["Cco (BCC)", "Para (To)", "Cc", "Assunto"],
    answer: 0,
    explanation: "O campo Cco (cópia oculta) envia o e-mail sem revelar os endereços dos demais destinatários."
  },
  {
    id: "in40", topic: "internet", difficulty: "Fácil",
    question: "Em um e-mail profissional, o campo 'Assunto' deve:",
    options: ["Ser claro e objetivo sobre o conteúdo da mensagem", "Ficar sempre vazio", "Conter apenas o nome do remetente", "Ser preenchido com gírias"],
    answer: 0,
    explanation: "O assunto deve resumir de forma clara o tema da mensagem, facilitando a identificação pelo destinatário."
  },
  {
    id: "in41", topic: "internet", difficulty: "Médio",
    question: "Qual é a função do modo de navegação anônima/privada do navegador?",
    options: ["Não salvar histórico e cookies no dispositivo após o uso", "Tornar o usuário invisível na internet", "Aumentar a velocidade da conexão", "Impedir totalmente o rastreamento por sites"],
    answer: 0,
    explanation: "O modo anônimo evita o registro local de histórico e cookies, mas não garante anonimato total nem impede rastreamento pelo provedor."
  },
  {
    id: "in42", topic: "internet", difficulty: "Fácil",
    question: "Ao acessar um site bancário, qual indicação mostra que a conexão é criptografada?",
    options: ["Endereço iniciado por HTTPS e ícone de cadeado", "Endereço iniciado por HTTP", "Ausência de certificado digital", "URL com muitos números"],
    answer: 0,
    explanation: "HTTPS usa TLS para criptografar a conexão; o cadeado indica que o certificado do site foi validado."
  },
  {
    id: "in43", topic: "internet", difficulty: "Médio",
    question: "Qual código de status HTTP indica que a página solicitada não foi encontrada?",
    options: ["404", "200", "301", "500"],
    answer: 0,
    explanation: "404 significa 'não encontrado'; 200 é sucesso; 301 é redirecionamento permanente; 500 é erro interno do servidor."
  },
  {
    id: "in44", topic: "internet", difficulty: "Fácil",
    question: "Qual serviço é exemplo de computação em nuvem para armazenamento de arquivos?",
    options: ["Google Drive", "Microsoft Word", "Adobe Photoshop", "Bloco de Notas"],
    answer: 0,
    explanation: "O Google Drive armazena arquivos na nuvem. Word, Photoshop e Bloco de Notas são aplicativos locais."
  },

  /* ---------------- SEGURANÇA DA INFORMAÇÃO (EXTRA) ---------------- */
  {
    id: "sg39", topic: "seguranca", difficulty: "Fácil",
    question: "Qual tipo de malware criptografa arquivos e exige pagamento de resgate?",
    options: ["Ransomware", "Worm", "Spyware", "Adware"],
    answer: 0,
    explanation: "O ransomware sequestra os dados por criptografia e cobra resgate. Worm se propaga sozinho; spyware espiona; adware exibe anúncios."
  },
  {
    id: "sg40", topic: "seguranca", difficulty: "Fácil",
    question: "Qual prática aumenta significativamente a segurança de uma conta?",
    options: ["Ativar a autenticação em dois fatores", "Usar a mesma senha em todos os sites", "Compartilhar a senha com colegas", "Anotar a senha em local público"],
    answer: 0,
    explanation: "A autenticação em dois fatores exige uma segunda prova de identidade, dificultando acessos indevidos mesmo se a senha vazar."
  },
  {
    id: "sg41", topic: "seguranca", difficulty: "Médio",
    question: "Qual técnica garante autenticidade e integridade de um documento digital?",
    options: ["Assinatura digital", "Compactação", "Digitalização", "Backup em nuvem"],
    answer: 0,
    explanation: "A assinatura digital usa criptografia assimétrica para garantir autoria e integridade do documento."
  },
  {
    id: "sg42", topic: "seguranca", difficulty: "Médio",
    question: "Na estratégia de backup 3-2-1, o que representa o '1'?",
    options: ["Uma cópia armazenada fora do local (off-site)", "Uma única cópia do backup", "Um backup por semana", "Um usuário autorizado"],
    answer: 0,
    explanation: "3-2-1: três cópias dos dados, em dois tipos de mídia, sendo uma delas fora do local (off-site)."
  },
  {
    id: "sg43", topic: "seguranca", difficulty: "Médio",
    question: "Qual é a função principal de um firewall?",
    options: ["Filtrar o tráfego de rede conforme regras de segurança", "Aumentar a velocidade da internet", "Armazenar backups automáticos", "Criptografar arquivos do disco"],
    answer: 0,
    explanation: "O firewall controla o tráfego de entrada e saída, permitindo ou bloqueando conexões conforme regras definidas."
  },
  {
    id: "sg44", topic: "seguranca", difficulty: "Fácil",
    question: "A Lei Geral de Proteção de Dados (LGPD) tem como objetivo principal:",
    options: ["Proteger os dados pessoais dos titulares", "Regular apenas compras online", "Proibir o uso da internet", "Criar impostos sobre dados"],
    answer: 0,
    explanation: "A LGPD estabelece regras para o tratamento de dados pessoais, protegendo direitos e a privacidade dos titulares."
  },

  /* ---------------- BANCO DE DADOS E PROGRAMAÇÃO (EXTRA) ---------------- */
  {
    id: "bd42", topic: "bd-prog", difficulty: "Fácil",
    question: "Qual cláusula SQL filtra os registros retornados por uma consulta?",
    options: ["WHERE", "GROUP BY", "ORDER BY", "HAVING"],
    answer: 0,
    explanation: "WHERE filtra linhas antes do agrupamento; HAVING filtra grupos; ORDER BY ordena e GROUP BY agrupa."
  },
  {
    id: "bd43", topic: "bd-prog", difficulty: "Médio",
    question: "Qual comando SQL retorna apenas valores distintos em uma coluna?",
    options: ["SELECT DISTINCT", "SELECT ALL", "SELECT UNIQUE ROW", "SELECT GROUP"],
    answer: 0,
    explanation: "SELECT DISTINCT elimina linhas duplicadas do resultado."
  },
  {
    id: "bd44", topic: "bd-prog", difficulty: "Fácil",
    question: "Qual comando SQL insere novos registros em uma tabela?",
    options: ["INSERT", "UPDATE", "DELETE", "CREATE"],
    answer: 0,
    explanation: "INSERT adiciona registros; UPDATE altera; DELETE remove; CREATE cria objetos como tabelas."
  },
  {
    id: "bd45", topic: "bd-prog", difficulty: "Fácil",
    question: "Qual é a função de uma chave primária em uma tabela?",
    options: ["Identificar unicamente cada registro", "Permitir valores nulos em todas as linhas", "Armazenar arquivos binários", "Criar automaticamente um backup"],
    answer: 0,
    explanation: "A chave primária identifica de forma única cada linha e não admite valores nulos nem duplicados."
  },
  {
    id: "bd46", topic: "bd-prog", difficulty: "Fácil",
    question: "Em lógica de programação, qual estrutura repete um bloco enquanto a condição for verdadeira?",
    options: ["while", "if", "switch", "break"],
    answer: 0,
    explanation: "O 'while' é uma estrutura de repetição que executa o bloco enquanto a condição permanecer verdadeira."
  },
  {
    id: "bd47", topic: "bd-prog", difficulty: "Difícil",
    question: "Qual propriedade ACID garante que uma transação seja executada por completo ou não seja executada?",
    options: ["Atomicidade", "Consistência", "Isolamento", "Durabilidade"],
    answer: 0,
    explanation: "Atomicidade garante o princípio 'tudo ou nada': se uma parte falhar, a transação é desfeita por completo."
  },

  /* ---------------- INTELIGÊNCIA ARTIFICIAL (EXTRA) ---------------- */
  {
    id: "ia39", topic: "ia", difficulty: "Fácil",
    question: "Qual área da IA treina modelos a partir de dados para realizar previsões?",
    options: ["Machine Learning (aprendizado de máquina)", "Compilação", "Redes de computadores", "Sistemas operacionais"],
    answer: 0,
    explanation: "Machine Learning é a área em que algoritmos aprendem padrões a partir de dados para fazer previsões ou classificações."
  },
  {
    id: "ia40", topic: "ia", difficulty: "Médio",
    question: "O que significa a sigla LLM, associada a ferramentas como ChatGPT?",
    options: ["Modelo de Linguagem de Grande Porte", "Linguagem de Marcação Lógica", "Lista de Links Mapeados", "Leitor de Linhas Múltiplas"],
    answer: 0,
    explanation: "LLM (Large Language Model) é um modelo de linguagem de grande porte treinado com enormes volumes de texto."
  },
  {
    id: "ia41", topic: "ia", difficulty: "Médio",
    question: "Qual área da IA trata da interação entre computadores e a linguagem humana?",
    options: ["Processamento de Linguagem Natural (PLN)", "Visão computacional", "Robótica", "Banco de dados"],
    answer: 0,
    explanation: "PLN (NLP) permite que máquinas compreendam e gerem linguagem humana, como tradução e chatbots."
  },
  {
    id: "ia42", topic: "ia", difficulty: "Médio",
    question: "Qual nome se dá ao fenômeno em que um modelo de IA inventa informações falsas com aparência de verdade?",
    options: ["Alucinação", "Overfitting", "Underfitting", "Dropout"],
    answer: 0,
    explanation: "Alucinação é a geração de informações incorretas ou inexistentes apresentadas de forma convincente."
  },
  {
    id: "ia43", topic: "ia", difficulty: "Médio",
    question: "Qual técnica de aprendizado utiliza dados rotulados para treinar o modelo?",
    options: ["Aprendizado supervisionado", "Aprendizado não supervisionado", "Aprendizado por reforço", "Aprendizado aleatório"],
    answer: 0,
    explanation: "No aprendizado supervisionado, o modelo aprende a partir de exemplos com rótulos (respostas conhecidas)."
  },
  {
    id: "ia44", topic: "ia", difficulty: "Médio",
    question: "Deepfakes são:",
    options: ["Vídeos ou imagens manipulados por IA para simular situações que não ocorreram", "Vírus que apagam arquivos do computador", "Backups profundos de banco de dados", "Redes neurais usadas apenas em jogos"],
    answer: 0,
    explanation: "Deepfakes usam IA para criar ou alterar rostos e vozes, podendo gerar desinformação e riscos à reputação."
  },

  /* ---------------- SUPORTE, ATENDIMENTO E LGPD (EXTRA) ---------------- */
  {
    id: "sp41", topic: "suporte", difficulty: "Médio",
    question: "O que é um OLA (Operational Level Agreement) no contexto de TI?",
    options: ["Um acordo interno entre equipes de TI sobre níveis de serviço", "Um contrato com o cliente final", "Uma lei de proteção de dados", "Um tipo de backup"],
    answer: 0,
    explanation: "O OLA é um acordo interno entre áreas de TI que apoia o cumprimento do SLA firmado com o cliente."
  },
  {
    id: "sp42", topic: "suporte", difficulty: "Fácil",
    question: "Qual é uma das primeiras etapas de um atendimento de suporte técnico?",
    options: ["Registrar e identificar a solicitação do usuário", "Formatar o computador imediatamente", "Substituir todas as peças", "Encerrar o chamado sem análise"],
    answer: 0,
    explanation: "O registro e a identificação da solicitação permitem classificar, priorizar e acompanhar o atendimento."
  },
  {
    id: "sp43", topic: "suporte", difficulty: "Médio",
    question: "Na LGPD, qual base legal depende de manifestação do titular para o tratamento de dados?",
    options: ["Consentimento", "Legítimo interesse", "Cumprimento de obrigação legal", "Execução de contrato"],
    answer: 0,
    explanation: "O consentimento é a manifestação livre, informada e inequívoca do titular autorizando o tratamento de seus dados."
  },
  {
    id: "sp44", topic: "suporte", difficulty: "Médio",
    question: "Quais são exemplos de dados pessoais sensíveis segundo a LGPD?",
    options: ["Origem racial, convicção religiosa, dados de saúde e biometria", "Nome e endereço residencial", "Número de telefone e e-mail", "Cargo e salário"],
    answer: 0,
    explanation: "Dados sensíveis incluem origem racial ou étnica, convicção religiosa, opinião política, saúde, biometria, entre outros."
  },
  {
    id: "sp45", topic: "suporte", difficulty: "Difícil",
    question: "Qual métrica mede o tempo médio para restaurar o serviço após uma falha?",
    options: ["MTTR", "MTBF", "SLA", "KPI"],
    answer: 0,
    explanation: "MTTR (Mean Time To Repair) é o tempo médio de reparo; MTBF é o tempo médio entre falhas."
  },
  {
    id: "sp46", topic: "suporte", difficulty: "Médio",
    question: "O que é a CMDB em gestão de serviços de TI?",
    options: ["Uma base de dados com os itens de configuração e suas relações", "Um tipo de firewall", "Um padrão de backup", "Uma linguagem de programação"],
    answer: 0,
    explanation: "A CMDB (Configuration Management Database) armazena informações sobre itens de configuração e suas dependências."
  },

  /* ---------------- PORTUGUÊS: LEITURA (EXTRA) ---------------- */
  {
    id: "ptl25", topic: "pt-leitura", difficulty: "Médio",
    question: "Leia: 'A informatização dos cartórios reduziu o tempo de emissão de certidões, mas exigiu treinamento dos servidores.' A ideia central é:",
    options: ["A informatização trouxe um benefício e, ao mesmo tempo, uma exigência de capacitação", "Os cartórios foram fechados por falta de servidores", "As certidões passaram a demorar mais para serem emitidas", "O treinamento dos servidores impediu a informatização"],
    answer: 0,
    explanation: "O conectivo 'mas' contrapõe um benefício (redução do tempo) a uma exigência (treinamento); a ideia central reúne os dois aspectos."
  },
  {
    id: "ptl26", topic: "pt-leitura", difficulty: "Médio",
    question: "No trecho 'Embora chovesse forte, a partida de futebol continuou', conclui-se que:",
    options: ["A chuva não impediu a realização da partida", "A partida foi cancelada por causa da chuva", "A chuva começou depois do fim da partida", "A partida só ocorreu porque não chovia"],
    answer: 0,
    explanation: "A conjunção concessiva 'embora' indica que a chuva era um obstáculo, mas não suficiente para interromper a partida."
  },
  {
    id: "ptl27", topic: "pt-leitura", difficulty: "Fácil",
    question: "Um texto que apresenta passo a passo como instalar um programa tem, predominantemente, finalidade:",
    options: ["Instrucional", "Narrativa", "Publicitária", "Argumentativa"],
    answer: 0,
    explanation: "Textos instrucionais orientam o leitor a executar procedimentos, como manuais e tutoriais."
  },
  {
    id: "ptl28", topic: "pt-leitura", difficulty: "Médio",
    question: "Ao avaliar a confiabilidade de uma notícia lida na internet, é recomendável:",
    options: ["Conferir a fonte, a data e a presença da informação em veículos confiáveis", "Compartilhar imediatamente para alertar os amigos", "Considerar verdadeira toda notícia com muitas curtidas", "Ignorar o autor e focar apenas no título"],
    answer: 0,
    explanation: "A checagem de fonte, data e repercussão em veículos confiáveis é prática básica de leitura crítica e combate à desinformação."
  },
  {
    id: "ptl29", topic: "pt-leitura", difficulty: "Médio",
    question: "No trecho 'Muitos candidatos estudam apenas na véspera; poucos mantêm uma rotina constante', a oposição é entre:",
    options: ["Estudo ocasional e rotina constante", "Candidatos aprovados e reprovados", "Estudo em grupo e estudo individual", "Véspera e dia da prova"],
    answer: 0,
    explanation: "O ponto e vírgula separa duas realidades contrastantes: o estudo de última hora (muitos) e a rotina constante (poucos)."
  },
  {
    id: "ptl30", topic: "pt-leitura", difficulty: "Médio",
    question: "A frase 'Ele parou de fumar' pressupõe que:",
    options: ["Ele fumava antes", "Ele nunca fumou", "Ele vai voltar a fumar", "Ele fuma escondido"],
    answer: 0,
    explanation: "O verbo 'parar de' pressupõe uma ação anterior: só se para de algo que já se fazia."
  },

  /* ---------------- PORTUGUÊS: GÊNEROS (EXTRA) ---------------- */
  {
    id: "ptg25", topic: "pt-generos", difficulty: "Fácil",
    question: "Um texto que narra fatos em sequência, com personagens, tempo e espaço, pertence predominantemente ao tipo:",
    options: ["Narrativo", "Descritivo", "Injuntivo", "Dissertativo"],
    answer: 0,
    explanation: "A narração organiza ações em uma sequência temporal, com personagens e cenário."
  },
  {
    id: "ptg26", topic: "pt-generos", difficulty: "Médio",
    question: "A principal característica do texto dissertativo-argumentativo é:",
    options: ["Defender uma tese com argumentos e conclusão", "Contar uma história fictícia", "Ensinar a montar um equipamento", "Descrever apenas características de um objeto"],
    answer: 0,
    explanation: "O texto dissertativo-argumentativo expõe e defende um ponto de vista com argumentação e conclusão."
  },
  {
    id: "ptg27", topic: "pt-generos", difficulty: "Fácil",
    question: "A notícia jornalística tem como característica principal:",
    options: ["Informar um fato atual de forma objetiva", "Expressar a opinião pessoal do repórter", "Ensinar procedimentos técnicos", "Narrar lendas e mitos"],
    answer: 0,
    explanation: "A notícia relata fatos atuais com objetividade, diferente do editorial, que expressa opinião."
  },
  {
    id: "ptg28", topic: "pt-generos", difficulty: "Médio",
    question: "O editorial é um gênero jornalístico que se caracteriza por:",
    options: ["Expressar a opinião do veículo de comunicação sobre um tema", "Relatar apenas dados estatísticos", "Apresentar instruções de uso de produtos", "Narrar a biografia de uma autoridade"],
    answer: 0,
    explanation: "O editorial representa a posição institucional do jornal ou revista, geralmente sem assinatura pessoal."
  },
  {
    id: "ptg29", topic: "pt-generos", difficulty: "Fácil",
    question: "Um e-mail formal enviado a um órgão público deve conter, entre outros elementos:",
    options: ["Assunto claro, saudação, corpo objetivo e despedida", "Apenas o texto, sem assunto nem saudação", "Somente anexos, sem mensagem", "Gírias e abreviações para economizar tempo"],
    answer: 0,
    explanation: "A comunicação formal exige clareza, objetividade e elementos como assunto, saudação, corpo e despedida."
  },
  {
    id: "ptg30", topic: "pt-generos", difficulty: "Fácil",
    question: "O manual de instruções é um exemplo de gênero:",
    options: ["Injuntivo", "Narrativo", "Lírico", "Dramático"],
    answer: 0,
    explanation: "Gêneros injuntivos orientam a execução de ações, com verbos no imperativo ou infinitivo."
  },

  /* ---------------- PORTUGUÊS: COESÃO (EXTRA) ---------------- */
  {
    id: "ptc25", topic: "pt-coesao", difficulty: "Fácil",
    question: "Em 'Estudou muito, portanto foi aprovado', o conectivo 'portanto' estabelece relação de:",
    options: ["Conclusão", "Oposição", "Condição", "Finalidade"],
    answer: 0,
    explanation: "'Portanto' introduz uma conclusão decorrente do que foi afirmado antes."
  },
  {
    id: "ptc26", topic: "pt-coesao", difficulty: "Fácil",
    question: "Em 'Não foi ao trabalho porque estava doente', o conectivo 'porque' indica:",
    options: ["Causa", "Concessão", "Conclusão", "Alternância"],
    answer: 0,
    explanation: "'Porque' introduz a causa do fato expresso na oração principal."
  },
  {
    id: "ptc27", topic: "pt-coesao", difficulty: "Fácil",
    question: "Em 'João chegou. Ele estava cansado', o pronome 'Ele' retoma:",
    options: ["João", "O trabalho", "O cansaço", "A chegada"],
    answer: 0,
    explanation: "O pronome 'ele' retoma o termo anterior 'João', caracterizando uma anáfora."
  },
  {
    id: "ptc28", topic: "pt-coesao", difficulty: "Médio",
    question: "Em 'Embora estivesse cansado, continuou trabalhando', o conectivo 'embora' indica:",
    options: ["Concessão", "Causa", "Consequência", "Finalidade"],
    answer: 0,
    explanation: "'Embora' é conjunção concessiva: admite um fato que poderia impedir a ação, mas não a impede."
  },
  {
    id: "ptc29", topic: "pt-coesao", difficulty: "Médio",
    question: "O uso de sinônimos e expressões equivalentes para evitar repetições contribui para a:",
    options: ["Coesão lexical", "Coesão referencial por elipse", "Pontuação", "Concordância verbal"],
    answer: 0,
    explanation: "A coesão lexical se dá pela seleção de palavras relacionadas (sinônimos, hiperônimos), evitando repetições."
  },
  {
    id: "ptc30", topic: "pt-coesao", difficulty: "Fácil",
    question: "Em 'Comprei o livro e o li em dois dias', o pronome 'o' retoma:",
    options: ["O livro", "Dois dias", "A leitura", "A compra"],
    answer: 0,
    explanation: "O pronome oblíquo 'o' retoma o objeto direto 'o livro', evitando repetição."
  },

  /* ---------------- PORTUGUÊS: RECURSOS LINGUÍSTICOS (EXTRA) ---------------- */
  {
    id: "ptr25", topic: "pt-recursos", difficulty: "Fácil",
    question: "Em 'Ele é forte como um touro', há:",
    options: ["Comparação (símile)", "Metáfora", "Metonímia", "Antítese"],
    answer: 0,
    explanation: "A presença do conectivo comparativo 'como' caracteriza a comparação (símile)."
  },
  {
    id: "ptr26", topic: "pt-recursos", difficulty: "Médio",
    question: "Em 'Maria, minha vizinha, chegou cedo', as vírgulas isolam:",
    options: ["Um aposto explicativo", "Um vocativo", "Uma oração adverbial", "Um predicativo do sujeito"],
    answer: 0,
    explanation: "'Minha vizinha' explica quem é Maria, funcionando como aposto explicativo."
  },
  {
    id: "ptr27", topic: "pt-recursos", difficulty: "Médio",
    question: "Em 'O livro que comprei é bom', o termo 'que' é:",
    options: ["Pronome relativo", "Conjunção integrante", "Pronome pessoal", "Advérbio de intensidade"],
    answer: 0,
    explanation: "'Que' retoma 'o livro' e introduz oração subordinada adjetiva, sendo pronome relativo."
  },
  {
    id: "ptr28", topic: "pt-recursos", difficulty: "Médio",
    question: "Em 'Se eu estudasse, passaria', o verbo 'estudasse' está no:",
    options: ["Pretérito imperfeito do subjuntivo", "Presente do indicativo", "Futuro do pretérito", "Pretérito perfeito"],
    answer: 0,
    explanation: "'Estudasse' é pretérito imperfeito do subjuntivo; 'passaria' é futuro do pretérito."
  },
  {
    id: "ptr29", topic: "pt-recursos", difficulty: "Fácil",
    question: "Em 'Morri de rir com a piada', há:",
    options: ["Hipérbole", "Eufemismo", "Ironia", "Personificação"],
    answer: 0,
    explanation: "A hipérbole é o exagero intencional, como em 'morri de rir'."
  },
  {
    id: "ptr30", topic: "pt-recursos", difficulty: "Médio",
    question: "Assinale a frase pontuada corretamente.",
    options: ["Vou ao mercado e compro frutas.", "Vou ao mercado, e compro frutas.", "Vou, ao mercado e compro frutas.", "Vou ao mercado e, compro frutas."],
    answer: 0,
    explanation: "Não se separa por vírgula o sujeito do predicado nem orações coordenadas aditivas curtas sem necessidade."
  },

  /* ---------------- PORTUGUÊS: VARIAÇÃO (EXTRA) ---------------- */
  {
    id: "ptv25", topic: "pt-variacao", difficulty: "Médio",
    question: "A variação linguística relacionada à região do falante é chamada de:",
    options: ["Diatópica (regional)", "Diastrática (social)", "Diafásica (registro)", "Histórica"],
    answer: 0,
    explanation: "A variação diatópica ocorre entre regiões; a diastrática, entre grupos sociais; a diafásica, conforme o registro."
  },
  {
    id: "ptv26", topic: "pt-variacao", difficulty: "Fácil",
    question: "A norma-padrão da língua portuguesa deve ser utilizada, preferencialmente:",
    options: ["Em contextos formais e textos oficiais", "Em todas as situações, inclusive conversas informais", "Apenas em mensagens de celular", "Somente em textos literários"],
    answer: 0,
    explanation: "A norma-padrão é exigida em situações formais, como documentos oficiais e provas; na fala informal, outras variedades são adequadas."
  },
  {
    id: "ptv27", topic: "pt-variacao", difficulty: "Médio",
    question: "A construção 'nós vai' em lugar de 'nós vamos' é exemplo de:",
    options: ["Variação linguística, não necessariamente erro absoluto", "Ausência total de comunicação", "Língua estrangeira", "Erro que impede qualquer compreensão"],
    answer: 0,
    explanation: "Trata-se de uma variedade linguística marcada socialmente; o juízo de erro deve considerar a norma e o contexto."
  },
  {
    id: "ptv28", topic: "pt-variacao", difficulty: "Médio",
    question: "A variação diafásica está relacionada:",
    options: ["Ao registro formal ou informal conforme a situação", "À região geográfica do falante", "À idade do falante", "À profissão do falante"],
    answer: 0,
    explanation: "A variação diafásica depende do grau de formalidade e da situação comunicativa."
  },
  {
    id: "ptv29", topic: "pt-variacao", difficulty: "Médio",
    question: "Considerar uma variedade linguística 'errada' sem analisar o contexto é um exemplo de:",
    options: ["Preconceito linguístico", "Norma-padrão", "Coesão textual", "Concordância verbal"],
    answer: 0,
    explanation: "O preconceito linguístico desqualifica variedades legítimas sem considerar contexto e adequação."
  },
  {
    id: "ptv30", topic: "pt-variacao", difficulty: "Médio",
    question: "Assinale a frase adequada à norma-padrão.",
    options: ["Faz dois anos que trabalho aqui.", "Fazem dois anos que trabalho aqui.", "Houveram dois anos de espera.", "Fazem dois anos de espera."],
    answer: 0,
    explanation: "O verbo 'fazer' indicando tempo decorrido é impessoal e fica na 3ª pessoa do singular: 'Faz dois anos'."
  },

  /* ---------------- PORTUGUÊS: REESCRITA (EXTRA) ---------------- */
  {
    id: "ptw25", topic: "pt-reescrita", difficulty: "Fácil",
    question: "Assinale a grafia correta.",
    options: ["Exceção", "Excessão", "Exeção", "Eceção"],
    answer: 0,
    explanation: "A forma correta é 'exceção', com 'c' e 'ç'."
  },
  {
    id: "ptw26", topic: "pt-reescrita", difficulty: "Médio",
    question: "Assinale a palavra grafada corretamente.",
    options: ["Ideia", "Idéia", "Ideía", "Ídeia"],
    answer: 0,
    explanation: "Após o Acordo Ortográfico, não se acentua o ditongo 'ei' em palavras paroxítonas como 'ideia'."
  },
  {
    id: "ptw27", topic: "pt-reescrita", difficulty: "Médio",
    question: "Assinale o uso correto da crase.",
    options: ["Vou à escola.", "Vou a escola.", "Vou à pé.", "Vou à trabalhar."],
    answer: 0,
    explanation: "Há crase antes de substantivo feminino determinado: 'Vou à escola'. Não há antes de palavra masculina ('a pé') nem de verbo."
  },
  {
    id: "ptw28", topic: "pt-reescrita", difficulty: "Médio",
    question: "Assinale a frase com concordância verbal correta.",
    options: ["Havia muitos candidatos na sala.", "Haviam muitos candidatos na sala.", "Houveram muitos candidatos na sala.", "Haviam candidato na sala."],
    answer: 0,
    explanation: "O verbo 'haver' no sentido de existir é impessoal e fica no singular: 'Havia muitos candidatos'."
  },
  {
    id: "ptw29", topic: "pt-reescrita", difficulty: "Médio",
    question: "Assinale a frase com regência verbal correta.",
    options: ["Assisti ao filme.", "Assisti o filme.", "Assisti no filme.", "Assisti pelo filme."],
    answer: 0,
    explanation: "'Assistir' no sentido de ver exige a preposição 'a': 'Assistir ao filme'."
  },
  {
    id: "ptw30", topic: "pt-reescrita", difficulty: "Médio",
    question: "Assinale a reescrita que preserva o sentido de 'O servidor foi elogiado por ter cumprido o prazo'.",
    options: ["O servidor foi elogiado porque cumpriu o prazo.", "O servidor foi elogiado, embora tenha cumprido o prazo.", "O servidor foi elogiado, mas cumpriu o prazo.", "O servidor foi elogiado para cumprir o prazo."],
    answer: 0,
    explanation: "'Por ter cumprido' indica causa; 'porque cumpriu' mantém a relação causal. 'Embora' e 'mas' mudariam o sentido."
  },

  /* ---------------- LÍNGUA PORTUGUESA: BLOCOS ESTILO COPESE (5 ALTERNATIVAS) ---------------- */
  {
    id: "ptl31", topic: "pt-leitura", difficulty: "Médio",
    question: "Leia o texto que segue e responda às questões de 01 a 10.\n\nEnchentes no Piauí: solidariedade e críticas a demora no auxílio às vítimas\n\nNas últimas semanas, as fortes chuvas que atingiram o município deixaram centenas de famílias desabrigadas. A Defesa Civil, que havia sido avisada com antecedência, organizou abrigos em escolas e ginásios, mas o auxílio às vítimas chegou lentamente. Moradores afirmam que vários bairros permaneceram sem energia elétrica por mais de três dias e que ninguém esperava uma cheia daquele nível. No último dia 5, o rio que corta a cidade atingiu a maior cota já registrada.\n\nSegundo a prefeitura, responsável pela contratação das equipes de resgate, o atraso decorreu da falta de barcos e de veículos apropriados. Ainda assim, voluntários de cidades vizinhas passaram a organizar campanhas de doação e distribuíram água, alimentos e roupas aos desabrigados. 'Não podemos esperar tudo do poder público', disse a professora Maria Alves, uma das coordenadoras do movimento. Histórias de solidariedade multiplicaram-se nas redes sociais, embora o país inteiro acompanhasse as imagens com apreensão.\n\nEspecialistas ouvidos pela reportagem explicam que a prevenção é possível e relativamente fácil: mapear áreas de risco, manter sistemas de alerta em funcionamento e treinar moradores para agir nas primeiras horas de uma emergência. Para eles, o país já dispõe de conhecimento técnico suficiente; falta, muitas vezes, transformar esse conhecimento em políticas públicas permanentes.\n\nNo título do texto, há um desvio quanto:",
    options: ["ao uso de pontuação.","ao uso de letra maiúscula.","ao uso de letra minúscula.","ao uso da crase.","à concordância nominal."],
    answer: 3,
    explanation: "No título, 'críticas a demora' deveria ser 'críticas à demora': a preposição 'a', exigida por 'críticas', funde-se com o artigo definido 'a' que antecede o substantivo feminino 'demora'. As demais construções do título estão corretas."
  },
  {
    id: "ptl32", topic: "pt-leitura", difficulty: "Fácil",
    question: "Leia o texto que segue e responda às questões de 01 a 10.\n\nEnchentes no Piauí: solidariedade e críticas a demora no auxílio às vítimas\n\nNas últimas semanas, as fortes chuvas que atingiram o município deixaram centenas de famílias desabrigadas. A Defesa Civil, que havia sido avisada com antecedência, organizou abrigos em escolas e ginásios, mas o auxílio às vítimas chegou lentamente. Moradores afirmam que vários bairros permaneceram sem energia elétrica por mais de três dias e que ninguém esperava uma cheia daquele nível. No último dia 5, o rio que corta a cidade atingiu a maior cota já registrada.\n\nSegundo a prefeitura, responsável pela contratação das equipes de resgate, o atraso decorreu da falta de barcos e de veículos apropriados. Ainda assim, voluntários de cidades vizinhas passaram a organizar campanhas de doação e distribuíram água, alimentos e roupas aos desabrigados. 'Não podemos esperar tudo do poder público', disse a professora Maria Alves, uma das coordenadoras do movimento. Histórias de solidariedade multiplicaram-se nas redes sociais, embora o país inteiro acompanhasse as imagens com apreensão.\n\nEspecialistas ouvidos pela reportagem explicam que a prevenção é possível e relativamente fácil: mapear áreas de risco, manter sistemas de alerta em funcionamento e treinar moradores para agir nas primeiras horas de uma emergência. Para eles, o país já dispõe de conhecimento técnico suficiente; falta, muitas vezes, transformar esse conhecimento em políticas públicas permanentes.\n\nO assunto principal do texto é:",
    options: ["as causas meteorológicas das enchentes na região.","a atuação desastrosa dos voluntários durante as chuvas.","a demora no auxílio às vítimas das chuvas e a necessidade de prevenção.","a falta de escolas e ginásios para abrigar as famílias.","o trabalho da Defesa Civil em cidades vizinhas."],
    answer: 2,
    explanation: "O texto centra-se na lentidão do auxílio oficial às vítimas das chuvas, na mobilização de voluntários e na defesa da prevenção como política permanente. As demais alternativas trazem informações secundárias ou não afirmadas pelo texto."
  },
  {
    id: "ptl33", topic: "pt-leitura", difficulty: "Médio",
    question: "Leia o texto que segue e responda às questões de 01 a 10.\n\nEnchentes no Piauí: solidariedade e críticas a demora no auxílio às vítimas\n\nNas últimas semanas, as fortes chuvas que atingiram o município deixaram centenas de famílias desabrigadas. A Defesa Civil, que havia sido avisada com antecedência, organizou abrigos em escolas e ginásios, mas o auxílio às vítimas chegou lentamente. Moradores afirmam que vários bairros permaneceram sem energia elétrica por mais de três dias e que ninguém esperava uma cheia daquele nível. No último dia 5, o rio que corta a cidade atingiu a maior cota já registrada.\n\nSegundo a prefeitura, responsável pela contratação das equipes de resgate, o atraso decorreu da falta de barcos e de veículos apropriados. Ainda assim, voluntários de cidades vizinhas passaram a organizar campanhas de doação e distribuíram água, alimentos e roupas aos desabrigados. 'Não podemos esperar tudo do poder público', disse a professora Maria Alves, uma das coordenadoras do movimento. Histórias de solidariedade multiplicaram-se nas redes sociais, embora o país inteiro acompanhasse as imagens com apreensão.\n\nEspecialistas ouvidos pela reportagem explicam que a prevenção é possível e relativamente fácil: mapear áreas de risco, manter sistemas de alerta em funcionamento e treinar moradores para agir nas primeiras horas de uma emergência. Para eles, o país já dispõe de conhecimento técnico suficiente; falta, muitas vezes, transformar esse conhecimento em políticas públicas permanentes.\n\nLevando-se em conta o trecho 'as fortes chuvas que atingiram o município deixaram centenas de famílias desabrigadas', julgue os itens abaixo:\nI. As formas verbais 'atingiram' e 'deixaram' estão na terceira pessoa do plural, em concordância com o sujeito 'as fortes chuvas'.\nII. Em 'centenas de famílias desabrigadas', o adjetivo 'desabrigadas' concorda em gênero e número com o substantivo 'famílias'.\nIII. Em 'A Defesa Civil, que havia sido avisada com antecedência', a locução verbal 'havia sido avisada' concorda com o sujeito 'A Defesa Civil'.\nMarque a opção CORRETA:",
    options: ["Somente o item I está correto.","Somente o item II está correto.","Somente o item III está correto.","Todos os itens estão corretos.","Todos os itens estão incorretos."],
    answer: 3,
    explanation: "Os três itens estão corretos: 'atingiram' e 'deixaram' concordam com 'as fortes chuvas'; 'desabrigadas' concorda com 'famílias'; e a locução passiva 'havia sido avisada' concorda com o sujeito 'A Defesa Civil'."
  },
  {
    id: "ptl34", topic: "pt-leitura", difficulty: "Médio",
    question: "Leia o texto que segue e responda às questões de 01 a 10.\n\nEnchentes no Piauí: solidariedade e críticas a demora no auxílio às vítimas\n\nNas últimas semanas, as fortes chuvas que atingiram o município deixaram centenas de famílias desabrigadas. A Defesa Civil, que havia sido avisada com antecedência, organizou abrigos em escolas e ginásios, mas o auxílio às vítimas chegou lentamente. Moradores afirmam que vários bairros permaneceram sem energia elétrica por mais de três dias e que ninguém esperava uma cheia daquele nível. No último dia 5, o rio que corta a cidade atingiu a maior cota já registrada.\n\nSegundo a prefeitura, responsável pela contratação das equipes de resgate, o atraso decorreu da falta de barcos e de veículos apropriados. Ainda assim, voluntários de cidades vizinhas passaram a organizar campanhas de doação e distribuíram água, alimentos e roupas aos desabrigados. 'Não podemos esperar tudo do poder público', disse a professora Maria Alves, uma das coordenadoras do movimento. Histórias de solidariedade multiplicaram-se nas redes sociais, embora o país inteiro acompanhasse as imagens com apreensão.\n\nEspecialistas ouvidos pela reportagem explicam que a prevenção é possível e relativamente fácil: mapear áreas de risco, manter sistemas de alerta em funcionamento e treinar moradores para agir nas primeiras horas de uma emergência. Para eles, o país já dispõe de conhecimento técnico suficiente; falta, muitas vezes, transformar esse conhecimento em políticas públicas permanentes.\n\nO uso das vírgulas no trecho 'A Defesa Civil, que havia sido avisada com antecedência, organizou abrigos em escolas e ginásios' tem função:",
    options: ["apositiva.","distributiva.","explicativa.","exemplificativa.","enumerativa."],
    answer: 2,
    explanation: "As vírgulas isolam a oração subordinada adjetiva explicativa 'que havia sido avisada com antecedência', que acrescenta uma informação sobre a Defesa Civil."
  },
  {
    id: "ptl35", topic: "pt-leitura", difficulty: "Médio",
    question: "Leia o texto que segue e responda às questões de 01 a 10.\n\nEnchentes no Piauí: solidariedade e críticas a demora no auxílio às vítimas\n\nNas últimas semanas, as fortes chuvas que atingiram o município deixaram centenas de famílias desabrigadas. A Defesa Civil, que havia sido avisada com antecedência, organizou abrigos em escolas e ginásios, mas o auxílio às vítimas chegou lentamente. Moradores afirmam que vários bairros permaneceram sem energia elétrica por mais de três dias e que ninguém esperava uma cheia daquele nível. No último dia 5, o rio que corta a cidade atingiu a maior cota já registrada.\n\nSegundo a prefeitura, responsável pela contratação das equipes de resgate, o atraso decorreu da falta de barcos e de veículos apropriados. Ainda assim, voluntários de cidades vizinhas passaram a organizar campanhas de doação e distribuíram água, alimentos e roupas aos desabrigados. 'Não podemos esperar tudo do poder público', disse a professora Maria Alves, uma das coordenadoras do movimento. Histórias de solidariedade multiplicaram-se nas redes sociais, embora o país inteiro acompanhasse as imagens com apreensão.\n\nEspecialistas ouvidos pela reportagem explicam que a prevenção é possível e relativamente fácil: mapear áreas de risco, manter sistemas de alerta em funcionamento e treinar moradores para agir nas primeiras horas de uma emergência. Para eles, o país já dispõe de conhecimento técnico suficiente; falta, muitas vezes, transformar esse conhecimento em políticas públicas permanentes.\n\nA única palavra abaixo que é acentuada exatamente pela mesma regra de 'responsável' é:",
    options: ["nível","país","último","histórias","ninguém"],
    answer: 0,
    explanation: "'responsável' e 'nível' são paroxítonas terminadas em L. 'país' é oxítona terminada em i(s); 'último' é proparoxítona; 'histórias' é paroxítona terminada em ditongo; 'ninguém' é oxítona terminada em EM."
  },
  {
    id: "ptl36", topic: "pt-leitura", difficulty: "Médio",
    question: "Leia o texto que segue e responda às questões de 01 a 10.\n\nEnchentes no Piauí: solidariedade e críticas a demora no auxílio às vítimas\n\nNas últimas semanas, as fortes chuvas que atingiram o município deixaram centenas de famílias desabrigadas. A Defesa Civil, que havia sido avisada com antecedência, organizou abrigos em escolas e ginásios, mas o auxílio às vítimas chegou lentamente. Moradores afirmam que vários bairros permaneceram sem energia elétrica por mais de três dias e que ninguém esperava uma cheia daquele nível. No último dia 5, o rio que corta a cidade atingiu a maior cota já registrada.\n\nSegundo a prefeitura, responsável pela contratação das equipes de resgate, o atraso decorreu da falta de barcos e de veículos apropriados. Ainda assim, voluntários de cidades vizinhas passaram a organizar campanhas de doação e distribuíram água, alimentos e roupas aos desabrigados. 'Não podemos esperar tudo do poder público', disse a professora Maria Alves, uma das coordenadoras do movimento. Histórias de solidariedade multiplicaram-se nas redes sociais, embora o país inteiro acompanhasse as imagens com apreensão.\n\nEspecialistas ouvidos pela reportagem explicam que a prevenção é possível e relativamente fácil: mapear áreas de risco, manter sistemas de alerta em funcionamento e treinar moradores para agir nas primeiras horas de uma emergência. Para eles, o país já dispõe de conhecimento técnico suficiente; falta, muitas vezes, transformar esse conhecimento em políticas públicas permanentes.\n\nA partir do trecho 'Ainda assim, voluntários de cidades vizinhas passaram a organizar campanhas de doação e distribuíram água, alimentos e roupas aos desabrigados', julgue os itens abaixo:\nI. Em 'passaram a organizar', o 'a' é preposição e não recebe acento grave por anteceder verbo no infinitivo.\nII. Em 'aos desabrigados', o acento grave é obrigatório, pois se trata de preposição seguida de artigo definido.\nIII. O conectivo 'Ainda assim' introduz uma relação de causa em relação ao período anterior.\nMarque a opção CORRETA:",
    options: ["Somente o item I está correto.","Somente o item II está correto.","Somente o item III está correto.","Todos os itens estão corretos.","Todos os itens estão incorretos."],
    answer: 0,
    explanation: "Somente o item I está correto: não há crase antes de verbo no infinitivo. Em 'aos desabrigados' ocorre apenas a contração da preposição 'a' com o artigo masculino plural 'os', sem acento grave. 'Ainda assim' expressa concessão/contraste, não causa."
  },
  {
    id: "ptl37", topic: "pt-leitura", difficulty: "Difícil",
    question: "Leia o texto que segue e responda às questões de 01 a 10.\n\nEnchentes no Piauí: solidariedade e críticas a demora no auxílio às vítimas\n\nNas últimas semanas, as fortes chuvas que atingiram o município deixaram centenas de famílias desabrigadas. A Defesa Civil, que havia sido avisada com antecedência, organizou abrigos em escolas e ginásios, mas o auxílio às vítimas chegou lentamente. Moradores afirmam que vários bairros permaneceram sem energia elétrica por mais de três dias e que ninguém esperava uma cheia daquele nível. No último dia 5, o rio que corta a cidade atingiu a maior cota já registrada.\n\nSegundo a prefeitura, responsável pela contratação das equipes de resgate, o atraso decorreu da falta de barcos e de veículos apropriados. Ainda assim, voluntários de cidades vizinhas passaram a organizar campanhas de doação e distribuíram água, alimentos e roupas aos desabrigados. 'Não podemos esperar tudo do poder público', disse a professora Maria Alves, uma das coordenadoras do movimento. Histórias de solidariedade multiplicaram-se nas redes sociais, embora o país inteiro acompanhasse as imagens com apreensão.\n\nEspecialistas ouvidos pela reportagem explicam que a prevenção é possível e relativamente fácil: mapear áreas de risco, manter sistemas de alerta em funcionamento e treinar moradores para agir nas primeiras horas de uma emergência. Para eles, o país já dispõe de conhecimento técnico suficiente; falta, muitas vezes, transformar esse conhecimento em políticas públicas permanentes.\n\nA partir do trecho 'Segundo a prefeitura, responsável pela contratação das equipes de resgate, o atraso decorreu da falta de barcos e de veículos apropriados', julgue os itens abaixo:\nI. Em 'decorreu da falta', o verbo 'decorrer' foi empregado como transitivo direto, sem preposição.\nII. As vírgulas isolam um termo de valor explicativo que qualifica 'a prefeitura'.\nIII. O vocábulo 'Segundo', no contexto, introduz uma relação de causa.\nMarque a opção CORRETA:",
    options: ["Somente o item I está correto.","Somente o item II está correto.","Somente o item III está correto.","Todos os itens estão corretos.","Todos os itens estão incorretos."],
    answer: 1,
    explanation: "Somente o item II está correto: as vírgulas isolam 'responsável pela contratação das equipes de resgate', explicação sobre a prefeitura. 'Decorrer de' é transitivo indireto (rege a preposição 'de'), e 'Segundo' indica conformidade, não causa."
  },
  {
    id: "ptl38", topic: "pt-leitura", difficulty: "Difícil",
    question: "Leia o texto que segue e responda às questões de 01 a 10.\n\nEnchentes no Piauí: solidariedade e críticas a demora no auxílio às vítimas\n\nNas últimas semanas, as fortes chuvas que atingiram o município deixaram centenas de famílias desabrigadas. A Defesa Civil, que havia sido avisada com antecedência, organizou abrigos em escolas e ginásios, mas o auxílio às vítimas chegou lentamente. Moradores afirmam que vários bairros permaneceram sem energia elétrica por mais de três dias e que ninguém esperava uma cheia daquele nível. No último dia 5, o rio que corta a cidade atingiu a maior cota já registrada.\n\nSegundo a prefeitura, responsável pela contratação das equipes de resgate, o atraso decorreu da falta de barcos e de veículos apropriados. Ainda assim, voluntários de cidades vizinhas passaram a organizar campanhas de doação e distribuíram água, alimentos e roupas aos desabrigados. 'Não podemos esperar tudo do poder público', disse a professora Maria Alves, uma das coordenadoras do movimento. Histórias de solidariedade multiplicaram-se nas redes sociais, embora o país inteiro acompanhasse as imagens com apreensão.\n\nEspecialistas ouvidos pela reportagem explicam que a prevenção é possível e relativamente fácil: mapear áreas de risco, manter sistemas de alerta em funcionamento e treinar moradores para agir nas primeiras horas de uma emergência. Para eles, o país já dispõe de conhecimento técnico suficiente; falta, muitas vezes, transformar esse conhecimento em políticas públicas permanentes.\n\nA partir do trecho 'Para eles, o país já dispõe de conhecimento técnico suficiente; falta, muitas vezes, transformar esse conhecimento em políticas públicas permanentes', julgue os itens abaixo:\nI. Em 'dispõe de conhecimento', o verbo 'dispor' está empregado como transitivo direto.\nII. As vírgulas em 'falta, muitas vezes, transformar' isolam a locução adverbial 'muitas vezes', deslocada.\nIII. Em 'transformar esse conhecimento em políticas públicas', o termo 'políticas públicas permanentes' é o sujeito do verbo 'transformar'.\nMarque a opção CORRETA:",
    options: ["Somente o item I está correto.","Somente o item II está correto.","Somente o item III está correto.","Todos os itens estão corretos.","Todos os itens estão incorretos."],
    answer: 1,
    explanation: "Somente o item II está correto. 'Dispor de' é transitivo indireto (rege a preposição 'de'); em 'transformar esse conhecimento em políticas públicas', 'políticas públicas permanentes' é complemento preposicionado do verbo, e o sujeito de 'falta' é a oração 'transformar esse conhecimento em políticas públicas permanentes'."
  },
  {
    id: "ptl39", topic: "pt-leitura", difficulty: "Fácil",
    question: "Leia o texto que segue e responda às questões de 01 a 10.\n\nEnchentes no Piauí: solidariedade e críticas a demora no auxílio às vítimas\n\nNas últimas semanas, as fortes chuvas que atingiram o município deixaram centenas de famílias desabrigadas. A Defesa Civil, que havia sido avisada com antecedência, organizou abrigos em escolas e ginásios, mas o auxílio às vítimas chegou lentamente. Moradores afirmam que vários bairros permaneceram sem energia elétrica por mais de três dias e que ninguém esperava uma cheia daquele nível. No último dia 5, o rio que corta a cidade atingiu a maior cota já registrada.\n\nSegundo a prefeitura, responsável pela contratação das equipes de resgate, o atraso decorreu da falta de barcos e de veículos apropriados. Ainda assim, voluntários de cidades vizinhas passaram a organizar campanhas de doação e distribuíram água, alimentos e roupas aos desabrigados. 'Não podemos esperar tudo do poder público', disse a professora Maria Alves, uma das coordenadoras do movimento. Histórias de solidariedade multiplicaram-se nas redes sociais, embora o país inteiro acompanhasse as imagens com apreensão.\n\nEspecialistas ouvidos pela reportagem explicam que a prevenção é possível e relativamente fácil: mapear áreas de risco, manter sistemas de alerta em funcionamento e treinar moradores para agir nas primeiras horas de uma emergência. Para eles, o país já dispõe de conhecimento técnico suficiente; falta, muitas vezes, transformar esse conhecimento em políticas públicas permanentes.\n\nNo trecho 'Histórias de solidariedade multiplicaram-se nas redes sociais, embora o país inteiro acompanhasse as imagens com apreensão', o conectivo 'embora' introduz uma ideia de:",
    options: ["concessão.","causa.","conclusão.","finalidade.","comparação."],
    answer: 0,
    explanation: "'Embora' é conjunção subordinativa concessiva: admite um fato contrário ao que se poderia esperar (mesmo que o país acompanhasse tudo com apreensão, as histórias de solidariedade se multiplicaram)."
  },
  {
    id: "ptl40", topic: "pt-leitura", difficulty: "Médio",
    question: "Leia o texto que segue e responda às questões de 01 a 10.\n\nEnchentes no Piauí: solidariedade e críticas a demora no auxílio às vítimas\n\nNas últimas semanas, as fortes chuvas que atingiram o município deixaram centenas de famílias desabrigadas. A Defesa Civil, que havia sido avisada com antecedência, organizou abrigos em escolas e ginásios, mas o auxílio às vítimas chegou lentamente. Moradores afirmam que vários bairros permaneceram sem energia elétrica por mais de três dias e que ninguém esperava uma cheia daquele nível. No último dia 5, o rio que corta a cidade atingiu a maior cota já registrada.\n\nSegundo a prefeitura, responsável pela contratação das equipes de resgate, o atraso decorreu da falta de barcos e de veículos apropriados. Ainda assim, voluntários de cidades vizinhas passaram a organizar campanhas de doação e distribuíram água, alimentos e roupas aos desabrigados. 'Não podemos esperar tudo do poder público', disse a professora Maria Alves, uma das coordenadoras do movimento. Histórias de solidariedade multiplicaram-se nas redes sociais, embora o país inteiro acompanhasse as imagens com apreensão.\n\nEspecialistas ouvidos pela reportagem explicam que a prevenção é possível e relativamente fácil: mapear áreas de risco, manter sistemas de alerta em funcionamento e treinar moradores para agir nas primeiras horas de uma emergência. Para eles, o país já dispõe de conhecimento técnico suficiente; falta, muitas vezes, transformar esse conhecimento em políticas públicas permanentes.\n\nNo trecho 'Para eles, o país já dispõe de conhecimento técnico suficiente', o pronome 'eles' retoma:",
    options: ["os especialistas ouvidos pela reportagem.","os voluntários de cidades vizinhas.","os moradores dos bairros atingidos.","as equipes de resgate contratadas pela prefeitura.","as famílias desabrigadas."],
    answer: 0,
    explanation: "O parágrafo anterior diz 'Especialistas ouvidos pela reportagem explicam que...'. O pronome 'eles' retoma esse grupo: são os especialistas que defendem a prevenção e afirmam que falta transformar conhecimento em políticas públicas."
  },
  {
    id: "ptl41", topic: "pt-leitura", difficulty: "Médio",
    question: "Leia o texto que segue e responda às questões de 01 a 10.\n\nInclusão digital de idosos: um direito, que ainda precisa sair do papel\n\nNas últimas décadas, o acesso a serviços bancários, à marcação de consultas de saúde e até à compra de passagens passou a depender de aplicativos e sítios eletrônicos. Para milhões de idosos, essa mudança, aparentemente simples, transformou-se em obstáculo diário. Muitos não têm familiaridade com telas, ícones e senhas, embora saibam usar o celular para telefonar e trocar mensagens; também raramente contam com apoio para resolver dúvidas.\n\nPesquisadores da área de educação defendem que a inclusão digital não se resume a distribuir aparelhos. É preciso oferecer formação contínua, com linguagem acessível e acompanhamento, pois o aprendizado de novas ferramentas exige paciência e prática. Em centros comunitários de várias cidades, oficinas gratuitas ensinam, passo a passo, desde como acessar a internet até como evitar golpes virtuais. Para os instrutores, embora pareça fácil aos mais jovens, manusear aplicativos exige tempo e repetição.\n\nOs resultados, segundo os organizadores, aparecem rapidamente: participantes passam a resolver sozinhos tarefas que antes dependiam de filhos ou vizinhos. Além disso, ganham autonomia para consultar resultados de exames, pagar contas e conversar com familiares distantes. A tecnologia, nesse contexto, deixa de ser obstáculo e torna-se instrumento de cidadania.\n\nNo título do texto, há um desvio quanto:",
    options: ["ao uso de pontuação.","ao uso de letra maiúscula.","ao uso de letra minúscula.","ao uso da crase.","à concordância nominal."],
    answer: 0,
    explanation: "No título, a vírgula antes de 'que ainda precisa sair do papel' separa indevidamente o termo 'um direito' de sua oração adjetiva restritiva; nesse caso, não se usa vírgula. Não há erro de crase, concordância nem de maiúsculas/minúsculas."
  },
  {
    id: "ptl42", topic: "pt-leitura", difficulty: "Fácil",
    question: "Leia o texto que segue e responda às questões de 01 a 10.\n\nInclusão digital de idosos: um direito, que ainda precisa sair do papel\n\nNas últimas décadas, o acesso a serviços bancários, à marcação de consultas de saúde e até à compra de passagens passou a depender de aplicativos e sítios eletrônicos. Para milhões de idosos, essa mudança, aparentemente simples, transformou-se em obstáculo diário. Muitos não têm familiaridade com telas, ícones e senhas, embora saibam usar o celular para telefonar e trocar mensagens; também raramente contam com apoio para resolver dúvidas.\n\nPesquisadores da área de educação defendem que a inclusão digital não se resume a distribuir aparelhos. É preciso oferecer formação contínua, com linguagem acessível e acompanhamento, pois o aprendizado de novas ferramentas exige paciência e prática. Em centros comunitários de várias cidades, oficinas gratuitas ensinam, passo a passo, desde como acessar a internet até como evitar golpes virtuais. Para os instrutores, embora pareça fácil aos mais jovens, manusear aplicativos exige tempo e repetição.\n\nOs resultados, segundo os organizadores, aparecem rapidamente: participantes passam a resolver sozinhos tarefas que antes dependiam de filhos ou vizinhos. Além disso, ganham autonomia para consultar resultados de exames, pagar contas e conversar com familiares distantes. A tecnologia, nesse contexto, deixa de ser obstáculo e torna-se instrumento de cidadania.\n\nO assunto principal do texto é:",
    options: ["os golpes virtuais aplicados em centros comunitários.","as dificuldades dos idosos no uso de tecnologias digitais e a importância da inclusão digital.","a substituição do atendimento presencial por aplicativos bancários.","o uso do celular exclusivamente para telefonar e trocar mensagens.","a criação de novos aplicativos voltados apenas para crianças."],
    answer: 1,
    explanation: "O texto trata dos obstáculos enfrentados por idosos diante da digitalização de serviços e defende a inclusão digital por meio de formação contínua e acompanhamento. As demais alternativas focalizam detalhes ou não são sustentadas pelo texto."
  },
  {
    id: "ptl43", topic: "pt-leitura", difficulty: "Difícil",
    question: "Leia o texto que segue e responda às questões de 01 a 10.\n\nInclusão digital de idosos: um direito, que ainda precisa sair do papel\n\nNas últimas décadas, o acesso a serviços bancários, à marcação de consultas de saúde e até à compra de passagens passou a depender de aplicativos e sítios eletrônicos. Para milhões de idosos, essa mudança, aparentemente simples, transformou-se em obstáculo diário. Muitos não têm familiaridade com telas, ícones e senhas, embora saibam usar o celular para telefonar e trocar mensagens; também raramente contam com apoio para resolver dúvidas.\n\nPesquisadores da área de educação defendem que a inclusão digital não se resume a distribuir aparelhos. É preciso oferecer formação contínua, com linguagem acessível e acompanhamento, pois o aprendizado de novas ferramentas exige paciência e prática. Em centros comunitários de várias cidades, oficinas gratuitas ensinam, passo a passo, desde como acessar a internet até como evitar golpes virtuais. Para os instrutores, embora pareça fácil aos mais jovens, manusear aplicativos exige tempo e repetição.\n\nOs resultados, segundo os organizadores, aparecem rapidamente: participantes passam a resolver sozinhos tarefas que antes dependiam de filhos ou vizinhos. Além disso, ganham autonomia para consultar resultados de exames, pagar contas e conversar com familiares distantes. A tecnologia, nesse contexto, deixa de ser obstáculo e torna-se instrumento de cidadania.\n\nLevando-se em conta o trecho 'o acesso a serviços bancários, à marcação de consultas de saúde e até à compra de passagens passou a depender de aplicativos e sítios eletrônicos', julgue os itens abaixo:\nI. Em 'o acesso a serviços bancários', o 'a' deveria receber acento grave, pois 'serviços' está no plural.\nII. Em 'à marcação de consultas de saúde', o acento grave está incorreto, pois 'marcação' é palavra masculina.\nIII. A forma verbal 'passou', em 'passou a depender', concorda com o sujeito 'o acesso', que está colocado antes do verbo.\nMarque a opção CORRETA:",
    options: ["Somente o item I está correto.","Somente o item II está correto.","Somente o item III está correto.","Todos os itens estão corretos.","Todos os itens estão incorretos."],
    answer: 2,
    explanation: "Somente o item III está correto. Em 'acesso a serviços bancários' não há crase porque 'a' é apenas preposição (não há artigo feminino); 'marcação' é substantivo feminino, de modo que 'à marcação' está correto; o sujeito de 'passou' é 'o acesso' (singular)."
  },
  {
    id: "ptl44", topic: "pt-leitura", difficulty: "Médio",
    question: "Leia o texto que segue e responda às questões de 01 a 10.\n\nInclusão digital de idosos: um direito, que ainda precisa sair do papel\n\nNas últimas décadas, o acesso a serviços bancários, à marcação de consultas de saúde e até à compra de passagens passou a depender de aplicativos e sítios eletrônicos. Para milhões de idosos, essa mudança, aparentemente simples, transformou-se em obstáculo diário. Muitos não têm familiaridade com telas, ícones e senhas, embora saibam usar o celular para telefonar e trocar mensagens; também raramente contam com apoio para resolver dúvidas.\n\nPesquisadores da área de educação defendem que a inclusão digital não se resume a distribuir aparelhos. É preciso oferecer formação contínua, com linguagem acessível e acompanhamento, pois o aprendizado de novas ferramentas exige paciência e prática. Em centros comunitários de várias cidades, oficinas gratuitas ensinam, passo a passo, desde como acessar a internet até como evitar golpes virtuais. Para os instrutores, embora pareça fácil aos mais jovens, manusear aplicativos exige tempo e repetição.\n\nOs resultados, segundo os organizadores, aparecem rapidamente: participantes passam a resolver sozinhos tarefas que antes dependiam de filhos ou vizinhos. Além disso, ganham autonomia para consultar resultados de exames, pagar contas e conversar com familiares distantes. A tecnologia, nesse contexto, deixa de ser obstáculo e torna-se instrumento de cidadania.\n\nNo trecho 'oficinas gratuitas ensinam, passo a passo, desde como acessar a internet até como evitar golpes virtuais', as vírgulas que isolam 'passo a passo' têm função de:",
    options: ["isolar aposto explicativo.","isolar expressão adverbial intercalada de valor modal.","separar orações coordenadas.","isolar vocativo.","indicar enumeração de itens."],
    answer: 1,
    explanation: "'Passo a passo' é locução adverbial de modo, deslocada no meio da oração; as vírgulas isolam esse termo intercalado. Não é aposto, vocativo nem enumeração."
  },
  {
    id: "ptl45", topic: "pt-leitura", difficulty: "Médio",
    question: "Leia o texto que segue e responda às questões de 01 a 10.\n\nInclusão digital de idosos: um direito, que ainda precisa sair do papel\n\nNas últimas décadas, o acesso a serviços bancários, à marcação de consultas de saúde e até à compra de passagens passou a depender de aplicativos e sítios eletrônicos. Para milhões de idosos, essa mudança, aparentemente simples, transformou-se em obstáculo diário. Muitos não têm familiaridade com telas, ícones e senhas, embora saibam usar o celular para telefonar e trocar mensagens; também raramente contam com apoio para resolver dúvidas.\n\nPesquisadores da área de educação defendem que a inclusão digital não se resume a distribuir aparelhos. É preciso oferecer formação contínua, com linguagem acessível e acompanhamento, pois o aprendizado de novas ferramentas exige paciência e prática. Em centros comunitários de várias cidades, oficinas gratuitas ensinam, passo a passo, desde como acessar a internet até como evitar golpes virtuais. Para os instrutores, embora pareça fácil aos mais jovens, manusear aplicativos exige tempo e repetição.\n\nOs resultados, segundo os organizadores, aparecem rapidamente: participantes passam a resolver sozinhos tarefas que antes dependiam de filhos ou vizinhos. Além disso, ganham autonomia para consultar resultados de exames, pagar contas e conversar com familiares distantes. A tecnologia, nesse contexto, deixa de ser obstáculo e torna-se instrumento de cidadania.\n\nA única palavra abaixo que é acentuada exatamente pela mesma regra de 'acessível' é:",
    options: ["sítios","paciência","também","fácil","saúde"],
    answer: 3,
    explanation: "'acessível' e 'fácil' são paroxítonas terminadas em L. 'sítios' e 'paciência' são paroxítonas terminadas em ditongo; 'também' é oxítona terminada em EM; 'saúde' é acentuada por apresentar hiato com U tônico."
  },
  {
    id: "ptl46", topic: "pt-leitura", difficulty: "Médio",
    question: "Leia o texto que segue e responda às questões de 01 a 10.\n\nInclusão digital de idosos: um direito, que ainda precisa sair do papel\n\nNas últimas décadas, o acesso a serviços bancários, à marcação de consultas de saúde e até à compra de passagens passou a depender de aplicativos e sítios eletrônicos. Para milhões de idosos, essa mudança, aparentemente simples, transformou-se em obstáculo diário. Muitos não têm familiaridade com telas, ícones e senhas, embora saibam usar o celular para telefonar e trocar mensagens; também raramente contam com apoio para resolver dúvidas.\n\nPesquisadores da área de educação defendem que a inclusão digital não se resume a distribuir aparelhos. É preciso oferecer formação contínua, com linguagem acessível e acompanhamento, pois o aprendizado de novas ferramentas exige paciência e prática. Em centros comunitários de várias cidades, oficinas gratuitas ensinam, passo a passo, desde como acessar a internet até como evitar golpes virtuais. Para os instrutores, embora pareça fácil aos mais jovens, manusear aplicativos exige tempo e repetição.\n\nOs resultados, segundo os organizadores, aparecem rapidamente: participantes passam a resolver sozinhos tarefas que antes dependiam de filhos ou vizinhos. Além disso, ganham autonomia para consultar resultados de exames, pagar contas e conversar com familiares distantes. A tecnologia, nesse contexto, deixa de ser obstáculo e torna-se instrumento de cidadania.\n\nA partir do trecho 'Pesquisadores da área de educação defendem que a inclusão digital não se resume a distribuir aparelhos', julgue os itens abaixo:\nI. Em 'não se resume', o pronome 'se' está em posição proclítica, atraído pelo advérbio de negação 'não'.\nII. A forma verbal 'defendem' tem como sujeito 'Pesquisadores da área de educação'.\nIII. A oração introduzida por 'que' completa o sentido do verbo 'defendem', funcionando como objeto direto.\nMarque a opção CORRETA:",
    options: ["Somente o item I está correto.","Somente o item II está correto.","Somente o item III está correto.","Todos os itens estão corretos.","Todos os itens estão incorretos."],
    answer: 3,
    explanation: "Os três itens estão corretos: a negação atrai o pronome oblíquo ('não se resume'); 'Pesquisadores da área de educação' é o sujeito de 'defendem'; e 'que a inclusão digital não se resume a distribuir aparelhos' é oração subordinada substantiva objetiva direta."
  },
  {
    id: "ptl47", topic: "pt-leitura", difficulty: "Médio",
    question: "Leia o texto que segue e responda às questões de 01 a 10.\n\nInclusão digital de idosos: um direito, que ainda precisa sair do papel\n\nNas últimas décadas, o acesso a serviços bancários, à marcação de consultas de saúde e até à compra de passagens passou a depender de aplicativos e sítios eletrônicos. Para milhões de idosos, essa mudança, aparentemente simples, transformou-se em obstáculo diário. Muitos não têm familiaridade com telas, ícones e senhas, embora saibam usar o celular para telefonar e trocar mensagens; também raramente contam com apoio para resolver dúvidas.\n\nPesquisadores da área de educação defendem que a inclusão digital não se resume a distribuir aparelhos. É preciso oferecer formação contínua, com linguagem acessível e acompanhamento, pois o aprendizado de novas ferramentas exige paciência e prática. Em centros comunitários de várias cidades, oficinas gratuitas ensinam, passo a passo, desde como acessar a internet até como evitar golpes virtuais. Para os instrutores, embora pareça fácil aos mais jovens, manusear aplicativos exige tempo e repetição.\n\nOs resultados, segundo os organizadores, aparecem rapidamente: participantes passam a resolver sozinhos tarefas que antes dependiam de filhos ou vizinhos. Além disso, ganham autonomia para consultar resultados de exames, pagar contas e conversar com familiares distantes. A tecnologia, nesse contexto, deixa de ser obstáculo e torna-se instrumento de cidadania.\n\nA partir do trecho 'Os resultados, segundo os organizadores, aparecem rapidamente: participantes passam a resolver sozinhos tarefas que antes dependiam de filhos ou vizinhos', julgue os itens abaixo:\nI. Em 'passam a resolver', o 'a' é preposição, sem acento grave, por anteceder verbo no infinitivo.\nII. As vírgulas em 'Os resultados, segundo os organizadores, aparecem rapidamente' isolam o sujeito da oração principal.\nIII. Em 'tarefas que antes dependiam de filhos ou vizinhos', o pronome relativo 'que' retoma 'filhos ou vizinhos'.\nMarque a opção CORRETA:",
    options: ["Somente o item I está correto.","Somente o item II está correto.","Somente o item III está correto.","Todos os itens estão corretos.","Todos os itens estão incorretos."],
    answer: 0,
    explanation: "Somente o item I está correto. As vírgulas isolam o adjunto adverbial de conformidade 'segundo os organizadores'; o pronome relativo 'que' retoma 'tarefas' (sujeito de 'dependiam'), e não 'filhos ou vizinhos'."
  },
  {
    id: "ptl48", topic: "pt-leitura", difficulty: "Fácil",
    question: "Leia o texto que segue e responda às questões de 01 a 10.\n\nInclusão digital de idosos: um direito, que ainda precisa sair do papel\n\nNas últimas décadas, o acesso a serviços bancários, à marcação de consultas de saúde e até à compra de passagens passou a depender de aplicativos e sítios eletrônicos. Para milhões de idosos, essa mudança, aparentemente simples, transformou-se em obstáculo diário. Muitos não têm familiaridade com telas, ícones e senhas, embora saibam usar o celular para telefonar e trocar mensagens; também raramente contam com apoio para resolver dúvidas.\n\nPesquisadores da área de educação defendem que a inclusão digital não se resume a distribuir aparelhos. É preciso oferecer formação contínua, com linguagem acessível e acompanhamento, pois o aprendizado de novas ferramentas exige paciência e prática. Em centros comunitários de várias cidades, oficinas gratuitas ensinam, passo a passo, desde como acessar a internet até como evitar golpes virtuais. Para os instrutores, embora pareça fácil aos mais jovens, manusear aplicativos exige tempo e repetição.\n\nOs resultados, segundo os organizadores, aparecem rapidamente: participantes passam a resolver sozinhos tarefas que antes dependiam de filhos ou vizinhos. Além disso, ganham autonomia para consultar resultados de exames, pagar contas e conversar com familiares distantes. A tecnologia, nesse contexto, deixa de ser obstáculo e torna-se instrumento de cidadania.\n\nA partir do trecho 'Muitos não têm familiaridade com telas, ícones e senhas, embora saibam usar o celular para telefonar e trocar mensagens', julgue os itens abaixo:\nI. Em 'Muitos não têm familiaridade', 'Muitos' está substantivado e funciona como sujeito; o verbo 'ter' está na terceira pessoa do plural.\nII. O conectivo 'embora' introduz oração subordinada adverbial concessiva, e a forma 'saibam' está no presente do subjuntivo.\nIII. A expressão 'para telefonar e trocar mensagens' introduz uma ideia de finalidade em relação ao uso do celular.\nMarque a opção CORRETA:",
    options: ["Somente o item I está correto.","Somente o item II está correto.","Somente o item III está correto.","Todos os itens estão corretos.","Todos os itens estão incorretos."],
    answer: 3,
    explanation: "Os três itens estão corretos: 'Muitos' é sujeito e o verbo concorda com ele; 'embora' é conjunção concessiva e exige o subjuntivo ('saibam'); 'para + infinitivo' expressa finalidade."
  },
  {
    id: "ptl49", topic: "pt-leitura", difficulty: "Fácil",
    question: "Leia o texto que segue e responda às questões de 01 a 10.\n\nInclusão digital de idosos: um direito, que ainda precisa sair do papel\n\nNas últimas décadas, o acesso a serviços bancários, à marcação de consultas de saúde e até à compra de passagens passou a depender de aplicativos e sítios eletrônicos. Para milhões de idosos, essa mudança, aparentemente simples, transformou-se em obstáculo diário. Muitos não têm familiaridade com telas, ícones e senhas, embora saibam usar o celular para telefonar e trocar mensagens; também raramente contam com apoio para resolver dúvidas.\n\nPesquisadores da área de educação defendem que a inclusão digital não se resume a distribuir aparelhos. É preciso oferecer formação contínua, com linguagem acessível e acompanhamento, pois o aprendizado de novas ferramentas exige paciência e prática. Em centros comunitários de várias cidades, oficinas gratuitas ensinam, passo a passo, desde como acessar a internet até como evitar golpes virtuais. Para os instrutores, embora pareça fácil aos mais jovens, manusear aplicativos exige tempo e repetição.\n\nOs resultados, segundo os organizadores, aparecem rapidamente: participantes passam a resolver sozinhos tarefas que antes dependiam de filhos ou vizinhos. Além disso, ganham autonomia para consultar resultados de exames, pagar contas e conversar com familiares distantes. A tecnologia, nesse contexto, deixa de ser obstáculo e torna-se instrumento de cidadania.\n\nNo trecho 'Os resultados, segundo os organizadores, aparecem rapidamente', a expressão 'segundo os organizadores' indica que a informação é:",
    options: ["atribuída aos organizadores do projeto.","contestada pelos pesquisadores da área de educação.","desconhecida pelos participantes das oficinas.","dirigida apenas aos familiares dos idosos.","comprovada por dados oficiais do governo."],
    answer: 0,
    explanation: "'Segundo os organizadores' é um adjunto adverbial de conformidade que atribui a informação a eles (conforme dizem os organizadores), sem indicar contestação nem comprovação oficial."
  },
  {
    id: "ptl50", topic: "pt-leitura", difficulty: "Médio",
    question: "Leia o texto que segue e responda às questões de 01 a 10.\n\nInclusão digital de idosos: um direito, que ainda precisa sair do papel\n\nNas últimas décadas, o acesso a serviços bancários, à marcação de consultas de saúde e até à compra de passagens passou a depender de aplicativos e sítios eletrônicos. Para milhões de idosos, essa mudança, aparentemente simples, transformou-se em obstáculo diário. Muitos não têm familiaridade com telas, ícones e senhas, embora saibam usar o celular para telefonar e trocar mensagens; também raramente contam com apoio para resolver dúvidas.\n\nPesquisadores da área de educação defendem que a inclusão digital não se resume a distribuir aparelhos. É preciso oferecer formação contínua, com linguagem acessível e acompanhamento, pois o aprendizado de novas ferramentas exige paciência e prática. Em centros comunitários de várias cidades, oficinas gratuitas ensinam, passo a passo, desde como acessar a internet até como evitar golpes virtuais. Para os instrutores, embora pareça fácil aos mais jovens, manusear aplicativos exige tempo e repetição.\n\nOs resultados, segundo os organizadores, aparecem rapidamente: participantes passam a resolver sozinhos tarefas que antes dependiam de filhos ou vizinhos. Além disso, ganham autonomia para consultar resultados de exames, pagar contas e conversar com familiares distantes. A tecnologia, nesse contexto, deixa de ser obstáculo e torna-se instrumento de cidadania.\n\nNo trecho 'A tecnologia, nesse contexto, deixa de ser obstáculo e torna-se instrumento de cidadania', a expressão 'nesse contexto' retoma:",
    options: ["o conjunto de oficinas e resultados de inclusão digital descritos no texto.","a criação de novos aplicativos bancários.","as dificuldades financeiras dos centros comunitários.","o uso do celular apenas para telefonar.","a substituição dos instrutores por familiares."],
    answer: 0,
    explanation: "'Nesse contexto' remete ao quadro apresentado no texto: oficinas gratuitas que ensinam o uso das tecnologias e resultados positivos, como autonomia para resolver tarefas do dia a dia. Nesse cenário, a tecnologia deixa de ser obstáculo."
  },
  {
    id: "ptl51", topic: "pt-leitura", difficulty: "Médio",
    question: "Leia o texto que segue e responda às questões de 01 a 10.\n\nBiblioteca escolar: a leitura que Transforma a sala de aula\n\nEm muitas escolas públicas, a biblioteca ainda é vista como um espaço secundário, quase sempre fechado ou utilizado apenas para guardar livros. Essa realidade, no entanto, vem mudando em unidades que transformaram o ambiente em ponto de encontro da comunidade escolar. Ali, alunos dos anos finais do ensino fundamental participam de rodas de leitura, clubes do livro e oficinas de escrita criativa.\n\nCoordenadoras desses projetos afirmam que o incentivo à leitura não depende apenas da quantidade de títulos disponíveis. O exemplo dos professores, o acesso livre às prateleiras e a possibilidade de escolher o que ler são fatores decisivos para formar leitores autônomos. Quando a criança percebe que sua opinião sobre um livro é valorizada, passa a enxergar a leitura como atividade prazerosa, e não como obrigação. É possível, assim, tornar a experiência de ler algo fácil e coletivo.\n\nOs benefícios, porém, não se limitam ao desempenho em língua portuguesa. Estudos mostram que leitores assíduos ampliam o vocabulário, compreendem melhor diferentes áreas do conhecimento e desenvolvem maior capacidade de argumentação. Para as coordenadoras, investir em bibliotecas escolares ativas é, antes de tudo, garantir um direito de aprendizagem.\n\nNo título do texto, há um desvio quanto:",
    options: ["ao uso de pontuação.","ao uso de letra maiúscula.","ao uso de letra minúscula.","ao uso da crase.","à concordância nominal."],
    answer: 1,
    explanation: "No título, o verbo 'Transforma' está indevidamente com inicial maiúscula: no meio do título, só se usa maiúscula em nomes próprios. O restante do título está adequado."
  },
  {
    id: "ptl52", topic: "pt-leitura", difficulty: "Fácil",
    question: "Leia o texto que segue e responda às questões de 01 a 10.\n\nBiblioteca escolar: a leitura que Transforma a sala de aula\n\nEm muitas escolas públicas, a biblioteca ainda é vista como um espaço secundário, quase sempre fechado ou utilizado apenas para guardar livros. Essa realidade, no entanto, vem mudando em unidades que transformaram o ambiente em ponto de encontro da comunidade escolar. Ali, alunos dos anos finais do ensino fundamental participam de rodas de leitura, clubes do livro e oficinas de escrita criativa.\n\nCoordenadoras desses projetos afirmam que o incentivo à leitura não depende apenas da quantidade de títulos disponíveis. O exemplo dos professores, o acesso livre às prateleiras e a possibilidade de escolher o que ler são fatores decisivos para formar leitores autônomos. Quando a criança percebe que sua opinião sobre um livro é valorizada, passa a enxergar a leitura como atividade prazerosa, e não como obrigação. É possível, assim, tornar a experiência de ler algo fácil e coletivo.\n\nOs benefícios, porém, não se limitam ao desempenho em língua portuguesa. Estudos mostram que leitores assíduos ampliam o vocabulário, compreendem melhor diferentes áreas do conhecimento e desenvolvem maior capacidade de argumentação. Para as coordenadoras, investir em bibliotecas escolares ativas é, antes de tudo, garantir um direito de aprendizagem.\n\nO assunto principal do texto é:",
    options: ["a importância das bibliotecas escolares ativas para a formação de leitores.","a reforma dos prédios onde funcionam bibliotecas.","a obrigatoriedade da leitura de clássicos na escola.","o baixo desempenho dos alunos em língua portuguesa.","a quantidade de livros comprados pelas escolas."],
    answer: 0,
    explanation: "O texto destaca como bibliotecas escolares ativas, com rodas de leitura, acesso livre e valorização da opinião dos alunos, contribuem para formar leitores autônomos e trazem benefícios para diversas áreas. As demais alternativas não correspondem à ideia central."
  },
  {
    id: "ptl53", topic: "pt-leitura", difficulty: "Médio",
    question: "Leia o texto que segue e responda às questões de 01 a 10.\n\nBiblioteca escolar: a leitura que Transforma a sala de aula\n\nEm muitas escolas públicas, a biblioteca ainda é vista como um espaço secundário, quase sempre fechado ou utilizado apenas para guardar livros. Essa realidade, no entanto, vem mudando em unidades que transformaram o ambiente em ponto de encontro da comunidade escolar. Ali, alunos dos anos finais do ensino fundamental participam de rodas de leitura, clubes do livro e oficinas de escrita criativa.\n\nCoordenadoras desses projetos afirmam que o incentivo à leitura não depende apenas da quantidade de títulos disponíveis. O exemplo dos professores, o acesso livre às prateleiras e a possibilidade de escolher o que ler são fatores decisivos para formar leitores autônomos. Quando a criança percebe que sua opinião sobre um livro é valorizada, passa a enxergar a leitura como atividade prazerosa, e não como obrigação. É possível, assim, tornar a experiência de ler algo fácil e coletivo.\n\nOs benefícios, porém, não se limitam ao desempenho em língua portuguesa. Estudos mostram que leitores assíduos ampliam o vocabulário, compreendem melhor diferentes áreas do conhecimento e desenvolvem maior capacidade de argumentação. Para as coordenadoras, investir em bibliotecas escolares ativas é, antes de tudo, garantir um direito de aprendizagem.\n\nLevando-se em conta o trecho 'Em muitas escolas públicas, a biblioteca ainda é vista como um espaço secundário, quase sempre fechado ou utilizado apenas para guardar livros', julgue os itens abaixo:\nI. A locução 'é vista' é uma construção passiva, em que 'a biblioteca' é o sujeito paciente.\nII. A vírgula após 'públicas' isola o sujeito 'a biblioteca' do predicado.\nIII. O adjetivo 'fechado' deveria estar no feminino ('fechada') para concordar com 'a biblioteca'.\nMarque a opção CORRETA:",
    options: ["Somente o item I está correto.","Somente o item II está correto.","Somente o item III está correto.","Todos os itens estão corretos.","Todos os itens estão incorretos."],
    answer: 0,
    explanation: "Somente o item I está correto: 'é vista' é voz passiva analítica e 'a biblioteca' é sujeito paciente. A vírgula após 'públicas' isola o adjunto adverbial deslocado 'Em muitas escolas públicas'; 'fechado' concorda com 'um espaço secundário', e não com 'a biblioteca'."
  },
  {
    id: "ptl54", topic: "pt-leitura", difficulty: "Médio",
    question: "Leia o texto que segue e responda às questões de 01 a 10.\n\nBiblioteca escolar: a leitura que Transforma a sala de aula\n\nEm muitas escolas públicas, a biblioteca ainda é vista como um espaço secundário, quase sempre fechado ou utilizado apenas para guardar livros. Essa realidade, no entanto, vem mudando em unidades que transformaram o ambiente em ponto de encontro da comunidade escolar. Ali, alunos dos anos finais do ensino fundamental participam de rodas de leitura, clubes do livro e oficinas de escrita criativa.\n\nCoordenadoras desses projetos afirmam que o incentivo à leitura não depende apenas da quantidade de títulos disponíveis. O exemplo dos professores, o acesso livre às prateleiras e a possibilidade de escolher o que ler são fatores decisivos para formar leitores autônomos. Quando a criança percebe que sua opinião sobre um livro é valorizada, passa a enxergar a leitura como atividade prazerosa, e não como obrigação. É possível, assim, tornar a experiência de ler algo fácil e coletivo.\n\nOs benefícios, porém, não se limitam ao desempenho em língua portuguesa. Estudos mostram que leitores assíduos ampliam o vocabulário, compreendem melhor diferentes áreas do conhecimento e desenvolvem maior capacidade de argumentação. Para as coordenadoras, investir em bibliotecas escolares ativas é, antes de tudo, garantir um direito de aprendizagem.\n\nNo trecho 'Essa realidade, no entanto, vem mudando em unidades que transformaram o ambiente em ponto de encontro da comunidade escolar', as vírgulas que isolam 'no entanto' têm função de:",
    options: ["isolar vocativo.","separar orações coordenadas.","isolar conectivo de oposição deslocado.","indicar enumeração.","isolar aposto explicativo."],
    answer: 2,
    explanation: "'No entanto' é um conectivo de oposição/contraste deslocado no interior da oração; as vírgulas isolam esse conectivo. Não há vocativo, aposto nem enumeração."
  },
  {
    id: "ptl55", topic: "pt-leitura", difficulty: "Médio",
    question: "Leia o texto que segue e responda às questões de 01 a 10.\n\nBiblioteca escolar: a leitura que Transforma a sala de aula\n\nEm muitas escolas públicas, a biblioteca ainda é vista como um espaço secundário, quase sempre fechado ou utilizado apenas para guardar livros. Essa realidade, no entanto, vem mudando em unidades que transformaram o ambiente em ponto de encontro da comunidade escolar. Ali, alunos dos anos finais do ensino fundamental participam de rodas de leitura, clubes do livro e oficinas de escrita criativa.\n\nCoordenadoras desses projetos afirmam que o incentivo à leitura não depende apenas da quantidade de títulos disponíveis. O exemplo dos professores, o acesso livre às prateleiras e a possibilidade de escolher o que ler são fatores decisivos para formar leitores autônomos. Quando a criança percebe que sua opinião sobre um livro é valorizada, passa a enxergar a leitura como atividade prazerosa, e não como obrigação. É possível, assim, tornar a experiência de ler algo fácil e coletivo.\n\nOs benefícios, porém, não se limitam ao desempenho em língua portuguesa. Estudos mostram que leitores assíduos ampliam o vocabulário, compreendem melhor diferentes áreas do conhecimento e desenvolvem maior capacidade de argumentação. Para as coordenadoras, investir em bibliotecas escolares ativas é, antes de tudo, garantir um direito de aprendizagem.\n\nA única palavra abaixo que é acentuada exatamente pela mesma regra de 'possível' é:",
    options: ["públicas","secundário","fácil","autônomos","porém"],
    answer: 2,
    explanation: "'possível' e 'fácil' são paroxítonas terminadas em L. 'públicas' e 'autônomos' são proparoxítonas; 'secundário' é paroxítona terminada em ditongo; 'porém' é oxítona terminada em EM."
  },
  {
    id: "ptl56", topic: "pt-leitura", difficulty: "Médio",
    question: "Leia o texto que segue e responda às questões de 01 a 10.\n\nBiblioteca escolar: a leitura que Transforma a sala de aula\n\nEm muitas escolas públicas, a biblioteca ainda é vista como um espaço secundário, quase sempre fechado ou utilizado apenas para guardar livros. Essa realidade, no entanto, vem mudando em unidades que transformaram o ambiente em ponto de encontro da comunidade escolar. Ali, alunos dos anos finais do ensino fundamental participam de rodas de leitura, clubes do livro e oficinas de escrita criativa.\n\nCoordenadoras desses projetos afirmam que o incentivo à leitura não depende apenas da quantidade de títulos disponíveis. O exemplo dos professores, o acesso livre às prateleiras e a possibilidade de escolher o que ler são fatores decisivos para formar leitores autônomos. Quando a criança percebe que sua opinião sobre um livro é valorizada, passa a enxergar a leitura como atividade prazerosa, e não como obrigação. É possível, assim, tornar a experiência de ler algo fácil e coletivo.\n\nOs benefícios, porém, não se limitam ao desempenho em língua portuguesa. Estudos mostram que leitores assíduos ampliam o vocabulário, compreendem melhor diferentes áreas do conhecimento e desenvolvem maior capacidade de argumentação. Para as coordenadoras, investir em bibliotecas escolares ativas é, antes de tudo, garantir um direito de aprendizagem.\n\nA partir do trecho 'Ali, alunos dos anos finais do ensino fundamental participam de rodas de leitura, clubes do livro e oficinas de escrita criativa', julgue os itens abaixo:\nI. O vocábulo 'Ali' é um advérbio de lugar que retoma a ideia de espaço mencionada no período anterior: a biblioteca escolar.\nII. Os termos 'rodas de leitura', 'clubes do livro' e 'oficinas de escrita criativa' completam o verbo 'participam' como objetos diretos.\nIII. As vírgulas entre 'leitura', 'livro' e 'criativa' isolam um aposto explicativo.\nMarque a opção CORRETA:",
    options: ["Somente o item I está correto.","Somente o item II está correto.","Somente o item III está correto.","Todos os itens estão corretos.","Todos os itens estão incorretos."],
    answer: 0,
    explanation: "Somente o item I está correto: 'Ali' retoma o espaço da biblioteca escolar transformada em ponto de encontro. Os termos coordenados são objetos indiretos (participar DE algo), e as vírgulas separam itens de uma enumeração."
  },
  {
    id: "ptl57", topic: "pt-leitura", difficulty: "Médio",
    question: "Leia o texto que segue e responda às questões de 01 a 10.\n\nBiblioteca escolar: a leitura que Transforma a sala de aula\n\nEm muitas escolas públicas, a biblioteca ainda é vista como um espaço secundário, quase sempre fechado ou utilizado apenas para guardar livros. Essa realidade, no entanto, vem mudando em unidades que transformaram o ambiente em ponto de encontro da comunidade escolar. Ali, alunos dos anos finais do ensino fundamental participam de rodas de leitura, clubes do livro e oficinas de escrita criativa.\n\nCoordenadoras desses projetos afirmam que o incentivo à leitura não depende apenas da quantidade de títulos disponíveis. O exemplo dos professores, o acesso livre às prateleiras e a possibilidade de escolher o que ler são fatores decisivos para formar leitores autônomos. Quando a criança percebe que sua opinião sobre um livro é valorizada, passa a enxergar a leitura como atividade prazerosa, e não como obrigação. É possível, assim, tornar a experiência de ler algo fácil e coletivo.\n\nOs benefícios, porém, não se limitam ao desempenho em língua portuguesa. Estudos mostram que leitores assíduos ampliam o vocabulário, compreendem melhor diferentes áreas do conhecimento e desenvolvem maior capacidade de argumentação. Para as coordenadoras, investir em bibliotecas escolares ativas é, antes de tudo, garantir um direito de aprendizagem.\n\nA partir do trecho 'Quando a criança percebe que sua opinião sobre um livro é valorizada, passa a enxergar a leitura como atividade prazerosa, e não como obrigação', julgue os itens abaixo:\nI. Em 'passa a enxergar', o 'a' é preposição e não recebe acento grave por anteceder verbo no infinitivo.\nII. O conectivo 'Quando' introduz oração subordinada adverbial temporal.\nIII. Em 'e não como obrigação', o termo 'obrigação' contrapõe-se a 'atividade prazerosa'.\nMarque a opção CORRETA:",
    options: ["Somente o item I está correto.","Somente o item II está correto.","Somente o item III está correto.","Todos os itens estão corretos.","Todos os itens estão incorretos."],
    answer: 3,
    explanation: "Os três itens estão corretos: não há crase antes de infinitivo; 'Quando' introduz oração adverbial temporal; e a estrutura 'e não como obrigação' contrapõe 'obrigação' a 'atividade prazerosa'."
  },
  {
    id: "ptl58", topic: "pt-leitura", difficulty: "Difícil",
    question: "Leia o texto que segue e responda às questões de 01 a 10.\n\nBiblioteca escolar: a leitura que Transforma a sala de aula\n\nEm muitas escolas públicas, a biblioteca ainda é vista como um espaço secundário, quase sempre fechado ou utilizado apenas para guardar livros. Essa realidade, no entanto, vem mudando em unidades que transformaram o ambiente em ponto de encontro da comunidade escolar. Ali, alunos dos anos finais do ensino fundamental participam de rodas de leitura, clubes do livro e oficinas de escrita criativa.\n\nCoordenadoras desses projetos afirmam que o incentivo à leitura não depende apenas da quantidade de títulos disponíveis. O exemplo dos professores, o acesso livre às prateleiras e a possibilidade de escolher o que ler são fatores decisivos para formar leitores autônomos. Quando a criança percebe que sua opinião sobre um livro é valorizada, passa a enxergar a leitura como atividade prazerosa, e não como obrigação. É possível, assim, tornar a experiência de ler algo fácil e coletivo.\n\nOs benefícios, porém, não se limitam ao desempenho em língua portuguesa. Estudos mostram que leitores assíduos ampliam o vocabulário, compreendem melhor diferentes áreas do conhecimento e desenvolvem maior capacidade de argumentação. Para as coordenadoras, investir em bibliotecas escolares ativas é, antes de tudo, garantir um direito de aprendizagem.\n\nA partir do trecho 'Coordenadoras desses projetos afirmam que o incentivo à leitura não depende apenas da quantidade de títulos disponíveis', julgue os itens abaixo:\nI. Em 'incentivo à leitura', o acento grave é facultativo.\nII. A forma verbal 'depende' tem como sujeito 'Coordenadoras desses projetos'.\nIII. A oração introduzida por 'que' em 'afirmam que o incentivo...' é subordinada adverbial conformativa.\nMarque a opção CORRETA:",
    options: ["Somente o item I está correto.","Somente o item II está correto.","Somente o item III está correto.","Todos os itens estão corretos.","Todos os itens estão incorretos."],
    answer: 4,
    explanation: "Todos os itens estão incorretos. Em 'incentivo à leitura', o acento grave é obrigatório (preposição 'a' regida por 'incentivo' + artigo 'a' de 'leitura'); o sujeito de 'depende' é 'o incentivo à leitura' (e o de 'afirmam' é 'Coordenadoras desses projetos'); a oração introduzida por 'que' é subordinada substantiva objetiva direta."
  },
  {
    id: "ptl59", topic: "pt-leitura", difficulty: "Fácil",
    question: "Leia o texto que segue e responda às questões de 01 a 10.\n\nBiblioteca escolar: a leitura que Transforma a sala de aula\n\nEm muitas escolas públicas, a biblioteca ainda é vista como um espaço secundário, quase sempre fechado ou utilizado apenas para guardar livros. Essa realidade, no entanto, vem mudando em unidades que transformaram o ambiente em ponto de encontro da comunidade escolar. Ali, alunos dos anos finais do ensino fundamental participam de rodas de leitura, clubes do livro e oficinas de escrita criativa.\n\nCoordenadoras desses projetos afirmam que o incentivo à leitura não depende apenas da quantidade de títulos disponíveis. O exemplo dos professores, o acesso livre às prateleiras e a possibilidade de escolher o que ler são fatores decisivos para formar leitores autônomos. Quando a criança percebe que sua opinião sobre um livro é valorizada, passa a enxergar a leitura como atividade prazerosa, e não como obrigação. É possível, assim, tornar a experiência de ler algo fácil e coletivo.\n\nOs benefícios, porém, não se limitam ao desempenho em língua portuguesa. Estudos mostram que leitores assíduos ampliam o vocabulário, compreendem melhor diferentes áreas do conhecimento e desenvolvem maior capacidade de argumentação. Para as coordenadoras, investir em bibliotecas escolares ativas é, antes de tudo, garantir um direito de aprendizagem.\n\nNo trecho 'Os benefícios, porém, não se limitam ao desempenho em língua portuguesa', o conectivo 'porém' introduz, em relação ao parágrafo anterior, uma ideia de:",
    options: ["explicação.","oposição com ampliação do que foi dito.","causa.","finalidade.","condição."],
    answer: 1,
    explanation: "'Porém' marca oposição/contraste: os benefícios vão além do desempenho em língua portuguesa, ampliando o que foi afirmado antes sobre a leitura prazerosa. Não expressa causa, finalidade nem condição."
  },
  {
    id: "ptl60", topic: "pt-leitura", difficulty: "Médio",
    question: "Leia o texto que segue e responda às questões de 01 a 10.\n\nBiblioteca escolar: a leitura que Transforma a sala de aula\n\nEm muitas escolas públicas, a biblioteca ainda é vista como um espaço secundário, quase sempre fechado ou utilizado apenas para guardar livros. Essa realidade, no entanto, vem mudando em unidades que transformaram o ambiente em ponto de encontro da comunidade escolar. Ali, alunos dos anos finais do ensino fundamental participam de rodas de leitura, clubes do livro e oficinas de escrita criativa.\n\nCoordenadoras desses projetos afirmam que o incentivo à leitura não depende apenas da quantidade de títulos disponíveis. O exemplo dos professores, o acesso livre às prateleiras e a possibilidade de escolher o que ler são fatores decisivos para formar leitores autônomos. Quando a criança percebe que sua opinião sobre um livro é valorizada, passa a enxergar a leitura como atividade prazerosa, e não como obrigação. É possível, assim, tornar a experiência de ler algo fácil e coletivo.\n\nOs benefícios, porém, não se limitam ao desempenho em língua portuguesa. Estudos mostram que leitores assíduos ampliam o vocabulário, compreendem melhor diferentes áreas do conhecimento e desenvolvem maior capacidade de argumentação. Para as coordenadoras, investir em bibliotecas escolares ativas é, antes de tudo, garantir um direito de aprendizagem.\n\nNo trecho 'Estudos mostram que leitores assíduos ampliam o vocabulário, compreendem melhor diferentes áreas do conhecimento e desenvolvem maior capacidade de argumentação', os verbos 'ampliam', 'compreendem' e 'desenvolvem' têm como sujeito:",
    options: ["Estudos.","leitores assíduos.","diferentes áreas do conhecimento.","as coordenadoras dos projetos.","os professores."],
    answer: 1,
    explanation: "Os três verbos estão coordenados e têm o mesmo sujeito: 'leitores assíduos' (aqueles que ampliam o vocabulário, compreendem melhor as áreas do conhecimento e desenvolvem a capacidade de argumentação). 'Estudos' é sujeito apenas de 'mostram'."
  },
  {
    id: "ptl61", topic: "pt-leitura", difficulty: "Médio",
    question: "Leia o texto que segue e responda às questões de 01 a 10.\n\ninteligência artificial no serviço público: limites e cuidados no uso de algoritmos\n\nNos últimos anos, prefeituras de diferentes regiões passaram a adotar sistemas de inteligência artificial para agilizar atendimentos, analisar pedidos de licença e identificar áreas com maior risco de enchentes. A promessa, segundo empresas do setor, é reduzir filas e tornar as decisões mais rápidas e precisas. Especialistas, contudo, alertam que a adoção dessas ferramentas exige regras claras e transparência.\n\nUm dos principais riscos é a chamada 'caixa-preta' dos algoritmos: em muitos casos, não é possível saber exatamente quais critérios levaram o sistema a aprovar ou negar um pedido. Quando decisões afetam direitos dos cidadãos, essa opacidade torna-se especialmente preocupante. Para os especialistas, não é fácil garantir que os modelos sejam auditáveis; por isso, pesquisadores recomendam que os órgãos públicos mantenham a possibilidade de revisão humana e divulguem os dados utilizados no treinamento.\n\nA tecnologia, bem aplicada, pode ampliar a eficiência do Estado sem substituir o julgamento dos servidores. O caminho, portanto, não é recusar a inovação, mas submetê-la a controles democráticos. Afinal, uma decisão automatizada continua sendo uma decisão pública — e, como tal, deve poder ser explicada e questionada.\n\nNo título do texto, há um desvio quanto:",
    options: ["ao uso de pontuação.","ao uso de letra maiúscula.","ao uso de letra minúscula.","ao uso da crase.","à concordância nominal."],
    answer: 2,
    explanation: "O título inicia-se com 'inteligência' em minúscula; a primeira palavra do título deve ser grafada com letra inicial maiúscula. Não há desvio de pontuação, crase ou concordância."
  },
  {
    id: "ptl62", topic: "pt-leitura", difficulty: "Fácil",
    question: "Leia o texto que segue e responda às questões de 01 a 10.\n\ninteligência artificial no serviço público: limites e cuidados no uso de algoritmos\n\nNos últimos anos, prefeituras de diferentes regiões passaram a adotar sistemas de inteligência artificial para agilizar atendimentos, analisar pedidos de licença e identificar áreas com maior risco de enchentes. A promessa, segundo empresas do setor, é reduzir filas e tornar as decisões mais rápidas e precisas. Especialistas, contudo, alertam que a adoção dessas ferramentas exige regras claras e transparência.\n\nUm dos principais riscos é a chamada 'caixa-preta' dos algoritmos: em muitos casos, não é possível saber exatamente quais critérios levaram o sistema a aprovar ou negar um pedido. Quando decisões afetam direitos dos cidadãos, essa opacidade torna-se especialmente preocupante. Para os especialistas, não é fácil garantir que os modelos sejam auditáveis; por isso, pesquisadores recomendam que os órgãos públicos mantenham a possibilidade de revisão humana e divulguem os dados utilizados no treinamento.\n\nA tecnologia, bem aplicada, pode ampliar a eficiência do Estado sem substituir o julgamento dos servidores. O caminho, portanto, não é recusar a inovação, mas submetê-la a controles democráticos. Afinal, uma decisão automatizada continua sendo uma decisão pública — e, como tal, deve poder ser explicada e questionada.\n\nO assunto principal do texto é:",
    options: ["a adoção de inteligência artificial pelo setor privado.","a substituição dos servidores públicos por algoritmos.","os benefícios e os cuidados necessários no uso da inteligência artificial no serviço público.","o aumento das enchentes nas cidades brasileiras.","a proibição do uso de dados no treinamento de modelos."],
    answer: 2,
    explanation: "O texto apresenta promessas da inteligência artificial na gestão pública, mas enfatiza os riscos da opacidade dos algoritmos e a necessidade de transparência, revisão humana e controles democráticos. As demais alternativas não expressam a ideia central."
  },
  {
    id: "ptl63", topic: "pt-leitura", difficulty: "Médio",
    question: "Leia o texto que segue e responda às questões de 01 a 10.\n\ninteligência artificial no serviço público: limites e cuidados no uso de algoritmos\n\nNos últimos anos, prefeituras de diferentes regiões passaram a adotar sistemas de inteligência artificial para agilizar atendimentos, analisar pedidos de licença e identificar áreas com maior risco de enchentes. A promessa, segundo empresas do setor, é reduzir filas e tornar as decisões mais rápidas e precisas. Especialistas, contudo, alertam que a adoção dessas ferramentas exige regras claras e transparência.\n\nUm dos principais riscos é a chamada 'caixa-preta' dos algoritmos: em muitos casos, não é possível saber exatamente quais critérios levaram o sistema a aprovar ou negar um pedido. Quando decisões afetam direitos dos cidadãos, essa opacidade torna-se especialmente preocupante. Para os especialistas, não é fácil garantir que os modelos sejam auditáveis; por isso, pesquisadores recomendam que os órgãos públicos mantenham a possibilidade de revisão humana e divulguem os dados utilizados no treinamento.\n\nA tecnologia, bem aplicada, pode ampliar a eficiência do Estado sem substituir o julgamento dos servidores. O caminho, portanto, não é recusar a inovação, mas submetê-la a controles democráticos. Afinal, uma decisão automatizada continua sendo uma decisão pública — e, como tal, deve poder ser explicada e questionada.\n\nLevando-se em conta o trecho 'Nos últimos anos, prefeituras de diferentes regiões passaram a adotar sistemas de inteligência artificial para agilizar atendimentos, analisar pedidos de licença e identificar áreas com maior risco de enchentes', julgue os itens abaixo:\nI. A forma verbal 'passaram' concorda em número e pessoa com o sujeito 'prefeituras de diferentes regiões'.\nII. Em 'para agilizar atendimentos', a preposição 'para' introduz uma ideia de finalidade, equivalendo a 'a fim de'.\nIII. A expressão 'de diferentes regiões' especifica quais prefeituras adotaram os sistemas, funcionando como adjunto adnominal.\nMarque a opção CORRETA:",
    options: ["Somente o item I está correto.","Somente o item II está correto.","Somente o item III está correto.","Todos os itens estão corretos.","Todos os itens estão incorretos."],
    answer: 3,
    explanation: "Os três itens estão corretos: 'prefeituras de diferentes regiões' é o sujeito de 'passaram'; 'para agilizar' expressa finalidade; e 'de diferentes regiões' é locução adjetiva que especifica 'prefeituras' (adjunto adnominal)."
  },
  {
    id: "ptl64", topic: "pt-leitura", difficulty: "Médio",
    question: "Leia o texto que segue e responda às questões de 01 a 10.\n\ninteligência artificial no serviço público: limites e cuidados no uso de algoritmos\n\nNos últimos anos, prefeituras de diferentes regiões passaram a adotar sistemas de inteligência artificial para agilizar atendimentos, analisar pedidos de licença e identificar áreas com maior risco de enchentes. A promessa, segundo empresas do setor, é reduzir filas e tornar as decisões mais rápidas e precisas. Especialistas, contudo, alertam que a adoção dessas ferramentas exige regras claras e transparência.\n\nUm dos principais riscos é a chamada 'caixa-preta' dos algoritmos: em muitos casos, não é possível saber exatamente quais critérios levaram o sistema a aprovar ou negar um pedido. Quando decisões afetam direitos dos cidadãos, essa opacidade torna-se especialmente preocupante. Para os especialistas, não é fácil garantir que os modelos sejam auditáveis; por isso, pesquisadores recomendam que os órgãos públicos mantenham a possibilidade de revisão humana e divulguem os dados utilizados no treinamento.\n\nA tecnologia, bem aplicada, pode ampliar a eficiência do Estado sem substituir o julgamento dos servidores. O caminho, portanto, não é recusar a inovação, mas submetê-la a controles democráticos. Afinal, uma decisão automatizada continua sendo uma decisão pública — e, como tal, deve poder ser explicada e questionada.\n\nNo trecho 'Especialistas, contudo, alertam que a adoção dessas ferramentas exige regras claras e transparência', as vírgulas que isolam 'contudo' têm função de:",
    options: ["isolar vocativo.","isolar conectivo adversativo deslocado.","enumerar itens.","isolar aposto explicativo.","separar orações subordinadas."],
    answer: 1,
    explanation: "'Contudo' é conectivo adversativo deslocado no interior da oração; as vírgulas isolam esse conectivo. Não há vocativo, aposto nem enumeração."
  },
  {
    id: "ptl65", topic: "pt-leitura", difficulty: "Médio",
    question: "Leia o texto que segue e responda às questões de 01 a 10.\n\ninteligência artificial no serviço público: limites e cuidados no uso de algoritmos\n\nNos últimos anos, prefeituras de diferentes regiões passaram a adotar sistemas de inteligência artificial para agilizar atendimentos, analisar pedidos de licença e identificar áreas com maior risco de enchentes. A promessa, segundo empresas do setor, é reduzir filas e tornar as decisões mais rápidas e precisas. Especialistas, contudo, alertam que a adoção dessas ferramentas exige regras claras e transparência.\n\nUm dos principais riscos é a chamada 'caixa-preta' dos algoritmos: em muitos casos, não é possível saber exatamente quais critérios levaram o sistema a aprovar ou negar um pedido. Quando decisões afetam direitos dos cidadãos, essa opacidade torna-se especialmente preocupante. Para os especialistas, não é fácil garantir que os modelos sejam auditáveis; por isso, pesquisadores recomendam que os órgãos públicos mantenham a possibilidade de revisão humana e divulguem os dados utilizados no treinamento.\n\nA tecnologia, bem aplicada, pode ampliar a eficiência do Estado sem substituir o julgamento dos servidores. O caminho, portanto, não é recusar a inovação, mas submetê-la a controles democráticos. Afinal, uma decisão automatizada continua sendo uma decisão pública — e, como tal, deve poder ser explicada e questionada.\n\nA única palavra abaixo que é acentuada exatamente pela mesma regra de 'possível' é:",
    options: ["últimos","fácil","regiões","transparência","públicos"],
    answer: 1,
    explanation: "'possível' e 'fácil' são paroxítonas terminadas em L. 'últimos' e 'públicos' são proparoxítonas; 'regiões' é oxítona terminada em ões; 'transparência' é paroxítona terminada em ditongo."
  },
  {
    id: "ptl66", topic: "pt-leitura", difficulty: "Difícil",
    question: "Leia o texto que segue e responda às questões de 01 a 10.\n\ninteligência artificial no serviço público: limites e cuidados no uso de algoritmos\n\nNos últimos anos, prefeituras de diferentes regiões passaram a adotar sistemas de inteligência artificial para agilizar atendimentos, analisar pedidos de licença e identificar áreas com maior risco de enchentes. A promessa, segundo empresas do setor, é reduzir filas e tornar as decisões mais rápidas e precisas. Especialistas, contudo, alertam que a adoção dessas ferramentas exige regras claras e transparência.\n\nUm dos principais riscos é a chamada 'caixa-preta' dos algoritmos: em muitos casos, não é possível saber exatamente quais critérios levaram o sistema a aprovar ou negar um pedido. Quando decisões afetam direitos dos cidadãos, essa opacidade torna-se especialmente preocupante. Para os especialistas, não é fácil garantir que os modelos sejam auditáveis; por isso, pesquisadores recomendam que os órgãos públicos mantenham a possibilidade de revisão humana e divulguem os dados utilizados no treinamento.\n\nA tecnologia, bem aplicada, pode ampliar a eficiência do Estado sem substituir o julgamento dos servidores. O caminho, portanto, não é recusar a inovação, mas submetê-la a controles democráticos. Afinal, uma decisão automatizada continua sendo uma decisão pública — e, como tal, deve poder ser explicada e questionada.\n\nA partir do trecho 'Quando decisões afetam direitos dos cidadãos, essa opacidade torna-se especialmente preocupante', julgue os itens abaixo:\nI. A forma verbal 'afetam' está no singular, concordando com 'direitos'.\nII. Em 'torna-se', o pronome está em posição proclítica, atraído pela palavra 'opacidade'.\nIII. O vocábulo 'especialmente' modifica o adjetivo 'preocupante', intensificando seu valor.\nMarque a opção CORRETA:",
    options: ["Somente o item I está correto.","Somente o item II está correto.","Somente o item III está correto.","Todos os itens estão corretos.","Todos os itens estão incorretos."],
    answer: 2,
    explanation: "Somente o item III está correto: 'especialmente' é advérbio de intensidade que modifica 'preocupante'. 'Afetam' está no plural, concordando com 'decisões'; e o pronome de 'torna-se' está em posição enclítica, pois não há palavra atrativa antes do verbo."
  },
  {
    id: "ptl67", topic: "pt-leitura", difficulty: "Difícil",
    question: "Leia o texto que segue e responda às questões de 01 a 10.\n\ninteligência artificial no serviço público: limites e cuidados no uso de algoritmos\n\nNos últimos anos, prefeituras de diferentes regiões passaram a adotar sistemas de inteligência artificial para agilizar atendimentos, analisar pedidos de licença e identificar áreas com maior risco de enchentes. A promessa, segundo empresas do setor, é reduzir filas e tornar as decisões mais rápidas e precisas. Especialistas, contudo, alertam que a adoção dessas ferramentas exige regras claras e transparência.\n\nUm dos principais riscos é a chamada 'caixa-preta' dos algoritmos: em muitos casos, não é possível saber exatamente quais critérios levaram o sistema a aprovar ou negar um pedido. Quando decisões afetam direitos dos cidadãos, essa opacidade torna-se especialmente preocupante. Para os especialistas, não é fácil garantir que os modelos sejam auditáveis; por isso, pesquisadores recomendam que os órgãos públicos mantenham a possibilidade de revisão humana e divulguem os dados utilizados no treinamento.\n\nA tecnologia, bem aplicada, pode ampliar a eficiência do Estado sem substituir o julgamento dos servidores. O caminho, portanto, não é recusar a inovação, mas submetê-la a controles democráticos. Afinal, uma decisão automatizada continua sendo uma decisão pública — e, como tal, deve poder ser explicada e questionada.\n\nA partir do trecho 'Para os especialistas, não é fácil garantir que os modelos sejam auditáveis; por isso, pesquisadores recomendam que os órgãos públicos mantenham a possibilidade de revisão humana e divulguem os dados utilizados no treinamento', julgue os itens abaixo:\nI. O conectivo 'por isso' introduz uma causa do que foi afirmado no período anterior.\nII. As formas verbais 'mantenham' e 'divulguem' estão no presente do subjuntivo e concordam com o sujeito 'os órgãos públicos'.\nIII. Em 'dados utilizados no treinamento', o particípio 'utilizados' deveria ficar no singular para concordar com 'treinamento'.\nMarque a opção CORRETA:",
    options: ["Somente o item I está correto.","Somente o item II está correto.","Somente o item III está correto.","Todos os itens estão corretos.","Todos os itens estão incorretos."],
    answer: 1,
    explanation: "Somente o item II está correto: 'mantenham' e 'divulguem' estão no presente do subjuntivo, concordando com 'os órgãos públicos'. 'Por isso' introduz uma consequência, e 'utilizados' concorda com 'dados' (masculino plural)."
  },
  {
    id: "ptl68", topic: "pt-leitura", difficulty: "Médio",
    question: "Leia o texto que segue e responda às questões de 01 a 10.\n\ninteligência artificial no serviço público: limites e cuidados no uso de algoritmos\n\nNos últimos anos, prefeituras de diferentes regiões passaram a adotar sistemas de inteligência artificial para agilizar atendimentos, analisar pedidos de licença e identificar áreas com maior risco de enchentes. A promessa, segundo empresas do setor, é reduzir filas e tornar as decisões mais rápidas e precisas. Especialistas, contudo, alertam que a adoção dessas ferramentas exige regras claras e transparência.\n\nUm dos principais riscos é a chamada 'caixa-preta' dos algoritmos: em muitos casos, não é possível saber exatamente quais critérios levaram o sistema a aprovar ou negar um pedido. Quando decisões afetam direitos dos cidadãos, essa opacidade torna-se especialmente preocupante. Para os especialistas, não é fácil garantir que os modelos sejam auditáveis; por isso, pesquisadores recomendam que os órgãos públicos mantenham a possibilidade de revisão humana e divulguem os dados utilizados no treinamento.\n\nA tecnologia, bem aplicada, pode ampliar a eficiência do Estado sem substituir o julgamento dos servidores. O caminho, portanto, não é recusar a inovação, mas submetê-la a controles democráticos. Afinal, uma decisão automatizada continua sendo uma decisão pública — e, como tal, deve poder ser explicada e questionada.\n\nA partir do trecho 'O caminho, portanto, não é recusar a inovação, mas submetê-la a controles democráticos', julgue os itens abaixo:\nI. Em 'submetê-la', o pronome 'la' retoma 'a inovação'.\nII. O conectivo 'mas' liga termos que se opõem, indicando que o caminho proposto não é recusar a inovação, e sim submetê-la a controles.\nIII. As vírgulas em 'O caminho, portanto, não é...' isolam um conectivo conclusivo deslocado.\nMarque a opção CORRETA:",
    options: ["Somente o item I está correto.","Somente o item II está correto.","Somente o item III está correto.","Todos os itens estão corretos.","Todos os itens estão incorretos."],
    answer: 3,
    explanation: "Os três itens estão corretos: o pronome 'la' retoma 'a inovação'; 'mas' contrapõe 'recusar a inovação' a 'submetê-la a controles'; e 'portanto' é conectivo conclusivo deslocado, isolado por vírgulas."
  },
  {
    id: "ptl69", topic: "pt-leitura", difficulty: "Médio",
    question: "Leia o texto que segue e responda às questões de 01 a 10.\n\ninteligência artificial no serviço público: limites e cuidados no uso de algoritmos\n\nNos últimos anos, prefeituras de diferentes regiões passaram a adotar sistemas de inteligência artificial para agilizar atendimentos, analisar pedidos de licença e identificar áreas com maior risco de enchentes. A promessa, segundo empresas do setor, é reduzir filas e tornar as decisões mais rápidas e precisas. Especialistas, contudo, alertam que a adoção dessas ferramentas exige regras claras e transparência.\n\nUm dos principais riscos é a chamada 'caixa-preta' dos algoritmos: em muitos casos, não é possível saber exatamente quais critérios levaram o sistema a aprovar ou negar um pedido. Quando decisões afetam direitos dos cidadãos, essa opacidade torna-se especialmente preocupante. Para os especialistas, não é fácil garantir que os modelos sejam auditáveis; por isso, pesquisadores recomendam que os órgãos públicos mantenham a possibilidade de revisão humana e divulguem os dados utilizados no treinamento.\n\nA tecnologia, bem aplicada, pode ampliar a eficiência do Estado sem substituir o julgamento dos servidores. O caminho, portanto, não é recusar a inovação, mas submetê-la a controles democráticos. Afinal, uma decisão automatizada continua sendo uma decisão pública — e, como tal, deve poder ser explicada e questionada.\n\nNo trecho 'Afinal, uma decisão automatizada continua sendo uma decisão pública — e, como tal, deve poder ser explicada e questionada', a expressão 'como tal' retoma:",
    options: ["a ideia de decisão pública.","a ideia de inovação tecnológica.","a revisão humana.","a opacidade dos algoritmos.","a eficiência do Estado."],
    answer: 0,
    explanation: "A expressão 'como tal' retoma 'uma decisão pública': por ser uma decisão pública, deve poder ser explicada e questionada. As demais expressões não correspondem ao referente retomado."
  },
  {
    id: "ptl70", topic: "pt-leitura", difficulty: "Médio",
    question: "Leia o texto que segue e responda às questões de 01 a 10.\n\ninteligência artificial no serviço público: limites e cuidados no uso de algoritmos\n\nNos últimos anos, prefeituras de diferentes regiões passaram a adotar sistemas de inteligência artificial para agilizar atendimentos, analisar pedidos de licença e identificar áreas com maior risco de enchentes. A promessa, segundo empresas do setor, é reduzir filas e tornar as decisões mais rápidas e precisas. Especialistas, contudo, alertam que a adoção dessas ferramentas exige regras claras e transparência.\n\nUm dos principais riscos é a chamada 'caixa-preta' dos algoritmos: em muitos casos, não é possível saber exatamente quais critérios levaram o sistema a aprovar ou negar um pedido. Quando decisões afetam direitos dos cidadãos, essa opacidade torna-se especialmente preocupante. Para os especialistas, não é fácil garantir que os modelos sejam auditáveis; por isso, pesquisadores recomendam que os órgãos públicos mantenham a possibilidade de revisão humana e divulguem os dados utilizados no treinamento.\n\nA tecnologia, bem aplicada, pode ampliar a eficiência do Estado sem substituir o julgamento dos servidores. O caminho, portanto, não é recusar a inovação, mas submetê-la a controles democráticos. Afinal, uma decisão automatizada continua sendo uma decisão pública — e, como tal, deve poder ser explicada e questionada.\n\nNo trecho 'Um dos principais riscos é a chamada caixa-preta dos algoritmos', a expressão 'caixa-preta' é empregada para:",
    options: ["indicar um equipamento de segurança física dos servidores.","criticar a falta de transparência sobre os critérios usados pelos sistemas.","elogiar a eficiência dos órgãos públicos.","designar os dados usados no treinamento dos modelos.","explicar como os algoritmos são programados."],
    answer: 1,
    explanation: "No texto, 'caixa-preta' é metáfora para a opacidade dos sistemas: não se sabe exatamente quais critérios levaram o algoritmo a aprovar ou negar um pedido. A expressão critica, portanto, a falta de transparência, e não um equipamento físico."
  },

  /* ---------------- INFORMÁTICA: QUESTÕES ESTILO COPESE (5 ALTERNATIVAS) ---------------- */
  {
    id: "hw46", topic: "hardware", difficulty: "Médio",
    question: "Sobre a memória cache em processadores, assinale a opção CORRETA:",
    options: ["É uma memória volátil, de acesso mais lento que a RAM, que armazena todos os dados do disco rígido.","É uma memória não volátil que mantém os dados quando o computador é desligado.","Substitui a RAM quando o computador é ligado, armazenando o sistema operacional.","É uma memória volátil de alta velocidade, geralmente de menor capacidade que a RAM, que armazena os dados e instruções mais acessados pelo processador.","É responsável por converter a corrente alternada em corrente contínua para os componentes."],
    answer: 3,
    explanation: "A memória cache é volátil, muito rápida (feita com tecnologia SRAM) e tem capacidade menor que a RAM; fica entre o processador e a RAM, guardando os dados e instruções usados com mais frequência. Não é não volátil, não substitui a RAM nem converte corrente."
  },
  {
    id: "hw47", topic: "hardware", difficulty: "Fácil",
    question: "A opção que descreve CORRETAMENTE a diferença entre SSD e HD é:",
    options: ["O SSD utiliza discos magnéticos giratórios, enquanto o HD usa memória flash.","O SSD usa memória flash, sem partes móveis, e oferece maior velocidade de leitura e gravação; o HD usa discos magnéticos giratórios.","Ambos usam memória flash, mas o HD possui maior capacidade e é sempre mais rápido.","O HD é volátil e perde os dados quando o computador é desligado, ao contrário do SSD.","O SSD é um dispositivo apenas de leitura, enquanto o HD permite gravação."],
    answer: 1,
    explanation: "O SSD (Solid State Drive) usa memória flash, sem partes móveis, sendo mais rápido e resistente a impactos. O HD (disco rígido) usa pratos magnéticos giratórios e cabeças de leitura/gravação. Ambos são não voláteis e permitem leitura e gravação."
  },
  {
    id: "hw48", topic: "hardware", difficulty: "Médio",
    question: "Sobre a BIOS/UEFI de um computador, assinale a opção CORRETA:",
    options: ["A BIOS é um software aplicativo instalado no disco rígido que gerencia as contas de usuário.","A UEFI só funciona em computadores que não possuem memória RAM.","A BIOS/UEFI armazena os arquivos do usuário em memória volátil.","A UEFI é um protocolo de rede que substitui o IPv4.","A BIOS/UEFI é responsável por inicializar o hardware, executar o POST e iniciar o carregamento do sistema operacional."],
    answer: 4,
    explanation: "BIOS/UEFI é o firmware de inicialização: testa e inicializa os componentes (POST), localiza o dispositivo de boot e transfere o controle ao carregador do sistema operacional. Não é aplicativo do sistema, protocolo de rede nem armazena os arquivos do usuário."
  },
  {
    id: "hw49", topic: "hardware", difficulty: "Fácil",
    question: "Sobre barramentos (buses) em computadores, marque a opção CORRETA:",
    options: ["Os barramentos são caminhos de comunicação que transportam dados, endereços e sinais de controle entre os componentes do computador.","O barramento PCI Express (PCIe) é utilizado exclusivamente para conectar cabos de rede.","O barramento de dados é unidirecional e transporta apenas endereços de memória.","O barramento ISA é o padrão atual para placas de vídeo de alto desempenho.","Os barramentos não influenciam no desempenho do computador."],
    answer: 0,
    explanation: "Barramentos são vias de comunicação (dados, endereços e controle) entre CPU, memória e periféricos. O PCIe é um barramento serial de alta velocidade usado por placas de vídeo, SSDs, redes etc.; o ISA é antigo; e o barramento influencia diretamente o desempenho."
  },
  {
    id: "hw50", topic: "hardware", difficulty: "Médio",
    question: "Sobre dispositivos de entrada e saída, julgue os itens abaixo:\nI. O teclado é um dispositivo de entrada, e o monitor é um dispositivo de saída.\nII. O disco rígido pode ser considerado um dispositivo de armazenamento, pois permite gravar e ler dados.\nIII. Uma impressora multifuncional pode desempenhar funções de entrada (digitalização) e de saída (impressão).\nMarque a opção CORRETA:",
    options: ["Somente o item I está correto.","Somente o item II está correto.","Somente o item III está correto.","Todos os itens estão corretos.","Todos os itens estão incorretos."],
    answer: 3,
    explanation: "Os três itens estão corretos: teclado entra dados e monitor os exibe; o disco rígido grava e lê dados (armazenamento); e a multifuncional digitaliza (entrada) e imprime (saída)."
  },
  {
    id: "so45", topic: "so", difficulty: "Fácil",
    question: "No Linux, o comando que exibe as permissões, o proprietário e o tamanho dos arquivos de um diretório é:",
    options: ["chmod","ls -l","pwd","chown","df -h"],
    answer: 1,
    explanation: "'ls -l' lista o conteúdo em formato longo, mostrando permissões, número de links, proprietário, grupo, tamanho e data. 'chmod' altera permissões; 'chown' altera proprietário; 'pwd' mostra o diretório atual; 'df -h' exibe o uso de espaço em disco."
  },
  {
    id: "so46", topic: "so", difficulty: "Fácil",
    question: "No Windows 10/11, o atalho de teclado que abre diretamente o Gerenciador de Tarefas é:",
    options: ["Ctrl+Alt+Del","Win+L","Ctrl+Shift+Esc","Alt+F4","Win+E"],
    answer: 2,
    explanation: "Ctrl+Shift+Esc abre diretamente o Gerenciador de Tarefas. Ctrl+Alt+Del abre a tela de segurança com opções (bloquear, sair, gerenciar tarefas); Win+L bloqueia a sessão; Alt+F4 fecha a janela ativa; Win+E abre o Explorador de Arquivos."
  },
  {
    id: "so47", topic: "so", difficulty: "Médio",
    question: "Sobre sistemas de arquivos, julgue os itens abaixo:\nI. O NTFS é o sistema de arquivos padrão de instalações modernas do Windows e oferece recursos como permissões de segurança e journaling.\nII. O exFAT é indicado para dispositivos removíveis, como pendrives e cartões de memória, e suporta arquivos grandes.\nIII. O EXT4 é um sistema de arquivos nativo do Linux e suporta journaling.\nMarque a opção CORRETA:",
    options: ["Somente o item I está correto.","Somente o item II está correto.","Somente o item III está correto.","Todos os itens estão corretos.","Todos os itens estão incorretos."],
    answer: 3,
    explanation: "Os três itens estão corretos: NTFS é padrão no Windows moderno (permissões, journaling, criptografia); exFAT é voltado a mídias removíveis e arquivos grandes; EXT4 é nativo do Linux e tem journaling."
  },
  {
    id: "so48", topic: "so", difficulty: "Médio",
    question: "Em um sistema operacional, a função do escalonador (scheduler) de processos é:",
    options: ["armazenar permanentemente os arquivos do usuário no disco","decidir qual processo em estado de pronto deve ser executado pela CPU e por quanto tempo","traduzir endereços virtuais em endereços físicos de memória","gerenciar exclusivamente os dispositivos de entrada e saída","criptografar os processos em execução"],
    answer: 1,
    explanation: "O escalonador escolhe entre os processos prontos qual utilizará a CPU e por quanto tempo (ex.: round-robin, prioridade). Tradução de endereços é função da MMU/gerência de memória; dispositivos são gerenciados pelo subsistema de E/S."
  },
  {
    id: "so49", topic: "so", difficulty: "Fácil",
    question: "No Linux, o comando sudo é utilizado para:",
    options: ["listar os diretórios do usuário","compactar arquivos no formato .zip","alterar o endereço IP da interface de rede","instalar drivers automaticamente","executar um comando com privilégios de superusuário (root), conforme a política de permissões"],
    answer: 4,
    explanation: "O 'sudo' (superuser do) permite que um usuário autorizado execute comandos como root (ou outro usuário), conforme as regras do arquivo /etc/sudoers. Não lista, não compacta, não altera IP nem instala drivers por si só."
  },
  {
    id: "rd47", topic: "redes", difficulty: "Médio",
    question: "A opção que descreve CORRETAMENTE a diferença entre os protocolos TCP e UDP é:",
    options: ["O TCP é um protocolo sem conexão e não confiável, enquanto o UDP é orientado a conexão e confiável.","Ambos são protocolos de camada de aplicação e não garantem entrega.","O TCP é orientado a conexão e implementa entrega confiável, com confirmação e retransmissão; o UDP é sem conexão, não garante entrega e é usado em aplicações sensíveis a atraso.","O UDP garante entrega e retransmissão de pacotes, enquanto o TCP não oferece essas funcionalidades.","O TCP é usado apenas para transmissão de vídeo em tempo real, e o UDP apenas para transferência de arquivos."],
    answer: 2,
    explanation: "TCP e UDP são protocolos da camada de transporte. O TCP é orientado a conexão (three-way handshake), confiável (ACKs, retransmissão, ordenação); o UDP não estabelece conexão, não garante entrega/ordem e tem baixo overhead, sendo usado em streaming, VoIP, DNS e jogos."
  },
  {
    id: "rd48", topic: "redes", difficulty: "Fácil",
    question: "Sobre o endereçamento IPv4, assinale a opção CORRETA:",
    options: ["Um endereço IPv4 possui 128 bits, divididos em oito grupos hexadecimais.","Um endereço IPv4 possui 32 bits, representado por quatro octetos decimais separados por pontos.","Um endereço IPv4 possui 64 bits, pois é formado por oito octetos.","O endereço 192.168.1.1 é um endereço público, roteável diretamente na internet.","O IPv4 dispensa o uso de máscara de sub-rede em qualquer configuração."],
    answer: 1,
    explanation: "IPv4 tem 32 bits (4 octetos de 8 bits, separados por pontos). 128 bits/hexadecimal é IPv6. 192.168.1.1 pertence à faixa privada 192.168.0.0/16. A máscara é necessária para separar rede e host."
  },
  {
    id: "rd49", topic: "redes", difficulty: "Médio",
    question: "Sobre o protocolo IPv6, marque a opção CORRETA:",
    options: ["Possui endereços de 64 bits, totalizando cerca de 4,3 bilhões de endereços.","É incompatível com o IPv4 em qualquer cenário, impedindo mecanismos de transição.","Não oferece suporte à autoconfiguração de endereços.","Foi projetado para substituir o protocolo HTTP no acesso a páginas web.","Possui endereços de 128 bits, representados em notação hexadecimal com oito grupos separados por dois pontos."],
    answer: 4,
    explanation: "IPv6 tem 128 bits (8 grupos de 4 dígitos hexadecimais separados por ':'), com suporte a autoconfiguração (SLAAC) e mecanismos de transição/coexistência com IPv4 (pilha dupla, túneis, NAT64). 32 bits/4,3 bilhões é IPv4, e HTTP é da camada de aplicação."
  },
  {
    id: "rd50", topic: "redes", difficulty: "Médio",
    question: "A principal função de um roteador em uma rede de computadores é:",
    options: ["interligar dispositivos na mesma rede local, filtrando quadros pelo endereço MAC","ampliar o sinal Wi-Fi para áreas sem cobertura","converter sinais analógicos em digitais","fornecer energia elétrica aos computadores da rede","encaminhar pacotes entre diferentes redes, determinando a melhor rota com base em endereços IP"],
    answer: 4,
    explanation: "O roteador atua na camada de rede (camada 3) e encaminha pacotes entre redes distintas, consultando tabelas de rotas com base no endereço IP. Filtrar quadros por MAC é função do switch (camada 2); ampliar Wi-Fi é do repetidor/access point."
  },
  {
    id: "rd51", topic: "redes", difficulty: "Médio",
    question: "Sobre o protocolo HTTP, assinale a opção CORRETA:",
    options: ["É um protocolo da camada de aplicação, sem estado (stateless), que utiliza métodos como GET e POST em requisições entre cliente e servidor.","É um protocolo de transporte confiável que garante a entrega de pacotes.","Criptografa nativamente todas as requisições, sendo idêntico ao HTTPS em segurança.","Utiliza exclusivamente UDP na comunicação entre cliente e servidor.","Foi substituído pelo SMTP no acesso a páginas web."],
    answer: 0,
    explanation: "HTTP é da camada de aplicação e sem estado: cada requisição é tratada independentemente, usando métodos (GET, POST, PUT, DELETE etc.). Normalmente roda sobre TCP (HTTP/3 sobre QUIC/UDP). A segurança é fornecida pelo HTTPS com TLS/SSL; SMTP é para envio de e-mail."
  },
  {
    id: "rd52", topic: "redes", difficulty: "Médio",
    question: "Sobre equipamentos de rede, julgue os itens abaixo:\nI. O switch encaminha quadros com base no endereço MAC, diferentemente do hub, que repete o sinal para todas as portas.\nII. O roteador opera principalmente na camada 3 (camada de rede) do modelo OSI.\nIII. O firewall pode filtrar tráfego de rede conforme regras de segurança, embora não seja a única forma de proteção.\nMarque a opção CORRETA:",
    options: ["Somente o item I está correto.","Somente o item II está correto.","Somente o item III está correto.","Todos os itens estão corretos.","Todos os itens estão incorretos."],
    answer: 3,
    explanation: "Os três itens estão corretos: o switch é camada 2 e aprende MACs; o hub é físico e repete o sinal; o roteador encaminha por IP (camada 3); e o firewall aplica regras de filtragem, podendo integrar uma estratégia com antivírus, IPS, segregação etc."
  },
  {
    id: "ae46", topic: "escritorio", difficulty: "Fácil",
    question: "No Microsoft Excel, a função SE(condição; valor_se_verdadeiro; valor_se_falso) é utilizada para:",
    options: ["somar automaticamente um intervalo de células.","substituir textos em uma planilha.","criptografar a planilha.","criar uma macro automaticamente.","realizar um teste lógico, retornando um valor se a condição for verdadeira e outro se for falsa."],
    answer: 4,
    explanation: "A função SE avalia uma condição lógica e retorna o valor especificado para o caso verdadeiro ou para o falso. Somar intervalo é SOM; substituir textos é SUBSTITUIR/LOCALIZAR; macros e criptografia não são papel do SE."
  },
  {
    id: "ae47", topic: "escritorio", difficulty: "Médio",
    question: "No Microsoft Excel, a referência $A$1 em uma fórmula indica:",
    options: ["uma referência absoluta, que não é alterada ao copiar a fórmula para outras células.","uma referência relativa, ajustada automaticamente ao copiar a fórmula.","um erro de sintaxe da fórmula.","um intervalo nomeado.","uma referência a outra pasta de trabalho."],
    answer: 0,
    explanation: "O cifrão ($) fixa coluna e linha: $A$1 é referência absoluta (endereço fixo ao copiar/arrastar). A1 (sem cifrões) é relativa e se ajusta ao copiar; $A1 fixa a coluna e A$1 fixa a linha."
  },
  {
    id: "ae48", topic: "escritorio", difficulty: "Fácil",
    question: "No Microsoft Word, o recurso que permite gerar cartas personalizadas para vários destinatários a partir de uma planilha é:",
    options: ["Controle de Alterações","Mala direta","Macro de formatação","Sumário automático","Comentários"],
    answer: 1,
    explanation: "A Mala Direta combina um documento-modelo com uma fonte de dados (planilha, tabela, lista) para gerar cartas, etiquetas ou e-mails personalizados. Controle de Alterações registra revisões; Sumário automático gera índice; Comentários são anotações."
  },
  {
    id: "ae49", topic: "escritorio", difficulty: "Médio",
    question: "Sobre recursos de planilhas eletrônicas, julgue os itens abaixo:\nI. A função CONT.SE conta o número de células de um intervalo que atendem a um critério especificado.\nII. A função SOMASE soma os valores de um intervalo que atendem a um critério.\nIII. A alça de preenchimento permite copiar e estender fórmulas e sequências para células adjacentes.\nMarque a opção CORRETA:",
    options: ["Somente o item I está correto.","Somente o item II está correto.","Somente o item III está correto.","Todos os itens estão corretos.","Todos os itens estão incorretos."],
    answer: 3,
    explanation: "Os três itens estão corretos: CONT.SE conta células conforme critério; SOMASE soma valores conforme critério; e a alça de preenchimento (canto inferior direito da célula selecionada) replica fórmulas e sequências por arraste ou duplo clique."
  },
  {
    id: "in45", topic: "internet", difficulty: "Médio",
    question: "Sobre os protocolos de e-mail, assinale a opção CORRETA:",
    options: ["O IMAP permite manter e sincronizar as mensagens no servidor, acessando-as de vários dispositivos; o POP3, em geral, baixa as mensagens para o dispositivo local.","O POP3 mantém as mensagens sincronizadas no servidor por padrão, sendo ideal para acesso em vários dispositivos; o IMAP baixa e apaga as mensagens.","O SMTP é utilizado para a leitura de mensagens recebidas.","O HTTP substituiu os protocolos de e-mail na internet.","IMAP e POP3 são protocolos de transferência de arquivos e não se aplicam a mensagens."],
    answer: 0,
    explanation: "IMAP mantém as mensagens no servidor e sincroniza estados (lidas, pastas) entre dispositivos. POP3 tende a baixar as mensagens para o cliente local. SMTP serve ao envio/retransmissão de mensagens, não à leitura."
  },
  {
    id: "in46", topic: "internet", difficulty: "Médio",
    question: "Em relação ao HTTPS, assinale a opção CORRETA:",
    options: ["É mais rápido que o HTTP porque dispensa criptografia.","Dispensa certificados digitais para funcionar.","Funciona apenas com o protocolo HTTP/2.","Utiliza criptografia por meio do TLS/SSL, oferecendo confidencialidade e integridade na comunicação entre cliente e servidor.","É um protocolo de e-mail utilizado para envio de mensagens."],
    answer: 3,
    explanation: "HTTPS é o HTTP sobre TLS/SSL: garante confidencialidade, integridade e autenticação do servidor por certificado digital. Funciona com HTTP/1.1, HTTP/2 e HTTP/3; não é protocolo de e-mail."
  },
  {
    id: "in47", topic: "internet", difficulty: "Fácil",
    question: "Sobre cookies no navegador, assinale a opção CORRETA:",
    options: ["São programas maliciosos instalados no computador.","Impedem o funcionamento do HTTPS como protocolo de segurança.","São utilizados exclusivamente para acelerar downloads.","Não podem ser bloqueados pelo navegador.","São pequenos arquivos/registros que armazenam informações de estado e preferências do usuário em um site."],
    answer: 4,
    explanation: "Cookies são dados (nome, valor, domínio, validade) armazenados pelo navegador para manter estado/sessão, preferências e personalização. Não são malwares, não impedem HTTPS e podem ser bloqueados ou gerenciados nas configurações do navegador."
  },
  {
    id: "in48", topic: "internet", difficulty: "Fácil",
    question: "Sobre computação em nuvem, marque a opção CORRETA:",
    options: ["Exige que os dados sejam armazenados apenas localmente.","É o mesmo que intranet.","É a disponibilização de serviços de computação (armazenamento, processamento e aplicações) pela internet, podendo ser pública, privada ou híbrida.","Não oferece escalabilidade de recursos.","Só pode ser utilizada por órgãos públicos."],
    answer: 2,
    explanation: "Computação em nuvem entrega recursos de TI sob demanda via internet (IaaS, PaaS, SaaS), com modelos público, privado e híbrido, e oferece elasticidade/escalabilidade. Intranet é a rede interna da organização; não há restrição a órgãos públicos."
  },
  {
    id: "sg45", topic: "seguranca", difficulty: "Fácil",
    question: "A autenticação multifatorial (MFA) é caracterizada por:",
    options: ["utilizar apenas senha.","dispensar o uso de senhas em qualquer caso.","ser usada apenas em redes cabeadas.","combinar duas ou mais formas independentes de verificação de identidade, como algo que o usuário sabe, possui ou é.","garantir que o computador nunca seja infectado por malwares."],
    answer: 3,
    explanation: "MFA combina fatores de categorias diferentes: conhecimento (senha/PIN), posse (token, celular, smartcard) e biometria (algo que o usuário é). Aumenta a segurança, mas não elimina senhas nem impede infecções por malware."
  },
  {
    id: "sg46", topic: "seguranca", difficulty: "Médio",
    question: "Sobre a estratégia de backup 3-2-1, marque a opção CORRETA:",
    options: ["3 cópias dos dados, em 2 tipos de mídia diferentes, com 1 cópia fora do local (off-site).","3 backups diários, em 2 servidores, com 1 cópia criptografada.","3 usuários autorizados, 2 senhas e 1 administrador.","3 tipos de antivírus, 2 firewalls e 1 VPN.","3 cópias no mesmo computador, em pastas diferentes."],
    answer: 0,
    explanation: "A regra 3-2-1 recomenda 3 cópias dos dados, em pelo menos 2 mídias/tipos diferentes, com 1 cópia off-site (fora do local), protegendo contra falhas de hardware, desastres e ataques como ransomware."
  },
  {
    id: "sg47", topic: "seguranca", difficulty: "Médio",
    question: "Sobre funções de hash criptográfico, assinale a opção CORRETA:",
    options: ["São reversíveis e permitem recuperar a mensagem original.","São utilizados para criptografar arquivos grandes com chave simétrica.","São usados apenas em certificados digitais, nunca para verificar integridade.","Tornam desnecessário o uso de assinaturas digitais.","Geram um resumo de tamanho fixo que permite verificar a integridade dos dados, sendo inviável reverter o processo para obter a mensagem original."],
    answer: 4,
    explanation: "Funções de hash (SHA-256, por exemplo) produzem uma saída de tamanho fixo, de mão única (não reversível), usada para integridade, armazenamento de senhas com salt e assinaturas digitais. Criptografia simétrica é outra operação; hash não substitui assinatura digital."
  },
  {
    id: "sg48", topic: "seguranca", difficulty: "Médio",
    question: "Sobre malware e engenharia social, julgue os itens abaixo:\nI. Um worm se propaga automaticamente pela rede, explorando vulnerabilidades, sem necessariamente depender de ação do usuário.\nII. Phishing é uma técnica de engenharia social que busca induzir a vítima a fornecer dados sensíveis, muitas vezes por mensagens fraudulentas.\nIII. Um cavalo de Troia (trojan) aparenta ser um programa legítimo, mas executa ações maliciosas ocultas.\nMarque a opção CORRETA:",
    options: ["Somente o item I está correto.","Somente o item II está correto.","Somente o item III está correto.","Todos os itens estão corretos.","Todos os itens estão incorretos."],
    answer: 3,
    explanation: "Os três itens estão corretos: worms se replicam e se espalham por rede; phishing engana a vítima para obter dados sensíveis; trojans se disfarçam de softwares legítimos para executar ações maliciosas."
  },
  {
    id: "sg49", topic: "seguranca", difficulty: "Fácil",
    question: "Em relação à LGPD (Lei nº 13.709/2018), assinale a opção CORRETA:",
    options: ["permite o tratamento de dados pessoais sem qualquer finalidade.","aplica-se apenas a dados de empresas privadas.","regula o tratamento de dados pessoais realizado por pessoas físicas e jurídicas de direito público e privado, com fundamentos como finalidade, adequação e segurança.","vedou totalmente o tratamento de dados pessoais no Brasil.","protege exclusivamente o número de CPF dos cidadãos."],
    answer: 2,
    explanation: "A LGPD disciplina o tratamento de dados pessoais por pessoas físicas e jurídicas, de direito público e privado, com base em princípios e fundamentos (finalidade, adequação, necessidade, segurança, transparência etc.). Não proíbe o tratamento, mas o condiciona a bases legais, e abrange todo dado pessoal."
  },
  {
    id: "bd48", topic: "bd-prog", difficulty: "Fácil",
    question: "Em bancos de dados relacionais, a chave estrangeira (foreign key) tem como função principal:",
    options: ["identificar unicamente cada registro da tabela.","manter a integridade referencial entre tabelas relacionadas.","acelerar consultas com um índice.","criptografar os dados da tabela.","armazenar dados binários."],
    answer: 1,
    explanation: "A chave estrangeira referencia a chave primária (ou única) de outra tabela (ou da mesma), garantindo integridade referencial: não permite referências a registros inexistentes. Identificar unicamente cada registro é papel da chave primária."
  },
  {
    id: "bd49", topic: "bd-prog", difficulty: "Fácil",
    question: "No modelo Entidade-Relacionamento (ER), o componente que representa a associação entre duas entidades é:",
    options: ["Atributo.","Domínio.","Registro.","Relacionamento.","Tabela virtual."],
    answer: 3,
    explanation: "No modelo ER, entidades representam objetos/conceitos, atributos são propriedades das entidades e relacionamentos representam associações entre entidades. Domínio é o conjunto de valores válidos de um atributo."
  },
  {
    id: "bd50", topic: "bd-prog", difficulty: "Médio",
    question: "Em SQL, a cláusula que permite filtrar os grupos resultantes de um GROUP BY, aplicando condições como HAVING COUNT(*) > 5, é:",
    options: ["WHERE","ORDER BY","HAVING","DISTINCT","UNION"],
    answer: 2,
    explanation: "WHERE filtra linhas antes do agrupamento; GROUP BY agrupa linhas; HAVING filtra grupos depois da agregação; ORDER BY ordena o resultado; DISTINCT elimina duplicadas; UNION combina conjuntos."
  },
  {
    id: "bd51", topic: "bd-prog", difficulty: "Médio",
    question: "Em programação orientada a objetos, permitir que uma subclasse sobrescreva (override) um método definido em sua superclasse, com comportamento específico, é uma manifestação de:",
    options: ["Encapsulamento.","Herança.","Polimorfismo.","Abstração.","Composição."],
    answer: 2,
    explanation: "A sobrescrita de métodos (override) é uma forma de polimorfismo em tempo de execução: a mesma chamada pode executar comportamentos diferentes conforme o tipo real do objeto. Herança é o mecanismo de reutilização/derivação; encapsulamento protege o estado interno; abstração destaca o essencial."
  },
  {
    id: "bd52", topic: "bd-prog", difficulty: "Fácil",
    question: "Sobre uma lista encadeada (linked list), assinale a opção CORRETA:",
    options: ["Cada célula contém um valor (dado) e uma referência (ponteiro) para a próxima célula.","Os elementos são armazenados em posições contíguas de memória.","Ocupa sempre uma quantidade fixa de memória, independentemente do número de elementos.","Não permite inserção de elementos no meio da lista.","É a estrutura ideal para acesso aleatório rápido pelo índice, como em arrays."],
    answer: 0,
    explanation: "Em uma lista encadeada, cada nó armazena o dado e o ponteiro para o próximo nó (ou anterior e próximo, em lista dupla). Os nós não ficam necessariamente contíguos, o uso de memória cresce com a lista e a inserção no meio é eficiente quando se tem a referência; acesso aleatório rápido é vantagem de arrays."
  },
  {
    id: "ia45", topic: "ia", difficulty: "Médio",
    question: "Na avaliação de modelos de classificação de IA, as métricas de precisão (precision) e cobertura (recall) são usadas para:",
    options: ["medir apenas o consumo de energia do modelo.","avaliar o desempenho em classificação, considerando os acertos positivos e a cobertura dos casos positivos reais.","criptografar o modelo treinado.","definir a arquitetura da rede neural.","substituir o conjunto de testes."],
    answer: 1,
    explanation: "Precisão = VP / (VP + FP): entre os positivos previstos, quantos são corretos. Recall = VP / (VP + FN): entre os positivos reais, quantos foram detectados. Ambas avaliam o desempenho em classificação, especialmente com classes desbalanceadas (ex.: fraude, doença)."
  },
  {
    id: "ia46", topic: "ia", difficulty: "Médio",
    question: "Sobre o fenômeno de 'alucinação' em modelos de linguagem (LLMs), assinale a opção CORRETA:",
    options: ["É quando o modelo desliga sozinho durante a inferência.","É quando o modelo sempre cita fontes verificadas antes de responder.","É um tipo de ataque de força bruta contra senhas.","É quando o modelo gera informações plausíveis, mas incorretas ou inventadas, sem base nos dados fornecidos.","Ocorre exclusivamente em modelos de visão computacional."],
    answer: 3,
    explanation: "Alucinação é a geração de conteúdo aparentemente convincente, porém falso ou inventado (fatos, citações, referências), pois o modelo produz texto provável e não consulta uma base de verdade. Mitigações incluem RAG, verificação e revisão humana."
  },
  {
    id: "ia47", topic: "ia", difficulty: "Fácil",
    question: "Sobre o aprendizado supervisionado, marque a opção CORRETA:",
    options: ["O modelo aprende a partir de dados de treinamento rotulados, com pares de entrada e saída esperada.","O modelo aprende sem qualquer dado de treinamento.","O modelo apenas agrupa dados sem rótulos por semelhança, como no aprendizado não supervisionado.","O modelo não precisa ser avaliado em dados novos.","É uma técnica exclusiva de redes neurais convolucionais."],
    answer: 0,
    explanation: "No aprendizado supervisionado, o treinamento usa exemplos rotulados (entrada → saída esperada) para classificação ou regressão. Agrupar dados sem rótulos é aprendizado não supervisionado; a avaliação em dados de teste/validação é etapa essencial e não é exclusividade de CNN."
  },
  {
    id: "sp47", topic: "suporte", difficulty: "Médio",
    question: "No contexto da ITIL, um incidente é definido como:",
    options: ["qualquer falha que cause ou possa causar interrupção não planejada de um serviço ou redução de sua qualidade.","uma solicitação padronizada de acesso ou informação.","uma mudança planejada na infraestrutura.","a causa raiz desconhecida de reclamações recorrentes.","um acordo de nível de serviço firmado com o cliente."],
    answer: 0,
    explanation: "Incidente é qualquer interrupção não planejada ou redução de qualidade de um serviço de TI. Solicitação de serviço é pedido padrão (ex.: acesso); mudança é alteração planejada; causa raiz de incidentes recorrentes é objeto do gerenciamento de problemas; ANS é acordo de nível de serviço."
  },
  {
    id: "sp48", topic: "suporte", difficulty: "Médio",
    question: "O processo de gerenciamento de problemas na ITIL tem como objetivo principal:",
    options: ["atender os chamados com rapidez, sem investigar causas.","instalar novos computadores nos usuários.","registrar mudanças na infraestrutura.","definir o catálogo de serviços da organização.","identificar e eliminar as causas raiz dos incidentes recorrentes, prevenindo sua reincidência."],
    answer: 4,
    explanation: "Gerenciamento de problemas investiga a causa raiz (erro conhecido) dos incidentes recorrentes ou de alto impacto, propondo soluções definitivas ou mitigações para reduzir a probabilidade e o impacto de novos incidentes. Atendimento rápido é foco do gerenciamento de incidentes."
  },
  {
    id: "sp49", topic: "suporte", difficulty: "Fácil",
    question: "Sobre boas práticas de atendimento (help desk), assinale a opção CORRETA:",
    options: ["O registro do chamado deve conter descrição, prioridade, responsável e histórico de atendimento, possibilitando rastreabilidade.","Chamados não precisam ser registrados, bastando a comunicação verbal.","A priorização dos chamados deve ser feita de forma aleatória.","O usuário nunca deve ser informado sobre o andamento do chamado.","Todos os chamados devem ter a mesma urgência, independentemente do impacto."],
    answer: 0,
    explanation: "O registro completo do chamado (descrição, categoria, prioridade, responsável, histórico e solução) garante rastreabilidade, acompanhamento e melhoria contínua. A priorização deve considerar impacto e urgência, e o usuário deve ser mantido informado."
  },

/* ---------------- MATEMÁTICA E RACIOCÍNIO LÓGICO (NOVAS) ---------------- */
  {
    id: "mat1", topic: "matematica", difficulty: "Fácil",
    question: "Sendo A = {1, 2, 3, 4} e B = {3, 4, 5, 6}, qual é o conjunto A ∩ B?",
    options: ["{1, 2}", "{3, 4}", "{1, 2, 5, 6}", "{1, 2, 3, 4, 5, 6}", "∅"],
    answer: 1,
    explanation: "A interseção (∩) reúne apenas os elementos que pertencem aos dois conjuntos ao mesmo tempo. Os elementos comuns a A e B são 3 e 4, logo A ∩ B = {3, 4}."
  },
  {
    id: "mat2", topic: "matematica", difficulty: "Médio",
    question: "Em uma turma de 30 alunos, 18 gostam de Matemática, 12 gostam de Português e 6 gostam das duas disciplinas. Quantos alunos não gostam de nenhuma das duas?",
    options: ["0", "3", "6", "8", "10"],
    answer: 2,
    explanation: "Pelo princípio da inclusão-exclusão, o total que gosta de pelo menos uma é 18 + 12 − 6 = 24. Logo, não gostam de nenhuma das duas: 30 − 24 = 6 alunos."
  },
  {
    id: "mat3", topic: "matematica", difficulty: "Fácil",
    question: "Qual é o mínimo múltiplo comum (MMC) entre 12 e 18?",
    options: ["6", "18", "36", "54", "72"],
    answer: 2,
    explanation: "Fatorando: 12 = 2² · 3 e 18 = 2 · 3². O MMC toma os maiores expoentes de cada fator: 2² · 3² = 4 · 9 = 36."
  },
  {
    id: "mat4", topic: "matematica", difficulty: "Fácil",
    question: "Qual é o máximo divisor comum (MDC) entre 48 e 60?",
    options: ["6", "12", "24", "48", "60"],
    answer: 1,
    explanation: "48 = 2⁴ · 3 e 60 = 2² · 3 · 5. O MDC toma os fatores comuns com os menores expoentes: 2² · 3 = 4 · 3 = 12."
  },
  {
    id: "mat5", topic: "matematica", difficulty: "Fácil",
    question: "O resultado da expressão (-8) + (+5) - (-3) é:",
    options: ["-16", "-6", "0", "6", "16"],
    answer: 2,
    explanation: "(-8) + 5 = -3. Subtrair -3 equivale a somar 3: -3 + 3 = 0."
  },
  {
    id: "mat6", topic: "matematica", difficulty: "Médio",
    question: "Qual é o resultado da soma 2/3 + 1/4?",
    options: ["3/7", "11/12", "5/12", "2/7", "3/12"],
    answer: 1,
    explanation: "O MMC dos denominadores (3 e 4) é 12. Assim, 2/3 = 8/12 e 1/4 = 3/12. Somando: 8/12 + 3/12 = 11/12."
  },
  {
    id: "mat7", topic: "matematica", difficulty: "Fácil",
    question: "O número decimal 0,25 corresponde, em fração irredutível, a:",
    options: ["25/10", "1/2", "1/4", "2/5", "1/25"],
    answer: 2,
    explanation: "0,25 = 25/100. Simplificando por 25, obtém-se 1/4."
  },
  {
    id: "mat8", topic: "matematica", difficulty: "Fácil",
    question: "Um produto custa R$ 200,00 e recebe um desconto de 15%. Qual é o valor final após o desconto?",
    options: ["R$ 150,00", "R$ 160,00", "R$ 170,00", "R$ 180,00", "R$ 185,00"],
    answer: 2,
    explanation: "15% de 200 = 0,15 · 200 = 30. O valor final é 200 − 30 = R$ 170,00."
  },
  {
    id: "mat9", topic: "matematica", difficulty: "Fácil",
    question: "Em uma prova com 40 questões, um candidato acertou 32. Qual foi o percentual de acertos?",
    options: ["70%", "75%", "80%", "85%", "90%"],
    answer: 2,
    explanation: "Percentual = (32 / 40) · 100 = 0,8 · 100 = 80%."
  },
  {
    id: "mat10", topic: "matematica", difficulty: "Médio",
    question: "Um capital de R$ 1.000,00 foi aplicado a juros simples de 2% ao mês durante 3 meses. Qual é o valor dos juros?",
    options: ["R$ 20,00", "R$ 40,00", "R$ 60,00", "R$ 80,00", "R$ 106,00"],
    answer: 2,
    explanation: "Juros simples: J = C · i · t = 1000 · 0,02 · 3 = R$ 60,00. O montante seria R$ 1.060,00."
  },
  {
    id: "mat11", topic: "matematica", difficulty: "Fácil",
    question: "Qual é o valor de x na equação 3x - 7 = 14?",
    options: ["3", "5", "7", "9", "21"],
    answer: 2,
    explanation: "3x − 7 = 14 → 3x = 21 → x = 21/3 = 7."
  },
  {
    id: "mat12", topic: "matematica", difficulty: "Médio",
    question: "No sistema de equações x + y = 10 e x - y = 4, qual é o valor de x?",
    options: ["3", "4", "6", "7", "10"],
    answer: 3,
    explanation: "Somando as duas equações: (x + y) + (x − y) = 10 + 4 → 2x = 14 → x = 7. (E y = 3.)"
  },
  {
    id: "mat13", topic: "matematica", difficulty: "Fácil",
    question: "Se 5 máquinas iguais produzem 200 peças por hora, quantas peças 8 máquinas iguais produzem por hora?",
    options: ["280", "300", "320", "340", "400"],
    answer: 2,
    explanation: "As grandezas são diretamente proporcionais: 200 / 5 = 40 peças por máquina. Em 8 máquinas: 8 · 40 = 320 peças."
  },
  {
    id: "mat14", topic: "matematica", difficulty: "Fácil",
    question: "A medida de 2,5 km corresponde a quantos metros?",
    options: ["25 m", "250 m", "2.500 m", "25.000 m", "250.000 m"],
    answer: 2,
    explanation: "1 km = 1.000 m. Logo, 2,5 km = 2,5 · 1.000 = 2.500 m."
  },
  {
    id: "mat15", topic: "matematica", difficulty: "Fácil",
    question: "Um retângulo tem 8 cm de comprimento e 5 cm de largura. Qual é o seu perímetro?",
    options: ["13 cm", "26 cm", "40 cm", "80 cm", "130 cm"],
    answer: 1,
    explanation: "Perímetro do retângulo = 2 · (comprimento + largura) = 2 · (8 + 5) = 2 · 13 = 26 cm."
  },
  {
    id: "mat16", topic: "matematica", difficulty: "Fácil",
    question: "Qual é a área de um triângulo com base de 10 cm e altura de 6 cm?",
    options: ["16 cm²", "30 cm²", "60 cm²", "80 cm²", "120 cm²"],
    answer: 1,
    explanation: "Área do triângulo = (base · altura) / 2 = (10 · 6) / 2 = 60 / 2 = 30 cm²."
  },
  {
    id: "mat17", topic: "matematica", difficulty: "Fácil",
    question: "Qual é o ângulo complementar de 35°?",
    options: ["35°", "45°", "55°", "65°", "145°"],
    answer: 2,
    explanation: "Dois ângulos são complementares quando somam 90°. Logo, o complementar de 35° é 90° − 35° = 55°."
  },
  {
    id: "mat18", topic: "matematica", difficulty: "Médio",
    question: "Qual é o próximo termo da sequência 2, 6, 12, 20, 30, ...?",
    options: ["36", "40", "42", "44", "46"],
    answer: 2,
    explanation: "As diferenças entre os termos são 4, 6, 8 e 10 (aumentam de 2 em 2). A próxima diferença será 12: 30 + 12 = 42."
  },
  {
    id: "mat19", topic: "matematica", difficulty: "Fácil",
    question: "Considere: 'Todos os técnicos de informática são servidores públicos. Carlos é técnico de informática.' Dessas premissas conclui-se corretamente que:",
    options: ["Carlos não é servidor público.", "Carlos é servidor público.", "Todos os servidores públicos são técnicos de informática.", "Carlos pode não ser técnico de informática.", "Nenhum técnico de informática é servidor público."],
    answer: 1,
    explanation: "Se todo o conjunto dos técnicos está contido no conjunto dos servidores públicos e Carlos pertence ao conjunto dos técnicos, então Carlos necessariamente é servidor público."
  },
  {
    id: "mat20", topic: "matematica", difficulty: "Fácil",
    question: "Qual é o volume de um cubo com aresta de 4 cm?",
    options: ["12 cm³", "16 cm³", "48 cm³", "64 cm³", "96 cm³"],
    answer: 3,
    explanation: "Volume do cubo = aresta³ = 4³ = 4 · 4 · 4 = 64 cm³."
  },

  /* ---------------- LÍNGUA PORTUGUESA (NOVAS) ---------------- */
  {
    id: "ptl71", topic: "pt-leitura", difficulty: "Médio",
    question: "Leia o texto e responda:\n\nA leitura digital ampliou o acesso à informação, mas não garantiu automaticamente a formação de leitores críticos. Navegar é diferente de interpretar: o excesso de conteúdos pode produzir usuários apressados, capazes de acessar muitos textos sem compreender o que leem.\n\nQual é a ideia central do texto?",
    options: ["A leitura digital deve ser proibida nas escolas.", "O acesso à informação garante automaticamente o senso crítico.", "A diferença entre acessar informação e formar leitores críticos.", "Os jovens leem mais do que os adultos.", "A internet é a única fonte confiável de leitura."],
    answer: 2,
    explanation: "O texto contrapõe o acesso à informação (facilitado pelo meio digital) à formação do leitor crítico (interpretar), que não ocorre automaticamente. As demais alternativas extrapolam ou contradizem o texto."
  },
  {
    id: "ptl72", topic: "pt-leitura", difficulty: "Fácil",
    question: "Leia o trecho e responda:\n\nMaria chegou à estação às 7h10. O ônibus das 7h05 havia acabado de partir e o próximo só sairia às 8h.\n\nA partir do trecho, infere-se que:",
    options: ["Maria chegou antes de o ônibus das 7h05 partir.", "Maria perdeu o ônibus das 7h05.", "O ônibus das 8h cancelou a viagem.", "Maria chegou à estação às 8h.", "Não havia ônibus na estação."],
    answer: 1,
    explanation: "Maria chegou às 7h10, depois de o ônibus das 7h05 já ter partido. Portanto, perdeu esse ônibus; o texto não afirma cancelamento nem chegada às 8h."
  },
  {
    id: "ptl73", topic: "pt-leitura", difficulty: "Fácil",
    question: "Considere o enunciado de uma campanha pública: \"Vacine-se. A gripe pode levar a complicações graves.\" Qual é a finalidade principal desse enunciado?",
    options: ["Narrar uma história de vida.", "Descrever um objeto.", "Conscientizar o público sobre a importância da vacinação.", "Vender um medicamento.", "Defender a automedicação."],
    answer: 2,
    explanation: "O enunciado tem caráter persuasivo/informativo e busca alertar a população para a importância de se vacinar contra a gripe, com foco na prevenção de complicações."
  },
  {
    id: "ptl74", topic: "pt-leitura", difficulty: "Médio",
    question: "Na frase \"Depois de três anos, João voltou a estudar para concursos\", o verbo \"voltou\" pressupõe que:",
    options: ["João nunca havia estudado para concursos.", "João já havia estudado para concursos antes.", "João foi aprovado no concurso.", "João abandonou os estudos para sempre.", "João estudou apenas por três dias."],
    answer: 1,
    explanation: "O verbo \"voltar\" indica retomada de uma ação anterior: se João voltou a estudar, então já havia estudado antes. A aprovação e o abandono definitivo não são pressupostos."
  },
  {
    id: "ptl75", topic: "pt-leitura", difficulty: "Médio",
    question: "Um anúncio afirma: \"O único curso que aprova 100% dos alunos.\" Do ponto de vista da leitura crítica, essa afirmação deve ser recebida com cautela porque:",
    options: ["todo anúncio é sempre verdadeiro.", "apresenta linguagem absoluta e promessa sem comprovação de dados.", "não utiliza imagens para convencer o leitor.", "é escrita em linguagem formal demais.", "não se destina a candidatos de concurso."],
    answer: 1,
    explanation: "Termos absolutos como \"o único\" e \"100%\" são típicos de apelos publicitários e carecem de comprovação. A leitura crítica questiona generalizações e promessas exageradas."
  },
  {
    id: "ptw31", topic: "pt-reescrita", difficulty: "Médio",
    question: "Assinale a opção em que a concordância verbal está conforme a norma-padrão:",
    options: ["Fazem dez anos que ele trabalha aqui.", "Faz dez anos que ele trabalha aqui.", "Houveram muitos problemas na prova.", "Existe várias vagas abertas.", "Haviam pessoas na fila."],
    answer: 1,
    explanation: "O verbo \"fazer\" indicando tempo decorrido é impessoal e fica no singular: \"Faz dez anos...\". Já \"existir\" concorda com o sujeito (\"Existem várias vagas\"), e \"haver\" no sentido de existir é impessoal (\"Houve muitos problemas\", \"Havia pessoas\")."
  },
  {
    id: "ptw32", topic: "pt-reescrita", difficulty: "Médio",
    question: "Assinale a alternativa em que o uso da crase está correto:",
    options: ["Refiro-me à servidora responsável pelo setor.", "Refiro-me a servidora responsável pelo setor.", "Entreguei o processo à ele.", "Cheguei à pé ao trabalho.", "Vou à Brasília amanhã."],
    answer: 0,
    explanation: "Em \"Refiro-me à servidora\", ocorre a preposição \"a\" (regida por \"referir-se\") fundida com o artigo definido \"a\" que antecede o substantivo feminino \"servidora\". Não há crase antes de pronome pessoal (\"a ele\"), de palavra masculina (\"a pé\") nem diante de nome de cidade que não admite artigo (\"a Brasília\")."
  },
  {
    id: "ptw33", topic: "pt-reescrita", difficulty: "Médio",
    question: "Assinale a opção em que a regência verbal está de acordo com a norma-padrão:",
    options: ["Assistimos o filme ontem.", "Assistimos ao filme ontem.", "Preferi o filme do que o livro.", "Cheguei no escritório cedo.", "Obedeceu o regulamento."],
    answer: 1,
    explanation: "\"Assistir\" no sentido de ver é transitivo indireto e exige a preposição \"a\": \"Assistimos ao filme\". \"Preferir\" pede \"a\" (não \"do que\"); \"chegar\" pede \"a\" (\"Cheguei ao escritório\"); \"obedecer\" pede \"a\" (\"Obedeceu ao regulamento\")."
  },
  {
    id: "ptw34", topic: "pt-reescrita", difficulty: "Médio",
    question: "Qual reescrita preserva o sentido original de \"Embora estivesse cansado, terminou o relatório\"?",
    options: ["Terminou o relatório, apesar de estar cansado.", "Terminou o relatório, portanto estava cansado.", "Estava cansado, pois terminou o relatório.", "Terminou o relatório, para que estivesse cansado.", "Como terminou o relatório, estava cansado."],
    answer: 0,
    explanation: "\"Embora\" introduz concessão: admite um fato contrário ao que se poderia esperar (estar cansado não impediu terminar o relatório). \"Apesar de\" mantém a mesma relação concessiva; as demais opções alteram para conclusão, causa ou finalidade."
  },
  {
    id: "ptc31", topic: "pt-coesao", difficulty: "Fácil",
    question: "Em \"Estudou muito, portanto foi aprovado\", o conectivo \"portanto\" estabelece relação de:",
    options: ["oposição", "conclusão", "causa", "concessão", "alternância"],
    answer: 1,
    explanation: "\"Portanto\" é um conectivo conclusivo: apresenta o resultado/conclusão decorrente do fato anterior (estudou muito). Oposição seria \"mas\", concessão \"embora\" e alternância \"ou\"."
  },
  {
    id: "ptc32", topic: "pt-coesao", difficulty: "Fácil",
    question: "Em \"João encontrou Pedro e disse-lhe que o relatório estava pronto\", o pronome \"lhe\" refere-se a:",
    options: ["João", "Pedro", "o relatório", "o setor", "ninguém"],
    answer: 1,
    explanation: "O pronome oblíquo \"lhe\" retoma Pedro, a quem João dirigiu a informação. O sujeito de \"disse\" é João, mas \"lhe\" indica o destinatário (Pedro)."
  },
  {
    id: "ptc33", topic: "pt-coesao", difficulty: "Médio",
    question: "Em \"Ana comprou um carro novo. O veículo é econômico\", a expressão \"O veículo\" retoma \"carro novo\" por meio de:",
    options: ["elipse", "repetição literal", "referência pronominal", "substituição lexical", "conjunção conclusiva"],
    answer: 3,
    explanation: "\"Veículo\" substitui \"carro novo\" por um sinônimo/hiperônimo, mantendo a referência sem repetir a expressão: trata-se de coesão lexical por substituição. Elipse seria omitir o termo; referência pronominal usaria um pronome."
  },
  {
    id: "ptg31", topic: "pt-generos", difficulty: "Fácil",
    question: "Assinale a característica típica do gênero notícia:",
    options: ["Apresenta uma sequência de instruções para o leitor executar uma tarefa.", "Relata um fato atual de interesse público, com informações essenciais no lide.", "Defende uma tese com argumentos e contra-argumentos.", "Descreve detalhadamente um personagem fictício.", "Organiza-se em versos com rima e métrica."],
    answer: 1,
    explanation: "A notícia é um gênero jornalístico informativo que relata um fato de interesse público, geralmente respondendo no lide (primeiro parágrafo) a perguntas como o quê, quem, quando, onde e por quê."
  },
  {
    id: "ptg32", topic: "pt-generos", difficulty: "Fácil",
    question: "Textos que orientam o leitor a realizar uma tarefa, com verbos no imperativo e sequência de passos, pertencem à tipologia:",
    options: ["narrativa", "descritiva", "dissertativa", "injuntiva/instrucional", "expositiva-argumentativa"],
    answer: 3,
    explanation: "A tipologia injuntiva (ou instrucional) caracteriza-se por instruir, orientar ou prescrever ações, com uso frequente de verbos no imperativo e organização em passos (ex.: receitas, manuais, regras de uso)."
  },
  {
    id: "ptr31", topic: "pt-recursos", difficulty: "Fácil",
    question: "Em \"Suas palavras são um mar de sabedoria\", a figura de linguagem predominante é:",
    options: ["metonímia", "metáfora", "hipérbole", "eufemismo", "antítese"],
    answer: 1,
    explanation: "Há uma comparação implícita (sem conectivo comparativo) entre \"palavras\" e \"mar de sabedoria\", transferindo o sentido por semelhança: é uma metáfora. Hipérbole seria um exagero; eufemismo suavizaria uma expressão."
  },
  {
    id: "ptr32", topic: "pt-recursos", difficulty: "Médio",
    question: "Em \"Maria, que era a responsável pelo setor, entregou o relatório\", as vírgulas isolam:",
    options: ["um aposto enumerativo.", "uma oração subordinada adjetiva explicativa.", "uma oração subordinada adverbial causal.", "um vocativo.", "uma oração coordenada adversativa."],
    answer: 1,
    explanation: "O trecho \"que era a responsável pelo setor\" é uma oração subordinada adjetiva explicativa: acrescenta uma informação sobre Maria e vem entre vírgulas. Vocativo seria um chamamento; aposto enumerativo enumera termos."
  },
  {
    id: "ptr33", topic: "pt-recursos", difficulty: "Médio",
    question: "Na frase \"Se eu tivesse estudado mais, teria sido aprovado\", a locução verbal \"teria sido aprovado\" está no:",
    options: ["futuro do presente composto do indicativo.", "pretérito mais-que-perfeito composto do subjuntivo.", "futuro do pretérito composto do indicativo.", "presente do subjuntivo.", "pretérito perfeito composto do indicativo."],
    answer: 2,
    explanation: "\"Teria sido aprovado\" é formada por \"teria\" (futuro do pretérito do indicativo de ter) + \"sido\" (particípio de ser) + \"aprovado\": futuro do pretérito composto do indicativo, indicando um resultado hipotético no passado."
  },
  {
    id: "ptv31", topic: "pt-variacao", difficulty: "Fácil",
    question: "A frase \"Os mano tá na área\" é um exemplo de:",
    options: ["variedade linguística coloquial, adequada em situações informais.", "erro decorrente da ausência de regras na língua.", "língua portuguesa padrão exigida em documentos oficiais.", "variação diacrônica do português antigo.", "variação exclusiva de falantes de outras línguas."],
    answer: 0,
    explanation: "A frase pertence à variedade popular/coloquial do português brasileiro, com marcas de informalidade (\"mano\", concordância vernacular). Toda variedade tem regras próprias; a inadequação só ocorreria em contextos que exigem a norma-padrão."
  },
  {
    id: "ptv32", topic: "pt-variacao", difficulty: "Fácil",
    question: "Assinale a frase adequada à escrita formal de um requerimento:",
    options: ["A gente precisa do documento o quanto antes.", "Preciso que você mande logo o documento.", "Solicito a emissão do documento.", "Manda esse documento aí, por favor.", "Quero o documento agora."],
    answer: 2,
    explanation: "O requerimento exige registro formal, impessoalidade e norma-padrão. \"Solicito a emissão do documento\" é objetiva, cortês e adequada ao gênero; as demais usam marcas de oralidade/informalidade."
  },
  {
    id: "ptv33", topic: "pt-variacao", difficulty: "Médio",
    question: "De acordo com os estudos sociolinguísticos, é correto afirmar que:",
    options: ["a variedade não padrão é uma forma de língua sem regras.", "toda variedade linguística é sistemática e cumpre funções comunicativas.", "somente a norma-padrão pode expressar ideias complexas.", "o preconceito linguístico baseia-se em critérios científicos.", "as variações linguísticas devem ser eliminadas do ensino."],
    answer: 1,
    explanation: "A Sociolinguística demonstra que todas as variedades são sistemas organizados, com regras próprias e capacidade de expressar qualquer conteúdo; a hierarquização entre variedades é social, não linguística."
  },

  /* ---------------- INFORMÁTICA (NOVAS) ---------------- */
  {
    id: "hw51", topic: "hardware", difficulty: "Fácil",
    question: "O firmware responsável por executar os testes iniciais e iniciar o processo de boot do computador fica armazenado em:",
    options: ["Memória RAM", "Memória ROM (BIOS/UEFI)", "Disco rígido (HD)", "Memória cache", "Pendrive de instalação"],
    answer: 1,
    explanation: "A BIOS/UEFI é gravada em memória ROM (flash) na placa-mãe. Ela executa o POST, inicializa os componentes e localiza o dispositivo de inicialização; a RAM é volátil e o HD guarda arquivos e o sistema operacional."
  },
  {
    id: "hw52", topic: "hardware", difficulty: "Fácil",
    question: "Sobre a memória ROM, assinale a opção CORRETA:",
    options: ["É volátil e perde os dados ao desligar o computador.", "É não volátil e mantém seu conteúdo mesmo sem energia.", "Armazena apenas arquivos temporários do usuário.", "É utilizada exclusivamente como memória de massa.", "Substitui a memória RAM durante a execução dos programas."],
    answer: 1,
    explanation: "ROM (Read-Only Memory) é uma memória não volátil: mantém seu conteúdo mesmo desligada a energia. É usada para firmware como BIOS/UEFI; não substitui a RAM nem armazena arquivos do usuário."
  },
  {
    id: "hw53", topic: "hardware", difficulty: "Fácil",
    question: "O conector HDMI é utilizado principalmente para:",
    options: ["conectar o computador à tomada de energia.", "transmitir áudio e vídeo digital entre dispositivos.", "conectar discos rígidos IDE.", "conectar cabos de rede coaxial.", "transferir dados apenas por luz infravermelha."],
    answer: 1,
    explanation: "HDMI (High-Definition Multimedia Interface) transmite vídeo e áudio digitais de alta definição entre computadores, TVs, monitores e projetores substituindo conexões analógicas como VGA."
  },
  {
    id: "hw54", topic: "hardware", difficulty: "Fácil",
    question: "Um técnico substitui uma fonte de alimentação queimada após o computador parar de ligar. Essa ação caracteriza manutenção:",
    options: ["preventiva", "preditiva", "corretiva", "adaptativa", "evolutiva"],
    answer: 2,
    explanation: "A manutenção corretiva é feita após a ocorrência de uma falha, para restaurar o funcionamento (como trocar uma fonte queimada). A preventiva busca evitar falhas com limpeza e verificações periódicas."
  },
  {
    id: "hw55", topic: "hardware", difficulty: "Médio",
    question: "A pasta térmica aplicada entre o processador e o dissipador tem a função de:",
    options: ["aumentar a capacidade da memória RAM.", "melhorar a transferência de calor entre o processador e o cooler.", "proteger o processador contra vírus.", "fornecer energia elétrica ao processador.", "acelerar a conexão com a internet."],
    answer: 1,
    explanation: "A pasta térmica preenche microimperfeições entre a superfície do processador e o dissipador, reduzindo a resistência térmica e melhorando a condução de calor para o cooler."
  },
  {
    id: "so50", topic: "so", difficulty: "Fácil",
    question: "No Linux, o comando utilizado para criar um novo diretório é:",
    options: ["touch", "mkdir", "rmdir", "cp", "cd"],
    answer: 1,
    explanation: "\"mkdir\" (make directory) cria um ou mais diretórios. \"touch\" cria/atualiza arquivos vazios; \"rmdir\" remove diretórios vazios; \"cp\" copia; \"cd\" muda de diretório."
  },
  {
    id: "so51", topic: "so", difficulty: "Fácil",
    question: "No Windows 10/11, qual atalho bloqueia rapidamente a sessão do usuário?",
    options: ["Win+D", "Win+E", "Win+L", "Alt+Tab", "Ctrl+Shift+Esc"],
    answer: 2,
    explanation: "Win+L bloqueia a estação de trabalho/sessão. Win+D mostra a área de trabalho; Win+E abre o Explorador de Arquivos; Alt+Tab alterna janelas; Ctrl+Shift+Esc abre o Gerenciador de Tarefas."
  },
  {
    id: "so52", topic: "so", difficulty: "Médio",
    question: "Qual sistema de arquivos é nativo do Linux, oferece journaling e é amplamente utilizado em distribuições modernas?",
    options: ["FAT32", "NTFS", "ext4", "exFAT", "ISO 9660"],
    answer: 2,
    explanation: "O ext4 é o sistema de arquivos nativo mais usado em distribuições Linux atuais, com suporte a journaling, arquivos grandes e volumes de grande capacidade. FAT32/exFAT são voltados a compatibilidade/removíveis, NTFS é padrão do Windows e ISO 9660 é usado em mídias ópticas."
  },
  {
    id: "so53", topic: "so", difficulty: "Fácil",
    question: "No Windows, a ferramenta nativa que permite visualizar processos em execução, uso de CPU e memória e finalizar tarefas é:",
    options: ["Painel de Controle", "Gerenciador de Tarefas", "Explorador de Arquivos", "Bloco de Notas", "Registro do Windows"],
    answer: 1,
    explanation: "O Gerenciador de Tarefas (acessado por Ctrl+Shift+Esc) mostra processos, uso de CPU/memória/disco/rede, serviços e desempenho, permitindo finalizar tarefas. O Painel de Controle configura o sistema; o Regedit edita o registro."
  },
  {
    id: "so54", topic: "so", difficulty: "Médio",
    question: "No Linux, o arquivo que armazena informações básicas das contas de usuário do sistema é:",
    options: ["/etc/hosts", "/etc/passwd", "/var/log/syslog", "/bin/bash", "/etc/fstab"],
    answer: 1,
    explanation: "/etc/passwd contém os dados das contas locais (nome, UID, GID, diretório home, shell). /etc/hosts mapeia nomes/IPs localmente; /var/log/syslog registra logs; /bin/bash é o interpretador de comandos; /etc/fstab define sistemas de arquivos montados."
  },
  {
    id: "rd53", topic: "redes", difficulty: "Fácil",
    question: "O protocolo responsável por traduzir nomes de domínio em endereços IP é o:",
    options: ["DHCP", "DNS", "FTP", "SMTP", "ARP"],
    answer: 1,
    explanation: "O DNS (Domain Name System) converte nomes como www.exemplo.com em endereços IP. DHCP atribui IPs automaticamente; FTP transfere arquivos; SMTP envia e-mails; ARP associa IP a endereço MAC na rede local."
  },
  {
    id: "rd54", topic: "redes", difficulty: "Fácil",
    question: "O protocolo que atribui automaticamente endereços IP, máscara de sub-rede e gateway para dispositivos em uma rede é o:",
    options: ["DNS", "DHCP", "HTTP", "SSH", "ICMP"],
    answer: 1,
    explanation: "O DHCP (Dynamic Host Configuration Protocol) distribui automaticamente configurações de rede (IP, máscara, gateway e DNS) aos clientes. DNS resolve nomes; HTTP acessa páginas; SSH é acesso remoto seguro; ICMP é usado em diagnóstico (ping)."
  },
  {
    id: "rd55", topic: "redes", difficulty: "Fácil",
    question: "Qual é a porta padrão do protocolo HTTPS?",
    options: ["21", "25", "80", "110", "443"],
    answer: 4,
    explanation: "HTTPS utiliza por padrão a porta 443. A porta 80 é HTTP; 21 é FTP; 25 é SMTP; 110 é POP3."
  },
  {
    id: "rd56", topic: "redes", difficulty: "Médio",
    question: "Assinale a alternativa que apresenta um endereço IPv4 pertencente a uma faixa privada:",
    options: ["192.168.1.10", "200.147.35.100", "8.8.4.4", "172.15.0.1", "1.1.1.1"],
    answer: 0,
    explanation: "As faixas IPv4 privadas são 10.0.0.0/8, 172.16.0.0/12 (172.16 a 172.31) e 192.168.0.0/16. Apenas 192.168.1.10 pertence a uma delas; 172.15.0.1 está fora da faixa 172.16–172.31 e os demais são públicos."
  },
  {
    id: "rd57", topic: "redes", difficulty: "Fácil",
    question: "O protocolo SMTP é utilizado principalmente para:",
    options: ["receber páginas web.", "enviar mensagens de correio eletrônico.", "traduzir nomes de domínio.", "transferir arquivos via SSH.", "atribuir endereços IP."],
    answer: 1,
    explanation: "SMTP (Simple Mail Transfer Protocol) é usado no envio e retransmissão de mensagens de e-mail entre clientes e servidores. A leitura costuma usar IMAP ou POP3; páginas web usam HTTP/HTTPS."
  },
  {
    id: "ae50", topic: "escritorio", difficulty: "Fácil",
    question: "No Microsoft Excel, a fórmula =SOMA(A1:A5) tem como resultado:",
    options: ["a média dos valores de A1 até A5.", "a soma dos valores do intervalo de A1 até A5.", "a contagem de células preenchidas.", "o maior valor do intervalo.", "a concatenação dos textos."],
    answer: 1,
    explanation: "A função SOMA adiciona os valores numéricos do intervalo informado (A1 até A5). Para média usa-se MÉDIA; para contagem CONT; para o maior valor MÁXIMO."
  },
  {
    id: "ae51", topic: "escritorio", difficulty: "Fácil",
    question: "No Microsoft Excel, a função MÉDIA(A1:A4) é utilizada para:",
    options: ["somar os valores do intervalo.", "calcular a média aritmética dos valores do intervalo.", "contar apenas valores negativos.", "arredondar os valores para inteiros.", "multiplicar os valores do intervalo."],
    answer: 1,
    explanation: "MÉDIA soma os valores numéricos do intervalo e divide pela quantidade de valores, retornando a média aritmética. A soma é feita por SOMA."
  },
  {
    id: "ae52", topic: "escritorio", difficulty: "Médio",
    question: "No PowerPoint/Impress, o recurso Slide Mestre serve para:",
    options: ["alterar apenas a cor de fundo do slide atual.", "padronizar layout, fontes e elementos visuais de vários slides.", "exportar a apresentação para PDF automaticamente.", "inserir fórmulas matemáticas nos slides.", "compactar imagens da apresentação."],
    answer: 1,
    explanation: "O Slide Mestre define o modelo base da apresentação (posição de títulos, textos, fontes, cores, logotipo, plano de fundo), aplicando essas configurações de forma padronizada aos slides vinculados."
  },
  {
    id: "ae53", topic: "escritorio", difficulty: "Fácil",
    question: "No Word/Writer, o recurso que localiza uma palavra no documento e permite substituí-la por outra é:",
    options: ["Mala Direta", "Localizar e Substituir", "Sumário Automático", "Controlar Alterações", "Comentários"],
    answer: 1,
    explanation: "\"Localizar e Substituir\" procura ocorrências de um termo e permite trocá-las por outro, individualmente ou em todo o documento. Mala Direta gera documentos personalizados; Sumário cria índice automático; Controlar Alterações registra revisões."
  },
  {
    id: "in49", topic: "internet", difficulty: "Médio",
    question: "Sobre a navegação anônima/privada nos navegadores, assinale a opção CORRETA:",
    options: ["garante anonimato total na internet, mesmo para o provedor e os sites.", "impede que o provedor de internet veja o tráfego.", "evita que o histórico e os cookies sejam salvos localmente, mas não torna o usuário invisível na rede.", "criptografa todo o tráfego automaticamente com VPN.", "bloqueia todos os anúncios e malwares."],
    answer: 2,
    explanation: "O modo anônimo/privado não guarda histórico, cookies e dados de formulários localmente ao encerrar a sessão, mas o provedor, a rede e os sites ainda podem identificar o acesso. Não equivale a uma VPN nem oferece anonimato total."
  },
  {
    id: "in50", topic: "internet", difficulty: "Fácil",
    question: "Na URL https://www.exemplo.gov.br/concursos, o trecho \"https://\" indica:",
    options: ["o nome do domínio do site.", "o caminho da página dentro do servidor.", "o protocolo seguro utilizado para acessar o recurso.", "o formato do arquivo baixado.", "o endereço IP do servidor."],
    answer: 2,
    explanation: "O protocolo (https) aparece no início da URL e define como o recurso será acessado, com criptografia TLS/SSL. O domínio é www.exemplo.gov.br e /concursos é o caminho do recurso."
  },
  {
    id: "in51", topic: "internet", difficulty: "Fácil",
    question: "Enviar um arquivo do computador local para um servidor na internet é chamado de:",
    options: ["download", "upload", "streaming", "cache", "cookie"],
    answer: 1,
    explanation: "Upload é o envio de dados do dispositivo local para um servidor remoto. Download é o inverso (trazer dados do servidor para o dispositivo); streaming é transmissão contínua de mídia."
  },
  {
    id: "sg50", topic: "seguranca", difficulty: "Fácil",
    question: "O princípio da menor privilégio recomenda que:",
    options: ["todos os usuários tenham acesso de administrador para evitar problemas.", "cada usuário receba apenas as permissões necessárias para executar suas funções.", "as senhas sejam compartilhadas entre a equipe.", "o firewall seja desativado para melhorar o desempenho.", "os backups sejam guardados apenas no mesmo computador."],
    answer: 1,
    explanation: "O princípio do menor privilégio limita direitos de acesso ao mínimo necessário para cada função, reduzindo o impacto de erros, contas comprometidas ou ações indevidas."
  },
  {
    id: "sg51", topic: "seguranca", difficulty: "Fácil",
    question: "O processo que verifica a identidade de um usuário antes de permitir o acesso a um sistema é chamado de:",
    options: ["autorização", "autenticação", "auditoria", "anonimização", "compactação"],
    answer: 1,
    explanation: "Autenticação confirma quem é o usuário (senha, token, biometria). Autorização define o que ele pode fazer após autenticado; auditoria registra e analisa ações; anonimização remove dados identificáveis."
  },
  {
    id: "sg52", topic: "seguranca", difficulty: "Médio",
    question: "Um ataque que sobrecarrega um serviço com enorme volume de tráfego, tornando-o indisponível para usuários legítimos, é conhecido como:",
    options: ["ransomware", "phishing", "ataque DDoS", "keylogger", "SQL injection"],
    answer: 2,
    explanation: "O ataque DDoS (Distributed Denial of Service) envia tráfego massivo de vários dispositivos para esgotar recursos e derrubar o serviço. Ransomware sequestra dados; phishing engana usuários; keylogger captura teclas; SQL injection explora consultas SQL."
  },
  {
    id: "sg53", topic: "seguranca", difficulty: "Médio",
    question: "O princípio que garante que a informação não foi alterada de forma não autorizada, mantendo-se completa e correta, é o da:",
    options: ["confidencialidade", "integridade", "disponibilidade", "irretratabilidade", "autenticidade"],
    answer: 1,
    explanation: "Integridade assegura que os dados permaneçam exatos e completos, sem alteração indevida. Confidencialidade protege contra acesso não autorizado; disponibilidade garante acesso quando necessário; autenticidade confirma a origem."
  },
  {
    id: "sg54", topic: "seguranca", difficulty: "Fácil",
    question: "Engenharia social é uma técnica que consiste em:",
    options: ["explorar falhas de configuração de roteadores.", "manipular pessoas para que forneçam informações ou acesso indevidos.", "criptografar dados para pedir resgate.", "sobrecarregar servidores com tráfego falso.", "substituir o firmware do computador sem autorização."],
    answer: 1,
    explanation: "Engenharia social explora a confiança e o comportamento humano (pretextos, urgência, falsa autoridade) para obter senhas, dados ou acesso. Não é uma falha técnica, e sim um ataque ao fator humano."
  },
  {
    id: "bd53", topic: "bd-prog", difficulty: "Fácil",
    question: "Em SQL, qual comando é utilizado para recuperar dados de uma tabela?",
    options: ["INSERT", "UPDATE", "DELETE", "SELECT", "DROP"],
    answer: 3,
    explanation: "SELECT consulta e recupera dados de uma ou mais tabelas. INSERT adiciona registros; UPDATE altera; DELETE remove linhas; DROP exclui objetos (como tabelas)."
  },
  {
    id: "bd54", topic: "bd-prog", difficulty: "Fácil",
    question: "Em SQL, o comando INSERT INTO é utilizado para:",
    options: ["consultar registros existentes.", "inserir novos registros em uma tabela.", "apagar uma tabela do banco.", "alterar a estrutura das colunas.", "criar um índice automaticamente."],
    answer: 1,
    explanation: "INSERT INTO insere novas linhas (registros) em uma tabela, geralmente com a cláusula VALUES ou a partir de um SELECT. Consultas usam SELECT; remoção de linhas usa DELETE; alterações estruturais usam ALTER/DROP."
  },
  {
    id: "bd55", topic: "bd-prog", difficulty: "Fácil",
    question: "A chave primária (primary key) de uma tabela tem como característica:",
    options: ["identificar unicamente cada registro, não podendo conter valores nulos ou repetidos.", "armazenar apenas textos longos.", "ser sempre composta por duas colunas.", "permitir valores duplicados para flexibilizar o cadastro.", "ser usada apenas para ordenar as consultas."],
    answer: 0,
    explanation: "A chave primária identifica de forma única cada registro da tabela: seus valores não podem se repetir nem ser nulos. Pode ser simples ou composta."
  },
  {
    id: "bd56", topic: "bd-prog", difficulty: "Médio",
    question: "A Primeira Forma Normal (1FN) estabelece que:",
    options: ["cada tabela deve ter apenas uma coluna.", "os atributos devem ser atômicos e não pode haver grupos de valores repetidos.", "todos os dados devem estar em uma única tabela.", "as chaves estrangeiras não podem existir.", "as consultas devem usar apenas JOIN."],
    answer: 1,
    explanation: "A 1FN exige atomicidade dos atributos e ausência de grupos repetidos (atributos multivalorados ou tabelas aninhadas). Cada célula deve conter um único valor indivisível."
  },
  {
    id: "bd57", topic: "bd-prog", difficulty: "Fácil",
    question: "Em lógica de programação, uma variável é:",
    options: ["um valor fixo que nunca se altera durante o programa.", "um espaço nomeado na memória que armazena um valor que pode ser alterado durante a execução.", "um comando que repete instruções indefinidamente.", "um tipo de banco de dados relacional.", "um operador lógico que retorna apenas verdadeiro."],
    answer: 1,
    explanation: "Variável é uma abstração de um espaço na memória com nome (identificador) e tipo, cujo valor pode variar durante a execução. Valor fixo é constante; repetição é feita por laços."
  },
  {
    id: "ia48", topic: "ia", difficulty: "Fácil",
    question: "Sobre a inteligência artificial generativa, assinale a opção CORRETA:",
    options: ["gera apenas relatórios estatísticos sem conteúdo textual.", "produz texto, imagens ou outros conteúdos a partir de padrões aprendidos com dados de treinamento.", "não precisa de dados para funcionar.", "substitui integralmente a responsabilidade humana sobre as decisões.", "funciona somente com regras fixas programadas manualmente."],
    answer: 1,
    explanation: "A IA generativa cria novos conteúdos (textos, imagens, áudio, código) a partir de padrões estatísticos aprendidos em grandes conjuntos de dados. Ela depende de dados de treinamento e não elimina a responsabilidade humana."
  },
  {
    id: "ia49", topic: "ia", difficulty: "Fácil",
    question: "Em IA generativa, um prompt é:",
    options: ["uma instrução ou entrada fornecida ao modelo para orientar a resposta gerada.", "o hardware responsável pelo processamento do modelo.", "um tipo de ataque cibernético.", "uma base de dados relacional.", "o valor da temperatura do processador."],
    answer: 0,
    explanation: "Prompt é a instrução, pergunta ou contexto fornecido pelo usuário ao modelo generativo. A qualidade e a clareza do prompt influenciam diretamente a resposta produzida."
  },
  {
    id: "ia50", topic: "ia", difficulty: "Médio",
    question: "O viés algorítmico ocorre quando:",
    options: ["o computador acelera demasiadamente as tarefas.", "o modelo reproduz desigualdades ou preconceitos presentes nos dados de treinamento e nas decisões.", "a rede elétrica apresenta oscilações durante o treinamento.", "o modelo não requer dados para aprender.", "a senha do usuário é armazenada com criptografia."],
    answer: 1,
    explanation: "Viés algorítmico surge quando dados históricos ou escolhas de projeto carregam discriminações, e o modelo as reproduz ou amplifica (por exemplo, em triagem de currículos ou crédito). Mitigações incluem dados representativos, auditoria e revisão humana."
  },
  {
    id: "sp50", topic: "suporte", difficulty: "Fácil",
    question: "No contexto de TI, o SLA (Service Level Agreement) é:",
    options: ["um tipo de vírus que ataca servidores.", "um acordo que define níveis de serviço, prazos e responsabilidades entre prestador e cliente.", "uma ferramenta de backup em nuvem.", "um protocolo de roteamento de rede.", "um sistema operacional para servidores."],
    answer: 1,
    explanation: "O SLA (Acordo de Nível de Serviço) formaliza metas e responsabilidades, como disponibilidade, tempo de resposta e prazos de atendimento, entre a área de TI/prestador e o cliente."
  },
  {
    id: "sp51", topic: "suporte", difficulty: "Fácil",
    question: "De acordo com a ITIL, o objetivo principal do gerenciamento de incidentes é:",
    options: ["identificar a causa raiz de todos os problemas.", "restaurar a operação normal do serviço o mais rápido possível, minimizando impactos.", "planejar mudanças na infraestrutura.", "definir o catálogo de serviços.", "realizar auditorias de segurança."],
    answer: 1,
    explanation: "O gerenciamento de incidentes busca restaurar o serviço ao funcionamento normal rapidamente e minimizar o impacto nos negócios. Investigar a causa raiz é papel do gerenciamento de problemas."
  },
  {
    id: "sp52", topic: "suporte", difficulty: "Médio",
    question: "No atendimento de chamados, o escalonamento consiste em:",
    options: ["encerrar o chamado sem solução.", "transferir o chamado para outro nível de suporte ou responsável quando necessário.", "reduzir a prioridade de todos os chamados.", "apagar o histórico de atendimento.", "impedir que o usuário acompanhe o andamento."],
    answer: 1,
    explanation: "O escalonamento encaminha o chamado a um nível hierárquico ou técnico mais especializado (escalonamento funcional) ou a um gestor (hierárquico) quando não pode ser resolvido no nível atual, sem perder o histórico."
  },
  {
    id: "sp53", topic: "suporte", difficulty: "Fácil",
    question: "Uma base de conhecimento no suporte de TI tem como finalidade:",
    options: ["aumentar o número de senhas dos usuários.", "registrar e reutilizar soluções para agilizar e padronizar atendimentos.", "substituir o backup dos dados.", "bloquear o acesso dos usuários à internet.", "controlar a temperatura dos servidores."],
    answer: 1,
    explanation: "A base de conhecimento reúne artigos e soluções documentadas (procedimentos, erros conhecidos, FAQs) para que a equipe resolva chamados com mais rapidez e padronização, inclusive no autoatendimento."
  },
  {
    id: "sp54", topic: "suporte", difficulty: "Fácil",
    question: "De acordo com a LGPD (Lei nº 13.709/2018), dado pessoal é:",
    options: ["qualquer informação de empresa, sem relação com pessoas.", "informação relacionada a pessoa natural identificada ou identificável.", "apenas o número de CPF de um usuário.", "somente dados armazenados em papel.", "exclusivamente informações financeiras sigilosas."],
    answer: 1,
    explanation: "A LGPD define dado pessoal como informação relacionada a pessoa natural identificada ou identificável, incluindo nome, CPF, e-mail, endereço, IP, entre outros, independentemente do meio de armazenamento."
  },

  /* ---------------- INFORMÁTICA — NOVAS QUESTÕES (NÍVEL COPESE) ---------------- */

  /* Hardware */
  {
    id: "hw56", topic: "hardware", difficulty: "Fácil",
    question: "Qual interface é amplamente utilizada para conectar discos rígidos e SSDs internos à placa-mãe, tendo substituído o antigo padrão IDE/PATA?",
    options: ["HDMI", "SATA", "RJ-45", "VGA", "PCI Express"],
    answer: 1,
    explanation: "A interface SATA (Serial ATA) conecta HDs e SSDs internos à placa-mãe com cabos mais finos e maior velocidade que o antigo IDE/PATA (paralelo). HDMI e VGA são interfaces de vídeo, RJ-45 é conector de rede e PCI Express é um barramento de expansão."
  },
  {
    id: "hw57", topic: "hardware", difficulty: "Fácil",
    question: "Em um processador, a ULA (Unidade Lógica e Aritmética) tem como função:",
    options: ["armazenar permanentemente arquivos do sistema operacional.", "controlar exclusivamente a temperatura do processador.", "realizar operações aritméticas e lógicas sobre os dados.", "gerenciar as conexões de rede do computador.", "converter corrente alternada em corrente contínua."],
    answer: 2,
    explanation: "A ULA executa operações aritméticas (soma, subtração etc.) e lógicas (AND, OR, NOT etc.) sobre os dados recebidos de registradores. A unidade de controle coordena o processador; armazenamento permanente é papel dos discos, rede é da placa/adaptador de rede e a conversão de energia é da fonte."
  },
  {
    id: "hw58", topic: "hardware", difficulty: "Médio",
    question: "A função do chipset em uma placa-mãe é:",
    options: ["executar os programas do usuário como processador principal.", "armazenar os dados de forma permanente no computador.", "atuar como ponte de comunicação entre o processador e os demais componentes da placa-mãe.", "fornecer a energia elétrica diretamente à rede elétrica.", "substituir a memória RAM quando ela é insuficiente."],
    answer: 2,
    explanation: "O chipset é o conjunto de circuitos responsáveis por intermediar a comunicação entre a CPU, a memória, os dispositivos de armazenamento e os periféricos. Processar programas é função da CPU, armazenar permanentemente é papel de HD/SSD e fornecer energia é tarefa da fonte."
  },
  {
    id: "hw59", topic: "hardware", difficulty: "Médio",
    question: "Qual nível de RAID combina espelhamento (mirror) com divisão em faixas (striping) e requer, no mínimo, quatro discos?",
    options: ["RAID 0", "RAID 1", "RAID 5", "RAID 6", "RAID 10 (1+0)"],
    answer: 4,
    explanation: "O RAID 10 (ou 1+0) cria pares de discos espelhados (RAID 1) e depois distribui os dados em faixas entre esses pares (RAID 0), exigindo no mínimo quatro discos. RAID 0 usa apenas striping (mínimo 2 discos); RAID 1 usa espelhamento (mínimo 2); RAID 5 e 6 usam paridade (mínimo 3 e 4 discos, respectivamente)."
  },
  {
    id: "hw60", topic: "hardware", difficulty: "Médio",
    question: "A bateria CR2032 instalada na placa-mãe tem como função:",
    options: ["aumentar a capacidade da memória RAM.", "manter o relógio de tempo real (RTC) e as configurações da BIOS/CMOS quando o computador está sem energia.", "resfriar o processador durante o uso intenso.", "armazenar o sistema operacional.", "fornecer energia aos discos rígidos durante o funcionamento normal."],
    answer: 1,
    explanation: "A bateria tipo moeda (CR2032) alimenta o circuito do relógio de tempo real (RTC) e mantém as configurações da CMOS/BIOS quando o computador está desligado ou desconectado da tomada. Durante o funcionamento normal, quem alimenta os componentes é a fonte."
  },
  {
    id: "hw61", topic: "hardware", difficulty: "Fácil",
    question: "Sobre conectores e portas de computadores, julgue os itens abaixo:\nI. O HDMI transmite sinais de vídeo e áudio digitais por um único cabo.\nII. O USB tipo C pode transmitir dados, fornecer energia e transportar sinal de vídeo em equipamentos compatíveis.\nIII. O conector P2 de 3,5 mm é utilizado para conectar cabos de rede Ethernet.\nMarque a opção CORRETA:",
    options: ["Somente o item I está correto.", "Somente os itens I e II estão corretos.", "Somente os itens II e III estão corretos.", "Todos os itens estão corretos.", "Todos os itens estão incorretos."],
    answer: 1,
    explanation: "Os itens I e II estão corretos: HDMI transporta vídeo e áudio digitais e o USB-C é versátil (dados, energia e, em alguns casos, vídeo como DisplayPort alternativo). O item III está incorreto: o conector P2 de 3,5 mm é usado para áudio (fones, microfones, caixas de som); a rede Ethernet utiliza o conector RJ-45."
  },

  /* Sistemas Operacionais */
  {
    id: "so55", topic: "so", difficulty: "Fácil",
    question: "No Linux, qual comando é utilizado para copiar arquivos e diretórios?",
    options: ["mv", "cp", "rm", "ls", "cd"],
    answer: 1,
    explanation: "cp (copy) copia arquivos e, com a opção -r, diretórios e seu conteúdo. mv move ou renomeia; rm remove; ls lista; cd altera o diretório atual."
  },
  {
    id: "so56", topic: "so", difficulty: "Médio",
    question: "No Linux, o comando tar -czf backup.tar.gz /home/usuario tem como finalidade:",
    options: ["listar os arquivos do diretório /home/usuario.", "criar um arquivo compactado (tar.gz) com o conteúdo do diretório indicado.", "apagar definitivamente o diretório /home/usuario.", "alterar as permissões dos arquivos do diretório.", "instalar um pacote de software a partir da internet."],
    answer: 1,
    explanation: "No tar, as opções usadas significam: -c cria um novo arquivo, -z comprime com gzip e -f especifica o nome do arquivo de saída. Assim, o comando gera backup.tar.gz contendo o diretório informado. Listar usa -t; extrair usa -x; apagar usa rm; permissões usam chmod."
  },
  {
    id: "so57", topic: "so", difficulty: "Fácil",
    question: "No Prompt de Comando (cmd) do Windows, qual comando lista o conteúdo do diretório atual?",
    options: ["ls", "dir", "pwd", "cd", "cat"],
    answer: 1,
    explanation: "No cmd do Windows, dir lista arquivos e subdiretórios. ls e pwd são comandos típicos do Linux (embora ls também funcione no PowerShell); cd altera de diretório; cat não é o comando padrão do cmd."
  },
  {
    id: "so58", topic: "so", difficulty: "Médio",
    question: "Em sistemas operacionais, a memória virtual é um mecanismo que:",
    options: ["aumenta fisicamente a quantidade de módulos de RAM instalados.", "utiliza espaço em disco (swap/page file) como extensão da memória principal, permitindo executar programas que superam a RAM disponível.", "armazena os arquivos do usuário de forma permanente e criptografada.", "substitui a ULA do processador em operações matemáticas.", "impede o funcionamento de múltiplos processos simultaneamente."],
    answer: 1,
    explanation: "A memória virtual usa parte do armazenamento secundário (swap no Linux, page file no Windows) como extensão da RAM, paginando dados entre memória e disco. Isso não aumenta a RAM física nem armazena arquivos de forma permanente; apenas amplia o espaço de endereçamento e permite multitarefa."
  },
  {
    id: "so59", topic: "so", difficulty: "Médio",
    question: "No Linux, qual comando exibe o espaço utilizado e disponível nos sistemas de arquivos montados, em formato legível (como MB e GB)?",
    options: ["df -h", "du -sh", "free -m", "top", "ps aux"],
    answer: 0,
    explanation: "df -h (disk free, human-readable) mostra o uso e a disponibilidade de espaço por sistema de arquivos montado. du mostra o espaço ocupado por arquivos/diretórios; free exibe memória RAM; top/ps mostram processos."
  },
  {
    id: "so60", topic: "so", difficulty: "Difícil",
    question: "Sobre particionamento e sistemas de arquivos, julgue os itens abaixo:\nI. O esquema GPT suporta discos com mais de 2 TB e um número maior de partições que o MBR.\nII. O esquema MBR, com setores de 512 bytes, está limitado a discos de até 2 TB e a até quatro partições primárias.\nIII. NTFS e FAT32 são sistemas de arquivos típicos do Windows, enquanto EXT4 e XFS são comuns no Linux.\nMarque a opção CORRETA:",
    options: ["Somente o item I está correto.", "Somente os itens I e II estão corretos.", "Somente os itens II e III estão corretos.", "Todos os itens estão corretos.", "Todos os itens estão incorretos."],
    answer: 3,
    explanation: "Os três itens estão corretos: GPT supera as limitações do MBR (discos > 2 TB, partições múltiplas com tabela própria), o MBR clássico limita-se a 2 TB e quatro partições primárias, e NTFS/FAT32 são do Windows enquanto EXT4/XFS são sistemas de arquivos do Linux."
  },

  /* Redes */
  {
    id: "rd58", topic: "redes", difficulty: "Médio",
    question: "Em uma rede IPv4 configurada com a máscara /26 (255.255.255.192), quantos endereços IP podem ser atribuídos a hosts?",
    options: ["30", "62", "64", "126", "254"],
    answer: 1,
    explanation: "Uma máscara /26 reserva 26 bits para rede e 6 bits para hosts (32 - 26 = 6). O total de endereços é 2^6 = 64; descontando o endereço de rede e o de broadcast, restam 62 endereços utilizáveis para hosts."
  },
  {
    id: "rd59", topic: "redes", difficulty: "Fácil",
    question: "Qual protocolo é utilizado para sincronizar os relógios de computadores e dispositivos em uma rede?",
    options: ["NTP", "SNMP", "SMTP", "DHCP", "FTP"],
    answer: 0,
    explanation: "O NTP (Network Time Protocol) sincroniza o relógio dos dispositivos com servidores de tempo. SNMP é usado para gerenciamento de rede; SMTP para envio de e-mail; DHCP para atribuição de endereços IP; FTP para transferência de arquivos."
  },
  {
    id: "rd60", topic: "redes", difficulty: "Médio",
    question: "A principal função de um ponto de acesso (access point) em uma rede local é:",
    options: ["atribuir endereços IP automaticamente aos dispositivos da rede.", "interligar dispositivos sem fio à rede cabeada, atuando como ponte de comunicação.", "traduzir nomes de domínio em endereços IP.", "criptografar todo o tráfego da rede com certificados digitais.", "converter sinais de fibra óptica em sinais elétricos para a rede local."],
    answer: 1,
    explanation: "O access point conecta clientes sem fio (Wi-Fi) a uma rede cabeada, funcionando como ponte entre os meios. A atribuição de IP é feita pelo DHCP (que pode estar em um roteador/servidor), a tradução de nomes pelo DNS e a conversão de fibra óptica é função de equipamentos ópticos ONU/conversores."
  },
  {
    id: "rd61", topic: "redes", difficulty: "Fácil",
    question: "No modelo OSI, o endereçamento físico (MAC) e a comutação por switches de camada 2 ocorrem na camada de:",
    options: ["Aplicação", "Transporte", "Rede", "Enlace de dados", "Física"],
    answer: 3,
    explanation: "A camada de enlace de dados é responsável pelo endereçamento físico (MAC), pelo enquadramento de dados e pela entrega de quadros entre dispositivos da mesma rede, função típica dos switches de camada 2. A camada de rede trata endereços IP; a física transmite bits."
  },
  {
    id: "rd62", topic: "redes", difficulty: "Médio",
    question: "O comando ping, usado para testar a conectividade entre hosts, baseia-se em mensagens do protocolo:",
    options: ["ICMP", "TCP", "UDP", "ARP", "SNMP"],
    answer: 0,
    explanation: "O ping envia mensagens ICMP Echo Request e recebe Echo Reply, medindo conectividade e tempo de resposta. Ele não depende de TCP/UDP na camada de transporte; ARP resolve IP em MAC e SNMP serve ao gerenciamento de rede."
  },
  {
    id: "rd63", topic: "redes", difficulty: "Médio",
    question: "Qual das associações entre protocolo e porta padrão está CORRETA?",
    options: ["HTTP – 443", "HTTPS – 80", "SSH – 22", "DNS – 25", "SMTP – 53"],
    answer: 2,
    explanation: "SSH usa a porta TCP 22 por padrão. HTTP é 80; HTTPS é 443; DNS usa 53 (TCP/UDP); SMTP usa 25 (também 587/465)."
  },

  /* Aplicativos de Escritório */
  {
    id: "ae54", topic: "escritorio", difficulty: "Médio",
    question: "No Microsoft Excel, a função CONT.VALORES (COUNTA) é utilizada para:",
    options: ["somar apenas os valores numéricos de um intervalo.", "contar o número de células não vazias de um intervalo.", "retornar a média das células preenchidas.", "localizar um valor em uma tabela e retornar outra coluna.", "arredondar valores para cima conforme a quantidade de casas decimais."],
    answer: 1,
    explanation: "CONT.VALORES (COUNTA) conta quantas células de um intervalo não estão vazias, sejam números, textos ou outros valores. CONT.NÚM conta apenas números; SOMA soma valores; MÉDIA calcula a média; PROCV localiza valores; ARREDONDAR.PARA.CIMA arredonda."
  },
  {
    id: "ae55", topic: "escritorio", difficulty: "Fácil",
    question: "No Excel, o recurso Formatação Condicional permite:",
    options: ["criptografar a planilha com senha para impedir alterações.", "destacar automaticamente células que atendam a determinadas regras, como valores acima de um limite.", "criar gráficos dinâmicos a partir de outra pasta de trabalho.", "bloquear a edição de fórmulas sem permissão do administrador.", "compactar a planilha para envio por e-mail."],
    answer: 1,
    explanation: "A formatação condicional aplica formatação (cores, ícones, barras de dados) automaticamente quando uma condição é atendida, como destacar valores maiores que 1.000 ou textos repetidos. Ela não criptografa nem compacta a planilha."
  },
  {
    id: "ae56", topic: "escritorio", difficulty: "Fácil",
    question: "No Excel, qual recurso permite unir os textos das células A1 e B1 em uma única célula, com um espaço entre eles?",
    options: ["=A1+B1", "=CONCATENAR(A1;\" \";B1)", "=SOMA(A1:B1)", "=SE(A1;B1)", "=MÉDIA(A1:B1)"],
    answer: 1,
    explanation: "A função CONCATENAR (ou o operador &) une textos: =CONCATENAR(A1;\" \";B1) devolve o conteúdo de A1, um espaço e o conteúdo de B1. O sinal + somaria valores numéricos, SOMA/MÉDIA calculam valores e SE testa uma condição."
  },
  {
    id: "ae57", topic: "escritorio", difficulty: "Médio",
    question: "No Microsoft Word, o recurso 'Controlar Alterações' tem como finalidade:",
    options: ["traduzir automaticamente o documento para outro idioma.", "registrar inserções, exclusões e formatações feitas por revisores, permitindo aceitá-las ou rejeitá-las.", "compactar imagens do documento para reduzir o tamanho do arquivo.", "transformar o documento em uma apresentação de slides.", "proteger o documento com senha de leitura apenas."],
    answer: 1,
    explanation: "O Controle de Alterações (Track Changes) registra as mudanças realizadas no documento por diferentes revisores, exibindo marcações que podem ser aceitas ou rejeitadas. Ele não traduz, não compacta imagens nem gera apresentações."
  },
  {
    id: "ae58", topic: "escritorio", difficulty: "Médio",
    question: "No PowerPoint, a diferença entre transição e animação é que:",
    options: ["a transição aplica efeitos a objetos dentro de um slide, enquanto a animação ocorre entre slides.", "a transição define efeitos visuais na passagem de um slide para outro, enquanto a animação aplica efeitos a objetos ou textos dentro do slide.", "ambas são sinônimas e produzem o mesmo efeito.", "a animação só funciona em modo de edição, e a transição só em modo de apresentação.", "a transição serve para inserir gráficos e a animação para inserir áudio."],
    answer: 1,
    explanation: "A transição controla o efeito visual na mudança de um slide para o próximo. A animação aplica movimento/efeitos a elementos específicos do slide (textos, imagens, formas). São recursos distintos e complementares."
  },
  {
    id: "ae59", topic: "escritorio", difficulty: "Fácil",
    question: "No Microsoft Word (e no LibreOffice Writer), a combinação de teclas Ctrl+Enter tem a função de:",
    options: ["salvar o documento.", "inserir uma quebra de página.", "desfazer a última ação.", "imprimir o documento.", "selecionar todo o texto."],
    answer: 1,
    explanation: "Ctrl+Enter insere uma quebra de página manual, levando o texto seguinte para uma nova página. Salvar, desfazer, imprimir e selecionar tudo possuem outros atalhos, que podem variar conforme o aplicativo e o idioma."
  },

  /* Internet e Correio Eletrônico */
  {
    id: "in52", topic: "internet", difficulty: "Médio",
    question: "Ao acessar uma página, o servidor retorna o código de status HTTP 500. Esse código indica que:",
    options: ["a página foi movida permanentemente para outro endereço.", "o cliente não tem permissão para acessar o recurso.", "o recurso solicitado não foi encontrado.", "ocorreu um erro interno no servidor ao processar a requisição.", "a requisição foi bem-sucedida."],
    answer: 3,
    explanation: "Códigos 5xx indicam erro do servidor; o 500 (Internal Server Error) significa falha interna ao processar a solicitação. 301/302 indicam redirecionamento, 401/403 falta de autorização/permissão, 404 recurso não encontrado e 200 sucesso."
  },
  {
    id: "in53", topic: "internet", difficulty: "Fácil",
    question: "No navegador, o cache armazena cópias locais de páginas, imagens e scripts com o objetivo de:",
    options: ["aumentar a segurança da conexão com certificados digitais.", "acelerar o carregamento de páginas já visitadas, reaproveitando recursos armazenados localmente.", "sincronizar os e-mails do usuário com o servidor.", "impedir que cookies sejam gravados pelos sites.", "bloquear anúncios e pop-ups automaticamente."],
    answer: 1,
    explanation: "O cache do navegador guarda temporariamente recursos (HTML, CSS, imagens) para carregar mais rápido páginas já visitadas e reduzir tráfego. Limpar o cache força o rebaixamento de arquivos atualizados. Segurança/cookies/bloqueio de anúncios dependem de outros mecanismos."
  },
  {
    id: "in54", topic: "internet", difficulty: "Fácil",
    question: "No protocolo HTTP, qual método é utilizado para remover um recurso no servidor?",
    options: ["GET", "POST", "DELETE", "HEAD", "OPTIONS"],
    answer: 2,
    explanation: "DELETE solicita a exclusão do recurso identificado pela URI. GET recupera dados, POST envia dados para processamento, HEAD retorna apenas os cabeçalhos e OPTIONS descreve opções de comunicação."
  },
  {
    id: "in55", topic: "internet", difficulty: "Médio",
    question: "O modelo de computação em nuvem conhecido como SaaS (Software as a Service) caracteriza-se por:",
    options: ["fornecer apenas máquinas virtuais e infraestrutura de rede para o cliente gerenciar.", "disponibilizar softwares prontos, acessados pela internet em geral via navegador, sem que o usuário administre servidores ou instale o aplicativo localmente.", "exigir que o cliente instale e mantenha o sistema operacional dos servidores.", "oferecer somente armazenamento de arquivos, sem aplicações.", "ser restrito a redes locais sem conexão com a internet."],
    answer: 1,
    explanation: "SaaS entrega aplicações prontas pela internet (webmail, Google Workspace, Microsoft 365), dispensando instalação e administração da infraestrutura pelo usuário. Infraestrutura como serviço (IaaS) é o modelo em que o cliente gerencia servidores/máquinas virtuais; armazenamento puro não define SaaS."
  },
  {
    id: "in56", topic: "internet", difficulty: "Fácil",
    question: "Assinale a alternativa que apresenta características típicas de uma mensagem de phishing:",
    options: ["comunicação oficial com o domínio da instituição, sem pedido de dados.", "mensagem com sentido de urgência, links suspeitos e pedido para informar senha ou dados pessoais.", "arquivo anexado com extensão .pdf contendo apenas boletim informativo.", "atualização automática do sistema operacional.", "uso de criptografia de ponta a ponta com certificado verificado."],
    answer: 1,
    explanation: "Phishing explora a confiança do usuário: costuma usar urgência, ameaças, remetente falso e links para páginas clonadas a fim de capturar senhas e dados. Desconfie sempre de mensagens que pedem credenciais ou dados pessoais por link, mesmo que pareçam oficiais."
  },
  {
    id: "in57", topic: "internet", difficulty: "Fácil",
    question: "Em um cliente de e-mail, a função 'Responder' (Reply) tem como objetivo:",
    options: ["enviar a mensagem para todos os destinatários originais e para o remetente.", "criar uma nova mensagem em branco sem relação com a original.", "responder apenas ao remetente da mensagem original, geralmente mantendo o histórico citado.", "reencaminhar a mensagem com os anexos para outras pessoas.", "marcar a mensagem como spam."],
    answer: 2,
    explanation: "Responder cria uma resposta direcionada ao remetente original. 'Responder a todos' inclui os demais destinatários em cópia; 'Encaminhar' envia a mensagem a novos destinatários; 'Novo' cria uma mensagem em branco."
  },

  /* Segurança da Informação */
  {
    id: "sg55", topic: "seguranca", difficulty: "Fácil",
    question: "Um gerenciador de senhas contribui para a segurança das contas porque:",
    options: ["dispensa o uso de autenticação de dois fatores.", "armazena senhas fortes e únicas de forma criptografada, exigindo apenas uma senha mestra para acessá-las.", "compartilha automaticamente as senhas com todos os contatos do usuário.", "envia as senhas em texto puro por e-mail periodicamente.", "elimina a necessidade de atualizar o sistema operacional."],
    answer: 1,
    explanation: "O gerenciador armazena de forma cifrada (cofre) e gera senhas fortes e exclusivas para cada serviço; o usuário memoriza apenas a senha mestra. Ele não substitui o 2FA nem dispensa atualizações de segurança."
  },
  {
    id: "sg56", topic: "seguranca", difficulty: "Médio",
    question: "Sobre a criptografia simétrica, assinale a opção CORRETA:",
    options: ["utiliza uma chave pública para cifrar e uma chave privada diferente para decifrar.", "utiliza a mesma chave tanto para cifrar quanto para decifrar, sendo geralmente mais rápida para grandes volumes de dados.", "não permite cifrar arquivos, apenas senhas.", "garante a integridade dos dados sem precisar de chave.", "só pode ser usada em conexões HTTP, nunca em HTTPS."],
    answer: 1,
    explanation: "Na criptografia simétrica, emissor e receptor compartilham a mesma chave (ex.: AES), o que a torna eficiente para grandes volumes de dados; o desafio é distribuir a chave com segurança. A chave pública/privada diferente é característica da criptografia assimétrica (ex.: RSA)."
  },
  {
    id: "sg57", topic: "seguranca", difficulty: "Médio",
    question: "Um programa instalado no computador sem o conhecimento do usuário para coletar informações como histórico de navegação, teclas digitadas e credenciais é classificado como:",
    options: ["spyware", "ransomware", "phishing", "firewall", "backup incremental"],
    answer: 0,
    explanation: "Spyware é um software espião que monitora e coleta dados do usuário silenciosamente; o keylogger é um tipo de spyware que captura teclas. Ransomware sequestra/criptografa dados mediante resgate; phishing é golpe de engenharia social; firewall é mecanismo de proteção."
  },
  {
    id: "sg58", topic: "seguranca", difficulty: "Médio",
    question: "Sobre firewall e IDS/IPS, assinale a opção CORRETA:",
    options: ["O firewall e o IPS executam exatamente a mesma função, sem diferença prática.", "O firewall filtra tráfego conforme regras, enquanto o IDS detecta e alerta sobre atividades suspeitas e o IPS pode detectar e bloquear essas atividades.", "O IDS substitui o antivírus e o firewall em qualquer organização.", "O IPS funciona apenas para criptografar o tráfego web.", "Firewall é um tipo de malware usado para roubar senhas."],
    answer: 1,
    explanation: "Firewall aplica regras de permitir/bloquear tráfego entre redes. IDS (Intrusion Detection System) monitora e alerta sobre intrusões; IPS (Intrusion Prevention System) atua também bloqueando o tráfego malicioso. São camadas complementares de defesa."
  },
  {
    id: "sg59", topic: "seguranca", difficulty: "Médio",
    question: "No backup incremental, cada execução copia:",
    options: ["todos os dados do servidor, independentemente de terem mudado.", "apenas os dados alterados desde o último backup (completo ou incremental).", "somente os dados que foram excluídos desde o último backup.", "apenas os dados alterados desde o último backup completo, sem considerar os incrementais.", "exclusivamente os arquivos de sistema do computador."],
    answer: 1,
    explanation: "Backup incremental copia apenas o que mudou desde a última cópia (completa ou incremental), sendo rápido e econômico em espaço. O diferencial copia o que mudou desde o último backup completo. A restauração do incremental exige encadear o completo e todos os incrementais intermediários."
  },
  {
    id: "sg60", topic: "seguranca", difficulty: "Médio",
    question: "Segundo a LGPD, o princípio da necessidade (minimização) estabelece que o tratamento de dados pessoais deve:",
    options: ["ocorrer pelo prazo mais longo possível para atender a qualquer finalidade futura.", "limitar-se ao mínimo necessário para a realização de suas finalidades, com uso apenas dos dados pertinentes e adequados.", "exigir o consentimento escrito para qualquer tipo de dado, sem exceções.", "ser realizado apenas por órgãos públicos federais.", "impedir o compartilhamento de dados entre sistemas de uma mesma organização."],
    answer: 1,
    explanation: "A LGPD prevê, entre seus princípios, a necessidade/minimização: tratamento limitado ao mínimo necessário para as finalidades informadas, usando dados pertinentes, proporcionais e não excessivos. Há outras bases legais além do consentimento, e a lei se aplica a entes públicos e privados."
  },
  {
    id: "sg61", topic: "seguranca", difficulty: "Médio",
    question: "Um ataque DDoS que deixa um site fora do ar para usuários legítimos afeta principalmente qual propriedade da segurança da informação?",
    options: ["Confidencialidade", "Integridade", "Disponibilidade", "Irretratabilidade", "Autenticidade"],
    answer: 2,
    explanation: "A disponibilidade garante que dados e serviços estejam acessíveis quando necessários; o DDoS esgota recursos e torna o serviço indisponível. Confidencialidade protege contra acesso indevido; integridade evita alteração não autorizada; autenticidade confirma a origem das informações."
  },

  /* Banco de Dados e Programação */
  {
    id: "bd58", topic: "bd-prog", difficulty: "Fácil",
    question: "Em SQL, qual função de agregação retorna o número de registros (linhas) de uma consulta?",
    options: ["SOMA()", "MÉDIA()", "COUNT()", "MÁXIMO()", "ROUND()"],
    answer: 2,
    explanation: "COUNT() conta linhas/registros de um conjunto ou grupo (ex.: SELECT COUNT(*) FROM alunos). SOMA/AVG/MAX calculam soma, média e máximo; ROUND arredonda valores."
  },
  {
    id: "bd59", topic: "bd-prog", difficulty: "Médio",
    question: "Em SQL, qual comando adiciona uma nova coluna a uma tabela já existente?",
    options: ["ALTER TABLE tabela ADD coluna tipo;", "INSERT INTO tabela VALUES (coluna);", "UPDATE tabela SET coluna = tipo;", "CREATE ROW tabela ADD coluna;", "SELECT ADD coluna FROM tabela;"],
    answer: 0,
    explanation: "ALTER TABLE ... ADD (ou ADD COLUMN) altera a estrutura da tabela para incluir uma nova coluna. INSERT insere registros, UPDATE atualiza dados existentes e SELECT apenas consulta."
  },
  {
    id: "bd60", topic: "bd-prog", difficulty: "Médio",
    question: "No modelo relacional, um relacionamento N:N (muitos para muitos) entre duas tabelas é normalmente implementado por meio de:",
    options: ["duplicação de todos os registros das duas tabelas em uma única tabela.", "uma tabela associativa (de junção) que contém chaves estrangeiras apontando para as chaves primárias das duas tabelas.", "um campo do tipo texto contendo os nomes das entidades relacionadas.", "uma chave primária composta apenas por valores aleatórios, sem relação com as entidades.", "índices sem restrições de integridade referencial."],
    answer: 1,
    explanation: "Um relacionamento N:N exige, na modelagem relacional, uma terceira tabela (associativa/junção) com chaves estrangeiras para as duas entidades; sua chave primária pode ser composta por essas FKs (ou ter um identificador próprio). Duplicar dados ou usar texto livre compromete integridade e normalização."
  },
  {
    id: "bd61", topic: "bd-prog", difficulty: "Fácil",
    question: "Qual estrutura de dados opera no princípio LIFO (Last In, First Out — último a entrar, primeiro a sair)?",
    options: ["Fila", "Pilha", "Lista circular apenas", "Árvore binária de busca", "Tabela hash"],
    answer: 1,
    explanation: "A pilha segue LIFO: o último elemento inserido é o primeiro a ser removido (ex.: Ctrl+Z, chamadas de funções). A fila segue FIFO (primeiro a entrar, primeiro a sair)."
  },
  {
    id: "bd62", topic: "bd-prog", difficulty: "Médio",
    question: "Em programação, qual algoritmo busca um elemento em um vetor ORDENADO dividindo o intervalo de busca pela metade a cada comparação?",
    options: ["Busca sequencial linear", "Busca binária", "Ordenação por bolha (bubble sort)", "Algoritmo de Dijkstra", "Hash linear"],
    answer: 1,
    explanation: "A busca binária compara o elemento com o valor central do vetor ordenado e descarta metade do intervalo a cada passo, tendo complexidade O(log n). A busca sequencial percorre os elementos um a um, O(n)."
  },
  {
    id: "bd63", topic: "bd-prog", difficulty: "Médio",
    question: "Em SQL, qual operador combina os resultados de duas consultas, removendo registros duplicados?",
    options: ["UNION ALL", "UNION", "JOIN", "INTERSECT ALL", "EXCEPT ALL"],
    answer: 1,
    explanation: "UNION une os resultados de dois SELECTs e elimina duplicados; UNION ALL mantém os duplicados. JOIN combina colunas de tabelas diferentes; INTERSECT retorna a interseção e EXCEPT a diferença."
  },

  /* Inteligência Artificial */
  {
    id: "ia51", topic: "ia", difficulty: "Fácil",
    question: "Em Inteligência Artificial, o termo aprendizado profundo (deep learning) refere-se a:",
    options: ["um método de criptografia utilizado para proteger redes neurais.", "modelos baseados em redes neurais com múltiplas camadas, capazes de aprender representações complexas a partir de grandes volumes de dados.", "um conjunto de regras manuais definidas por especialistas para substituir o aprendizado de máquina.", "um banco de dados relacional usado para armazenar prompts.", "uma técnica de compactação de arquivos de imagem."],
    answer: 1,
    explanation: "Deep learning é um subcampo do machine learning baseado em redes neurais artificiais com muitas camadas, que aprendem representações hierárquicas dos dados (imagens, áudio, texto). Não é regra manual, banco de dados nem criptografia."
  },
  {
    id: "ia52", topic: "ia", difficulty: "Médio",
    question: "A validação cruzada (cross-validation) em machine learning é utilizada para:",
    options: ["aumentar a quantidade de dados de treinamento sem custo.", "avaliar o desempenho do modelo de forma mais robusta, particionando os dados em diferentes subconjuntos de treino e validação.", "criptografar o dataset antes do treinamento.", "garantir que o modelo nunca cometa erros em produção.", "eliminar a necessidade de dados de teste."],
    answer: 1,
    explanation: "A validação cruzada (ex.: k-fold) divide os dados em k partes e alterna quais são usadas para treino e validação, gerando uma estimativa mais confiável do desempenho e reduzindo a dependência de uma única divisão. Não elimina a necessidade de um conjunto de teste final nem garante erro zero."
  },
  {
    id: "ia53", topic: "ia", difficulty: "Médio",
    question: "Em IA generativa, a técnica RAG (Retrieval-Augmented Generation) consiste em:",
    options: ["treinar um modelo do zero sempre que uma nova pergunta é feita.", "buscar informações em uma base de conhecimento externa e fornecê-las ao modelo para apoiar a geração de uma resposta mais contextualizada.", "substituir o modelo de linguagem por um banco de dados relacional.", "impedir o uso de prompts pelos usuários.", "gerar apenas imagens a partir de texto, sem uso de dados externos."],
    answer: 1,
    explanation: "RAG combina recuperação de informações (retrieval) com geração: o sistema consulta uma base de documentos (ex.: políticas internas, manuais) e insere os trechos relevantes no contexto do LLM, melhorando precisão e atualidade sem necessariamente retreinar o modelo."
  },
  {
    id: "ia54", topic: "ia", difficulty: "Médio",
    question: "No Processamento de Linguagem Natural (PLN), a tokenização é a etapa que consiste em:",
    options: ["traduzir automaticamente o texto para outro idioma.", "dividir o texto em unidades menores (tokens), como palavras ou subpalavras, para que possa ser processado pelo modelo.", "remover automaticamente todas as pontuações e acentos do texto original.", "criptografar o texto para preservar a privacidade das conversas.", "resumir o texto em uma única frase."],
    answer: 1,
    explanation: "Tokenização é a segmentação do texto em tokens (palavras, subpalavras ou caracteres), passo fundamental para representar a linguagem em números compreensíveis pelos modelos. Tradução, resumo e remoção de pontuação são tarefas ou etapas distintas."
  },
  {
    id: "ia55", topic: "ia", difficulty: "Médio",
    question: "No contexto de IA responsável, a explicabilidade (XAI) é importante porque:",
    options: ["permite que o modelo explique suas respostas em qualquer idioma.", "ajuda a compreender como o modelo chegou a uma decisão ou resposta, apoiando auditoria, transparência e confiança.", "elimina completamente os vieses dos dados de treinamento.", "substitui a supervisão humana na tomada de decisões críticas.", "garante que o modelo nunca produza informações incorretas."],
    answer: 1,
    explanation: "A explicabilidade busca tornar compreensíveis os critérios e fatores que influenciam as decisões dos modelos, auxiliando auditoria, prestação de contas e uso confiável. Ela não elimina vieses nem erros, nem dispensa revisão humana."
  },
  {
    id: "ia56", topic: "ia", difficulty: "Fácil",
    question: "A engenharia de prompts (prompt engineering) consiste em:",
    options: ["desenvolver hardware específico para executar modelos de IA.", "estruturar instruções, contexto e exemplos de modo a orientar o modelo generativo a produzir respostas mais precisas e úteis.", "criar bancos de dados relacionais para armazenar respostas de IA.", "remover a necessidade de dados de treinamento dos LLMs.", "garantir juridicamente que toda resposta gerada esteja correta."],
    answer: 1,
    explanation: "Prompt engineering é a prática de elaborar e ajustar instruções, contexto, exemplos e restrições para obter melhores respostas do modelo generativo. Não envolve hardware, bancos de dados nem garante correção automática das respostas."
  },

  /* Suporte, Atendimento e LGPD */
  {
    id: "sp55", topic: "suporte", difficulty: "Fácil",
    question: "No contexto da ITIL, a função do Service Desk é:",
    options: ["desenvolver novos sistemas operacionais para a organização.", "atuar como ponto único de contato (SPOC) entre os usuários e a área de TI, registrando e encaminhando chamados.", "realizar auditorias contábeis nos contratos de TI.", "definir a arquitetura física dos servidores.", "substituir o processo de gerenciamento de mudanças."],
    answer: 1,
    explanation: "O Service Desk é o ponto único de contato para usuários de TI, recebendo, registrando, classificando e acompanhando incidentes e requisições, além de fornecer comunicação. Não define arquitetura nem substitui gestão de mudanças."
  },
  {
    id: "sp56", topic: "suporte", difficulty: "Médio",
    question: "A métrica MTBF (Mean Time Between Failures) indica:",
    options: ["o tempo médio gasto para restaurar um serviço após uma falha.", "o tempo médio entre ocorrências de falhas de um equipamento ou serviço, relacionado à sua confiabilidade.", "a quantidade média de chamados abertos por dia.", "o percentual de chamados resolvidos no primeiro contato.", "o tempo médio de espera do usuário na fila de atendimento."],
    answer: 1,
    explanation: "MTBF (tempo médio entre falhas) mede a confiabilidade: quanto maior, mais tempo o ativo/serviço opera sem falhar. O tempo médio de reparo/restauração é o MTTR; chamados por dia, resolução no primeiro contato (FCR) e espera são outras métricas de suporte."
  },
  {
    id: "sp57", topic: "suporte", difficulty: "Médio",
    question: "Na ITIL, a prioridade de um incidente ou chamado é normalmente determinada pela combinação de:",
    options: ["impacto (importância para o negócio) e urgência (tempo disponível para resolvê-lo).", "nome do usuário e departamento em que ele trabalha.", "quantidade de anexos e tamanho da mensagem.", "ordem alfabética dos chamados e hora de abertura.", "custo do equipamento e marca do fabricante."],
    answer: 0,
    explanation: "A prioridade resulta da matriz de impacto x urgência: impacto é a extensão do efeito no negócio e urgência é a rapidez necessária para resolver. Assim, incidentes com alto impacto e alta urgência são priorizados."
  },
  {
    id: "sp58", topic: "suporte", difficulty: "Médio",
    question: "De acordo com a LGPD, o encarregado (DPO) tem, entre outras atribuições, a função de:",
    options: ["decidir unilateralmente sobre as finalidades do tratamento de dados.", "atuar como canal de comunicação entre os titulares, o controlador e a ANPD, orientando sobre boas práticas e recebendo reclamações.", "executar exclusivamente a manutenção dos equipamentos de rede.", "substituir o controlador na definição dos dados coletados.", "representar a empresa em processos judiciais trabalhistas."],
    answer: 1,
    explanation: "O encarregado (DPO) é indicado pelo controlador para ser o canal de comunicação com titulares e a ANPD, orientar funcionários sobre proteção de dados, receber comunicações e reclamações, além de desempenhar outras atribuições previstas. A decisão sobre finalidades e controle é do controlador."
  },
  {
    id: "sp59", topic: "suporte", difficulty: "Médio",
    question: "Segundo a LGPD, dado anonimizado é aquele que:",
    options: ["pode ser facilmente identificado por qualquer pessoa, pois contém o CPF do titular.", "perde a possibilidade de identificação de uma pessoa natural, considerando os meios técnicos razoáveis disponíveis.", "é armazenado apenas em papel, sem registro eletrônico.", "se refere exclusivamente a dados financeiros de empresas.", "exige consentimento expresso para qualquer operação."],
    answer: 1,
    explanation: "Dado anonimizado é aquele que não permite identificar a pessoa natural diretamente ou por meios razoáveis, deixando de ser considerado dado pessoal para a LGPD, salvo se o processo de anonimização puder ser revertido. A lei dispõe sobre dados pessoais, não apenas financeiros."
  },
  {
    id: "sp60", topic: "suporte", difficulty: "Fácil",
    question: "No suporte técnico remoto, uma ferramenta de acesso remoto autorizado permite ao técnico:",
    options: ["instalar malware no computador do usuário sem seu conhecimento.", "visualizar e controlar a tela do computador do usuário, com sua autorização, para diagnosticar e solucionar problemas sem deslocamento.", "alterar fisicamente as peças do computador à distância.", "acessar câmeras e microfones de qualquer usuário sem consentimento.", "substituir o backup permanente dos dados do usuário."],
    answer: 1,
    explanation: "Ferramentas de acesso remoto (ex.: TeamViewer, AnyDesk, Área de Trabalho Remota) permitem ao técnico ver e interagir com o equipamento do usuário, mediante autorização, agilizando suporte e diagnósticos. Elas não substituem backup nem permitem ações físicas."
  },

  /* ---------------- INFORMÁTICA — LOTE 2 (NÍVEL COPESE) ---------------- */

  /* Hardware */
  {
    id: "hw62", topic: "hardware", difficulty: "Médio",
    question: "Em uma fonte de alimentação de computador, o selo 80 Plus indica que o componente:",
    options: ["possui certificação de segurança contra curtos-circuitos.", "apresenta eficiência energética mínima de 80% na conversão de energia, variando conforme o nível (Bronze, Prata, Ouro etc.).", "fornece 80% a mais de potência que sua capacidade nominal.", "funciona apenas com tensão de 220 V.", "dispensa ventoinha e dissipação de calor."],
    answer: 1,
    explanation: "O selo 80 Plus certifica a eficiência da fonte na conversão de CA em CC: no mínimo 80% de eficiência em cargas típicas, com níveis superiores (Bronze, Prata, Ouro, Platina, Titânio). Não indica potência extra, tensão exclusiva nem dispensa de refrigeração."
  },
  {
    id: "hw63", topic: "hardware", difficulty: "Médio",
    question: "Na memória RAM, o modo dual channel (dois canais) caracteriza-se por:",
    options: ["utilizar apenas um módulo de memória, dividido em duas partes.", "instalar dois módulos em canais independentes da placa-mãe, permitindo maior banda de transferência de dados.", "aumentar a capacidade da memória ROM do computador.", "substituir a memória cache do processador.", "impedir o uso da memória virtual pelo sistema operacional."],
    answer: 1,
    explanation: "O dual channel usa dois (ou mais) módulos em canais de memória independentes, possibilitando transferências em paralelo e aumentando a taxa de transferência teórica. Não altera a ROM, não substitui cache nem impede a memória virtual."
  },
  {
    id: "hw64", topic: "hardware", difficulty: "Médio",
    question: "A tecnologia de multithreading simultâneo (como o Hyper-Threading) permite que:",
    options: ["um único núcleo físico execute duas threads simultaneamente, sendo visto pelo sistema como núcleos lógicos adicionais.", "o processador funcione sem memória RAM.", "a placa de vídeo execute instruções do processador.", "o computador tenha dois sistemas operacionais ao mesmo tempo.", "a memória cache seja convertida em memória principal."],
    answer: 0,
    explanation: "O multithreading simultâneo duplica certos recursos internos do núcleo para que duas threads sejam executadas ao mesmo tempo em um mesmo núcleo físico, apresentando núcleos lógicos extras ao sistema. Não elimina RAM nem se confunde com virtualização de sistemas."
  },
  {
    id: "hw65", topic: "hardware", difficulty: "Médio",
    question: "Um computador liga normalmente (ventoinhas e LEDs ativos), mas o monitor exibe 'sem sinal'. Qual é o primeiro procedimento de diagnóstico mais adequado?",
    options: ["Formatar o sistema operacional imediatamente.", "Trocar a fonte de alimentação antes de qualquer verificação.", "Verificar a conexão do cabo de vídeo, a entrada selecionada no monitor e testar com outro cabo/monitor, além de conferir o encaixe da placa de vídeo.", "Substituir todos os módulos de memória RAM de uma vez.", "Atualizar o navegador de internet."],
    answer: 2,
    explanation: "Antes de trocar peças ou formatar, devem-se isolar as causas mais simples: cabo de vídeo solto/defeituoso, entrada errada no monitor (HDMI/DisplayPort), monitor desligado e má conexão da placa de vídeo. Testes com outro cabo/monitor e a observação de bipes da BIOS ajudam a identificar o problema."
  },
  {
    id: "hw66", topic: "hardware", difficulty: "Médio",
    question: "Nos discos rígidos e SSDs, a tecnologia S.M.A.R.T. tem como finalidade:",
    options: ["aumentar automaticamente a capacidade de armazenamento do disco.", "criptografar os arquivos do disco com chave do fabricante.", "monitorar indicadores de saúde do disco, como erros, temperatura e setores realocados, alertando sobre possível falha.", "sincronizar os arquivos com a nuvem.", "impedir a instalação de sistemas operacionais não licenciados."],
    answer: 2,
    explanation: "S.M.A.R.T. (Self-Monitoring, Analysis and Reporting Technology) coleta e reporta indicadores internos do disco (erros de leitura/escrita, setores realocados, temperatura, horas de uso), permitindo tomar backup e substituir o dispositivo antes de uma falha total."
  },
  {
    id: "hw67", topic: "hardware", difficulty: "Fácil",
    question: "Sobre o padrão USB (Universal Serial Bus), assinale a opção CORRETA:",
    options: ["Só permite conectar dispositivos com o computador desligado.", "Permite conexão a quente (plug and play) e, em muitos casos, fornece energia elétrica ao dispositivo conectado.", "Transmite apenas sinais de vídeo, não sendo usado para dados.", "Não suporta a conexão de teclados, mouses ou impressoras.", "Foi projetado exclusivamente para conectar cabos de rede Ethernet."],
    answer: 1,
    explanation: "O USB permite conectar e desconectar dispositivos com o computador ligado (plug and play), transmite dados e fornece alimentação elétrica (5 V em versões clássicas; Power Delivery em USB-C). É usado por teclados, mouses, impressoras, pendrives e diversos periféricos."
  },

  /* Sistemas Operacionais */
  {
    id: "so61", topic: "so", difficulty: "Fácil",
    question: "No Linux, qual comando é utilizado para exibir no terminal o conteúdo de um arquivo de texto?",
    options: ["cat", "mkdir", "touch", "cd", "chmod"],
    answer: 0,
    explanation: "cat concatena e mostra o conteúdo de arquivos no terminal (ex.: cat registro.log). mkdir cria diretórios, touch cria/altera arquivos, cd muda de diretório e chmod altera permissões."
  },
  {
    id: "so62", topic: "so", difficulty: "Médio",
    question: "No Linux, o comando ps aux é utilizado para:",
    options: ["exibir o espaço livre em disco.", "listar os processos em execução no sistema, com detalhes como usuário, PID e consumo de recursos.", "compactar os arquivos do diretório atual.", "listar o conteúdo de um arquivo de texto.", "alterar o endereço IP da interface de rede."],
    answer: 1,
    explanation: "ps exibe processos; as opções aux mostram todos os processos de todos os usuários, com detalhes como usuário, PID, %CPU, %MEM e comando. Espaço em disco é df; compactar é tar/gzip; listar arquivos é ls; IP é configurado com ip/ifconfig."
  },
  {
    id: "so63", topic: "so", difficulty: "Médio",
    question: "No Windows 10/11 Pro/Enterprise, qual ferramenta administrativa permite configurar políticas de segurança e restrições para usuários e computadores locais?",
    options: ["Gerenciador de Tarefas", "Editor de Política de Grupo (gpedit.msc)", "Calculadora", "Bloco de Notas", "Painel de Controle de Energia"],
    answer: 1,
    explanation: "O Editor de Política de Grupo Local (gpedit.msc) permite aplicar políticas administrativas em computadores locais, como restrições de senha, bloqueio de painéis e regras de atualização. Em edições Home, o recurso não está disponível nativamente (pode-se usar o Registro)."
  },
  {
    id: "so64", topic: "so", difficulty: "Fácil",
    question: "No Windows, qual comando pode ser executado na caixa Executar (Win+R) para abrir o Editor do Registro?",
    options: ["cmd", "msconfig", "regedit", "explorer", "taskmgr"],
    answer: 2,
    explanation: "regedit abre o Editor do Registro do Windows. cmd abre o Prompt de Comando; msconfig abre a Configuração do Sistema; explorer abre o Explorador de Arquivos; taskmgr abre o Gerenciador de Tarefas."
  },
  {
    id: "so65", topic: "so", difficulty: "Fácil",
    question: "Em sistemas operacionais, o kernel (núcleo) é:",
    options: ["um programa de edição de textos instalado por padrão.", "o componente central que gerencia recursos de hardware (CPU, memória, dispositivos) e oferece serviços aos programas, operando com privilégios elevados.", "o navegador de internet do sistema.", "um tipo de sistema de arquivos usado apenas no Windows.", "um periférico responsável por armazenar dados permanentemente."],
    answer: 1,
    explanation: "O kernel é o núcleo do sistema operacional: controla processos, memória, sistema de arquivos, rede e drivers, mediando o acesso do software ao hardware em modo privilegiado. Navegador, editor de texto e sistema de arquivos são componentes ou softwares distintos."
  },
  {
    id: "so66", topic: "so", difficulty: "Difícil",
    question: "No Linux, qual arquivo armazena as senhas dos usuários na forma de hash, normalmente acessível apenas pelo usuário root?",
    options: ["/etc/passwd", "/etc/shadow", "/etc/hosts", "/etc/fstab", "/etc/group"],
    answer: 1,
    explanation: "/etc/shadow guarda os hashes das senhas e informações de expiração, com permissão restrita ao root. /etc/passwd contém dados públicos das contas (sem senha legível), /etc/hosts mapeia nomes/IPs locais, /etc/fstab define montagens e /etc/group lista grupos."
  },

  /* Redes */
  {
    id: "rd64", topic: "redes", difficulty: "Médio",
    question: "A rede 172.16.0.0/16 foi dividida em sub-redes /24. Quantas sub-redes /24 podem ser criadas?",
    options: ["16", "64", "128", "256", "512"],
    answer: 3,
    explanation: "A rede /16 usa 16 bits para rede; cada sub-rede /24 adiciona 8 bits de sub-rede. Logo, 2^8 = 256 sub-redes /24 possíveis, cada uma com 254 endereços utilizáveis para hosts."
  },
  {
    id: "rd65", topic: "redes", difficulty: "Médio",
    question: "Qual protocolo é utilizado para monitorar e gerenciar dispositivos de rede, coletando estatísticas e recebendo alertas (traps) de switches e roteadores?",
    options: ["SNMP", "SMTP", "NTP", "FTP", "DNS"],
    answer: 0,
    explanation: "SNMP (Simple Network Management Protocol) permite consultar e receber informações de dispositivos gerenciáveis (agentes) por meio de uma estação de gerência, incluindo alertas chamados traps. SMTP é e-mail, NTP sincroniza relógio, FTP transfere arquivos e DNS resolve nomes."
  },
  {
    id: "rd66", topic: "redes", difficulty: "Médio",
    question: "Sobre cabos de par trançado (UTP) e fibra óptica, assinale a opção CORRETA:",
    options: ["A fibra óptica transmite dados por pulsos de luz, oferecendo maior alcance e imunidade a interferências eletromagnéticas que o UTP.", "O UTP transmite sinais luminosos e a fibra óptica transmite sinais elétricos.", "Ambos são totalmente imunes a interferências eletromagnéticas.", "A fibra óptica é mais suscetível a ruídos elétricos porque não possui blindagem metálica.", "O cabo UTP é utilizado apenas em redes de longa distância entre cidades."],
    answer: 0,
    explanation: "A fibra óptica usa luz em vez de eletricidade, sendo imune a interferências eletromagnéticas e adequada a maiores distâncias e taxas. O par trançado UTP conduz sinais elétricos e sofre mais com EMI, mas é barato e adequado a LANs. Redes metropolitanas de longa distância usam fibra, não UTP."
  },
  {
    id: "rd67", topic: "redes", difficulty: "Médio",
    question: "No modelo OSI, a camada responsável pela tradução de formatos de dados, compressão e criptografia é a camada de:",
    options: ["Apresentação", "Sessão", "Transporte", "Rede", "Enlace de dados"],
    answer: 0,
    explanation: "A camada de apresentação (camada 6) trata da sintaxe e representação dos dados: conversão de formatos (ex.: ASCII/Unicode), compressão e criptografia. A sessão gerencia diálogos; transporte segmenta e controla fluxo; rede endereça por IP; enlace trata quadros/MAC."
  },
  {
    id: "rd68", topic: "redes", difficulty: "Médio",
    question: "No Windows, qual comando exibe a tabela ARP, mostrando o mapeamento entre endereços IP e endereços MAC conhecidos na rede local?",
    options: ["arp -a", "ping -t", "tracert", "ipconfig /release", "netstat -an"],
    answer: 0,
    explanation: "arp -a lista as entradas da tabela ARP (IP ↔ MAC). ping testa conectividade (ICMP), tracert mostra a rota, ipconfig /release libera o IP DHCP e netstat -an lista conexões/portas abertas."
  },
  {
    id: "rd69", topic: "redes", difficulty: "Médio",
    question: "Qual protocolo é utilizado para transferir arquivos de forma segura entre cliente e servidor, aproveitando a criptografia da conexão SSH?",
    options: ["SFTP", "TFTP", "FTP", "HTTP", "SNMP"],
    answer: 0,
    explanation: "SFTP (SSH File Transfer Protocol) transfere arquivos sobre uma sessão SSH criptografada, garantindo confidencialidade e autenticação. FTP é textual/sem criptografia; TFTP é simples e sem segurança; HTTP/SNMP não são protocolos de transferência de arquivos."
  },

  /* Aplicativos de Escritório */
  {
    id: "ae60", topic: "escritorio", difficulty: "Médio",
    question: "No Excel, o recurso Atingir Meta (Goal Seek) é utilizado para:",
    options: ["ordenar os dados de uma tabela em ordem alfabética.", "encontrar o valor de uma célula de entrada necessário para que uma fórmula atinja um resultado desejado.", "gerar automaticamente gráficos de barras.", "comparar duas planilhas e destacar diferenças.", "criptografar a pasta de trabalho com senha."],
    answer: 1,
    explanation: "O Atingir Meta ajusta iterativamente uma célula de entrada até que uma fórmula dependente dela atinja o valor desejado (ex.: qual taxa de juros gera a meta de parcela). Ordenação, gráficos, comparação e criptografia são outros recursos."
  },
  {
    id: "ae61", topic: "escritorio", difficulty: "Médio",
    question: "No Excel, uma macro (VBA) tem como finalidade:",
    options: ["substituir o sistema operacional do computador.", "automatizar tarefas repetitivas por meio de uma sequência de comandos, que pode ser gravada ou escrita no editor do VBA.", "aumentar a capacidade física da memória RAM.", "impedir a abertura de planilhas da internet.", "realizar backup automático na nuvem sem conexão."],
    answer: 1,
    explanation: "Macros são procedimentos automatizados (linguagem VBA no Excel) usados para executar tarefas repetitivas, como formatar relatórios ou consolidar dados. Podem ser criadas pelo Gravador de Macros ou pelo editor VBA, com atenção à segurança (arquivos habilitados para macros)."
  },
  {
    id: "ae62", topic: "escritorio", difficulty: "Fácil",
    question: "No Microsoft Word (ou LibreOffice Writer), qual recurso permite inserir textos e informações que se repetem no topo ou na parte inferior de todas as páginas do documento?",
    options: ["Cabeçalho e rodapé", "Mala direta", "Pincel de formatação", "Controle de alterações", "Caixa de texto"],
    answer: 0,
    explanation: "Cabeçalho e rodapé são áreas reservadas para conteúdo repetido no topo/parte inferior das páginas (títulos, numeração, data, logotipos). Mala direta gera documentos personalizados; pincel de formatação copia formatação; controle de alterações registra revisões."
  },
  {
    id: "ae63", topic: "escritorio", difficulty: "Fácil",
    question: "No Microsoft Word, a ferramenta Pincel de Formatação serve para:",
    options: ["copiar a formatação de um texto ou objeto e aplicá-la a outro elemento.", "corrigir a ortografia de todo o documento.", "inserir uma tabela com cálculo automático.", "salvar o documento em PDF automaticamente.", "comparar a versão atual com outra cópia do arquivo."],
    answer: 0,
    explanation: "O Pincel de Formatação copia características de formatação (fonte, tamanho, cor, parágrafo) do elemento de origem e as aplica ao destino; com duplo clique, permanece ativo para vários usos. Correção ortográfica, tabelas, PDF e comparação são funções distintas."
  },
  {
    id: "ae64", topic: "escritorio", difficulty: "Médio",
    question: "No PowerPoint, o recurso Anotações do Apresentador (notas) permite:",
    options: ["editar o conteúdo do slide simultaneamente em todos os computadores da sala.", "registrar lembretes e um roteiro visível ao apresentador durante a apresentação, sem serem exibidos nos slides projetados.", "criptografar os arquivos de mídia da apresentação.", "transformar os slides em uma planilha do Excel.", "bloquear a alteração do tema por outros usuários."],
    answer: 1,
    explanation: "As anotações do apresentador aparecem na tela do palestrante (Modo Apresentador) junto com o slide atual, o próximo slide e o cronômetro, mas não são projetadas para o público. Servem de apoio ao roteiro da apresentação."
  },
  {
    id: "ae65", topic: "escritorio", difficulty: "Médio",
    question: "No PowerPoint, para exibir a apresentação continuamente em loop, até que o usuário pressione Esc, é necessário configurar na guia Configurar Apresentação de Slides:",
    options: ["a opção de ocultar todos os slides.", "a apresentação em modo contínuo (quiosque/loop) com transição automática definida.", "o salvamento automático em formato .docx.", "o bloqueio de edição com senha forte.", "a conversão de todos os slides em imagens estáticas."],
    answer: 1,
    explanation: "Na caixa Configurar Apresentação de Slides, escolhe-se Apresentar em quiosque/loop contínuo e ativa-se o avanço automático dos slides (com tempos definidos nas transições), até que se pressione Esc. Bloqueio de edição/criptografia são configurações separadas."
  },

  /* Internet e Correio Eletrônico */
  {
    id: "in58", topic: "internet", difficulty: "Fácil",
    question: "No protocolo HTTP, qual método é utilizado para solicitar a representação de um recurso, sem alterar o estado no servidor?",
    options: ["GET", "POST", "PUT", "DELETE", "PATCH"],
    answer: 0,
    explanation: "GET é um método seguro e idempotente: recupera dados do servidor sem modificar seu estado (ideal para consultas). POST cria/envia dados, PUT substitui um recurso, PATCH altera parcialmente e DELETE remove."
  },
  {
    id: "in59", topic: "internet", difficulty: "Médio",
    question: "Na URL https://www.gov.br/pi/noticias?pagina=2#topo, o trecho '?pagina=2' corresponde:",
    options: ["ao esquema/protocolo utilizado na conexão.", "ao nome do domínio da página.", "aos parâmetros de consulta (query string) enviados ao servidor.", "ao caminho do recurso no servidor.", "à âncora que aponta para uma seção interna da página."],
    answer: 2,
    explanation: "O que vem após '?' é a query string, composta por pares chave=valor (?pagina=2) enviados ao servidor. 'https' é o esquema, 'www.gov.br' o domínio, '/pi/noticias' o caminho e '#topo' a âncora/fragmento interno."
  },
  {
    id: "in60", topic: "internet", difficulty: "Médio",
    question: "O modelo IaaS (Infrastructure as a Service) caracteriza-se por:",
    options: ["disponibilizar aplicativos prontos pela internet, como webmail.", "fornecer recursos de infraestrutura virtualizados (máquinas virtuais, armazenamento, redes) sob demanda, cabendo ao cliente gerenciar o sistema operacional e as aplicações.", "oferecer apenas plataformas de desenvolvimento gerenciadas, sem acesso ao sistema operacional.", "exigir que toda a infraestrutura permaneça nos servidores físicos do cliente.", "ser um modelo de rede local que dispensa a internet."],
    answer: 1,
    explanation: "IaaS entrega infraestrutura computacional sob demanda (VMs, discos, redes virtuais). O provedor cuida do hardware/virtualização e o cliente gerencia sistema operacional, middlewares e aplicações. Aplicativos prontos são SaaS; plataformas gerenciadas são PaaS."
  },
  {
    id: "in61", topic: "internet", difficulty: "Médio",
    question: "Ao usar uma rede Wi-Fi pública (como a de um aeroporto ou hotel) para acessar serviços sensíveis, qual conduta é mais segura?",
    options: ["Confiar na rede por ser pública e dispensar HTTPS.", "Realizar transações bancárias sem qualquer proteção adicional, pois redes Wi-Fi são criptografadas por padrão.", "Evitar acessar dados sensíveis ou utilizar uma VPN confiável, além de verificar o HTTPS e desativar o compartilhamento automático de arquivos.", "Desligar o firewall do notebook para melhorar a velocidade.", "Compartilhar a senha da rede com outros usuários sempre que possível."],
    answer: 2,
    explanation: "Redes Wi-Fi públicas podem ser monitoradas ou falsas (evil twin). O mais seguro é evitar operações sensíveis, usar VPN confiável (criptografa o tráfego) e sempre verificar HTTPS; também se recomenda desativar compartilhamento e manter firewall ativo."
  },
  {
    id: "in62", topic: "internet", difficulty: "Fácil",
    question: "O que é spam em um serviço de correio eletrônico e qual medida ajuda a lidar com ele?",
    options: ["É um recurso de backup de mensagens; deve ser ativado sempre.", "É uma mensagem não solicitada, geralmente enviada em massa com fins comerciais ou maliciosos; usar filtros antispam e marcar como lixo eletrônico ajuda a contê-lo.", "É um tipo de anexo criptografado; deve ser aberto para verificação.", "É a pasta de rascunhos do cliente de e-mail.", "É uma atualização automática do servidor de e-mail."],
    answer: 1,
    explanation: "Spam é o envio massivo de mensagens não solicitadas, frequentemente com propaganda ou conteúdo malicioso. Filtros antispam, marcar como lixo eletrônico e nunca clicar em links/anexos suspeitos são medidas recomendadas."
  },

  /* Segurança da Informação */
  {
    id: "sg62", topic: "seguranca", difficulty: "Médio",
    question: "Um ataque de dicionário contra uma senha caracteriza-se por:",
    options: ["testar todas as combinações possíveis de caracteres de forma exaustiva.", "tentar adivinhar a senha utilizando uma lista de palavras, nomes e combinações comuns previamente montada.", "explorar falhas no protocolo HTTPS.", "sobrescrever os dados do disco com zeros.", "interceptar pacotes de rede com ARP spoofing."],
    answer: 1,
    explanation: "O ataque de dicionário usa um arquivo (dicionário) com palavras e senhas comuns para tentar o acesso, sendo diferente da força bruta, que testa combinações exaustivas de caracteres. Senhas longas, aleatórias e únicas com MFA reduzem esse risco."
  },
  {
    id: "sg63", topic: "seguranca", difficulty: "Médio",
    question: "Na assinatura digital de um documento, o signatário geralmente utiliza:",
    options: ["a chave pública para cifrar o documento e a chave privada para decifrá-lo.", "uma função de hash do documento combinada com criptografia assimétrica, cifrando o resumo com sua chave privada.", "apenas criptografia simétrica com uma chave compartilhada entre todos os usuários.", "um antivírus atualizado que valida o documento no servidor.", "um certificado de firewall instalado no navegador."],
    answer: 1,
    explanation: "A assinatura digital gera o hash (resumo) do documento e cifra esse resumo com a chave privada do signatário. O receptor recalcula o hash e verifica a assinatura com a chave pública, garantindo autenticidade, integridade e não repúdio. Cifrar com chave pública é usado em confidencialidade, não na assinatura."
  },
  {
    id: "sg64", topic: "seguranca", difficulty: "Médio",
    question: "Comparando backup diferencial e incremental, o backup diferencial caracteriza-se por:",
    options: ["copiar apenas os dados alterados desde o último backup (completo ou diferencial), como no incremental.", "copiar todos os dados alterados desde o último backup completo, o que torna a restauração mais simples que no incremental.", "copiar apenas os dados excluídos desde o último backup completo.", "não permitir combinação com backup completo.", "substituir o backup completo em todas as situações."],
    answer: 1,
    explanation: "O backup diferencial copia todos os arquivos alterados desde o último backup completo; assim, para restaurar basta o último completo e o último diferencial. O incremental copia apenas o que mudou desde o backup anterior (completo ou incremental), exigindo encadear vários conjuntos na restauração; tende a ser mais rápido de gerar, mas mais complexo de restaurar."
  },
  {
    id: "sg65", topic: "seguranca", difficulty: "Médio",
    question: "A segmentação de rede com VLANs e zona desmilitarizada (DMZ) contribui para a segurança porque:",
    options: ["elimina a necessidade de firewall e antivírus.", "separa grupos de dispositivos e isola serviços expostos à internet em uma DMZ, limitando a movimentação lateral de ataques.", "criptografa automaticamente todos os dados dos usuários.", "impede qualquer acesso legítimo à internet.", "substitui a autenticação de usuários na rede."],
    answer: 1,
    explanation: "VLANs separam logicamente setores da rede (ex.: financeiro, visitantes, servidores), e a DMZ isola servidores públicos da rede interna. Isso reduz o alcance de um invasor (movimentação lateral) e contém incidentes, mas não dispensa firewall, antivírus, autenticação ou criptografia."
  },
  {
    id: "sg66", topic: "seguranca", difficulty: "Fácil",
    question: "Qual conjunto de práticas ajuda a reduzir o risco de ataques de ransomware?",
    options: ["Manter backups atualizados e preferencialmente offline (regra 3-2-1), aplicar atualizações de segurança e evitar abrir anexos/links suspeitos.", "Desativar atualizações e antivírus para melhorar o desempenho.", "Utilizar a mesma senha forte para todos os sistemas.", "Conectar todos os backups à rede permanentemente sem proteção.", "Pagar o resgate para garantir a recuperação dos dados."],
    answer: 0,
    explanation: "A recomendação é manter backups atualizados e isolados (offline/off-site), atualizar sistemas e softwares, usar antivírus/EDR, treinar usuários e desconfiar de anexos e links. Pagar resgate não garante recuperação e incentiva os criminosos."
  },
  {
    id: "sg67", topic: "seguranca", difficulty: "Médio",
    question: "Ao identificar um incidente de segurança em uma estação de trabalho (por exemplo, infecção por malware), qual é uma conduta adequada como primeira resposta?",
    options: ["Continuar usando a máquina normalmente e excluir o antivírus.", "Isolar o equipamento da rede, preservar as evidências e comunicar imediatamente a equipe de segurança da informação.", "Formatar o computador antes de qualquer registro e sem comunicar a ninguém.", "Enviar as senhas comprometidas por e-mail para toda a empresa.", "Desligar todos os servidores da organização."],
    answer: 1,
    explanation: "O primeiro passo é conter o incidente (isolar a máquina da rede), registrar/preservar evidências e acionar o time responsável para análise e remediação, seguindo o plano de resposta a incidentes. Formatar sem registro destrói evidências; ações drásticas indiscriminadas podem causar mais danos."
  },

  /* Banco de Dados e Programação */
  {
    id: "bd64", topic: "bd-prog", difficulty: "Médio",
    question: "Em SQL, a função COALESCE(coluna, 'Sem valor') é utilizada para:",
    options: ["substituir todos os valores da coluna por 'Sem valor'.", "retornar o primeiro valor não nulo da lista de expressões, exibindo 'Sem valor' quando a coluna for nula.", "somar os valores não nulos da coluna.", "ordenar a coluna em ordem alfabética.", "criar uma restrição de chave estrangeira."],
    answer: 1,
    explanation: "COALESCE retorna a primeira expressão não nula entre seus argumentos; assim, COALESCE(coluna, 'Sem valor') mostra o conteúdo da coluna ou o texto padrão quando ela é NULL. Não altera dados, não soma nem ordena."
  },
  {
    id: "bd65", topic: "bd-prog", difficulty: "Médio",
    question: "Em SQL, qual é a diferença entre os comandos DROP TABLE e TRUNCATE TABLE?",
    options: ["DROP TABLE remove todos os registros e mantém a estrutura da tabela; TRUNCATE TABLE exclui a tabela.", "TRUNCATE TABLE exclui a tabela e sua estrutura; DROP TABLE apenas apaga os registros.", "DROP TABLE exclui a tabela e sua estrutura; TRUNCATE TABLE remove todos os registros, mantendo a estrutura.", "Ambos são idênticos em efeito e desempenho.", "TRUNCATE TABLE só pode ser usado em tabelas com chave estrangeira, e DROP TABLE em views."],
    answer: 2,
    explanation: "DROP TABLE exclui a tabela como objeto (dados, estrutura, índices e permissões). TRUNCATE TABLE remove rapidamente todas as linhas, mantendo a definição da tabela. DELETE também remove linhas, mas linha a linha e podendo ser filtrado com WHERE."
  },
  {
    id: "bd66", topic: "bd-prog", difficulty: "Médio",
    question: "Na normalização de bancos de dados relacionais, a Segunda Forma Normal (2FN) exige que a tabela esteja na 1FN e que:",
    options: ["todos os atributos sejam compostos por listas de valores.", "todos os atributos não-chave dependam da chave primária inteira, eliminando dependências parciais.", "exista apenas uma tabela no banco de dados.", "todas as colunas possuam a mesma quantidade de caracteres.", "não existam chaves estrangeiras."],
    answer: 1,
    explanation: "A 2FN exige que a tabela esteja na 1FN e que nenhum atributo não-chave dependa apenas de parte da chave primária (quando a chave é composta), eliminando dependências parciais. A 3FN elimina dependências transitivas."
  },
  {
    id: "bd67", topic: "bd-prog", difficulty: "Médio",
    question: "Em programação, a passagem de parâmetro por referência diferencia-se da passagem por valor porque:",
    options: ["na passagem por valor, alterações no parâmetro dentro da função não afetam a variável original; na passagem por referência, a função recebe um acesso ao endereço da variável e pode alterar seu valor original.", "a passagem por valor não permite receber parâmetros em funções recursivas.", "a passagem por referência só funciona com números inteiros.", "ambas sempre impedem que a função modifique a variável original.", "na passagem por referência, uma cópia independente do valor é criada na pilha."],
    answer: 0,
    explanation: "Na passagem por valor, a função recebe uma cópia do argumento; alterações locais não refletem no original. Na passagem por referência, passa-se o endereço/referência da variável, permitindo que a função modifique o original. A cópia independente é característica da passagem por valor."
  },
  {
    id: "bd68", topic: "bd-prog", difficulty: "Médio",
    question: "Em programação, a recursão caracteriza-se por:",
    options: ["uma estrutura de repetição que nunca termina.", "uma função que chama a si mesma para resolver versões menores do problema, necessitando de um caso base para evitar recursão infinita.", "um tipo de banco de dados onde as tabelas referenciam a si mesmas.", "um operador lógico que retorna verdadeiro quando as duas condições são falsas.", "uma técnica de compactação de arquivos executáveis."],
    answer: 1,
    explanation: "Recursão é uma função que se chama de dentro de si mesma para reduzir o problema até um caso base, que encerra as chamadas. Sem caso base, ocorre recursão infinita (estouro de pilha). Ex.: fatorial(n) = n * fatorial(n-1), com caso base fatorial(0) = 1."
  },

  /* Inteligência Artificial */
  {
    id: "ia57", topic: "ia", difficulty: "Médio",
    question: "A diferença entre IA estreita (fraca) e IA geral (forte) é que:",
    options: ["a IA estreita é projetada para tarefas específicas, enquanto a IA geral teria capacidade ampla de aprender e executar qualquer tarefa intelectual humana.", "a IA estreita só funciona sem computadores.", "a IA geral já está amplamente disponível em assistentes comerciais atuais.", "a IA estreita é sempre mais inteligente que a IA geral.", "não existe diferença conceitual entre os termos."],
    answer: 0,
    explanation: "IA estreita (narrow) é especializada em domínios específicos (reconhecimento de imagens, tradução, recomendação) e é o que existe hoje. IA geral (AGI) seria capaz de compreender e realizar qualquer tarefa cognitiva humana com flexibilidade; ainda é um objetivo teórico/de pesquisa."
  },
  {
    id: "ia58", topic: "ia", difficulty: "Médio",
    question: "No fluxo de machine learning, o conjunto de validação é utilizado para:",
    options: ["guardar a resposta final do modelo em produção.", "ajustar hiperparâmetros e acompanhar o desempenho durante o desenvolvimento, separado do conjunto de teste final.", "substituir os dados de treinamento aumentando a quantidade de exemplos rotulados.", "criptografar os dados usados pelo modelo.", "garantir que o modelo não precise de dados de teste."],
    answer: 1,
    explanation: "Os dados são divididos normalmente em treino (aprende os parâmetros), validação (seleciona hiperparâmetros/modelos e monitora overfitting) e teste (avaliação final imparcial). Usar o teste para ajustes contamina a avaliação; validação não cria rótulos nem substitui treino."
  },
  {
    id: "ia59", topic: "ia", difficulty: "Médio",
    question: "Em uma classificação binária, um falso positivo ocorre quando o modelo:",
    options: ["prevê a classe positiva para um caso que na realidade é negativo.", "prevê a classe negativa para um caso que na realidade é positivo.", "acerta a classe positiva.", "não gera saída para nenhuma classe.", "elimina os dados de entrada."],
    answer: 0,
    explanation: "Falso positivo (FP) é prever positivo quando o real é negativo (alarme falso). Falso negativo (FN) é prever negativo quando o real é positivo. Verdadeiros positivos/negativos são acertos; os FP/FN compõem a matriz de confusão e influenciam precisão e recall."
  },
  {
    id: "ia60", topic: "ia", difficulty: "Médio",
    question: "Em modelos de linguagem generativos, o parâmetro temperatura controla:",
    options: ["a velocidade do processador usada na inferência.", "o grau de aleatoriedade/diversidade das respostas geradas; valores baixos tendem a respostas mais determinísticas e altos a respostas mais variadas.", "o tamanho máximo do vocabulário do modelo.", "a criptografia dos dados de treinamento.", "o número de camadas da rede neural."],
    answer: 1,
    explanation: "A temperatura ajusta a distribuição de probabilidade sobre os próximos tokens: valores próximos de 0 tornam a geração mais previsível/repetitiva, enquanto valores maiores aumentam diversidade e criatividade (também o risco de incoerência). Não é hardware, vocabulário, criptografia nem arquitetura."
  },
  {
    id: "ia61", topic: "ia", difficulty: "Médio",
    question: "No aprendizado por reforço (reinforcement learning), o modelo (agente) aprende principalmente por meio de:",
    options: ["dados rotulados manualmente com a resposta correta para cada exemplo.", "tentativa e erro, recebendo recompensas ou penalidades conforme suas ações interagem com o ambiente.", "regras fixas definidas por especialistas, sem interação com o ambiente.", "agrupamento de dados semelhantes sem qualquer sinal de recompensa.", "consultas a um banco de dados relacional."],
    answer: 1,
    explanation: "No reinforcement learning, um agente age em um ambiente e recebe sinais de recompensa/penalidade, aprendendo uma política que maximiza a recompensa acumulada (ex.: robótica, jogos). Dados rotulados caracterizam aprendizado supervisionado; agrupamento sem rótulos é não supervisionado."
  },

  /* Suporte, Atendimento e LGPD */
  {
    id: "sp61", topic: "suporte", difficulty: "Médio",
    question: "No contexto da ITIL, o Catálogo de Serviços de TI tem como finalidade:",
    options: ["listar apenas os chamados já encerrados.", "relacionar os serviços de TI oferecidos, com informações como descrição, níveis de serviço e canais para solicitação.", "definir a folha de pagamento da equipe de TI.", "substituir o gerenciamento de incidentes.", "armazenar as senhas dos usuários com criptografia."],
    answer: 1,
    explanation: "O Catálogo de Serviços é a fonte única de informações sobre os serviços ativos da TI, descrevendo o que é oferecido, para quem, níveis acordados e como solicitar. Ele apoia o Service Desk e a gestão de portfólio; não substitui processos nem guarda senhas."
  },
  {
    id: "sp62", topic: "suporte", difficulty: "Médio",
    question: "A métrica FCR (First Contact Resolution) mede:",
    options: ["o tempo total de inatividade de um servidor.", "o percentual de chamados resolvidos já no primeiro contato, sem escalonamento ou retorno.", "a quantidade de mudanças aprovadas por mês.", "o número de usuários cadastrados no sistema.", "o custo médio de cada equipamento de rede."],
    answer: 1,
    explanation: "FCR (Resolução no Primeiro Contato) indica a proporção de chamados resolvidos no primeiro atendimento, sem precisar escalar para outro nível ou reabrir. É um indicador de eficiência do Service Desk."
  },
  {
    id: "sp63", topic: "suporte", difficulty: "Fácil",
    question: "Ao orientar um usuário por telefone ou chat para solucionar um problema técnico, uma boa prática é:",
    options: ["usar o máximo de siglas e termos técnicos para demonstrar conhecimento.", "explicar em linguagem simples e objetiva, confirmar o entendimento do usuário e registrar o procedimento e a solução no chamado.", "resolver tudo sem registrar nada no sistema.", "interromper o usuário sempre que ele fizer perguntas.", "encerrar o chamado antes de confirmar se o problema foi resolvido."],
    answer: 1,
    explanation: "A comunicação deve ser clara, cordial e sem jargões desnecessários, confirmando o entendimento e validando a solução com o usuário. Registrar o atendimento garante histórico, rastreabilidade e base de conhecimento."
  },
  {
    id: "sp64", topic: "suporte", difficulty: "Médio",
    question: "Segundo a LGPD, o consentimento do titular para o tratamento de dados pessoais deve:",
    options: ["ser livre, informado e inequívoco, com finalidade específica, podendo ser revogado a qualquer momento pelo titular.", "ser obtido de forma implícita por qualquer uso do site, sem informação.", "ser irrevogável após a primeira coleta.", "abranger todas as finalidades futuras sem necessidade de informar.", "ser dispensado em todas as atividades comerciais."],
    answer: 0,
    explanation: "O consentimento, quando for a base legal escolhida, deve ser fornecido por escrito ou por outro meio que demonstre manifestação livre, informada e inequívoca, para finalidades determinadas, e pode ser revogado a qualquer momento. Também existem outras bases legais que dispensam consentimento."
  },
  {
    id: "sp65", topic: "suporte", difficulty: "Médio",
    question: "Em caso de incidente de segurança que possa acarretar risco ou dano relevante aos titulares, a LGPD determina que o controlador:",
    options: ["mantenha o caso em sigilo absoluto, sem comunicar ninguém.", "comunique a ANPD e os titulares afetados em prazo razoável, com informações sobre a natureza dos dados, os riscos e as medidas adotadas.", "apague todos os registros do incidente para evitar exposição.", "comunique apenas aos acionistas da empresa.", "só comunique após decisão judicial."],
    answer: 1,
    explanation: "A LGPD (art. 48) prevê que o controlador comunique à ANPD e ao titular afetado a ocorrência de incidente de segurança que possa acarretar risco ou dano relevante, em prazo razoável, informando os dados envolvidos, os riscos e as medidas de mitigação, conforme regulamentação da ANPD."
  },
  /* ---------------- INFORMÁTICA — LOTE 3 (NÍVEL COPESE) ---------------- */
  {
    id: "hw68", topic: "hardware", difficulty: "Médio",
    question: "A memória ECC (Error-Correcting Code), comum em servidores e estações de trabalho, tem como principal finalidade:",
    options: ["aumentar a capacidade de armazenamento permanente do computador.", "detectar e corrigir automaticamente erros de bit nos dados armazenados na memória, aumentando a confiabilidade.", "substituir a memória cache do processador em tarefas gráficas.", "impedir que o computador utilize memória virtual no disco.", "criptografar os dados da RAM com chave de 256 bits."],
    answer: 1,
    explanation: "A memória ECC utiliza código de correção de erros para detectar e corrigir erros de bit (sobretudo single-bit errors), sendo empregada em servidores e workstations para maior integridade e confiabilidade dos dados. Ela não substitui cache nem criptografa a RAM."
  },
  {
    id: "hw69", topic: "hardware", difficulty: "Médio",
    question: "Em um servidor com três discos rígidos de 1 TB configurados em RAID 5, qual é a capacidade útil aproximada e qual falha o arranjo tolera?",
    options: ["1 TB úteis e tolera a falha de dois discos.", "2 TB úteis e tolera a falha de um disco.", "3 TB úteis e tolera a falha de um disco.", "2 TB úteis e tolera a falha de dois discos.", "3 TB úteis e não tolera falha de disco."],
    answer: 1,
    explanation: "No RAID 5, a paridade é distribuída entre os discos e ocupa o equivalente à capacidade de um deles. Com três discos de 1 TB, sobram (n − 1) × 1 TB = 2 TB úteis, e o arranjo tolera a falha de apenas um disco por vez, mantendo acessibilidade."
  },
  {
    id: "hw70", topic: "hardware", difficulty: "Fácil",
    question: "Durante a manutenção, o técnico liga um computador e percebe cheiro de queimado e fumaça saindo da fonte de alimentação. Qual é a conduta mais adequada?",
    options: ["Manter o computador ligado para testar se o componente se recupera.", "Desligar o computador da tomada imediatamente, evitar reutilizar a fonte e substituí-la por outra em boas condições, verificando possíveis curtos.", "Apenas trocar o fusível da tomada e religar o equipamento.", "Aplicar álcool no interior da fonte ainda energizada.", "Ignorar o fato se o sistema operacional continuar funcionando."],
    answer: 1,
    explanation: "Cheiro de queimado e fumaça indicam falha grave, com risco de incêndio e de danos a outros componentes. Deve-se cortar a energia, não reutilizar a fonte suspeita e substituí-la por uma unidade adequada, verificando curtos-circuitos antes de religar o sistema."
  },
  {
    id: "hw71", topic: "hardware", difficulty: "Fácil",
    question: "Qual é a função principal de um nobreak (UPS) em uma estação de trabalho?",
    options: ["Resfriar o processador em substituição ao cooler.", "Fornecer energia elétrica ininterrupta por tempo limitado durante quedas de energia e proteger o equipamento contra variações da rede.", "Aumentar a capacidade da memória RAM.", "Funcionar como backup automático dos arquivos em nuvem.", "Converter energia mecânica em energia elétrica sem uso de baterias."],
    answer: 1,
    explanation: "O nobreak (UPS — Uninterruptible Power Supply) usa baterias e circuitos de condicionamento para fornecer energia temporária em caso de queda e reduzir danos por surtos e variações da rede, permitindo salvar o trabalho e desligar o equipamento com segurança."
  },
  {
    id: "hw72", topic: "hardware", difficulty: "Fácil",
    question: "Em relação à placa de vídeo (GPU), é correto afirmar que:",
    options: ["não possui memória própria, utilizando exclusivamente a memória do processador.", "é responsável por processar e gerar as imagens exibidas no monitor, podendo executar cálculos paralelos em placas dedicadas.", "substitui a fonte de alimentação no fornecimento de energia ao monitor.", "só existe em servidores, pois computadores pessoais usam apenas vídeo integrado.", "controla exclusivamente a inicialização do sistema operacional."],
    answer: 1,
    explanation: "A GPU processa gráficos e gera o sinal de vídeo; placas dedicadas possuem memória própria (VRAM) e podem realizar processamento paralelo para jogos, edição e computação gráfica/IA. Opções integradas compartilham a memória RAM do sistema."
  },
  {
    id: "hw73", topic: "hardware", difficulty: "Médio",
    question: "Um módulo de memória RAM apresenta mau contato. Qual procedimento é adequado para limpar os contatos dourados antes de testá-lo novamente?",
    options: ["Lixar os contatos com lixa grossa para retirar a camada dourada.", "Lavar o módulo em água corrente e recolocá-lo úmido.", "Passar álcool isopropílico com pano macio ou borracha limpa suavemente, deixando secar antes da instalação.", "Aplicar óleo lubrificante para melhorar a condução.", "Aquecer os contatos com maçarico."],
    answer: 2,
    explanation: "Álcool isopropílico ou borracha macia remove oxidação leve sem danificar o acabamento dourado; o módulo deve secar totalmente antes da instalação. Lixas, água, óleo e calor danificam os contatos e podem causar curto."
  },
  {
    id: "so67", topic: "so", difficulty: "Médio",
    question: "No Linux, qual comando é utilizado para criar uma conta de usuário diretamente pelo terminal, sem modo interativo?",
    options: ["useradd", "passwd", "addgroup", "chmod", "mount"],
    answer: 0,
    explanation: "useradd cria a conta de usuário em nível de sistema (com opções como -m, -s e -G), sendo comum em scripts; adduser é a interface interativa em Debian/Ubuntu; passwd define a senha; chmod altera permissões; mount monta sistemas de arquivos."
  },
  {
    id: "so68", topic: "so", difficulty: "Médio",
    question: "No Linux com systemd, qual comando consulta os registros (logs) gerenciados pelo journal, permitindo filtrar por serviço e período?",
    options: ["dmesg", "journalctl", "crontab", "systemctl list-units", "fdisk"],
    answer: 1,
    explanation: "journalctl consulta o journal do systemd (com filtros como -u serviço, --since e --until); dmesg exibe o buffer de mensagens do kernel; crontab agenda tarefas; systemctl list-units lista unidades; fdisk gerencia partições."
  },
  {
    id: "so69", topic: "so", difficulty: "Médio",
    question: "No Windows, o comando sfc /scannow, executado em prompt de comando com privilégios administrativos, tem como finalidade:",
    options: ["formatar o disco em que o sistema está instalado.", "verificar e reparar arquivos de sistema protegidos que estejam corrompidos.", "atualizar os drivers de vídeo automaticamente.", "exibir a tabela de particionamento do disco.", "criar um novo usuário administrador."],
    answer: 1,
    explanation: "sfc (System File Checker) verifica a integridade dos arquivos de sistema protegidos e tenta repará-los usando o cache do sistema; exige privilégios administrativos. Para a imagem do sistema usa-se DISM; chkdsk verifica o disco."
  },
  {
    id: "so70", topic: "so", difficulty: "Fácil",
    question: "No Windows PowerShell, qual comando lista os arquivos e pastas de um diretório, sendo equivalente a dir ou ls?",
    options: ["Get-Content", "Set-Location", "Get-ChildItem", "Remove-Item", "Start-Process"],
    answer: 2,
    explanation: "Get-ChildItem lista itens de um diretório (aliases dir, ls e gci). Get-Content lê conteúdo de arquivo; Set-Location muda de diretório (cd); Remove-Item exclui itens; Start-Process inicia um processo."
  },
  {
    id: "so71", topic: "so", difficulty: "Fácil",
    question: "Qual sistema de arquivos é adequado para pendrives e cartões SD comuns, pois é compatível com Windows, Linux e macOS e não possui o limite de 4 GB por arquivo do FAT32?",
    options: ["NTFS", "ext4", "exFAT", "HFS+", "ISO 9660"],
    answer: 2,
    explanation: "O exFAT foi projetado para mídias removíveis: suporta arquivos/hospedeiros grandes e é lido/escrito por Windows e macOS (com suporte no Linux), sem o limite de 4 GB do FAT32. NTFS tem escrita limitada no macOS por padrão; ext4 e HFS+ são nativos de Linux e macOS, respectivamente."
  },
  {
    id: "so72", topic: "so", difficulty: "Médio",
    question: "No funcionamento de um sistema operacional, quando um dispositivo periférico precisa informar à CPU que concluiu uma operação ou requer atenção, ele normalmente aciona:",
    options: ["uma página de memória virtual.", "uma interrupção (IRQ), desviando temporariamente o processador para o tratador adequado.", "o bloco de inicialização (boot sector) do disco.", "a tabela de partições do disco.", "um arquivo temporário no diretório raiz."],
    answer: 1,
    explanation: "Dispositivos sinalizam eventos por interrupções (IRQ/linhas de interrupção), fazendo a CPU suspender o fluxo atual e executar a rotina de tratamento (ISR) correspondente, o que evita espera ativa (polling)."
  },
  {
    id: "rd70", topic: "redes", difficulty: "Fácil",
    question: "Por que o Telnet é considerado inseguro para administração remota de servidores?",
    options: ["Porque só funciona em redes wireless.", "Porque transmite os dados, inclusive usuário e senha, em texto puro, sem criptografia.", "Porque exige IPv6 obrigatoriamente.", "Porque não permite linha de comando.", "Porque utiliza apenas a porta 80."],
    answer: 1,
    explanation: "O Telnet (porta 23) transmite a sessão em texto claro, permitindo captura de credenciais por sniffers. Para acesso remoto seguro por linha de comando usa-se SSH (porta 22), que oferece criptografia e autenticação."
  },
  {
    id: "rd71", topic: "redes", difficulty: "Médio",
    question: "Ao não conseguir contato com o servidor DHCP, um computador Windows pode atribuir-se automaticamente um endereço no intervalo 169.254.0.0/16, conhecido como APIPA. Esse cenário indica:",
    options: ["que o computador recebeu um IP público válido pelo DHCP.", "falha na obtenção de configuração de rede pelo DHCP, permitindo comunicação apenas com outros hosts na mesma faixa APIPA e normalmente sem acesso à internet/gateway.", "que a placa de rede está configurada exclusivamente com IPv6.", "que o DNS está resolvendo os nomes corretamente.", "que o firewall está bloqueando apenas a porta 22."],
    answer: 1,
    explanation: "O APIPA (Automatic Private IP Addressing) é um recurso de fallback com endereços link-local 169.254.x.x e máscara /16 quando o cliente não obtém resposta do DHCP; não fornece gateway/DNS, limitando a comunicação local até que o DHCP funcione."
  },
  {
    id: "rd72", topic: "redes", difficulty: "Médio",
    question: "O padrão Power over Ethernet (PoE) permite que:",
    options: ["a energia elétrica e os dados sejam transmitidos pelo mesmo cabo Ethernet, alimentando dispositivos como câmeras IP, APs e telefones IP.", "a energia elétrica seja transmitida por fibra óptica.", "os dados viajem apenas sem fio em redes industriais.", "o cabo coaxial seja usado em redes Gigabit.", "a energia do nobreak seja fornecida apenas via porta USB."],
    answer: 0,
    explanation: "PoE injeta energia contínua em pares do cabo Ethernet junto com os dados, simplificando a instalação de dispositivos de baixo consumo (telefones IP, câmeras, access points) sem tomadas individuais, respeitando limites de potência por porta."
  },
  {
    id: "rd73", topic: "redes", difficulty: "Médio",
    question: "No modelo TCP/IP, a camada de Aplicação corresponde, em relação ao modelo OSI, às camadas de:",
    options: ["Física e Enlace de Dados.", "Rede e Transporte.", "Aplicação, Apresentação e Sessão.", "Transporte e Sessão.", "Enlace de Dados e Rede."],
    answer: 2,
    explanation: "O modelo TCP/IP agrega as camadas superiores do OSI (Aplicação, Apresentação e Sessão) em uma única camada de Aplicação; Rede corresponde a Rede do OSI, Transporte a Transporte e Acesso à Rede agrega Enlace e Física."
  },
  {
    id: "rd74", topic: "redes", difficulty: "Fácil",
    question: "No Windows, qual comando rastreia o caminho (saltos) até um destino e exibe o tempo de resposta de cada roteador, equivalente ao traceroute do Linux?",
    options: ["ping", "tracert", "ipconfig /flushdns", "netstat -a", "route print"],
    answer: 1,
    explanation: "tracert (Windows) e traceroute (Linux/macOS) enviam pacotes com TTL crescente e mostram cada roteador do caminho e os tempos de ida/volta. ping testa alcançabilidade; ipconfig /flushdns limpa o cache DNS; netstat mostra conexões; route print exibe rotas."
  },
  {
    id: "rd75", topic: "redes", difficulty: "Fácil",
    question: "Qual utilitário de linha de comando é usado para consultar registros DNS e descobrir, por exemplo, qual endereço IP corresponde a um nome de domínio?",
    options: ["nslookup", "chkdsk", "arp -a", "scp", "shutdown"],
    answer: 0,
    explanation: "nslookup consulta o servidor DNS (o equivalente mais completo no Linux é dig). chkdsk verifica disco; arp -a mostra a tabela ARP; scp copia arquivos via SSH; shutdown encerra o sistema."
  },
  {
    id: "ae66", topic: "escritorio", difficulty: "Médio",
    question: "No Microsoft Excel, qual função retorna o valor central de um conjunto de números ordenados, valor que separa a metade inferior da metade superior, diferentemente da média?",
    options: ["MÉDIA", "MED", "MODO", "CONT.NÚM", "SOMA"],
    answer: 1,
    explanation: "MED (MEDIAN) retorna a mediana; MÉDIA retorna a média aritmética; MODO retorna o valor mais frequente; CONT.NÚM conta células numéricas; SOMA soma valores. A mediana é menos afetada por valores extremos."
  },
  {
    id: "ae67", topic: "escritorio", difficulty: "Médio",
    question: "No Microsoft Excel, a função SEERRO(expressão; valor_se_erro) é utilizada para:",
    options: ["arredondar números com casas decimais.", "retornar um valor alternativo quando a expressão avaliada resulta em algum erro, como #DIV/0! ou #N/D.", "contar células que atendem a um critério.", "substituir textos em uma planilha.", "criar uma lista suspensa de valores."],
    answer: 1,
    explanation: "SEERRO (IFERROR) avalia a expressão e, se ocorrer erro, devolve valor_se_erro; caso contrário, devolve o resultado da expressão. É diferente de SEERRO.PESQUISA (IFNA), que trata apenas #N/D, e de ÉERRO, que retorna VERDADEIRO/FALSO."
  },
  {
    id: "ae68", topic: "escritorio", difficulty: "Médio",
    question: "No Microsoft Excel, para restringir o que pode ser digitado em uma célula a uma lista predefinida de opções, qual recurso deve ser configurado?",
    options: ["Formatação Condicional", "Validação de Dados (Dados > Validação de Dados > Lista)", "Tabela Dinâmica", "Congelar Painéis", "Comentário de Célula"],
    answer: 1,
    explanation: "Validação de Dados, com critério Permitir: Lista, restringe os valores aceitos e pode exibir mensagem de entrada/alerta de erro. Formatação Condicional apenas altera aparência; Tabela Dinâmica resume dados; Congelar Painéis fixa linhas/colunas."
  },
  {
    id: "ae69", topic: "escritorio", difficulty: "Médio",
    question: "No Microsoft Word, para que a primeira linha de uma tabela se repita automaticamente no topo de cada página, deve-se:",
    options: ["selecionar a linha e aplicar o comando Repetir Linhas de Título, no grupo Dados de Layout da Tabela.", "inserir quebras de página manuais antes de todas as linhas.", "transformar a tabela em imagem.", "alterar a fonte da primeira linha para negrito.", "salvar o documento como PDF."],
    answer: 0,
    explanation: "Com o cursor na primeira linha (ou linhas de cabeçalho selecionadas), o comando Repetir Linhas de Título (Layout da Tabela > Dados) faz o cabeçalho aparecer no topo de cada página em que a tabela continuar."
  },
  {
    id: "ae70", topic: "escritorio", difficulty: "Fácil",
    question: "No Microsoft PowerPoint e no Word, o recurso SmartArt serve para:",
    options: ["criptografar o documento com senha.", "criar representações visuais como fluxogramas, organogramas e diagramas de ciclo a partir de listas de texto.", "substituir planilhas de cálculo do Excel.", "revisar a ortografia automaticamente.", "compactar imagens inseridas no arquivo."],
    answer: 1,
    explanation: "SmartArt gera diagramas editáveis (hierarquia/organograma, processo, ciclo, lista, relação) a partir de marcadores de texto, facilitando a comunicação visual em apresentações e documentos."
  },
  {
    id: "ae71", topic: "escritorio", difficulty: "Médio",
    question: "No Microsoft Excel, ao copiar dados de uma planilha e usar a opção Transpor na Colar Especial, o resultado será:",
    options: ["a multiplicação de cada célula por um valor constante.", "a inversão da orientação dos dados, transformando linhas em colunas e colunas em linhas.", "a exclusão das fórmulas da seleção.", "a conversão automática de números em texto.", "a aplicação de filtros avançados."],
    answer: 1,
    explanation: "Transpor (Colar Especial > Transpor) inverte linhas e colunas da matriz copiada. É útil para reorganizar tabelas; deve-se atentar a referências de fórmulas que podem ser ajustadas na cópia."
  },
  {
    id: "in63", topic: "internet", difficulty: "Médio",
    question: "Sobre extensões (complementos) de navegadores, é correto afirmar que:",
    options: ["são programas nativos do sistema operacional e não podem acessar dados do navegador.", "adicionam funcionalidades ao navegador e, por isso, devem ser instaladas apenas de fontes confiáveis, pois podem acessar dados de navegação.", "substituem o firewall do sistema.", "só existem em navegadores de código aberto.", "impedem todos os ataques de phishing automaticamente."],
    answer: 1,
    explanation: "Extensões ampliam recursos (bloqueadores, gerenciadores de senha etc.), mas podem requisitar permissões amplas sobre abas, histórico e conteúdo de páginas. Instale apenas de repositórios oficiais, revise permissões e remova as desnecessárias."
  },
  {
    id: "in64", topic: "internet", difficulty: "Médio",
    question: "Em uma conexão HTTPS, o certificado digital do site é emitido por uma Autoridade Certificadora (CA) e tem como função principal:",
    options: ["garantir a velocidade máxima da conexão.", "autenticar a identidade do servidor e fornecer a chave pública usada no estabelecimento do canal criptografado.", "armazenar os cookies do usuário no servidor.", "bloquear anúncios exibidos na página.", "substituir o DNS na resolução de nomes."],
    answer: 1,
    explanation: "O certificado vinculado ao domínio atesta a identidade do servidor perante a CA e contém sua chave pública, permitindo validar a identidade e negociar a sessão TLS (criptografia e integridade). Ele não acelera a conexão nem substitui o DNS."
  },
  {
    id: "in65", topic: "internet", difficulty: "Fácil",
    question: "Qual é a diferença básica entre utilizar um webmail e um cliente de e-mail instalado no computador?",
    options: ["O webmail só funciona com protocolo SMTP, e o cliente só com IMAP.", "O webmail é acessado pelo navegador diretamente no servidor; o cliente de e-mail é um programa instalado que acessa a conta via protocolos como IMAP, POP3 e SMTP.", "O cliente de e-mail dispensa senha e autenticação.", "O webmail não permite enviar mensagens.", "O cliente de e-mail não consegue visualizar anexos."],
    answer: 1,
    explanation: "O webmail roda no próprio servidor e é usado pelo navegador. O cliente de e-mail (Outlook, Thunderbird etc.) é instalado no dispositivo e sincroniza/envia mensagens usando IMAP/POP3 (recebimento) e SMTP (envio), exigindo autenticação."
  },
  {
    id: "in66", topic: "internet", difficulty: "Médio",
    question: "No modelo de computação em nuvem PaaS (Platform as a Service), o provedor oferece:",
    options: ["apenas infraestrutura virtualizada, cabendo ao cliente administrar o sistema operacional.", "uma plataforma gerenciada para desenvolvimento e implantação de aplicações, incluindo sistema operacional, runtime e serviços intermediários, sem exigir administração da infraestrutura.", "apenas aplicativos prontos para uso dos usuários finais.", "somente armazenamento de arquivos na nuvem.", "uma rede física dedicada sem qualquer software gerenciado."],
    answer: 1,
    explanation: "Em PaaS, o provedor gerencia infraestrutura, sistema operacional/runtime e serviços (ex.: Heroku, Azure App Service); o cliente concentra-se no código e na configuração da aplicação. Infraestrutura bruta é IaaS; aplicativos prontos são SaaS."
  },
  {
    id: "in67", topic: "internet", difficulty: "Médio",
    question: "O que caracteriza o spear phishing?",
    options: ["envio indiscriminado de mensagens iguais para milhões de endereços, sem personalização.", "ataque de phishing direcionado a indivíduos ou organizações específicas, geralmente personalizado com informações reais da vítima para tornar a mensagem convincente.", "uma falha exclusiva da camada física da rede.", "uma técnica de backup incremental.", "um tipo de spam que oferece apenas propagandas legítimas."],
    answer: 1,
    explanation: "Spear phishing é phishing direcionado: o atacante coleta dados do alvo (cargo, contatos, projetos) e elabora mensagem personalizada, aumentando a chance de sucesso; pode anteceder fraude de identidade executiva (BEC) e deve ser tratado com verificação por outro canal."
  },
  {
    id: "sg68", topic: "seguranca", difficulty: "Médio",
    question: "O ataque do tipo Man-in-the-Middle (MitM) ocorre quando:",
    options: ["o atacante intercepta e pode ler ou alterar a comunicação entre duas partes que acreditam estar falando diretamente.", "o atacante destrói fisicamente o servidor.", "o computador é desligado por falta de energia.", "o usuário esquece a senha e pede redefinição.", "o backup é armazenado em local remoto."],
    answer: 0,
    explanation: "No MitM (homem no meio), o atacante se posiciona entre cliente e servidor (ex.: Wi-Fi falso, ARP spoofing, proxy malicioso) para interceptar ou modificar o tráfego. TLS/HTTPS, VPN e validação de certificados mitigam o risco."
  },
  {
    id: "sg69", topic: "seguranca", difficulty: "Médio",
    question: "O que é um rootkit?",
    options: ["Um tipo de backup automático do sistema.", "Um software malicioso projetado para se ocultar no sistema, muitas vezes com privilégios elevados, mantendo acesso não autorizado e escondendo suas atividades.", "Um protocolo de e-mail seguro.", "Um componente físico da fonte de alimentação.", "Uma técnica de compactação de pacotes na rede."],
    answer: 1,
    explanation: "Rootkits modificam o sistema (kernel, bibliotecas, ferramentas de diagnóstico) para esconder processos, arquivos e conexões do atacante e preservar acesso privilegiado. A detecção é difícil e a remediação costuma exigir varredura confiável ou reinstalação."
  },
  {
    id: "sg70", topic: "seguranca", difficulty: "Médio",
    question: "Qual é a diferença entre criptografia e esteganografia?",
    options: ["A criptografia esconde a existência da mensagem, enquanto a esteganografia apenas a torna ilegível.", "A criptografia transforma o conteúdo em algo ilegível sem a chave, enquanto a esteganografia oculta a existência da mensagem dentro de outro arquivo ou meio.", "Ambas significam exatamente a mesma coisa.", "A esteganografia substitui o firewall.", "A criptografia é usada apenas em backups e a esteganografia apenas em e-mails."],
    answer: 1,
    explanation: "Criptografia protege o sigilo do conteúdo (cifra os dados); esteganografia esconde a própria presença da mensagem (ex.: dentro de uma imagem ou áudio). As técnicas são complementares e podem ser combinadas."
  },
  {
    id: "sg71", topic: "seguranca", difficulty: "Fácil",
    question: "Sobre o backup completo (full), é correto afirmar que:",
    options: ["copia apenas os arquivos alterados desde o último backup.", "copia todos os dados selecionados, servindo de base para backups incrementais ou diferenciais, embora consuma mais tempo e espaço.", "nunca permite restauração completa.", "é sinônimo de backup diferencial.", "só pode ser armazenado em fita magnética."],
    answer: 1,
    explanation: "O backup completo copia todos os dados selecionados. Incremental copia alterações desde o último backup (de qualquer tipo) e diferencial desde o último completo; por isso o full consome mais recursos, mas torna a restauração mais simples e independente."
  },
  {
    id: "sg72", topic: "seguranca", difficulty: "Médio",
    question: "O que é um teste de invasão (pentest)?",
    options: ["Um ataque criminoso realizado sem autorização para roubar dados.", "Uma avaliação autorizada de segurança que simula ataques para identificar vulnerabilidades e falhas antes que sejam exploradas.", "Um tipo de antivírus gratuito.", "Um backup criptografado armazenado fora da empresa.", "Uma política de senhas fortes aplicada aos usuários."],
    answer: 1,
    explanation: "Pentest é um teste de segurança planejado, com escopo, contrato e autorização por escrito, que simula técnicas de ataque para identificar e reportar vulnerabilidades. Sem autorização, a atividade pode configurar crime."
  },
  {
    id: "sg73", topic: "seguranca", difficulty: "Médio",
    question: "O conceito de privacidade desde a concepção (Privacy by Design), adotado em normas de proteção de dados e pela LGPD, significa que:",
    options: ["a proteção de dados deve ser incorporada desde a fase de planejamento e desenvolvimento de sistemas e processos.", "a privacidade deve ser tratada somente após a ocorrência de um vazamento.", "os dados pessoais podem ser coletados sem finalidade definida.", "somente o setor jurídico pode decidir sobre segurança da informação.", "a privacidade impede qualquer utilização de tecnologia."],
    answer: 0,
    explanation: "Privacy by Design (e privacy by default) determina que medidas de proteção de dados sejam concebidas desde o início de sistemas, produtos e processos, com minimização, finalidade e segurança; é refletido nos princípios da LGPD (art. 6º) e nas obrigações de segurança."
  },
  {
    id: "bd69", topic: "bd-prog", difficulty: "Médio",
    question: "Em SQL, qual junção retorna todas as linhas da tabela da esquerda e as linhas correspondentes da tabela da direita, preenchendo com NULL quando não há correspondência?",
    options: ["INNER JOIN", "LEFT JOIN (LEFT OUTER JOIN)", "RIGHT JOIN", "FULL JOIN", "CROSS JOIN"],
    answer: 1,
    explanation: "LEFT JOIN mantém todas as linhas da tabela à esquerda e preenche as colunas da direita com NULL se não houver correspondência. INNER só retorna correspondências; RIGHT mantém a direita; FULL mantém ambos; CROSS produz o produto cartesiano."
  },
  {
    id: "bd70", topic: "bd-prog", difficulty: "Médio",
    question: "Em SQL, qual comando é utilizado para criar um índice em uma coluna de uma tabela, com o objetivo de acelerar consultas?",
    options: ["CREATE TABLE", "CREATE INDEX", "CREATE VIEW", "ALTER TABLE ... DROP COLUMN", "GRANT"],
    answer: 1,
    explanation: "CREATE INDEX cria uma estrutura auxiliar de busca ordenada em uma ou mais colunas, acelerando SELECTs/filtros e junções ao custo de espaço adicional e maior trabalho de escrita (INSERT/UPDATE/DELETE)."
  },
  {
    id: "bd71", topic: "bd-prog", difficulty: "Médio",
    question: "Na modelagem relacional, uma chave candidata é:",
    options: ["qualquer coluna que aceite valores nulos e repetidos.", "um atributo ou conjunto de atributos que identifica unicamente cada registro e pode ser escolhida como chave primária; as não escolhidas tornam-se chaves alternativas.", "uma chave estrangeira que referencia outra tabela.", "um índice criado automaticamente pelo sistema.", "um campo calculado usado apenas em relatórios."],
    answer: 1,
    explanation: "Chave candidata é todo conjunto mínimo de atributos com unicidade e não nulos suficientes para identificar cada tupla. A escolhida como identificador principal é a chave primária; as demais são chaves alternativas. Chave estrangeira é outra coisa: referencia chave de outra (ou mesma) tabela."
  },
  {
    id: "bd72", topic: "bd-prog", difficulty: "Fácil",
    question: "Em programação, uma estrutura de dados do tipo vetor (array) caracteriza-se por:",
    options: ["armazenar elementos de tipos diferentes em posições não indexadas.", "armazenar uma coleção de elementos geralmente do mesmo tipo em posições contíguas, acessadas por índice.", "utilizar apontadores encadeados em nós alocados dinamicamente como única forma de acesso.", "não permitir iteração sobre seus elementos.", "ser sempre imutável e não permitir escrita."],
    answer: 1,
    explanation: "Um array aloca N posições contíguas de um tipo (ou de um mesmo tipo) e permite acesso direto por índice (O(1)). Ponteiros encadeados em nós dinâmicos descrevem listas ligadas; em linguagens com tipos dinâmicos, arrays podem ser heterogêneos, mas o conceito clássico é homogêneo e indexado."
  },
  {
    id: "bd73", topic: "bd-prog", difficulty: "Médio",
    question: "Algoritmos de ordenação eficientes, como merge sort e quicksort em seu caso médio, possuem complexidade de tempo da ordem de:",
    options: ["O(1)", "O(log n)", "O(n)", "O(n log n)", "O(n²) sempre"],
    answer: 3,
    explanation: "Merge sort é O(n log n) em todos os casos; quicksort é O(n log n) no caso médio/melhor e O(n²) no pior caso (dependendo do pivô). Algoritmos simples como bubble/selection/insertion sort são O(n²)."
  },
  {
    id: "ia62", topic: "ia", difficulty: "Médio",
    question: "O aprendizado semi-supervisionado é caracterizado por:",
    options: ["utilizar apenas dados rotulados em grande quantidade.", "utilizar apenas dados sem qualquer rótulo.", "combinar uma quantidade reduzida de dados rotulados com um volume maior de dados não rotulados.", "descartar os dados não rotulados durante o treinamento.", "funcionar sem qualquer conjunto de dados."],
    answer: 2,
    explanation: "O aprendizado semi-supervisionado usa poucos exemplos rotulados (caros/lentos de obter) e muitos exemplos não rotulados para melhorar a generalização, aproveitando a estrutura dos dados. Supervisionado usa só rotulados; não supervisionado, só não rotulados."
  },
  {
    id: "ia63", topic: "ia", difficulty: "Médio",
    question: "O ajuste fino (fine-tuning) de um modelo de IA generativa consiste em:",
    options: ["treinar o modelo do zero com um conjunto totalmente novo e sem base prévia.", "adaptar um modelo já pré-treinado por meio de treinamento adicional com dados específicos de um domínio ou tarefa.", "aumentar apenas o tamanho da tela do dispositivo.", "substituir o modelo por regras manuais codificadas.", "apagar o modelo original e criar um banco de dados."],
    answer: 1,
    explanation: "Fine-tuning parte de um modelo pré-treinado (base) e continua o treinamento com dados rotulados/específicos para adequá-lo a uma tarefa ou domínio, geralmente com menos custo que treinar do zero. Pode usar técnicas como LoRA para ajustar poucos parâmetros."
  },
  {
    id: "ia64", topic: "ia", difficulty: "Médio",
    question: "Em grandes modelos de linguagem (LLMs), a janela de contexto refere-se:",
    options: ["ao tamanho máximo de tokens (entrada e saída) que o modelo consegue considerar em uma interação.", "ao espaço de armazenamento dos dados de treinamento.", "ao número máximo de usuários simultâneos.", "à interface gráfica do aplicativo.", "ao tempo de vida da bateria do servidor."],
    answer: 0,
    explanation: "A janela de contexto é o limite de tokens que o modelo pode processar/considerar de uma vez (prompt + histórico + resposta). Prompts maiores que o limite precisam ser resumidos, truncados ou recuperados em partes (RAG)."
  },
  {
    id: "ia65", topic: "ia", difficulty: "Fácil",
    question: "Em processamento de linguagem natural (PLN), a análise de sentimento tem como objetivo:",
    options: ["traduzir textos automaticamente para outros idiomas.", "identificar e classificar a opinião ou emoção expressa em um texto, como positiva, negativa ou neutra.", "extrair apenas números de uma imagem.", "resumir a gramática normativa de um idioma.", "criptografar mensagens de texto."],
    answer: 1,
    explanation: "Análise de sentimento é uma tarefa de PLN que classifica a polaridade/emoção de textos (avaliações, redes sociais, atendimento), podendo ser por regras/lexicons ou modelos de machine learning. Tradução e resumo são outras tarefas."
  },
  {
    id: "ia66", topic: "ia", difficulty: "Médio",
    question: "O conceito de human-in-the-loop na adoção de sistemas de IA significa:",
    options: ["remover totalmente a participação humana de qualquer decisão automatizada.", "substituir o modelo por trabalho manual em todas as tarefas.", "manter a supervisão ou revisão humana em pontos críticos do processo decisório ou das saídas do modelo, especialmente em contextos sensíveis.", "usar o modelo apenas para tarefas de digitação.", "proibir qualquer uso de automação."],
    answer: 2,
    explanation: "Human-in-the-loop prevê revisão, aprovação ou intervenção humana onde erros do modelo possam causar dano relevante (saúde, crédito, direito), além de feedback para melhoria contínua. Não elimina o modelo nem a automação."
  },
  {
    id: "sp66", topic: "suporte", difficulty: "Médio",
    question: "No gerenciamento de mudanças do ITIL, uma mudança padrão (standard change) é aquela que:",
    options: ["apresenta alto risco e exige aprovação individual do CAB a cada ocorrência.", "é pré-aprovada, de baixo risco e executada conforme procedimento documentado, sem necessidade de avaliação individual a cada vez.", "não precisa ser registrada em nenhum sistema.", "só pode ser realizada após uma falha grave.", "é sinônimo de mudança emergencial não planejada."],
    answer: 1,
    explanation: "Mudança padrão é pré-autorizada por ser repetitiva e de baixo risco, seguindo procedimento documentado (ex.: redefinir senha, instalar aplicativo aprovado). Mudanças normais exigem avaliação/autorização (CAB); emergenciais têm fluxo acelerado, mas ainda requerem registro."
  },
  {
    id: "sp67", topic: "suporte", difficulty: "Médio",
    question: "No ITIL, qual é o papel do CAB (Change Advisory Board) no gerenciamento de mudanças?",
    options: ["Atender diretamente os usuários no primeiro nível do service desk.", "Monitorar a disponibilidade da rede elétrica.", "Avaliar e recomendar a aprovação de mudanças, analisando riscos, impacto e viabilidade.", "Desenvolver o código-fonte dos sistemas da organização.", "Realizar apenas o backup dos bancos de dados."],
    answer: 2,
    explanation: "O CAB é um comitê consultivo formado por representantes das áreas envolvidas que avalia mudanças propostas, seus riscos, impactos e planos de implantação/rollback, recomendando aprovação ou não à autoridade de mudança."
  },
  {
    id: "sp68", topic: "suporte", difficulty: "Médio",
    question: "No atendimento de suporte, a triagem de chamados consiste em:",
    options: ["encerrar os chamados mais antigos sem análise.", "classificar e priorizar as solicitações conforme categoria, impacto e urgência, encaminhando-as ao nível de suporte adequado.", "cadastrar usuários apenas quando o sistema falha.", "substituir o registro formal dos atendimentos.", "encaminhar todos os chamados diretamente ao nível três."],
    answer: 1,
    explanation: "A triagem (classificação inicial) identifica o tipo do chamado, o impacto e a urgência (prioridade), verifica se há solução conhecida e encaminha ao grupo/nível adequado, garantindo tempo de resposta e escalonamento corretos."
  },
  {
    id: "sp69", topic: "suporte", difficulty: "Médio",
    question: "Qual é a diferença entre anonimização e pseudonimização de dados pessoais?",
    options: ["São exatamente o mesmo conceito.", "Na anonimização, perde-se irreversivelmente a possibilidade de associar o dado ao titular; na pseudonimização, essa associação ainda é possível mediante informações adicionais mantidas separadamente, continuando a ser dado pessoal.", "A pseudonimização apaga definitivamente os dados e a anonimização mantém os identificadores.", "A anonimização só vale para dados sensíveis e a pseudonimização para dados públicos.", "A pseudonimização só pode ser feita por meio de criptografia simétrica."],
    answer: 1,
    explanation: "A LGPD define anonimização como perda irreversível da possibilidade de associação ao titular (dado anonimizado não é dado pessoal). Na pseudonimização, identificadores são substituídos, mas a reversão ainda é possível com informação adicional guardada à parte, então o dado permanece pessoal."
  },
  {
    id: "sp70", topic: "suporte", difficulty: "Médio",
    question: "Antes de descartar ou doar computadores e mídias de armazenamento que contêm dados da organização, qual conduta está de acordo com boas práticas de segurança e com a LGPD?",
    options: ["Apagar apenas os atalhos da área de trabalho e a lixeira.", "Realizar a sanitização segura dos dados (como sobrescrita/criptografia seguida de descarte adequado ou destruição física das mídias) antes de se desfazer do equipamento.", "Formatar rapidamente e manter o disco na mesma máquina sem qualquer outro cuidado.", "Deixar os dados armazenados para eventual consulta futura.", "Vender o equipamento sem qualquer procedimento, pois os arquivos apagados da lixeira são irrecuperáveis."],
    answer: 1,
    explanation: "O descarte deve prevenir recuperação indevida de dados: usar sanitização conforme o tipo de mídia (em HDDs, sobrescrita; em SSDs, criptografia prévia/destruição física ou recursos do fabricante) e registrar o processo, respeitando a política de segurança e os princípios da LGPD."
  }
];

export const FLASHCARDS = [
  /* Hardware */
  { id: "f-hw1", topic: "hardware", front: "Qual a função da CPU?", back: "Executar instruções e realizar operações aritméticas e lógicas. É o processador do computador." },
  { id: "f-hw2", topic: "hardware", front: "Por que a RAM é volátil?", back: "Porque perde todo o conteúdo quando o computador é desligado ou reiniciado." },
  { id: "f-hw3", topic: "hardware", front: "SSD x HD: principal diferença?", back: "SSD usa memória flash, sem partes móveis, sendo mais rápido e resistente. HD usa discos magnéticos giratórios." },
  { id: "f-hw4", topic: "hardware", front: "O que faz a fonte de alimentação?", back: "Converte corrente alternada (AC) da tomada em corrente contínua (DC) para os componentes." },
  { id: "f-hw5", topic: "hardware", front: "O que é manutenção preventiva?", back: "Conjunto de ações periódicas (limpeza, verificação de temperatura, atualizações) para evitar falhas." },
  { id: "f-hw6", topic: "hardware", front: "O que é POST?", back: "Power-On Self-Test: autoteste de hardware executado na inicialização pela BIOS/UEFI." },

  /* SO */
  { id: "f-so1", topic: "so", front: "Atalho do Gerenciador de Tarefas no Windows?", back: "Ctrl + Shift + Esc (abre diretamente)." },
  { id: "f-so2", topic: "so", front: "Comando Linux para listar arquivos?", back: "ls" },
  { id: "f-so3", topic: "so", front: "Para que serve o chmod no Linux?", back: "Alterar permissões de leitura, escrita e execução de arquivos e diretórios." },
  { id: "f-so4", topic: "so", front: "O que é o princípio do menor privilégio?", back: "Cada usuário deve ter apenas as permissões necessárias para suas funções." },
  { id: "f-so5", topic: "so", front: "O que é NTFS?", back: "Sistema de arquivos padrão do Windows moderno, com permissões, journaling e criptografia." },
  { id: "f-so6", topic: "so", front: "Para que servem os drivers?", back: "Permitir a comunicação entre o sistema operacional e os dispositivos de hardware." },

  /* Redes */
  { id: "f-rd1", topic: "redes", front: "O que faz o roteador?", back: "Interliga redes diferentes e escolhe rotas para encaminhar pacotes com base no IP." },
  { id: "f-rd2", topic: "redes", front: "O que faz o DNS?", back: "Traduz nomes de domínio (exemplo.com) em endereços IP." },
  { id: "f-rd3", topic: "redes", front: "O que faz o DHCP?", back: "Atribui automaticamente IP, máscara, gateway e DNS aos dispositivos da rede." },
  { id: "f-rd4", topic: "redes", front: "Camadas do modelo TCP/IP?", back: "Acesso à Rede, Internet, Transporte e Aplicação (4 camadas)." },
  { id: "f-rd5", topic: "redes", front: "Faixas de IP privado?", back: "10.0.0.0/8, 172.16.0.0/12 e 192.168.0.0/16." },
  { id: "f-rd6", topic: "redes", front: "Segurança de Wi-Fi: qual usar?", back: "WPA2 ou WPA3 com senha forte. Evitar WEP e redes abertas." },
  { id: "f-rd7", topic: "redes", front: "Conector do cabo de par trançado?", back: "RJ-45." },
  { id: "f-rd8", topic: "redes", front: "Portas padrão HTTP e HTTPS?", back: "HTTP: 80. HTTPS: 443." },

  /* Escritório */
  { id: "f-ae1", topic: "escritorio", front: "Fórmula de soma no Excel?", back: "=SOMA(A1:A10)" },
  { id: "f-ae2", topic: "escritorio", front: "O que significa $A$1?", back: "Referência absoluta: fixa coluna e linha ao copiar a fórmula." },
  { id: "f-ae3", topic: "escritorio", front: "Equivalentes LibreOffice x Microsoft?", back: "Writer = Word; Calc = Excel; Impress = PowerPoint; Base = Access." },
  { id: "f-ae4", topic: "escritorio", front: "O que é mala direta?", back: "Gerar documentos personalizados combinando um modelo com uma base de dados." },
  { id: "f-ae5", topic: "escritorio", front: "Extensão padrão do LibreOffice Writer?", back: ".odt (Open Document Text)." },
  { id: "f-ae6", topic: "escritorio", front: "Para que serve PROCV?", back: "Procurar um valor na primeira coluna de um intervalo e retornar dado de outra coluna." },

  /* Internet */
  { id: "f-in1", topic: "internet", front: "Navegador x mecanismo de busca?", back: "Navegador exibe páginas (Chrome, Firefox). Mecanismo de busca localiza conteúdo (Google, Bing)." },
  { id: "f-in2", topic: "internet", front: "Protocolo de envio de e-mail?", back: "SMTP (Simple Mail Transfer Protocol)." },
  { id: "f-in3", topic: "internet", front: "POP3 x IMAP?", back: "POP3 baixa as mensagens; IMAP mantém no servidor e sincroniza entre dispositivos." },
  { id: "f-in4", topic: "internet", front: "O que é Cco (BCC)?", back: "Cópia oculta: oculta os endereços dos destinatários entre si." },
  { id: "f-in5", topic: "internet", front: "O que o HTTPS garante?", back: "Criptografia da comunicação entre navegador e servidor via TLS/SSL." },
  { id: "f-in6", topic: "internet", front: "Exemplos de nuvem e colaboração?", back: "Nuvem: Google Drive, OneDrive, Dropbox. Colaboração: Teams, Google Workspace, Slack." },

  /* Segurança */
  { id: "f-sg1", topic: "seguranca", front: "O que é phishing?", back: "Fraude que engana o usuário para obter dados sensíveis por mensagens falsas." },
  { id: "f-sg2", topic: "seguranca", front: "O que é ransomware?", back: "Malware que criptografa os dados e exige pagamento de resgate." },
  { id: "f-sg3", topic: "seguranca", front: "O que faz um firewall?", back: "Filtra o tráfego de rede, permitindo ou bloqueando conexões conforme regras." },
  { id: "f-sg4", topic: "seguranca", front: "O que é backup 3-2-1?", back: "3 cópias dos dados, em 2 mídias diferentes, com 1 cópia fora do local." },
  { id: "f-sg5", topic: "seguranca", front: "Como proteger contas de usuário?", back: "Senhas fortes e únicas por serviço + autenticação em dois fatores." },
  { id: "f-sg6", topic: "seguranca", front: "O que é engenharia social?", back: "Manipulação psicológica de pessoas para obter informações ou acesso." },

  /* BD e Programação */
  { id: "f-bd1", topic: "bd-prog", front: "Comando SQL de consulta?", back: "SELECT." },
  { id: "f-bd2", topic: "bd-prog", front: "O que é chave primária?", back: "Campo que identifica unicamente cada registro, sem nulos ou duplicados." },
  { id: "f-bd3", topic: "bd-prog", front: "Comando SQL para inserir dados?", back: "INSERT INTO." },
  { id: "f-bd4", topic: "bd-prog", front: "Objetivo da normalização?", back: "Reduzir redundância e evitar anomalias de inserção, atualização e exclusão." },
  { id: "f-bd5", topic: "bd-prog", front: "O que é um algoritmo?", back: "Sequência finita e ordenada de passos para resolver um problema." },
  { id: "f-bd6", topic: "bd-prog", front: "O que faz um laço de repetição?", back: "Executa um bloco de comandos várias vezes enquanto uma condição for atendida." },
  { id: "f-bd7", topic: "bd-prog", front: "Quando o operador E (AND) é verdadeiro?", back: "Somente quando todas as condições são verdadeiras." },
  { id: "f-bd8", topic: "bd-prog", front: "Para que serve o JOIN?", back: "Combinar registros de duas ou mais tabelas relacionadas." },

  /* IA */
  { id: "f-ia1", topic: "ia", front: "O que é IA generativa?", back: "IA que cria novos conteúdos (textos, imagens, códigos) a partir de padrões aprendidos." },
  { id: "f-ia2", topic: "ia", front: "O que são alucinações de IA?", back: "Respostas plausíveis, mas falsas ou imprecisas, geradas pelo modelo." },
  { id: "f-ia3", topic: "ia", front: "Cuidados éticos no uso de IA?", back: "Não inserir dados sensíveis, revisar respostas e manter responsabilidade humana." },
  { id: "f-ia4", topic: "ia", front: "O que é um prompt?", back: "A instrução ou pergunta fornecida ao modelo de IA." },
  { id: "f-ia5", topic: "ia", front: "O que são LLMs?", back: "Grandes modelos de linguagem treinados para compreender e gerar linguagem natural." },
  { id: "f-ia6", topic: "ia", front: "Como usar IA no suporte técnico?", back: "Como apoio para triagem e sugestões, sempre com revisão e validação humana." },

  /* Suporte e LGPD */
  { id: "f-sp1", topic: "suporte", front: "O que é ITIL?", back: "Conjunto de boas práticas para gerenciamento de serviços de TI." },
  { id: "f-sp2", topic: "suporte", front: "O que é SLA?", back: "Acordo de Nível de Serviço: prazos, disponibilidade e níveis esperados." },
  { id: "f-sp3", topic: "suporte", front: "O que faz o suporte nível 1?", back: "Registra chamados, resolve demandas simples e encaminha as complexas." },
  { id: "f-sp4", topic: "suporte", front: "Qual lei é a LGPD?", back: "Lei 13.709/2018, sobre tratamento de dados pessoais." },
  { id: "f-sp5", topic: "suporte", front: "O que é dado pessoal sensível?", back: "Origem racial/étnica, religião, política, saúde, biometria, genética, vida sexual etc." },
  { id: "f-sp6", topic: "suporte", front: "Boas práticas no atendimento?", back: "Escuta ativa, registro do chamado e comunicação clara e cordial." },
  { id: "f-sp7", topic: "suporte", front: "Para que serve um ticket?", back: "Registrar e acompanhar solicitações e incidentes, dando rastreabilidade." },

  /* Ampliação */
  { id: "f-hw7", topic: "hardware", front: "O que é a memória cache?", back: "Memória rápida e pequena, próxima à CPU, que guarda dados e instruções usados com frequência." },
  { id: "f-hw8", topic: "hardware", front: "Qual a função da placa-mãe?", back: "Interligar e permitir a comunicação entre CPU, memória, discos, placas e periféricos." },
  { id: "f-so7", topic: "so", front: "Comando Linux para mostrar o diretório atual?", back: "pwd (print working directory)." },
  { id: "f-so8", topic: "so", front: "Comando Linux para remover arquivos?", back: "rm; com a opção -r remove diretórios e seu conteúdo." },
  { id: "f-rd9", topic: "redes", front: "O que é o endereço MAC?", back: "Endereço físico único de 48 bits gravado pelo fabricante no adaptador de rede." },
  { id: "f-rd10", topic: "redes", front: "A máscara 255.255.255.0 em CIDR equivale a?", back: "/24." },
  { id: "f-ae7", topic: "escritorio", front: "Referência relativa, absoluta e mista no Excel?", back: "Relativa (A1) muda ao copiar; absoluta ($A$1) não muda; mista ($A1 ou A$1) fixa apenas coluna ou linha." },
  { id: "f-ae8", topic: "escritorio", front: "Para que serve Congelar Painéis no Excel?", back: "Manter linhas/colunas visíveis enquanto a planilha é rolada." },
  { id: "f-in7", topic: "internet", front: "Diferença entre Cc e Cco?", back: "Cc mostra os destinatários entre si; Cco os oculta." },
  { id: "f-in8", topic: "internet", front: "O modo anônimo do navegador torna o usuário invisível?", back: "Não. Só evita o registro local; o endereço IP continua visível na rede." },
  { id: "f-sg7", topic: "seguranca", front: "O que é autenticação de dois fatores (2FA)?", back: "Exigir um segundo fator além da senha (código, aplicativo, biometria) para acessar a conta." },
  { id: "f-sg8", topic: "seguranca", front: "O que é um ataque de força bruta?", back: "Tentativa automatizada de várias combinações de senha até acertar." },
  { id: "f-bd9", topic: "bd-prog", front: "Comando SQL para atualizar registros?", back: "UPDATE tabela SET ... WHERE ..." },
  { id: "f-bd10", topic: "bd-prog", front: "O que é chave estrangeira?", back: "Campo que referencia a chave primária de outra tabela, criando relacionamento e integridade referencial." },
  { id: "f-ia7", topic: "ia", front: "O que é machine learning?", back: "Área da IA em que algoritmos aprendem padrões a partir de dados para prever ou decidir." },
  { id: "f-ia8", topic: "ia", front: "O que significa LLM?", back: "Large Language Model: grande modelo de linguagem treinado para compreender e gerar texto." },
  { id: "f-sp8", topic: "suporte", front: "O que é um incidente em TI?", back: "Interrupção ou degradação não planejada de um serviço." },
  { id: "f-sp9", topic: "suporte", front: "Quem é o titular dos dados na LGPD?", back: "A pessoa natural a quem se referem os dados pessoais." },

  /* Ampliação 2 */
  { id: "f-hw9", topic: "hardware", front: "Para que serve a porta HDMI?", back: "Transmitir vídeo e áudio por um único cabo, ligando o computador a monitores e TVs." },
  { id: "f-hw10", topic: "hardware", front: "O que é overclocking?", back: "Aumentar a frequência de operação de um componente acima do padrão de fábrica, elevando desempenho, calor e consumo." },
  { id: "f-so9", topic: "so", front: "Atalho do Executar no Windows?", back: "Win + R." },
  { id: "f-so10", topic: "so", front: "Para que serve o chown no Linux?", back: "Alterar o proprietário (e grupo) de arquivos e diretórios." },
  { id: "f-rd11", topic: "redes", front: "O que faz o modem?", back: "Converte sinais digitais em analógicos e vice-versa para comunicação com a operadora." },
  { id: "f-rd12", topic: "redes", front: "Para que serve o comando ping?", back: "Testar a conectividade e medir a latência até outro host na rede." },
  { id: "f-ae9", topic: "escritorio", front: "Função do Excel que retorna o maior valor?", back: "MÁXIMO." },
  { id: "f-ae10", topic: "escritorio", front: "Extensão padrão do Impress?", back: ".odp (Open Document Presentation)." },
  { id: "f-in9", topic: "internet", front: "O que significa WWW?", back: "World Wide Web: sistema de documentos interligados por hiperlinks." },
  { id: "f-in10", topic: "internet", front: "O que são cookies?", back: "Pequenos arquivos que o navegador armazena para lembrar sessões e preferências." },
  { id: "f-sg9", topic: "seguranca", front: "O que é um trojan?", back: "Malware disfarçado de programa legítimo para enganar o usuário e executar ações maliciosas." },
  { id: "f-sg10", topic: "seguranca", front: "Como funciona a criptografia assimétrica?", back: "Usa um par de chaves: a pública cifra e a privada decifra (ou vice-versa para assinaturas)." },
  { id: "f-bd11", topic: "bd-prog", front: "Cláusula SQL para filtrar registros?", back: "WHERE." },
  { id: "f-bd12", topic: "bd-prog", front: "Cláusula SQL para ordenar resultados?", back: "ORDER BY (ASC ou DESC)." },
  { id: "f-ia9", topic: "ia", front: "O que é aprendizado supervisionado?", back: "Treinamento com dados rotulados, contendo entrada e saída esperada." },
  { id: "f-ia10", topic: "ia", front: "O que significa PLN/NLP?", back: "Processamento de Linguagem Natural: campo da IA que lida com a linguagem humana." },
  { id: "f-sp10", topic: "suporte", front: "Quem é o controlador na LGPD?", back: "Quem decide sobre as finalidades e os meios do tratamento de dados pessoais." },
  { id: "f-sp11", topic: "suporte", front: "Cite direitos do titular na LGPD.", back: "Confirmação de tratamento, acesso, correção, anonimização, portabilidade e exclusão, entre outros." },

  /* Nível COPESE */
  { id: "f-hw11", topic: "hardware", front: "ROM x RAM: qual é não volátil?", back: "A ROM é não volátil (mantém o conteúdo sem energia) e costuma guardar o firmware. A RAM é volátil." },
  { id: "f-hw12", topic: "hardware", front: "O que é manutenção preditiva?", back: "Substituir componentes antes da falha com base no monitoramento de condição e vida útil." },
  { id: "f-so11", topic: "so", front: "Para que serve o grep no Linux?", back: "Buscar padrões de texto em arquivos ou na entrada padrão, filtrando linhas." },
  { id: "f-so12", topic: "so", front: "O que faz o UAC no Windows?", back: "Pede confirmação/elevação de privilégios antes de ações administrativas." },
  { id: "f-rd13", topic: "redes", front: "O que é o gateway padrão?", back: "O endereço do roteador usado para encaminhar tráfego destinado a redes externas." },
  { id: "f-rd14", topic: "redes", front: "Quantos bits tem um endereço IPv4?", back: "32 bits, em quatro octetos. O IPv6 tem 128 bits." },
  { id: "f-ae11", topic: "escritorio", front: "Para que serve a função SE no Excel?", back: "Retornar um valor conforme uma condição seja verdadeira ou falsa." },
  { id: "f-ae12", topic: "escritorio", front: "O que é uma Tabela Dinâmica?", back: "Recurso do Excel para resumir, agrupar e analisar grandes volumes de dados." },
  { id: "f-in11", topic: "internet", front: "O que é computação em nuvem?", back: "Uso de recursos de TI (armazenamento, processamento, software) via internet sob demanda." },
  { id: "f-in12", topic: "internet", front: "O cadeado do HTTPS garante que o site é confiável?", back: "Não. Garante conexão criptografada, mas não atesta a idoneidade do site." },
  { id: "f-sg11", topic: "seguranca", front: "O que é um keylogger?", back: "Software que registra as teclas digitadas para capturar senhas e dados sensíveis." },
  { id: "f-sg12", topic: "seguranca", front: "O que a assinatura digital garante?", back: "Autenticidade do autor e integridade do conteúdo, via criptografia assimétrica e hash." },
  { id: "f-bd13", topic: "bd-prog", front: "Para que serve DISTINCT em SQL?", back: "Remover registros duplicados do resultado da consulta." },
  { id: "f-bd14", topic: "bd-prog", front: "WHERE x HAVING em SQL?", back: "WHERE filtra linhas antes do agrupamento; HAVING filtra grupos após o GROUP BY." },
  { id: "f-ia11", topic: "ia", front: "O que é viés em IA?", back: "Tendência do modelo a reproduzir distorções presentes nos dados de treinamento." },
  { id: "f-ia12", topic: "ia", front: "O que é overfitting?", back: "Quando o modelo se ajusta demais ao treino e generaliza mal em dados novos." },
  { id: "f-sp12", topic: "suporte", front: "O que é um KPI?", back: "Indicador-chave de desempenho usado para medir processos e serviços de TI." },
  { id: "f-sp13", topic: "suporte", front: "Quem é o operador na LGPD?", back: "Quem realiza o tratamento de dados em nome do controlador e conforme suas instruções." },

  /* Expansão nível COPESE — Hardware */
  { id: "f-hw13", topic: "hardware", front: "Firmware x software?", back: "Firmware é o software embarcado no hardware (ex.: BIOS/UEFI) que controla funções básicas; software é o programa executado pelo sistema." },
  { id: "f-hw14", topic: "hardware", front: "O que a UEFI trouxe em relação à BIOS?", back: "Interface mais moderna, suporte a GPT e discos acima de 2 TB, Secure Boot e inicialização mais rápida." },
  { id: "f-hw15", topic: "hardware", front: "O que é memória virtual?", back: "Recurso do SO que usa parte do disco (pagefile/swap) como extensão da RAM quando ela está cheia." },
  { id: "f-hw16", topic: "hardware", front: "O que é um barramento?", back: "Canal de comunicação que transporta dados, endereços e sinais entre os componentes (ex.: PCI Express)." },
  { id: "f-hw17", topic: "hardware", front: "RAID 1 x RAID 0?", back: "RAID 1 é espelhamento (redundância); RAID 0 é striping (desempenho, sem proteção dos dados)." },
  { id: "f-hw18", topic: "hardware", front: "O que é hot swap?", back: "Troca de componente com o equipamento ligado, comum em discos e fontes redundantes de servidores." },
  { id: "f-hw19", topic: "hardware", front: "Manutenção preventiva x corretiva?", back: "Preventiva evita falhas (limpeza, atualizações, revisão). Corretiva corrige o que já falhou." },
  { id: "f-hw20", topic: "hardware", front: "Núcleo (core) x thread?", back: "O núcleo executa instruções; a thread é a unidade lógica de execução. Hyper-threading cria 2 threads por núcleo." },

  /* Expansão nível COPESE — SO */
  { id: "f-so13", topic: "so", front: "Comando Linux para copiar arquivos?", back: "cp; com cp -r copia diretórios e seu conteúdo." },
  { id: "f-so14", topic: "so", front: "Comando Linux para mover ou renomear?", back: "mv (move arquivos/diretórios e também renomeia)." },
  { id: "f-so15", topic: "so", front: "Comando Linux para criar diretórios?", back: "mkdir; com mkdir -p cria toda a árvore de caminho." },
  { id: "f-so16", topic: "so", front: "Como listar processos no Linux?", back: "ps (ex.: ps aux) para uma foto; top/htop para monitorar em tempo real." },
  { id: "f-so17", topic: "so", front: "Como encerrar um processo no Linux?", back: "kill PID; kill -9 força o encerramento." },
  { id: "f-so18", topic: "so", front: "O que é swap no Linux?", back: "Área no disco usada como extensão da RAM quando a memória física se esgota." },
  { id: "f-so19", topic: "so", front: "su x sudo no Linux?", back: "su troca para outro usuário (su - para root); sudo executa um comando com privilégios elevados." },
  { id: "f-so20", topic: "so", front: "Atalhos Win + L e Win + E?", back: "Win + L bloqueia a sessão; Win + E abre o Explorador de Arquivos." },

  /* Expansão nível COPESE — Redes */
  { id: "f-rd15", topic: "redes", front: "TCP x UDP?", back: "TCP é orientado à conexão e confiável (handshake). UDP não tem conexão nem garantia de entrega." },
  { id: "f-rd16", topic: "redes", front: "Quais são as 7 camadas do modelo OSI?", back: "Física, Enlace, Rede, Transporte, Sessão, Apresentação e Aplicação." },
  { id: "f-rd17", topic: "redes", front: "O que faz um switch?", back: "Encaminha frames na camada 2 usando o endereço MAC, dentro da mesma LAN." },
  { id: "f-rd18", topic: "redes", front: "O que é VLAN?", back: "Segmentação lógica de uma rede física em redes virtuais isoladas." },
  { id: "f-rd19", topic: "redes", front: "O que é NAT?", back: "Tradução de endereços IP privados em públicos, permitindo que vários dispositivos acessem a internet." },
  { id: "f-rd20", topic: "redes", front: "Portas de e-mail (SMTP, POP3, IMAP)?", back: "SMTP 25/587 (envio), POP3 110 e IMAP 143 (recebimento); com TLS: 465/587, 995 e 993." },
  { id: "f-rd21", topic: "redes", front: "O que é latência?", back: "Tempo de ida e volta de um pacote até o destino, medido em milissegundos (ping)." },
  { id: "f-rd22", topic: "redes", front: "Wi-Fi 5 x Wi-Fi 6?", back: "Wi-Fi 5 = 802.11ac; Wi-Fi 6 = 802.11ax (mais eficiência e desempenho em ambientes cheios)." },

  /* Expansão nível COPESE — Escritório */
  { id: "f-ae13", topic: "escritorio", front: "CONT.NÚM x CONT.VALORES?", back: "CONT.NÚM conta células com números; CONT.VALORES conta células não vazias (texto, números etc.)." },
  { id: "f-ae14", topic: "escritorio", front: "Para que serve SEERRO?", back: "Retorna um valor alternativo quando a fórmula gera erro, como #N/D ou #DIV/0!." },
  { id: "f-ae15", topic: "escritorio", front: "PROCV x PROCH?", back: "PROCV procura na vertical (coluna); PROCH procura na horizontal (linha)." },
  { id: "f-ae16", topic: "escritorio", front: "Atalho para salvar no Office?", back: "Ctrl + B (salva o arquivo no Word, Excel e PowerPoint)." },
  { id: "f-ae17", topic: "escritorio", front: "O que é .xlsx?", back: "Formato atual do Excel (Office Open XML); .xls é o formato antigo." },
  { id: "f-ae18", topic: "escritorio", front: "Como concatenar textos no Excel?", back: "Com o operador & (ex.: =A1&B1) ou a função CONCATENAR/CONCAT." },
  { id: "f-ae19", topic: "escritorio", front: "O que é referência circular?", back: "Fórmula que referencia a própria célula, gerando erro ou loop de cálculo." },
  { id: "f-ae20", topic: "escritorio", front: "Extensão do LibreOffice Calc?", back: ".ods (Open Document Spreadsheet); Writer é .odt e Impress é .odp." },

  /* Expansão nível COPESE — Internet */
  { id: "f-in13", topic: "internet", front: "O que é uma URL?", back: "Endereço que localiza um recurso na web: protocolo + domínio + caminho." },
  { id: "f-in14", topic: "internet", front: "O que é HTTP?", back: "Protocolo de transferência de hipertexto; sem criptografia (o HTTPS adiciona TLS)." },
  { id: "f-in15", topic: "internet", front: "Download x upload?", back: "Download é receber dados do servidor; upload é enviar dados para o servidor." },
  { id: "f-in16", topic: "internet", front: "Para que serve o cache do navegador?", back: "Guardar cópias locais de páginas e arquivos para acelerar o acesso e reduzir tráfego." },
  { id: "f-in17", topic: "internet", front: "O que é VPN?", back: "Rede privada virtual: túnel criptografado que protege a conexão e oculta o tráfego." },
  { id: "f-in18", topic: "internet", front: "O que é spam?", back: "Mensagens não solicitadas, geralmente publicitárias ou fraudulentas, enviadas em massa." },
  { id: "f-in19", topic: "internet", front: "O que é o campo Cc?", back: "Cópia carbono: os destinatários da cópia ficam visíveis para todos." },
  { id: "f-in20", topic: "internet", front: "IaaS, PaaS e SaaS?", back: "IaaS entrega infraestrutura, PaaS entrega plataforma e SaaS entrega software pronto (ex.: Drive, Office 365)." },

  /* Expansão nível COPESE — Segurança */
  { id: "f-sg13", topic: "seguranca", front: "O que é um vírus?", back: "Malware que se anexa a arquivos ou programas e se replica quando executado." },
  { id: "f-sg14", topic: "seguranca", front: "O que é um worm?", back: "Malware que se autorreplica pela rede sem precisar de um arquivo hospedeiro." },
  { id: "f-sg15", topic: "seguranca", front: "O que é spyware?", back: "Software que espiona a atividade do usuário e coleta informações sem consentimento." },
  { id: "f-sg16", topic: "seguranca", front: "Phishing x pharming?", back: "Phishing engana por mensagens/sites falsos; pharming redireciona o usuário a sites falsos via DNS/hosts." },
  { id: "f-sg17", topic: "seguranca", front: "O que é um honeypot?", back: "Sistema isca para atrair atacantes, estudar técnicas e desviar a atenção de alvos reais." },
  { id: "f-sg18", topic: "seguranca", front: "O que é WAF?", back: "Web Application Firewall: filtra o tráfego HTTP/HTTPS e protege aplicações web de ataques." },
  { id: "f-sg19", topic: "seguranca", front: "O que é hash?", back: "Função que gera um resumo de tamanho fixo e irreversível, usado para verificar integridade." },
  { id: "f-sg20", topic: "seguranca", front: "Como funciona a criptografia simétrica?", back: "Usa uma única chave para cifrar e decifrar, sendo rápida, mas exige compartilhar a chave com segurança." },

  /* Expansão nível COPESE — BD e Programação */
  { id: "f-bd15", topic: "bd-prog", front: "Comando SQL para excluir registros?", back: "DELETE FROM tabela WHERE condição; sem WHERE apaga todas as linhas." },
  { id: "f-bd16", topic: "bd-prog", front: "Comando SQL para criar tabela?", back: "CREATE TABLE nome (colunas e tipos)." },
  { id: "f-bd17", topic: "bd-prog", front: "DELETE x TRUNCATE x DROP?", back: "DELETE remove linhas (aceita WHERE); TRUNCATE esvazia a tabela; DROP apaga a estrutura inteira." },
  { id: "f-bd18", topic: "bd-prog", front: "O que é índice em banco de dados?", back: "Estrutura que acelera buscas, ao custo de espaço e de escrita mais lenta." },
  { id: "f-bd19", topic: "bd-prog", front: "O que significa ACID?", back: "Atomicidade, Consistência, Isolamento e Durabilidade: propriedades de transações." },
  { id: "f-bd20", topic: "bd-prog", front: "O que é MER?", back: "Modelo Entidade-Relacionamento: modelo conceitual com entidades, atributos e relacionamentos." },
  { id: "f-bd21", topic: "bd-prog", front: "O que é um SGBD?", back: "Sistema de Gerenciamento de Banco de Dados, como MySQL, PostgreSQL e SQL Server." },
  { id: "f-bd22", topic: "bd-prog", front: "Para que serve GROUP BY?", back: "Agrupar linhas para aplicar funções de agregação, como SUM, COUNT e AVG." },

  /* Expansão nível COPESE — IA */
  { id: "f-ia13", topic: "ia", front: "O que é uma rede neural?", back: "Modelo computacional inspirado em neurônios, organizado em camadas que aprendem padrões." },
  { id: "f-ia14", topic: "ia", front: "O que é deep learning?", back: "Aprendizado profundo: redes neurais com muitas camadas, capazes de aprender padrões complexos." },
  { id: "f-ia15", topic: "ia", front: "O que é aprendizado não supervisionado?", back: "Treinamento sem rótulos; o modelo descobre padrões e agrupamentos nos dados." },
  { id: "f-ia16", topic: "ia", front: "O que é aprendizado por reforço?", back: "Agente que aprende por tentativa e erro, recebendo recompensas e punições." },
  { id: "f-ia17", topic: "ia", front: "O que é um token em LLM?", back: "Unidade de texto (parte de palavra) que o modelo processa e usa para prever o próximo token." },
  { id: "f-ia18", topic: "ia", front: "O que é engenharia de prompt?", back: "Técnica de elaborar instruções claras e contextualizadas para obter melhores respostas da IA." },
  { id: "f-ia19", topic: "ia", front: "Fine-tuning x RAG?", back: "Fine-tuning ajusta o modelo com dados próprios; RAG busca em uma base de conhecimento antes de responder." },
  { id: "f-ia20", topic: "ia", front: "IA discriminativa x generativa?", back: "Discriminativa classifica/decide; generativa cria novos conteúdos (texto, imagem, código)." },

  /* Expansão nível COPESE — Suporte */
  { id: "f-sp14", topic: "suporte", front: "O que é NOC?", back: "Network Operations Center: central que monitora redes e infraestrutura em tempo real." },
  { id: "f-sp15", topic: "suporte", front: "O que é help desk?", back: "Central de atendimento que registra e resolve demandas dos usuários de TI." },
  { id: "f-sp16", topic: "suporte", front: "O que é um problema no ITIL?", back: "Causa desconhecida de um ou mais incidentes; seu objetivo é eliminar a causa raiz." },
  { id: "f-sp17", topic: "suporte", front: "O que é uma mudança (change) no ITIL?", back: "Alteração planejada e controlada em um serviço ou ambiente de TI." },
  { id: "f-sp18", topic: "suporte", front: "SLA x OLA?", back: "SLA é o acordo com o cliente; OLA é o acordo interno de nível operacional entre equipes." },
  { id: "f-sp19", topic: "suporte", front: "O que é CMDB?", back: "Base de dados de gerenciamento de configuração, com os itens de configuração e suas relações." },
  { id: "f-sp20", topic: "suporte", front: "O que é escalonamento de chamado?", back: "Encaminhar o chamado a um nível superior quando não é resolvido no nível atual." },
  { id: "f-sp21", topic: "suporte", front: "O que é dado anonimizado na LGPD?", back: "Dado que não permite identificar o titular; nesse caso, a LGPD não se aplica a ele." },

  /* Língua Portuguesa — Leitura e Interpretação */
  { id: "f-ptl1", topic: "pt-leitura", front: "Compreensão x interpretação de texto?", back: "Compreensão extrai informações explícitas e implícitas do texto; interpretação constrói sentidos a partir das pistas textuais e do contexto, sem fugir do texto." },
  { id: "f-ptl2", topic: "pt-leitura", front: "Informação explícita x implícita?", back: "Explícita está declarada no texto; implícita é inferida a partir de pistas (conectivos, palavras, contexto)." },
  { id: "f-ptl3", topic: "pt-leitura", front: "O que é o tema de um texto?", back: "A ideia ou assunto central sobre o qual o texto se desenvolve." },
  { id: "f-ptl4", topic: "pt-leitura", front: "O que é a finalidade de um texto?", back: "Sua função comunicativa predominante: informar, convencer, instruir, narrar, emocionar." },
  { id: "f-ptl5", topic: "pt-leitura", front: "O que é inferência?", back: "Conclusão autorizada pelas pistas do texto, mesmo sem estar escrita literalmente." },
  { id: "f-ptl6", topic: "pt-leitura", front: "O que é tese?", back: "A ideia/opinião central defendida em um texto argumentativo." },

  /* Língua Portuguesa — Gêneros e Organização Textual */
  { id: "f-ptg1", topic: "pt-generos", front: "Notícia x reportagem?", back: "Notícia: breve, factual e concisa. Reportagem: aprofunda o tema com contexto, dados e entrevistas." },
  { id: "f-ptg2", topic: "pt-generos", front: "Narrar, descrever, dissertar e instruir?", back: "Narrar conta fatos; descrever caracteriza; dissertar expõe/defende ideias; instruir ensina procedimentos." },
  { id: "f-ptg3", topic: "pt-generos", front: "O que é coerência textual?", back: "O sentido global do texto, a relação lógica entre as ideias e a ausência de contradições." },
  { id: "f-ptg4", topic: "pt-generos", front: "Coesão x coerência?", back: "Coesão é a articulação na superfície (conectivos, pronomes, repetição, substituição). Coerência é a lógica global do sentido." },
  { id: "f-ptg5", topic: "pt-generos", front: "Estrutura do texto dissertativo-argumentativo?", back: "Tese (introdução) + desenvolvimento com argumentos + conclusão. A tese pode aparecer no início ou no fim." },
  { id: "f-ptg6", topic: "pt-generos", front: "Elementos da narração?", back: "Personagens, tempo, espaço, enredo (situação inicial, complicação, clímax, desfecho) e narrador." },

  /* Língua Portuguesa — Coesão e Relações de Sentido */
  { id: "f-ptc1", topic: "pt-coesao", front: "O que é coesão textual?", back: "A ligação entre as partes do texto por conectivos, pronomes, repetição e substituição lexical." },
  { id: "f-ptc2", topic: "pt-coesao", front: "O que é referenciação anafórica?", back: "Retomada de termo já mencionado (ex.: Maria comprou um livro. Ela adora ler)." },
  { id: "f-ptc3", topic: "pt-coesao", front: "O que é catáfora?", back: "Referência a algo que ainda será dito (ex.: Eis o plano: estudar)." },
  { id: "f-ptc4", topic: "pt-coesao", front: "Que relação o conectivo 'portanto' indica?", back: "Conclusão. Outros: 'mas' = oposição; 'porque' = causa; 'embora' = concessão." },
  { id: "f-ptc5", topic: "pt-coesao", front: "Que relação o conectivo 'embora' indica?", back: "Concessão: fato que poderia impedir a ação principal, mas não impede." },
  { id: "f-ptc6", topic: "pt-coesao", front: "Sinonímia x antonímia?", back: "Sinônimos têm sentido semelhante; antônimos têm sentido oposto." },

  /* Língua Portuguesa — Recursos Linguísticos */
  { id: "f-ptr1", topic: "pt-recursos", front: "Denotação x conotação?", back: "Denotação é o sentido literal/dicionário; conotação é o sentido figurado, dependente do contexto." },
  { id: "f-ptr2", topic: "pt-recursos", front: "O que é polissemia?", back: "Uma mesma palavra com vários sentidos possíveis conforme o contexto." },
  { id: "f-ptr3", topic: "pt-recursos", front: "O que são pronomes relativos?", back: "Palavras como 'que', 'qual' e 'onde' que retomam um antecedente (ex.: o livro que li)." },
  { id: "f-ptr4", topic: "pt-recursos", front: "Oração adjetiva explicativa x restritiva?", back: "Com vírgulas = explicativa (acrescenta informação); sem vírgulas = restritiva (limita o antecedente)." },
  { id: "f-ptr5", topic: "pt-recursos", front: "O que indica o futuro do presente do indicativo?", back: "Ação futura em relação ao momento da fala (farei, irei, estudarei)." },
  { id: "f-ptr6", topic: "pt-recursos", front: "Que relação 'apesar de' indica?", back: "Concessão/contraste: ideia contrária que não impede o fato principal." },

  /* Língua Portuguesa — Variação e Adequação */
  { id: "f-ptv1", topic: "pt-variacao", front: "Variação diatópica, diastrática e diafásica?", back: "Diatópica = região; diastrática = grupo social; diafásica = situação/estilo." },
  { id: "f-ptv2", topic: "pt-variacao", front: "Variedade prestigiada x estigmatizada?", back: "Prestigiada é a de grupos de maior prestígio social; estigmatizada sofre preconceito, o que não a torna linguisticamente inferior." },
  { id: "f-ptv3", topic: "pt-variacao", front: "O que é preconceito linguístico?", back: "Julgar uma variedade como 'errada' com base em critérios sociais, e não linguísticos." },
  { id: "f-ptv4", topic: "pt-variacao", front: "O que é adequação linguística?", back: "Escolher o registro (formal/informal) conforme a situação comunicativa, o interlocutor e a finalidade." },
  { id: "f-ptv5", topic: "pt-variacao", front: "Oralidade x escrita?", back: "Modalidades distintas, com características próprias; não há hierarquia de valor entre elas." },
  { id: "f-ptv6", topic: "pt-variacao", front: "Quando se exige a norma padrão?", back: "Em contextos formais: redação oficial, textos escolares/acadêmicos e situações profissionais que pedem registro formal." },

  /* Língua Portuguesa — Reescrita e Convenções */
  { id: "f-ptw1", topic: "pt-reescrita", front: "O que é paráfrase?", back: "Reescrever um texto com outras palavras, preservando o sentido original." },
  { id: "f-ptw2", topic: "pt-reescrita", front: "Concordância com 'fazer' indicando tempo?", back: "Fica no singular: 'Faz dez anos que ele partiu'." },
  { id: "f-ptw3", topic: "pt-reescrita", front: "Quando ocorre crase?", back: "Quando há preposição 'a' + artigo/pronome 'a' diante de feminino determinado: 'Vou à escola'." },
  { id: "f-ptw4", topic: "pt-reescrita", front: "'Assisti ao filme' x 'Assisti o filme'?", back: "A norma padrão pede 'Assisti ao filme' (assistir no sentido de ver exige a preposição 'a')." },
  { id: "f-ptw5", topic: "pt-reescrita", front: "Vírgula em oração adverbial deslocada?", back: "Separa-se por vírgula: 'Mesmo cansado, o aluno terminou a prova'." },
  { id: "f-ptw6", topic: "pt-reescrita", front: "Concordância com 'haver' indicando existência?", back: "Fica no singular: 'Havia muitos alunos', 'Houve problemas'." }
];

/* ============================================================
   BIZUS — dicas, macetes e pegadinhas clássicas por disciplina
   ============================================================ */
export const BIZUS = [
  /* Hardware */
  {
    id: "bz-hw1",
    topic: "hardware",
    title: "Hierarquia das memórias",
    tip: "Velocidade: registradores > cache (L1 > L2 > L3) > RAM > SSD > HD. Quanto mais rápida, menor a capacidade e maior o custo por GB.",
    pegadinha: "A banca inverte a ordem e afirma que o HD é mais rápido que a RAM, ou que o cache é mais lento que o disco.",
    comoCai: "Questões de comparação e de 'qual é a mais rápida'.",
  },
  {
    id: "bz-hw2",
    topic: "hardware",
    title: "Volátil x não volátil",
    tip: "RAM é volátil (perde tudo sem energia). ROM, SSD, HD e pendrive são não voláteis.",
    pegadinha: "Trocar RAM por ROM na frase 'memória volátil que guarda temporariamente os programas'.",
    comoCai: "Definição de memória principal e de armazenamento permanente.",
  },
  {
    id: "bz-hw3",
    topic: "hardware",
    title: "RAID em uma linha",
    tip: "RAID 0 = desempenho (striping, sem redundância); RAID 1 = espelho (redundância); RAID 5 = striping com paridade (equilíbrio).",
    pegadinha: "Dizer que RAID 0 oferece proteção contra falhas. RAID 0 NÃO tem redundância.",
    comoCai: "Questões de servidores e de 'qual RAID prioriza segurança'.",
  },
  {
    id: "bz-hw4",
    topic: "hardware",
    title: "BIOS x UEFI",
    tip: "UEFI é a evolução da BIOS: suporta GPT, discos acima de 2 TB, Secure Boot e interface gráfica.",
    pegadinha: "Atribuir GPT e discos de 2 TB à BIOS antiga.",
    comoCai: "Inicialização, firmware e compatibilidade de discos.",
  },
  {
    id: "bz-hw5",
    topic: "hardware",
    title: "Preventiva, corretiva e preditiva",
    tip: "Preventiva = antes da falha (limpeza, atualização); corretiva = depois da falha; preditiva = prevê pela condição monitorada.",
    pegadinha: "Chamar formatação semanal de preventiva; trocar peça queimada é corretiva, não preventiva.",
    comoCai: "Questões de manutenção de computadores.",
  },

  /* SO */
  {
    id: "bz-so1",
    topic: "so",
    title: "Comandos Linux essenciais",
    tip: "ls lista, cd entra, pwd mostra o caminho, mkdir cria, cp copia, mv move/renomeia, rm remove, grep busca.",
    pegadinha: "Trocar cp por mv, ou achar que rmdir remove diretório com conteúdo (só remove vazio).",
    comoCai: "Questões de linha de comando no Linux.",
  },
  {
    id: "bz-so2",
    topic: "so",
    title: "Permissões no Linux",
    tip: "chmod muda permissão (rwx), chown muda dono e chgrp muda grupo. Números: 4 = leitura, 2 = escrita, 1 = execução.",
    pegadinha: "Afirmar que chmod altera o proprietário do arquivo.",
    comoCai: "Administração de arquivos e segurança no Linux.",
  },
  {
    id: "bz-so3",
    topic: "so",
    title: "Atalhos do Windows",
    tip: "Win + E = Explorador; Win + R = Executar; Win + L = bloquear; Ctrl + Shift + Esc = Gerenciador de Tarefas; Alt + F4 = fechar janela.",
    pegadinha: "Dizer que Ctrl + Alt + Del abre direto o Gerenciador de Tarefas (ele abre a tela de segurança).",
    comoCai: "Questões de produtividade e atalhos.",
  },
  {
    id: "bz-so4",
    topic: "so",
    title: "Paginação e swap",
    tip: "Sem RAM suficiente, o SO usa disco: pagefile.sys no Windows e swap no Linux.",
    pegadinha: "Dizer que isso aumenta a quantidade de RAM física instalada.",
    comoCai: "Desempenho, memória virtual e gerenciamento de recursos.",
  },
  {
    id: "bz-so5",
    topic: "so",
    title: "Privilégios de usuário",
    tip: "Aplique o menor privilégio: UAC no Windows e sudo no Linux elevam só quando necessário.",
    pegadinha: "Recomendar todos os usuários como administradores 'para facilitar'.",
    comoCai: "Segurança de contas e gestão de usuários.",
  },

  /* Redes */
  {
    id: "bz-rd1",
    topic: "redes",
    title: "TCP x UDP",
    tip: "TCP é confiável e orientado à conexão (handshake). UDP é rápido e sem garantia de entrega (DNS, streaming, VoIP).",
    pegadinha: "Dizer que UDP garante a entrega dos pacotes.",
    comoCai: "Camada de transporte e escolha de protocolo.",
  },
  {
    id: "bz-rd2",
    topic: "redes",
    title: "OSI x TCP/IP",
    tip: "OSI tem 7 camadas: Física, Enlace, Rede, Transporte, Sessão, Apresentação, Aplicação. TCP/IP tem 4: Acesso à Rede, Internet, Transporte, Aplicação.",
    pegadinha: "Dizer que o IP é camada de transporte (ele é de rede).",
    comoCai: "Modelos de referência e função de cada camada.",
  },
  {
    id: "bz-rd3",
    topic: "redes",
    title: "Faixas de IP privado",
    tip: "10.0.0.0/8, 172.16.0.0/12 e 192.168.0.0/16. Máscara 255.255.255.0 equivale a /24.",
    pegadinha: "Apresentar 192.169.x.x como privado (não é) ou 172.32.x.x como privado (fora do /12).",
    comoCai: "Endereçamento IPv4 e redes locais.",
  },
  {
    id: "bz-rd4",
    topic: "redes",
    title: "Equipamentos de rede",
    tip: "Hub repete, switch comuta por MAC (camada 2), roteador roteia por IP (camada 3) e modem modula/demodula.",
    pegadinha: "Dizer que o switch escolhe rota por endereço IP.",
    comoCai: "Função de cada dispositivo na topologia.",
  },
  {
    id: "bz-rd5",
    topic: "redes",
    title: "Portas e protocolos",
    tip: "HTTP 80, HTTPS 443, DNS 53, SMTP 25/587, POP3 110, IMAP 143, SSH 22 e FTP 20/21.",
    pegadinha: "Trocar POP3 (baixa mensagens) por IMAP (sincroniza entre dispositivos).",
    comoCai: "Serviços de rede e correio eletrônico.",
  },

  /* Escritório */
  {
    id: "bz-ae1",
    topic: "escritorio",
    title: "Referências no Excel",
    tip: "A1 é relativa (muda ao copiar); $A$1 é absoluta (não muda); $A1 e A$1 são mistas (fixam coluna ou linha).",
    pegadinha: "Dizer que $A$1 muda ao arrastar a fórmula.",
    comoCai: "Cópia de fórmulas e planilhas.",
  },
  {
    id: "bz-ae2",
    topic: "escritorio",
    title: "PROCV x PROCH",
    tip: "PROCV busca na vertical (coluna); PROCH busca na horizontal (linha). Use FALSO/0 para correspondência exata.",
    pegadinha: "Esquecer o último argumento e aceitar uma aproximação errada.",
    comoCai: "Busca de dados em tabelas.",
  },
  {
    id: "bz-ae3",
    topic: "escritorio",
    title: "Funções de contagem",
    tip: "CONT.NÚM conta números; CONT.VALORES conta células não vazias; CONT.SE conta com condição.",
    pegadinha: "Trocar CONT.NÚM por CONT.VALORES ao contar apenas valores numéricos.",
    comoCai: "Funções estatísticas e de contagem.",
  },
  {
    id: "bz-ae4",
    topic: "escritorio",
    title: "LibreOffice x Office",
    tip: "Writer = Word (.odt), Calc = Excel (.ods), Impress = PowerPoint (.odp), Base = Access.",
    pegadinha: "Dizer que o Calc gera .odt (ele gera .ods).",
    comoCai: "Suítes de escritório e extensões de arquivo.",
  },
  {
    id: "bz-ae5",
    topic: "escritorio",
    title: "Tabela dinâmica",
    tip: "Resume e cruza grandes volumes em linhas, colunas, valores e filtros, sem alterar os dados originais.",
    pegadinha: "Dizer que a tabela dinâmica apaga ou substitui a base de dados.",
    comoCai: "Análise de dados no Excel/Calc.",
  },

  /* Internet */
  {
    id: "bz-in1",
    topic: "internet",
    title: "Navegador x buscador",
    tip: "Navegador (Chrome, Firefox, Edge) exibe páginas; buscador (Google, Bing) localiza conteúdo.",
    pegadinha: "Chamar o Google de navegador de internet.",
    comoCai: "Conceitos básicos de internet.",
  },
  {
    id: "bz-in2",
    topic: "internet",
    title: "Cc x Cco",
    tip: "Cc é a cópia visível a todos; Cco (BCC) é a cópia oculta.",
    pegadinha: "Dizer que o Cco mostra os endereços dos destinatários.",
    comoCai: "Correio eletrônico e privacidade.",
  },
  {
    id: "bz-in3",
    topic: "internet",
    title: "POP3 x IMAP",
    tip: "POP3 baixa as mensagens (e costuma removê-las do servidor); IMAP mantém no servidor e sincroniza os dispositivos.",
    pegadinha: "Afirmar que o POP3 sincroniza celular e computador.",
    comoCai: "Configuração de e-mail.",
  },
  {
    id: "bz-in4",
    topic: "internet",
    title: "HTTPS e o cadeado",
    tip: "HTTPS = HTTP + TLS, garantindo criptografia da conexão. O cadeado NÃO garante que o site é confiável ou idôneo.",
    pegadinha: "Dizer que cadeado significa site seguro e legítimo.",
    comoCai: "Navegação segura e golpes online.",
  },
  {
    id: "bz-in5",
    topic: "internet",
    title: "Modelos de nuvem",
    tip: "IaaS entrega infraestrutura, PaaS entrega plataforma e SaaS entrega software pronto (Drive, Office 365).",
    pegadinha: "Confundir SaaS (software) com IaaS (infraestrutura).",
    comoCai: "Computação em nuvem.",
  },

  /* Segurança */
  {
    id: "bz-sg1",
    topic: "seguranca",
    title: "Tipos de malware",
    tip: "Vírus precisa de hospedeiro; worm se autorreplica; trojan se disfarça; ransomware criptografa e cobra resgate; spyware espiona.",
    pegadinha: "Trocar worm por vírus ou dizer que o trojan se autorreplica.",
    comoCai: "Classificação de ameaças.",
  },
  {
    id: "bz-sg2",
    topic: "seguranca",
    title: "Phishing x pharming",
    tip: "Phishing engana por mensagens ou sites falsos; pharming redireciona o usuário via DNS/hosts.",
    pegadinha: "Chamar qualquer golpe de vírus.",
    comoCai: "Engenharia social e golpes.",
  },
  {
    id: "bz-sg3",
    topic: "seguranca",
    title: "Simétrica x assimétrica",
    tip: "Simétrica usa uma chave (rápida). Assimétrica usa par público/privado (troca de chaves e assinatura digital).",
    pegadinha: "Dizer que a chave pública decifra o que ela mesma cifrou.",
    comoCai: "Criptografia e certificados.",
  },
  {
    id: "bz-sg4",
    topic: "seguranca",
    title: "Hash x criptografia",
    tip: "Hash é irreversível e verifica integridade. Criptografia é reversível com a chave e garante confidencialidade.",
    pegadinha: "Dizer que hash criptografa para depois descriptografar.",
    comoCai: "Integridade, senhas e assinaturas.",
  },
  {
    id: "bz-sg5",
    topic: "seguranca",
    title: "Backup 3-2-1",
    tip: "3 cópias dos dados, em 2 mídias diferentes, com 1 cópia fora do local (offsite).",
    pegadinha: "Fazer as 3 cópias na mesma máquina ou pasta.",
    comoCai: "Continuidade e proteção de dados.",
  },

  /* BD e Programação */
  {
    id: "bz-bd1",
    topic: "bd-prog",
    title: "CRUD em SQL",
    tip: "CREATE/INSERT (criar), SELECT (ler), UPDATE (atualizar) e DELETE (excluir).",
    pegadinha: "DELETE sem WHERE apaga todas as linhas da tabela.",
    comoCai: "Comandos básicos de SQL.",
  },
  {
    id: "bz-bd2",
    topic: "bd-prog",
    title: "DELETE x TRUNCATE x DROP",
    tip: "DELETE remove linhas (aceita WHERE); TRUNCATE esvazia a tabela; DROP apaga a estrutura inteira.",
    pegadinha: "Dizer que DROP apenas apaga os dados (ele remove a tabela).",
    comoCai: "Manipulação e definição de dados.",
  },
  {
    id: "bz-bd3",
    topic: "bd-prog",
    title: "Chaves primária e estrangeira",
    tip: "Primária identifica unicamente cada registro (não nula, sem duplicados). Estrangeira referencia a primária de outra tabela.",
    pegadinha: "Permitir nulo ou duplicado na chave primária.",
    comoCai: "Modelagem e integridade referencial.",
  },
  {
    id: "bz-bd4",
    topic: "bd-prog",
    title: "WHERE x HAVING",
    tip: "WHERE filtra linhas antes do agrupamento; HAVING filtra grupos depois do GROUP BY.",
    pegadinha: "Usar WHERE com função de agregação, como SUM ou COUNT.",
    comoCai: "Consultas com agregação.",
  },
  {
    id: "bz-bd5",
    topic: "bd-prog",
    title: "ACID",
    tip: "Atomicidade, Consistência, Isolamento e Durabilidade: propriedades de uma transação.",
    pegadinha: "Confundir ACID com as formas normais (1FN, 2FN, 3FN).",
    comoCai: "Transações em banco de dados.",
  },

  /* IA */
  {
    id: "bz-ia1",
    topic: "ia",
    title: "Tipos de aprendizado",
    tip: "Supervisionado usa rótulos; não supervisionado agrupa padrões; por reforço aprende com recompensa.",
    pegadinha: "Chamar clustering (agrupamento) de aprendizado supervisionado.",
    comoCai: "Conceitos de machine learning.",
  },
  {
    id: "bz-ia2",
    topic: "ia",
    title: "LLM, prompt e alucinação",
    tip: "LLM prevê o próximo token; prompt é a instrução; alucinação é uma resposta falsa, mas plausível.",
    pegadinha: "Tratar a resposta da IA como sempre verdadeira.",
    comoCai: "Uso ético e crítico de IA generativa.",
  },
  {
    id: "bz-ia3",
    topic: "ia",
    title: "Overfitting x underfitting",
    tip: "Overfitting decora o treino e generaliza mal; underfitting não aprende nem o treino.",
    pegadinha: "Dizer que overfitting melhora o desempenho em dados novos.",
    comoCai: "Avaliação de modelos.",
  },
  {
    id: "bz-ia4",
    topic: "ia",
    title: "RAG x fine-tuning",
    tip: "RAG busca em uma base de conhecimento antes de responder; fine-tuning ajusta o modelo com dados próprios.",
    pegadinha: "Dizer que RAG treina o modelo do zero.",
    comoCai: "Customização de modelos de IA.",
  },
  {
    id: "bz-ia5",
    topic: "ia",
    title: "Ética e LGPD na IA",
    tip: "Não inserir dados pessoais ou sensíveis em ferramentas públicas; revisar respostas e manter o humano no controle.",
    pegadinha: "Compartilhar dados de usuários com IA sem base legal.",
    comoCai: "Governança e proteção de dados.",
  },

  /* Suporte */
  {
    id: "bz-sp1",
    topic: "suporte",
    title: "Incidente, requisição e problema",
    tip: "Incidente interrompe o serviço; requisição é um pedido padrão; problema é a causa dos incidentes.",
    pegadinha: "Chamar um pedido de acesso de incidente.",
    comoCai: "ITIL e gestão de serviços.",
  },
  {
    id: "bz-sp2",
    topic: "suporte",
    title: "Níveis de suporte",
    tip: "N1 resolve demandas simples e registra; N2 aprofunda; N3 é o especialista ou o fabricante.",
    pegadinha: "Dizer que o N1 resolve todos os tipos de chamado.",
    comoCai: "Fluxo de atendimento.",
  },
  {
    id: "bz-sp3",
    topic: "suporte",
    title: "SLA, OLA e UC",
    tip: "SLA é o acordo com o cliente; OLA é o acordo interno entre equipes; UC é o contrato com fornecedores.",
    pegadinha: "Trocar SLA por OLA em acordos com o cliente.",
    comoCai: "Contratos e níveis de serviço.",
  },
  {
    id: "bz-sp4",
    topic: "suporte",
    title: "LGPD: os papéis",
    tip: "Titular é o dono dos dados; controlador decide o tratamento; operador trata em nome do controlador; ANPD fiscaliza.",
    pegadinha: "Trocar controlador por operador nas definições.",
    comoCai: "Lei 13.709/2018.",
  },
  {
    id: "bz-sp5",
    topic: "suporte",
    title: "LGPD: bases e direitos",
    tip: "O tratamento exige base legal (consentimento, obrigação legal, legítimo interesse etc.). O titular pode acessar, corrigir, excluir e portar.",
    pegadinha: "Dizer que o consentimento é a única base legal.",
    comoCai: "Direitos do titular e tratamento de dados.",
  },

  /* Língua Portuguesa — Leitura e Interpretação */
  {
    id: "bz-ptl1",
    topic: "pt-leitura",
    title: "Compreensão x interpretação",
    tip: "Compreensão localiza o que está no texto; interpretação constrói sentidos a partir das pistas textuais. Nunca extrapole o texto.",
    pegadinha: "Alternativa que até faz sentido no mundo real, mas o texto não permite concluir.",
    comoCai: "Perguntas sobre inferência, tema e finalidade.",
  },
  {
    id: "bz-ptl2",
    topic: "pt-leitura",
    title: "Explícito x implícito",
    tip: "Explícito está escrito; implícito é deduzido de marcas do texto (conectivos, palavras, contexto).",
    pegadinha: "Trocar 'o texto afirma' por 'é possível inferir'.",
    comoCai: "Texto curto com pergunta de inferência.",
  },
  {
    id: "bz-ptl3",
    topic: "pt-leitura",
    title: "Finalidade do texto",
    tip: "Pergunte: para que esse texto existe? Informar, convencer, instruir, narrar ou emocionar.",
    pegadinha: "Confundir finalidade com assunto/tema.",
    comoCai: "Gêneros e função comunicativa.",
  },

  /* Língua Portuguesa — Gêneros e Organização Textual */
  {
    id: "bz-ptg1",
    topic: "pt-generos",
    title: "Gêneros em uma linha",
    tip: "Notícia = fato breve; reportagem = aprofundamento; receita/manual = instrução; crônica = cotidiano com humor; artigo de opinião = ponto de vista.",
    pegadinha: "Dizer que a reportagem é ficcional ou que a notícia não é informativa.",
    comoCai: "Reconhecimento de características e finalidade dos gêneros.",
  },
  {
    id: "bz-ptg2",
    topic: "pt-generos",
    title: "Coesão x coerência",
    tip: "Coesão é a costura na superfície (conectivos, pronomes, palavras). Coerência é a lógica global do sentido.",
    pegadinha: "Chamar conectivo de coerência.",
    comoCai: "Conceitos e análise de texto.",
  },
  {
    id: "bz-ptg3",
    topic: "pt-generos",
    title: "Estrutura argumentativa",
    tip: "Tese + argumentos + conclusão. A tese pode vir no início ou no fim.",
    pegadinha: "Afirmar que a conclusão pode trazer assunto novo sem relação com a tese.",
    comoCai: "Organização de textos argumentativos.",
  },

  /* Língua Portuguesa — Coesão e Relações de Sentido */
  {
    id: "bz-ptc1",
    topic: "pt-coesao",
    title: "Conectivos por relação",
    tip: "Mas = oposição; porque/como = causa; portanto = conclusão; embora/apesar = concessão; se = condição; consequentemente = consequência.",
    pegadinha: "Trocar causa por concessão ou conclusão por explicação.",
    comoCai: "Identificação da relação de sentido entre orações.",
  },
  {
    id: "bz-ptc2",
    topic: "pt-coesao",
    title: "Referenciação",
    tip: "Anáfora retoma o que já foi dito; catáfora anuncia o que vem depois. Pronomes evitam repetição.",
    pegadinha: "Trocar anáfora por catáfora ou dizer que o pronome sempre retoma o termo mais próximo.",
    comoCai: "'A que termo se refere o pronome destacado?'.",
  },
  {
    id: "bz-ptc3",
    topic: "pt-coesao",
    title: "Semântica no contexto",
    tip: "Denotação = sentido literal; conotação = figurado; polissemia = vários sentidos para a mesma palavra.",
    pegadinha: "Trocar sinonímia por antonímia (sentidos opostos).",
    comoCai: "Sentido de palavra ou expressão no texto.",
  },

  /* Língua Portuguesa — Recursos Linguísticos */
  {
    id: "bz-ptr1",
    topic: "pt-recursos",
    title: "Pontuação muda o sentido",
    tip: "Adjetiva com vírgulas = explicativa; sem vírgulas = restritiva. Oração adverbial deslocada usa vírgula.",
    pegadinha: "Trocar a pontuação e perguntar qual reescrita mantém o sentido.",
    comoCai: "Reescrita e efeito de sentido da pontuação.",
  },
  {
    id: "bz-ptr2",
    topic: "pt-recursos",
    title: "Formas verbais",
    tip: "Presente = agora/hábito; pretérito = passado; futuro = depois. 'Se eu tivesse estudado, teria passado' = hipótese irreal no passado.",
    pegadinha: "Trocar o tempo verbal e perguntar o sentido resultante.",
    comoCai: "Efeito de sentido de tempos e modos verbais.",
  },
  {
    id: "bz-ptr3",
    topic: "pt-recursos",
    title: "Pronomes e relativos",
    tip: "'Que' pode retomar antecedente (pronome relativo) ou ligar orações (conjunção). 'Seu' pode ser ambíguo quando há dois possuidores.",
    pegadinha: "Afirmar que todo 'que' é pronome relativo ou ignorar a ambiguidade.",
    comoCai: "Referência de pronomes e função do 'que'.",
  },

  /* Língua Portuguesa — Variação e Adequação */
  {
    id: "bz-ptv1",
    topic: "pt-variacao",
    title: "Tipos de variação",
    tip: "Diatópica = região; diastrática = grupo social; diafásica = situação/estilo; histórica = tempo.",
    pegadinha: "Trocar diatópica por diafásica.",
    comoCai: "Classificação de variedades linguísticas.",
  },
  {
    id: "bz-ptv2",
    topic: "pt-variacao",
    title: "Adequação, não erro",
    tip: "Toda variedade é sistema legítimo; a norma padrão é exigida em contextos formais. O foco é a adequação à situação.",
    pegadinha: "Dizer que uma variedade é 'sem regras' ou que existe língua 'errada'.",
    comoCai: "Situações comunicativas e registro formal/informal.",
  },
  {
    id: "bz-ptv3",
    topic: "pt-variacao",
    title: "Preconceito linguístico",
    tip: "Julgar a variedade do outro por critério social, e não linguístico. A escrita não é transcrição mecânica da fala.",
    pegadinha: "Associar sotaque ou gíria a inferioridade intelectual.",
    comoCai: "Oralidade x escrita e diversidade linguística.",
  },

  /* Língua Portuguesa — Reescrita e Convenções */
  {
    id: "bz-ptw1",
    topic: "pt-reescrita",
    title: "Reescrita sem mudar sentido",
    tip: "Paráfrase preserva a ideia central. Em 'não se pode negar X, mas também Y', mantenha o contraste e a adição.",
    pegadinha: "Alternativa que mantém só uma parte ou inverte a relação.",
    comoCai: "Reescrita de frases e paráfrase.",
  },
  {
    id: "bz-ptw2",
    topic: "pt-reescrita",
    title: "Crase em 30 segundos",
    tip: "Crase = 'a' (preposição) + 'a' (artigo/pronome) antes de feminino determinado: 'Vou à escola'. Não há crase antes de verbo, palavra masculina, pronome pessoal ou cidade sem artigo.",
    pegadinha: "'Vou à pé', 'Entreguei à ele', 'Fui à Brasília'.",
    comoCai: "Uso do acento grave.",
  },
  {
    id: "bz-ptw3",
    topic: "pt-reescrita",
    title: "Concordância e regência",
    tip: "Fazer/haver indicando tempo ou existência ficam no singular ('Faz anos', 'Havia alunos'). Assisti AO filme, obedecer AO pai, preferir X A Y.",
    pegadinha: "'Fazem dez anos', 'Houveram problemas', 'Assisti o filme'.",
    comoCai: "Concordância verbal e regência em situações contextualizadas.",
  },
];

/* ============================================================
   BANCA COPESE — como o examinador pensa e como furar as pegadinhas
   ============================================================ */
export const BANCA_COPESE = {
  nome: "COPESE/UFPI",
  resumo:
    "A COPESE (Comissão Permanente de Seleção da UFPI) costuma cobrar conceitos do edital de forma objetiva, com alternativas parecidas e distratores que trocam uma palavra-chave. O segredo é ler o comando com atenção, dominar as definições gêmeas e desconfiar de generalizações.",
  perfil: [
    "Prova objetiva, com foco em conceitos e definições do edital.",
    "Gosta de 'assinale a alternativa INCORRETA' e de 'exceto'.",
    "Troca definições parecidas: RAM/ROM, POP3/IMAP, controlador/operador.",
    "Cobra literalidade de lei (LGPD) e de conceitos (ITIL, OSI, RAID).",
    "Usa distratores plausíveis: uma única palavra trocada muda o gabarito.",
  ],
  padroes: [
    {
      id: "pd1",
      titulo: "Comando invertido",
      descricao:
        "A pergunta pede a alternativa INCORRETA ou usa EXCETO. O candidato lê rápido e marca a correta.",
      comoUsar:
        "Circule a palavra do comando e elimine as alternativas que são verdadeiras, ficando com a exceção.",
    },
    {
      id: "pd2",
      titulo: "Troca de definição",
      descricao:
        "Dois conceitos gêmeos aparecem trocados: RAM/ROM, POP3/IMAP, chmod/chown, controlador/operador.",
      comoUsar:
        "Monte pares 'conceito = definição' e confira palavra por palavra antes de marcar.",
    },
    {
      id: "pd3",
      titulo: "Palavras absolutas",
      descricao:
        "Alternativas com 'sempre', 'nunca', 'somente', 'apenas' e 'todos' costumam esconder generalizações falsas.",
      comoUsar:
        "Desconfie de absolutos: a tecnologia raramente é 100% de um jeito. Procure a alternativa mais precisa.",
    },
    {
      id: "pd4",
      titulo: "Verdadeiro fora do comando",
      descricao:
        "A alternativa é tecnicamente correta, mas não responde ao que foi perguntado.",
      comoUsar:
        "Volte ao comando e verifique se a alternativa responde exatamente à pergunta.",
    },
    {
      id: "pd5",
      titulo: "Números, portas e versões",
      descricao:
        "Portas de rede, bits do IPv4/IPv6, camadas do OSI, prazos e versões são cobrados com precisão.",
      comoUsar:
        "Decore tabelas curtas: portas, faixas de IP, camadas e medidas de memória.",
    },
    {
      id: "pd6",
      titulo: "Caso prático disfarçado",
      descricao:
        "Um cenário de suporte esconde um conceito (incidente, backup, malwares, LGPD).",
      comoUsar:
        "Identifique qual conceito o caso ilustra e aplique a definição, sem se perder no texto.",
    },
  ],
  pegadinhas: [
    {
      id: "pg1",
      tema: "Hardware",
      armadilha: "Afirmar que a RAM é não volátil ou que a ROM perde dados ao desligar.",
      correta: "RAM é volátil; ROM é não volátil e guarda o firmware.",
    },
    {
      id: "pg2",
      tema: "Windows",
      armadilha: "Dizer que Ctrl + Alt + Del abre direto o Gerenciador de Tarefas.",
      correta: "O atalho direto é Ctrl + Shift + Esc; Ctrl + Alt + Del abre a tela de segurança.",
    },
    {
      id: "pg3",
      tema: "E-mail",
      armadilha: "Trocar POP3 por IMAP e afirmar que o POP3 sincroniza dispositivos.",
      correta: "POP3 baixa as mensagens; IMAP mantém no servidor e sincroniza.",
    },
    {
      id: "pg4",
      tema: "Redes",
      armadilha: "Dizer que UDP garante a entrega dos pacotes.",
      correta: "UDP não garante entrega; quem garante é o TCP.",
    },
    {
      id: "pg5",
      tema: "Redes",
      armadilha: "Trocar as portas HTTP e HTTPS.",
      correta: "HTTP usa 80; HTTPS usa 443.",
    },
    {
      id: "pg6",
      tema: "Excel",
      armadilha: "Dizer que $A$1 é uma referência relativa.",
      correta: "$A$1 é absoluta; A1 é relativa; $A1 e A$1 são mistas.",
    },
    {
      id: "pg7",
      tema: "Armazenamento",
      armadilha: "Afirmar que RAID 0 oferece redundância.",
      correta: "RAID 0 é só desempenho; RAID 1 é que espelha os dados.",
    },
    {
      id: "pg8",
      tema: "Segurança",
      armadilha: "Dizer que o hash pode ser revertido para recuperar o conteúdo.",
      correta: "O hash é irreversível; serve para integridade, não para reverter dados.",
    },
    {
      id: "pg9",
      tema: "LGPD",
      armadilha: "Trocar controlador por operador nas definições.",
      correta: "Controlador decide o tratamento; operador trata em nome do controlador.",
    },
    {
      id: "pg10",
      tema: "ITIL",
      armadilha: "Chamar um pedido de acesso de incidente.",
      correta: "Pedido de acesso é requisição de serviço; incidente é interrupção ou degradação.",
    },
  ],
  estrategia: [
    "Leia o comando e sublinhe: correta, incorreta ou exceto.",
    "Resolva por eliminação: descarte primeiro as alternativas mais absurdas.",
    "Desconfie de 'sempre', 'nunca', 'apenas', 'somente' e 'todos'.",
    "Se duas alternativas se contradizem, uma delas costuma ser o gabarito.",
    "Não invente: o que não está no edital geralmente é distrator.",
    "Deixe por último as questões de lei e de números e revise com calma.",
  ],
};
