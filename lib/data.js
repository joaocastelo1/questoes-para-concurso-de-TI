/* Conteúdo baseado no edital do Concurso Unificado do Piauí (COPESE/UFPI)
   Cargo: Técnico de Informática. */

export const TOPICS = [
  { id: "hardware", name: "Hardware e Manutenção", abbr: "HW", color: "#2563eb" },
  { id: "so", name: "Windows e Linux", abbr: "SO", color: "#0ea5e9" },
  { id: "redes", name: "Redes de Computadores", abbr: "RD", color: "#0891b2" },
  { id: "escritorio", name: "Aplicativos de Escritório", abbr: "AE", color: "#16a34a" },
  { id: "internet", name: "Internet e Correio Eletrônico", abbr: "IN", color: "#65a30d" },
  { id: "seguranca", name: "Segurança da Informação", abbr: "SG", color: "#dc2626" },
  { id: "bd-prog", name: "Banco de Dados e Programação", abbr: "BD", color: "#d97706" },
  { id: "ia", name: "Inteligência Artificial", abbr: "IA", color: "#7c3aed" },
  { id: "suporte", name: "Suporte, Atendimento e LGPD", abbr: "SP", color: "#db2777" }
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
  { id: "f-sp13", topic: "suporte", front: "Quem é o operador na LGPD?", back: "Quem realiza o tratamento de dados em nome do controlador e conforme suas instruções." }
];
