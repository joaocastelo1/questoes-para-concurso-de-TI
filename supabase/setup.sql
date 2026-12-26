-- Esquema do banco online gratuito (Supabase / PostgreSQL)
-- Execute este arquivo no SQL Editor do seu projeto Supabase antes do seed.sql.

create table if not exists public.questions (
  id text primary key,
  topic text not null,
  difficulty text not null,
  question text not null,
  options jsonb not null default '[]'::jsonb,
  answer integer not null,
  explanation text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.flashcards (
  id text primary key,
  topic text not null,
  front text not null,
  back text not null,
  created_at timestamptz not null default now()
);

-- Leitura pública (o app usa a chave anon e apenas lê os conteúdos).
alter table public.questions enable row level security;
alter table public.flashcards enable row level security;

drop policy if exists "questions are publicly readable" on public.questions;
create policy "questions are publicly readable"
  on public.questions for select
  using (true);

drop policy if exists "flashcards are publicly readable" on public.flashcards;
create policy "flashcards are publicly readable"
  on public.flashcards for select
  using (true);

-- Gerado automaticamente por scripts/generate-seed.mjs
-- 900 questões e 221 flashcards

begin;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('hw1', 'hardware', 'Fácil', 'Qual componente do computador é responsável por executar as instruções dos programas e realizar os cálculos?', '["Memória RAM","Unidade Central de Processamento (CPU)","Disco rígido (HD)","Fonte de alimentação"]'::jsonb, 1, 'A CPU (processador) interpreta e executa as instruções, realizando operações aritméticas e lógicas. A RAM armazena dados temporariamente, o HD/SSD guarda dados de forma permanente e a fonte converte/fornece energia.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('hw2', 'hardware', 'Fácil', 'A memória RAM é classificada como volátil porque:', '["Armazena dados permanentemente","Perde seu conteúdo quando o computador é desligado","Só funciona com conexão à internet","É mais lenta que o disco rígido"]'::jsonb, 1, 'A RAM é uma memória de acesso aleatório volátil: seu conteúdo é perdido ao desligar ou reiniciar a máquina. Por isso é necessário salvar os arquivos em mídias não voláteis (HD, SSD, pendrive).')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('hw3', 'hardware', 'Médio', 'Qual é a principal diferença entre um SSD e um HD tradicional?', '["O SSD usa memória flash e não possui partes móveis","O SSD só armazena dados temporários","O HD é mais rápido em leitura e escrita","O SSD não pode ser usado como unidade de inicialização"]'::jsonb, 0, 'O SSD utiliza memória flash, sem partes móveis, oferecendo maior velocidade, menor consumo e mais resistência a impactos. O HD usa discos magnéticos giratórios e cabeças de leitura, sendo geralmente mais lento.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('hw4', 'hardware', 'Médio', 'A função da fonte de alimentação em um computador desktop é:', '["Armazenar o sistema operacional","Converter a corrente alternada da rede elétrica em corrente contínua para os componentes","Realizar a comunicação com a internet","Processar os dados de entrada"]'::jsonb, 1, 'A fonte converte a tensão alternada (AC) da tomada em tensões contínuas (DC) adequadas aos componentes internos, como placa-mãe, CPU e discos.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('hw5', 'hardware', 'Fácil', 'Uma prática de manutenção preventiva em computadores é:', '["Trocar o processador a cada mês","Realizar limpeza periódica dos componentes e verificar a ventilação","Formatar o computador toda semana","Desligar o equipamento diretamente na tomada"]'::jsonb, 1, 'A manutenção preventiva busca evitar falhas: limpeza de poeira, verificação de ventoinhas e temperatura, atualização de drivers e substituição programada de peças críticas. Formatar ou trocar peças sem necessidade não é preventiva.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('hw6', 'hardware', 'Médio', 'O POST (Power-On Self-Test) é executado:', '["Durante a instalação do sistema operacional","Na inicialização do computador, para testar componentes básicos de hardware","Somente quando há conexão com a internet","Ao abrir um programa de escritório"]'::jsonb, 1, 'O POST é o autoteste realizado pela BIOS/UEFI ao ligar o computador. Ele verifica memória, processador, dispositivos de entrada/saída e outros componentes essenciais antes de carregar o sistema operacional.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('hw7', 'hardware', 'Fácil', 'São exemplos de periféricos de entrada, saída e entrada/saída, respectivamente:', '["Teclado, monitor e impressora multifuncional","Monitor, teclado e mouse","Impressora, scanner e caixa de som","Mouse, caixa de som e teclado"]'::jsonb, 0, 'Teclado é entrada; monitor é saída; impressora multifuncional pode digitalizar (entrada) e imprimir (saída), caracterizando entrada/saída. As demais alternativas misturam categorias.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('so1', 'so', 'Fácil', 'No Windows 10/11, qual combinação de teclas abre diretamente o Gerenciador de Tarefas?', '["Ctrl + Alt + Del","Ctrl + Shift + Esc","Alt + F4","Win + R"]'::jsonb, 1, 'Ctrl + Shift + Esc abre o Gerenciador de Tarefas diretamente. Ctrl + Alt + Del abre a tela de segurança com opções; Alt + F4 fecha a janela ativa; Win + R abre a caixa Executar.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('so2', 'so', 'Fácil', 'No Linux, qual comando lista o conteúdo de um diretório?', '["cd","ls","pwd","mkdir"]'::jsonb, 1, 'ls lista arquivos e diretórios. Já cd altera o diretório, pwd mostra o caminho atual e mkdir cria diretórios.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('so3', 'so', 'Médio', 'No Linux, o comando chmod é utilizado para:', '["Alterar permissões de arquivos e diretórios","Criar partições no disco","Instalar drivers automaticamente","Listar processos em execução"]'::jsonb, 0, 'chmod (change mode) altera as permissões de leitura, escrita e execução de arquivos e diretórios, por exemplo chmod +x script.sh para torná-lo executável.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('so4', 'so', 'Médio', 'O princípio do menor privilégio, aplicado ao gerenciamento de contas de usuário, recomenda que:', '["Todos os usuários tenham perfil de administrador","Cada usuário tenha apenas as permissões necessárias às suas funções","As senhas sejam compartilhadas entre a equipe","Não existam contas de usuário"]'::jsonb, 1, 'O menor privilégio reduz riscos de segurança ao conceder a cada usuário somente as permissões necessárias. Evita alterações indevidas e limita o impacto de contas comprometidas.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('so5', 'so', 'Fácil', 'No Windows, o NTFS é:', '["Um tipo de conector de vídeo","Um sistema de arquivos","Um navegador de internet","Um protocolo de e-mail"]'::jsonb, 1, 'NTFS (New Technology File System) é o sistema de arquivos padrão das versões modernas do Windows, com suporte a permissões, journaling e criptografia.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('so6', 'so', 'Médio', 'Qual é a finalidade da instalação de drivers em um sistema operacional?', '["Aumentar o espaço em disco","Permitir que o sistema operacional se comunique corretamente com o hardware","Criar cópias de segurança automáticas","Bloquear anúncios na internet"]'::jsonb, 1, 'Drivers são softwares que fazem a ponte entre o sistema operacional e os dispositivos de hardware, garantindo o funcionamento correto de placas, impressoras, etc.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('rd1', 'redes', 'Fácil', 'Qual equipamento interliga redes distintas e escolhe a melhor rota para encaminhar os pacotes?', '["Hub","Switch","Roteador","Repetidor"]'::jsonb, 2, 'O roteador atua na camada de rede, interligando redes diferentes e decidindo rotas com base no endereço IP. O switch opera na camada de enlace; o hub apenas repete sinais.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('rd2', 'redes', 'Fácil', 'O protocolo responsável por traduzir nomes de domínio em endereços IP é o:', '["DHCP","DNS","FTP","SMTP"]'::jsonb, 1, 'DNS (Domain Name System) converte nomes como exemplo.com em endereços IP. O DHCP atribui IPs automaticamente, o FTP transfere arquivos e o SMTP envia e-mails.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('rd3', 'redes', 'Médio', 'O DHCP tem como principal função:', '["Criptografar o tráfego da rede","Atribuir automaticamente endereços IP e outras configurações aos dispositivos","Bloquear acessos indevidos","Traduzir nomes de domínio"]'::jsonb, 1, 'O DHCP (Dynamic Host Configuration Protocol) entrega automaticamente IP, máscara, gateway e DNS aos dispositivos, facilitando a administração da rede.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('rd4', 'redes', 'Médio', 'No modelo TCP/IP, as camadas são:', '["Física, Enlace, Rede, Transporte e Aplicação","Acesso à Rede, Internet, Transporte e Aplicação","Aplicação, Apresentação, Sessão, Transporte, Rede, Enlace e Física","Entrada, Processamento, Saída e Rede"]'::jsonb, 1, 'O modelo TCP/IP possui 4 camadas: Acesso à Rede (ou Host/Rede), Internet, Transporte e Aplicação. A alternativa com 7 camadas corresponde ao modelo OSI.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('rd5', 'redes', 'Fácil', 'Qual dos endereços abaixo é um endereço IP privado?', '["8.8.8.8","192.168.0.10","200.147.0.1","172.15.0.1"]'::jsonb, 1, 'São faixas privadas: 10.0.0.0/8, 172.16.0.0/12 e 192.168.0.0/16. O endereço 192.168.0.10 pertence à faixa privada. Já 8.8.8.8 e 200.147.0.1 são públicos e 172.15.0.1 está fora da faixa privada 172.16-172.31.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('rd6', 'redes', 'Médio', 'Para aumentar a segurança de uma rede sem fio, recomenda-se utilizar:', '["WEP, por ser mais antigo","Rede aberta sem senha","WPA2 ou WPA3 com senha forte","Filtro de endereço MAC como única proteção"]'::jsonb, 2, 'WPA2 e WPA3 são protocolos de segurança mais robustos que o antigo WEP. O filtro de MAC pode ser contornado e não substitui a criptografia adequada.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('rd7', 'redes', 'Médio', 'O cabo de par trançado utilizado em redes Ethernet liga-se ao conector:', '["RJ-11","RJ-45","USB-C","BNC"]'::jsonb, 1, 'O cabo de par trançado (UTP/STP) usa o conector RJ-45. O RJ-11 é usado em telefonia, o BNC em cabos coaxiais antigos e o USB-C em dispositivos diversos.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('rd8', 'redes', 'Fácil', 'A porta padrão do protocolo HTTP é a:', '["21","25","80","443"]'::jsonb, 2, 'HTTP utiliza a porta 80; HTTPS usa a 443. A porta 21 é FTP e a 25 é SMTP.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ae1', 'escritorio', 'Fácil', 'No Microsoft Excel, para somar os valores do intervalo A1 até A10 utiliza-se:', '["=SOMA(A1:A10)","=TOTAL(A1;A10)","=SOMA(A1;A10)","=ADICIONAR(A1:A10)"]'::jsonb, 0, 'A função correta é =SOMA(A1:A10), em que os dois-pontos indicam o intervalo contínuo de células. O ponto e vírgula separaria argumentos isolados.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ae2', 'escritorio', 'Médio', 'No Excel, a referência $A$1 é do tipo:', '["Relativa","Absoluta","Mista apenas em linha","Inválida"]'::jsonb, 1, 'O símbolo $ antes da coluna e da linha fixa ambas as coordenadas, caracterizando referência absoluta. Ao copiar a fórmula, $A$1 permanece inalterada.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ae3', 'escritorio', 'Fácil', 'No LibreOffice, o aplicativo equivalente ao Microsoft Word é o:', '["Calc","Impress","Writer","Base"]'::jsonb, 2, 'Writer é o editor de textos; Calc corresponde ao Excel; Impress ao PowerPoint; e Base ao Access.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ae4', 'escritorio', 'Médio', 'A mala direta, disponível em editores de texto, serve para:', '["Compactar arquivos","Gerar documentos personalizados a partir de uma base de dados","Corrigir erros ortográficos automaticamente","Criar apresentações de slides"]'::jsonb, 1, 'A mala direta combina um documento-modelo com uma fonte de dados (planilha, banco) para produzir vários documentos personalizados, como cartas e etiquetas.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ae5', 'escritorio', 'Fácil', 'No LibreOffice Writer, a extensão padrão de um documento de texto é:', '[".xlsx",".odt",".ods",".pptx"]'::jsonb, 1, 'O formato nativo do Writer é ODT (Open Document Text). XLSX e ODS são planilhas e PPTX é apresentação.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ae6', 'escritorio', 'Médio', 'No Excel, a função PROCV (VLOOKUP) é utilizada para:', '["Contar células vazias","Procurar um valor na primeira coluna de um intervalo e retornar um valor de outra coluna","Somar apenas valores negativos","Criar gráficos automaticamente"]'::jsonb, 1, 'PROCV procura um valor na primeira coluna do intervalo e devolve o valor correspondente de outra coluna, sendo útil para cruzar dados entre tabelas.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ae7', 'escritorio', 'Fácil', 'No editor de textos, o atalho Ctrl + Z tem a função de:', '["Salvar o documento","Desfazer a última ação","Copiar o texto selecionado","Imprimir"]'::jsonb, 1, 'Ctrl + Z desfaz a última ação. Ctrl + S salva, Ctrl + C copia e Ctrl + P imprime.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('in1', 'internet', 'Fácil', 'Qual é a diferença entre navegador e mecanismo de busca?', '["São sinônimos","O navegador acessa páginas; o mecanismo de busca localiza conteúdo na web","O mecanismo de busca acessa páginas; o navegador apenas armazena senhas","O navegador só funciona offline"]'::jsonb, 1, 'O navegador (Chrome, Firefox, Edge) é o programa que interpreta e exibe páginas. O mecanismo de busca (Google, Bing) é um serviço web que encontra conteúdos. Um é acessado por meio do outro.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('in2', 'internet', 'Médio', 'No envio de e-mails, o protocolo SMTP é responsável por:', '["Receber mensagens","Enviar mensagens","Armazenar arquivos na nuvem","Traduzir nomes de domínio"]'::jsonb, 1, 'SMTP (Simple Mail Transfer Protocol) envia e-mails. Para recebimento são usados POP3 ou IMAP. DNS traduz nomes e serviços de nuvem armazenam arquivos.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('in3', 'internet', 'Médio', 'A diferença entre POP3 e IMAP no recebimento de e-mails é que:', '["POP3 mantém as mensagens sincronizadas no servidor; IMAP as baixa e remove","IMAP mantém as mensagens sincronizadas no servidor; POP3 geralmente as baixa","Ambos servem apenas para enviar e-mails","Não há diferença prática"]'::jsonb, 1, 'IMAP mantém as mensagens no servidor e sincroniza entre dispositivos. POP3 normalmente baixa as mensagens para o dispositivo, podendo removê-las do servidor. SMTP é para envio.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('in4', 'internet', 'Fácil', 'Ao usar o campo Cco (BCC) em um e-mail, o remetente:', '["Envia cópia para si mesmo","Oculta os endereços dos destinatários entre si","Anexa arquivos automaticamente","Criptografa a mensagem"]'::jsonb, 1, 'Cco (Cópia Carbono Oculta / BCC) envia a mensagem sem revelar aos demais destinatários quem foram os outros. É útil para proteger a privacidade em listas.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('in5', 'internet', 'Fácil', 'O protocolo HTTPS se diferencia do HTTP por:', '["Ser mais rápido em todas as situações","Utilizar criptografia na comunicação entre navegador e servidor","Não permitir acesso a sites públicos","Funcionar apenas em dispositivos móveis"]'::jsonb, 1, 'HTTPS utiliza TLS/SSL para criptografar a comunicação, protegendo dados em trânsito. É indicado, por exemplo, em login e compras.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('in6', 'internet', 'Fácil', 'São exemplos de armazenamento em nuvem e ferramentas de colaboração, respectivamente:', '["Google Drive e Microsoft Teams","Word e Excel","Firefox e Chrome","Windows e Linux"]'::jsonb, 0, 'Google Drive, OneDrive e Dropbox são serviços de armazenamento em nuvem. Teams, Google Workspace e Slack são ferramentas de colaboração.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sg1', 'seguranca', 'Fácil', 'Phishing é uma técnica que consiste em:', '["Criptografar dados para pedir resgate","Enganar o usuário para obter informações sensíveis por meio de mensagens falsas","Aumentar a velocidade da internet","Fazer backup automático dos arquivos"]'::jsonb, 1, 'Phishing é uma fraude de engenharia social: o criminoso se passa por instituição confiável (banco, empresa) para induzir a vítima a fornecer senhas, dados de cartão ou clicar em links maliciosos.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sg2', 'seguranca', 'Fácil', 'Ransomware é um tipo de código malicioso que:', '["Apenas exibe anúncios","Criptografa os dados da vítima e exige pagamento de resgate","Melhora o desempenho do computador","Remove vírus do sistema"]'::jsonb, 1, 'Ransomware sequestra os dados, geralmente criptografando-os, e exige pagamento para liberar o acesso. A melhor defesa é backup atualizado e desconfiar de anexos e links suspeitos.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sg3', 'seguranca', 'Médio', 'A principal função de um firewall é:', '["Armazenar senhas","Filtrar o tráfego de rede, permitindo ou bloqueando conexões conforme regras","Fazer backup dos arquivos","Traduzir endereços IP em nomes"]'::jsonb, 1, 'O firewall controla o tráfego de entrada e saída com base em regras de segurança, ajudando a bloquear acessos não autorizados.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sg4', 'seguranca', 'Médio', 'A estratégia de backup 3-2-1 recomenda:', '["3 senhas, 2 usuários e 1 administrador","3 cópias dos dados, em 2 mídias diferentes, sendo 1 fora do local","3 backups por dia, 2 por semana e 1 por mês","3 antivírus, 2 firewalls e 1 servidor"]'::jsonb, 1, '3-2-1 significa manter 3 cópias dos dados, em 2 tipos de mídia diferentes, com 1 cópia externa (fora do local), aumentando a proteção contra perdas.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sg5', 'seguranca', 'Fácil', 'Qual prática contribui para a segurança das contas de usuário?', '["Usar a mesma senha em todos os serviços","Compartilhar senhas por e-mail","Usar autenticação em dois fatores e senhas fortes e únicas","Anotar senhas em papel visível"]'::jsonb, 2, 'Senhas fortes e exclusivas por serviço, somadas à autenticação em dois fatores, dificultam acessos indevidos. Reutilizar senhas amplia o impacto de vazamentos.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sg6', 'seguranca', 'Médio', 'Engenharia social é:', '["Uma técnica de programação","A manipulação psicológica de pessoas para obter informações ou acesso","Um tipo de cabeamento de rede","Um método de compactação de arquivos"]'::jsonb, 1, 'Engenharia social explora a confiança e a falta de atenção das pessoas para obter dados ou acesso, por telefone, e-mail ou contato direto. A conscientização é a principal defesa.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('bd1', 'bd-prog', 'Fácil', 'Em SQL, qual comando é utilizado para consultar dados em uma tabela?', '["INSERT","UPDATE","SELECT","DELETE"]'::jsonb, 2, 'SELECT realiza consultas e retorna dados. INSERT insere, UPDATE atualiza e DELETE remove registros.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('bd2', 'bd-prog', 'Fácil', 'A chave primária de uma tabela tem a função de:', '["Permitir valores repetidos","Identificar de forma única cada registro","Armazenar imagens","Criptografar os dados"]'::jsonb, 1, 'A chave primária identifica unicamente cada linha da tabela, não permitindo valores nulos ou duplicados.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('bd3', 'bd-prog', 'Médio', 'Em SQL, o comando INSERT INTO é utilizado para:', '["Criar uma tabela","Inserir novos registros em uma tabela","Excluir uma tabela","Conceder permissões"]'::jsonb, 1, 'INSERT INTO adiciona novos registros. CREATE TABLE cria tabelas, DROP TABLE exclui e GRANT concede permissões.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('bd4', 'bd-prog', 'Médio', 'A normalização de um banco de dados tem como objetivo principal:', '["Aumentar a redundância dos dados","Reduzir redundâncias e evitar anomalias de inserção, atualização e exclusão","Diminuir a segurança","Eliminar a necessidade de chaves"]'::jsonb, 1, 'A normalização organiza os dados em tabelas para reduzir redundância e inconsistências, aplicando formas normais (1FN, 2FN, 3FN...).')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('bd5', 'bd-prog', 'Fácil', 'Um algoritmo pode ser definido como:', '["Um componente de hardware","Uma sequência finita e ordenada de passos para resolver um problema","Um tipo de banco de dados","Um protocolo de rede"]'::jsonb, 1, 'Algoritmo é uma sequência finita de instruções bem definidas que, executadas, resolvem um problema ou realizam uma tarefa.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('bd6', 'bd-prog', 'Fácil', 'Em lógica de programação, uma estrutura de repetição é utilizada para:', '["Tomar decisões condicionais","Executar um bloco de comandos várias vezes","Declarar constantes","Comentar o código"]'::jsonb, 1, 'Estruturas de repetição (for, while, do-while) executam um bloco repetidamente enquanto uma condição for atendida. Condicionais (if/else) tomam decisões.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('bd7', 'bd-prog', 'Médio', 'O operador lógico E (AND) resulta em verdadeiro somente quando:', '["Pelo menos uma condição é verdadeira","Ambas as condições são verdadeiras","Ambas as condições são falsas","As condições são diferentes"]'::jsonb, 1, 'O E (AND) só é verdadeiro se todos os operandos forem verdadeiros. O OU (OR) é verdadeiro se ao menos um for verdadeiro.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('bd8', 'bd-prog', 'Médio', 'Em SQL, a cláusula JOIN é utilizada para:', '["Combinar registros de duas ou mais tabelas relacionadas","Excluir registros duplicados","Criar índices","Alterar a senha do banco"]'::jsonb, 0, 'JOIN combina linhas de tabelas com base em uma condição de relacionamento (geralmente chave estrangeira), permitindo consultas com dados de várias tabelas.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ia1', 'ia', 'Fácil', 'A IA generativa caracteriza-se por:', '["Apenas classificar dados existentes","Criar novos conteúdos, como textos, imagens e códigos, a partir de padrões aprendidos","Substituir totalmente o julgamento humano","Funcionar somente sem internet"]'::jsonb, 1, 'A IA generativa produz novos conteúdos (texto, imagem, áudio, código) com base em padrões aprendidos em grandes volumes de dados. Ela não substitui automaticamente a revisão humana.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ia2', 'ia', 'Médio', 'Uma limitação importante das ferramentas de IA generativa é:', '["Nunca erram","Podem gerar informações falsas ou imprecisas, conhecidas como alucinações","Não precisam de dados para funcionar","Não conseguem produzir texto"]'::jsonb, 1, 'Modelos de IA generativa podem produzir respostas plausíveis, porém incorretas (alucinações). Por isso, é essencial verificar informações em fontes confiáveis.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ia3', 'ia', 'Médio', 'Sobre o uso ético e responsável da IA no trabalho, é correto afirmar que:', '["Dados pessoais e sensíveis podem ser inseridos livremente em qualquer ferramenta","Deve-se evitar inserir dados sensíveis e sempre revisar as respostas geradas","A IA dispensa a responsabilidade humana pelas decisões","Não há necessidade de citar o uso de IA"]'::jsonb, 1, 'O uso responsável envolve proteger dados sensíveis, respeitar a LGPD, revisar resultados e manter a responsabilidade humana sobre as decisões e entregas.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ia4', 'ia', 'Fácil', 'Em IA generativa, um prompt é:', '["O resultado gerado pela IA","A instrução ou pergunta fornecida ao modelo","Um tipo de vírus","Um componente de hardware"]'::jsonb, 1, 'Prompt é o comando, pergunta ou instrução dado ao modelo de IA. Prompts claros e específicos tendem a produzir melhores respostas.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ia5', 'ia', 'Médio', 'Os grandes modelos de linguagem (LLMs) são treinados principalmente para:', '["Substituir bancos de dados relacionais","Compreender e gerar linguagem natural a partir de padrões estatísticos","Controlar diretamente o hardware do computador","Gerenciar redes de computadores"]'::jsonb, 1, 'LLMs aprendem padrões em grandes volumes de texto para compreender e gerar linguagem natural, servindo de base a assistentes e ferramentas de IA generativa.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ia6', 'ia', 'Médio', 'No suporte técnico, o uso de assistentes de IA deve ser acompanhado de:', '["Confiança total, sem verificação","Revisão humana e validação das informações antes de aplicá-las","Envio de todos os dados dos usuários ao modelo","Substituição imediata de toda a equipe"]'::jsonb, 1, 'A IA pode apoiar triagem, sugestões e respostas, mas as informações devem ser validadas por um profissional, pois o modelo pode errar ou desconhecer o contexto local.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sp1', 'suporte', 'Fácil', 'O ITIL é:', '["Um sistema operacional","Um conjunto de boas práticas para gerenciamento de serviços de TI","Um tipo de firewall","Uma linguagem de programação"]'::jsonb, 1, 'ITIL (Information Technology Infrastructure Library) reúne boas práticas para gerenciamento de serviços de TI, cobrindo incidentes, requisições, mudanças e níveis de serviço.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sp2', 'suporte', 'Fácil', 'Um SLA (Acordo de Nível de Serviço) define:', '["A senha do administrador","Os níveis esperados de serviço, como prazos de atendimento e disponibilidade","O layout do data center","A marca dos computadores"]'::jsonb, 1, 'O SLA formaliza expectativas entre prestador e cliente, como tempos de resposta, prazos de resolução e níveis de disponibilidade.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sp3', 'suporte', 'Fácil', 'O primeiro nível de suporte (help desk) normalmente é responsável por:', '["Desenvolver novos sistemas","Registrar chamados e resolver demandas simples, encaminhando as complexas","Administrar o banco de dados","Definir a arquitetura de rede"]'::jsonb, 1, 'O nível 1 faz o atendimento inicial, registra tickets, resolve problemas simples e encaminha casos complexos aos níveis 2 e 3.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sp4', 'suporte', 'Médio', 'A LGPD (Lei Geral de Proteção de Dados Pessoais) corresponde à:', '["Lei 8.112/1990","Lei 13.709/2018","Lei 12.527/2011","Lei 9.784/1999"]'::jsonb, 1, 'A LGPD é a Lei 13.709/2018, que dispõe sobre o tratamento de dados pessoais no Brasil. A 12.527 é a Lei de Acesso à Informação e a 8.112 trata do regime jurídico dos servidores federais.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sp5', 'suporte', 'Médio', 'Segundo a LGPD, dado pessoal sensível é aquele que:', '["Está publicado em redes sociais","Envolve origem racial ou étnica, convicção religiosa, dados de saúde, biometria, entre outros","É sempre público","Não possui nenhuma proteção legal"]'::jsonb, 1, 'Dados sensíveis incluem informações sobre origem racial/étnica, convicção religiosa, opinião política, filiação sindical, saúde, vida sexual, dados genéticos e biométricos, exigindo proteção reforçada.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sp6', 'suporte', 'Fácil', 'Uma boa prática no atendimento ao usuário é:', '["Usar termos técnicos incompreensíveis","Ouvir com atenção, registrar o chamado e comunicar-se de forma clara","Interromper o usuário constantemente","Ignorar chamados repetidos"]'::jsonb, 1, 'Escuta ativa, registro adequado e comunicação clara e cordial são essenciais para um bom atendimento e para a resolução eficiente dos chamados.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sp7', 'suporte', 'Fácil', 'Em gestão de serviços de TI, um ticket (chamado) serve para:', '["Armazenar arquivos pessoais","Registrar e acompanhar uma solicitação ou incidente","Criar senhas de usuário","Instalar o sistema operacional"]'::jsonb, 1, 'O ticket documenta a solicitação, o histórico de atendimento e o status, permitindo rastreabilidade, cumprimento de prazos e melhoria contínua.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('hw8', 'hardware', 'Médio', 'A memória cache do processador é utilizada para:', '["Armazenar permanentemente o sistema operacional","Guardar temporariamente dados e instruções acessados com frequência, reduzindo o tempo de acesso à RAM","Converter corrente alternada em contínua","Conectar o computador à internet"]'::jsonb, 1, 'A cache é uma memória rápida e pequena, integrada ou próxima à CPU, que mantém dados e instruções usados com frequência para diminuir a latência em relação à RAM.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('hw9', 'hardware', 'Fácil', 'Qual é a função principal da BIOS/UEFI?', '["Gerenciar os arquivos do usuário","Inicializar o hardware e carregar o sistema operacional","Editar textos e planilhas","Filtrar o tráfego da rede"]'::jsonb, 1, 'A BIOS/UEFI executa o POST, inicializa os componentes e localiza o dispositivo de inicialização para carregar o sistema operacional.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('hw10', 'hardware', 'Médio', 'A manutenção corretiva caracteriza-se por:', '["Realizar limpezas e verificações periódicas para evitar falhas","Atuar após a ocorrência de um defeito, corrigindo ou substituindo o componente","Formatar o computador semanalmente","Atualizar o antivírus diariamente"]'::jsonb, 1, 'A manutenção corretiva ocorre depois da falha, com diagnóstico e reparo/substituição. A preventiva antecipa-se aos problemas com ações periódicas.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('hw11', 'hardware', 'Fácil', 'A placa-mãe (motherboard) tem como função:', '["Interligar e permitir a comunicação entre os componentes do computador","Armazenar os arquivos do usuário permanentemente","Executar os programas do sistema","Fornecer conexão à internet sem fio"]'::jsonb, 0, 'A placa-mãe é a base que conecta CPU, memória, discos, placas de expansão e periféricos, permitindo a comunicação entre eles por meio de barramentos.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('so7', 'so', 'Fácil', 'No Linux, o comando pwd é utilizado para:', '["Listar o conteúdo de um diretório","Exibir o caminho do diretório atual","Criar um novo diretório","Remover arquivos"]'::jsonb, 1, 'pwd (print working directory) mostra o caminho completo do diretório em que o usuário está. ls lista, mkdir cria e rm remove.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('so8', 'so', 'Fácil', 'No Linux, o comando rm é utilizado para:', '["Remover arquivos e diretórios","Renomear arquivos","Copiar arquivos entre diretórios","Exibir processos em execução"]'::jsonb, 0, 'rm (remove) exclui arquivos e, com a opção -r, diretórios e seu conteúdo. Renomear/mover é feito com mv e copiar com cp.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('so9', 'so', 'Médio', 'No Linux, o usuário com privilégios administrativos máximos é chamado de:', '["root","admin","guest","sudo"]'::jsonb, 0, 'O root é o superusuário do Linux. sudo é o comando que permite executar tarefas com privilégios de root. admin e guest são nomes comuns de contas, mas não o superusuário.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('so10', 'so', 'Fácil', 'No Windows, a Lixeira serve para:', '["Armazenar temporariamente arquivos excluídos, permitindo restaurá-los","Aumentar o espaço da memória RAM","Instalar atualizações do sistema","Gerenciar as impressoras da rede"]'::jsonb, 0, 'A Lixeira guarda arquivos excluídos até serem esvaziados, possibilitando a restauração. Ela não amplia memória nem realiza atualizações.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('rd9', 'redes', 'Médio', 'Qual dispositivo opera na camada de enlace e encaminha quadros com base no endereço MAC?', '["Roteador","Switch","Hub","Modem"]'::jsonb, 1, 'O switch é um equipamento de camada de enlace que aprende os endereços MAC e encaminha os quadros apenas à porta de destino. O roteador atua na camada de rede; o hub apenas repete sinais.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('rd10', 'redes', 'Fácil', 'O endereço MAC de uma interface de rede é:', '["Um endereço lógico atribuído pelo DHCP","Um endereço físico único gravado no adaptador de rede","O nome de domínio do computador","O número da porta TCP utilizada"]'::jsonb, 1, 'O MAC é um endereço físico de 48 bits gravado pelo fabricante no adaptador, usado na camada de enlace. O IP é lógico e pode ser atribuído pelo DHCP.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('rd11', 'redes', 'Médio', 'A máscara de sub-rede 255.255.255.0 corresponde, em notação CIDR, a:', '["/8","/16","/24","/32"]'::jsonb, 2, '255.255.255.0 possui 24 bits 1, correspondendo a /24. /8 equivale a 255.0.0.0, /16 a 255.255.0.0 e /32 a um único host.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('rd12', 'redes', 'Fácil', 'O protocolo utilizado para transferência de arquivos entre cliente e servidor é o:', '["FTP","SMTP","DNS","DHCP"]'::jsonb, 0, 'FTP (File Transfer Protocol) transfere arquivos. SFTP/FTPS acrescentam criptografia. SMTP envia e-mails, DNS resolve nomes e DHCP distribui IPs.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ae8', 'escritorio', 'Fácil', 'No Excel, a função MÉDIA é utilizada para:', '["Calcular a média aritmética dos valores de um intervalo","Somar todos os valores","Retornar o maior valor","Contar células preenchidas"]'::jsonb, 0, 'MÉDIA calcula a média aritmética dos valores. SOMA soma, MÁXIMO retorna o maior e CONT.VALORES conta células preenchidas.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ae9', 'escritorio', 'Médio', 'No Excel, a referência $A1 é classificada como:', '["Relativa","Absoluta","Mista (coluna fixa e linha relativa)","Inválida"]'::jsonb, 2, 'Com $ apenas na coluna, a coluna A permanece fixa e a linha varia ao copiar a fórmula: é uma referência mista. $A$1 seria absoluta e A1 relativa.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ae10', 'escritorio', 'Fácil', 'No PowerPoint e no LibreOffice Impress, a tecla F5 normalmente:', '["Inicia a apresentação de slides","Salva o arquivo","Fecha o programa","Insere um novo slide"]'::jsonb, 0, 'F5 inicia a apresentação a partir do primeiro slide. Salvar é Ctrl+S, fechar é Alt+F4 e inserir slide é Ctrl+M.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ae11', 'escritorio', 'Médio', 'No Excel, o recurso ''Congelar Painéis'' serve para:', '["Manter linhas ou colunas visíveis enquanto a planilha é rolada","Imprimir a planilha em preto e branco","Calcular totais automaticamente","Criar gráficos dinâmicos"]'::jsonb, 0, 'Congelar Painéis fixa linhas/colunas (como o cabeçalho) para que permaneçam visíveis durante a rolagem, facilitando a leitura de tabelas grandes.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('in7', 'internet', 'Médio', 'No e-mail, a diferença entre Cc e Cco é que:', '["No Cc os destinatários são visíveis entre si; no Cco eles ficam ocultos","No Cco os destinatários são visíveis; no Cc ficam ocultos","Ambos ocultam os destinatários","Não há diferença entre os campos"]'::jsonb, 0, 'Cc (cópia carbono) expõe os endereços a todos os destinatários; Cco (cópia carbono oculta) mantém os endereços ocultos entre si, preservando a privacidade.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('in8', 'internet', 'Médio', 'A navegação privada/anônima do navegador:', '["Impede que o histórico e os cookies sejam salvos localmente, mas não torna o usuário anônimo na rede","Oculta completamente o endereço IP do usuário","Criptografa todo o tráfego da internet","Impede qualquer rastreamento por sites e provedores"]'::jsonb, 0, 'O modo privado apenas evita o registro local de histórico e cookies ao encerrar a sessão. O IP continua visível para sites e provedores, e o tráfego não é anonimizado.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('in9', 'internet', 'Fácil', 'Uma URL é:', '["O endereço que identifica um recurso na web","Um tipo de vírus de e-mail","Um programa navegador","O protocolo de envio de mensagens"]'::jsonb, 0, 'URL (Uniform Resource Locator) é o endereço que localiza um recurso na web, indicando protocolo, domínio e caminho, como https://exemplo.com/pagina.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('in10', 'internet', 'Fácil', 'Ao receber um e-mail com anexo suspeito, a conduta mais segura é:', '["Não abrir o anexo e verificar a procedência da mensagem","Abrir imediatamente para conferir o conteúdo","Encaminhar o anexo a todos os contatos","Desativar o antivírus para evitar bloqueios"]'::jsonb, 0, 'Anexos suspeitos podem conter malware. O correto é não abri-los, confirmar a origem por outro canal e, se necessário, reportar ao setor de segurança.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sg7', 'seguranca', 'Fácil', 'Um software antivírus tem como função principal:', '["Detectar e remover códigos maliciosos","Aumentar a velocidade da internet","Criar backups automáticos de todos os arquivos","Traduzir nomes de domínio em IPs"]'::jsonb, 0, 'O antivírus identifica e elimina malwares (vírus, trojans, ransomware etc.), preferencialmente com atualização constante das assinaturas e verificação periódica.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sg8', 'seguranca', 'Médio', 'A autenticação de dois fatores (2FA) aumenta a segurança porque:', '["Exige um segundo fator além da senha, como código ou biometria","Dispensa o uso de senha","Compartilha a senha entre os usuários","Criptografa automaticamente o disco rígido"]'::jsonb, 0, 'Com 2FA, mesmo que a senha seja descoberta, o invasor ainda precisa do segundo fator (aplicativo, SMS, token, biometria) para acessar a conta.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sg9', 'seguranca', 'Médio', 'Um ataque de força bruta caracteriza-se por:', '["Tentar repetidamente combinações de senha até acertar","Criptografar os dados e exigir resgate","Interceptar fisicamente o cabo de rede","Enganar o usuário por telefone"]'::jsonb, 0, 'A força bruta testa inúmeras combinações de senha de forma automatizada. Senhas longas, bloqueio após tentativas e 2FA dificultam esse ataque.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sg10', 'seguranca', 'Fácil', 'Sobre segurança da informação, assinale a prática INCORRETA:', '["Usar senhas fortes e únicas","Manter sistemas e antivírus atualizados","Clicar em links de remetentes desconhecidos sem verificar","Realizar backups periódicos"]'::jsonb, 2, 'Clicar em links desconhecidos expõe o usuário a phishing e malware. As demais são boas práticas: senhas fortes, atualizações e backups regulares.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('bd9', 'bd-prog', 'Fácil', 'Em SQL, o comando UPDATE é utilizado para:', '["Atualizar registros existentes em uma tabela","Inserir novos registros","Excluir registros","Criar uma nova tabela"]'::jsonb, 0, 'UPDATE altera valores de registros existentes, geralmente com a cláusula WHERE para definir quais linhas serão modificadas. INSERT insere e DELETE remove.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('bd10', 'bd-prog', 'Médio', 'Em SQL, para remover todos os registros de uma tabela mantendo sua estrutura, utiliza-se:', '["DELETE FROM tabela","DROP TABLE tabela","ALTER TABLE tabela","CREATE TABLE tabela"]'::jsonb, 0, 'DELETE remove registros e mantém a tabela. DROP TABLE exclui a tabela inteira (estrutura e dados); ALTER altera a estrutura; CREATE cria.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('bd11', 'bd-prog', 'Fácil', 'Um banco de dados relacional organiza as informações em:', '["Tabelas compostas por linhas e colunas","Arquivos de texto sem estrutura","Imagens e vídeos apenas","Pastas e subpastas do sistema operacional"]'::jsonb, 0, 'No modelo relacional, os dados ficam em tabelas (relações) formadas por linhas (registros) e colunas (atributos), relacionadas por chaves.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('bd12', 'bd-prog', 'Fácil', 'Na programação, uma variável é:', '["Um espaço na memória que armazena um valor que pode mudar durante a execução","Um valor que nunca se altera","Uma estrutura de repetição","Um tipo de protocolo de rede"]'::jsonb, 0, 'Variável é um nome associado a uma posição de memória cujo conteúdo pode mudar. Uma constante, por sua vez, mantém o valor fixo após a definição.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('bd13', 'bd-prog', 'Médio', 'A chave estrangeira (FK) em um banco de dados serve para:', '["Estabelecer relacionamento entre tabelas, referenciando a chave primária de outra tabela","Identificar unicamente cada registro na própria tabela","Criptografar os dados da tabela","Ordenar automaticamente os registros"]'::jsonb, 0, 'A chave estrangeira referencia a chave primária de outra tabela, criando o vínculo entre elas e garantindo a integridade referencial.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ia7', 'ia', 'Médio', 'O aprendizado de máquina (machine learning) é uma área da IA que:', '["Permite que sistemas aprendam padrões a partir de dados para fazer previsões ou decisões","Apenas armazena grandes volumes de dados","Substitui exclusivamente o hardware dos computadores","Gerencia a infraestrutura de redes"]'::jsonb, 0, 'Machine learning usa algoritmos que aprendem padrões nos dados, permitindo classificar, prever ou tomar decisões sem programação explícita para cada caso.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ia8', 'ia', 'Médio', 'Um risco associado ao uso indiscriminado de IA é:', '["A presença de vieses nos resultados e o uso indevido de dados pessoais","O aumento automático da segurança de todo o sistema","A eliminação total de erros humanos","A redução garantida de custos em qualquer cenário"]'::jsonb, 0, 'Modelos podem reproduzir vieses presentes nos dados e expor informações se dados sensíveis forem usados. Por isso, exige governança, revisão e conformidade com a LGPD.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ia9', 'ia', 'Fácil', 'A sigla LLM, no contexto de IA, significa:', '["Large Language Model (grande modelo de linguagem)","Long Logical Memory","Local Learning Machine","Linked List Model"]'::jsonb, 0, 'LLM designa Large Language Model, modelo treinado em grandes volumes de texto para compreender e gerar linguagem natural, base de assistentes como chatbots.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ia10', 'ia', 'Fácil', 'Ao usar IA generativa para produzir um documento oficial, recomenda-se:', '["Revisar e validar o conteúdo gerado antes de utilizá-lo","Publicar o texto imediatamente, sem revisão","Inserir dados pessoais sensíveis no prompt","Confiar totalmente na resposta, pois a IA não erra"]'::jsonb, 0, 'A IA pode gerar erros e alucinações; a responsabilidade final é humana. Deve-se revisar, conferir fontes e evitar inserir dados sensíveis.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sp8', 'suporte', 'Médio', 'Na gestão de serviços de TI, um incidente é:', '["Uma interrupção ou degradação não planejada de um serviço","Uma solicitação de novo equipamento","Uma mudança planejada na infraestrutura","Uma cópia de segurança programada"]'::jsonb, 0, 'Incidente é a interrupção não planejada ou queda de qualidade de um serviço. Pedidos de novos recursos são requisições de serviço, tratados de forma distinta.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sp9', 'suporte', 'Médio', 'Segundo a LGPD, o tratamento de dados pessoais deve observar:', '["Finalidade específica e uma base legal, como consentimento ou obrigação legal","Coleta ilimitada de dados sem justificativa","Livre uso de dados sensíveis sem restrições","Ausência de qualquer registro das operações"]'::jsonb, 0, 'A LGPD exige finalidade determinada e uma das bases legais (consentimento, cumprimento de obrigação legal, interesse público etc.), além de transparência e segurança.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sp10', 'suporte', 'Médio', 'De acordo com a LGPD, o titular dos dados é:', '["A pessoa natural a quem se referem os dados pessoais","A empresa que coleta os dados","O servidor onde os dados são armazenados","O software que processa os dados"]'::jsonb, 0, 'Titular é a pessoa natural a quem se referem os dados pessoais. O controlador decide sobre o tratamento e o operador realiza o tratamento em nome do controlador.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sp11', 'suporte', 'Fácil', 'No atendimento ao usuário, empatia e escuta ativa contribuem para:', '["Melhorar a comunicação e a resolução do problema","Aumentar o tempo de atendimento sem benefício","Reduzir o registro de chamados","Evitar que o usuário relate o problema"]'::jsonb, 0, 'Ouvir com atenção, demonstrar empatia e comunicar-se de forma clara fortalecem a confiança e ajudam a identificar corretamente a necessidade do usuário.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sp12', 'suporte', 'Médio', 'No Brasil, a autoridade responsável por fiscalizar e aplicar a LGPD é a:', '["ANPD (Autoridade Nacional de Proteção de Dados)","ANATEL","BACEN","CGU"]'::jsonb, 0, 'A ANPD é a autarquia federal responsável por zelar pela proteção de dados pessoais e por fiscalizar o cumprimento da LGPD. ANATEL regula telecomunicações, BACEN o sistema financeiro e a CGU o controle interno.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('hw12', 'hardware', 'Fácil', 'Qual porta é comumente utilizada para conectar monitor e transmite simultaneamente vídeo e áudio?', '["VGA","HDMI","PS/2","RJ-45"]'::jsonb, 1, 'A HDMI transmite vídeo e áudio por um único cabo. A VGA transmite apenas vídeo analógico, a PS/2 é usada para teclado/mouse antigos e a RJ-45 para cabos de rede.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('hw13', 'hardware', 'Médio', 'O overclocking consiste em:', '["Reduzir a temperatura do gabinete","Aumentar a frequência de operação de um componente acima do padrão de fábrica","Trocar o sistema de arquivos do disco","Instalar um segundo sistema operacional"]'::jsonb, 1, 'Overclocking eleva a frequência (clock) do processador, da memória ou da placa de vídeo além do padrão, aumentando o desempenho, mas também o calor e o consumo, exigindo refrigeração adequada.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('hw14', 'hardware', 'Difícil', 'A tecnologia NVMe, utilizada em SSDs modernos, é projetada para operar sobre a interface:', '["IDE/PATA","USB 2.0","PCI Express (PCIe)","PS/2"]'::jsonb, 2, 'O NVMe (Non-Volatile Memory Express) foi criado para explorar a alta velocidade do barramento PCIe, oferecendo desempenho muito superior ao dos SSDs SATA.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('so11', 'so', 'Fácil', 'No Windows, qual combinação de teclas abre a caixa Executar?', '["Win + E","Win + R","Ctrl + R","Alt + Tab"]'::jsonb, 1, 'Win + R abre a caixa Executar, onde é possível digitar comandos como cmd, notepad ou control. Win + E abre o Explorador de Arquivos.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('so12', 'so', 'Médio', 'No Linux, o comando chown é utilizado para:', '["Alterar o proprietário de arquivos e diretórios","Alterar permissões de leitura e escrita","Listar processos em execução","Criar partições no disco"]'::jsonb, 0, 'chown (change owner) altera o proprietário (e opcionalmente o grupo) de arquivos e diretórios. A alteração de permissões é feita com chmod.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('so13', 'so', 'Fácil', 'No Windows, o Explorador de Arquivos serve para:', '["Gerenciar arquivos, pastas e unidades de armazenamento","Editar imagens profissionalmente","Criar bancos de dados relacionais","Configurar regras de firewall"]'::jsonb, 0, 'O Explorador de Arquivos permite navegar, criar, mover, copiar e excluir arquivos e pastas, além de acessar unidades locais e de rede.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('rd13', 'redes', 'Fácil', 'Qual dispositivo converte os sinais digitais do computador em sinais adequados à linha de transmissão e vice-versa?', '["Switch","Modem","Repetidor","Firewall"]'::jsonb, 1, 'O modem (modulador/demodulador) converte sinais digitais em analógicos e vice-versa, permitindo a comunicação com a operadora. O switch interliga dispositivos e o firewall filtra tráfego.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('rd14', 'redes', 'Médio', 'A principal diferença entre TCP e UDP é que o TCP:', '["É orientado a conexão e confiável, com controle de entrega","É mais rápido por não corrigir erros","Não utiliza portas de comunicação","Só funciona em redes locais"]'::jsonb, 0, 'O TCP estabelece conexão, confirma a entrega e reordena pacotes, sendo confiável. O UDP não garante entrega nem ordem, mas é mais leve e rápido, usado em streaming e jogos.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('rd15', 'redes', 'Médio', 'Qual comando é utilizado para testar a conectividade com outro host em uma rede?', '["ping","mkdir","tar","chmod"]'::jsonb, 0, 'ping envia mensagens ICMP (echo request) e mede o tempo de resposta, ajudando a verificar se um host está acessível e a latência da rede.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ae12', 'escritorio', 'Fácil', 'No Excel, qual função retorna o maior valor de um intervalo?', '["MÍNIMO","MÁXIMO","MÉDIA","CONT.NÚM"]'::jsonb, 1, 'MÁXIMO retorna o maior valor do intervalo. MÍNIMO retorna o menor, MÉDIA calcula a média e CONT.NÚM conta células numéricas.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ae13', 'escritorio', 'Médio', 'No Excel, a alça de preenchimento serve para:', '["Copiar ou estender fórmulas e sequências para células vizinhas","Alterar a cor da fonte","Inserir gráficos automaticamente","Bloquear a planilha com senha"]'::jsonb, 0, 'Arrastar a alça de preenchimento (pequeno quadrado no canto da célula) propaga fórmulas, valores e sequências, ajustando referências relativas automaticamente.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ae14', 'escritorio', 'Fácil', 'A extensão padrão de uma apresentação criada no LibreOffice Impress é:', '[".odt",".ods",".odp",".odg"]'::jsonb, 2, 'ODP (Open Document Presentation) é o formato nativo do Impress. ODT é texto (Writer), ODS é planilha (Calc) e ODG é desenho (Draw).')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('in11', 'internet', 'Fácil', 'A sigla WWW significa:', '["World Wide Web","Web Wide World","World Web Work","Wide Web World"]'::jsonb, 0, 'WWW (World Wide Web) é o sistema de documentos interligados por hiperlinks acessível pela internet. Ela é um dos serviços disponíveis na rede, não a rede em si.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('in12', 'internet', 'Médio', 'Os cookies de navegador são:', '["Pequenos arquivos que armazenam informações para lembrar preferências e sessões","Programas antivírus embutidos no navegador","Cabos utilizados na conexão de rede","Endereços IP fixos dos servidores"]'::jsonb, 0, 'Cookies são pequenos dados gravados pelo navegador para manter sessões, preferências e personalizações. Alguns podem ser usados para rastreamento, por isso há controles de privacidade.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('in13', 'internet', 'Fácil', 'Ao usar a opção Responder a todos em um e-mail, a mensagem é enviada:', '["Somente ao remetente original","Ao remetente e a todos os demais destinatários do campo Para/Cc","A todos os contatos da agenda","Ao servidor de e-mail apenas"]'::jsonb, 1, 'Responder a todos envia a resposta ao remetente e também aos demais destinatários listados em Para e Cc. Use com cautela para não enviar a mensagem a quem não deveria.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sg11', 'seguranca', 'Fácil', 'Um cavalo de troia (trojan) caracteriza-se por:', '["Disfarçar-se de programa legítimo para enganar o usuário e executar ações maliciosas","Criptografar os dados e pedir resgate","Sobrecarregar um site com acessos","Apenas exibir anúncios publicitários"]'::jsonb, 0, 'O trojan se apresenta como um software útil ou legítimo, mas executa ações maliciosas, como abrir portas, roubar dados ou instalar outros malwares. Ransomware e DoS são categorias distintas.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sg12', 'seguranca', 'Médio', 'A criptografia assimétrica baseia-se no uso de:', '["Uma única chave compartilhada por todos","Um par de chaves: uma pública e uma privada","Apenas senhas de texto simples","Compactação de arquivos"]'::jsonb, 1, 'Na criptografia assimétrica, a chave pública cifra os dados e a chave privada correspondente os decifra (ou vice-versa para assinaturas), sem necessidade de compartilhar a chave privada.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sg13', 'seguranca', 'Médio', 'Um ataque de negação de serviço (DoS) tem como objetivo:', '["Sobrecarregar um serviço ou servidor até torná-lo indisponível","Roubar fisicamente o equipamento","Aumentar a velocidade da rede","Instalar atualizações no sistema"]'::jsonb, 0, 'O DoS (e sua variante distribuída, DDoS) envia grande volume de requisições para esgotar recursos, deixando o serviço indisponível para usuários legítimos.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('bd14', 'bd-prog', 'Fácil', 'Em SQL, qual cláusula é utilizada para filtrar registros em uma consulta?', '["ORDER BY","WHERE","GROUP BY","VALUES"]'::jsonb, 1, 'WHERE define a condição que os registros devem satisfazer para serem retornados. ORDER BY ordena, GROUP BY agrupa e VALUES insere dados.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('bd15', 'bd-prog', 'Médio', 'Em SQL, a cláusula ORDER BY é utilizada para:', '["Ordenar o resultado da consulta por uma ou mais colunas","Inserir novos registros","Criar chave primária","Excluir uma tabela"]'::jsonb, 0, 'ORDER BY classifica o resultado, podendo usar ASC (crescente, padrão) ou DESC (decrescente), por exemplo: SELECT * FROM alunos ORDER BY nome ASC.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('bd16', 'bd-prog', 'Médio', 'Em lógica de programação, a estrutura condicional if/else serve para:', '["Executar um bloco de código conforme uma condição seja verdadeira ou falsa","Repetir um bloco indefinidamente","Declarar apenas constantes","Criar tabelas em um banco de dados"]'::jsonb, 0, 'if/else permite escolher entre caminhos diferentes com base em uma condição booleana, controlando o fluxo do programa. Repetições são feitas com estruturas de laço (for, while).')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ia11', 'ia', 'Fácil', 'Assistentes como ChatGPT são exemplos de:', '["Bancos de dados relacionais","Ferramentas de IA generativa baseadas em grandes modelos de linguagem","Sistemas operacionais","Protocolos de rede"]'::jsonb, 1, 'ChatGPT e similares usam grandes modelos de linguagem (LLMs) para gerar respostas em linguagem natural, classificando-se como IA generativa.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ia12', 'ia', 'Médio', 'No aprendizado de máquina supervisionado, o modelo é treinado com:', '["Dados sem nenhum rótulo","Dados rotulados, com exemplos de entrada e saída esperada","Apenas imagens","Regras definidas manualmente pelo usuário"]'::jsonb, 1, 'O aprendizado supervisionado utiliza pares de entrada e saída esperada (rótulos) para que o modelo aprenda a mapear novos exemplos. O não supervisionado trabalha sem rótulos.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ia13', 'ia', 'Médio', 'A sigla PLN (ou NLP, em inglês) refere-se a:', '["Processamento de Linguagem Natural","Programação de Núcleos Lineares","Protocolo de Níveis Lógicos","Planejamento de Novas Linguagens"]'::jsonb, 0, 'PLN/NLP é o campo da IA dedicado à interação entre computadores e linguagem humana, abrangendo tradução, análise de sentimento, resumo e geração de texto.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sp13', 'suporte', 'Fácil', 'Na gestão de serviços de TI, um problema (problem) é:', '["A causa raiz de um ou mais incidentes","Uma solicitação de novo equipamento","Um backup programado","Um tipo de firewall"]'::jsonb, 0, 'O problema é a causa subjacente, ainda desconhecida ou não resolvida, que origina incidentes. Gerenciar problemas busca eliminá-los para evitar recorrências.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sp14', 'suporte', 'Médio', 'Segundo a LGPD, o controlador é:', '["A pessoa natural a quem se referem os dados","Quem toma as decisões sobre o tratamento de dados pessoais","O equipamento onde os dados ficam armazenados","O usuário final do sistema"]'::jsonb, 1, 'O controlador decide sobre as finalidades e os meios do tratamento de dados pessoais. O operador realiza o tratamento em nome do controlador, e o titular é a pessoa a quem os dados se referem.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sp15', 'suporte', 'Médio', 'É um direito do titular previsto na LGPD:', '["Solicitar a correção ou a exclusão de seus dados pessoais, observadas as hipóteses legais","Alterar os dados de outros titulares livremente","Exigir a exclusão de qualquer dado público sem análise","Impedir que a empresa cumpra obrigações legais"]'::jsonb, 0, 'A LGPD garante direitos como confirmação da existência de tratamento, acesso, correção, anonimização, portabilidade e exclusão de dados, respeitadas as bases legais e obrigações de retenção.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('hw15', 'hardware', 'Fácil', 'Qual componente armazena o firmware responsável pela inicialização do computador?', '["BIOS/UEFI","Memória cache","SSD","Fonte de alimentação"]'::jsonb, 0, 'A BIOS/UEFI é o firmware gravado na placa-mãe que inicializa o hardware e localiza o dispositivo de boot. A cache acelera a CPU, o SSD armazena arquivos e a fonte fornece energia.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('hw16', 'hardware', 'Médio', 'A principal diferença entre memória ROM e memória RAM é que a ROM:', '["É volátil e perde os dados ao desligar","É não volátil e mantém o conteúdo sem energia","Só existe em notebooks","É mais rápida que a memória cache"]'::jsonb, 1, 'A ROM é não volátil: mantém o conteúdo mesmo sem energia e costuma guardar o firmware. A RAM é volátil e perde os dados ao desligar, sendo usada como memória de trabalho.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('hw17', 'hardware', 'Médio', 'Quando o computador liga, não exibe imagem e emite bipes, esses bipes geralmente indicam:', '["Falha do sistema operacional","Códigos de diagnóstico de hardware emitidos pelo POST","Atualização do antivírus","Excesso de arquivos na Lixeira"]'::jsonb, 1, 'Os bipes fazem parte dos códigos de diagnóstico do POST. A quantidade e o padrão dos bipes variam conforme o fabricante da BIOS/UEFI e ajudam a identificar falhas como memória ou placa de vídeo.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('hw18', 'hardware', 'Difícil', 'O tipo de manutenção que substitui um componente antes da falha, com base no monitoramento de sua condição e vida útil, é a manutenção:', '["Corretiva","Preventiva","Preditiva","Emergencial"]'::jsonb, 2, 'A manutenção preditiva usa monitoramento e análise de dados (temperatura, vibração, desgaste) para prever falhas e intervir antes que ocorram. A preventiva é periódica e a corretiva ocorre após o defeito.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('so14', 'so', 'Fácil', 'No Windows, qual ferramenta é utilizada para gerenciar discos, partições e volumes?', '["Gerenciamento de Disco","Bloco de Notas","Paint","Calculadora"]'::jsonb, 0, 'O Gerenciamento de Disco permite criar, redimensionar, formatar e excluir partições e volumes, além de verificar o status dos discos. Os demais programas não têm essa função.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('so15', 'so', 'Médio', 'No Linux, o comando grep é utilizado para:', '["Buscar padrões de texto em arquivos ou na entrada padrão","Renomear arquivos","Criar usuários","Montar partições"]'::jsonb, 0, 'grep filtra linhas que correspondem a um padrão, por exemplo: grep erro arquivo.log. Renomear/mover usa mv, criar usuários usa useradd e montar partições usa mount.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('so16', 'so', 'Médio', 'No Windows, o UAC (Controle de Conta de Usuário) tem a função de:', '["Solicitar confirmação ou elevação de privilégios antes de ações administrativas","Aumentar a memória RAM disponível","Criar backups automáticos na nuvem","Gerenciar as impressoras da rede"]'::jsonb, 0, 'O UAC alerta e pede confirmação quando um programa tenta realizar alterações que exigem privilégios de administrador, reduzindo o impacto de softwares maliciosos.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('so17', 'so', 'Difícil', 'No Linux, qual comando exibe os processos em execução e o consumo de recursos em tempo real?', '["top","ls","cp","chmod"]'::jsonb, 0, 'top (ou htop, se instalado) mostra processos ativos, uso de CPU, memória e carga do sistema em tempo real. ls lista arquivos, cp copia e chmod altera permissões.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('rd16', 'redes', 'Fácil', 'Qual é a função do gateway padrão em uma rede?', '["Encaminhar o tráfego destinado a redes externas","Atribuir nomes aos computadores","Armazenar páginas web","Converter arquivos em PDF"]'::jsonb, 0, 'O gateway padrão é o endereço do roteador usado quando o destino não pertence à rede local. Ele encaminha os pacotes para outras redes, inclusive a internet.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('rd17', 'redes', 'Médio', 'Uma VPN (Virtual Private Network) serve para:', '["Criar um túnel criptografado sobre a internet, preservando a privacidade do tráfego","Aumentar a velocidade do processador","Substituir o antivírus","Formatar o disco rígido"]'::jsonb, 0, 'A VPN cria um túnel criptografado entre o dispositivo e o servidor VPN, protegendo os dados em trânsito e mascarando o IP de origem. Ela não substitui antivírus nem aumenta a CPU.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('rd18', 'redes', 'Médio', 'Um endereço IPv4 é composto por quantos bits?', '["16 bits","32 bits","64 bits","128 bits"]'::jsonb, 1, 'O IPv4 tem 32 bits, representados em quatro octetos (por exemplo, 192.168.0.1). O IPv6 usa 128 bits.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('rd19', 'redes', 'Difícil', 'A técnica NAT (Network Address Translation) permite:', '["Traduzir endereços IP privados em um endereço público para acesso à internet","Criptografar todo o tráfego da rede","Aumentar a largura de banda do link","Criar VLANs automaticamente"]'::jsonb, 0, 'O NAT traduz endereços privados da rede interna para um endereço público no roteador, permitindo que vários dispositivos compartilhem um único IP público. Criptografia e VLANs são conceitos distintos.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ae15', 'escritorio', 'Fácil', 'No Microsoft Excel, qual atalho salva a planilha?', '["Ctrl + B","Ctrl + S","Ctrl + P","Ctrl + X"]'::jsonb, 1, 'Ctrl + S salva o arquivo. Ctrl + B abre a busca (localizar), Ctrl + P imprime e Ctrl + X recorta o conteúdo selecionado.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ae16', 'escritorio', 'Médio', 'No Excel, a função SE (IF) é utilizada para:', '["Retornar um valor conforme uma condição seja verdadeira ou falsa","Somar intervalos","Ordenar dados","Inserir imagens"]'::jsonb, 0, 'A função SE testa uma condição e retorna um valor se verdadeira e outro se falsa, por exemplo: =SE(A1>=7;"Aprovado";"Reprovado"). Somar é SOMA, ordenar é um recurso de classificação.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ae17', 'escritorio', 'Médio', 'No Excel, uma Tabela Dinâmica serve para:', '["Resumir, organizar e analisar grandes volumes de dados","Criar mala direta","Compactar arquivos","Alterar a senha da planilha"]'::jsonb, 0, 'A Tabela Dinâmica (PivotTable) resume e cruza dados, permitindo agrupar, filtrar e calcular totais sem alterar a planilha original.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ae18', 'escritorio', 'Difícil', 'No Excel, a função PROCV não consegue retornar valores que estejam à esquerda da coluna de busca porque:', '["Ela procura na primeira coluna do intervalo e retorna valores de colunas à direita","O Excel não aceita números na busca","A célula precisa estar mesclada","Ela só funciona no LibreOffice"]'::jsonb, 0, 'O PROCV busca o valor na primeira coluna do intervalo e retorna de uma coluna à direita. Para buscar à esquerda, usam-se ÍNDICE/CORRESP ou, em versões mais novas, PROCX (XLOOKUP).')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('in14', 'internet', 'Fácil', 'Em uma mensagem de e-mail, o campo Assunto serve para:', '["Resumir o conteúdo da mensagem","Anexar arquivos","Definir o destinatário principal","Criptografar a mensagem"]'::jsonb, 0, 'O Assunto resume o tema da mensagem e ajuda o destinatário a identificar e priorizar o e-mail. Destinatários ficam em Para/Cc/Cco e anexos em campo próprio.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('in15', 'internet', 'Médio', 'Um link encurtado recebido por mensagem deve ser tratado com cautela porque:', '["Pode ocultar o destino real e levar a sites maliciosos","Sempre aumenta a velocidade da internet","Impede o uso de antivírus","Só funciona em computadores antigos"]'::jsonb, 0, 'Encurtadores escondem a URL original, dificultando saber para onde o link leva. É importante verificar a procedência e, se possível, pré-visualizar o destino antes de clicar.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('in16', 'internet', 'Médio', 'Computação em nuvem (cloud computing) consiste em:', '["Usar recursos de TI (armazenamento, processamento, software) via internet sob demanda","Guardar dados apenas em pen drives","Um tipo de cabo de rede","Um programa que só funciona offline"]'::jsonb, 0, 'Na nuvem, recursos como armazenamento, servidores e aplicativos são fornecidos pela internet, com elasticidade e pagamento conforme o uso (ou planos gratuitos).')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('in17', 'internet', 'Difícil', 'Ao acessar um site com HTTPS e ver o cadeado no navegador, isso indica que:', '["A conexão entre navegador e servidor é criptografada","O site é necessariamente confiável e livre de golpes","O site não utiliza cookies","Todo o conteúdo do site é verdadeiro"]'::jsonb, 0, 'O HTTPS garante criptografia e integridade da conexão, mas não atesta a idoneidade do site. Um site malicioso também pode usar HTTPS; é preciso avaliar o domínio e o contexto.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sg14', 'seguranca', 'Fácil', 'Qual é a finalidade de um backup?', '["Recuperar dados em caso de perda, falha ou ataque","Aumentar a velocidade do computador","Instalar programas automaticamente","Bloquear anúncios na internet"]'::jsonb, 0, 'O backup cria cópias de segurança para permitir a recuperação dos dados após exclusão acidental, falha de hardware, ransomware ou desastre. Deve ser testado e mantido atualizado.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sg15', 'seguranca', 'Médio', 'Um keylogger é um tipo de software que:', '["Registra as teclas digitadas para capturar senhas e dados","Cria backups automáticos","Filtra o tráfego da rede","Traduz nomes de domínio"]'::jsonb, 0, 'O keylogger monitora e registra o que é digitado, podendo roubar senhas e informações sensíveis. Antivírus, atualizações e cautela com programas desconhecidos ajudam a preveni-lo.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sg16', 'seguranca', 'Médio', 'Qual é a recomendação adequada para o uso de senhas?', '["Usar senhas longas, únicas por serviço e combinar com autenticação em dois fatores","Usar a mesma senha em todos os serviços","Usar apenas o primeiro nome","Compartilhar senhas por e-mail com colegas"]'::jsonb, 0, 'Senhas longas e exclusivas reduzem o impacto de vazamentos, e o 2FA adiciona uma camada extra. Reutilizar ou compartilhar senhas amplia os riscos.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sg17', 'seguranca', 'Difícil', 'A assinatura digital de um documento tem como objetivo garantir:', '["Autenticidade do autor e integridade do conteúdo","Que o documento é válido em qualquer país automaticamente","A compactação do arquivo","O aumento da velocidade de download"]'::jsonb, 0, 'A assinatura digital usa criptografia assimétrica e funções de hash para comprovar quem assinou e se o conteúdo foi alterado. Aspectos legais variam conforme a legislação e o certificado utilizado.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('bd17', 'bd-prog', 'Fácil', 'Em SQL, qual comando cria uma nova tabela?', '["CREATE TABLE","INSERT INTO","SELECT","UPDATE"]'::jsonb, 0, 'CREATE TABLE define uma nova tabela com suas colunas e tipos. INSERT insere dados, SELECT consulta e UPDATE atualiza registros.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('bd18', 'bd-prog', 'Médio', 'Em SQL, a palavra-chave DISTINCT é utilizada para:', '["Remover registros duplicados do resultado","Ordenar os registros","Agrupar por data","Criar índices"]'::jsonb, 0, 'SELECT DISTINCT retorna apenas valores únicos, eliminando linhas repetidas do resultado. Ordenação é feita com ORDER BY e agrupamento com GROUP BY.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('bd19', 'bd-prog', 'Médio', 'Uma linguagem de programação de alto nível caracteriza-se por:', '["Ser mais próxima da linguagem humana e independente dos detalhes do hardware","Ser escrita apenas em código binário","Ser um tipo de banco de dados","Ser um protocolo de rede"]'::jsonb, 0, 'Linguagens de alto nível (Python, Java, JavaScript) são mais legíveis e abstraem o hardware, sendo traduzidas por compiladores ou interpretadores. Linguagem de máquina é binária e de baixo nível.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('bd20', 'bd-prog', 'Difícil', 'Em SQL, qual cláusula permite filtrar resultados de grupos após o uso de GROUP BY?', '["WHERE","HAVING","ORDER BY","LIMIT"]'::jsonb, 1, 'O WHERE filtra linhas antes do agrupamento; o HAVING filtra os grupos após o GROUP BY, podendo usar funções de agregação, como HAVING COUNT(*) > 5.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ia14', 'ia', 'Fácil', 'Um chatbot é:', '["Um programa que conversa com o usuário, muitas vezes usando IA","Um tipo de hardware de rede","Um banco de dados relacional","Um antivírus"]'::jsonb, 0, 'Chatbots simulam conversas com o usuário para tirar dúvidas, atender e automatizar tarefas. Podem usar regras simples ou modelos de IA generativa.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ia15', 'ia', 'Médio', 'No contexto de IA, viés (bias) é:', '["A tendência do modelo a reproduzir distorções presentes nos dados de treinamento","Um erro de digitação no prompt","Um tipo de criptografia","Uma falha de energia"]'::jsonb, 0, 'Se os dados de treino contêm preconceitos ou desbalanceamentos, o modelo pode reproduzi-los, gerando resultados injustos. Por isso são necessários curadoria de dados e monitoramento.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ia16', 'ia', 'Médio', 'O aprendizado de máquina não supervisionado caracteriza-se por:', '["Treinar com dados sem rótulos, buscando padrões e agrupamentos","Treinar apenas com respostas prontas","Ser um tipo de senha","Uma técnica de backup"]'::jsonb, 0, 'No aprendizado não supervisionado não há saída esperada; o algoritmo busca estruturas e padrões nos dados, como agrupamentos (clusters) e redução de dimensionalidade.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ia17', 'ia', 'Difícil', 'Em machine learning, overfitting ocorre quando o modelo:', '["Se ajusta demais aos dados de treino e tem baixo desempenho em dados novos","Usa pouca memória durante o treino","Não aprende nenhum padrão","É mais rápido que o esperado"]'::jsonb, 0, 'No overfitting, o modelo memoriza particularidades do treino e perde capacidade de generalização. Técnicas como validação cruzada, regularização e mais dados ajudam a mitigar.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sp16', 'suporte', 'Fácil', 'Qual canal é geralmente utilizado para registrar e acompanhar solicitações de suporte?', '["Sistema de tickets/chamados","Fórum público de discussões","Redes sociais pessoais","Painéis de anúncios"]'::jsonb, 0, 'O sistema de tickets registra a solicitação, o histórico e o status, garantindo rastreabilidade e cumprimento de prazos. Redes sociais e fóruns não são canais formais de atendimento.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sp17', 'suporte', 'Médio', 'Em gestão de TI, um KPI é:', '["Um indicador-chave de desempenho","Um tipo de firewall","Uma linguagem de programação","Um modelo de banco de dados"]'::jsonb, 0, 'KPI (Key Performance Indicator) é um indicador usado para medir o desempenho de processos e serviços, como tempo médio de atendimento e taxa de resolução no primeiro contato.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sp18', 'suporte', 'Médio', 'Segundo a LGPD, o operador é:', '["Quem realiza o tratamento de dados em nome do controlador","O titular dos dados pessoais","A autoridade nacional de proteção de dados","O usuário final do sistema"]'::jsonb, 0, 'O operador trata dados pessoais em nome do controlador e conforme suas instruções. O controlador decide sobre o tratamento, o titular é a pessoa a quem os dados se referem e a ANPD fiscaliza.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sp19', 'suporte', 'Difícil', 'No ITIL, qual é a principal diferença entre incidente e requisição de serviço?', '["Incidente é uma interrupção ou degradação não planejada; requisição é um pedido comum de serviço","São exatamente sinônimos","Requisição é sempre uma falha grave","Incidente é apenas um elogio do usuário"]'::jsonb, 0, 'Incidente interrompe ou degrada um serviço e deve ser restaurado o quanto antes. Requisição de serviço é um pedido padronizado do usuário, como acesso, instalação ou informação, tratado por fluxo próprio.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('hw19', 'hardware', 'Médio', 'Qual das alternativas abaixo apresenta uma informação INCORRETA sobre a memória RAM?', '["É uma memória volátil, pois perde o conteúdo ao desligar o computador","Armazena temporariamente os dados e programas em execução","Mantém os dados gravados mesmo após a interrupção da energia elétrica","Quanto maior sua capacidade, mais programas podem ficar abertos simultaneamente, em geral"]'::jsonb, 2, 'Pegadinha clássica: a RAM é volátil e perde os dados sem energia. Quem mantém dados desligado é o armazenamento não volátil (HD, SSD, ROM). As demais alternativas são verdadeiras, mas o comando pede a INCORRETA.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('hw20', 'hardware', 'Médio', 'Sobre SSD e HD, assinale a alternativa correta.', '["O HD utiliza memória flash e não possui partes móveis","O SSD utiliza discos magnéticos giratórios, por isso é mais lento","O SSD utiliza memória flash, não possui partes móveis e costuma ser mais rápido que o HD","O SSD é volátil e precisa de energia para manter os dados"]'::jsonb, 2, 'O SSD usa memória flash, sem partes móveis: mais rápido, resistente e econômico. O HD usa discos magnéticos e cabeças de leitura/escrita. A banca troca as características dos dois.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('hw21', 'hardware', 'Difícil', 'Sobre RAID, assinale a alternativa INCORRETA.', '["RAID 0 distribui os dados entre discos (striping) para melhorar o desempenho","RAID 1 espelha os dados, oferecendo redundância","RAID 0 oferece redundância e protege os dados em caso de falha de um disco","RAID 5 utiliza paridade para permitir recuperação diante da falha de um disco"]'::jsonb, 2, 'RAID 0 NÃO tem redundância: se um disco falhar, os dados podem ser perdidos. RAID 1 espelha e RAID 5 usa paridade. O comando pede a INCORRETA.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('so18', 'so', 'Médio', 'No Linux, o comando chmod destina-se a:', '["Alterar o proprietário de arquivos e diretórios","Alterar as permissões de leitura, escrita e execução","Listar os arquivos do diretório atual","Encerrar um processo em execução"]'::jsonb, 1, 'chmod (change mode) altera permissões (rwx). Quem altera o proprietário é o chown; listar é ls; encerrar processo é kill. A banca troca chmod por chown.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('so19', 'so', 'Médio', 'No Windows 10/11, qual atalho abre diretamente o Gerenciador de Tarefas?', '["Ctrl + Alt + Del","Ctrl + Shift + Esc","Win + R","Alt + F4"]'::jsonb, 1, 'Ctrl + Shift + Esc abre direto o Gerenciador de Tarefas. Ctrl + Alt + Del abre a tela de segurança; Win + R abre o Executar; Alt + F4 fecha a janela ativa.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('so20', 'so', 'Médio', 'Assinale a alternativa correta sobre o princípio do menor privilégio.', '["Todos os usuários devem possuir perfil de administrador para agilizar o suporte","Cada usuário deve receber apenas as permissões necessárias às suas funções","As senhas devem ser compartilhadas entre a equipe de TI","O princípio se aplica apenas a servidores, nunca a estações de trabalho"]'::jsonb, 1, 'O menor privilégio limita cada usuário ao necessário para sua função, reduzindo riscos. Dar administrador a todos e compartilhar senhas são más práticas e aparecem como distratores.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('rd20', 'redes', 'Médio', 'Qual protocolo da camada de transporte é orientado à conexão e oferece entrega confiável?', '["UDP","TCP","IP","ICMP"]'::jsonb, 1, 'TCP é orientado à conexão (handshake) e confiável. UDP não tem conexão nem garantia; IP é da camada de rede; ICMP é usado para diagnóstico.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('rd21', 'redes', 'Médio', 'Sobre o modelo OSI, assinale a alternativa correta.', '["Possui 4 camadas, assim como o TCP/IP","A camada de transporte é responsável pelo roteamento entre redes","Possui 7 camadas, sendo a camada de rede responsável pelo endereçamento lógico e pelo roteamento","A camada física cuida da apresentação dos dados ao usuário"]'::jsonb, 2, 'O OSI tem 7 camadas; a camada de rede cuida do endereçamento lógico (IP) e do roteamento. O TCP/IP tem 4 camadas. A banca mistura OSI e TCP/IP e troca as funções das camadas.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('rd22', 'redes', 'Médio', 'Um estagiário precisa configurar o recebimento de e-mails mantendo as mensagens sincronizadas entre o computador e o celular. Qual protocolo deve utilizar?', '["POP3","IMAP","SMTP","HTTP"]'::jsonb, 1, 'IMAP mantém as mensagens no servidor e sincroniza entre dispositivos. POP3 baixa as mensagens; SMTP é para envio; HTTP é para páginas web.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ae19', 'escritorio', 'Médio', 'No Excel, a fórmula =$A$1+B1 contém, respectivamente, referências:', '["relativa e absoluta","absoluta e relativa","absoluta e mista","mista e relativa"]'::jsonb, 1, '$A$1 é absoluta (fixa coluna e linha); B1 é relativa (muda ao copiar). As mistas são $A1 ou A$1, que fixam apenas uma parte.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ae20', 'escritorio', 'Fácil', 'No LibreOffice, qual aplicativo corresponde ao Microsoft Excel e qual extensão padrão de planilha utiliza?', '["Writer, .odt","Impress, .odp","Calc, .ods","Base, .odb"]'::jsonb, 2, 'Calc equivale ao Excel e usa .ods (Open Document Spreadsheet). Writer = Word (.odt); Impress = PowerPoint (.odp); Base = Access (.odb).')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ae21', 'escritorio', 'Difícil', 'Sobre a função PROCV no Excel, assinale a alternativa INCORRETA.', '["Procura um valor na primeira coluna de um intervalo","Pode retornar o dado de uma coluna especificada da mesma linha","Só funciona para buscar valores na horizontal, em linhas","O argumento de correspondência exata pode ser indicado por FALSO ou 0"]'::jsonb, 2, 'PROCV é busca vertical (coluna); a busca horizontal é feita por PROCH. O comando pede a INCORRETA, então a alternativa que descreve busca horizontal é o gabarito.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('in18', 'internet', 'Fácil', 'O cadeado exibido ao lado do endereço HTTPS indica que:', '["o site foi auditado e é confiável","a conexão entre o navegador e o servidor é criptografada","o site não pode conter golpes","o computador está livre de vírus"]'::jsonb, 1, 'HTTPS usa TLS e criptografa a conexão. O cadeado não atesta a idoneidade do site nem indica que o computador está livre de malware. Pegadinha recorrente.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('in19', 'internet', 'Fácil', 'Ao enviar um e-mail, qual campo oculta os endereços dos destinatários entre si?', '["Para","Cc","Cco","Assunto"]'::jsonb, 2, 'Cco (cópia oculta / BCC) oculta os destinatários entre si. Cc mostra a todos quem foi copiado; Para é o destinatário principal; Assunto é o título da mensagem.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('in20', 'internet', 'Médio', 'Assinale a alternativa que apresenta, respectivamente, um exemplo de navegador e um de mecanismo de busca.', '["Google e Chrome","Firefox e Google","Bing e Edge","Chrome e Firefox"]'::jsonb, 1, 'Firefox é navegador e Google é mecanismo de busca. Chrome e Firefox são navegadores; Bing é buscador e Edge é navegador; a banca inverte os conceitos.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sg18', 'seguranca', 'Médio', 'Qual tipo de malware se autorreplica pela rede sem precisar de um arquivo hospedeiro?', '["Vírus","Worm","Trojan","Spyware"]'::jsonb, 1, 'O worm se autorreplica pela rede sem hospedeiro. O vírus depende de um arquivo/programa; o trojan se disfarça de legítimo; o spyware espiona o usuário.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sg19', 'seguranca', 'Médio', 'Sobre criptografia, assinale a alternativa correta.', '["Na criptografia simétrica, a mesma chave é usada para cifrar e decifrar","Na criptografia assimétrica, usa-se uma única chave secreta compartilhada","O hash permite recuperar o conteúdo original por meio de uma chave privada","A assinatura digital garante confidencialidade, mas não autenticidade"]'::jsonb, 0, 'Simétrica usa uma única chave; assimétrica usa par público/privado; hash é irreversível; assinatura digital garante autenticidade e integridade. A banca troca simétrica por assimétrica.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sg20', 'seguranca', 'Médio', 'Uma organização mantém 3 cópias dos dados, em 2 mídias diferentes, com 1 cópia fora do local. Essa prática corresponde à regra de backup:', '["2-2-2","3-2-1","1-2-3","5-3-1"]'::jsonb, 1, 'A regra 3-2-1 recomenda 3 cópias, em 2 mídias diferentes, com 1 cópia offsite. A banca costuma inverter os números para confundir.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('bd21', 'bd-prog', 'Médio', 'Qual comando SQL apaga completamente uma tabela, incluindo sua estrutura?', '["DELETE FROM tabela;","TRUNCATE TABLE tabela;","DROP TABLE tabela;","UPDATE tabela SET ...;"]'::jsonb, 2, 'DROP TABLE remove a tabela e sua estrutura. DELETE remove linhas (aceita WHERE); TRUNCATE esvazia a tabela mantendo a estrutura; UPDATE altera registros.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('bd22', 'bd-prog', 'Médio', 'Em SQL, qual cláusula filtra grupos após o uso do GROUP BY?', '["WHERE","HAVING","ORDER BY","JOIN"]'::jsonb, 1, 'HAVING filtra grupos depois do GROUP BY. WHERE filtra linhas antes do agrupamento; ORDER BY ordena; JOIN combina tabelas.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('bd23', 'bd-prog', 'Médio', 'Sobre chaves em bancos de dados relacionais, assinale a alternativa correta.', '["A chave primária pode conter valores nulos e duplicados","A chave estrangeira referencia a chave primária de outra tabela, garantindo integridade referencial","Uma tabela não pode ter chave primária composta","A chave estrangeira impede qualquer relacionamento entre tabelas"]'::jsonb, 1, 'A chave estrangeira referencia a primária de outra tabela e garante integridade referencial. A primária é única e não nula; pode ser composta (várias colunas).')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ia18', 'ia', 'Fácil', 'Quando um modelo de IA gera uma resposta plausível, mas incorreta, ocorre:', '["overfitting","alucinação","backup","criptografia"]'::jsonb, 1, 'Alucinação é a resposta plausível porém falsa ou imprecisa. Overfitting é o modelo decorar o treino e generalizar mal; backup e criptografia são conceitos de outra área.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ia19', 'ia', 'Médio', 'No aprendizado supervisionado, os dados de treinamento:', '["não possuem rótulos","possuem entrada e saída esperada (rótulos)","são usados apenas para recompensar um agente","dispensam avaliação de desempenho"]'::jsonb, 1, 'No supervisionado, cada exemplo tem entrada e saída esperada (rótulo). Sem rótulos é não supervisionado; recompensas caracterizam aprendizado por reforço.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ia20', 'ia', 'Médio', 'Assinale a alternativa correta sobre o uso ético de IA generativa no serviço público.', '["Pode-se inserir qualquer dado pessoal em ferramentas públicas, pois a resposta é automática","As respostas devem ser revisadas por um responsável humano antes de serem utilizadas","A IA substitui integralmente a responsabilidade do servidor","Não há necessidade de observar a LGPD ao usar IA"]'::jsonb, 1, 'O uso responsável exige revisão humana, proteção de dados (LGPD) e responsabilidade da instituição. Inserir dados pessoais sem base legal e delegar a decisão à IA são distratores.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sp20', 'suporte', 'Médio', 'No ITIL, um pedido de instalação de software feito por um usuário é classificado como:', '["incidente","requisição de serviço","problema","mudança emergencial"]'::jsonb, 1, 'Pedido padrão do usuário (instalação, acesso, informação) é requisição de serviço. Incidente é interrupção/degradação; problema é a causa dos incidentes.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sp21', 'suporte', 'Médio', 'Segundo a LGPD, quem decide sobre as finalidades e os meios do tratamento de dados pessoais?', '["O titular","O operador","O controlador","A ANPD"]'::jsonb, 2, 'O controlador decide sobre finalidades e meios do tratamento. O operador trata em nome do controlador; o titular é a pessoa a quem os dados se referem; a ANPD fiscaliza.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sp22', 'suporte', 'Fácil', 'Qual é uma boa prática no atendimento de suporte ao usuário?', '["Registrar o chamado no sistema de tickets, coletando informações e registrando a solicitação","Reiniciar o computador do usuário sem avisar","Compartilhar a senha do usuário com toda a equipe","Encerrar o atendimento sem registrar o que foi feito"]'::jsonb, 0, 'Registrar o chamado garante rastreabilidade, histórico e cumprimento de prazos. As demais alternativas violam boas práticas de atendimento e segurança.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptl1', 'pt-leitura', 'Fácil', 'A diferença entre compreensão e interpretação de um texto está em que:', '["compreender é extrair o que está no texto; interpretar é construir sentidos a partir de informações explícitas e implícitas, sem fugir das pistas textuais","compreender é inventar sentidos; interpretar é copiar o texto","ambas se limitam a localizar palavras soltas","interpretar dispensa o texto e depende apenas da opinião do leitor"]'::jsonb, 0, 'Compreensão localiza e decifra informações; interpretação vai além, construindo sentidos a partir das pistas do texto e do contexto. Interpretar não é inventar: é preciso respeitar o que o texto autoriza.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptl2', 'pt-leitura', 'Médio', 'Leia o trecho: ''Chovia forte naquela noite. João olhou para o guarda-chuva esquecido no canto e sorriu.'' Qual inferência é compatível com o texto?', '["João ficou preocupado porque não tinha guarda-chuva","O guarda-chuva poderia ser útil por causa da chuva","João não percebeu que estava chovendo","Chovia pouco e por isso João sorriu"]'::jsonb, 1, 'A chuva forte e o guarda-chuva esquecido permitem inferir que ele poderia ser útil. O texto não diz que João não tinha guarda-chuva (ele estava no canto), nem que não percebeu a chuva.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptl3', 'pt-leitura', 'Médio', 'A finalidade principal de uma bula de medicamento é:', '["narrar uma história de superação","orientar o uso seguro e correto do medicamento","convencer o leitor a comprar o produto por meio da emoção","divulgar a opinião pessoal do autor sobre saúde"]'::jsonb, 1, 'A bula tem função orientadora/instrucional: informar composição, indicações, posologia, contraindicações e cuidados. Não confunda finalidade (para que serve) com assunto (sobre o que fala).')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptl4', 'pt-leitura', 'Médio', 'Uma informação explícita, em um texto, é aquela que:', '["está claramente declarada na superfície textual","precisa ser deduzida de pistas do texto","depende apenas do conhecimento prévio do leitor","nunca aparece escrita no texto"]'::jsonb, 0, 'Informação explícita está declarada; informação implícita precisa ser inferida a partir de marcas textuais (conectivos, escolhas lexicais, contexto). A banca costuma trocar as duas.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptl5', 'pt-leitura', 'Difícil', 'Considere o enunciado: ''Embora estivesse frio, Pedro foi à praia.'' Pode-se inferir do texto que:', '["Pedro não foi à praia","fazer frio e ir à praia podiam ser vistos como situações contrárias","a praia estava fechada","Pedro sentiu calor"]'::jsonb, 1, 'O conectivo ''embora'' marca concessão: indica fato que poderia impedir a ação principal, mas não impede. O texto afirma que Pedro foi à praia, apesar do frio. Nada diz sobre a praia estar fechada ou sobre calor.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptl6', 'pt-leitura', 'Médio', 'O tema de um texto corresponde:', '["à ideia central sobre a qual o texto se desenvolve","à primeira palavra do texto","à opinião pessoal do leitor","aos exemplos isolados usados no texto"]'::jsonb, 0, 'Tema é o assunto/ideia central. Não confundir com título (que pode ser metafórico) nem com tese (ponto de vista defendido em textos argumentativos).')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptg1', 'pt-generos', 'Fácil', 'O gênero textual cuja finalidade predominante é instruir o leitor sobre como realizar uma tarefa, com verbos no imperativo e sequência de passos, é:', '["a receita culinária ou o manual de instruções","a crônica humorística","o poema lírico","a reportagem investigativa"]'::jsonb, 0, 'Gêneros instrucionais (receita, manual, bula, tutorial) apresentam organização sequencial e verbos no imperativo. A finalidade é orientar a execução de uma tarefa.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptg2', 'pt-generos', 'Médio', 'A notícia e a reportagem diferem, entre outros aspectos, porque:', '["a notícia é sempre ficcional; a reportagem é sempre em verso","a notícia costuma ser mais breve e centrada no fato, enquanto a reportagem aprofunda o tema com contextualização, dados e fontes","ambas dispensam a função informativa","a reportagem nunca apresenta opinião ou fontes"]'::jsonb, 1, 'Notícia: relato factual, objetivo e conciso, geralmente respondendo o quê, quem, quando, onde, como e por quê. Reportagem: aprofundamento, contexto, dados, entrevistas e, às vezes, análise.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptg3', 'pt-generos', 'Médio', 'Um texto dissertativo-argumentativo caracteriza-se por:', '["narrar uma sequência de acontecimentos com personagens e tempo","defender um ponto de vista com argumentos, organizado em tese, desenvolvimento e conclusão","descrever apenas características físicas de um objeto","listar passos para executar uma tarefa"]'::jsonb, 1, 'O dissertativo-argumentativo defende uma tese com argumentos e chega a uma conclusão. Narrar fatos é do tipo narrativo; caracterizar é do descritivo; ensinar procedimentos é do instrucional.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptg4', 'pt-generos', 'Médio', 'A coerência textual diz respeito:', '["apenas à correção ortográfica das palavras","ao uso de conectivos na superfície do texto","ao sentido global do texto, à relação lógica entre as ideias e à ausência de contradições","à quantidade de parágrafos"]'::jsonb, 2, 'Coerência é a lógica global do texto (ideias que se relacionam e não se contradizem). Coesão é a articulação na superfície (conectivos, pronomes, repetição, substituição). A banca troca as duas.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptg5', 'pt-generos', 'Médio', 'A sequência de acontecimentos de uma narração, com situação inicial, complicação, clímax e desfecho, é chamada de:', '["enredo","tese","argumento","descrição"]'::jsonb, 0, 'Enredo é a trama narrada, com seus conflitos e desfecho. Tese e argumento pertencem ao texto argumentativo; descrição caracteriza seres, objetos ou cenários.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptg6', 'pt-generos', 'Difícil', 'Sobre a organização de um texto argumentativo, assinale a alternativa correta.', '["A tese é sempre a conclusão e não pode aparecer no início","Os argumentos devem ser organizados de modo a sustentar a tese, com progressão e relação lógica entre as partes","A conclusão deve introduzir um assunto totalmente novo, sem relação com a tese","A coerência é dispensável desde que haja conectivos"]'::jsonb, 1, 'Os argumentos sustentam a tese e o texto precisa progredir de forma lógica. A tese pode aparecer no início ou no fim; a conclusão deve retomar a tese, sem trazer assunto desconectado; conectivos não substituem coerência.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptc1', 'pt-coesao', 'Fácil', 'Em ''Maria comprou um livro. Ela adora ler.'', o pronome ''Ela'' retoma:', '["o livro","Maria","a leitura","a compra"]'::jsonb, 1, 'O pronome ''Ela'' faz referência anafórica a Maria, termo já mencionado. A referenciação por pronomes evita repetições e garante a coesão do texto.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptc2', 'pt-coesao', 'Médio', 'No período ''Estudou muito, portanto foi aprovado'', o conectivo ''portanto'' estabelece relação de:', '["causa","conclusão","oposição","condição"]'::jsonb, 1, '''Portanto'' é conectivo conclusivo: apresenta uma conclusão em relação à ideia anterior. Causa seria ''porque''; oposição seria ''mas''; condição seria ''se''.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptc3', 'pt-coesao', 'Médio', 'Em ''Embora estivesse cansado, terminou o trabalho'', o conectivo ''embora'' introduz ideia de:', '["concessão","causa","finalidade","conclusão"]'::jsonb, 0, '''Embora'' marca concessão: um fato que poderia impedir a ação principal, mas não impede. É uma das relações mais cobradas em provas.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptc4', 'pt-coesao', 'Médio', 'Leia: ''O time jogou mal. Consequentemente, perdeu a partida.'' O conectivo ''consequentemente'' indica:', '["oposição","consequência","alternância","explicação"]'::jsonb, 1, '''Consequentemente'' e ''por isso'' indicam consequência do que foi dito antes. Oposição seria ''mas''; alternância seria ''ou''; explicação seria ''pois''.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptc5', 'pt-coesao', 'Médio', 'Assinale a alternativa em que o conectivo foi empregado com valor de CAUSA.', '["Saiu cedo, mas chegou atrasado.","Como choveu forte, as aulas foram suspensas.","Se estudar, será aprovado.","Apesar do frio, saiu de casa."]'::jsonb, 1, 'Em ''Como choveu forte, as aulas foram suspensas'', ''como'' tem valor causal (porque choveu forte). ''Mas'' e ''apesar'' indicam oposição/concessão; ''se'' indica condição.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptc6', 'pt-coesao', 'Difícil', 'Em ''João disse a Pedro que seu carro estava sujo'', há ambiguidade no pronome ''seu'', pois:', '["não está claro se o carro é de João ou de Pedro","o pronome não existe em português","o verbo não aceita complemento","a frase não tem sujeito"]'::jsonb, 0, 'O possessivo ''seu'' pode remeter tanto a João quanto a Pedro, gerando ambiguidade. É um problema de coesão/referenciação, que uma reescrita pode resolver (ex.: o carro de Pedro).')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptr1', 'pt-recursos', 'Médio', 'Em ''Não posso deixar de dizer que você está errado'', a expressão ''não posso deixar de'' produz o sentido de:', '["negar que você esteja errado","reforçar o dever de dizer que você está errado","indicar dúvida","expressar concessão"]'::jsonb, 1, 'A dupla negação ''não... deixar de'' não anula a afirmação: equivale a ''tenho de dizer'', reforçando a obrigação de dizer. A banca explora o sentido resultante da combinação de negativas.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptr2', 'pt-recursos', 'Médio', 'Em ''O menino que correu ganhou a prova'', o vocábulo ''que'' retoma:', '["a prova","o menino","correu","ganhou"]'::jsonb, 1, '''Que'' é pronome relativo e retoma o antecedente ''o menino'' (o menino correu / o menino ganhou a prova). Nem todo ''que'' é pronome relativo: também pode ser conjunção.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptr3', 'pt-recursos', 'Médio', 'Em ''O professor, que era exigente, aprovou todos'', as vírgulas indicam que a oração ''que era exigente'':', '["restringe o sentido, indicando que só o professor exigente aprovou","explica/acrescenta informação sobre o professor, sendo uma oração adjetiva explicativa","enumera vários professores","é um vocativo"]'::jsonb, 1, 'Com vírgulas, a oração adjetiva é explicativa (acrescenta informação). Sem vírgulas, ''O professor que era exigente aprovou todos'' seria restritiva, limitando o antecedente. A pontuação muda o sentido.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptr4', 'pt-recursos', 'Médio', 'Em ''Farei o relatório amanhã'', a forma verbal ''farei'' expressa:', '["ação concluída no passado","ação futura em relação ao momento da fala","ação habitual no presente","hipótese irreal no passado"]'::jsonb, 1, '''Farei'' é futuro do presente do indicativo, indicando ação posterior ao momento da fala. ''Ação habitual'' seria presente; ''concluída no passado'' seria pretérito perfeito.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptr5', 'pt-recursos', 'Médio', 'No período ''Choveu muito; as ruas ficaram alagadas.'', o ponto e vírgula foi usado para:', '["separar apenas itens de uma enumeração","separar orações relacionadas, marcando pausa intermediária e ligação de sentido","introduzir uma explicação","encerrar o texto"]'::jsonb, 1, 'O ponto e vírgula separa orações ou itens, com pausa maior que a vírgula e menor que o ponto, mantendo a relação de sentido. Aqui há relação de consequência entre as orações.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptr6', 'pt-recursos', 'Difícil', 'Em ''Se eu tivesse estudado, teria passado'', as formas verbais ''tivesse estudado'' e ''teria passado'' expressam, respectivamente:', '["fato real no presente e futuro","hipótese irreal no passado e consequência hipotética","ação habitual e ordem","certeza do passado e presente"]'::jsonb, 1, '''Tivesse estudado'' (pretérito mais-que-perfeito composto do subjuntivo) aponta hipótese não realizada no passado; ''teria passado'' (futuro do pretérito composto) indica a consequência hipotética.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptv1', 'pt-variacao', 'Fácil', 'A variação linguística que ocorre quando uma pessoa muda a forma de falar conforme a situação (formal ou informal) é chamada de variação:', '["diatópica (regional)","diastrática (social)","diafásica (estilo/situação)","histórica"]'::jsonb, 2, 'Diafásica = registro/estilo conforme a situação comunicativa. Diatópica = região; diastrática = grupo social; histórica = mudança ao longo do tempo.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptv2', 'pt-variacao', 'Médio', 'Em uma redação oficial, espera-se o uso de:', '["gírias e abreviações típicas da internet","norma padrão, clareza e adequação ao contexto formal","linguagem regional fechada, incompreensível aos demais","frases incompletas e ambíguas"]'::jsonb, 1, 'A redação oficial exige norma padrão, clareza, objetividade e adequação à situação formal. Gírias, abreviações e ambiguidades comprometem a comunicação institucional.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptv3', 'pt-variacao', 'Médio', 'Dizer que ''não existe erro na fala, mas inadequação à norma'' significa que:', '["todas as variedades são legítimas como sistemas linguísticos, mas a norma padrão é exigida em contextos formais","ninguém precisa aprender a norma padrão","a fala dos jovens é sempre errada","a escrita deve reproduzir exatamente a oralidade"]'::jsonb, 0, 'Cada variedade tem regras próprias e é legítima. O que existe é adequação ou inadequação ao contexto (formal/informal). Em situações que exigem o padrão, espera-se a norma prestigiada.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptv4', 'pt-variacao', 'Médio', 'O preconceito linguístico caracteriza-se por:', '["valorizar a diversidade de variedades","julgar negativamente determinadas variedades com base em critérios sociais, e não linguísticos","descrever cientificamente as regras da língua","adequar a linguagem ao contexto"]'::jsonb, 1, 'Preconceito linguístico é o julgamento negativo de uma variedade (sotaque, gíria, fala rural) por razões sociais, tratando diferença como inferioridade. Não se confunde com adequação ao contexto.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptv5', 'pt-variacao', 'Médio', 'Assinale a alternativa em que há adequação da linguagem à situação comunicativa.', '["Mensagem a um ministro: ''E aí, mano, tá tudo certo?''","E-mail a um professor: ''Prezado professor, envio em anexo o trabalho solicitado.''","Relatório técnico: ''O bagulho deu ruim.''","Prova oficial: ''Vou te mandar a resposta depois.''"]'::jsonb, 1, 'O e-mail ao professor usa registro formal e cortês, adequado à situação. As demais alternativas empregam linguagem incompatível com o contexto institucional ou acadêmico.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptv6', 'pt-variacao', 'Médio', 'Sobre oralidade e escrita, assinale a alternativa correta.', '["A escrita é apenas a transcrição mecânica da fala","Oralidade e escrita são modalidades distintas, com características próprias, e não há hierarquia de valor entre elas","A fala é sempre mais complexa que a escrita","Não existe variação na língua escrita"]'::jsonb, 1, 'Fala e escrita são modalidades diferentes, cada uma com estratégias próprias; nenhuma é superior à outra. A escrita não é mera transcrição da fala e também apresenta variação.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptw1', 'pt-reescrita', 'Médio', 'Parafrasear um texto significa:', '["copiá-lo integralmente","reescrevê-lo com outras palavras, preservando o sentido essencial","resumi-lo a uma única palavra","mudar seu sentido intencionalmente"]'::jsonb, 1, 'Paráfrase é a reescrita que mantém o sentido essencial com outras palavras e construções. Copiar é transcrição; alterar o sentido desvirtua a paráfrase.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptw2', 'pt-reescrita', 'Médio', 'Assinale a frase com concordância verbal correta.', '["Fazem dez anos que ele partiu.","Faz dez anos que ele partiu.","Houveram muitos acidentes na estrada.","Aconteceram um acidente na estrada."]'::jsonb, 1, '''Fazer'' indicando tempo decorrido e ''haver'' indicando existência são impessoais e ficam no singular: ''Faz dez anos'', ''Houve muitos acidentes''. Já ''acontecer'' concorda com o sujeito: ''Aconteceu um acidente''.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptw3', 'pt-reescrita', 'Médio', 'Assinale a alternativa em que o acento grave (crase) está empregado corretamente.', '["Vou à escola.","Vou à pé.","Entreguei o livro à ele.","Fui à Brasília."]'::jsonb, 0, 'Crase = preposição ''a'' + artigo ''a'' antes de palavra feminina determinada: ''Vou à escola''. Não há crase antes de palavra masculina (''a pé''), de pronome pessoal (''a ele'') nem de nome de cidade sem artigo (''a Brasília'').')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptw4', 'pt-reescrita', 'Médio', 'Assinale a frase em que a vírgula está empregada corretamente.', '["Mesmo cansado, o aluno terminou a prova.","O aluno, terminou a prova mesmo cansado.","Terminou, a prova mesmo cansado o aluno.","Mesmo, cansado o aluno terminou a prova."]'::jsonb, 0, 'A oração adverbial deslocada (''Mesmo cansado'') é separada por vírgula. As demais vírgulas separam indevidamente sujeito e verbo ou verbo e complemento.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptw5', 'pt-reescrita', 'Médio', 'Assinale a alternativa com regência verbal correta conforme a norma padrão.', '["Assisti o filme ontem.","Assisti ao filme ontem.","Preferi mais estudar do que descansar.","Obedeceu seu pai."]'::jsonb, 1, 'No sentido de ver/presenciar, ''assistir'' exige a preposição ''a'': ''Assisti ao filme''. ''Preferir'' não admite ''mais'' (preferir X a Y); ''obedecer'' pede ''a'' (obedeceu ao pai).')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptw6', 'pt-reescrita', 'Difícil', 'Considere: ''Não se pode negar que os avanços tecnológicos trouxeram benefícios, mas também geraram desafios.'' Qual reescrita preserva o sentido original?', '["Os avanços tecnológicos trouxeram apenas benefícios, sem desafios.","Embora os avanços tecnológicos tenham trazido benefícios, também geraram desafios.","Os avanços tecnológicos não trouxeram benefícios, portanto geraram desafios.","Os avanços tecnológicos geraram desafios, pois não trouxeram benefícios."]'::jsonb, 1, 'O original reconhece benefícios e, ao mesmo tempo, desafios (oposição/adição). ''Embora... também'' mantém esse contraste com adição. As demais alternativas distorcem o sentido (só benefícios ou nenhum benefício).')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('hw22', 'hardware', 'Médio', 'A memória cache tem como principal função:', '["Controlar a energia fornecida pela fonte","Guardar temporariamente dados e instruções de uso frequente, reduzindo o tempo de acesso à RAM","Armazenar dados permanentemente","Conectar o computador à internet"]'::jsonb, 1, 'A cache é uma memória rápida e pequena, próxima à CPU, que guarda dados e instruções usados com frequência para reduzir a espera pela RAM. Não é permanente nem controla energia.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('hw23', 'hardware', 'Fácil', 'A placa-mãe é responsável por:', '["Executar o sistema operacional","Armazenar arquivos do usuário","Interligar e permitir a comunicação entre CPU, memória, discos e periféricos","Converter energia AC em DC"]'::jsonb, 2, 'A placa-mãe interliga os componentes e permite a comunicação entre eles. Quem executa o SO é o conjunto CPU/memória; arquivos ficam em mídias de armazenamento; a fonte converte AC em DC.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('hw24', 'hardware', 'Médio', 'Qual é a função da BIOS/UEFI?', '["Inicializar o hardware e localizar o sistema operacional durante o boot","Gerenciar arquivos e pastas do Windows","Impedir acessos não autorizados à rede","Compactar dados do HD"]'::jsonb, 0, 'BIOS/UEFI realiza o POST, inicializa os componentes e localiza o gerenciador de boot para carregar o sistema operacional. Gerenciar arquivos é do SO; segurança de rede é do firewall.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('hw25', 'hardware', 'Médio', 'Sobre a memória ROM, assinale a alternativa correta.', '["É volátil e perde os dados ao desligar","É usada como principal memória de trabalho","Só existe em computadores sem disco rígido","É não volátil e costuma guardar o firmware do sistema"]'::jsonb, 3, 'A ROM é não volátil: mantém o conteúdo sem energia e costuma guardar o firmware (BIOS/UEFI). A memória de trabalho é a RAM; a ROM existe nos mais variados equipamentos.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('hw26', 'hardware', 'Médio', 'Um usuário reclama que o computador está desligando sozinho após alguns minutos de uso pesado. Qual suspeita é mais adequada?', '["Excesso de arquivos na área de trabalho","Falta de refrigeração ou fonte inadequada, causando superaquecimento","Senha fraca do Windows","Navegador desatualizado"]'::jsonb, 1, 'Desligamentos em uso pesado sugerem superaquecimento ou fonte insuficiente. Arquivos na área de trabalho, senha fraca e navegador desatualizado não causam esse sintoma típico de hardware.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('hw27', 'hardware', 'Fácil', 'Qual alternativa apresenta corretamente um dispositivo de entrada e um de saída, respectivamente?', '["Monitor e teclado","Mouse e caixa de som","Scanner e impressora","Microfone e webcam"]'::jsonb, 2, 'Scanner é entrada (digitaliza) e impressora é saída (imprime). Monitor, mouse, caixa de som e webcam estão trocados nas demais alternativas.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('so21', 'so', 'Médio', 'No Windows, o que é o UAC (Controle de Conta de Usuário)?', '["Um tipo de antivírus","Um sistema de arquivos","Um navegador","Pede confirmação/elevação de privilégios antes de ações administrativas"]'::jsonb, 3, 'O UAC exibe um aviso solicitando confirmação ou credenciais de administrador antes de alterações que exigem privilégios elevados, ajudando a prevenir ações maliciosas.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('so22', 'so', 'Fácil', 'No Linux, qual comando exibe o caminho do diretório atual?', '["cd","pwd","ls","mkdir"]'::jsonb, 1, 'pwd (print working directory) mostra o caminho completo do diretório atual. cd altera de diretório; ls lista; mkdir cria diretório.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('so23', 'so', 'Médio', 'No Linux, qual comando altera o proprietário de um arquivo ou diretório?', '["chmod","chgrp","chown","passwd"]'::jsonb, 2, 'chown (change owner) altera o proprietário (e grupo). chmod altera permissões; chgrp altera o grupo; passwd altera senha.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('so24', 'so', 'Médio', 'No Linux, para buscar a palavra ''erro'' dentro de um arquivo de log, qual comando é mais adequado?', '["grep","ls","cp","rm"]'::jsonb, 0, 'grep busca padrões de texto em arquivos ou na entrada padrão, filtrando linhas que contêm o termo. ls lista, cp copia e rm remove.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('so25', 'so', 'Médio', 'No Windows, o sistema de arquivos NTFS oferece recursos como:', '["Apenas armazenamento em nuvem","Permissões de segurança, journaling e criptografia","Execução nativa de programas Linux sem emulação","Compactação de rede"]'::jsonb, 1, 'NTFS é o sistema de arquivos moderno do Windows, com permissões, journaling, criptografia (EFS) e cotas. Armazenamento em nuvem e rede são outros conceitos.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('so26', 'so', 'Difícil', 'Ao reinstalar o Windows, qual afirmação é correta sobre a preservação de arquivos?', '["A instalação do Windows apaga sempre todas as partições do disco sem opção","Não é necessário backup porque o Windows restaura tudo da nuvem","Backup não é recomendado antes de instalar","A formatação da partição onde o sistema será instalado apaga os dados apenas dela; arquivos em outras partições não são apagados automaticamente, mas devem ter backup"]'::jsonb, 3, 'Em regra, a formatação atinge a partição escolhida para o sistema; outras partições não são apagadas automaticamente. Ainda assim, backup prévio é indispensável diante de riscos de erro humano ou falha.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('rd23', 'redes', 'Fácil', 'Qual dispositivo encaminha pacotes entre redes diferentes com base no endereço IP?', '["Hub","Switch","Roteador","Repetidor"]'::jsonb, 2, 'O roteador atua na camada de rede e escolhe rotas com base no endereço IP. Hub e repetidor apenas repetem sinais; o switch encaminha frames por MAC na camada 2.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('rd24', 'redes', 'Médio', 'O protocolo DNS tem por função:', '["Atribuir automaticamente endereços IP","Criptografar o tráfego web","Transferir arquivos entre computadores","Traduzir nomes de domínio em endereços IP"]'::jsonb, 3, 'DNS (Domain Name System) resolve nomes como exemplo.com para endereços IP. Quem atribui IP automaticamente é o DHCP; criptografia web é TLS; transferência de arquivos é FTP e afins.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('rd25', 'redes', 'Médio', 'O protocolo DHCP é utilizado para:', '["Traduzir nomes de domínio em IP","Atribuir automaticamente IP, máscara, gateway e DNS aos dispositivos","Sincronizar e-mails","Proteger a rede contra vírus"]'::jsonb, 1, 'DHCP distribui automaticamente configuração de rede (IP, máscara, gateway e DNS). DNS traduz nomes; e-mail usa SMTP/POP3/IMAP; antivírus é outra categoria.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('rd26', 'redes', 'Médio', 'O que é uma VPN?', '["Um tipo de cabo de rede","Um protocolo de e-mail","Rede privada virtual que cria um túnel criptografado sobre uma rede pública","Um sistema de arquivos em rede local"]'::jsonb, 2, 'VPN (Virtual Private Network) estabelece um túnel criptografado sobre uma rede pública, protegendo os dados em trânsito e permitindo acesso remoto seguro.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('rd27', 'redes', 'Médio', 'Qual faixa de endereços IP é reservada para redes privadas?', '["8.8.8.0/24","200.1.0.0/16","192.168.0.0/16","172.32.0.0/16"]'::jsonb, 2, 'As faixas privadas são 10.0.0.0/8, 172.16.0.0/12 e 192.168.0.0/16. 8.8.8.0/24 e 200.1.0.0/16 são públicas; 172.32.0.0/16 está fora do /12 privado.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('rd28', 'redes', 'Difícil', 'Sobre IPv6, assinale a alternativa correta.', '["Utiliza endereços de 32 bits como o IPv4","Utiliza endereços de 128 bits, ampliando a disponibilidade de endereços em relação ao IPv4","Não suporta configuração automática de endereços","Foi criado para substituir o TCP pelo UDP"]'::jsonb, 1, 'IPv6 usa 128 bits (contra 32 bits do IPv4), ampliando enormemente o espaço de endereçamento, e suporta autoconfiguração (SLAAC). Não substitui TCP por UDP.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ae22', 'escritorio', 'Fácil', 'No Excel, a função SE tem como objetivo:', '["Somar um intervalo","Procurar um valor em uma tabela","Retornar um valor conforme uma condição seja verdadeira ou falsa","Contar células vazias"]'::jsonb, 2, 'SE(condição; valor_se_verdadeiro; valor_se_falso) retorna um valor conforme a condição. Somar é SOMA; procurar é PROCV/PROCH; contar é CONT.NÚM/CONT.VALORES.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ae23', 'escritorio', 'Fácil', 'No Excel, a fórmula =MÉDIA(A1:A4) calcula:', '["A soma dos valores","A média aritmética dos valores do intervalo","O maior valor","A quantidade de células preenchidas"]'::jsonb, 1, 'MÉDIA soma os valores numéricos e divide pela quantidade, dando a média aritmética. Soma é SOMA; maior valor é MÁXIMO; contagem é CONT.NÚM.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ae24', 'escritorio', 'Médio', 'Para manter linhas e colunas visíveis ao rolar uma planilha no Excel, utiliza-se o recurso de:', '["Congelar Painéis","Mala Direta","Tabela Dinâmica","Subtotal"]'::jsonb, 0, 'Congelar Painéis fixa linhas e/ou colunas para que permaneçam visíveis durante a rolagem. Mala direta é do Word; tabela dinâmica resume dados; subtotal agrega valores.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ae25', 'escritorio', 'Fácil', 'No LibreOffice Writer, a extensão padrão dos documentos de texto é:', '[".docx",".ods",".odp",".odt"]'::jsonb, 3, 'Writer usa .odt (Open Document Text). .ods é do Calc, .odp do Impress e .docx é o formato do Word (também compatível com o Writer).')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ae26', 'escritorio', 'Médio', 'Para apagar apenas o conteúdo das células, mantendo a estrutura e a formatação no Excel, o usuário deve usar:', '["Limpar Conteúdos","Excluir Células","Excluir Planilha","Salvar Como"]'::jsonb, 0, 'Limpar Conteúdos apaga os dados sem remover células nem formatação. Excluir Células remove a célula e desloca as vizinhas; Excluir Planilha apaga a planilha inteira.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ae27', 'escritorio', 'Médio', 'Em uma planilha, a célula A1 contém 10 e B1 contém =A1*2. Se A1 for alterada para 15, o valor de B1 será:', '["10","15","20","30"]'::jsonb, 3, 'A fórmula referencia A1 dinamicamente e é recalculada: 15 * 2 = 30. Como B1 não foi transformada em valor fixo, ela acompanha a alteração de A1.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('in21', 'internet', 'Fácil', 'O que significa a sigla WWW?', '["World Wide Web","Wide Web World","Web World Wide","World Web Wide"]'::jsonb, 0, 'WWW significa World Wide Web: sistema de documentos interligados por hiperlinks, acessados por navegadores.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('in22', 'internet', 'Médio', 'O que são cookies no navegador?', '["Vírus que apagam arquivos","Pequenos arquivos que armazenam dados de sessão e preferências do usuário","Programas que aceleram a internet","Endereços IP inválidos"]'::jsonb, 1, 'Cookies são pequenos arquivos gravados pelo site no navegador para lembrar sessões, preferências e outras informações. Não são vírus nem aceleram a conexão.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('in23', 'internet', 'Fácil', 'Qual protocolo é usado para o ENVIO de mensagens de e-mail?', '["POP3","IMAP","SMTP","FTP"]'::jsonb, 2, 'SMTP (Simple Mail Transfer Protocol) envia mensagens. POP3 e IMAP são usados para recebimento; FTP transfere arquivos.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('in24', 'internet', 'Médio', 'O modo anônimo/privado do navegador:', '["Torna o usuário totalmente anônimo na internet","Criptografa todo o tráfego da máquina","Impede a instalação de cookies por qualquer site","Evita o registro local do histórico, mas não torna o usuário invisível na rede"]'::jsonb, 3, 'O modo anônimo evita que o navegador guarde histórico, cookies e formulários localmente. O IP continua visível na rede e o provedor pode registrar o acesso, portanto não há anonimato total.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('in25', 'internet', 'Fácil', 'A computação em nuvem caracteriza-se por:', '["Uso de recursos de TI sob demanda via internet","Execução de programas apenas sem conexão","Armazenamento exclusivo em disquetes","Eliminação da necessidade de redes"]'::jsonb, 0, 'Nuvem é o fornecimento de recursos de TI (armazenamento, processamento, software) sob demanda via internet, com elasticidade e pagamento conforme o uso.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('in26', 'internet', 'Médio', 'Ao receber um e-mail com link suspeito pedindo atualização urgente de senha, a conduta mais adequada é:', '["Clicar e informar a senha para evitar bloqueio","Não clicar no link e acessar o site diretamente pelo endereço oficial, confirmando com o setor responsável","Encaminhar o e-mail a colegas pedindo que cliquem","Responder ao remetente com a senha atual"]'::jsonb, 1, 'O e-mail é típico de phishing. Não se deve clicar no link nem fornecer a senha; o correto é acessar o site pelo endereço oficial e confirmar a informação com o setor responsável.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sg21', 'seguranca', 'Fácil', 'O que é phishing?', '["Técnica de compactar arquivos","Método de backup em nuvem","Tipo de firewall físico","Fraude que busca obter dados sensíveis por mensagens ou páginas falsas"]'::jsonb, 3, 'Phishing é uma fraude de engenharia social que imita fontes legítimas (e-mails, sites, mensagens) para induzir o usuário a fornecer dados como senhas e cartões.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sg22', 'seguranca', 'Fácil', 'O que é ransomware?', '["Malware que criptografa os dados e exige pagamento de resgate","Programa que melhora o desempenho do PC","Tipo de senha forte","Protocolo de e-mail seguro"]'::jsonb, 0, 'Ransomware sequestra os dados, geralmente por criptografia, e cobra resgate para liberá-los. A prevenção inclui backups atualizados e não abrir anexos suspeitos.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sg23', 'seguranca', 'Médio', 'A autenticação de dois fatores (2FA) aumenta a segurança porque:', '["Dispensa o uso de senha","Exige um segundo fator além da senha, como código ou biometria","Guarda a senha em texto aberto","Torna desnecessário atualizar o sistema"]'::jsonb, 1, 'A 2FA combina algo que o usuário sabe (senha) com outro fator, como código temporário, aplicativo autenticador ou biometria, dificultando acessos indevidos mesmo com a senha vazada.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sg24', 'seguranca', 'Médio', 'O que é engenharia social?', '["Um tipo de criptografia","Uma forma de instalar atualizações","Manipulação psicológica de pessoas para obter informações ou acesso","Um método de compactação"]'::jsonb, 2, 'Engenharia social explora a confiança e a pressa das pessoas para obter informações ou acesso indevido, sem necessariamente usar falhas técnicas.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sg25', 'seguranca', 'Médio', 'Sobre firewall, assinale a alternativa correta.', '["Substitui integralmente o antivírus e o backup","É um dispositivo apenas de armazenamento","Impede todo acesso à internet sem exceção","Filtra o tráfego de rede conforme regras, permitindo ou bloqueando conexões"]'::jsonb, 3, 'O firewall controla o tráfego com base em regras. Não substitui antivírus ou backup e não basta bloquear tudo: ele permite ou bloqueia conforme a política definida.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sg26', 'seguranca', 'Difícil', 'A assinatura digital de um documento garante:', '["Sigilo total do documento a terceiros","Autenticidade do autor e integridade do conteúdo","Disponibilidade permanente do servidor","Anonimato do signatário"]'::jsonb, 1, 'A assinatura digital, baseada em criptografia assimétrica e hash, garante autenticidade (quem assinou) e integridade (não foi alterado). Ela não garante sigilo nem anonimato.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('bd24', 'bd-prog', 'Fácil', 'Em SQL, o comando SELECT é utilizado para:', '["Inserir dados","Apagar tabelas","Consultar dados","Conceder permissões"]'::jsonb, 2, 'SELECT consulta/retorna dados. Inserir é INSERT; apagar tabela é DROP; conceder permissões é GRANT.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('bd25', 'bd-prog', 'Fácil', 'Em SQL, o comando INSERT INTO serve para:', '["Inserir registros em uma tabela","Consultar registros","Ordenar resultados","Criar índices"]'::jsonb, 0, 'INSERT INTO insere novas linhas em uma tabela. Consultar é SELECT; ordenar é ORDER BY; criar índice é CREATE INDEX.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('bd26', 'bd-prog', 'Fácil', 'Em SQL, qual cláusula ordena o resultado de uma consulta?', '["GROUP BY","WHERE","HAVING","ORDER BY"]'::jsonb, 3, 'ORDER BY ordena o resultado (ASC ou DESC). GROUP BY agrupa; WHERE filtra linhas; HAVING filtra grupos.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('bd27', 'bd-prog', 'Médio', 'Em SQL, DISTINCT é usado para:', '["Ordenar os registros","Remover registros duplicados do resultado","Agrupar registros","Filtrar por condição"]'::jsonb, 1, 'SELECT DISTINCT elimina linhas duplicadas do resultado. Ordenar é ORDER BY; agrupar é GROUP BY; filtrar é WHERE/HAVING.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('bd28', 'bd-prog', 'Médio', 'O que é normalização em banco de dados?', '["Processo de criptografar a tabela","Cópia de segurança do banco","Conjunto de regras para reduzir redundância e evitar anomalias","Junção de duas tabelas sem critério"]'::jsonb, 2, 'A normalização organiza as tabelas em formas normais para reduzir redundância e evitar anomalias de inserção, atualização e exclusão.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('bd29', 'bd-prog', 'Difícil', 'Em um esquema relacional, a integridade referencial garante que:', '["Todos os campos sejam do tipo texto","Não existam índices na tabela","Toda tabela tenha exatamente duas colunas","Valores de uma chave estrangeira correspondam a chaves primárias existentes (ou sejam nulos, se permitido)"]'::jsonb, 3, 'A integridade referencial assegura que a chave estrangeira aponte para uma chave primária válida (ou seja nula, quando permitido), evitando relacionamentos órfãos.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ia21', 'ia', 'Fácil', 'O que é um prompt?', '["Um tipo de vírus","A instrução ou pergunta fornecida ao modelo de IA","Um banco de dados relacional","Um protocolo de rede"]'::jsonb, 1, 'Prompt é a entrada/instrução dada ao modelo de IA. A qualidade e a clareza do prompt influenciam diretamente a resposta gerada.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ia22', 'ia', 'Fácil', 'O que são LLMs?', '["Grandes modelos de linguagem treinados para compreender e gerar texto","Planilhas eletrônicas","Sistemas operacionais","Protocolos de e-mail"]'::jsonb, 0, 'LLM é a sigla de Large Language Model: modelo de linguagem de grande porte treinado em grandes volumes de texto para compreender e gerar linguagem natural.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ia23', 'ia', 'Médio', 'Machine learning é:', '["Um tipo de hardware de impressão","Uma linguagem de marcação","Área da IA em que algoritmos aprendem padrões a partir de dados","Um padrão de cabo de rede"]'::jsonb, 2, 'Machine learning é a área da IA em que algoritmos aprendem padrões a partir de dados para fazer previsões ou decisões, sem serem programados explicitamente para cada caso.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ia24', 'ia', 'Médio', 'O que é um chatbot baseado em IA?', '["Um tipo de firewall","Um formato de imagem","Um banco de dados relacional","Sistema que conversa com usuários em linguagem natural para responder ou executar tarefas"]'::jsonb, 3, 'Chatbot é um sistema que interage por linguagem natural. Com IA, pode compreender intenções, responder perguntas e executar tarefas, sempre sujeito a limitações e revisão.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ia25', 'ia', 'Médio', 'Assinale a alternativa correta sobre IA generativa.', '["Só realiza cálculos aritméticos simples","Pode criar textos, imagens e códigos a partir de padrões aprendidos","Não apresenta limitações nem erros","Funciona apenas sem internet em qualquer caso"]'::jsonb, 1, 'IA generativa cria novos conteúdos (texto, imagem, áudio, código) com base em padrões aprendidos. Tem limitações, pode errar (alucinar) e não é infalível.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ia26', 'ia', 'Difícil', 'O que é viés em modelos de IA?', '["Um erro de digitação do usuário","Uma técnica de criptografia","Tendência a reproduzir distorções ou preconceitos presentes nos dados de treinamento","Um tipo de conexão de rede"]'::jsonb, 2, 'Viés é a tendência do modelo a reproduzir distorções, estereótipos ou preconceitos dos dados de treino, podendo gerar resultados injustos ou discriminatórios.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sp23', 'suporte', 'Fácil', 'O que é SLA?', '["Sistema Local de Arquivos","Acordo de Nível de Serviço","Software Livre Aberto","Servidor de Longa Atividade"]'::jsonb, 1, 'SLA (Service Level Agreement) é o acordo que define níveis de serviço esperados, como prazos, disponibilidade e tempos de resposta.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sp24', 'suporte', 'Fácil', 'O que é ITIL?', '["Uma linguagem de programação","Um sistema operacional","Um protocolo de rede","Conjunto de boas práticas para gerenciamento de serviços de TI"]'::jsonb, 3, 'ITIL é um framework de boas práticas para gerenciamento de serviços de TI, cobrindo incidentes, requisições, problemas, mudanças e níveis de serviço.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sp25', 'suporte', 'Médio', 'No atendimento de suporte, o primeiro nível (N1) geralmente:', '["Registra chamados, resolve demandas simples e encaminha as complexas","Desenvolve o sistema","Define o orçamento da empresa","Instala apenas servidores de banco de dados"]'::jsonb, 0, 'O N1 faz o primeiro contato, registra o chamado, resolve demandas simples e escalona as complexas para N2/N3.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sp26', 'suporte', 'Fácil', 'O que é um KPI?', '["Um tipo de cabo","Um protocolo de internet","Indicador-chave de desempenho","Um formato de arquivo"]'::jsonb, 2, 'KPI (Key Performance Indicator) é um indicador-chave de desempenho usado para medir processos e serviços, como tempo médio de atendimento e taxa de resolução.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sp27', 'suporte', 'Médio', 'Segundo a LGPD, o titular dos dados é:', '["O setor que decide o tratamento","A pessoa natural a quem se referem os dados pessoais","O fornecedor de tecnologia","A autoridade fiscalizadora"]'::jsonb, 1, 'Titular é a pessoa natural a quem os dados pessoais se referem. Quem decide o tratamento é o controlador; a fiscalização cabe à ANPD.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sp28', 'suporte', 'Médio', 'Segundo a LGPD, dados pessoais sensíveis incluem:', '["Apenas nome e endereço","Somente dados financeiros","Exclusivamente dados públicos de empresas","Dados de origem racial ou étnica, convicção religiosa, saúde, biometria, entre outros"]'::jsonb, 3, 'Dados sensíveis são aqueles sobre origem racial/étnica, convicção religiosa, opinião política, saúde, biometria, genética e vida sexual, entre outros, com proteção reforçada.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptl7', 'pt-leitura', 'Médio', 'Em relação à leitura, o conhecimento prévio do leitor:', '["Deve ser usado para confirmar hipóteses, mas precisa ser confrontado com o texto","Permite atribuir ao texto qualquer sentido desejado","Impede a compreensão","Nunca influencia a interpretação"]'::jsonb, 0, 'O conhecimento prévio ajuda a formular hipóteses, mas a interpretação deve ser validada pelas pistas do texto. Não se pode atribuir qualquer sentido que o texto não autorize.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptl8', 'pt-leitura', 'Médio', 'Em um texto, a ideia principal costuma estar localizada:', '["Sempre na última frase","Em qualquer parte, podendo vir no início, no meio ou no fim, e nem sempre no primeiro parágrafo","Sempre no título","Apenas em textos literários"]'::jsonb, 1, 'A ideia principal pode aparecer em diferentes posições, dependendo da organização do texto. O título pode sugerir o tema, mas não substitui a leitura.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptl9', 'pt-leitura', 'Médio', 'Qual é a função do título em relação ao texto?', '["Substituir a leitura completa","Provar a tese sem argumentos","Antecipar ou sintetizar o assunto, podendo ser metafórico e não revelar todo o conteúdo","Definir o gênero textual de forma obrigatória"]'::jsonb, 2, 'O título pode antecipar ou resumir o assunto, mas pode ser metafórico ou instigante, sem revelar todo o conteúdo. Ele não substitui a leitura nem determina sozinho o gênero.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptl10', 'pt-leitura', 'Difícil', 'Leia: ''A cidade amanheceu cinzenta. Nas ruas, poucos carros; nas calçadas, silêncio.'' A descrição contribui para criar a ideia de:', '["Movimento intenso e alegria","Excesso de população","Festa popular","Atmosfera de quietude e talvez melancolia"]'::jsonb, 3, 'Os elementos ''cinzenta'', ''poucos carros'' e ''silêncio'' constroem uma atmosfera de quietude e possível melancolia. As demais opções contrariam as pistas do texto.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptl11', 'pt-leitura', 'Fácil', 'A leitura do enunciado de uma questão deve considerar, sobretudo:', '["O comando (o que se pede) e as restrições nele contidas, como ''incorreta'' ou ''exceto''","Apenas a alternativa mais longa","Somente palavras desconhecidas","A opinião do leitor sobre o tema"]'::jsonb, 0, 'Identificar o comando e suas restrições evita erros como marcar a alternativa correta quando o enunciado pede a INCORRETA. É a principal estratégia para furar pegadinhas da banca.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptl12', 'pt-leitura', 'Médio', 'Assinale a alternativa que apresenta uma informação IMPLÍCITA no enunciado ''Mesmo com a chuva, a festa continuou''.', '["Houve chuva.","A chuva poderia ter interrompido a festa, mas isso não ocorreu.","A festa terminou antes da chuva.","Não choveu durante a festa."]'::jsonb, 1, '''Houve chuva'' está explícito. A ideia de que a chuva poderia interromper a festa é inferida do conectivo ''mesmo com'', que indica concessão: o fato contrário não impediu a continuidade.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptg7', 'pt-generos', 'Médio', 'A crônica é um gênero que:', '["Apresenta apenas dados estatísticos","Narra situações do cotidiano, geralmente com tom leve, humor ou reflexão","É sempre escrita em versos","Tem função exclusivamente jurídica"]'::jsonb, 1, 'A crônica parte de fatos cotidianos e os aborda com leveza, humor, crítica ou reflexão. Não se limita a versos nem a dados estatísticos.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptg8', 'pt-generos', 'Médio', 'O artigo de opinião caracteriza-se por:', '["Informar fatos sem opinião","Listar instruções de montagem","Apresentar o ponto de vista do autor sobre um tema atual, com argumentos","Narrar uma história fictícia longa"]'::jsonb, 2, 'O artigo de opinião defende o ponto de vista do autor sobre tema atual, com argumentos e linguagem persuasiva. A notícia, em geral, busca informar sem opinião explícita.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptg9', 'pt-generos', 'Fácil', 'A organização de um texto em parágrafos contribui para:', '["Tornar o texto mais longo sem sentido","Eliminar a necessidade de coesão","Substituir a pontuação","Distribuir as ideias em blocos, facilitando a progressão e a compreensão do tema"]'::jsonb, 3, 'Os parágrafos organizam as ideias em blocos temáticos, favorecendo a progressão e a leitura. Não eliminam a coesão nem substituem a pontuação.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptg10', 'pt-generos', 'Médio', 'Progressão temática em um texto significa que:', '["As informações avançam e se desenvolvem, sem repetições desnecessárias, mantendo relação com o tema","O texto retorna sempre à mesma frase","As ideias são apresentadas de forma aleatória","O texto não apresenta tema definido"]'::jsonb, 0, 'Progressão temática é o desenvolvimento gradual das ideias, mantendo relação com o tema e evitando repetições desnecessárias ou saltos desconexos.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptg11', 'pt-generos', 'Difícil', 'Assinale a alternativa correta sobre a coerência em um texto argumentativo.', '["Basta usar conectivos para garantir coerência","As partes devem manter relação lógica com a tese, evitando contradições e digressões desconectadas","A coerência depende apenas da ortografia","Quanto mais assuntos diferentes, mais coerente o texto"]'::jsonb, 1, 'Coerência é a relação lógica entre as partes e a tese. Conectivos ajudam na coesão, mas não garantem coerência se o texto se contradizer ou fugir do tema.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptg12', 'pt-generos', 'Fácil', 'O gênero cuja função predominante é informar sobre um acontecimento recente com linguagem objetiva é:', '["O poema","A receita","A notícia","O conto fantástico"]'::jsonb, 2, 'A notícia relata um fato recente de interesse público com objetividade, priorizando informações essenciais (o quê, quem, quando, onde, como e por quê).')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptc7', 'pt-coesao', 'Fácil', 'Em ''O aluno estudou muito, logo foi aprovado'', o conectivo ''logo'' expressa:', '["Oposição","Causa","Alternância","Conclusão"]'::jsonb, 3, '''Logo'' é conectivo conclusivo: apresenta a conclusão decorrente da ideia anterior. Oposição seria ''mas''; causa seria ''porque''; alternância seria ''ou''.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptc8', 'pt-coesao', 'Médio', 'Em ''Estude, pois a prova será difícil'', o conectivo ''pois'' introduz:', '["Explicação/causa em relação à oração anterior","Oposição","Condição","Concessão"]'::jsonb, 0, '''Pois'' introduz explicação ou causa para o que foi dito antes: estude porque a prova será difícil. Oposição seria ''mas''; condição ''se''; concessão ''embora''.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptc9', 'pt-coesao', 'Fácil', 'No período ''Se você se esforçar, conseguirá o emprego'', a oração iniciada por ''Se'' expressa:', '["Causa","Condição","Conclusão","Finalidade"]'::jsonb, 1, 'A conjunção ''se'' introduz uma oração condicional: o esforço é a condição para conseguir o emprego. Causa seria ''porque''; finalidade ''para que''.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptc10', 'pt-coesao', 'Médio', 'A substituição lexical contribui para a coesão quando:', '["Se repetem as mesmas palavras sem necessidade","Se introduzem assuntos desconexos","Um termo é retomado por sinônimo, hiperônimo ou expressão equivalente, evitando repetição","Se usa apenas linguagem figurada"]'::jsonb, 2, 'Substituir um termo por sinônimo, hiperônimo (ex.: ''flor'' por ''rosa'') ou expressão equivalente retoma a ideia sem repetição, contribuindo para a coesão.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptc11', 'pt-coesao', 'Médio', 'Em ''Os jovens adoram tecnologia. Essa geração está sempre conectada.'', a expressão ''Essa geração'' retoma:', '["''tecnologia''","''conectada''","''adoram''","''Os jovens''"]'::jsonb, 3, '''Essa geração'' retoma ''Os jovens'' por expressão equivalente, mantendo o referente e evitando repetição. É um caso de coesão por substituição lexical.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptc12', 'pt-coesao', 'Médio', 'Assinale a alternativa em que o conectivo está empregado com valor de OPOSIÇÃO.', '["Aproveitou a viagem, embora estivesse cansado.","Estudou pouco, mas foi aprovado.","Como fazia frio, ficou em casa.","Portanto, devemos estudar."]'::jsonb, 1, '''Mas'' é conectivo adversativo, marcando oposição: estudou pouco, porém foi aprovado. ''Embora'' indica concessão; ''como'' indica causa; ''portanto'' indica conclusão.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptr7', 'pt-recursos', 'Médio', 'Em ''Ele é um leão para trabalhar'', a palavra ''leão'' foi empregada em sentido:', '["Denotativo (literal)","Conotativo (figurado)","Pejorativo obrigatório","Técnico-científico"]'::jsonb, 1, 'No contexto, ''leão'' não designa o animal literalmente, mas alguém forte/valente, em sentido conotativo (figurado).')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptr8', 'pt-recursos', 'Médio', 'No enunciado ''A menina leu o livro que a professora indicou'', o pronome ''que'' retoma:', '["''a menina''","''a professora''","''o livro''","''leu''"]'::jsonb, 2, '''Que'' é pronome relativo e retoma o antecedente ''o livro'': a professora indicou o livro. Não retoma ''a menina'' nem ''a professora''.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptr9', 'pt-recursos', 'Fácil', 'Assinale a alternativa em que a vírgula separa corretamente um vocativo.', '["João venha, aqui!","João venha aqui!","Venha, João aqui.","João, venha aqui!"]'::jsonb, 3, 'Vocativo é o termo que chama o interlocutor e deve ser isolado por vírgula: ''João, venha aqui!''. As demais posições separam indevidamente termos da oração.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptr10', 'pt-recursos', 'Médio', 'No período ''Quando chegamos, a aula já havia começado'', a forma ''havia começado'' indica:', '["Ação anterior a outra ação passada (pretérito mais-que-perfeito composto)","Ação futura","Presente habitual","Ordem imperativa"]'::jsonb, 0, '''Havia começado'' é pretérito mais-que-perfeito composto: indica ação ocorrida antes de outra ação passada (chegamos).')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptr11', 'pt-recursos', 'Médio', 'A pontuação em ''Não, espere.'' altera o sentido em relação a ''Não espere.'' porque:', '["As duas têm exatamente o mesmo sentido","A primeira expressa negação seguida de pedido para esperar; a segunda é uma ordem para não esperar","A vírgula não modifica nada","A primeira é uma pergunta"]'::jsonb, 1, 'Em ''Não, espere'', ''não'' nega algo anterior e depois vem o pedido ''espere''. Em ''Não espere'', ''não'' nega o verbo ''esperar'': ordem para não esperar. A pontuação muda o sentido.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptr12', 'pt-recursos', 'Difícil', 'Em ''As crianças, que estavam cansadas, dormiram cedo'', as vírgulas indicam que:', '["Apenas as crianças cansadas dormiram cedo","Há um vocativo","A informação sobre o cansaço é uma explicação adicional sobre todas as crianças","A oração é restritiva"]'::jsonb, 2, 'Com vírgulas, a oração adjetiva é explicativa: acrescenta a informação de que todas as crianças estavam cansadas. Sem vírgulas, seria restritiva (só as cansadas dormiram cedo).')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptv7', 'pt-variacao', 'Fácil', 'A variação linguística decorrente da diferença entre épocas (palavras usadas antigamente e hoje) é chamada de:', '["Regional","Social","Situacional","Histórica"]'::jsonb, 3, 'Variação histórica (ou diacrônica) ocorre ao longo do tempo. Regional é diatópica; social é diastrática; situacional é diafásica.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptv8', 'pt-variacao', 'Médio', 'Assinale a alternativa que exemplifica variação regional (diatópica).', '["Expressões típicas de diferentes regiões do país, como ''mandioca'' e ''macaxeira''","Uso de linguagem formal por um advogado em audiência","Mudança de estilo ao falar com amigos e com o chefe","Uso de palavras antigas em documentos"]'::jsonb, 0, 'Variação diatópica é a diferença regional: ''mandioca'' e ''macaxeira'' designam o mesmo alimento em regiões distintas. As demais alternativas exemplificam estilo, adequação ou variação histórica.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptv9', 'pt-variacao', 'Médio', 'Sobre a relação entre oralidade e escrita, é correto afirmar que:', '["A escrita reproduz exatamente a fala","A escrita possui características próprias e não deve ser confundida com transcrição da fala","A fala não tem regras","A oralidade é sempre inferior à escrita"]'::jsonb, 1, 'Oralidade e escrita são modalidades distintas, cada uma com características próprias. A escrita não é mera transcrição da fala, e não há hierarquia de valor entre elas.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptv10', 'pt-variacao', 'Fácil', 'Em uma mensagem informal a um amigo, o uso de gírias é:', '["Sempre condenável em qualquer situação","Proibido pela gramática","Adequado ao contexto, desde que não prejudique a compreensão","Obrigatório"]'::jsonb, 2, 'A gíria é adequada em contextos informais entre interlocutores próximos, desde que a comunicação funcione. Em contextos formais, pode ser inadequada.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptv11', 'pt-variacao', 'Médio', 'Assinale a alternativa em que a linguagem está INADEQUADA ao contexto formal de um ofício.', '["Informamos que a documentação foi recebida.","Solicitamos a gentileza de responder até sexta-feira.","Encaminhamos o processo para análise.","Fala sério, o prazo já era."]'::jsonb, 3, '''Fala sério, o prazo já era'' é marcadamente informal e inadequada a um ofício. As demais frases usam registro compatível com a comunicação oficial.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptv12', 'pt-variacao', 'Médio', 'A afirmação ''não existe língua sem regras'' significa que:', '["Toda variedade linguística possui regras próprias de funcionamento","Apenas a norma padrão tem regras","A fala é livre de qualquer sistematização","As línguas não variam"]'::jsonb, 0, 'Toda variedade é um sistema com regras próprias (fonológicas, morfológicas, sintáticas). O que varia é a valorização social das variedades, não a existência de regras.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptw7', 'pt-reescrita', 'Médio', 'Assinale a frase com concordância nominal correta.', '["Segue anexo as cópias do contrato.","Seguem anexas as cópias do contrato.","Seguem anexo as cópias do contrato.","Anexo segue as cópias do contrato."]'::jsonb, 1, '''Anexo'' concorda em gênero e número com ''as cópias'' (feminino plural): ''Seguem anexas as cópias''. As demais alternativas faltam com a concordância.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptw8', 'pt-reescrita', 'Médio', 'Assinale a alternativa em que a ortografia e a acentuação estão corretas.', '["O relatorio foi analizado e aprovado.","O relatório foi analisado e aprovado.","O relatório foi analizado e aprovado.","O relatorio foi analisado e aprovado."]'::jsonb, 1, 'O correto é ''relatório'' (com acento agudo) e ''analisado'' (com s, não z). As demais alternativas trazem pelo menos um erro de acentuação ou ortografia.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptw9', 'pt-reescrita', 'Médio', 'Assinale a frase em que a regência nominal está correta.', '["Tenho necessidade em ajuda.","Tenho necessidade com ajuda.","Tenho necessidade de ajuda.","Tenho necessidade por ajuda."]'::jsonb, 2, 'O substantivo ''necessidade'' rege a preposição ''de'': ''necessidade de ajuda''. As demais preposições são inadequadas à norma padrão.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptw10', 'pt-reescrita', 'Médio', 'Assinale a reescrita que mantém o sentido de ''O projeto, embora caro, foi aprovado''.', '["O projeto foi aprovado porque era caro.","O projeto não foi aprovado por ser caro.","O projeto caro aprovou o orçamento.","O projeto foi aprovado mesmo sendo caro."]'::jsonb, 3, '''Embora caro'' é concessão: o projeto foi aprovado apesar do custo. ''Mesmo sendo caro'' preserva esse sentido. ''Porque era caro'' muda a relação para causa.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptw11', 'pt-reescrita', 'Médio', 'Assinale a frase correta quanto ao uso do acento grave (crase).', '["Entreguei o documento à diretora.","Entreguei o documento à ela.","Entreguei o documento à pé.","Entreguei o documento à todos."]'::jsonb, 0, 'Há crase em ''à diretora'' (preposição a + artigo a, feminino determinado). Não há crase antes de pronome pessoal (''a ela''), palavra masculina (''a pé'') nem pronome indefinido (''a todos'').')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptw12', 'pt-reescrita', 'Difícil', 'Assinale a alternativa que apresenta reescrita com sentido preservado de ''Não é possível afirmar que o resultado seja definitivo''.', '["O resultado é definitivamente certo.","O resultado pode não ser definitivo.","O resultado nunca será definitivo.","O resultado é definitivo e inquestionável."]'::jsonb, 1, 'A frase original afirma que não se pode garantir a definitividade do resultado, ou seja, ele pode não ser definitivo. ''Nunca será'' é radical demais e as demais afirmam certeza.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('hw28', 'hardware', 'Médio', 'A unidade GHz indicada em um processador refere-se a:', '["Capacidade de armazenamento","Quantidade de núcleos","Frequência de clock, em bilhões de ciclos por segundo","Tamanho da memória cache"]'::jsonb, 2, 'GHz (gigahertz) mede a frequência de clock, ou seja, bilhões de ciclos por segundo. Núcleos e cache são características distintas do processador.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('hw29', 'hardware', 'Médio', 'Sobre os tipos de memória, assinale a alternativa correta.', '["Registradores e cache são mais rápidos que a RAM, que por sua vez é mais rápida que o HD","O HD é mais rápido que a RAM","A RAM é mais lenta que o pendrive","A cache é a memória mais lenta do sistema"]'::jsonb, 0, 'A hierarquia de velocidade é: registradores > cache > RAM > SSD > HD. Quanto mais próxima da CPU, mais rápida e menor é a memória.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('hw30', 'hardware', 'Fácil', 'A fonte de alimentação do computador:', '["Armazena o sistema operacional","Converte a corrente alternada da rede em corrente contínua para os componentes","Executa os programas do usuário","Faz a comunicação com a internet"]'::jsonb, 1, 'A fonte converte AC (tomada) em DC (tensões contínuas) para alimentar placa-mãe, CPU, discos e demais componentes.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('hw31', 'hardware', 'Médio', 'O POST (Power-On Self-Test) ocorre:', '["Ao abrir um programa de escritório","Durante a instalação do sistema operacional","Na inicialização, testando componentes básicos de hardware","Somente quando há conexão com a internet"]'::jsonb, 2, 'O POST é executado pela BIOS/UEFI ao ligar o computador, verificando memória, processador e dispositivos essenciais antes de carregar o sistema operacional.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('hw32', 'hardware', 'Fácil', 'O pen drive é um dispositivo de armazenamento:', '["Volátil, pois perde os dados sem energia","Óptico, como um CD","Magnético, como um HD","Não volátil, baseado em memória flash"]'::jsonb, 3, 'O pen drive usa memória flash, é não volátil e mantém os dados sem energia. CD é óptico e HD é magnético.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('hw33', 'hardware', 'Médio', 'Qual componente costuma armazenar o firmware responsável por iniciar o computador?', '["A memória RAM","O chip de ROM/BIOS (ou UEFI)","O disco rígido externo","A placa de vídeo"]'::jsonb, 1, 'O firmware de inicialização fica em um chip de ROM (BIOS/UEFI). A RAM é volátil; o disco externo e a placa de vídeo não guardam esse firmware de boot.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('so27', 'so', 'Fácil', 'No Windows, o atalho Win + E abre:', '["O Gerenciador de Tarefas","A caixa Executar","O Explorador de Arquivos","O menu Iniciar"]'::jsonb, 2, 'Win + E abre o Explorador de Arquivos. O Gerenciador de Tarefas é Ctrl + Shift + Esc; a caixa Executar é Win + R.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('so28', 'so', 'Médio', 'No Linux, o comando rm -r é utilizado para:', '["Remover arquivos e diretórios recursivamente","Renomear arquivos","Listar diretórios","Criar diretórios"]'::jsonb, 0, 'rm remove arquivos; com -r (recursivo), remove diretórios e todo o seu conteúdo. Renomear é mv; listar é ls; criar diretório é mkdir.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('so29', 'so', 'Fácil', 'O Gerenciador de Tarefas do Windows permite:', '["Editar textos e planilhas","Monitorar processos, uso de CPU e memória e encerrar programas","Criar partições no disco","Instalar drivers automaticamente"]'::jsonb, 1, 'O Gerenciador de Tarefas mostra processos em execução, uso de recursos e permite encerrar aplicativos. Criar partições é do Gerenciamento de Disco.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('so30', 'so', 'Fácil', 'No Windows, a extensão típica de arquivos executáveis é:', '[".txt",".jpg",".pdf",".exe"]'::jsonb, 3, '.exe indica arquivo executável no Windows. .txt é texto, .jpg é imagem e .pdf é documento portátil.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('so31', 'so', 'Médio', 'No Linux, o diretório /home normalmente contém:', '["Arquivos pessoais dos usuários","Os arquivos do sistema operacional","Os dispositivos de hardware","A lixeira do sistema"]'::jsonb, 0, '/home abriga os diretórios pessoais dos usuários. Arquivos essenciais do sistema ficam em /etc, /bin, /usr; dispositivos aparecem em /dev.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('so32', 'so', 'Difícil', 'Sobre sistemas de arquivos, assinale a alternativa correta.', '["FAT32 não possui limite de tamanho por arquivo","FAT32 limita arquivos a cerca de 4 GB","NTFS não suporta permissões de segurança","ext4 é o sistema de arquivos padrão do Windows"]'::jsonb, 1, 'FAT32 tem limite de cerca de 4 GB por arquivo. NTFS suporta permissões e criptografia; ext4 é padrão em Linux, não no Windows.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('rd29', 'redes', 'Médio', 'A topologia em que todos os dispositivos se conectam a um ponto central, como um switch, é chamada de:', '["Barramento","Anel","Estrela","Malha"]'::jsonb, 2, 'Na topologia estrela, os dispositivos se ligam a um nó central (switch/hub). Barramento usa um cabo comum; anel forma um ciclo; malha interliga vários pontos.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('rd30', 'redes', 'Fácil', 'O cabo de par trançado utiliza, tipicamente, o conector:', '["RJ-11","RJ-45","BNC","USB"]'::jsonb, 1, 'Cabos de par trançado (Ethernet) usam conector RJ-45. RJ-11 é de telefone; BNC é de cabo coaxial; USB é de periféricos.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('rd31', 'redes', 'Fácil', 'Qual comando é usado para testar a conectividade e medir a latência até outro host?', '["ping","ipconfig","mkdir","chmod"]'::jsonb, 0, 'ping envia pacotes ICMP e mede o tempo de resposta, testando conectividade e latência. ipconfig mostra configuração; mkdir/chmod são comandos de sistema de arquivos.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('rd32', 'redes', 'Fácil', 'Uma LAN é uma rede:', '["De longa distância entre países","Local, de abrangência limitada, como em um prédio ou escritório","Exclusivamente sem fio","Que só funciona com a internet"]'::jsonb, 1, 'LAN (Local Area Network) é uma rede local de abrangência limitada. Redes de longa distância são WAN; LAN pode ser com fio, sem fio ou mista.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('rd33', 'redes', 'Médio', 'No Windows, o comando ipconfig serve para:', '["Exibir a configuração de rede, como IP, máscara e gateway","Criar usuários","Formatar o disco","Instalar programas"]'::jsonb, 0, 'ipconfig exibe (e permite renovar) a configuração de rede, incluindo IP, máscara, gateway e DNS. Não cria usuários nem formata discos.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('rd34', 'redes', 'Médio', 'A máscara de sub-rede 255.255.255.0 corresponde a:', '["/16 e permite 65.534 hosts","/24 e permite 254 hosts utilizáveis","/8 e permite 16 milhões de hosts","/32 e permite apenas 1 host"]'::jsonb, 1, '255.255.255.0 tem 24 bits de rede (/24), totalizando 256 endereços: 254 hosts utilizáveis, além de rede e broadcast.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ae28', 'escritorio', 'Fácil', 'No Excel, para somar um intervalo de células usa-se a função:', '["MÉDIA","SE","SOMA","PROCV"]'::jsonb, 2, 'SOMA soma os valores de um intervalo (ex.: =SOMA(A1:A10)). MÉDIA calcula média; SE testa condição; PROCV busca valores.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ae29', 'escritorio', 'Fácil', 'A função MÁXIMO, no Excel, retorna:', '["O menor valor de um intervalo","O maior valor de um intervalo","A média dos valores","A quantidade de células"]'::jsonb, 1, 'MÁXIMO retorna o maior valor do intervalo; MÍNIMO retorna o menor. MÉDIA e CONT.NÚM têm outras funções.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ae30', 'escritorio', 'Médio', 'No Word, o recurso que gera documentos personalizados combinando um modelo com uma base de dados é:', '["Mala Direta","Tabela Dinâmica","Macro","Controle de Alterações"]'::jsonb, 0, 'Mala Direta combina um documento-modelo com dados (planilha/lista) para gerar cópias personalizadas, como cartas e etiquetas.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ae31', 'escritorio', 'Médio', 'No Excel, o símbolo $ em $A$1 serve para:', '["Indicar erro na fórmula","Fixar a referência (referência absoluta)","Somar valores","Criar um comentário"]'::jsonb, 1, '$A$1 é referência absoluta: coluna e linha não mudam ao copiar a fórmula. A1 é relativa; $A1 e A$1 são mistas.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ae32', 'escritorio', 'Fácil', 'Qual atalho desfaz a última ação no Office?', '["Ctrl + C","Ctrl + V","Ctrl + X","Ctrl + Z"]'::jsonb, 3, 'Ctrl + Z desfaz. Ctrl + C copia, Ctrl + V cola e Ctrl + X recorta.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ae33', 'escritorio', 'Médio', 'Sobre a Tabela Dinâmica no Excel, assinale a alternativa correta.', '["Permite resumir e analisar grandes volumes de dados, sem alterar a base original","Apaga permanentemente os dados originais","Só funciona com uma única célula","Substitui o sistema operacional"]'::jsonb, 0, 'A Tabela Dinâmica resume, agrupa e cruza dados de forma interativa, sem modificar a base original. É uma ferramenta de análise, não de exclusão.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('in27', 'internet', 'Fácil', 'Um hyperlink é:', '["Um elemento que direciona para outra página ou recurso","Um vírus de computador","Um tipo de cabo de rede","Um formato de imagem"]'::jsonb, 0, 'Hyperlink (link) é um elemento clicável que leva a outra página, seção ou recurso. É a base da navegação na web.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('in28', 'internet', 'Fácil', 'HTTP significa:', '["HyperText Transfer Protocol","High Transfer Text Program","Hyper Transfer Text Protocol","Home Text Transfer Program"]'::jsonb, 0, 'HTTP é a sigla de HyperText Transfer Protocol, protocolo de transferência de hipertexto usado na web (o HTTPS adiciona TLS).')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('in29', 'internet', 'Médio', 'Qual campo de e-mail deve ser usado para enviar a mesma mensagem a várias pessoas sem que os endereços apareçam entre si?', '["Para","Cc","Cco","Assunto"]'::jsonb, 2, 'Cco (cópia oculta/BCC) envia a mensagem sem revelar os endereços dos destinatários entre si. Cc mostra os endereços a todos.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('in30', 'internet', 'Fácil', 'Download é o processo de:', '["Enviar dados do dispositivo para o servidor","Receber dados do servidor para o dispositivo do usuário","Apagar dados do servidor","Compactar arquivos no servidor"]'::jsonb, 1, 'Download é receber dados (servidor → usuário). O envio (usuário → servidor) é upload.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('in31', 'internet', 'Médio', 'Uma intranet é:', '["Uma rede pública mundial","Um tipo de e-mail","Uma rede privada interna de uma organização, com acesso restrito","Um navegador de internet"]'::jsonb, 2, 'Intranet é uma rede privada interna, geralmente acessível apenas por membros da organização, usada para compartilhar informações e serviços.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('in32', 'internet', 'Médio', 'Sobre navegadores e segurança, assinale a alternativa correta.', '["O cadeado do HTTPS garante que o site é idôneo","O cadeado do HTTPS indica conexão criptografada, mas não garante que o site seja confiável","Sites HTTPS não podem ser falsos","O modo anônimo impede todo rastreamento na rede"]'::jsonb, 1, 'O cadeado indica conexão criptografada via TLS, não a idoneidade do site. Sites falsos também podem usar HTTPS; o modo anônimo não impede rastreamento na rede.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sg27', 'seguranca', 'Fácil', 'Um antivírus tem como função:', '["Detectar e remover programas maliciosos","Aumentar a velocidade da internet","Criar backups automáticos de arquivos","Gerenciar usuários do sistema"]'::jsonb, 0, 'O antivírus detecta, bloqueia e remove malwares. Backup e gestão de usuários são funções distintas, embora complementares à segurança.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sg28', 'seguranca', 'Médio', 'Um ataque de força bruta consiste em:', '["Enviar e-mails falsos em massa","Tentar automaticamente várias combinações de senha até acertar","Criptografar os dados e pedir resgate","Instalar um programa disfarçado de legítimo"]'::jsonb, 1, 'Força bruta testa muitas combinações de senha de forma automatizada. E-mails falsos são phishing; criptografia com resgate é ransomware; disfarce é trojan.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sg29', 'seguranca', 'Fácil', 'Criptografia é a técnica que:', '["Transforma dados em formato ilegível para proteger informações","Apaga os dados permanentemente","Compacta arquivos para ocupar menos espaço","Aumenta a velocidade da rede"]'::jsonb, 0, 'Criptografia codifica os dados com uma chave, tornando-os ilegíveis a quem não tem acesso, protegendo a confidencialidade.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sg30', 'seguranca', 'Médio', 'Qual prática ajuda a proteger os dados contra perda definitiva?', '["Usar a mesma senha em todos os sistemas","Desligar o computador diretamente na tomada","Manter backups regulares e testados","Compartilhar arquivos por e-mail pessoal"]'::jsonb, 2, 'Backups regulares e testados permitem recuperar dados após falhas, ataques ou erros. Reutilizar senhas e compartilhar por canais inadequados aumentam o risco.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sg31', 'seguranca', 'Médio', 'Um certificado digital serve para:', '["Atestar a identidade de um site ou usuário e viabilizar conexões seguras e assinaturas","Armazenar arquivos na nuvem","Compactar imagens","Acelerar o processador"]'::jsonb, 0, 'O certificado digital vincula uma identidade a uma chave pública, viabilizando HTTPS e assinaturas digitais com autenticidade e integridade.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sg32', 'seguranca', 'Médio', 'Sobre a LGPD e a segurança da informação, assinale a alternativa correta.', '["O tratamento de dados deve adotar medidas de segurança para proteger contra acessos não autorizados","Dados pessoais podem ser divulgados livremente","A LGPD só se aplica a empresas estrangeiras","A segurança da informação é responsabilidade exclusiva do setor de TI"]'::jsonb, 0, 'A LGPD exige medidas técnicas e administrativas de segurança. A proteção de dados é responsabilidade de toda a organização, não apenas da TI.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('bd30', 'bd-prog', 'Fácil', 'Em SQL, qual comando atualiza registros existentes em uma tabela?', '["INSERT","UPDATE","DELETE","SELECT"]'::jsonb, 1, 'UPDATE altera registros existentes (geralmente com WHERE). INSERT insere, DELETE remove e SELECT consulta.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('bd31', 'bd-prog', 'Médio', 'Em SQL, qual cláusula filtra registros antes do agrupamento?', '["HAVING","ORDER BY","WHERE","JOIN"]'::jsonb, 2, 'WHERE filtra linhas antes do GROUP BY. HAVING filtra grupos depois do agrupamento; ORDER BY ordena; JOIN combina tabelas.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('bd32', 'bd-prog', 'Fácil', 'Uma chave primária é:', '["Um campo que identifica unicamente cada registro, sem valores nulos ou duplicados","Um campo que pode se repetir livremente","Um campo que sempre aceita nulos","Um índice opcional sem função de identificação"]'::jsonb, 0, 'A chave primária identifica cada registro de forma única e não admite nulos nem duplicados. Pode ser simples ou composta.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('bd33', 'bd-prog', 'Médio', 'Uma chave estrangeira é:', '["Um campo que referencia a chave primária de outra tabela","Um campo que nunca se relaciona com outra tabela","Um tipo de índice de texto","Uma senha de acesso ao banco"]'::jsonb, 0, 'A chave estrangeira referencia a chave primária de outra tabela, criando relacionamento e garantindo integridade referencial.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('bd34', 'bd-prog', 'Fácil', 'Em SQL, o comando CREATE TABLE serve para:', '["Criar uma nova tabela, definindo colunas e tipos","Consultar dados","Excluir registros","Conceder permissões"]'::jsonb, 0, 'CREATE TABLE cria a estrutura da tabela (colunas, tipos e restrições). Consultar é SELECT; excluir registros é DELETE; permissões é GRANT.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('bd35', 'bd-prog', 'Médio', 'Sobre JOIN em SQL, assinale a alternativa correta.', '["Combina registros de tabelas relacionadas com base em uma condição de junção","Apaga uma tabela do banco","Cria um backup automático","Define a senha do usuário"]'::jsonb, 0, 'JOIN combina linhas de duas ou mais tabelas relacionadas por uma condição (ex.: igualdade entre chave estrangeira e primária).')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ia27', 'ia', 'Fácil', 'Inteligência Artificial é o campo que busca:', '["Simular capacidades humanas, como aprender e resolver problemas, em máquinas","Substituir todos os computadores por calculadoras","Apenas armazenar dados em nuvem","Criar redes físicas de computadores"]'::jsonb, 0, 'IA busca desenvolver sistemas capazes de realizar tarefas que exigem inteligência humana, como aprender, raciocinar e reconhecer padrões.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ia28', 'ia', 'Médio', 'O aprendizado supervisionado utiliza:', '["Dados sem rótulos","Dados rotulados, com entrada e saída esperada","Apenas recompensas e punições","Nenhum dado de treinamento"]'::jsonb, 1, 'No supervisionado, o modelo aprende com exemplos rotulados (entrada + saída esperada). Sem rótulos é não supervisionado; recompensas caracterizam reforço.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ia29', 'ia', 'Médio', 'Um modelo de linguagem é treinado principalmente para:', '["Armazenar arquivos do usuário","Compreender e gerar texto, prevendo sequências de palavras","Controlar o hardware do computador","Gerenciar redes de computadores"]'::jsonb, 1, 'Modelos de linguagem aprendem padrões estatísticos do texto e são usados para compreender e gerar linguagem natural, prevendo o próximo token.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ia30', 'ia', 'Médio', 'Qual cuidado é essencial ao usar IA no trabalho?', '["Confiar cegamente em todas as respostas","Inserir dados sensíveis em qualquer ferramenta pública","Revisar as respostas e proteger dados sensíveis","Dispensar a conferência humana"]'::jsonb, 2, 'As respostas da IA podem conter erros (alucinações) e dados sensíveis exigem proteção (LGPD). O uso responsável inclui revisão humana e cuidado com informações.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ia31', 'ia', 'Médio', 'PLN (Processamento de Linguagem Natural) é o campo da IA que:', '["Lida com a linguagem humana, como tradução e análise de texto","Cuida da refrigeração de servidores","Cria cabos de rede","Gerencia bancos de dados relacionais"]'::jsonb, 0, 'PLN (NLP) trata da interação entre computadores e linguagem humana: tradução, análise de sentimentos, resumos, chatbots, entre outros.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ia32', 'ia', 'Médio', 'Sobre alucinação em IA, assinale a alternativa correta.', '["É uma resposta plausível, porém falsa ou imprecisa, gerada pelo modelo","É um erro de hardware do computador","É uma técnica de backup","É um tipo de firewall"]'::jsonb, 0, 'Alucinação é quando o modelo gera informação que parece convincente, mas está errada ou sem base nos fatos. Por isso a revisão humana é importante.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sp29', 'suporte', 'Fácil', 'O objetivo central do atendimento de suporte é:', '["Resolver a demanda do usuário com eficiência, registro e cordialidade","Aumentar o número de chamados abertos","Evitar o contato com o usuário","Delegar toda demanda ao setor financeiro"]'::jsonb, 0, 'O suporte busca resolver a demanda com eficiência, mantendo registro, comunicação clara e cordialidade, e encaminhando o que for necessário.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sp30', 'suporte', 'Médio', 'No ITIL, um incidente é:', '["Uma interrupção ou degradação não planejada de um serviço","Um pedido padrão de informação","Uma alteração planejada","Um elogio do usuário"]'::jsonb, 0, 'Incidente é a interrupção ou degradação não planejada de um serviço. Pedido padrão é requisição; alteração planejada é mudança.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sp31', 'suporte', 'Médio', 'A gestão de mudanças tem como objetivo:', '["Controlar alterações no ambiente de TI, avaliando riscos e impactos","Impedir qualquer alteração na empresa","Aumentar o número de falhas","Substituir o atendimento ao usuário"]'::jsonb, 0, 'Gestão de mudanças planeja, avalia riscos e controla alterações para reduzir impactos negativos, sem impedir mudanças necessárias.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sp32', 'suporte', 'Médio', 'A finalidade de uma base de conhecimento no suporte é:', '["Armazenar soluções e procedimentos para consulta e reutilização","Guardar apenas senhas dos usuários","Substituir todos os técnicos","Registrar apenas dados financeiros"]'::jsonb, 0, 'A base de conhecimento reúne soluções e procedimentos para agilizar atendimentos e padronizar respostas, sem armazenar senhas ou substituir pessoas.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sp33', 'suporte', 'Fácil', 'A LGPD é a lei que trata de:', '["Proteção de dados pessoais (Lei 13.709/2018)","Trânsito e transporte","Licitações públicas","Direitos autorais"]'::jsonb, 0, 'A LGPD (Lei Geral de Proteção de Dados, Lei 13.709/2018) disciplina o tratamento de dados pessoais no Brasil.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sp34', 'suporte', 'Médio', 'Segundo a LGPD, a ANPD é:', '["A autoridade nacional que regula e fiscaliza a proteção de dados","Uma empresa privada de tecnologia","O titular dos dados","O operador de dados"]'::jsonb, 0, 'A ANPD (Autoridade Nacional de Proteção de Dados) regula, orienta e fiscaliza o cumprimento da LGPD. Não se confunde com titular ou operador.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptl13', 'pt-leitura', 'Médio', 'A leitura que relaciona o texto ao seu contexto de produção e aos interesses envolvidos é chamada de:', '["Leitura ingênua","Leitura crítica","Leitura silenciosa","Leitura oral"]'::jsonb, 1, 'Leitura crítica analisa o texto em seu contexto, identificando intenções, interesses e relações de poder, indo além da decodificação.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptl14', 'pt-leitura', 'Fácil', 'Em ''Ele chegou atrasado porque perdeu o ônibus'', a relação de sentido entre as orações é de:', '["Oposição","Causa","Conclusão","Finalidade"]'::jsonb, 1, '''Porque'' introduz a causa do atraso: perdeu o ônibus. Oposição seria ''mas''; conclusão ''portanto''; finalidade ''para que''.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptl15', 'pt-leitura', 'Médio', 'Qual pergunta melhor orienta a identificação da finalidade de um texto?', '["Para que esse texto foi produzido?","Quantas palavras há no texto?","Quem é o autor do texto?","Em que ano o texto foi impresso?"]'::jsonb, 0, 'A finalidade é a função comunicativa do texto. Perguntar ''para que foi produzido'' ajuda a identificar se informa, convence, instrui, narra ou emociona.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptl16', 'pt-leitura', 'Difícil', 'Leia: ''A tecnologia aproxima quem está longe, mas afasta quem está perto.'' O enunciado explora:', '["Uma relação de causa e efeito","Um paradoxo construído por oposições","Uma enumeração de exemplos","Uma instrução de uso"]'::jsonb, 1, 'O enunciado cria um paradoxo ao opor ''aproxima'' e ''afasta'' em relação a ''longe'' e ''perto'', produzindo um efeito de contraste e reflexão.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptl17', 'pt-leitura', 'Médio', 'Para ser válida, uma inferência deve:', '["Basear-se em pistas do texto e no contexto, sem extrapolar o que ele autoriza","Ignorar o texto e usar apenas a opinião do leitor","Contradizer as informações explícitas","Depender exclusivamente do título"]'::jsonb, 0, 'Inferência válida é sustentada por pistas textuais e pelo contexto. Não pode contrariar o texto nem se apoiar apenas na opinião do leitor.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptl18', 'pt-leitura', 'Médio', 'Ao resumir um texto, é essencial:', '["Copiar todas as frases do original","Preservar as ideias principais e a relação lógica entre elas","Acrescentar opiniões pessoais","Eliminar a conclusão"]'::jsonb, 1, 'Resumo deve condensar as ideias principais e manter a relação lógica, sem copiar tudo nem inserir opiniões pessoais.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptg13', 'pt-generos', 'Médio', 'A diferença entre resumo e resenha é que:', '["O resumo apresenta as ideias principais; a resenha inclui também apreciação crítica","São exatamente a mesma coisa","A resenha apenas copia o texto","O resumo sempre traz opinião do autor"]'::jsonb, 0, 'Resumo condensa as ideias principais; resenha, além do resumo, apresenta avaliação crítica com argumentos.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptg14', 'pt-generos', 'Médio', 'O editorial de um jornal caracteriza-se por:', '["Expressar a opinião institucional do veículo sobre um tema atual","Relatar um fato sem qualquer opinião","Listar instruções de uso","Narrar uma história fictícia"]'::jsonb, 0, 'O editorial representa a posição do veículo sobre tema relevante, com caráter argumentativo e opinativo institucional.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptg15', 'pt-generos', 'Fácil', 'A função predominante de um anúncio publicitário é:', '["Informar dados científicos","Persuadir o público a consumir ou adotar algo","Ensinar um procedimento","Registrar leis e normas"]'::jsonb, 1, 'A publicidade tem função persuasiva: busca convencer o público a consumir um produto ou adotar uma ideia, usando recursos verbais e visuais.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptg16', 'pt-generos', 'Médio', 'Um texto expositivo costuma apresentar:', '["Apresentação do tema, desenvolvimento explicativo e conclusão","Apenas diálogos entre personagens","Somente uma lista de compras","Uma única frase sem desenvolvimento"]'::jsonb, 0, 'O texto expositivo apresenta e explica um tema de forma organizada: introdução, desenvolvimento e conclusão, sem necessariamente defender uma tese.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptg17', 'pt-generos', 'Difícil', 'A intertextualidade é:', '["O diálogo entre textos, por citação, paródia, alusão e outros recursos","A ausência de relação entre textos","Um erro de ortografia","Um tipo de pontuação"]'::jsonb, 0, 'Intertextualidade é a relação entre textos: citações, paródias, alusões, referências. Um texto dialoga com outros, ampliando sentidos.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptg18', 'pt-generos', 'Fácil', 'Um texto instrucional organiza-se, tipicamente, em:', '["Sequência de passos ou etapas para executar uma tarefa","Argumentos contra uma tese","Descrição de personagens","Versos e estrofes"]'::jsonb, 0, 'Textos instrucionais (manuais, receitas, tutoriais) organizam-se em etapas sequenciais, com verbos no imperativo e linguagem clara.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptc13', 'pt-coesao', 'Fácil', 'Em ''Ele não estudou; por isso, foi reprovado'', ''por isso'' indica:', '["Causa","Consequência","Oposição","Condição"]'::jsonb, 1, '''Por isso'' introduz consequência do fato anterior: não estudou → foi reprovado. Causa seria ''porque''; oposição ''mas''.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptc14', 'pt-coesao', 'Fácil', 'Em ''Ou você estuda, ou você trabalha'', o conectivo ''ou'' indica:', '["Adição","Conclusão","Alternância","Finalidade"]'::jsonb, 2, '''Ou... ou'' marca alternância/exclusão entre opções. Adição seria ''e''; conclusão ''portanto''; finalidade ''para que''.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptc15', 'pt-coesao', 'Médio', 'A elipse, como recurso de coesão, consiste em:', '["Repetir palavras sem necessidade","Omitir um termo já compreensível no contexto","Usar apenas sinônimos","Introduzir um novo assunto"]'::jsonb, 1, 'Elipse é a omissão de um termo que pode ser recuperado pelo contexto, evitando repetições e mantendo a coesão.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptc16', 'pt-coesao', 'Fácil', 'Em ''Comprei o carro que sonhava. Ele é vermelho.'', o pronome ''Ele'' retoma:', '["o carro","o sonho","a compra","o vermelho"]'::jsonb, 0, '''Ele'' retoma ''o carro'', referente anterior. Trata-se de referenciação anafórica por pronome.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptc17', 'pt-coesao', 'Médio', 'Assinale a alternativa em que o conectivo estabelece relação de FINALIDADE.', '["Estudou para que fosse aprovado.","Estudou, mas não foi aprovado.","Como estudou, foi aprovado.","Se estudar, será aprovado."]'::jsonb, 0, '''Para que'' indica finalidade (objetivo). ''Mas'' é oposição; ''como'' é causa; ''se'' é condição.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptc18', 'pt-coesao', 'Médio', 'A repetição intencional de palavras em um texto pode:', '["Reforçar uma ideia ou criar efeito de sentido","Sempre prejudicar a compreensão","Eliminar a coesão","Impedir a progressão temática"]'::jsonb, 0, 'A repetição pode ser recurso expressivo, reforçando ideias ou criando ritmo/ênfase. Não é necessariamente um defeito.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptr13', 'pt-recursos', 'Médio', 'Em ''O sol sorriu para a cidade'', há a figura de linguagem chamada:', '["Personificação (prosopopeia)","Hipérbole","Metonímia","Eufemismo"]'::jsonb, 0, 'Atribuir ação humana (''sorriu'') ao sol é personificação/prosopopeia. Hipérbole é exagero; metonímia é troca por proximidade; eufemismo suaviza.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptr14', 'pt-recursos', 'Médio', 'O uso do imperativo em ''Faça sua inscrição'' indica:', '["Orientação, pedido ou ordem ao interlocutor","Ação passada concluída","Hipótese irreal","Descrição de um objeto"]'::jsonb, 0, 'O imperativo expressa ordem, pedido, conselho ou orientação dirigida ao interlocutor. Não indica passado nem hipótese.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptr15', 'pt-recursos', 'Médio', 'Em ''Entreguei-lhe o livro'', o pronome ''lhe'' funciona como:', '["Sujeito","Objeto direto","Objeto indireto","Adjunto adnominal"]'::jsonb, 2, '''Lhe'' é pronome oblíquo que exerce função de objeto indireto (entreguei o livro A alguém). O objeto direto seria ''o'' (Entreguei-o).')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptr16', 'pt-recursos', 'Médio', 'Em ''Não sei se ele virá'', o ''se'' é:', '["Pronome reflexivo","Conjunção integrante","Partícula apassivadora","Índice de indeterminação do sujeito"]'::jsonb, 1, 'O ''se'' introduz uma oração subordinada substantiva objetiva direta (''se ele virá''), funcionando como conjunção integrante.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptr17', 'pt-recursos', 'Difícil', 'Em ''Ele falou com a diretora e com o coordenador'', a repetição da preposição ''com'' serve para:', '["Garantir clareza na coordenação dos complementos","Criar uma pergunta","Indicar futuro","Marcar o plural"]'::jsonb, 0, 'A repetição da preposição deixa claro que ambos os termos são complementos de ''falou com'', evitando ambiguidade na coordenação.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptr18', 'pt-recursos', 'Médio', 'Em ''Amanhã, quando você chegar, eu já terei saído'', a forma ''terei saído'' indica:', '["Ação futura anterior a outra ação futura","Ação passada concluída","Presente habitual","Ordem imperativa"]'::jsonb, 0, '''Terei saído'' é futuro do presente composto e indica ação que estará concluída antes de outra ação futura (sua chegada).')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptv13', 'pt-variacao', 'Médio', 'A construção ''nós vai'', presente em certas variedades do português, deve ser analisada como:', '["Erro absoluto, sem qualquer regra","Variação linguística com regras próprias, embora não corresponda à norma padrão","Influência de língua estrangeira","Impossibilidade de comunicação"]'::jsonb, 1, 'É uma variedade com funcionamento próprio, comum em registros informais. Não corresponde à norma padrão, mas não é ''ausência de regras''.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptv14', 'pt-variacao', 'Médio', 'A norma-padrão é:', '["A variedade de prestígio, usada em contextos formais e ensinada na escola","A única variedade correta da língua","A fala espontânea dos jovens","Um conjunto de gírias"]'::jsonb, 0, 'A norma-padrão é a variedade de prestígio, associada à escrita formal e ao ensino, mas não é a única variedade legítima da língua.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptv15', 'pt-variacao', 'Fácil', 'Adequar a linguagem significa:', '["Escolher o registro conforme o contexto, o interlocutor e a finalidade","Usar sempre a mesma linguagem em qualquer situação","Falar apenas em linguagem informal","Evitar a comunicação escrita"]'::jsonb, 0, 'Adequação é ajustar o registro (formal/informal, técnico/coloquial) à situação, ao interlocutor e ao objetivo da comunicação.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptv16', 'pt-variacao', 'Médio', 'A variação social (diastrática) relaciona-se a:', '["Grupos sociais, escolaridade, faixa etária e outros fatores sociais","Apenas diferenças entre países","Mudanças ocorridas ao longo dos séculos","A situação formal ou informal do discurso"]'::jsonb, 0, 'Variação diastrática decorre de fatores sociais (grupo, escolaridade, idade). Regional é diatópica; histórica é diacrônica; situacional é diafásica.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptv17', 'pt-variacao', 'Médio', 'O preconceito linguístico pode se manifestar quando:', '["Se ridiculariza o modo de falar de determinada região ou grupo social","Se valoriza a diversidade linguística","Se estuda a norma padrão","Se registra cientificamente a variação"]'::jsonb, 0, 'Ridicularizar ou desqualificar a fala de um grupo/região é preconceito linguístico, pois trata diferença como inferioridade.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptv18', 'pt-variacao', 'Fácil', 'O fato de a língua mudar ao longo do tempo é:', '["Natural e esperado, caracterizando a variação histórica","Um sinal de decadência da língua","Proibido pela gramática","Um erro dos falantes"]'::jsonb, 0, 'A mudança linguística é natural e contínua, caracterizando a variação histórica (diacrônica). Não significa decadência nem erro.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptw13', 'pt-reescrita', 'Fácil', 'Assinale a frase com concordância verbal correta.', '["Os alunos chegou cedo.","Os aluno chegaram cedo.","Os alunos chegaram cedo.","Os aluno chegou cedo."]'::jsonb, 2, 'O verbo concorda com o sujeito ''os alunos'' (3ª pessoa do plural): ''chegaram''. As demais alternativas apresentam erro de concordância.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptw14', 'pt-reescrita', 'Médio', 'Assinale a frase com emprego correto do pronome.', '["Entre eu e você, o assunto está resolvido.","Entre mim e você, o assunto está resolvido.","Para eu, o assunto está resolvido.","Sem mim fazer nada, o assunto foi resolvido."]'::jsonb, 1, 'Após preposição, usa-se ''mim'' quando não há verbo: ''Entre mim e você''. Com verbo no infinitivo, usa-se ''eu'' (''sem eu fazer''). ''Para eu'' só antes de verbo.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptw15', 'pt-reescrita', 'Médio', 'Assinale a alternativa com uso correto do acento grave (crase).', '["Refiro-me àquela situação.","Refiro-me à ele.","Refiro-me à uma situação.","Refiro-me à pé."]'::jsonb, 0, 'Há crase em ''àquela'' (a + aquela). Não há crase antes de pronome pessoal (''a ele''), de artigo indefinido (''a uma'') nem de palavra masculina (''a pé'').')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptw16', 'pt-reescrita', 'Médio', 'Assinale a frase com concordância verbal correta conforme a norma padrão.', '["Haviam muitos livros na estante.","Havia muitos livros na estante.","Houveram problemas na prova.","Fazem dois anos que ele saiu."]'::jsonb, 1, '''Haver'' e ''fazer'' indicando existência/tempo são impessoais e ficam no singular: ''Havia muitos livros'', ''Houve problemas'', ''Faz dois anos''.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptw17', 'pt-reescrita', 'Difícil', 'Assinale a alternativa que reescreve ''Os alunos que estudaram foram aprovados'' mantendo o sentido restritivo.', '["Os alunos, que estudaram, foram aprovados.","Somente os alunos que estudaram foram aprovados.","Os alunos foram aprovados e estudaram.","Todos os alunos estudaram e foram aprovados."]'::jsonb, 1, 'Sem vírgulas, a oração é restritiva: apenas os alunos que estudaram foram aprovados. ''Somente...'' preserva essa restrição; com vírgulas, a oração seria explicativa.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptw18', 'pt-reescrita', 'Fácil', 'Assinale a frase com pontuação correta.', '["Maria minha amiga chegou.","Maria, minha amiga chegou.","Maria, minha amiga, chegou.","Maria minha amiga, chegou."]'::jsonb, 2, 'O aposto explicativo ''minha amiga'' deve ser isolado por vírgulas: ''Maria, minha amiga, chegou.''')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('hw34', 'hardware', 'Fácil', 'Qual componente é responsável por armazenar dados de forma permanente, mantendo-os mesmo com o computador desligado?', '["Memória RAM","Memória cache","Unidade de armazenamento (SSD ou HD)","Registradores da CPU"]'::jsonb, 2, 'RAM, cache e registradores são memórias voláteis (perdem os dados sem energia). O armazenamento secundário (SSD/HD) mantém os dados de forma persistente.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('hw35', 'hardware', 'Médio', 'A memória cache da CPU caracteriza-se por:', '["Ser lenta e de grande capacidade, como um HD externo","Ser uma memória volátil, rápida e pequena, que reduz a latência entre a CPU e a RAM","Armazenar arquivos permanentemente","Substituir a fonte de alimentação"]'::jsonb, 1, 'A cache é volátil, muito rápida e pequena, armazenando dados e instruções frequentemente acessados para diminuir a espera da CPU.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('hw36', 'hardware', 'Médio', 'Qual firmware é responsável por inicializar o hardware ao ligar o computador e dar início ao carregamento do sistema operacional?', '["BIOS/UEFI","Driver de dispositivo","Gerenciador de tarefas","Interpretador de comandos"]'::jsonb, 0, 'BIOS/UEFI realiza o POST, inicializa dispositivos e localiza o carregador de boot do SO. Drivers controlam dispositivos após o SO iniciar.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('hw37', 'hardware', 'Médio', 'A principal função do barramento PCI Express (PCIe) é:', '["Armazenar arquivos do usuário","Interligar dispositivos de alta velocidade, como placas de vídeo e SSDs NVMe, à placa-mãe","Converter corrente alternada em contínua","Gerenciar permissões de usuários"]'::jsonb, 1, 'PCIe é um barramento serial de alta largura de banda para expansão (GPU, SSD NVMe, placas de rede). Armazenamento é função do SSD/HD e a conversão CA/CC é da fonte.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('hw38', 'hardware', 'Difícil', 'Sobre os SSDs, o que significa NVMe?', '["Um padrão de formatação de arquivos","Um tipo de memória volátil","Um conector exclusivo de HDs magnéticos","Um protocolo de comunicação de alto desempenho e baixa latência, tipicamente usado sobre PCIe"]'::jsonb, 3, 'NVMe (Non-Volatile Memory Express) é um protocolo otimizado para memória flash, via PCIe. Não é formato de arquivo (NTFS/ext4) nem conector físico (M.2 é formato/conector).')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('hw39', 'hardware', 'Fácil', 'Qual dispositivo converte a corrente alternada (CA) da rede elétrica em corrente contínua (CC) utilizada pelos componentes do computador?', '["Fonte de alimentação","No-break","Estabilizador","Placa-mãe"]'::jsonb, 0, 'A fonte (PSU) retifica CA em CC e fornece tensões reguladas. O estabilizador ajusta a tensão e o no-break fornece reserva de energia, mas não são os responsáveis pela conversão CA/CC dos componentes.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('so33', 'so', 'Fácil', 'Qual é a principal função de um sistema operacional?', '["Compilar programas-fonte","Gerenciar os recursos de hardware e oferecer abstração e interface para programas e usuários","Armazenar dados permanentemente","Executar apenas cálculos matemáticos"]'::jsonb, 1, 'O SO gerencia CPU, memória, arquivos e dispositivos, servindo de intermediário entre hardware e aplicações. Compilar é tarefa de compiladores e armazenar dados é do armazenamento.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('so34', 'so', 'Médio', 'Em sistemas operacionais, um processo é:', '["Um programa em execução, com contexto, memória e recursos associados","Um arquivo de configuração do kernel","Um tipo de memória cache","Um dispositivo de entrada e saída"]'::jsonb, 0, 'Programa é um arquivo estático; processo é o programa em execução, com PCB, espaço de endereçamento e recursos alocados.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('so35', 'so', 'Médio', 'Sobre threads de um mesmo processo, é correto afirmar:', '["Não compartilham nenhum dado entre si","Compartilham o espaço de endereçamento e recursos do processo, mas possuem pilha e contexto de execução próprios","Correspondem sempre a processos independentes","São inevitavelmente mais lentas que processos"]'::jsonb, 1, 'Threads do mesmo processo compartilham memória global, arquivos abertos e código, mas cada uma tem pilha, registradores e estado próprios. São mais leves que processos.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('so36', 'so', 'Médio', 'Qual é a função do escalonador (scheduler) de CPU?', '["Traduzir endereços virtuais em físicos","Controlar permissões de acesso a arquivos","Decidir qual processo ou thread pronto usará a CPU e por quanto tempo","Compactar dados na memória"]'::jsonb, 2, 'O escalonador escolhe o próximo processo pronto conforme a política (ex.: round-robin, prioridade). Tradução de endereços é da MMU e permissões são do sistema de arquivos.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('so37', 'so', 'Médio', 'O fenômeno do thrashing (trepidação) ocorre quando:', '["O SO passa a maior parte do tempo movimentando páginas entre RAM e disco devido à escassez de memória física, degradando o desempenho","O processador aumenta a frequência de clock","O disco rígido é substituído por SSD","Vários usuários acessam o mesmo arquivo simultaneamente"]'::jsonb, 0, 'Com pouca memória física, o SO faz swap excessivo de páginas, levando a CPU a esperar E/S quase o tempo todo. O desempenho cai drasticamente.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('so38', 'so', 'Difícil', 'Em sistemas operacionais, um deadlock caracteriza-se por:', '["Um erro de gravação no disco","Uma situação em que processos ficam bloqueados permanentemente à espera de recursos retidos por outros processos do ciclo","Um tipo de interrupção de hardware","Uma técnica de paginação"]'::jsonb, 1, 'Deadlock surge com condições como exclusão mútua, posse e espera, não preempção e espera circular. Diferente de starvation, o bloqueio é permanente no ciclo.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('rd35', 'redes', 'Fácil', 'Qual protocolo fornece automaticamente endereços IP e outras configurações de rede aos dispositivos?', '["DNS","HTTP","DHCP","FTP"]'::jsonb, 2, 'DHCP atribui IP, máscara, gateway e DNS dinamicamente. DNS resolve nomes, HTTP transfere páginas e FTP transfere arquivos.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('rd36', 'redes', 'Fácil', 'A principal função do DNS é:', '["Traduzir nomes de domínio em endereços IP","Atribuir endereços MAC aos dispositivos","Criptografar o tráfego da rede","Enviar e receber e-mails"]'::jsonb, 0, 'DNS (Domain Name System) resolve nomes como www.gov.br para endereços IP. Endereços MAC são atribuídos na fabricação e criptografia é função do TLS, por exemplo.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('rd37', 'redes', 'Médio', 'No modelo TCP/IP, os protocolos TCP e IP atuam, respectivamente, nas camadas:', '["Aplicação e transporte","Transporte e internet","Internet e transporte","Enlace e física"]'::jsonb, 1, 'TCP pertence à camada de transporte (portas, conexão, confiabilidade); IP pertence à camada de internet (endereçamento lógico e roteamento).')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('rd38', 'redes', 'Médio', 'Comparando TCP e UDP, assinale a afirmação correta.', '["Ambos são orientados a conexão e garantem a entrega","UDP é orientado a conexão e confiável; TCP não","TCP é orientado a conexão e confiável; UDP não é orientado a conexão e não garante entrega","TCP é usado em streaming por ter menor latência que UDP"]'::jsonb, 2, 'TCP usa handshake, confirmações e retransmissão (confiável). UDP não estabelece conexão e tem menor overhead/latência, sendo usado em streaming, VoIP e DNS.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('rd39', 'redes', 'Médio', 'Qual é a função típica de um switch de camada 2?', '["Roteiar pacotes entre redes distintas com base em endereços IP","Encaminhar quadros Ethernet com base em endereços MAC dentro de uma LAN","Converter sinais analógicos em digitais","Atribuir endereços IP automaticamente"]'::jsonb, 1, 'O switch L2 aprende MACs e encaminha quadros na mesma rede local. Roteamento por IP é função do roteador (camada 3); DHCP é serviço de servidor.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('rd40', 'redes', 'Difícil', 'Sobre a rede 192.168.1.0/24, é correto afirmar:', '["Possui 254 endereços utilizáveis para hosts, pois rede (.0) e broadcast (.255) são reservados","Possui 256 endereços utilizáveis, todos para hosts","Sua máscara de sub-rede é 255.255.0.0","Pertence à classe A de endereçamento"]'::jsonb, 0, '/24 corresponde a 255.255.255.0, com 2^8 = 256 endereços; 254 utilizáveis para hosts (excluem-se endereço de rede e broadcast). É classe C (privada).')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ae34', 'escritorio', 'Fácil', 'No Microsoft Word (ou LibreOffice Writer), qual recurso facilita a padronização de títulos e a geração automática de sumário?', '["Mala direta","Controle de alterações","Estilos e títulos (Títulos/Heading + Sumário automático)","Quebra de página"]'::jsonb, 2, 'Aplicar estilos de título permite gerar e atualizar o sumário automaticamente, mantendo a padronização. Mala direta cria documentos personalizados em massa.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ae35', 'escritorio', 'Médio', 'No Excel/Calc, qual função soma os valores de um intervalo que atendem a um critério?', '["SOMA (SUM)","SOMASE (SUMIF)","CONT.NÚM (COUNT)","MÉDIA (AVERAGE)"]'::jsonb, 1, 'SOMASE/SUMIF soma apenas as células que satisfazem o critério. Para vários critérios, usa-se SOMASES/SUMIFS.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ae36', 'escritorio', 'Médio', 'No Excel/Calc, a referência $A$1 é uma referência:', '["Relativa, que muda ao copiar a fórmula","Mista, que fixa apenas a coluna","Absoluta, que mantém coluna e linha ao copiar a fórmula","Externa, que aponta para outra pasta de trabalho"]'::jsonb, 2, 'O cifrão antes da coluna e da linha ($A$1) fixa ambas na cópia da fórmula. $A1 seria mista (fixa coluna) e A$1 também mista (fixa linha).')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ae37', 'escritorio', 'Médio', 'No PowerPoint/Impress, qual recurso permite definir layout, fontes e cores para serem aplicados de forma consistente a todos os slides?', '["Comentários","Transições","Slide Mestre (Slide Master)","Mala direta"]'::jsonb, 2, 'O Slide Mestre concentra os estilos e layouts que os slides herdam, garantindo padronização. Transições são efeitos entre slides.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ae38', 'escritorio', 'Médio', 'No Excel, o que faz a função PROCV (VLOOKUP)?', '["Soma valores de uma coluna","Procura um valor na primeira coluna de um intervalo e retorna um valor da mesma linha em outra coluna","Conta células vazias","Ordena a planilha automaticamente"]'::jsonb, 1, 'PROCV/VLOOKUP pesquisa um valor na primeira coluna do intervalo e retorna o dado da coluna especificada na mesma linha. Para busca em qualquer direção, há ÍNDICE+CORRESP/XLOOKUP.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ae39', 'escritorio', 'Fácil', 'Qual é o formato padrão de arquivo de planilha do LibreOffice Calc?', '[".docx",".ods",".pptx",".odt"]'::jsonb, 1, '.ods é o formato OpenDocument Spreadsheet. .odt é texto, .docx e .pptx são formatos do Microsoft Office.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('in33', 'internet', 'Fácil', 'O que caracteriza o HTTPS em relação ao HTTP?', '["É um protocolo exclusivo para e-mails","É um formato de imagem","É o HTTP com criptografia via TLS/SSL, protegendo os dados em trânsito","É um protocolo de rede sem fio"]'::jsonb, 2, 'HTTPS = HTTP sobre TLS/SSL, garantindo confidencialidade e integridade entre navegador e servidor. Não significa que o site seja confiável em conteúdo.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('in34', 'internet', 'Médio', 'No contexto da navegação web, o que são cookies?', '["Vírus que apagam arquivos do computador","Componentes físicos do computador","Pequenos dados armazenados pelo navegador a pedido do site, usados para sessão, preferências ou rastreamento","Um tipo de firewall"]'::jsonb, 2, 'Cookies são arquivos de texto/dados do site no navegador. Podem ser necessários (sessão) ou usados para rastreamento/publicidade, exigindo controle de privacidade.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('in35', 'internet', 'Fácil', 'Na URL https://www.gov.br/pi/pt-br/assuntos/noticias, qual parte corresponde ao domínio?', '["https","www.gov.br","/pi/pt-br/assuntos/noticias","noticias"]'::jsonb, 1, 'O domínio é www.gov.br. ''https'' é o esquema/protocolo e o restante é o caminho do recurso.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('in36', 'internet', 'Médio', 'Qual método HTTP envia dados no corpo da requisição, em vez de anexá-los à URL?', '["GET","HEAD","DELETE","POST"]'::jsonb, 3, 'POST envia dados no corpo (ex.: formulários), evitando exposição na URL. GET envia parâmetros na query string. Nenhum dos dois é cifrado por si só — isso depende do HTTPS.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('in37', 'internet', 'Médio', 'Ao receber um e-mail dizendo que sua senha expirou e pedindo para clicar em um link, a conduta mais segura é:', '["Clicar no link e digitar a senha imediatamente","Responder ao e-mail informando a senha","Não clicar no link e acessar o serviço diretamente pelo endereço oficial, conferindo o remetente","Encaminhar o e-mail para todos os contatos"]'::jsonb, 2, 'É um padrão de phishing. Acessar o site oficialmente e verificar o remetente evita a captura de credenciais. Nunca envie senha por e-mail.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('in38', 'internet', 'Fácil', 'Em um mecanismo de busca, qual operador é usado para procurar uma expressão exata?', '["-","OR","*","Aspas duplas (''expressão'')"]'::jsonb, 3, 'Aspas duplas delimitam a expressão exata. O sinal de menos exclui um termo, OR alterna termos e o asterisco costuma ser curinga.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sg33', 'seguranca', 'Fácil', 'Phishing é um golpe que consiste em:', '["Aumentar a velocidade da rede","Enganar o usuário com mensagens ou sites falsos para obter dados sensíveis","Criptografar o disco rígido","Fazer backup dos dados"]'::jsonb, 1, 'Phishing simula comunicações legítimas (bancos, órgãos públicos) para capturar senhas e dados. Criptografia de disco não tem relação com o golpe.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sg34', 'seguranca', 'Médio', 'A principal função de um firewall é:', '["Aumentar a largura de banda da internet","Armazenar senhas de forma segura","Filtrar o tráfego de rede conforme regras de segurança","Realizar backup automático em nuvem"]'::jsonb, 2, 'Firewall controla pacotes/conexões de entrada e saída com base em regras (portas, IPs, aplicações). Não elimina vírus nem substitui antivírus/backup.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sg35', 'seguranca', 'Médio', 'Sobre VPN (Virtual Private Network), é correto afirmar:', '["Torna o computador imune a malwares","Substitui o antivírus e o firewall","Cria um túnel criptografado entre o dispositivo e a rede, protegendo os dados em trânsito","É um tipo de senha de acesso"]'::jsonb, 2, 'A VPN cifra o tráfego do dispositivo até o servidor VPN, protegendo dados em redes públicas. Não impede infecção por malware nem substitui outras camadas de segurança.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sg36', 'seguranca', 'Médio', 'A regra de backup 3-2-1 recomenda:', '["3 cópias dos dados, em 2 mídias diferentes, com 1 cópia fora do local (offsite)","3 senhas, 2 usuários e 1 computador","3 antivírus, 2 firewalls e 1 VPN","3 backups por mês, 2 em nuvem e 1 local"]'::jsonb, 0, '3 cópias, em 2 tipos de mídia distintos, sendo 1 externa (offsite) reduz riscos de perda por falha, ataque ou desastre local.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sg37', 'seguranca', 'Médio', 'Em um sistema, a forma adequada de armazenar senhas no banco de dados é:', '["Texto puro","Codificação Base64","Criptografia simétrica reversível simples","Hash forte com salt (ex.: bcrypt ou Argon2)"]'::jsonb, 3, 'Hash é irreversível e o salt dificulta ataques de tabela/rainbow. Base64 é codificação, não proteção; criptografia reversível permite recuperar a senha.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sg38', 'seguranca', 'Difícil', 'Qual é a diferença entre autenticação e autorização?', '["São conceitos sinônimos","Autenticação verifica a identidade; autorização define o que o usuário autenticado pode acessar/fazer","Autorização verifica a identidade; autenticação define permissões","Ambas tratam apenas da criptografia dos dados em repouso"]'::jsonb, 1, 'Autenticação = ''quem é você'' (senha, token, biometria). Autorização = ''o que você pode fazer'' (permissões/papéis).')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('bd36', 'bd-prog', 'Fácil', 'Em um banco de dados relacional, a chave primária (PK) de uma tabela tem a função de:', '["Permitir valores nulos","Criar backup automático","Definir o índice de compressão","Identificar unicamente cada registro"]'::jsonb, 3, 'A PK identifica cada linha de forma única e não admite nulos. Garante integridade de entidade.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('bd37', 'bd-prog', 'Fácil', 'Qual comando SQL altera dados já existentes em uma tabela?', '["SELECT","CREATE","ALTER","UPDATE"]'::jsonb, 3, 'UPDATE modifica registros existentes (geralmente com WHERE). ALTER altera a estrutura da tabela; CREATE cria objetos; SELECT consulta.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('bd38', 'bd-prog', 'Médio', 'Em SQL, o INNER JOIN entre duas tabelas retorna:', '["Todos os registros da tabela da esquerda, com nulos quando não há correspondência","Todos os registros de ambas as tabelas sem condição","Apenas os registros que atendem à condição de junção nas duas tabelas","Somente as colunas da tabela da direita"]'::jsonb, 2, 'INNER JOIN retorna a interseção conforme a condição ON. LEFT JOIN mantém todos da esquerda; CROSS JOIN combina todos sem condição.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('bd39', 'bd-prog', 'Médio', 'Para que uma tabela esteja na Terceira Forma Normal (3FN), é necessário:', '["Que não exista chave primária","Que todos os campos sejam multivalorados","Que exista apenas uma tabela no banco","Que esteja na 2FN e não possua dependências transitivas de atributos não-chave em relação à chave"]'::jsonb, 3, '3FN = 2FN + eliminação de dependências transitivas (atributo não-chave dependendo de outro não-chave). Multivalorados remetem à 1FN.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('bd40', 'bd-prog', 'Médio', 'Nas propriedades ACID de transações, a Durabilidade (D) garante que:', '["As alterações confirmadas (commit) permanecem persistidas mesmo após falha ou reinício do SGBD","A transação nunca falha","As transações sejam executadas em paralelo sem bloqueios","Os dados são apagados após o commit"]'::jsonb, 0, 'Durabilidade = após o commit, os dados são persistentes (via logs/journal). Atomicidade = tudo ou nada; Consistência = regras respeitadas; Isolamento = transações concorrentes não interferem entre si.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('bd41', 'bd-prog', 'Difícil', 'Qual é o principal efeito da criação de um índice em uma coluna de tabela?', '["Garante automaticamente a unicidade da coluna","Elimina a necessidade de chave primária","Acelera consultas que filtram ou ordenam por essa coluna, com custo adicional de espaço e em operações de escrita","Reduz o tamanho físico da tabela"]'::jsonb, 2, 'Índices aceleram leituras (WHERE/ORDER BY/JOIN), mas consomem espaço e tornam INSERT/UPDATE/DELETE mais lentos. Unicidade só é automática em índice UNIQUE/constraint.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ia33', 'ia', 'Fácil', 'O aprendizado de máquina supervisionado caracteriza-se por:', '["Agrupar dados sem qualquer rótulo","Treinar com dados rotulados, em que as saídas esperadas são conhecidas","Usar apenas regras fixas programadas manualmente","Dispensar dados de treinamento"]'::jsonb, 1, 'No supervisionado há pares entrada-saída (rótulos) para o modelo aprender a mapear. O não supervisionado trabalha sem rótulos (ex.: agrupamento).')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ia34', 'ia', 'Médio', 'A tarefa de agrupar clientes semelhantes sem rótulos prévios é exemplo de:', '["Aprendizado supervisionado","Aprendizado não supervisionado (clustering)","Programação orientada a objetos","Compilação"]'::jsonb, 1, 'Clustering é aprendizado não supervisionado, pois descobre grupos pela similaridade sem respostas conhecidas.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ia35', 'ia', 'Médio', 'O overfitting (sobreajuste) ocorre quando o modelo:', '["Não consegue aprender nem os dados de treino","Tem desempenho perfeito em qualquer conjunto","Aprende demais os dados de treino, inclusive ruído, e generaliza mal para dados novos","É treinado sem dados"]'::jsonb, 2, 'Overfitting = baixo erro no treino e alto erro em validação/teste. Combate-se com mais dados, regularização, validação cruzada e modelos mais simples.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ia36', 'ia', 'Médio', 'Sobre modelos de linguagem de grande porte (LLMs), é correto afirmar que:', '["Suas respostas são sempre verdadeiras e dispensam verificação","Geram texto a partir de padrões aprendidos e podem produzir informações incorretas (alucinações)","Não utilizam dados de treinamento","Funcionam apenas com regras if/else"]'::jsonb, 1, 'LLMs produzem texto estatisticamente plausível, não uma base de fatos garantida; por isso podem ''alucinar'' e exigem checagem.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ia37', 'ia', 'Fácil', 'Em IA generativa, um prompt é:', '["O arquivo executável do modelo","Um tipo de placa de vídeo","O texto ou instrução fornecido ao modelo para orientar a resposta","O resultado do treinamento"]'::jsonb, 2, 'Prompt é a entrada/instrução do usuário (pergunta, contexto, formato desejado). A saída é a resposta gerada.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ia38', 'ia', 'Difícil', 'Em uma classificação binária com classes desbalanceadas (ex.: 95% negativos e 5% positivos), qual avaliação é mais adequada?', '["Apenas acurácia","Precisão, recall, F1-score e matriz de confusão","Tamanho do arquivo do modelo","Tempo de treinamento"]'::jsonb, 1, 'A acurácia pode ser alta apenas por sempre prever a classe majoritária. Precisão, recall, F1 e matriz de confusão mostram o desempenho na classe minoritária.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sp35', 'suporte', 'Fácil', 'Na ITIL, qual é a diferença entre incidente e problema?', '["São sinônimos","Incidente é a interrupção ou degradação de um serviço; problema é a causa raiz de um ou mais incidentes","Problema é sempre mais simples que um incidente","Incidente é uma mudança planejada"]'::jsonb, 1, 'Incidente afeta o serviço agora e deve ser restaurado rapidamente; problema investiga a causa raiz para evitar recorrência.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sp36', 'suporte', 'Médio', 'Em gestão de serviços de TI, o que é um SLA?', '["Um tipo de antivírus","Um protocolo de rede","Um acordo que define níveis de serviço acordados, como prazos e disponibilidade","Uma linguagem de programação"]'::jsonb, 2, 'SLA (Service Level Agreement) formaliza metas de atendimento (tempo de resposta/solução, disponibilidade) entre a TI e o cliente.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sp37', 'suporte', 'Fácil', 'Qual é uma boa prática no registro de um chamado de suporte?', '["Fechar o chamado sem registrar a solução","Culpar o usuário no relatório","Omitir o status do atendimento","Registrar descrição do problema, ações realizadas e solução final"]'::jsonb, 3, 'O registro completo garante rastreabilidade, histórico para problemas recorrentes e continuidade do atendimento por outros níveis.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sp38', 'suporte', 'Médio', 'A manutenção preventiva de computadores tem como objetivo:', '["Corrigir falhas somente depois que o equipamento quebra","Aumentar os custos de suporte","Formatar as máquinas mensalmente","Evitar falhas por meio de verificações, limpezas e atualizações periódicas"]'::jsonb, 3, 'Preventiva antecipa problemas (poeira, atualizações, disco, backups). Corretiva atua após a falha; preditiva monitora indicadores.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sp39', 'suporte', 'Médio', 'Na gestão de incidentes, o escalonamento (escalation) consiste em:', '["Excluir o chamado do sistema","Encaminhar o atendimento a um nível mais especializado ou autorizado quando necessário","Transferir o problema para o usuário","Reiniciar o computador do cliente"]'::jsonb, 1, 'Escalonamento funcional leva o caso a especialistas; hierárquico envolve gestores/fornecedores. Serve para cumprir prazos e resolver casos complexos.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sp40', 'suporte', 'Difícil', 'Sobre a documentação de suporte (tickets), é correto afirmar que:', '["Serve apenas para fins contábeis","Pode ser descartada assim que o usuário desliga o computador","Deve conter informações rastreáveis e status atualizado, permitindo acompanhamento e histórico","Não precisa identificar o usuário ou o equipamento"]'::jsonb, 2, 'Tickets rastreáveis (solicitante, ativo, histórico, status) permitem gestão, auditoria e base de conhecimento. São registros do serviço, não simples contabilidade.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptl19', 'pt-leitura', 'Fácil', 'Realizar uma leitura crítica de um texto significa:', '["Aceitar integralmente o que o autor afirma","Memorizar o texto para repeti-lo","Questionar argumentos, identificar pressupostos e avaliar a consistência das informações","Ler apenas o título e o primeiro parágrafo"]'::jsonb, 2, 'Leitura crítica examina o que está dito, como está dito e o que se pretende com isso, avaliando argumentos e possíveis intenções.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptl20', 'pt-leitura', 'Médio', 'Em ''O aluno que não entregou o trabalho ficou de recuperação'', a informação de que o aluno não entregou o trabalho é:', '["Explícita, pois está afirmada no texto","Uma inferência sem pista linguística","Contrária ao texto","Uma pressuposição não afirmada"]'::jsonb, 0, 'A oração ''que não entregou o trabalho'' está escrita no enunciado: é informação explícita. Não confunda com inferência (dedução a partir do dito).')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptl21', 'pt-leitura', 'Médio', 'Leia: ''Depois de três horas de reunião, todos saíram sem uma decisão.'' O trecho permite inferir que:', '["A reunião terminou sem que se chegasse a uma decisão","A reunião foi cancelada","Todos decidiram rapidamente","A decisão foi unânime"]'::jsonb, 0, 'A expressão ''saíram sem uma decisão'' indica que o objetivo de decidir não foi alcançado, embora a reunião tenha ocorrido por três horas.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptl22', 'pt-leitura', 'Médio', 'A pressuposição presente em ''Pedro parou de fumar'' é que:', '["Pedro nunca fumou","Pedro fumava anteriormente","Pedro vai começar a fumar","Pedro detesta cigarros"]'::jsonb, 1, 'O verbo ''parar de'' pressupõe que a ação era praticada antes. A pressuposição é uma informação tomada como verdadeira pelo enunciador.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptl23', 'pt-leitura', 'Difícil', 'Em ''A empresa cresceu, mas demitiu funcionários'', o conectivo ''mas'' indica que o segundo fato:', '["Confirma o primeiro","Contraria a expectativa positiva criada pelo primeiro","É consequência lógica do primeiro","Indica a causa do primeiro"]'::jsonb, 1, '''Crescer'' cria expectativa de geração de empregos; ''demitiu'' quebra essa expectativa. ''Mas'' marca oposição/contraste argumentativo.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptl24', 'pt-leitura', 'Médio', 'Para localizar uma informação específica em um texto longo, a estratégia mais adequada é:', '["Ler palavra por palavra desde o início sem objetivo","Ler apenas a última linha do texto","Leitura seletiva (skimming/scanning), usando palavras-chave e títulos","Ignorar subtítulos e negritos"]'::jsonb, 2, 'Skimming dá visão geral; scanning busca termos específicos. Títulos, negritos e palavras-chave orientam a localização rápida da informação.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptg19', 'pt-generos', 'Médio', 'Em relação à notícia, a reportagem costuma:', '["Ser mais curta e sem título","Aprofundar o tema com contextualização, dados e possíveis fontes variadas","Não apresentar fatos","Ser escrita apenas em versos"]'::jsonb, 1, 'A notícia é mais objetiva e breve; a reportagem amplia o tema com entrevistas, dados, antecedentes e consequências.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptg20', 'pt-generos', 'Médio', 'O requerimento é um gênero textual pertencente ao domínio:', '["Jornalístico","Publicitário","Literário","Administrativo/oficial"]'::jsonb, 3, 'Requerimento é um documento administrativo formal para solicitar algo a uma autoridade/instituição. Segue estrutura como identificação, exposição do pedido, data e assinatura.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptg21', 'pt-generos', 'Fácil', 'A finalidade predominante de uma receita culinária é:', '["Emocionar o leitor","Narrar uma história de ficção","Defender uma opinião","Instruir sobre o modo de preparo de um prato"]'::jsonb, 3, 'Receita é gênero instrucional: apresenta ingredientes e sequência de procedimentos (verbos no imperativo/infinitivo).')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptg22', 'pt-generos', 'Médio', 'A carta do leitor caracteriza-se por:', '["Ser escrita por um leitor a um veículo de comunicação, comentando ou opinando sobre conteúdo publicado","Ser uma obra literária extensa","Ser um documento exclusivamente jurídico","Nunca expressar opinião"]'::jsonb, 0, 'É gênero argumentativo do domínio jornalístico: o leitor manifesta concordância, discordância ou esclarecimento sobre matéria publicada.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptg23', 'pt-generos', 'Médio', 'O post de blog é um gênero digital que geralmente apresenta:', '["Linguagem técnica sem interação","Obrigatoriamente formato impresso","Estrutura fixa de requerimento","Título chamativo, texto de extensão variável e possibilidade de comentários"]'::jsonb, 3, 'Posts de blog são publicações digitais, muitas vezes com tom pessoal/informal, links, imagens e espaço para comentários.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptg24', 'pt-generos', 'Difícil', 'Assinale a associação correta entre gênero e finalidade.', '["Verbete de dicionário — definir/explicar o significado de um termo","Notícia — defender a opinião do autor","Crônica — instruir sobre montagem de móveis","Editorial — narrar uma lenda"]'::jsonb, 0, 'Verbete define termos. Notícia informa, editorial opina, crônica aborda fatos do cotidiano com estilo literário e manual instrui.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptc19', 'pt-coesao', 'Médio', 'Em ''O candidato estudou bastante. Assim, conseguiu a aprovação.'', o conectivo ''assim'' introduz:', '["Finalidade","Concessão","Alternância","Conclusão"]'::jsonb, 3, '''Assim'' equivale a ''portanto, por isso'': tira uma conclusão do que foi dito antes. Finalidade seria ''para que''; concessão, ''embora''.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptc20', 'pt-coesao', 'Médio', 'Assinale a alternativa em que o conectivo expressa CONDIÇÃO.', '["Porque choveu, a prova foi adiada.","Caso chova, a prova será adiada.","Embora chova, a prova ocorrerá.","Choveu, portanto a prova foi adiada."]'::jsonb, 1, '''Caso'' equivale a ''se'': introduz condição. ''Porque'' é causa, ''embora'' é concessão e ''portanto'' é conclusão.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptc21', 'pt-coesao', 'Médio', 'No período ''Trabalhou tanto que adoeceu'', a expressão ''tanto que'' indica:', '["Causa","Finalidade","Concessão","Consequência"]'::jsonb, 3, 'A oração ''que adoeceu'' é consequência da intensidade de trabalho (''tanto que''). Causa seria ''porque trabalhou''.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptc22', 'pt-coesao', 'Difícil', 'Em ''O governo anunciou medidas. Estas, porém, não agradaram à população.'', o pronome ''estas'' refere-se a:', '["À população","Ao governo","Às medidas anunciadas","Às consequências futuras"]'::jsonb, 2, '''Estas'' é anafórico e retoma ''medidas'' (termo mais próximo e compatível). ''Porém'' marca oposição entre o anúncio e a reação.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptc23', 'pt-coesao', 'Médio', 'Em ''Maria foi ao mercado; comprou frutas e legumes; voltou para casa.'', qual recurso de coesão atua nas orações seguintes?', '["Catáfora","Hipérbole","Metonímia","Elipse do sujeito ''Maria''"]'::jsonb, 3, 'O sujeito ''Maria'' fica subentendido nas orações seguintes (elipse), mantendo a continuidade sem repetição. Catáfora é a referência antecipada.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptc24', 'pt-coesao', 'Médio', 'Em ''Ainda que seja difícil, vale a pena tentar'', a locução ''ainda que'' estabelece relação de:', '["Concessão","Causa","Condição","Consequência"]'::jsonb, 0, '''Ainda que'' equivale a ''embora'': admite um obstáculo que não impede a conclusão principal. Condição seria ''desde que''/''se''.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptr19', 'pt-recursos', 'Médio', 'Em ''Li Machado de Assis no ensino médio'', a figura de linguagem é:', '["Hipérbole","Comparação","Metonímia (autor pela obra)","Antítese"]'::jsonb, 2, 'Usa-se o autor para indicar a obra. Na metáfora há comparação implícita; na hipérbole, exagero.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptr20', 'pt-recursos', 'Médio', 'Em ''Ele correu como um foguete'', ocorre:', '["Metáfora","Comparação (símile)","Metonímia","Personificação"]'::jsonb, 1, 'A presença do conectivo comparativo ''como'' caracteriza comparação. Sem ''como'' (''Ele é um foguete''), seria metáfora.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptr21', 'pt-recursos', 'Médio', 'A figura que suaviza uma expressão desagradável, como em ''ele passou desta para melhor'', é:', '["Ironia","Pleonasmo","Sinestesia","Eufemismo"]'::jsonb, 3, 'Eufemismo substitui termos duros/desagradáveis por expressões mais suaves (morreu → passou desta para melhor).')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptr22', 'pt-recursos', 'Médio', 'A construção ''subir para cima'' é exemplo de:', '["Antítese","Hipérbole","Onomatopeia","Pleonasmo vicioso (redundância)"]'::jsonb, 3, 'Há redundância desnecessária, pois ''subir'' já indica movimento para cima. Pleonasmo literário, por sua vez, pode ser intencional e expressivo.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptr23', 'pt-recursos', 'Médio', 'Dizer ''Que bela chuva!'' durante uma tempestade que alagou a cidade é exemplo de:', '["Eufemismo","Metonímia","Pleonasmo","Ironia"]'::jsonb, 3, 'A ironia expressa o contrário do que se diz literalmente, apoiada no contexto.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptr24', 'pt-recursos', 'Médio', 'Em ''A guerra e a paz dividem o mundo'', a figura que contrapõe ideias opostas é:', '["Pleonasmo","Metonímia","Eufemismo","Antítese"]'::jsonb, 3, 'Antítese contrapõe termos/ideias de sentidos opostos (''guerra'' x ''paz'').')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptv19', 'pt-variacao', 'Médio', 'A variação situacional (diafásica) manifesta-se quando o falante:', '["Altera o registro conforme a situação formal ou informal","Muda de região geográfica","Modifica a língua ao longo dos séculos","Pertence a diferentes grupos sociais"]'::jsonb, 0, 'Diafásica = estilo/registro conforme a situação (formal x informal). Diatópica é regional; diacrônica é histórica; diastrática é social.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptv20', 'pt-variacao', 'Fácil', 'Assinale a alternativa adequada a uma comunicação formal, como um ofício.', '["E aí, mano, beleza?","Valeu, falou!","Tô na correria, depois a gente vê.","Prezado senhor, solicito a gentileza de informar..."]'::jsonb, 3, 'Ofício exige norma padrão, tratamento respeitoso e clareza. Gírias e abreviações são inadequadas nesse contexto.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptv21', 'pt-variacao', 'Médio', 'Sobre norma-padrão e variedades linguísticas, é correto afirmar:', '["Somente a norma-padrão é correta","Todas as variedades são legítimas, mas a norma-padrão é exigida em determinados contextos formais","Quem fala variedades não padrão não consegue se comunicar","A linguagem informal deveria ser proibida"]'::jsonb, 1, 'Não há variedade ''sem regras''; todas cumprem função comunicativa. A norma-padrão é a variedade de prestígio exigida em situações formais.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptv22', 'pt-variacao', 'Médio', 'A variação diacrônica (histórica) é exemplificada por:', '["Sotaques de diferentes regiões","Gírias de grupos jovens","Uso de linguagem formal em um ofício","Palavras que mudaram de forma ou sentido com o tempo, como ''botica'' e ''farmácia''"]'::jsonb, 3, 'Diacronia = mudança ao longo do tempo. Sotaques regionais são diatópicos, gírias são diastráticas e o registro formal é diafásico.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptv23', 'pt-variacao', 'Difícil', 'Uma campanha que ridicularize o modo de falar de uma região comete:', '["Preconceito linguístico","Adequação diafásica","Mudança diacrônica","Variação regional legítima"]'::jsonb, 0, 'Tratar a variedade de uma região como inferior/engraçada é preconceito linguístico, pois hierarquiza variedades legítimas.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptv24', 'pt-variacao', 'Médio', 'O uso de gírias em letras de música e redes sociais evidencia que:', '["A língua portuguesa está se degradando","As gírias são erros que devem ser eliminados","A língua não possui norma padrão","A língua se adapta a contextos informais e a grupos sociais, o que é próprio da variação linguística"]'::jsonb, 3, 'Gírias são manifestação de variação (social/situacional) adequada a certos contextos. Não representam empobrecimento nem ausência de norma.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptw19', 'pt-reescrita', 'Médio', 'Assinale a alternativa com concordância verbal correta.', '["Faltou poucos minutos para o fim.","Faltaram poucos minutos para o fim.","Houveram falhas no sistema.","Fazem dois anos que ele saiu."]'::jsonb, 1, 'Em ''faltar'' com sentido de ''restar'', o verbo concorda com o sujeito ''poucos minutos'' → ''Faltaram''. ''Haver'' e ''fazer'' indicando existência/tempo são impessoais: ''Houve falhas'', ''Faz dois anos''.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptw20', 'pt-reescrita', 'Médio', 'Assinale a alternativa com emprego correto de ''por que / porque / porquê''.', '["Não sei porquê ele saiu.","Ele saiu porquê estava cansado.","Não sei por que ele saiu.","Ele saiu por que estava cansado."]'::jsonb, 2, '''Por que'' separado = preposição + pronome interrogativo (''Não sei por que ele saiu''). ''Porque'' junto = conjunção causal; ''porquê'' = substantivo (''o porquê''); ''por quê'' = fim da frase.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptw21', 'pt-reescrita', 'Difícil', 'Assinale a frase com emprego correto da crase.', '["Vou à Bahia amanhã.","Vou a Bahia amanhã.","Vou à Brasília amanhã.","Entreguei o livro à ele."]'::jsonb, 0, '''Bahia'' admite artigo (a Bahia), logo a + a = à. ''Brasília'' não admite artigo (''a Brasília''); antes de pronome pessoal (''a ele'') não há crase.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptw22', 'pt-reescrita', 'Médio', 'Assinale a alternativa com regência verbal correta conforme a norma padrão.', '["Assisti o filme ontem.","Assisti ao filme ontem.","Obedeceu o regulamento.","Preferiu mais estudar do que trabalhar."]'::jsonb, 1, '''Assistir'' no sentido de ver pede preposição ''a'' (assistir ao filme). ''Obedecer'' pede ''a'' (ao regulamento) e ''preferir'' pede ''a'' (preferir estudar a trabalhar), sem ''mais... do que''.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptw23', 'pt-reescrita', 'Fácil', 'Assinale a frase com concordância nominal correta.', '["Segue anexo as planilhas.","As planilhas segue anexa.","Anexo seguem as planilhas.","Seguem anexas as planilhas."]'::jsonb, 3, '''Anexo'' concorda com o substantivo (''anexas'' com ''planilhas'') e o verbo concorda com o sujeito ''as planilhas'' → ''Seguem anexas''.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptw24', 'pt-reescrita', 'Médio', 'Assinale a reescrita que preserva o sentido de ''Ele estudou muito, por isso foi aprovado''.', '["Ele estudou muito, embora tenha sido aprovado.","Ele foi aprovado, mas estudou muito.","Ele estudou muito, ou foi aprovado.","Ele foi aprovado porque estudou muito."]'::jsonb, 3, '''Por isso'' indica consequência/causa: estudar muito → ser aprovado. ''Porque'' mantém a relação causal. ''Embora'' e ''mas'' mudariam o sentido.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('hw40', 'hardware', 'Fácil', 'Qual componente é responsável por executar as instruções dos programas e coordenar as demais partes do computador?', '["Unidade Central de Processamento (CPU)","Memória RAM","Disco rígido (HD)","Fonte de alimentação"]'::jsonb, 0, 'A CPU interpreta e executa as instruções e coordena o fluxo de dados entre os componentes. A RAM guarda dados temporários, o HD/SSD guarda permanentemente e a fonte fornece energia.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('hw41', 'hardware', 'Fácil', 'Qual tipo de memória é volátil, ou seja, perde os dados quando o computador é desligado?', '["Memória RAM","Memória ROM","SSD","Disco rígido (HD)"]'::jsonb, 0, 'A RAM é volátil: seu conteúdo é perdido ao desligar a máquina. ROM, SSD e HD são memórias não voláteis.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('hw42', 'hardware', 'Médio', 'Qual tecnologia de armazenamento utiliza memória flash e não possui partes móveis?', '["SSD","HD tradicional","CD-ROM","Fita magnética"]'::jsonb, 0, 'O SSD usa memória flash, sem partes móveis, oferecendo mais velocidade e resistência a impactos que o HD magnético.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('hw43', 'hardware', 'Médio', 'Qual conector transmite vídeo digital e áudio por um único cabo para o monitor?', '["HDMI","VGA","PS/2","RJ-11"]'::jsonb, 0, 'O HDMI transmite vídeo e áudio digitais. O VGA é analógico e não leva áudio; PS/2 é para teclado/mouse e RJ-11 para telefonia.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('hw44', 'hardware', 'Fácil', 'Qual componente converte a corrente alternada da rede elétrica em tensões contínuas adequadas ao computador?', '["Fonte de alimentação","Estabilizador","Nobreak","Cooler"]'::jsonb, 0, 'A fonte converte a tensão AC da tomada em tensões DC usadas pelos componentes internos.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('hw45', 'hardware', 'Fácil', 'Qual cuidado é essencial antes de abrir o gabinete do computador para manutenção?', '["Desligar o equipamento e desconectar da tomada","Manter o computador ligado para testar as peças","Remover o cooler com o equipamento em funcionamento","Segurar a fonte de alimentação com as duas mãos"]'::jsonb, 0, 'Antes da manutenção, deve-se desligar e desconectar o equipamento da tomada para evitar choques e danos aos componentes.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('so39', 'so', 'Fácil', 'No Linux, qual comando lista o conteúdo de um diretório?', '["ls","cd","pwd","mkdir"]'::jsonb, 0, '''ls'' lista arquivos e diretórios; ''cd'' muda de diretório; ''pwd'' mostra o caminho atual; ''mkdir'' cria diretório.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('so40', 'so', 'Fácil', 'No Linux, qual comando exibe o caminho completo do diretório atual?', '["pwd","ls","cd","rm"]'::jsonb, 0, '''pwd'' (print working directory) mostra o caminho do diretório em que o usuário está.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('so41', 'so', 'Médio', 'No Windows, qual atalho abre diretamente o Gerenciador de Tarefas?', '["Ctrl + Shift + Esc","Ctrl + Alt + Del","Alt + F4","Win + E"]'::jsonb, 0, 'Ctrl + Shift + Esc abre o Gerenciador de Tarefas diretamente. Ctrl + Alt + Del abre a tela de segurança; Win + E abre o Explorador de Arquivos.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('so42', 'so', 'Médio', 'Qual sistema de arquivos é comum em instalações Linux e suporta journaling?', '["ext4","FAT32","NTFS","exFAT"]'::jsonb, 0, 'O ext4 é um sistema de arquivos nativo do Linux com suporte a journaling. FAT32 e exFAT têm limitações; NTFS é típico do Windows.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('so43', 'so', 'Fácil', 'No Linux, qual comando permite alterar a senha de um usuário?', '["passwd","chmod","chown","sudo"]'::jsonb, 0, '''passwd'' altera a senha; ''chmod'' muda permissões; ''chown'' muda o proprietário; ''sudo'' executa comandos com privilégios elevados.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('so44', 'so', 'Fácil', 'Qual é a principal função de um sistema operacional?', '["Gerenciar os recursos de hardware e software do computador","Criar planilhas eletrônicas","Navegar na internet","Compactar arquivos"]'::jsonb, 0, 'O sistema operacional gerencia recursos (CPU, memória, arquivos, dispositivos) e fornece a base para os programas.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('rd41', 'redes', 'Médio', 'Qual protocolo é usado para transferência de arquivos entre cliente e servidor?', '["FTP","SMTP","SNMP","ICMP"]'::jsonb, 0, 'O FTP transfere arquivos. SMTP envia e-mails, SNMP gerencia dispositivos e ICMP é usado em diagnóstico (ping).')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('rd42', 'redes', 'Médio', 'Em qual camada do modelo OSI atua o protocolo IP?', '["Camada de rede","Camada física","Camada de enlace","Camada de transporte"]'::jsonb, 0, 'O IP pertence à camada de rede (camada 3), responsável pelo endereçamento lógico e roteamento.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('rd43', 'redes', 'Fácil', 'Quantos bits possui um endereço IPv4?', '["32 bits","16 bits","64 bits","128 bits"]'::jsonb, 0, 'O IPv4 tem 32 bits, divididos em quatro octetos. O IPv6 possui 128 bits.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('rd44', 'redes', 'Fácil', 'Qual equipamento encaminha pacotes entre redes diferentes com base no endereço IP?', '["Roteador","Hub","Switch","Repetidor"]'::jsonb, 0, 'O roteador opera na camada de rede e encaminha pacotes entre redes distintas usando endereços IP.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('rd45', 'redes', 'Fácil', 'Qual comando é usado para testar a conectividade com um host na rede?', '["ping","ipconfig","netstat","tracert"]'::jsonb, 0, 'O ''ping'' envia mensagens ICMP para verificar se um host está acessível.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('rd46', 'redes', 'Médio', 'Qual protocolo resolve endereços IP em endereços MAC em uma rede local?', '["ARP","DNS","DHCP","ICMP"]'::jsonb, 0, 'O ARP descobre o endereço MAC correspondente a um IP na rede local. DNS resolve nomes; DHCP distribui IPs.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ae40', 'escritorio', 'Fácil', 'No Excel, qual função soma os valores de um intervalo de células?', '["SOMA","MÉDIA","CONT.VALORES","SE"]'::jsonb, 0, 'A função SOMA (SUM) adiciona os valores do intervalo. MÉDIA calcula a média e CONT.VALORES conta células preenchidas.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ae41', 'escritorio', 'Fácil', 'Qual símbolo deve iniciar uma fórmula no Excel?', '["=","+","@","#"]'::jsonb, 0, 'Toda fórmula no Excel começa com o sinal de igual (=).')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ae42', 'escritorio', 'Médio', 'Qual tipo de referência permanece fixa ao copiar uma fórmula para outras células?', '["Absoluta ($A$1)","Relativa (A1)","Mista (A$1)","Externa"]'::jsonb, 0, 'A referência absoluta usa ''$'' antes da coluna e da linha ($A$1) e não se altera ao copiar a fórmula.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ae43', 'escritorio', 'Fácil', 'No Word, qual recurso ajuda a corrigir erros de ortografia e gramática do texto?', '["Verificação ortográfica e gramatical","Mala direta","Controle de alterações","Sumário automático"]'::jsonb, 0, 'A verificação ortográfica e gramatical sinaliza e sugere correções de erros no texto.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ae44', 'escritorio', 'Fácil', 'No PowerPoint, qual tecla inicia a apresentação de slides a partir do primeiro slide?', '["F5","F2","F7","F12"]'::jsonb, 0, 'F5 inicia a apresentação desde o começo; Shift + F5 começa a partir do slide atual.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ae45', 'escritorio', 'Fácil', 'Qual é o formato padrão de documento do Microsoft Word a partir da versão 2007?', '[".docx",".doc",".txt",".rtf"]'::jsonb, 0, 'O formato padrão do Word 2007 em diante é o .docx, baseado em XML.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('in39', 'internet', 'Médio', 'Qual campo de um e-mail oculta os destinatários uns dos outros?', '["Cco (BCC)","Para (To)","Cc","Assunto"]'::jsonb, 0, 'O campo Cco (cópia oculta) envia o e-mail sem revelar os endereços dos demais destinatários.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('in40', 'internet', 'Fácil', 'Em um e-mail profissional, o campo ''Assunto'' deve:', '["Ser claro e objetivo sobre o conteúdo da mensagem","Ficar sempre vazio","Conter apenas o nome do remetente","Ser preenchido com gírias"]'::jsonb, 0, 'O assunto deve resumir de forma clara o tema da mensagem, facilitando a identificação pelo destinatário.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('in41', 'internet', 'Médio', 'Qual é a função do modo de navegação anônima/privada do navegador?', '["Não salvar histórico e cookies no dispositivo após o uso","Tornar o usuário invisível na internet","Aumentar a velocidade da conexão","Impedir totalmente o rastreamento por sites"]'::jsonb, 0, 'O modo anônimo evita o registro local de histórico e cookies, mas não garante anonimato total nem impede rastreamento pelo provedor.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('in42', 'internet', 'Fácil', 'Ao acessar um site bancário, qual indicação mostra que a conexão é criptografada?', '["Endereço iniciado por HTTPS e ícone de cadeado","Endereço iniciado por HTTP","Ausência de certificado digital","URL com muitos números"]'::jsonb, 0, 'HTTPS usa TLS para criptografar a conexão; o cadeado indica que o certificado do site foi validado.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('in43', 'internet', 'Médio', 'Qual código de status HTTP indica que a página solicitada não foi encontrada?', '["404","200","301","500"]'::jsonb, 0, '404 significa ''não encontrado''; 200 é sucesso; 301 é redirecionamento permanente; 500 é erro interno do servidor.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('in44', 'internet', 'Fácil', 'Qual serviço é exemplo de computação em nuvem para armazenamento de arquivos?', '["Google Drive","Microsoft Word","Adobe Photoshop","Bloco de Notas"]'::jsonb, 0, 'O Google Drive armazena arquivos na nuvem. Word, Photoshop e Bloco de Notas são aplicativos locais.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sg39', 'seguranca', 'Fácil', 'Qual tipo de malware criptografa arquivos e exige pagamento de resgate?', '["Ransomware","Worm","Spyware","Adware"]'::jsonb, 0, 'O ransomware sequestra os dados por criptografia e cobra resgate. Worm se propaga sozinho; spyware espiona; adware exibe anúncios.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sg40', 'seguranca', 'Fácil', 'Qual prática aumenta significativamente a segurança de uma conta?', '["Ativar a autenticação em dois fatores","Usar a mesma senha em todos os sites","Compartilhar a senha com colegas","Anotar a senha em local público"]'::jsonb, 0, 'A autenticação em dois fatores exige uma segunda prova de identidade, dificultando acessos indevidos mesmo se a senha vazar.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sg41', 'seguranca', 'Médio', 'Qual técnica garante autenticidade e integridade de um documento digital?', '["Assinatura digital","Compactação","Digitalização","Backup em nuvem"]'::jsonb, 0, 'A assinatura digital usa criptografia assimétrica para garantir autoria e integridade do documento.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sg42', 'seguranca', 'Médio', 'Na estratégia de backup 3-2-1, o que representa o ''1''?', '["Uma cópia armazenada fora do local (off-site)","Uma única cópia do backup","Um backup por semana","Um usuário autorizado"]'::jsonb, 0, '3-2-1: três cópias dos dados, em dois tipos de mídia, sendo uma delas fora do local (off-site).')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sg43', 'seguranca', 'Médio', 'Qual é a função principal de um firewall?', '["Filtrar o tráfego de rede conforme regras de segurança","Aumentar a velocidade da internet","Armazenar backups automáticos","Criptografar arquivos do disco"]'::jsonb, 0, 'O firewall controla o tráfego de entrada e saída, permitindo ou bloqueando conexões conforme regras definidas.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sg44', 'seguranca', 'Fácil', 'A Lei Geral de Proteção de Dados (LGPD) tem como objetivo principal:', '["Proteger os dados pessoais dos titulares","Regular apenas compras online","Proibir o uso da internet","Criar impostos sobre dados"]'::jsonb, 0, 'A LGPD estabelece regras para o tratamento de dados pessoais, protegendo direitos e a privacidade dos titulares.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('bd42', 'bd-prog', 'Fácil', 'Qual cláusula SQL filtra os registros retornados por uma consulta?', '["WHERE","GROUP BY","ORDER BY","HAVING"]'::jsonb, 0, 'WHERE filtra linhas antes do agrupamento; HAVING filtra grupos; ORDER BY ordena e GROUP BY agrupa.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('bd43', 'bd-prog', 'Médio', 'Qual comando SQL retorna apenas valores distintos em uma coluna?', '["SELECT DISTINCT","SELECT ALL","SELECT UNIQUE ROW","SELECT GROUP"]'::jsonb, 0, 'SELECT DISTINCT elimina linhas duplicadas do resultado.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('bd44', 'bd-prog', 'Fácil', 'Qual comando SQL insere novos registros em uma tabela?', '["INSERT","UPDATE","DELETE","CREATE"]'::jsonb, 0, 'INSERT adiciona registros; UPDATE altera; DELETE remove; CREATE cria objetos como tabelas.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('bd45', 'bd-prog', 'Fácil', 'Qual é a função de uma chave primária em uma tabela?', '["Identificar unicamente cada registro","Permitir valores nulos em todas as linhas","Armazenar arquivos binários","Criar automaticamente um backup"]'::jsonb, 0, 'A chave primária identifica de forma única cada linha e não admite valores nulos nem duplicados.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('bd46', 'bd-prog', 'Fácil', 'Em lógica de programação, qual estrutura repete um bloco enquanto a condição for verdadeira?', '["while","if","switch","break"]'::jsonb, 0, 'O ''while'' é uma estrutura de repetição que executa o bloco enquanto a condição permanecer verdadeira.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('bd47', 'bd-prog', 'Difícil', 'Qual propriedade ACID garante que uma transação seja executada por completo ou não seja executada?', '["Atomicidade","Consistência","Isolamento","Durabilidade"]'::jsonb, 0, 'Atomicidade garante o princípio ''tudo ou nada'': se uma parte falhar, a transação é desfeita por completo.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ia39', 'ia', 'Fácil', 'Qual área da IA treina modelos a partir de dados para realizar previsões?', '["Machine Learning (aprendizado de máquina)","Compilação","Redes de computadores","Sistemas operacionais"]'::jsonb, 0, 'Machine Learning é a área em que algoritmos aprendem padrões a partir de dados para fazer previsões ou classificações.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ia40', 'ia', 'Médio', 'O que significa a sigla LLM, associada a ferramentas como ChatGPT?', '["Modelo de Linguagem de Grande Porte","Linguagem de Marcação Lógica","Lista de Links Mapeados","Leitor de Linhas Múltiplas"]'::jsonb, 0, 'LLM (Large Language Model) é um modelo de linguagem de grande porte treinado com enormes volumes de texto.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ia41', 'ia', 'Médio', 'Qual área da IA trata da interação entre computadores e a linguagem humana?', '["Processamento de Linguagem Natural (PLN)","Visão computacional","Robótica","Banco de dados"]'::jsonb, 0, 'PLN (NLP) permite que máquinas compreendam e gerem linguagem humana, como tradução e chatbots.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ia42', 'ia', 'Médio', 'Qual nome se dá ao fenômeno em que um modelo de IA inventa informações falsas com aparência de verdade?', '["Alucinação","Overfitting","Underfitting","Dropout"]'::jsonb, 0, 'Alucinação é a geração de informações incorretas ou inexistentes apresentadas de forma convincente.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ia43', 'ia', 'Médio', 'Qual técnica de aprendizado utiliza dados rotulados para treinar o modelo?', '["Aprendizado supervisionado","Aprendizado não supervisionado","Aprendizado por reforço","Aprendizado aleatório"]'::jsonb, 0, 'No aprendizado supervisionado, o modelo aprende a partir de exemplos com rótulos (respostas conhecidas).')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ia44', 'ia', 'Médio', 'Deepfakes são:', '["Vídeos ou imagens manipulados por IA para simular situações que não ocorreram","Vírus que apagam arquivos do computador","Backups profundos de banco de dados","Redes neurais usadas apenas em jogos"]'::jsonb, 0, 'Deepfakes usam IA para criar ou alterar rostos e vozes, podendo gerar desinformação e riscos à reputação.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sp41', 'suporte', 'Médio', 'O que é um OLA (Operational Level Agreement) no contexto de TI?', '["Um acordo interno entre equipes de TI sobre níveis de serviço","Um contrato com o cliente final","Uma lei de proteção de dados","Um tipo de backup"]'::jsonb, 0, 'O OLA é um acordo interno entre áreas de TI que apoia o cumprimento do SLA firmado com o cliente.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sp42', 'suporte', 'Fácil', 'Qual é uma das primeiras etapas de um atendimento de suporte técnico?', '["Registrar e identificar a solicitação do usuário","Formatar o computador imediatamente","Substituir todas as peças","Encerrar o chamado sem análise"]'::jsonb, 0, 'O registro e a identificação da solicitação permitem classificar, priorizar e acompanhar o atendimento.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sp43', 'suporte', 'Médio', 'Na LGPD, qual base legal depende de manifestação do titular para o tratamento de dados?', '["Consentimento","Legítimo interesse","Cumprimento de obrigação legal","Execução de contrato"]'::jsonb, 0, 'O consentimento é a manifestação livre, informada e inequívoca do titular autorizando o tratamento de seus dados.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sp44', 'suporte', 'Médio', 'Quais são exemplos de dados pessoais sensíveis segundo a LGPD?', '["Origem racial, convicção religiosa, dados de saúde e biometria","Nome e endereço residencial","Número de telefone e e-mail","Cargo e salário"]'::jsonb, 0, 'Dados sensíveis incluem origem racial ou étnica, convicção religiosa, opinião política, saúde, biometria, entre outros.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sp45', 'suporte', 'Difícil', 'Qual métrica mede o tempo médio para restaurar o serviço após uma falha?', '["MTTR","MTBF","SLA","KPI"]'::jsonb, 0, 'MTTR (Mean Time To Repair) é o tempo médio de reparo; MTBF é o tempo médio entre falhas.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sp46', 'suporte', 'Médio', 'O que é a CMDB em gestão de serviços de TI?', '["Uma base de dados com os itens de configuração e suas relações","Um tipo de firewall","Um padrão de backup","Uma linguagem de programação"]'::jsonb, 0, 'A CMDB (Configuration Management Database) armazena informações sobre itens de configuração e suas dependências.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptl25', 'pt-leitura', 'Médio', 'Leia: ''A informatização dos cartórios reduziu o tempo de emissão de certidões, mas exigiu treinamento dos servidores.'' A ideia central é:', '["A informatização trouxe um benefício e, ao mesmo tempo, uma exigência de capacitação","Os cartórios foram fechados por falta de servidores","As certidões passaram a demorar mais para serem emitidas","O treinamento dos servidores impediu a informatização"]'::jsonb, 0, 'O conectivo ''mas'' contrapõe um benefício (redução do tempo) a uma exigência (treinamento); a ideia central reúne os dois aspectos.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptl26', 'pt-leitura', 'Médio', 'No trecho ''Embora chovesse forte, a partida de futebol continuou'', conclui-se que:', '["A chuva não impediu a realização da partida","A partida foi cancelada por causa da chuva","A chuva começou depois do fim da partida","A partida só ocorreu porque não chovia"]'::jsonb, 0, 'A conjunção concessiva ''embora'' indica que a chuva era um obstáculo, mas não suficiente para interromper a partida.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptl27', 'pt-leitura', 'Fácil', 'Um texto que apresenta passo a passo como instalar um programa tem, predominantemente, finalidade:', '["Instrucional","Narrativa","Publicitária","Argumentativa"]'::jsonb, 0, 'Textos instrucionais orientam o leitor a executar procedimentos, como manuais e tutoriais.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptl28', 'pt-leitura', 'Médio', 'Ao avaliar a confiabilidade de uma notícia lida na internet, é recomendável:', '["Conferir a fonte, a data e a presença da informação em veículos confiáveis","Compartilhar imediatamente para alertar os amigos","Considerar verdadeira toda notícia com muitas curtidas","Ignorar o autor e focar apenas no título"]'::jsonb, 0, 'A checagem de fonte, data e repercussão em veículos confiáveis é prática básica de leitura crítica e combate à desinformação.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptl29', 'pt-leitura', 'Médio', 'No trecho ''Muitos candidatos estudam apenas na véspera; poucos mantêm uma rotina constante'', a oposição é entre:', '["Estudo ocasional e rotina constante","Candidatos aprovados e reprovados","Estudo em grupo e estudo individual","Véspera e dia da prova"]'::jsonb, 0, 'O ponto e vírgula separa duas realidades contrastantes: o estudo de última hora (muitos) e a rotina constante (poucos).')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptl30', 'pt-leitura', 'Médio', 'A frase ''Ele parou de fumar'' pressupõe que:', '["Ele fumava antes","Ele nunca fumou","Ele vai voltar a fumar","Ele fuma escondido"]'::jsonb, 0, 'O verbo ''parar de'' pressupõe uma ação anterior: só se para de algo que já se fazia.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptg25', 'pt-generos', 'Fácil', 'Um texto que narra fatos em sequência, com personagens, tempo e espaço, pertence predominantemente ao tipo:', '["Narrativo","Descritivo","Injuntivo","Dissertativo"]'::jsonb, 0, 'A narração organiza ações em uma sequência temporal, com personagens e cenário.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptg26', 'pt-generos', 'Médio', 'A principal característica do texto dissertativo-argumentativo é:', '["Defender uma tese com argumentos e conclusão","Contar uma história fictícia","Ensinar a montar um equipamento","Descrever apenas características de um objeto"]'::jsonb, 0, 'O texto dissertativo-argumentativo expõe e defende um ponto de vista com argumentação e conclusão.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptg27', 'pt-generos', 'Fácil', 'A notícia jornalística tem como característica principal:', '["Informar um fato atual de forma objetiva","Expressar a opinião pessoal do repórter","Ensinar procedimentos técnicos","Narrar lendas e mitos"]'::jsonb, 0, 'A notícia relata fatos atuais com objetividade, diferente do editorial, que expressa opinião.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptg28', 'pt-generos', 'Médio', 'O editorial é um gênero jornalístico que se caracteriza por:', '["Expressar a opinião do veículo de comunicação sobre um tema","Relatar apenas dados estatísticos","Apresentar instruções de uso de produtos","Narrar a biografia de uma autoridade"]'::jsonb, 0, 'O editorial representa a posição institucional do jornal ou revista, geralmente sem assinatura pessoal.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptg29', 'pt-generos', 'Fácil', 'Um e-mail formal enviado a um órgão público deve conter, entre outros elementos:', '["Assunto claro, saudação, corpo objetivo e despedida","Apenas o texto, sem assunto nem saudação","Somente anexos, sem mensagem","Gírias e abreviações para economizar tempo"]'::jsonb, 0, 'A comunicação formal exige clareza, objetividade e elementos como assunto, saudação, corpo e despedida.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptg30', 'pt-generos', 'Fácil', 'O manual de instruções é um exemplo de gênero:', '["Injuntivo","Narrativo","Lírico","Dramático"]'::jsonb, 0, 'Gêneros injuntivos orientam a execução de ações, com verbos no imperativo ou infinitivo.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptc25', 'pt-coesao', 'Fácil', 'Em ''Estudou muito, portanto foi aprovado'', o conectivo ''portanto'' estabelece relação de:', '["Conclusão","Oposição","Condição","Finalidade"]'::jsonb, 0, '''Portanto'' introduz uma conclusão decorrente do que foi afirmado antes.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptc26', 'pt-coesao', 'Fácil', 'Em ''Não foi ao trabalho porque estava doente'', o conectivo ''porque'' indica:', '["Causa","Concessão","Conclusão","Alternância"]'::jsonb, 0, '''Porque'' introduz a causa do fato expresso na oração principal.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptc27', 'pt-coesao', 'Fácil', 'Em ''João chegou. Ele estava cansado'', o pronome ''Ele'' retoma:', '["João","O trabalho","O cansaço","A chegada"]'::jsonb, 0, 'O pronome ''ele'' retoma o termo anterior ''João'', caracterizando uma anáfora.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptc28', 'pt-coesao', 'Médio', 'Em ''Embora estivesse cansado, continuou trabalhando'', o conectivo ''embora'' indica:', '["Concessão","Causa","Consequência","Finalidade"]'::jsonb, 0, '''Embora'' é conjunção concessiva: admite um fato que poderia impedir a ação, mas não a impede.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptc29', 'pt-coesao', 'Médio', 'O uso de sinônimos e expressões equivalentes para evitar repetições contribui para a:', '["Coesão lexical","Coesão referencial por elipse","Pontuação","Concordância verbal"]'::jsonb, 0, 'A coesão lexical se dá pela seleção de palavras relacionadas (sinônimos, hiperônimos), evitando repetições.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptc30', 'pt-coesao', 'Fácil', 'Em ''Comprei o livro e o li em dois dias'', o pronome ''o'' retoma:', '["O livro","Dois dias","A leitura","A compra"]'::jsonb, 0, 'O pronome oblíquo ''o'' retoma o objeto direto ''o livro'', evitando repetição.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptr25', 'pt-recursos', 'Fácil', 'Em ''Ele é forte como um touro'', há:', '["Comparação (símile)","Metáfora","Metonímia","Antítese"]'::jsonb, 0, 'A presença do conectivo comparativo ''como'' caracteriza a comparação (símile).')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptr26', 'pt-recursos', 'Médio', 'Em ''Maria, minha vizinha, chegou cedo'', as vírgulas isolam:', '["Um aposto explicativo","Um vocativo","Uma oração adverbial","Um predicativo do sujeito"]'::jsonb, 0, '''Minha vizinha'' explica quem é Maria, funcionando como aposto explicativo.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptr27', 'pt-recursos', 'Médio', 'Em ''O livro que comprei é bom'', o termo ''que'' é:', '["Pronome relativo","Conjunção integrante","Pronome pessoal","Advérbio de intensidade"]'::jsonb, 0, '''Que'' retoma ''o livro'' e introduz oração subordinada adjetiva, sendo pronome relativo.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptr28', 'pt-recursos', 'Médio', 'Em ''Se eu estudasse, passaria'', o verbo ''estudasse'' está no:', '["Pretérito imperfeito do subjuntivo","Presente do indicativo","Futuro do pretérito","Pretérito perfeito"]'::jsonb, 0, '''Estudasse'' é pretérito imperfeito do subjuntivo; ''passaria'' é futuro do pretérito.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptr29', 'pt-recursos', 'Fácil', 'Em ''Morri de rir com a piada'', há:', '["Hipérbole","Eufemismo","Ironia","Personificação"]'::jsonb, 0, 'A hipérbole é o exagero intencional, como em ''morri de rir''.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptr30', 'pt-recursos', 'Médio', 'Assinale a frase pontuada corretamente.', '["Vou ao mercado e compro frutas.","Vou ao mercado, e compro frutas.","Vou, ao mercado e compro frutas.","Vou ao mercado e, compro frutas."]'::jsonb, 0, 'Não se separa por vírgula o sujeito do predicado nem orações coordenadas aditivas curtas sem necessidade.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptv25', 'pt-variacao', 'Médio', 'A variação linguística relacionada à região do falante é chamada de:', '["Diatópica (regional)","Diastrática (social)","Diafásica (registro)","Histórica"]'::jsonb, 0, 'A variação diatópica ocorre entre regiões; a diastrática, entre grupos sociais; a diafásica, conforme o registro.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptv26', 'pt-variacao', 'Fácil', 'A norma-padrão da língua portuguesa deve ser utilizada, preferencialmente:', '["Em contextos formais e textos oficiais","Em todas as situações, inclusive conversas informais","Apenas em mensagens de celular","Somente em textos literários"]'::jsonb, 0, 'A norma-padrão é exigida em situações formais, como documentos oficiais e provas; na fala informal, outras variedades são adequadas.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptv27', 'pt-variacao', 'Médio', 'A construção ''nós vai'' em lugar de ''nós vamos'' é exemplo de:', '["Variação linguística, não necessariamente erro absoluto","Ausência total de comunicação","Língua estrangeira","Erro que impede qualquer compreensão"]'::jsonb, 0, 'Trata-se de uma variedade linguística marcada socialmente; o juízo de erro deve considerar a norma e o contexto.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptv28', 'pt-variacao', 'Médio', 'A variação diafásica está relacionada:', '["Ao registro formal ou informal conforme a situação","À região geográfica do falante","À idade do falante","À profissão do falante"]'::jsonb, 0, 'A variação diafásica depende do grau de formalidade e da situação comunicativa.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptv29', 'pt-variacao', 'Médio', 'Considerar uma variedade linguística ''errada'' sem analisar o contexto é um exemplo de:', '["Preconceito linguístico","Norma-padrão","Coesão textual","Concordância verbal"]'::jsonb, 0, 'O preconceito linguístico desqualifica variedades legítimas sem considerar contexto e adequação.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptv30', 'pt-variacao', 'Médio', 'Assinale a frase adequada à norma-padrão.', '["Faz dois anos que trabalho aqui.","Fazem dois anos que trabalho aqui.","Houveram dois anos de espera.","Fazem dois anos de espera."]'::jsonb, 0, 'O verbo ''fazer'' indicando tempo decorrido é impessoal e fica na 3ª pessoa do singular: ''Faz dois anos''.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptw25', 'pt-reescrita', 'Fácil', 'Assinale a grafia correta.', '["Exceção","Excessão","Exeção","Eceção"]'::jsonb, 0, 'A forma correta é ''exceção'', com ''c'' e ''ç''.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptw26', 'pt-reescrita', 'Médio', 'Assinale a palavra grafada corretamente.', '["Ideia","Idéia","Ideía","Ídeia"]'::jsonb, 0, 'Após o Acordo Ortográfico, não se acentua o ditongo ''ei'' em palavras paroxítonas como ''ideia''.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptw27', 'pt-reescrita', 'Médio', 'Assinale o uso correto da crase.', '["Vou à escola.","Vou a escola.","Vou à pé.","Vou à trabalhar."]'::jsonb, 0, 'Há crase antes de substantivo feminino determinado: ''Vou à escola''. Não há antes de palavra masculina (''a pé'') nem de verbo.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptw28', 'pt-reescrita', 'Médio', 'Assinale a frase com concordância verbal correta.', '["Havia muitos candidatos na sala.","Haviam muitos candidatos na sala.","Houveram muitos candidatos na sala.","Haviam candidato na sala."]'::jsonb, 0, 'O verbo ''haver'' no sentido de existir é impessoal e fica no singular: ''Havia muitos candidatos''.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptw29', 'pt-reescrita', 'Médio', 'Assinale a frase com regência verbal correta.', '["Assisti ao filme.","Assisti o filme.","Assisti no filme.","Assisti pelo filme."]'::jsonb, 0, '''Assistir'' no sentido de ver exige a preposição ''a'': ''Assistir ao filme''.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptw30', 'pt-reescrita', 'Médio', 'Assinale a reescrita que preserva o sentido de ''O servidor foi elogiado por ter cumprido o prazo''.', '["O servidor foi elogiado porque cumpriu o prazo.","O servidor foi elogiado, embora tenha cumprido o prazo.","O servidor foi elogiado, mas cumpriu o prazo.","O servidor foi elogiado para cumprir o prazo."]'::jsonb, 0, '''Por ter cumprido'' indica causa; ''porque cumpriu'' mantém a relação causal. ''Embora'' e ''mas'' mudariam o sentido.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptl31', 'pt-leitura', 'Médio', 'Leia o texto que segue e responda às questões de 01 a 10.

Enchentes no Piauí: solidariedade e críticas a demora no auxílio às vítimas

Nas últimas semanas, as fortes chuvas que atingiram o município deixaram centenas de famílias desabrigadas. A Defesa Civil, que havia sido avisada com antecedência, organizou abrigos em escolas e ginásios, mas o auxílio às vítimas chegou lentamente. Moradores afirmam que vários bairros permaneceram sem energia elétrica por mais de três dias e que ninguém esperava uma cheia daquele nível. No último dia 5, o rio que corta a cidade atingiu a maior cota já registrada.

Segundo a prefeitura, responsável pela contratação das equipes de resgate, o atraso decorreu da falta de barcos e de veículos apropriados. Ainda assim, voluntários de cidades vizinhas passaram a organizar campanhas de doação e distribuíram água, alimentos e roupas aos desabrigados. ''Não podemos esperar tudo do poder público'', disse a professora Maria Alves, uma das coordenadoras do movimento. Histórias de solidariedade multiplicaram-se nas redes sociais, embora o país inteiro acompanhasse as imagens com apreensão.

Especialistas ouvidos pela reportagem explicam que a prevenção é possível e relativamente fácil: mapear áreas de risco, manter sistemas de alerta em funcionamento e treinar moradores para agir nas primeiras horas de uma emergência. Para eles, o país já dispõe de conhecimento técnico suficiente; falta, muitas vezes, transformar esse conhecimento em políticas públicas permanentes.

No título do texto, há um desvio quanto:', '["ao uso de pontuação.","ao uso de letra maiúscula.","ao uso de letra minúscula.","ao uso da crase.","à concordância nominal."]'::jsonb, 3, 'No título, ''críticas a demora'' deveria ser ''críticas à demora'': a preposição ''a'', exigida por ''críticas'', funde-se com o artigo definido ''a'' que antecede o substantivo feminino ''demora''. As demais construções do título estão corretas.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptl32', 'pt-leitura', 'Fácil', 'Leia o texto que segue e responda às questões de 01 a 10.

Enchentes no Piauí: solidariedade e críticas a demora no auxílio às vítimas

Nas últimas semanas, as fortes chuvas que atingiram o município deixaram centenas de famílias desabrigadas. A Defesa Civil, que havia sido avisada com antecedência, organizou abrigos em escolas e ginásios, mas o auxílio às vítimas chegou lentamente. Moradores afirmam que vários bairros permaneceram sem energia elétrica por mais de três dias e que ninguém esperava uma cheia daquele nível. No último dia 5, o rio que corta a cidade atingiu a maior cota já registrada.

Segundo a prefeitura, responsável pela contratação das equipes de resgate, o atraso decorreu da falta de barcos e de veículos apropriados. Ainda assim, voluntários de cidades vizinhas passaram a organizar campanhas de doação e distribuíram água, alimentos e roupas aos desabrigados. ''Não podemos esperar tudo do poder público'', disse a professora Maria Alves, uma das coordenadoras do movimento. Histórias de solidariedade multiplicaram-se nas redes sociais, embora o país inteiro acompanhasse as imagens com apreensão.

Especialistas ouvidos pela reportagem explicam que a prevenção é possível e relativamente fácil: mapear áreas de risco, manter sistemas de alerta em funcionamento e treinar moradores para agir nas primeiras horas de uma emergência. Para eles, o país já dispõe de conhecimento técnico suficiente; falta, muitas vezes, transformar esse conhecimento em políticas públicas permanentes.

O assunto principal do texto é:', '["as causas meteorológicas das enchentes na região.","a atuação desastrosa dos voluntários durante as chuvas.","a demora no auxílio às vítimas das chuvas e a necessidade de prevenção.","a falta de escolas e ginásios para abrigar as famílias.","o trabalho da Defesa Civil em cidades vizinhas."]'::jsonb, 2, 'O texto centra-se na lentidão do auxílio oficial às vítimas das chuvas, na mobilização de voluntários e na defesa da prevenção como política permanente. As demais alternativas trazem informações secundárias ou não afirmadas pelo texto.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptl33', 'pt-leitura', 'Médio', 'Leia o texto que segue e responda às questões de 01 a 10.

Enchentes no Piauí: solidariedade e críticas a demora no auxílio às vítimas

Nas últimas semanas, as fortes chuvas que atingiram o município deixaram centenas de famílias desabrigadas. A Defesa Civil, que havia sido avisada com antecedência, organizou abrigos em escolas e ginásios, mas o auxílio às vítimas chegou lentamente. Moradores afirmam que vários bairros permaneceram sem energia elétrica por mais de três dias e que ninguém esperava uma cheia daquele nível. No último dia 5, o rio que corta a cidade atingiu a maior cota já registrada.

Segundo a prefeitura, responsável pela contratação das equipes de resgate, o atraso decorreu da falta de barcos e de veículos apropriados. Ainda assim, voluntários de cidades vizinhas passaram a organizar campanhas de doação e distribuíram água, alimentos e roupas aos desabrigados. ''Não podemos esperar tudo do poder público'', disse a professora Maria Alves, uma das coordenadoras do movimento. Histórias de solidariedade multiplicaram-se nas redes sociais, embora o país inteiro acompanhasse as imagens com apreensão.

Especialistas ouvidos pela reportagem explicam que a prevenção é possível e relativamente fácil: mapear áreas de risco, manter sistemas de alerta em funcionamento e treinar moradores para agir nas primeiras horas de uma emergência. Para eles, o país já dispõe de conhecimento técnico suficiente; falta, muitas vezes, transformar esse conhecimento em políticas públicas permanentes.

Levando-se em conta o trecho ''as fortes chuvas que atingiram o município deixaram centenas de famílias desabrigadas'', julgue os itens abaixo:
I. As formas verbais ''atingiram'' e ''deixaram'' estão na terceira pessoa do plural, em concordância com o sujeito ''as fortes chuvas''.
II. Em ''centenas de famílias desabrigadas'', o adjetivo ''desabrigadas'' concorda em gênero e número com o substantivo ''famílias''.
III. Em ''A Defesa Civil, que havia sido avisada com antecedência'', a locução verbal ''havia sido avisada'' concorda com o sujeito ''A Defesa Civil''.
Marque a opção CORRETA:', '["Somente o item I está correto.","Somente o item II está correto.","Somente o item III está correto.","Todos os itens estão corretos.","Todos os itens estão incorretos."]'::jsonb, 3, 'Os três itens estão corretos: ''atingiram'' e ''deixaram'' concordam com ''as fortes chuvas''; ''desabrigadas'' concorda com ''famílias''; e a locução passiva ''havia sido avisada'' concorda com o sujeito ''A Defesa Civil''.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptl34', 'pt-leitura', 'Médio', 'Leia o texto que segue e responda às questões de 01 a 10.

Enchentes no Piauí: solidariedade e críticas a demora no auxílio às vítimas

Nas últimas semanas, as fortes chuvas que atingiram o município deixaram centenas de famílias desabrigadas. A Defesa Civil, que havia sido avisada com antecedência, organizou abrigos em escolas e ginásios, mas o auxílio às vítimas chegou lentamente. Moradores afirmam que vários bairros permaneceram sem energia elétrica por mais de três dias e que ninguém esperava uma cheia daquele nível. No último dia 5, o rio que corta a cidade atingiu a maior cota já registrada.

Segundo a prefeitura, responsável pela contratação das equipes de resgate, o atraso decorreu da falta de barcos e de veículos apropriados. Ainda assim, voluntários de cidades vizinhas passaram a organizar campanhas de doação e distribuíram água, alimentos e roupas aos desabrigados. ''Não podemos esperar tudo do poder público'', disse a professora Maria Alves, uma das coordenadoras do movimento. Histórias de solidariedade multiplicaram-se nas redes sociais, embora o país inteiro acompanhasse as imagens com apreensão.

Especialistas ouvidos pela reportagem explicam que a prevenção é possível e relativamente fácil: mapear áreas de risco, manter sistemas de alerta em funcionamento e treinar moradores para agir nas primeiras horas de uma emergência. Para eles, o país já dispõe de conhecimento técnico suficiente; falta, muitas vezes, transformar esse conhecimento em políticas públicas permanentes.

O uso das vírgulas no trecho ''A Defesa Civil, que havia sido avisada com antecedência, organizou abrigos em escolas e ginásios'' tem função:', '["apositiva.","distributiva.","explicativa.","exemplificativa.","enumerativa."]'::jsonb, 2, 'As vírgulas isolam a oração subordinada adjetiva explicativa ''que havia sido avisada com antecedência'', que acrescenta uma informação sobre a Defesa Civil.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptl35', 'pt-leitura', 'Médio', 'Leia o texto que segue e responda às questões de 01 a 10.

Enchentes no Piauí: solidariedade e críticas a demora no auxílio às vítimas

Nas últimas semanas, as fortes chuvas que atingiram o município deixaram centenas de famílias desabrigadas. A Defesa Civil, que havia sido avisada com antecedência, organizou abrigos em escolas e ginásios, mas o auxílio às vítimas chegou lentamente. Moradores afirmam que vários bairros permaneceram sem energia elétrica por mais de três dias e que ninguém esperava uma cheia daquele nível. No último dia 5, o rio que corta a cidade atingiu a maior cota já registrada.

Segundo a prefeitura, responsável pela contratação das equipes de resgate, o atraso decorreu da falta de barcos e de veículos apropriados. Ainda assim, voluntários de cidades vizinhas passaram a organizar campanhas de doação e distribuíram água, alimentos e roupas aos desabrigados. ''Não podemos esperar tudo do poder público'', disse a professora Maria Alves, uma das coordenadoras do movimento. Histórias de solidariedade multiplicaram-se nas redes sociais, embora o país inteiro acompanhasse as imagens com apreensão.

Especialistas ouvidos pela reportagem explicam que a prevenção é possível e relativamente fácil: mapear áreas de risco, manter sistemas de alerta em funcionamento e treinar moradores para agir nas primeiras horas de uma emergência. Para eles, o país já dispõe de conhecimento técnico suficiente; falta, muitas vezes, transformar esse conhecimento em políticas públicas permanentes.

A única palavra abaixo que é acentuada exatamente pela mesma regra de ''responsável'' é:', '["nível","país","último","histórias","ninguém"]'::jsonb, 0, '''responsável'' e ''nível'' são paroxítonas terminadas em L. ''país'' é oxítona terminada em i(s); ''último'' é proparoxítona; ''histórias'' é paroxítona terminada em ditongo; ''ninguém'' é oxítona terminada em EM.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptl36', 'pt-leitura', 'Médio', 'Leia o texto que segue e responda às questões de 01 a 10.

Enchentes no Piauí: solidariedade e críticas a demora no auxílio às vítimas

Nas últimas semanas, as fortes chuvas que atingiram o município deixaram centenas de famílias desabrigadas. A Defesa Civil, que havia sido avisada com antecedência, organizou abrigos em escolas e ginásios, mas o auxílio às vítimas chegou lentamente. Moradores afirmam que vários bairros permaneceram sem energia elétrica por mais de três dias e que ninguém esperava uma cheia daquele nível. No último dia 5, o rio que corta a cidade atingiu a maior cota já registrada.

Segundo a prefeitura, responsável pela contratação das equipes de resgate, o atraso decorreu da falta de barcos e de veículos apropriados. Ainda assim, voluntários de cidades vizinhas passaram a organizar campanhas de doação e distribuíram água, alimentos e roupas aos desabrigados. ''Não podemos esperar tudo do poder público'', disse a professora Maria Alves, uma das coordenadoras do movimento. Histórias de solidariedade multiplicaram-se nas redes sociais, embora o país inteiro acompanhasse as imagens com apreensão.

Especialistas ouvidos pela reportagem explicam que a prevenção é possível e relativamente fácil: mapear áreas de risco, manter sistemas de alerta em funcionamento e treinar moradores para agir nas primeiras horas de uma emergência. Para eles, o país já dispõe de conhecimento técnico suficiente; falta, muitas vezes, transformar esse conhecimento em políticas públicas permanentes.

A partir do trecho ''Ainda assim, voluntários de cidades vizinhas passaram a organizar campanhas de doação e distribuíram água, alimentos e roupas aos desabrigados'', julgue os itens abaixo:
I. Em ''passaram a organizar'', o ''a'' é preposição e não recebe acento grave por anteceder verbo no infinitivo.
II. Em ''aos desabrigados'', o acento grave é obrigatório, pois se trata de preposição seguida de artigo definido.
III. O conectivo ''Ainda assim'' introduz uma relação de causa em relação ao período anterior.
Marque a opção CORRETA:', '["Somente o item I está correto.","Somente o item II está correto.","Somente o item III está correto.","Todos os itens estão corretos.","Todos os itens estão incorretos."]'::jsonb, 0, 'Somente o item I está correto: não há crase antes de verbo no infinitivo. Em ''aos desabrigados'' ocorre apenas a contração da preposição ''a'' com o artigo masculino plural ''os'', sem acento grave. ''Ainda assim'' expressa concessão/contraste, não causa.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptl37', 'pt-leitura', 'Difícil', 'Leia o texto que segue e responda às questões de 01 a 10.

Enchentes no Piauí: solidariedade e críticas a demora no auxílio às vítimas

Nas últimas semanas, as fortes chuvas que atingiram o município deixaram centenas de famílias desabrigadas. A Defesa Civil, que havia sido avisada com antecedência, organizou abrigos em escolas e ginásios, mas o auxílio às vítimas chegou lentamente. Moradores afirmam que vários bairros permaneceram sem energia elétrica por mais de três dias e que ninguém esperava uma cheia daquele nível. No último dia 5, o rio que corta a cidade atingiu a maior cota já registrada.

Segundo a prefeitura, responsável pela contratação das equipes de resgate, o atraso decorreu da falta de barcos e de veículos apropriados. Ainda assim, voluntários de cidades vizinhas passaram a organizar campanhas de doação e distribuíram água, alimentos e roupas aos desabrigados. ''Não podemos esperar tudo do poder público'', disse a professora Maria Alves, uma das coordenadoras do movimento. Histórias de solidariedade multiplicaram-se nas redes sociais, embora o país inteiro acompanhasse as imagens com apreensão.

Especialistas ouvidos pela reportagem explicam que a prevenção é possível e relativamente fácil: mapear áreas de risco, manter sistemas de alerta em funcionamento e treinar moradores para agir nas primeiras horas de uma emergência. Para eles, o país já dispõe de conhecimento técnico suficiente; falta, muitas vezes, transformar esse conhecimento em políticas públicas permanentes.

A partir do trecho ''Segundo a prefeitura, responsável pela contratação das equipes de resgate, o atraso decorreu da falta de barcos e de veículos apropriados'', julgue os itens abaixo:
I. Em ''decorreu da falta'', o verbo ''decorrer'' foi empregado como transitivo direto, sem preposição.
II. As vírgulas isolam um termo de valor explicativo que qualifica ''a prefeitura''.
III. O vocábulo ''Segundo'', no contexto, introduz uma relação de causa.
Marque a opção CORRETA:', '["Somente o item I está correto.","Somente o item II está correto.","Somente o item III está correto.","Todos os itens estão corretos.","Todos os itens estão incorretos."]'::jsonb, 1, 'Somente o item II está correto: as vírgulas isolam ''responsável pela contratação das equipes de resgate'', explicação sobre a prefeitura. ''Decorrer de'' é transitivo indireto (rege a preposição ''de''), e ''Segundo'' indica conformidade, não causa.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptl38', 'pt-leitura', 'Difícil', 'Leia o texto que segue e responda às questões de 01 a 10.

Enchentes no Piauí: solidariedade e críticas a demora no auxílio às vítimas

Nas últimas semanas, as fortes chuvas que atingiram o município deixaram centenas de famílias desabrigadas. A Defesa Civil, que havia sido avisada com antecedência, organizou abrigos em escolas e ginásios, mas o auxílio às vítimas chegou lentamente. Moradores afirmam que vários bairros permaneceram sem energia elétrica por mais de três dias e que ninguém esperava uma cheia daquele nível. No último dia 5, o rio que corta a cidade atingiu a maior cota já registrada.

Segundo a prefeitura, responsável pela contratação das equipes de resgate, o atraso decorreu da falta de barcos e de veículos apropriados. Ainda assim, voluntários de cidades vizinhas passaram a organizar campanhas de doação e distribuíram água, alimentos e roupas aos desabrigados. ''Não podemos esperar tudo do poder público'', disse a professora Maria Alves, uma das coordenadoras do movimento. Histórias de solidariedade multiplicaram-se nas redes sociais, embora o país inteiro acompanhasse as imagens com apreensão.

Especialistas ouvidos pela reportagem explicam que a prevenção é possível e relativamente fácil: mapear áreas de risco, manter sistemas de alerta em funcionamento e treinar moradores para agir nas primeiras horas de uma emergência. Para eles, o país já dispõe de conhecimento técnico suficiente; falta, muitas vezes, transformar esse conhecimento em políticas públicas permanentes.

A partir do trecho ''Para eles, o país já dispõe de conhecimento técnico suficiente; falta, muitas vezes, transformar esse conhecimento em políticas públicas permanentes'', julgue os itens abaixo:
I. Em ''dispõe de conhecimento'', o verbo ''dispor'' está empregado como transitivo direto.
II. As vírgulas em ''falta, muitas vezes, transformar'' isolam a locução adverbial ''muitas vezes'', deslocada.
III. Em ''transformar esse conhecimento em políticas públicas'', o termo ''políticas públicas permanentes'' é o sujeito do verbo ''transformar''.
Marque a opção CORRETA:', '["Somente o item I está correto.","Somente o item II está correto.","Somente o item III está correto.","Todos os itens estão corretos.","Todos os itens estão incorretos."]'::jsonb, 1, 'Somente o item II está correto. ''Dispor de'' é transitivo indireto (rege a preposição ''de''); em ''transformar esse conhecimento em políticas públicas'', ''políticas públicas permanentes'' é complemento preposicionado do verbo, e o sujeito de ''falta'' é a oração ''transformar esse conhecimento em políticas públicas permanentes''.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptl39', 'pt-leitura', 'Fácil', 'Leia o texto que segue e responda às questões de 01 a 10.

Enchentes no Piauí: solidariedade e críticas a demora no auxílio às vítimas

Nas últimas semanas, as fortes chuvas que atingiram o município deixaram centenas de famílias desabrigadas. A Defesa Civil, que havia sido avisada com antecedência, organizou abrigos em escolas e ginásios, mas o auxílio às vítimas chegou lentamente. Moradores afirmam que vários bairros permaneceram sem energia elétrica por mais de três dias e que ninguém esperava uma cheia daquele nível. No último dia 5, o rio que corta a cidade atingiu a maior cota já registrada.

Segundo a prefeitura, responsável pela contratação das equipes de resgate, o atraso decorreu da falta de barcos e de veículos apropriados. Ainda assim, voluntários de cidades vizinhas passaram a organizar campanhas de doação e distribuíram água, alimentos e roupas aos desabrigados. ''Não podemos esperar tudo do poder público'', disse a professora Maria Alves, uma das coordenadoras do movimento. Histórias de solidariedade multiplicaram-se nas redes sociais, embora o país inteiro acompanhasse as imagens com apreensão.

Especialistas ouvidos pela reportagem explicam que a prevenção é possível e relativamente fácil: mapear áreas de risco, manter sistemas de alerta em funcionamento e treinar moradores para agir nas primeiras horas de uma emergência. Para eles, o país já dispõe de conhecimento técnico suficiente; falta, muitas vezes, transformar esse conhecimento em políticas públicas permanentes.

No trecho ''Histórias de solidariedade multiplicaram-se nas redes sociais, embora o país inteiro acompanhasse as imagens com apreensão'', o conectivo ''embora'' introduz uma ideia de:', '["concessão.","causa.","conclusão.","finalidade.","comparação."]'::jsonb, 0, '''Embora'' é conjunção subordinativa concessiva: admite um fato contrário ao que se poderia esperar (mesmo que o país acompanhasse tudo com apreensão, as histórias de solidariedade se multiplicaram).')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptl40', 'pt-leitura', 'Médio', 'Leia o texto que segue e responda às questões de 01 a 10.

Enchentes no Piauí: solidariedade e críticas a demora no auxílio às vítimas

Nas últimas semanas, as fortes chuvas que atingiram o município deixaram centenas de famílias desabrigadas. A Defesa Civil, que havia sido avisada com antecedência, organizou abrigos em escolas e ginásios, mas o auxílio às vítimas chegou lentamente. Moradores afirmam que vários bairros permaneceram sem energia elétrica por mais de três dias e que ninguém esperava uma cheia daquele nível. No último dia 5, o rio que corta a cidade atingiu a maior cota já registrada.

Segundo a prefeitura, responsável pela contratação das equipes de resgate, o atraso decorreu da falta de barcos e de veículos apropriados. Ainda assim, voluntários de cidades vizinhas passaram a organizar campanhas de doação e distribuíram água, alimentos e roupas aos desabrigados. ''Não podemos esperar tudo do poder público'', disse a professora Maria Alves, uma das coordenadoras do movimento. Histórias de solidariedade multiplicaram-se nas redes sociais, embora o país inteiro acompanhasse as imagens com apreensão.

Especialistas ouvidos pela reportagem explicam que a prevenção é possível e relativamente fácil: mapear áreas de risco, manter sistemas de alerta em funcionamento e treinar moradores para agir nas primeiras horas de uma emergência. Para eles, o país já dispõe de conhecimento técnico suficiente; falta, muitas vezes, transformar esse conhecimento em políticas públicas permanentes.

No trecho ''Para eles, o país já dispõe de conhecimento técnico suficiente'', o pronome ''eles'' retoma:', '["os especialistas ouvidos pela reportagem.","os voluntários de cidades vizinhas.","os moradores dos bairros atingidos.","as equipes de resgate contratadas pela prefeitura.","as famílias desabrigadas."]'::jsonb, 0, 'O parágrafo anterior diz ''Especialistas ouvidos pela reportagem explicam que...''. O pronome ''eles'' retoma esse grupo: são os especialistas que defendem a prevenção e afirmam que falta transformar conhecimento em políticas públicas.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptl41', 'pt-leitura', 'Médio', 'Leia o texto que segue e responda às questões de 01 a 10.

Inclusão digital de idosos: um direito, que ainda precisa sair do papel

Nas últimas décadas, o acesso a serviços bancários, à marcação de consultas de saúde e até à compra de passagens passou a depender de aplicativos e sítios eletrônicos. Para milhões de idosos, essa mudança, aparentemente simples, transformou-se em obstáculo diário. Muitos não têm familiaridade com telas, ícones e senhas, embora saibam usar o celular para telefonar e trocar mensagens; também raramente contam com apoio para resolver dúvidas.

Pesquisadores da área de educação defendem que a inclusão digital não se resume a distribuir aparelhos. É preciso oferecer formação contínua, com linguagem acessível e acompanhamento, pois o aprendizado de novas ferramentas exige paciência e prática. Em centros comunitários de várias cidades, oficinas gratuitas ensinam, passo a passo, desde como acessar a internet até como evitar golpes virtuais. Para os instrutores, embora pareça fácil aos mais jovens, manusear aplicativos exige tempo e repetição.

Os resultados, segundo os organizadores, aparecem rapidamente: participantes passam a resolver sozinhos tarefas que antes dependiam de filhos ou vizinhos. Além disso, ganham autonomia para consultar resultados de exames, pagar contas e conversar com familiares distantes. A tecnologia, nesse contexto, deixa de ser obstáculo e torna-se instrumento de cidadania.

No título do texto, há um desvio quanto:', '["ao uso de pontuação.","ao uso de letra maiúscula.","ao uso de letra minúscula.","ao uso da crase.","à concordância nominal."]'::jsonb, 0, 'No título, a vírgula antes de ''que ainda precisa sair do papel'' separa indevidamente o termo ''um direito'' de sua oração adjetiva restritiva; nesse caso, não se usa vírgula. Não há erro de crase, concordância nem de maiúsculas/minúsculas.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptl42', 'pt-leitura', 'Fácil', 'Leia o texto que segue e responda às questões de 01 a 10.

Inclusão digital de idosos: um direito, que ainda precisa sair do papel

Nas últimas décadas, o acesso a serviços bancários, à marcação de consultas de saúde e até à compra de passagens passou a depender de aplicativos e sítios eletrônicos. Para milhões de idosos, essa mudança, aparentemente simples, transformou-se em obstáculo diário. Muitos não têm familiaridade com telas, ícones e senhas, embora saibam usar o celular para telefonar e trocar mensagens; também raramente contam com apoio para resolver dúvidas.

Pesquisadores da área de educação defendem que a inclusão digital não se resume a distribuir aparelhos. É preciso oferecer formação contínua, com linguagem acessível e acompanhamento, pois o aprendizado de novas ferramentas exige paciência e prática. Em centros comunitários de várias cidades, oficinas gratuitas ensinam, passo a passo, desde como acessar a internet até como evitar golpes virtuais. Para os instrutores, embora pareça fácil aos mais jovens, manusear aplicativos exige tempo e repetição.

Os resultados, segundo os organizadores, aparecem rapidamente: participantes passam a resolver sozinhos tarefas que antes dependiam de filhos ou vizinhos. Além disso, ganham autonomia para consultar resultados de exames, pagar contas e conversar com familiares distantes. A tecnologia, nesse contexto, deixa de ser obstáculo e torna-se instrumento de cidadania.

O assunto principal do texto é:', '["os golpes virtuais aplicados em centros comunitários.","as dificuldades dos idosos no uso de tecnologias digitais e a importância da inclusão digital.","a substituição do atendimento presencial por aplicativos bancários.","o uso do celular exclusivamente para telefonar e trocar mensagens.","a criação de novos aplicativos voltados apenas para crianças."]'::jsonb, 1, 'O texto trata dos obstáculos enfrentados por idosos diante da digitalização de serviços e defende a inclusão digital por meio de formação contínua e acompanhamento. As demais alternativas focalizam detalhes ou não são sustentadas pelo texto.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptl43', 'pt-leitura', 'Difícil', 'Leia o texto que segue e responda às questões de 01 a 10.

Inclusão digital de idosos: um direito, que ainda precisa sair do papel

Nas últimas décadas, o acesso a serviços bancários, à marcação de consultas de saúde e até à compra de passagens passou a depender de aplicativos e sítios eletrônicos. Para milhões de idosos, essa mudança, aparentemente simples, transformou-se em obstáculo diário. Muitos não têm familiaridade com telas, ícones e senhas, embora saibam usar o celular para telefonar e trocar mensagens; também raramente contam com apoio para resolver dúvidas.

Pesquisadores da área de educação defendem que a inclusão digital não se resume a distribuir aparelhos. É preciso oferecer formação contínua, com linguagem acessível e acompanhamento, pois o aprendizado de novas ferramentas exige paciência e prática. Em centros comunitários de várias cidades, oficinas gratuitas ensinam, passo a passo, desde como acessar a internet até como evitar golpes virtuais. Para os instrutores, embora pareça fácil aos mais jovens, manusear aplicativos exige tempo e repetição.

Os resultados, segundo os organizadores, aparecem rapidamente: participantes passam a resolver sozinhos tarefas que antes dependiam de filhos ou vizinhos. Além disso, ganham autonomia para consultar resultados de exames, pagar contas e conversar com familiares distantes. A tecnologia, nesse contexto, deixa de ser obstáculo e torna-se instrumento de cidadania.

Levando-se em conta o trecho ''o acesso a serviços bancários, à marcação de consultas de saúde e até à compra de passagens passou a depender de aplicativos e sítios eletrônicos'', julgue os itens abaixo:
I. Em ''o acesso a serviços bancários'', o ''a'' deveria receber acento grave, pois ''serviços'' está no plural.
II. Em ''à marcação de consultas de saúde'', o acento grave está incorreto, pois ''marcação'' é palavra masculina.
III. A forma verbal ''passou'', em ''passou a depender'', concorda com o sujeito ''o acesso'', que está colocado antes do verbo.
Marque a opção CORRETA:', '["Somente o item I está correto.","Somente o item II está correto.","Somente o item III está correto.","Todos os itens estão corretos.","Todos os itens estão incorretos."]'::jsonb, 2, 'Somente o item III está correto. Em ''acesso a serviços bancários'' não há crase porque ''a'' é apenas preposição (não há artigo feminino); ''marcação'' é substantivo feminino, de modo que ''à marcação'' está correto; o sujeito de ''passou'' é ''o acesso'' (singular).')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptl44', 'pt-leitura', 'Médio', 'Leia o texto que segue e responda às questões de 01 a 10.

Inclusão digital de idosos: um direito, que ainda precisa sair do papel

Nas últimas décadas, o acesso a serviços bancários, à marcação de consultas de saúde e até à compra de passagens passou a depender de aplicativos e sítios eletrônicos. Para milhões de idosos, essa mudança, aparentemente simples, transformou-se em obstáculo diário. Muitos não têm familiaridade com telas, ícones e senhas, embora saibam usar o celular para telefonar e trocar mensagens; também raramente contam com apoio para resolver dúvidas.

Pesquisadores da área de educação defendem que a inclusão digital não se resume a distribuir aparelhos. É preciso oferecer formação contínua, com linguagem acessível e acompanhamento, pois o aprendizado de novas ferramentas exige paciência e prática. Em centros comunitários de várias cidades, oficinas gratuitas ensinam, passo a passo, desde como acessar a internet até como evitar golpes virtuais. Para os instrutores, embora pareça fácil aos mais jovens, manusear aplicativos exige tempo e repetição.

Os resultados, segundo os organizadores, aparecem rapidamente: participantes passam a resolver sozinhos tarefas que antes dependiam de filhos ou vizinhos. Além disso, ganham autonomia para consultar resultados de exames, pagar contas e conversar com familiares distantes. A tecnologia, nesse contexto, deixa de ser obstáculo e torna-se instrumento de cidadania.

No trecho ''oficinas gratuitas ensinam, passo a passo, desde como acessar a internet até como evitar golpes virtuais'', as vírgulas que isolam ''passo a passo'' têm função de:', '["isolar aposto explicativo.","isolar expressão adverbial intercalada de valor modal.","separar orações coordenadas.","isolar vocativo.","indicar enumeração de itens."]'::jsonb, 1, '''Passo a passo'' é locução adverbial de modo, deslocada no meio da oração; as vírgulas isolam esse termo intercalado. Não é aposto, vocativo nem enumeração.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptl45', 'pt-leitura', 'Médio', 'Leia o texto que segue e responda às questões de 01 a 10.

Inclusão digital de idosos: um direito, que ainda precisa sair do papel

Nas últimas décadas, o acesso a serviços bancários, à marcação de consultas de saúde e até à compra de passagens passou a depender de aplicativos e sítios eletrônicos. Para milhões de idosos, essa mudança, aparentemente simples, transformou-se em obstáculo diário. Muitos não têm familiaridade com telas, ícones e senhas, embora saibam usar o celular para telefonar e trocar mensagens; também raramente contam com apoio para resolver dúvidas.

Pesquisadores da área de educação defendem que a inclusão digital não se resume a distribuir aparelhos. É preciso oferecer formação contínua, com linguagem acessível e acompanhamento, pois o aprendizado de novas ferramentas exige paciência e prática. Em centros comunitários de várias cidades, oficinas gratuitas ensinam, passo a passo, desde como acessar a internet até como evitar golpes virtuais. Para os instrutores, embora pareça fácil aos mais jovens, manusear aplicativos exige tempo e repetição.

Os resultados, segundo os organizadores, aparecem rapidamente: participantes passam a resolver sozinhos tarefas que antes dependiam de filhos ou vizinhos. Além disso, ganham autonomia para consultar resultados de exames, pagar contas e conversar com familiares distantes. A tecnologia, nesse contexto, deixa de ser obstáculo e torna-se instrumento de cidadania.

A única palavra abaixo que é acentuada exatamente pela mesma regra de ''acessível'' é:', '["sítios","paciência","também","fácil","saúde"]'::jsonb, 3, '''acessível'' e ''fácil'' são paroxítonas terminadas em L. ''sítios'' e ''paciência'' são paroxítonas terminadas em ditongo; ''também'' é oxítona terminada em EM; ''saúde'' é acentuada por apresentar hiato com U tônico.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptl46', 'pt-leitura', 'Médio', 'Leia o texto que segue e responda às questões de 01 a 10.

Inclusão digital de idosos: um direito, que ainda precisa sair do papel

Nas últimas décadas, o acesso a serviços bancários, à marcação de consultas de saúde e até à compra de passagens passou a depender de aplicativos e sítios eletrônicos. Para milhões de idosos, essa mudança, aparentemente simples, transformou-se em obstáculo diário. Muitos não têm familiaridade com telas, ícones e senhas, embora saibam usar o celular para telefonar e trocar mensagens; também raramente contam com apoio para resolver dúvidas.

Pesquisadores da área de educação defendem que a inclusão digital não se resume a distribuir aparelhos. É preciso oferecer formação contínua, com linguagem acessível e acompanhamento, pois o aprendizado de novas ferramentas exige paciência e prática. Em centros comunitários de várias cidades, oficinas gratuitas ensinam, passo a passo, desde como acessar a internet até como evitar golpes virtuais. Para os instrutores, embora pareça fácil aos mais jovens, manusear aplicativos exige tempo e repetição.

Os resultados, segundo os organizadores, aparecem rapidamente: participantes passam a resolver sozinhos tarefas que antes dependiam de filhos ou vizinhos. Além disso, ganham autonomia para consultar resultados de exames, pagar contas e conversar com familiares distantes. A tecnologia, nesse contexto, deixa de ser obstáculo e torna-se instrumento de cidadania.

A partir do trecho ''Pesquisadores da área de educação defendem que a inclusão digital não se resume a distribuir aparelhos'', julgue os itens abaixo:
I. Em ''não se resume'', o pronome ''se'' está em posição proclítica, atraído pelo advérbio de negação ''não''.
II. A forma verbal ''defendem'' tem como sujeito ''Pesquisadores da área de educação''.
III. A oração introduzida por ''que'' completa o sentido do verbo ''defendem'', funcionando como objeto direto.
Marque a opção CORRETA:', '["Somente o item I está correto.","Somente o item II está correto.","Somente o item III está correto.","Todos os itens estão corretos.","Todos os itens estão incorretos."]'::jsonb, 3, 'Os três itens estão corretos: a negação atrai o pronome oblíquo (''não se resume''); ''Pesquisadores da área de educação'' é o sujeito de ''defendem''; e ''que a inclusão digital não se resume a distribuir aparelhos'' é oração subordinada substantiva objetiva direta.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptl47', 'pt-leitura', 'Médio', 'Leia o texto que segue e responda às questões de 01 a 10.

Inclusão digital de idosos: um direito, que ainda precisa sair do papel

Nas últimas décadas, o acesso a serviços bancários, à marcação de consultas de saúde e até à compra de passagens passou a depender de aplicativos e sítios eletrônicos. Para milhões de idosos, essa mudança, aparentemente simples, transformou-se em obstáculo diário. Muitos não têm familiaridade com telas, ícones e senhas, embora saibam usar o celular para telefonar e trocar mensagens; também raramente contam com apoio para resolver dúvidas.

Pesquisadores da área de educação defendem que a inclusão digital não se resume a distribuir aparelhos. É preciso oferecer formação contínua, com linguagem acessível e acompanhamento, pois o aprendizado de novas ferramentas exige paciência e prática. Em centros comunitários de várias cidades, oficinas gratuitas ensinam, passo a passo, desde como acessar a internet até como evitar golpes virtuais. Para os instrutores, embora pareça fácil aos mais jovens, manusear aplicativos exige tempo e repetição.

Os resultados, segundo os organizadores, aparecem rapidamente: participantes passam a resolver sozinhos tarefas que antes dependiam de filhos ou vizinhos. Além disso, ganham autonomia para consultar resultados de exames, pagar contas e conversar com familiares distantes. A tecnologia, nesse contexto, deixa de ser obstáculo e torna-se instrumento de cidadania.

A partir do trecho ''Os resultados, segundo os organizadores, aparecem rapidamente: participantes passam a resolver sozinhos tarefas que antes dependiam de filhos ou vizinhos'', julgue os itens abaixo:
I. Em ''passam a resolver'', o ''a'' é preposição, sem acento grave, por anteceder verbo no infinitivo.
II. As vírgulas em ''Os resultados, segundo os organizadores, aparecem rapidamente'' isolam o sujeito da oração principal.
III. Em ''tarefas que antes dependiam de filhos ou vizinhos'', o pronome relativo ''que'' retoma ''filhos ou vizinhos''.
Marque a opção CORRETA:', '["Somente o item I está correto.","Somente o item II está correto.","Somente o item III está correto.","Todos os itens estão corretos.","Todos os itens estão incorretos."]'::jsonb, 0, 'Somente o item I está correto. As vírgulas isolam o adjunto adverbial de conformidade ''segundo os organizadores''; o pronome relativo ''que'' retoma ''tarefas'' (sujeito de ''dependiam''), e não ''filhos ou vizinhos''.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptl48', 'pt-leitura', 'Fácil', 'Leia o texto que segue e responda às questões de 01 a 10.

Inclusão digital de idosos: um direito, que ainda precisa sair do papel

Nas últimas décadas, o acesso a serviços bancários, à marcação de consultas de saúde e até à compra de passagens passou a depender de aplicativos e sítios eletrônicos. Para milhões de idosos, essa mudança, aparentemente simples, transformou-se em obstáculo diário. Muitos não têm familiaridade com telas, ícones e senhas, embora saibam usar o celular para telefonar e trocar mensagens; também raramente contam com apoio para resolver dúvidas.

Pesquisadores da área de educação defendem que a inclusão digital não se resume a distribuir aparelhos. É preciso oferecer formação contínua, com linguagem acessível e acompanhamento, pois o aprendizado de novas ferramentas exige paciência e prática. Em centros comunitários de várias cidades, oficinas gratuitas ensinam, passo a passo, desde como acessar a internet até como evitar golpes virtuais. Para os instrutores, embora pareça fácil aos mais jovens, manusear aplicativos exige tempo e repetição.

Os resultados, segundo os organizadores, aparecem rapidamente: participantes passam a resolver sozinhos tarefas que antes dependiam de filhos ou vizinhos. Além disso, ganham autonomia para consultar resultados de exames, pagar contas e conversar com familiares distantes. A tecnologia, nesse contexto, deixa de ser obstáculo e torna-se instrumento de cidadania.

A partir do trecho ''Muitos não têm familiaridade com telas, ícones e senhas, embora saibam usar o celular para telefonar e trocar mensagens'', julgue os itens abaixo:
I. Em ''Muitos não têm familiaridade'', ''Muitos'' está substantivado e funciona como sujeito; o verbo ''ter'' está na terceira pessoa do plural.
II. O conectivo ''embora'' introduz oração subordinada adverbial concessiva, e a forma ''saibam'' está no presente do subjuntivo.
III. A expressão ''para telefonar e trocar mensagens'' introduz uma ideia de finalidade em relação ao uso do celular.
Marque a opção CORRETA:', '["Somente o item I está correto.","Somente o item II está correto.","Somente o item III está correto.","Todos os itens estão corretos.","Todos os itens estão incorretos."]'::jsonb, 3, 'Os três itens estão corretos: ''Muitos'' é sujeito e o verbo concorda com ele; ''embora'' é conjunção concessiva e exige o subjuntivo (''saibam''); ''para + infinitivo'' expressa finalidade.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptl49', 'pt-leitura', 'Fácil', 'Leia o texto que segue e responda às questões de 01 a 10.

Inclusão digital de idosos: um direito, que ainda precisa sair do papel

Nas últimas décadas, o acesso a serviços bancários, à marcação de consultas de saúde e até à compra de passagens passou a depender de aplicativos e sítios eletrônicos. Para milhões de idosos, essa mudança, aparentemente simples, transformou-se em obstáculo diário. Muitos não têm familiaridade com telas, ícones e senhas, embora saibam usar o celular para telefonar e trocar mensagens; também raramente contam com apoio para resolver dúvidas.

Pesquisadores da área de educação defendem que a inclusão digital não se resume a distribuir aparelhos. É preciso oferecer formação contínua, com linguagem acessível e acompanhamento, pois o aprendizado de novas ferramentas exige paciência e prática. Em centros comunitários de várias cidades, oficinas gratuitas ensinam, passo a passo, desde como acessar a internet até como evitar golpes virtuais. Para os instrutores, embora pareça fácil aos mais jovens, manusear aplicativos exige tempo e repetição.

Os resultados, segundo os organizadores, aparecem rapidamente: participantes passam a resolver sozinhos tarefas que antes dependiam de filhos ou vizinhos. Além disso, ganham autonomia para consultar resultados de exames, pagar contas e conversar com familiares distantes. A tecnologia, nesse contexto, deixa de ser obstáculo e torna-se instrumento de cidadania.

No trecho ''Os resultados, segundo os organizadores, aparecem rapidamente'', a expressão ''segundo os organizadores'' indica que a informação é:', '["atribuída aos organizadores do projeto.","contestada pelos pesquisadores da área de educação.","desconhecida pelos participantes das oficinas.","dirigida apenas aos familiares dos idosos.","comprovada por dados oficiais do governo."]'::jsonb, 0, '''Segundo os organizadores'' é um adjunto adverbial de conformidade que atribui a informação a eles (conforme dizem os organizadores), sem indicar contestação nem comprovação oficial.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptl50', 'pt-leitura', 'Médio', 'Leia o texto que segue e responda às questões de 01 a 10.

Inclusão digital de idosos: um direito, que ainda precisa sair do papel

Nas últimas décadas, o acesso a serviços bancários, à marcação de consultas de saúde e até à compra de passagens passou a depender de aplicativos e sítios eletrônicos. Para milhões de idosos, essa mudança, aparentemente simples, transformou-se em obstáculo diário. Muitos não têm familiaridade com telas, ícones e senhas, embora saibam usar o celular para telefonar e trocar mensagens; também raramente contam com apoio para resolver dúvidas.

Pesquisadores da área de educação defendem que a inclusão digital não se resume a distribuir aparelhos. É preciso oferecer formação contínua, com linguagem acessível e acompanhamento, pois o aprendizado de novas ferramentas exige paciência e prática. Em centros comunitários de várias cidades, oficinas gratuitas ensinam, passo a passo, desde como acessar a internet até como evitar golpes virtuais. Para os instrutores, embora pareça fácil aos mais jovens, manusear aplicativos exige tempo e repetição.

Os resultados, segundo os organizadores, aparecem rapidamente: participantes passam a resolver sozinhos tarefas que antes dependiam de filhos ou vizinhos. Além disso, ganham autonomia para consultar resultados de exames, pagar contas e conversar com familiares distantes. A tecnologia, nesse contexto, deixa de ser obstáculo e torna-se instrumento de cidadania.

No trecho ''A tecnologia, nesse contexto, deixa de ser obstáculo e torna-se instrumento de cidadania'', a expressão ''nesse contexto'' retoma:', '["o conjunto de oficinas e resultados de inclusão digital descritos no texto.","a criação de novos aplicativos bancários.","as dificuldades financeiras dos centros comunitários.","o uso do celular apenas para telefonar.","a substituição dos instrutores por familiares."]'::jsonb, 0, '''Nesse contexto'' remete ao quadro apresentado no texto: oficinas gratuitas que ensinam o uso das tecnologias e resultados positivos, como autonomia para resolver tarefas do dia a dia. Nesse cenário, a tecnologia deixa de ser obstáculo.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptl51', 'pt-leitura', 'Médio', 'Leia o texto que segue e responda às questões de 01 a 10.

Biblioteca escolar: a leitura que Transforma a sala de aula

Em muitas escolas públicas, a biblioteca ainda é vista como um espaço secundário, quase sempre fechado ou utilizado apenas para guardar livros. Essa realidade, no entanto, vem mudando em unidades que transformaram o ambiente em ponto de encontro da comunidade escolar. Ali, alunos dos anos finais do ensino fundamental participam de rodas de leitura, clubes do livro e oficinas de escrita criativa.

Coordenadoras desses projetos afirmam que o incentivo à leitura não depende apenas da quantidade de títulos disponíveis. O exemplo dos professores, o acesso livre às prateleiras e a possibilidade de escolher o que ler são fatores decisivos para formar leitores autônomos. Quando a criança percebe que sua opinião sobre um livro é valorizada, passa a enxergar a leitura como atividade prazerosa, e não como obrigação. É possível, assim, tornar a experiência de ler algo fácil e coletivo.

Os benefícios, porém, não se limitam ao desempenho em língua portuguesa. Estudos mostram que leitores assíduos ampliam o vocabulário, compreendem melhor diferentes áreas do conhecimento e desenvolvem maior capacidade de argumentação. Para as coordenadoras, investir em bibliotecas escolares ativas é, antes de tudo, garantir um direito de aprendizagem.

No título do texto, há um desvio quanto:', '["ao uso de pontuação.","ao uso de letra maiúscula.","ao uso de letra minúscula.","ao uso da crase.","à concordância nominal."]'::jsonb, 1, 'No título, o verbo ''Transforma'' está indevidamente com inicial maiúscula: no meio do título, só se usa maiúscula em nomes próprios. O restante do título está adequado.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptl52', 'pt-leitura', 'Fácil', 'Leia o texto que segue e responda às questões de 01 a 10.

Biblioteca escolar: a leitura que Transforma a sala de aula

Em muitas escolas públicas, a biblioteca ainda é vista como um espaço secundário, quase sempre fechado ou utilizado apenas para guardar livros. Essa realidade, no entanto, vem mudando em unidades que transformaram o ambiente em ponto de encontro da comunidade escolar. Ali, alunos dos anos finais do ensino fundamental participam de rodas de leitura, clubes do livro e oficinas de escrita criativa.

Coordenadoras desses projetos afirmam que o incentivo à leitura não depende apenas da quantidade de títulos disponíveis. O exemplo dos professores, o acesso livre às prateleiras e a possibilidade de escolher o que ler são fatores decisivos para formar leitores autônomos. Quando a criança percebe que sua opinião sobre um livro é valorizada, passa a enxergar a leitura como atividade prazerosa, e não como obrigação. É possível, assim, tornar a experiência de ler algo fácil e coletivo.

Os benefícios, porém, não se limitam ao desempenho em língua portuguesa. Estudos mostram que leitores assíduos ampliam o vocabulário, compreendem melhor diferentes áreas do conhecimento e desenvolvem maior capacidade de argumentação. Para as coordenadoras, investir em bibliotecas escolares ativas é, antes de tudo, garantir um direito de aprendizagem.

O assunto principal do texto é:', '["a importância das bibliotecas escolares ativas para a formação de leitores.","a reforma dos prédios onde funcionam bibliotecas.","a obrigatoriedade da leitura de clássicos na escola.","o baixo desempenho dos alunos em língua portuguesa.","a quantidade de livros comprados pelas escolas."]'::jsonb, 0, 'O texto destaca como bibliotecas escolares ativas, com rodas de leitura, acesso livre e valorização da opinião dos alunos, contribuem para formar leitores autônomos e trazem benefícios para diversas áreas. As demais alternativas não correspondem à ideia central.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptl53', 'pt-leitura', 'Médio', 'Leia o texto que segue e responda às questões de 01 a 10.

Biblioteca escolar: a leitura que Transforma a sala de aula

Em muitas escolas públicas, a biblioteca ainda é vista como um espaço secundário, quase sempre fechado ou utilizado apenas para guardar livros. Essa realidade, no entanto, vem mudando em unidades que transformaram o ambiente em ponto de encontro da comunidade escolar. Ali, alunos dos anos finais do ensino fundamental participam de rodas de leitura, clubes do livro e oficinas de escrita criativa.

Coordenadoras desses projetos afirmam que o incentivo à leitura não depende apenas da quantidade de títulos disponíveis. O exemplo dos professores, o acesso livre às prateleiras e a possibilidade de escolher o que ler são fatores decisivos para formar leitores autônomos. Quando a criança percebe que sua opinião sobre um livro é valorizada, passa a enxergar a leitura como atividade prazerosa, e não como obrigação. É possível, assim, tornar a experiência de ler algo fácil e coletivo.

Os benefícios, porém, não se limitam ao desempenho em língua portuguesa. Estudos mostram que leitores assíduos ampliam o vocabulário, compreendem melhor diferentes áreas do conhecimento e desenvolvem maior capacidade de argumentação. Para as coordenadoras, investir em bibliotecas escolares ativas é, antes de tudo, garantir um direito de aprendizagem.

Levando-se em conta o trecho ''Em muitas escolas públicas, a biblioteca ainda é vista como um espaço secundário, quase sempre fechado ou utilizado apenas para guardar livros'', julgue os itens abaixo:
I. A locução ''é vista'' é uma construção passiva, em que ''a biblioteca'' é o sujeito paciente.
II. A vírgula após ''públicas'' isola o sujeito ''a biblioteca'' do predicado.
III. O adjetivo ''fechado'' deveria estar no feminino (''fechada'') para concordar com ''a biblioteca''.
Marque a opção CORRETA:', '["Somente o item I está correto.","Somente o item II está correto.","Somente o item III está correto.","Todos os itens estão corretos.","Todos os itens estão incorretos."]'::jsonb, 0, 'Somente o item I está correto: ''é vista'' é voz passiva analítica e ''a biblioteca'' é sujeito paciente. A vírgula após ''públicas'' isola o adjunto adverbial deslocado ''Em muitas escolas públicas''; ''fechado'' concorda com ''um espaço secundário'', e não com ''a biblioteca''.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptl54', 'pt-leitura', 'Médio', 'Leia o texto que segue e responda às questões de 01 a 10.

Biblioteca escolar: a leitura que Transforma a sala de aula

Em muitas escolas públicas, a biblioteca ainda é vista como um espaço secundário, quase sempre fechado ou utilizado apenas para guardar livros. Essa realidade, no entanto, vem mudando em unidades que transformaram o ambiente em ponto de encontro da comunidade escolar. Ali, alunos dos anos finais do ensino fundamental participam de rodas de leitura, clubes do livro e oficinas de escrita criativa.

Coordenadoras desses projetos afirmam que o incentivo à leitura não depende apenas da quantidade de títulos disponíveis. O exemplo dos professores, o acesso livre às prateleiras e a possibilidade de escolher o que ler são fatores decisivos para formar leitores autônomos. Quando a criança percebe que sua opinião sobre um livro é valorizada, passa a enxergar a leitura como atividade prazerosa, e não como obrigação. É possível, assim, tornar a experiência de ler algo fácil e coletivo.

Os benefícios, porém, não se limitam ao desempenho em língua portuguesa. Estudos mostram que leitores assíduos ampliam o vocabulário, compreendem melhor diferentes áreas do conhecimento e desenvolvem maior capacidade de argumentação. Para as coordenadoras, investir em bibliotecas escolares ativas é, antes de tudo, garantir um direito de aprendizagem.

No trecho ''Essa realidade, no entanto, vem mudando em unidades que transformaram o ambiente em ponto de encontro da comunidade escolar'', as vírgulas que isolam ''no entanto'' têm função de:', '["isolar vocativo.","separar orações coordenadas.","isolar conectivo de oposição deslocado.","indicar enumeração.","isolar aposto explicativo."]'::jsonb, 2, '''No entanto'' é um conectivo de oposição/contraste deslocado no interior da oração; as vírgulas isolam esse conectivo. Não há vocativo, aposto nem enumeração.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptl55', 'pt-leitura', 'Médio', 'Leia o texto que segue e responda às questões de 01 a 10.

Biblioteca escolar: a leitura que Transforma a sala de aula

Em muitas escolas públicas, a biblioteca ainda é vista como um espaço secundário, quase sempre fechado ou utilizado apenas para guardar livros. Essa realidade, no entanto, vem mudando em unidades que transformaram o ambiente em ponto de encontro da comunidade escolar. Ali, alunos dos anos finais do ensino fundamental participam de rodas de leitura, clubes do livro e oficinas de escrita criativa.

Coordenadoras desses projetos afirmam que o incentivo à leitura não depende apenas da quantidade de títulos disponíveis. O exemplo dos professores, o acesso livre às prateleiras e a possibilidade de escolher o que ler são fatores decisivos para formar leitores autônomos. Quando a criança percebe que sua opinião sobre um livro é valorizada, passa a enxergar a leitura como atividade prazerosa, e não como obrigação. É possível, assim, tornar a experiência de ler algo fácil e coletivo.

Os benefícios, porém, não se limitam ao desempenho em língua portuguesa. Estudos mostram que leitores assíduos ampliam o vocabulário, compreendem melhor diferentes áreas do conhecimento e desenvolvem maior capacidade de argumentação. Para as coordenadoras, investir em bibliotecas escolares ativas é, antes de tudo, garantir um direito de aprendizagem.

A única palavra abaixo que é acentuada exatamente pela mesma regra de ''possível'' é:', '["públicas","secundário","fácil","autônomos","porém"]'::jsonb, 2, '''possível'' e ''fácil'' são paroxítonas terminadas em L. ''públicas'' e ''autônomos'' são proparoxítonas; ''secundário'' é paroxítona terminada em ditongo; ''porém'' é oxítona terminada em EM.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptl56', 'pt-leitura', 'Médio', 'Leia o texto que segue e responda às questões de 01 a 10.

Biblioteca escolar: a leitura que Transforma a sala de aula

Em muitas escolas públicas, a biblioteca ainda é vista como um espaço secundário, quase sempre fechado ou utilizado apenas para guardar livros. Essa realidade, no entanto, vem mudando em unidades que transformaram o ambiente em ponto de encontro da comunidade escolar. Ali, alunos dos anos finais do ensino fundamental participam de rodas de leitura, clubes do livro e oficinas de escrita criativa.

Coordenadoras desses projetos afirmam que o incentivo à leitura não depende apenas da quantidade de títulos disponíveis. O exemplo dos professores, o acesso livre às prateleiras e a possibilidade de escolher o que ler são fatores decisivos para formar leitores autônomos. Quando a criança percebe que sua opinião sobre um livro é valorizada, passa a enxergar a leitura como atividade prazerosa, e não como obrigação. É possível, assim, tornar a experiência de ler algo fácil e coletivo.

Os benefícios, porém, não se limitam ao desempenho em língua portuguesa. Estudos mostram que leitores assíduos ampliam o vocabulário, compreendem melhor diferentes áreas do conhecimento e desenvolvem maior capacidade de argumentação. Para as coordenadoras, investir em bibliotecas escolares ativas é, antes de tudo, garantir um direito de aprendizagem.

A partir do trecho ''Ali, alunos dos anos finais do ensino fundamental participam de rodas de leitura, clubes do livro e oficinas de escrita criativa'', julgue os itens abaixo:
I. O vocábulo ''Ali'' é um advérbio de lugar que retoma a ideia de espaço mencionada no período anterior: a biblioteca escolar.
II. Os termos ''rodas de leitura'', ''clubes do livro'' e ''oficinas de escrita criativa'' completam o verbo ''participam'' como objetos diretos.
III. As vírgulas entre ''leitura'', ''livro'' e ''criativa'' isolam um aposto explicativo.
Marque a opção CORRETA:', '["Somente o item I está correto.","Somente o item II está correto.","Somente o item III está correto.","Todos os itens estão corretos.","Todos os itens estão incorretos."]'::jsonb, 0, 'Somente o item I está correto: ''Ali'' retoma o espaço da biblioteca escolar transformada em ponto de encontro. Os termos coordenados são objetos indiretos (participar DE algo), e as vírgulas separam itens de uma enumeração.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptl57', 'pt-leitura', 'Médio', 'Leia o texto que segue e responda às questões de 01 a 10.

Biblioteca escolar: a leitura que Transforma a sala de aula

Em muitas escolas públicas, a biblioteca ainda é vista como um espaço secundário, quase sempre fechado ou utilizado apenas para guardar livros. Essa realidade, no entanto, vem mudando em unidades que transformaram o ambiente em ponto de encontro da comunidade escolar. Ali, alunos dos anos finais do ensino fundamental participam de rodas de leitura, clubes do livro e oficinas de escrita criativa.

Coordenadoras desses projetos afirmam que o incentivo à leitura não depende apenas da quantidade de títulos disponíveis. O exemplo dos professores, o acesso livre às prateleiras e a possibilidade de escolher o que ler são fatores decisivos para formar leitores autônomos. Quando a criança percebe que sua opinião sobre um livro é valorizada, passa a enxergar a leitura como atividade prazerosa, e não como obrigação. É possível, assim, tornar a experiência de ler algo fácil e coletivo.

Os benefícios, porém, não se limitam ao desempenho em língua portuguesa. Estudos mostram que leitores assíduos ampliam o vocabulário, compreendem melhor diferentes áreas do conhecimento e desenvolvem maior capacidade de argumentação. Para as coordenadoras, investir em bibliotecas escolares ativas é, antes de tudo, garantir um direito de aprendizagem.

A partir do trecho ''Quando a criança percebe que sua opinião sobre um livro é valorizada, passa a enxergar a leitura como atividade prazerosa, e não como obrigação'', julgue os itens abaixo:
I. Em ''passa a enxergar'', o ''a'' é preposição e não recebe acento grave por anteceder verbo no infinitivo.
II. O conectivo ''Quando'' introduz oração subordinada adverbial temporal.
III. Em ''e não como obrigação'', o termo ''obrigação'' contrapõe-se a ''atividade prazerosa''.
Marque a opção CORRETA:', '["Somente o item I está correto.","Somente o item II está correto.","Somente o item III está correto.","Todos os itens estão corretos.","Todos os itens estão incorretos."]'::jsonb, 3, 'Os três itens estão corretos: não há crase antes de infinitivo; ''Quando'' introduz oração adverbial temporal; e a estrutura ''e não como obrigação'' contrapõe ''obrigação'' a ''atividade prazerosa''.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptl58', 'pt-leitura', 'Difícil', 'Leia o texto que segue e responda às questões de 01 a 10.

Biblioteca escolar: a leitura que Transforma a sala de aula

Em muitas escolas públicas, a biblioteca ainda é vista como um espaço secundário, quase sempre fechado ou utilizado apenas para guardar livros. Essa realidade, no entanto, vem mudando em unidades que transformaram o ambiente em ponto de encontro da comunidade escolar. Ali, alunos dos anos finais do ensino fundamental participam de rodas de leitura, clubes do livro e oficinas de escrita criativa.

Coordenadoras desses projetos afirmam que o incentivo à leitura não depende apenas da quantidade de títulos disponíveis. O exemplo dos professores, o acesso livre às prateleiras e a possibilidade de escolher o que ler são fatores decisivos para formar leitores autônomos. Quando a criança percebe que sua opinião sobre um livro é valorizada, passa a enxergar a leitura como atividade prazerosa, e não como obrigação. É possível, assim, tornar a experiência de ler algo fácil e coletivo.

Os benefícios, porém, não se limitam ao desempenho em língua portuguesa. Estudos mostram que leitores assíduos ampliam o vocabulário, compreendem melhor diferentes áreas do conhecimento e desenvolvem maior capacidade de argumentação. Para as coordenadoras, investir em bibliotecas escolares ativas é, antes de tudo, garantir um direito de aprendizagem.

A partir do trecho ''Coordenadoras desses projetos afirmam que o incentivo à leitura não depende apenas da quantidade de títulos disponíveis'', julgue os itens abaixo:
I. Em ''incentivo à leitura'', o acento grave é facultativo.
II. A forma verbal ''depende'' tem como sujeito ''Coordenadoras desses projetos''.
III. A oração introduzida por ''que'' em ''afirmam que o incentivo...'' é subordinada adverbial conformativa.
Marque a opção CORRETA:', '["Somente o item I está correto.","Somente o item II está correto.","Somente o item III está correto.","Todos os itens estão corretos.","Todos os itens estão incorretos."]'::jsonb, 4, 'Todos os itens estão incorretos. Em ''incentivo à leitura'', o acento grave é obrigatório (preposição ''a'' regida por ''incentivo'' + artigo ''a'' de ''leitura''); o sujeito de ''depende'' é ''o incentivo à leitura'' (e o de ''afirmam'' é ''Coordenadoras desses projetos''); a oração introduzida por ''que'' é subordinada substantiva objetiva direta.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptl59', 'pt-leitura', 'Fácil', 'Leia o texto que segue e responda às questões de 01 a 10.

Biblioteca escolar: a leitura que Transforma a sala de aula

Em muitas escolas públicas, a biblioteca ainda é vista como um espaço secundário, quase sempre fechado ou utilizado apenas para guardar livros. Essa realidade, no entanto, vem mudando em unidades que transformaram o ambiente em ponto de encontro da comunidade escolar. Ali, alunos dos anos finais do ensino fundamental participam de rodas de leitura, clubes do livro e oficinas de escrita criativa.

Coordenadoras desses projetos afirmam que o incentivo à leitura não depende apenas da quantidade de títulos disponíveis. O exemplo dos professores, o acesso livre às prateleiras e a possibilidade de escolher o que ler são fatores decisivos para formar leitores autônomos. Quando a criança percebe que sua opinião sobre um livro é valorizada, passa a enxergar a leitura como atividade prazerosa, e não como obrigação. É possível, assim, tornar a experiência de ler algo fácil e coletivo.

Os benefícios, porém, não se limitam ao desempenho em língua portuguesa. Estudos mostram que leitores assíduos ampliam o vocabulário, compreendem melhor diferentes áreas do conhecimento e desenvolvem maior capacidade de argumentação. Para as coordenadoras, investir em bibliotecas escolares ativas é, antes de tudo, garantir um direito de aprendizagem.

No trecho ''Os benefícios, porém, não se limitam ao desempenho em língua portuguesa'', o conectivo ''porém'' introduz, em relação ao parágrafo anterior, uma ideia de:', '["explicação.","oposição com ampliação do que foi dito.","causa.","finalidade.","condição."]'::jsonb, 1, '''Porém'' marca oposição/contraste: os benefícios vão além do desempenho em língua portuguesa, ampliando o que foi afirmado antes sobre a leitura prazerosa. Não expressa causa, finalidade nem condição.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptl60', 'pt-leitura', 'Médio', 'Leia o texto que segue e responda às questões de 01 a 10.

Biblioteca escolar: a leitura que Transforma a sala de aula

Em muitas escolas públicas, a biblioteca ainda é vista como um espaço secundário, quase sempre fechado ou utilizado apenas para guardar livros. Essa realidade, no entanto, vem mudando em unidades que transformaram o ambiente em ponto de encontro da comunidade escolar. Ali, alunos dos anos finais do ensino fundamental participam de rodas de leitura, clubes do livro e oficinas de escrita criativa.

Coordenadoras desses projetos afirmam que o incentivo à leitura não depende apenas da quantidade de títulos disponíveis. O exemplo dos professores, o acesso livre às prateleiras e a possibilidade de escolher o que ler são fatores decisivos para formar leitores autônomos. Quando a criança percebe que sua opinião sobre um livro é valorizada, passa a enxergar a leitura como atividade prazerosa, e não como obrigação. É possível, assim, tornar a experiência de ler algo fácil e coletivo.

Os benefícios, porém, não se limitam ao desempenho em língua portuguesa. Estudos mostram que leitores assíduos ampliam o vocabulário, compreendem melhor diferentes áreas do conhecimento e desenvolvem maior capacidade de argumentação. Para as coordenadoras, investir em bibliotecas escolares ativas é, antes de tudo, garantir um direito de aprendizagem.

No trecho ''Estudos mostram que leitores assíduos ampliam o vocabulário, compreendem melhor diferentes áreas do conhecimento e desenvolvem maior capacidade de argumentação'', os verbos ''ampliam'', ''compreendem'' e ''desenvolvem'' têm como sujeito:', '["Estudos.","leitores assíduos.","diferentes áreas do conhecimento.","as coordenadoras dos projetos.","os professores."]'::jsonb, 1, 'Os três verbos estão coordenados e têm o mesmo sujeito: ''leitores assíduos'' (aqueles que ampliam o vocabulário, compreendem melhor as áreas do conhecimento e desenvolvem a capacidade de argumentação). ''Estudos'' é sujeito apenas de ''mostram''.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptl61', 'pt-leitura', 'Médio', 'Leia o texto que segue e responda às questões de 01 a 10.

inteligência artificial no serviço público: limites e cuidados no uso de algoritmos

Nos últimos anos, prefeituras de diferentes regiões passaram a adotar sistemas de inteligência artificial para agilizar atendimentos, analisar pedidos de licença e identificar áreas com maior risco de enchentes. A promessa, segundo empresas do setor, é reduzir filas e tornar as decisões mais rápidas e precisas. Especialistas, contudo, alertam que a adoção dessas ferramentas exige regras claras e transparência.

Um dos principais riscos é a chamada ''caixa-preta'' dos algoritmos: em muitos casos, não é possível saber exatamente quais critérios levaram o sistema a aprovar ou negar um pedido. Quando decisões afetam direitos dos cidadãos, essa opacidade torna-se especialmente preocupante. Para os especialistas, não é fácil garantir que os modelos sejam auditáveis; por isso, pesquisadores recomendam que os órgãos públicos mantenham a possibilidade de revisão humana e divulguem os dados utilizados no treinamento.

A tecnologia, bem aplicada, pode ampliar a eficiência do Estado sem substituir o julgamento dos servidores. O caminho, portanto, não é recusar a inovação, mas submetê-la a controles democráticos. Afinal, uma decisão automatizada continua sendo uma decisão pública — e, como tal, deve poder ser explicada e questionada.

No título do texto, há um desvio quanto:', '["ao uso de pontuação.","ao uso de letra maiúscula.","ao uso de letra minúscula.","ao uso da crase.","à concordância nominal."]'::jsonb, 2, 'O título inicia-se com ''inteligência'' em minúscula; a primeira palavra do título deve ser grafada com letra inicial maiúscula. Não há desvio de pontuação, crase ou concordância.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptl62', 'pt-leitura', 'Fácil', 'Leia o texto que segue e responda às questões de 01 a 10.

inteligência artificial no serviço público: limites e cuidados no uso de algoritmos

Nos últimos anos, prefeituras de diferentes regiões passaram a adotar sistemas de inteligência artificial para agilizar atendimentos, analisar pedidos de licença e identificar áreas com maior risco de enchentes. A promessa, segundo empresas do setor, é reduzir filas e tornar as decisões mais rápidas e precisas. Especialistas, contudo, alertam que a adoção dessas ferramentas exige regras claras e transparência.

Um dos principais riscos é a chamada ''caixa-preta'' dos algoritmos: em muitos casos, não é possível saber exatamente quais critérios levaram o sistema a aprovar ou negar um pedido. Quando decisões afetam direitos dos cidadãos, essa opacidade torna-se especialmente preocupante. Para os especialistas, não é fácil garantir que os modelos sejam auditáveis; por isso, pesquisadores recomendam que os órgãos públicos mantenham a possibilidade de revisão humana e divulguem os dados utilizados no treinamento.

A tecnologia, bem aplicada, pode ampliar a eficiência do Estado sem substituir o julgamento dos servidores. O caminho, portanto, não é recusar a inovação, mas submetê-la a controles democráticos. Afinal, uma decisão automatizada continua sendo uma decisão pública — e, como tal, deve poder ser explicada e questionada.

O assunto principal do texto é:', '["a adoção de inteligência artificial pelo setor privado.","a substituição dos servidores públicos por algoritmos.","os benefícios e os cuidados necessários no uso da inteligência artificial no serviço público.","o aumento das enchentes nas cidades brasileiras.","a proibição do uso de dados no treinamento de modelos."]'::jsonb, 2, 'O texto apresenta promessas da inteligência artificial na gestão pública, mas enfatiza os riscos da opacidade dos algoritmos e a necessidade de transparência, revisão humana e controles democráticos. As demais alternativas não expressam a ideia central.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptl63', 'pt-leitura', 'Médio', 'Leia o texto que segue e responda às questões de 01 a 10.

inteligência artificial no serviço público: limites e cuidados no uso de algoritmos

Nos últimos anos, prefeituras de diferentes regiões passaram a adotar sistemas de inteligência artificial para agilizar atendimentos, analisar pedidos de licença e identificar áreas com maior risco de enchentes. A promessa, segundo empresas do setor, é reduzir filas e tornar as decisões mais rápidas e precisas. Especialistas, contudo, alertam que a adoção dessas ferramentas exige regras claras e transparência.

Um dos principais riscos é a chamada ''caixa-preta'' dos algoritmos: em muitos casos, não é possível saber exatamente quais critérios levaram o sistema a aprovar ou negar um pedido. Quando decisões afetam direitos dos cidadãos, essa opacidade torna-se especialmente preocupante. Para os especialistas, não é fácil garantir que os modelos sejam auditáveis; por isso, pesquisadores recomendam que os órgãos públicos mantenham a possibilidade de revisão humana e divulguem os dados utilizados no treinamento.

A tecnologia, bem aplicada, pode ampliar a eficiência do Estado sem substituir o julgamento dos servidores. O caminho, portanto, não é recusar a inovação, mas submetê-la a controles democráticos. Afinal, uma decisão automatizada continua sendo uma decisão pública — e, como tal, deve poder ser explicada e questionada.

Levando-se em conta o trecho ''Nos últimos anos, prefeituras de diferentes regiões passaram a adotar sistemas de inteligência artificial para agilizar atendimentos, analisar pedidos de licença e identificar áreas com maior risco de enchentes'', julgue os itens abaixo:
I. A forma verbal ''passaram'' concorda em número e pessoa com o sujeito ''prefeituras de diferentes regiões''.
II. Em ''para agilizar atendimentos'', a preposição ''para'' introduz uma ideia de finalidade, equivalendo a ''a fim de''.
III. A expressão ''de diferentes regiões'' especifica quais prefeituras adotaram os sistemas, funcionando como adjunto adnominal.
Marque a opção CORRETA:', '["Somente o item I está correto.","Somente o item II está correto.","Somente o item III está correto.","Todos os itens estão corretos.","Todos os itens estão incorretos."]'::jsonb, 3, 'Os três itens estão corretos: ''prefeituras de diferentes regiões'' é o sujeito de ''passaram''; ''para agilizar'' expressa finalidade; e ''de diferentes regiões'' é locução adjetiva que especifica ''prefeituras'' (adjunto adnominal).')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptl64', 'pt-leitura', 'Médio', 'Leia o texto que segue e responda às questões de 01 a 10.

inteligência artificial no serviço público: limites e cuidados no uso de algoritmos

Nos últimos anos, prefeituras de diferentes regiões passaram a adotar sistemas de inteligência artificial para agilizar atendimentos, analisar pedidos de licença e identificar áreas com maior risco de enchentes. A promessa, segundo empresas do setor, é reduzir filas e tornar as decisões mais rápidas e precisas. Especialistas, contudo, alertam que a adoção dessas ferramentas exige regras claras e transparência.

Um dos principais riscos é a chamada ''caixa-preta'' dos algoritmos: em muitos casos, não é possível saber exatamente quais critérios levaram o sistema a aprovar ou negar um pedido. Quando decisões afetam direitos dos cidadãos, essa opacidade torna-se especialmente preocupante. Para os especialistas, não é fácil garantir que os modelos sejam auditáveis; por isso, pesquisadores recomendam que os órgãos públicos mantenham a possibilidade de revisão humana e divulguem os dados utilizados no treinamento.

A tecnologia, bem aplicada, pode ampliar a eficiência do Estado sem substituir o julgamento dos servidores. O caminho, portanto, não é recusar a inovação, mas submetê-la a controles democráticos. Afinal, uma decisão automatizada continua sendo uma decisão pública — e, como tal, deve poder ser explicada e questionada.

No trecho ''Especialistas, contudo, alertam que a adoção dessas ferramentas exige regras claras e transparência'', as vírgulas que isolam ''contudo'' têm função de:', '["isolar vocativo.","isolar conectivo adversativo deslocado.","enumerar itens.","isolar aposto explicativo.","separar orações subordinadas."]'::jsonb, 1, '''Contudo'' é conectivo adversativo deslocado no interior da oração; as vírgulas isolam esse conectivo. Não há vocativo, aposto nem enumeração.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptl65', 'pt-leitura', 'Médio', 'Leia o texto que segue e responda às questões de 01 a 10.

inteligência artificial no serviço público: limites e cuidados no uso de algoritmos

Nos últimos anos, prefeituras de diferentes regiões passaram a adotar sistemas de inteligência artificial para agilizar atendimentos, analisar pedidos de licença e identificar áreas com maior risco de enchentes. A promessa, segundo empresas do setor, é reduzir filas e tornar as decisões mais rápidas e precisas. Especialistas, contudo, alertam que a adoção dessas ferramentas exige regras claras e transparência.

Um dos principais riscos é a chamada ''caixa-preta'' dos algoritmos: em muitos casos, não é possível saber exatamente quais critérios levaram o sistema a aprovar ou negar um pedido. Quando decisões afetam direitos dos cidadãos, essa opacidade torna-se especialmente preocupante. Para os especialistas, não é fácil garantir que os modelos sejam auditáveis; por isso, pesquisadores recomendam que os órgãos públicos mantenham a possibilidade de revisão humana e divulguem os dados utilizados no treinamento.

A tecnologia, bem aplicada, pode ampliar a eficiência do Estado sem substituir o julgamento dos servidores. O caminho, portanto, não é recusar a inovação, mas submetê-la a controles democráticos. Afinal, uma decisão automatizada continua sendo uma decisão pública — e, como tal, deve poder ser explicada e questionada.

A única palavra abaixo que é acentuada exatamente pela mesma regra de ''possível'' é:', '["últimos","fácil","regiões","transparência","públicos"]'::jsonb, 1, '''possível'' e ''fácil'' são paroxítonas terminadas em L. ''últimos'' e ''públicos'' são proparoxítonas; ''regiões'' é oxítona terminada em ões; ''transparência'' é paroxítona terminada em ditongo.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptl66', 'pt-leitura', 'Difícil', 'Leia o texto que segue e responda às questões de 01 a 10.

inteligência artificial no serviço público: limites e cuidados no uso de algoritmos

Nos últimos anos, prefeituras de diferentes regiões passaram a adotar sistemas de inteligência artificial para agilizar atendimentos, analisar pedidos de licença e identificar áreas com maior risco de enchentes. A promessa, segundo empresas do setor, é reduzir filas e tornar as decisões mais rápidas e precisas. Especialistas, contudo, alertam que a adoção dessas ferramentas exige regras claras e transparência.

Um dos principais riscos é a chamada ''caixa-preta'' dos algoritmos: em muitos casos, não é possível saber exatamente quais critérios levaram o sistema a aprovar ou negar um pedido. Quando decisões afetam direitos dos cidadãos, essa opacidade torna-se especialmente preocupante. Para os especialistas, não é fácil garantir que os modelos sejam auditáveis; por isso, pesquisadores recomendam que os órgãos públicos mantenham a possibilidade de revisão humana e divulguem os dados utilizados no treinamento.

A tecnologia, bem aplicada, pode ampliar a eficiência do Estado sem substituir o julgamento dos servidores. O caminho, portanto, não é recusar a inovação, mas submetê-la a controles democráticos. Afinal, uma decisão automatizada continua sendo uma decisão pública — e, como tal, deve poder ser explicada e questionada.

A partir do trecho ''Quando decisões afetam direitos dos cidadãos, essa opacidade torna-se especialmente preocupante'', julgue os itens abaixo:
I. A forma verbal ''afetam'' está no singular, concordando com ''direitos''.
II. Em ''torna-se'', o pronome está em posição proclítica, atraído pela palavra ''opacidade''.
III. O vocábulo ''especialmente'' modifica o adjetivo ''preocupante'', intensificando seu valor.
Marque a opção CORRETA:', '["Somente o item I está correto.","Somente o item II está correto.","Somente o item III está correto.","Todos os itens estão corretos.","Todos os itens estão incorretos."]'::jsonb, 2, 'Somente o item III está correto: ''especialmente'' é advérbio de intensidade que modifica ''preocupante''. ''Afetam'' está no plural, concordando com ''decisões''; e o pronome de ''torna-se'' está em posição enclítica, pois não há palavra atrativa antes do verbo.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptl67', 'pt-leitura', 'Difícil', 'Leia o texto que segue e responda às questões de 01 a 10.

inteligência artificial no serviço público: limites e cuidados no uso de algoritmos

Nos últimos anos, prefeituras de diferentes regiões passaram a adotar sistemas de inteligência artificial para agilizar atendimentos, analisar pedidos de licença e identificar áreas com maior risco de enchentes. A promessa, segundo empresas do setor, é reduzir filas e tornar as decisões mais rápidas e precisas. Especialistas, contudo, alertam que a adoção dessas ferramentas exige regras claras e transparência.

Um dos principais riscos é a chamada ''caixa-preta'' dos algoritmos: em muitos casos, não é possível saber exatamente quais critérios levaram o sistema a aprovar ou negar um pedido. Quando decisões afetam direitos dos cidadãos, essa opacidade torna-se especialmente preocupante. Para os especialistas, não é fácil garantir que os modelos sejam auditáveis; por isso, pesquisadores recomendam que os órgãos públicos mantenham a possibilidade de revisão humana e divulguem os dados utilizados no treinamento.

A tecnologia, bem aplicada, pode ampliar a eficiência do Estado sem substituir o julgamento dos servidores. O caminho, portanto, não é recusar a inovação, mas submetê-la a controles democráticos. Afinal, uma decisão automatizada continua sendo uma decisão pública — e, como tal, deve poder ser explicada e questionada.

A partir do trecho ''Para os especialistas, não é fácil garantir que os modelos sejam auditáveis; por isso, pesquisadores recomendam que os órgãos públicos mantenham a possibilidade de revisão humana e divulguem os dados utilizados no treinamento'', julgue os itens abaixo:
I. O conectivo ''por isso'' introduz uma causa do que foi afirmado no período anterior.
II. As formas verbais ''mantenham'' e ''divulguem'' estão no presente do subjuntivo e concordam com o sujeito ''os órgãos públicos''.
III. Em ''dados utilizados no treinamento'', o particípio ''utilizados'' deveria ficar no singular para concordar com ''treinamento''.
Marque a opção CORRETA:', '["Somente o item I está correto.","Somente o item II está correto.","Somente o item III está correto.","Todos os itens estão corretos.","Todos os itens estão incorretos."]'::jsonb, 1, 'Somente o item II está correto: ''mantenham'' e ''divulguem'' estão no presente do subjuntivo, concordando com ''os órgãos públicos''. ''Por isso'' introduz uma consequência, e ''utilizados'' concorda com ''dados'' (masculino plural).')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptl68', 'pt-leitura', 'Médio', 'Leia o texto que segue e responda às questões de 01 a 10.

inteligência artificial no serviço público: limites e cuidados no uso de algoritmos

Nos últimos anos, prefeituras de diferentes regiões passaram a adotar sistemas de inteligência artificial para agilizar atendimentos, analisar pedidos de licença e identificar áreas com maior risco de enchentes. A promessa, segundo empresas do setor, é reduzir filas e tornar as decisões mais rápidas e precisas. Especialistas, contudo, alertam que a adoção dessas ferramentas exige regras claras e transparência.

Um dos principais riscos é a chamada ''caixa-preta'' dos algoritmos: em muitos casos, não é possível saber exatamente quais critérios levaram o sistema a aprovar ou negar um pedido. Quando decisões afetam direitos dos cidadãos, essa opacidade torna-se especialmente preocupante. Para os especialistas, não é fácil garantir que os modelos sejam auditáveis; por isso, pesquisadores recomendam que os órgãos públicos mantenham a possibilidade de revisão humana e divulguem os dados utilizados no treinamento.

A tecnologia, bem aplicada, pode ampliar a eficiência do Estado sem substituir o julgamento dos servidores. O caminho, portanto, não é recusar a inovação, mas submetê-la a controles democráticos. Afinal, uma decisão automatizada continua sendo uma decisão pública — e, como tal, deve poder ser explicada e questionada.

A partir do trecho ''O caminho, portanto, não é recusar a inovação, mas submetê-la a controles democráticos'', julgue os itens abaixo:
I. Em ''submetê-la'', o pronome ''la'' retoma ''a inovação''.
II. O conectivo ''mas'' liga termos que se opõem, indicando que o caminho proposto não é recusar a inovação, e sim submetê-la a controles.
III. As vírgulas em ''O caminho, portanto, não é...'' isolam um conectivo conclusivo deslocado.
Marque a opção CORRETA:', '["Somente o item I está correto.","Somente o item II está correto.","Somente o item III está correto.","Todos os itens estão corretos.","Todos os itens estão incorretos."]'::jsonb, 3, 'Os três itens estão corretos: o pronome ''la'' retoma ''a inovação''; ''mas'' contrapõe ''recusar a inovação'' a ''submetê-la a controles''; e ''portanto'' é conectivo conclusivo deslocado, isolado por vírgulas.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptl69', 'pt-leitura', 'Médio', 'Leia o texto que segue e responda às questões de 01 a 10.

inteligência artificial no serviço público: limites e cuidados no uso de algoritmos

Nos últimos anos, prefeituras de diferentes regiões passaram a adotar sistemas de inteligência artificial para agilizar atendimentos, analisar pedidos de licença e identificar áreas com maior risco de enchentes. A promessa, segundo empresas do setor, é reduzir filas e tornar as decisões mais rápidas e precisas. Especialistas, contudo, alertam que a adoção dessas ferramentas exige regras claras e transparência.

Um dos principais riscos é a chamada ''caixa-preta'' dos algoritmos: em muitos casos, não é possível saber exatamente quais critérios levaram o sistema a aprovar ou negar um pedido. Quando decisões afetam direitos dos cidadãos, essa opacidade torna-se especialmente preocupante. Para os especialistas, não é fácil garantir que os modelos sejam auditáveis; por isso, pesquisadores recomendam que os órgãos públicos mantenham a possibilidade de revisão humana e divulguem os dados utilizados no treinamento.

A tecnologia, bem aplicada, pode ampliar a eficiência do Estado sem substituir o julgamento dos servidores. O caminho, portanto, não é recusar a inovação, mas submetê-la a controles democráticos. Afinal, uma decisão automatizada continua sendo uma decisão pública — e, como tal, deve poder ser explicada e questionada.

No trecho ''Afinal, uma decisão automatizada continua sendo uma decisão pública — e, como tal, deve poder ser explicada e questionada'', a expressão ''como tal'' retoma:', '["a ideia de decisão pública.","a ideia de inovação tecnológica.","a revisão humana.","a opacidade dos algoritmos.","a eficiência do Estado."]'::jsonb, 0, 'A expressão ''como tal'' retoma ''uma decisão pública'': por ser uma decisão pública, deve poder ser explicada e questionada. As demais expressões não correspondem ao referente retomado.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptl70', 'pt-leitura', 'Médio', 'Leia o texto que segue e responda às questões de 01 a 10.

inteligência artificial no serviço público: limites e cuidados no uso de algoritmos

Nos últimos anos, prefeituras de diferentes regiões passaram a adotar sistemas de inteligência artificial para agilizar atendimentos, analisar pedidos de licença e identificar áreas com maior risco de enchentes. A promessa, segundo empresas do setor, é reduzir filas e tornar as decisões mais rápidas e precisas. Especialistas, contudo, alertam que a adoção dessas ferramentas exige regras claras e transparência.

Um dos principais riscos é a chamada ''caixa-preta'' dos algoritmos: em muitos casos, não é possível saber exatamente quais critérios levaram o sistema a aprovar ou negar um pedido. Quando decisões afetam direitos dos cidadãos, essa opacidade torna-se especialmente preocupante. Para os especialistas, não é fácil garantir que os modelos sejam auditáveis; por isso, pesquisadores recomendam que os órgãos públicos mantenham a possibilidade de revisão humana e divulguem os dados utilizados no treinamento.

A tecnologia, bem aplicada, pode ampliar a eficiência do Estado sem substituir o julgamento dos servidores. O caminho, portanto, não é recusar a inovação, mas submetê-la a controles democráticos. Afinal, uma decisão automatizada continua sendo uma decisão pública — e, como tal, deve poder ser explicada e questionada.

No trecho ''Um dos principais riscos é a chamada caixa-preta dos algoritmos'', a expressão ''caixa-preta'' é empregada para:', '["indicar um equipamento de segurança física dos servidores.","criticar a falta de transparência sobre os critérios usados pelos sistemas.","elogiar a eficiência dos órgãos públicos.","designar os dados usados no treinamento dos modelos.","explicar como os algoritmos são programados."]'::jsonb, 1, 'No texto, ''caixa-preta'' é metáfora para a opacidade dos sistemas: não se sabe exatamente quais critérios levaram o algoritmo a aprovar ou negar um pedido. A expressão critica, portanto, a falta de transparência, e não um equipamento físico.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('hw46', 'hardware', 'Médio', 'Sobre a memória cache em processadores, assinale a opção CORRETA:', '["É uma memória volátil, de acesso mais lento que a RAM, que armazena todos os dados do disco rígido.","É uma memória não volátil que mantém os dados quando o computador é desligado.","Substitui a RAM quando o computador é ligado, armazenando o sistema operacional.","É uma memória volátil de alta velocidade, geralmente de menor capacidade que a RAM, que armazena os dados e instruções mais acessados pelo processador.","É responsável por converter a corrente alternada em corrente contínua para os componentes."]'::jsonb, 3, 'A memória cache é volátil, muito rápida (feita com tecnologia SRAM) e tem capacidade menor que a RAM; fica entre o processador e a RAM, guardando os dados e instruções usados com mais frequência. Não é não volátil, não substitui a RAM nem converte corrente.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('hw47', 'hardware', 'Fácil', 'A opção que descreve CORRETAMENTE a diferença entre SSD e HD é:', '["O SSD utiliza discos magnéticos giratórios, enquanto o HD usa memória flash.","O SSD usa memória flash, sem partes móveis, e oferece maior velocidade de leitura e gravação; o HD usa discos magnéticos giratórios.","Ambos usam memória flash, mas o HD possui maior capacidade e é sempre mais rápido.","O HD é volátil e perde os dados quando o computador é desligado, ao contrário do SSD.","O SSD é um dispositivo apenas de leitura, enquanto o HD permite gravação."]'::jsonb, 1, 'O SSD (Solid State Drive) usa memória flash, sem partes móveis, sendo mais rápido e resistente a impactos. O HD (disco rígido) usa pratos magnéticos giratórios e cabeças de leitura/gravação. Ambos são não voláteis e permitem leitura e gravação.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('hw48', 'hardware', 'Médio', 'Sobre a BIOS/UEFI de um computador, assinale a opção CORRETA:', '["A BIOS é um software aplicativo instalado no disco rígido que gerencia as contas de usuário.","A UEFI só funciona em computadores que não possuem memória RAM.","A BIOS/UEFI armazena os arquivos do usuário em memória volátil.","A UEFI é um protocolo de rede que substitui o IPv4.","A BIOS/UEFI é responsável por inicializar o hardware, executar o POST e iniciar o carregamento do sistema operacional."]'::jsonb, 4, 'BIOS/UEFI é o firmware de inicialização: testa e inicializa os componentes (POST), localiza o dispositivo de boot e transfere o controle ao carregador do sistema operacional. Não é aplicativo do sistema, protocolo de rede nem armazena os arquivos do usuário.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('hw49', 'hardware', 'Fácil', 'Sobre barramentos (buses) em computadores, marque a opção CORRETA:', '["Os barramentos são caminhos de comunicação que transportam dados, endereços e sinais de controle entre os componentes do computador.","O barramento PCI Express (PCIe) é utilizado exclusivamente para conectar cabos de rede.","O barramento de dados é unidirecional e transporta apenas endereços de memória.","O barramento ISA é o padrão atual para placas de vídeo de alto desempenho.","Os barramentos não influenciam no desempenho do computador."]'::jsonb, 0, 'Barramentos são vias de comunicação (dados, endereços e controle) entre CPU, memória e periféricos. O PCIe é um barramento serial de alta velocidade usado por placas de vídeo, SSDs, redes etc.; o ISA é antigo; e o barramento influencia diretamente o desempenho.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('hw50', 'hardware', 'Médio', 'Sobre dispositivos de entrada e saída, julgue os itens abaixo:
I. O teclado é um dispositivo de entrada, e o monitor é um dispositivo de saída.
II. O disco rígido pode ser considerado um dispositivo de armazenamento, pois permite gravar e ler dados.
III. Uma impressora multifuncional pode desempenhar funções de entrada (digitalização) e de saída (impressão).
Marque a opção CORRETA:', '["Somente o item I está correto.","Somente o item II está correto.","Somente o item III está correto.","Todos os itens estão corretos.","Todos os itens estão incorretos."]'::jsonb, 3, 'Os três itens estão corretos: teclado entra dados e monitor os exibe; o disco rígido grava e lê dados (armazenamento); e a multifuncional digitaliza (entrada) e imprime (saída).')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('so45', 'so', 'Fácil', 'No Linux, o comando que exibe as permissões, o proprietário e o tamanho dos arquivos de um diretório é:', '["chmod","ls -l","pwd","chown","df -h"]'::jsonb, 1, '''ls -l'' lista o conteúdo em formato longo, mostrando permissões, número de links, proprietário, grupo, tamanho e data. ''chmod'' altera permissões; ''chown'' altera proprietário; ''pwd'' mostra o diretório atual; ''df -h'' exibe o uso de espaço em disco.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('so46', 'so', 'Fácil', 'No Windows 10/11, o atalho de teclado que abre diretamente o Gerenciador de Tarefas é:', '["Ctrl+Alt+Del","Win+L","Ctrl+Shift+Esc","Alt+F4","Win+E"]'::jsonb, 2, 'Ctrl+Shift+Esc abre diretamente o Gerenciador de Tarefas. Ctrl+Alt+Del abre a tela de segurança com opções (bloquear, sair, gerenciar tarefas); Win+L bloqueia a sessão; Alt+F4 fecha a janela ativa; Win+E abre o Explorador de Arquivos.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('so47', 'so', 'Médio', 'Sobre sistemas de arquivos, julgue os itens abaixo:
I. O NTFS é o sistema de arquivos padrão de instalações modernas do Windows e oferece recursos como permissões de segurança e journaling.
II. O exFAT é indicado para dispositivos removíveis, como pendrives e cartões de memória, e suporta arquivos grandes.
III. O EXT4 é um sistema de arquivos nativo do Linux e suporta journaling.
Marque a opção CORRETA:', '["Somente o item I está correto.","Somente o item II está correto.","Somente o item III está correto.","Todos os itens estão corretos.","Todos os itens estão incorretos."]'::jsonb, 3, 'Os três itens estão corretos: NTFS é padrão no Windows moderno (permissões, journaling, criptografia); exFAT é voltado a mídias removíveis e arquivos grandes; EXT4 é nativo do Linux e tem journaling.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('so48', 'so', 'Médio', 'Em um sistema operacional, a função do escalonador (scheduler) de processos é:', '["armazenar permanentemente os arquivos do usuário no disco","decidir qual processo em estado de pronto deve ser executado pela CPU e por quanto tempo","traduzir endereços virtuais em endereços físicos de memória","gerenciar exclusivamente os dispositivos de entrada e saída","criptografar os processos em execução"]'::jsonb, 1, 'O escalonador escolhe entre os processos prontos qual utilizará a CPU e por quanto tempo (ex.: round-robin, prioridade). Tradução de endereços é função da MMU/gerência de memória; dispositivos são gerenciados pelo subsistema de E/S.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('so49', 'so', 'Fácil', 'No Linux, o comando sudo é utilizado para:', '["listar os diretórios do usuário","compactar arquivos no formato .zip","alterar o endereço IP da interface de rede","instalar drivers automaticamente","executar um comando com privilégios de superusuário (root), conforme a política de permissões"]'::jsonb, 4, 'O ''sudo'' (superuser do) permite que um usuário autorizado execute comandos como root (ou outro usuário), conforme as regras do arquivo /etc/sudoers. Não lista, não compacta, não altera IP nem instala drivers por si só.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('rd47', 'redes', 'Médio', 'A opção que descreve CORRETAMENTE a diferença entre os protocolos TCP e UDP é:', '["O TCP é um protocolo sem conexão e não confiável, enquanto o UDP é orientado a conexão e confiável.","Ambos são protocolos de camada de aplicação e não garantem entrega.","O TCP é orientado a conexão e implementa entrega confiável, com confirmação e retransmissão; o UDP é sem conexão, não garante entrega e é usado em aplicações sensíveis a atraso.","O UDP garante entrega e retransmissão de pacotes, enquanto o TCP não oferece essas funcionalidades.","O TCP é usado apenas para transmissão de vídeo em tempo real, e o UDP apenas para transferência de arquivos."]'::jsonb, 2, 'TCP e UDP são protocolos da camada de transporte. O TCP é orientado a conexão (three-way handshake), confiável (ACKs, retransmissão, ordenação); o UDP não estabelece conexão, não garante entrega/ordem e tem baixo overhead, sendo usado em streaming, VoIP, DNS e jogos.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('rd48', 'redes', 'Fácil', 'Sobre o endereçamento IPv4, assinale a opção CORRETA:', '["Um endereço IPv4 possui 128 bits, divididos em oito grupos hexadecimais.","Um endereço IPv4 possui 32 bits, representado por quatro octetos decimais separados por pontos.","Um endereço IPv4 possui 64 bits, pois é formado por oito octetos.","O endereço 192.168.1.1 é um endereço público, roteável diretamente na internet.","O IPv4 dispensa o uso de máscara de sub-rede em qualquer configuração."]'::jsonb, 1, 'IPv4 tem 32 bits (4 octetos de 8 bits, separados por pontos). 128 bits/hexadecimal é IPv6. 192.168.1.1 pertence à faixa privada 192.168.0.0/16. A máscara é necessária para separar rede e host.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('rd49', 'redes', 'Médio', 'Sobre o protocolo IPv6, marque a opção CORRETA:', '["Possui endereços de 64 bits, totalizando cerca de 4,3 bilhões de endereços.","É incompatível com o IPv4 em qualquer cenário, impedindo mecanismos de transição.","Não oferece suporte à autoconfiguração de endereços.","Foi projetado para substituir o protocolo HTTP no acesso a páginas web.","Possui endereços de 128 bits, representados em notação hexadecimal com oito grupos separados por dois pontos."]'::jsonb, 4, 'IPv6 tem 128 bits (8 grupos de 4 dígitos hexadecimais separados por '':''), com suporte a autoconfiguração (SLAAC) e mecanismos de transição/coexistência com IPv4 (pilha dupla, túneis, NAT64). 32 bits/4,3 bilhões é IPv4, e HTTP é da camada de aplicação.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('rd50', 'redes', 'Médio', 'A principal função de um roteador em uma rede de computadores é:', '["interligar dispositivos na mesma rede local, filtrando quadros pelo endereço MAC","ampliar o sinal Wi-Fi para áreas sem cobertura","converter sinais analógicos em digitais","fornecer energia elétrica aos computadores da rede","encaminhar pacotes entre diferentes redes, determinando a melhor rota com base em endereços IP"]'::jsonb, 4, 'O roteador atua na camada de rede (camada 3) e encaminha pacotes entre redes distintas, consultando tabelas de rotas com base no endereço IP. Filtrar quadros por MAC é função do switch (camada 2); ampliar Wi-Fi é do repetidor/access point.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('rd51', 'redes', 'Médio', 'Sobre o protocolo HTTP, assinale a opção CORRETA:', '["É um protocolo da camada de aplicação, sem estado (stateless), que utiliza métodos como GET e POST em requisições entre cliente e servidor.","É um protocolo de transporte confiável que garante a entrega de pacotes.","Criptografa nativamente todas as requisições, sendo idêntico ao HTTPS em segurança.","Utiliza exclusivamente UDP na comunicação entre cliente e servidor.","Foi substituído pelo SMTP no acesso a páginas web."]'::jsonb, 0, 'HTTP é da camada de aplicação e sem estado: cada requisição é tratada independentemente, usando métodos (GET, POST, PUT, DELETE etc.). Normalmente roda sobre TCP (HTTP/3 sobre QUIC/UDP). A segurança é fornecida pelo HTTPS com TLS/SSL; SMTP é para envio de e-mail.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('rd52', 'redes', 'Médio', 'Sobre equipamentos de rede, julgue os itens abaixo:
I. O switch encaminha quadros com base no endereço MAC, diferentemente do hub, que repete o sinal para todas as portas.
II. O roteador opera principalmente na camada 3 (camada de rede) do modelo OSI.
III. O firewall pode filtrar tráfego de rede conforme regras de segurança, embora não seja a única forma de proteção.
Marque a opção CORRETA:', '["Somente o item I está correto.","Somente o item II está correto.","Somente o item III está correto.","Todos os itens estão corretos.","Todos os itens estão incorretos."]'::jsonb, 3, 'Os três itens estão corretos: o switch é camada 2 e aprende MACs; o hub é físico e repete o sinal; o roteador encaminha por IP (camada 3); e o firewall aplica regras de filtragem, podendo integrar uma estratégia com antivírus, IPS, segregação etc.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ae46', 'escritorio', 'Fácil', 'No Microsoft Excel, a função SE(condição; valor_se_verdadeiro; valor_se_falso) é utilizada para:', '["somar automaticamente um intervalo de células.","substituir textos em uma planilha.","criptografar a planilha.","criar uma macro automaticamente.","realizar um teste lógico, retornando um valor se a condição for verdadeira e outro se for falsa."]'::jsonb, 4, 'A função SE avalia uma condição lógica e retorna o valor especificado para o caso verdadeiro ou para o falso. Somar intervalo é SOM; substituir textos é SUBSTITUIR/LOCALIZAR; macros e criptografia não são papel do SE.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ae47', 'escritorio', 'Médio', 'No Microsoft Excel, a referência $A$1 em uma fórmula indica:', '["uma referência absoluta, que não é alterada ao copiar a fórmula para outras células.","uma referência relativa, ajustada automaticamente ao copiar a fórmula.","um erro de sintaxe da fórmula.","um intervalo nomeado.","uma referência a outra pasta de trabalho."]'::jsonb, 0, 'O cifrão ($) fixa coluna e linha: $A$1 é referência absoluta (endereço fixo ao copiar/arrastar). A1 (sem cifrões) é relativa e se ajusta ao copiar; $A1 fixa a coluna e A$1 fixa a linha.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ae48', 'escritorio', 'Fácil', 'No Microsoft Word, o recurso que permite gerar cartas personalizadas para vários destinatários a partir de uma planilha é:', '["Controle de Alterações","Mala direta","Macro de formatação","Sumário automático","Comentários"]'::jsonb, 1, 'A Mala Direta combina um documento-modelo com uma fonte de dados (planilha, tabela, lista) para gerar cartas, etiquetas ou e-mails personalizados. Controle de Alterações registra revisões; Sumário automático gera índice; Comentários são anotações.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ae49', 'escritorio', 'Médio', 'Sobre recursos de planilhas eletrônicas, julgue os itens abaixo:
I. A função CONT.SE conta o número de células de um intervalo que atendem a um critério especificado.
II. A função SOMASE soma os valores de um intervalo que atendem a um critério.
III. A alça de preenchimento permite copiar e estender fórmulas e sequências para células adjacentes.
Marque a opção CORRETA:', '["Somente o item I está correto.","Somente o item II está correto.","Somente o item III está correto.","Todos os itens estão corretos.","Todos os itens estão incorretos."]'::jsonb, 3, 'Os três itens estão corretos: CONT.SE conta células conforme critério; SOMASE soma valores conforme critério; e a alça de preenchimento (canto inferior direito da célula selecionada) replica fórmulas e sequências por arraste ou duplo clique.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('in45', 'internet', 'Médio', 'Sobre os protocolos de e-mail, assinale a opção CORRETA:', '["O IMAP permite manter e sincronizar as mensagens no servidor, acessando-as de vários dispositivos; o POP3, em geral, baixa as mensagens para o dispositivo local.","O POP3 mantém as mensagens sincronizadas no servidor por padrão, sendo ideal para acesso em vários dispositivos; o IMAP baixa e apaga as mensagens.","O SMTP é utilizado para a leitura de mensagens recebidas.","O HTTP substituiu os protocolos de e-mail na internet.","IMAP e POP3 são protocolos de transferência de arquivos e não se aplicam a mensagens."]'::jsonb, 0, 'IMAP mantém as mensagens no servidor e sincroniza estados (lidas, pastas) entre dispositivos. POP3 tende a baixar as mensagens para o cliente local. SMTP serve ao envio/retransmissão de mensagens, não à leitura.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('in46', 'internet', 'Médio', 'Em relação ao HTTPS, assinale a opção CORRETA:', '["É mais rápido que o HTTP porque dispensa criptografia.","Dispensa certificados digitais para funcionar.","Funciona apenas com o protocolo HTTP/2.","Utiliza criptografia por meio do TLS/SSL, oferecendo confidencialidade e integridade na comunicação entre cliente e servidor.","É um protocolo de e-mail utilizado para envio de mensagens."]'::jsonb, 3, 'HTTPS é o HTTP sobre TLS/SSL: garante confidencialidade, integridade e autenticação do servidor por certificado digital. Funciona com HTTP/1.1, HTTP/2 e HTTP/3; não é protocolo de e-mail.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('in47', 'internet', 'Fácil', 'Sobre cookies no navegador, assinale a opção CORRETA:', '["São programas maliciosos instalados no computador.","Impedem o funcionamento do HTTPS como protocolo de segurança.","São utilizados exclusivamente para acelerar downloads.","Não podem ser bloqueados pelo navegador.","São pequenos arquivos/registros que armazenam informações de estado e preferências do usuário em um site."]'::jsonb, 4, 'Cookies são dados (nome, valor, domínio, validade) armazenados pelo navegador para manter estado/sessão, preferências e personalização. Não são malwares, não impedem HTTPS e podem ser bloqueados ou gerenciados nas configurações do navegador.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('in48', 'internet', 'Fácil', 'Sobre computação em nuvem, marque a opção CORRETA:', '["Exige que os dados sejam armazenados apenas localmente.","É o mesmo que intranet.","É a disponibilização de serviços de computação (armazenamento, processamento e aplicações) pela internet, podendo ser pública, privada ou híbrida.","Não oferece escalabilidade de recursos.","Só pode ser utilizada por órgãos públicos."]'::jsonb, 2, 'Computação em nuvem entrega recursos de TI sob demanda via internet (IaaS, PaaS, SaaS), com modelos público, privado e híbrido, e oferece elasticidade/escalabilidade. Intranet é a rede interna da organização; não há restrição a órgãos públicos.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sg45', 'seguranca', 'Fácil', 'A autenticação multifatorial (MFA) é caracterizada por:', '["utilizar apenas senha.","dispensar o uso de senhas em qualquer caso.","ser usada apenas em redes cabeadas.","combinar duas ou mais formas independentes de verificação de identidade, como algo que o usuário sabe, possui ou é.","garantir que o computador nunca seja infectado por malwares."]'::jsonb, 3, 'MFA combina fatores de categorias diferentes: conhecimento (senha/PIN), posse (token, celular, smartcard) e biometria (algo que o usuário é). Aumenta a segurança, mas não elimina senhas nem impede infecções por malware.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sg46', 'seguranca', 'Médio', 'Sobre a estratégia de backup 3-2-1, marque a opção CORRETA:', '["3 cópias dos dados, em 2 tipos de mídia diferentes, com 1 cópia fora do local (off-site).","3 backups diários, em 2 servidores, com 1 cópia criptografada.","3 usuários autorizados, 2 senhas e 1 administrador.","3 tipos de antivírus, 2 firewalls e 1 VPN.","3 cópias no mesmo computador, em pastas diferentes."]'::jsonb, 0, 'A regra 3-2-1 recomenda 3 cópias dos dados, em pelo menos 2 mídias/tipos diferentes, com 1 cópia off-site (fora do local), protegendo contra falhas de hardware, desastres e ataques como ransomware.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sg47', 'seguranca', 'Médio', 'Sobre funções de hash criptográfico, assinale a opção CORRETA:', '["São reversíveis e permitem recuperar a mensagem original.","São utilizados para criptografar arquivos grandes com chave simétrica.","São usados apenas em certificados digitais, nunca para verificar integridade.","Tornam desnecessário o uso de assinaturas digitais.","Geram um resumo de tamanho fixo que permite verificar a integridade dos dados, sendo inviável reverter o processo para obter a mensagem original."]'::jsonb, 4, 'Funções de hash (SHA-256, por exemplo) produzem uma saída de tamanho fixo, de mão única (não reversível), usada para integridade, armazenamento de senhas com salt e assinaturas digitais. Criptografia simétrica é outra operação; hash não substitui assinatura digital.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sg48', 'seguranca', 'Médio', 'Sobre malware e engenharia social, julgue os itens abaixo:
I. Um worm se propaga automaticamente pela rede, explorando vulnerabilidades, sem necessariamente depender de ação do usuário.
II. Phishing é uma técnica de engenharia social que busca induzir a vítima a fornecer dados sensíveis, muitas vezes por mensagens fraudulentas.
III. Um cavalo de Troia (trojan) aparenta ser um programa legítimo, mas executa ações maliciosas ocultas.
Marque a opção CORRETA:', '["Somente o item I está correto.","Somente o item II está correto.","Somente o item III está correto.","Todos os itens estão corretos.","Todos os itens estão incorretos."]'::jsonb, 3, 'Os três itens estão corretos: worms se replicam e se espalham por rede; phishing engana a vítima para obter dados sensíveis; trojans se disfarçam de softwares legítimos para executar ações maliciosas.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sg49', 'seguranca', 'Fácil', 'Em relação à LGPD (Lei nº 13.709/2018), assinale a opção CORRETA:', '["permite o tratamento de dados pessoais sem qualquer finalidade.","aplica-se apenas a dados de empresas privadas.","regula o tratamento de dados pessoais realizado por pessoas físicas e jurídicas de direito público e privado, com fundamentos como finalidade, adequação e segurança.","vedou totalmente o tratamento de dados pessoais no Brasil.","protege exclusivamente o número de CPF dos cidadãos."]'::jsonb, 2, 'A LGPD disciplina o tratamento de dados pessoais por pessoas físicas e jurídicas, de direito público e privado, com base em princípios e fundamentos (finalidade, adequação, necessidade, segurança, transparência etc.). Não proíbe o tratamento, mas o condiciona a bases legais, e abrange todo dado pessoal.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('bd48', 'bd-prog', 'Fácil', 'Em bancos de dados relacionais, a chave estrangeira (foreign key) tem como função principal:', '["identificar unicamente cada registro da tabela.","manter a integridade referencial entre tabelas relacionadas.","acelerar consultas com um índice.","criptografar os dados da tabela.","armazenar dados binários."]'::jsonb, 1, 'A chave estrangeira referencia a chave primária (ou única) de outra tabela (ou da mesma), garantindo integridade referencial: não permite referências a registros inexistentes. Identificar unicamente cada registro é papel da chave primária.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('bd49', 'bd-prog', 'Fácil', 'No modelo Entidade-Relacionamento (ER), o componente que representa a associação entre duas entidades é:', '["Atributo.","Domínio.","Registro.","Relacionamento.","Tabela virtual."]'::jsonb, 3, 'No modelo ER, entidades representam objetos/conceitos, atributos são propriedades das entidades e relacionamentos representam associações entre entidades. Domínio é o conjunto de valores válidos de um atributo.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('bd50', 'bd-prog', 'Médio', 'Em SQL, a cláusula que permite filtrar os grupos resultantes de um GROUP BY, aplicando condições como HAVING COUNT(*) > 5, é:', '["WHERE","ORDER BY","HAVING","DISTINCT","UNION"]'::jsonb, 2, 'WHERE filtra linhas antes do agrupamento; GROUP BY agrupa linhas; HAVING filtra grupos depois da agregação; ORDER BY ordena o resultado; DISTINCT elimina duplicadas; UNION combina conjuntos.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('bd51', 'bd-prog', 'Médio', 'Em programação orientada a objetos, permitir que uma subclasse sobrescreva (override) um método definido em sua superclasse, com comportamento específico, é uma manifestação de:', '["Encapsulamento.","Herança.","Polimorfismo.","Abstração.","Composição."]'::jsonb, 2, 'A sobrescrita de métodos (override) é uma forma de polimorfismo em tempo de execução: a mesma chamada pode executar comportamentos diferentes conforme o tipo real do objeto. Herança é o mecanismo de reutilização/derivação; encapsulamento protege o estado interno; abstração destaca o essencial.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('bd52', 'bd-prog', 'Fácil', 'Sobre uma lista encadeada (linked list), assinale a opção CORRETA:', '["Cada célula contém um valor (dado) e uma referência (ponteiro) para a próxima célula.","Os elementos são armazenados em posições contíguas de memória.","Ocupa sempre uma quantidade fixa de memória, independentemente do número de elementos.","Não permite inserção de elementos no meio da lista.","É a estrutura ideal para acesso aleatório rápido pelo índice, como em arrays."]'::jsonb, 0, 'Em uma lista encadeada, cada nó armazena o dado e o ponteiro para o próximo nó (ou anterior e próximo, em lista dupla). Os nós não ficam necessariamente contíguos, o uso de memória cresce com a lista e a inserção no meio é eficiente quando se tem a referência; acesso aleatório rápido é vantagem de arrays.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ia45', 'ia', 'Médio', 'Na avaliação de modelos de classificação de IA, as métricas de precisão (precision) e cobertura (recall) são usadas para:', '["medir apenas o consumo de energia do modelo.","avaliar o desempenho em classificação, considerando os acertos positivos e a cobertura dos casos positivos reais.","criptografar o modelo treinado.","definir a arquitetura da rede neural.","substituir o conjunto de testes."]'::jsonb, 1, 'Precisão = VP / (VP + FP): entre os positivos previstos, quantos são corretos. Recall = VP / (VP + FN): entre os positivos reais, quantos foram detectados. Ambas avaliam o desempenho em classificação, especialmente com classes desbalanceadas (ex.: fraude, doença).')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ia46', 'ia', 'Médio', 'Sobre o fenômeno de ''alucinação'' em modelos de linguagem (LLMs), assinale a opção CORRETA:', '["É quando o modelo desliga sozinho durante a inferência.","É quando o modelo sempre cita fontes verificadas antes de responder.","É um tipo de ataque de força bruta contra senhas.","É quando o modelo gera informações plausíveis, mas incorretas ou inventadas, sem base nos dados fornecidos.","Ocorre exclusivamente em modelos de visão computacional."]'::jsonb, 3, 'Alucinação é a geração de conteúdo aparentemente convincente, porém falso ou inventado (fatos, citações, referências), pois o modelo produz texto provável e não consulta uma base de verdade. Mitigações incluem RAG, verificação e revisão humana.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ia47', 'ia', 'Fácil', 'Sobre o aprendizado supervisionado, marque a opção CORRETA:', '["O modelo aprende a partir de dados de treinamento rotulados, com pares de entrada e saída esperada.","O modelo aprende sem qualquer dado de treinamento.","O modelo apenas agrupa dados sem rótulos por semelhança, como no aprendizado não supervisionado.","O modelo não precisa ser avaliado em dados novos.","É uma técnica exclusiva de redes neurais convolucionais."]'::jsonb, 0, 'No aprendizado supervisionado, o treinamento usa exemplos rotulados (entrada → saída esperada) para classificação ou regressão. Agrupar dados sem rótulos é aprendizado não supervisionado; a avaliação em dados de teste/validação é etapa essencial e não é exclusividade de CNN.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sp47', 'suporte', 'Médio', 'No contexto da ITIL, um incidente é definido como:', '["qualquer falha que cause ou possa causar interrupção não planejada de um serviço ou redução de sua qualidade.","uma solicitação padronizada de acesso ou informação.","uma mudança planejada na infraestrutura.","a causa raiz desconhecida de reclamações recorrentes.","um acordo de nível de serviço firmado com o cliente."]'::jsonb, 0, 'Incidente é qualquer interrupção não planejada ou redução de qualidade de um serviço de TI. Solicitação de serviço é pedido padrão (ex.: acesso); mudança é alteração planejada; causa raiz de incidentes recorrentes é objeto do gerenciamento de problemas; ANS é acordo de nível de serviço.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sp48', 'suporte', 'Médio', 'O processo de gerenciamento de problemas na ITIL tem como objetivo principal:', '["atender os chamados com rapidez, sem investigar causas.","instalar novos computadores nos usuários.","registrar mudanças na infraestrutura.","definir o catálogo de serviços da organização.","identificar e eliminar as causas raiz dos incidentes recorrentes, prevenindo sua reincidência."]'::jsonb, 4, 'Gerenciamento de problemas investiga a causa raiz (erro conhecido) dos incidentes recorrentes ou de alto impacto, propondo soluções definitivas ou mitigações para reduzir a probabilidade e o impacto de novos incidentes. Atendimento rápido é foco do gerenciamento de incidentes.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sp49', 'suporte', 'Fácil', 'Sobre boas práticas de atendimento (help desk), assinale a opção CORRETA:', '["O registro do chamado deve conter descrição, prioridade, responsável e histórico de atendimento, possibilitando rastreabilidade.","Chamados não precisam ser registrados, bastando a comunicação verbal.","A priorização dos chamados deve ser feita de forma aleatória.","O usuário nunca deve ser informado sobre o andamento do chamado.","Todos os chamados devem ter a mesma urgência, independentemente do impacto."]'::jsonb, 0, 'O registro completo do chamado (descrição, categoria, prioridade, responsável, histórico e solução) garante rastreabilidade, acompanhamento e melhoria contínua. A priorização deve considerar impacto e urgência, e o usuário deve ser mantido informado.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('mat1', 'matematica', 'Fácil', 'Sendo A = {1, 2, 3, 4} e B = {3, 4, 5, 6}, qual é o conjunto A ∩ B?', '["{1, 2}","{3, 4}","{1, 2, 5, 6}","{1, 2, 3, 4, 5, 6}","∅"]'::jsonb, 1, 'A interseção (∩) reúne apenas os elementos que pertencem aos dois conjuntos ao mesmo tempo. Os elementos comuns a A e B são 3 e 4, logo A ∩ B = {3, 4}.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('mat2', 'matematica', 'Médio', 'Em uma turma de 30 alunos, 18 gostam de Matemática, 12 gostam de Português e 6 gostam das duas disciplinas. Quantos alunos não gostam de nenhuma das duas?', '["0","3","6","8","10"]'::jsonb, 2, 'Pelo princípio da inclusão-exclusão, o total que gosta de pelo menos uma é 18 + 12 − 6 = 24. Logo, não gostam de nenhuma das duas: 30 − 24 = 6 alunos.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('mat3', 'matematica', 'Fácil', 'Qual é o mínimo múltiplo comum (MMC) entre 12 e 18?', '["6","18","36","54","72"]'::jsonb, 2, 'Fatorando: 12 = 2² · 3 e 18 = 2 · 3². O MMC toma os maiores expoentes de cada fator: 2² · 3² = 4 · 9 = 36.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('mat4', 'matematica', 'Fácil', 'Qual é o máximo divisor comum (MDC) entre 48 e 60?', '["6","12","24","48","60"]'::jsonb, 1, '48 = 2⁴ · 3 e 60 = 2² · 3 · 5. O MDC toma os fatores comuns com os menores expoentes: 2² · 3 = 4 · 3 = 12.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('mat5', 'matematica', 'Fácil', 'O resultado da expressão (-8) + (+5) - (-3) é:', '["-16","-6","0","6","16"]'::jsonb, 2, '(-8) + 5 = -3. Subtrair -3 equivale a somar 3: -3 + 3 = 0.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('mat6', 'matematica', 'Médio', 'Qual é o resultado da soma 2/3 + 1/4?', '["3/7","11/12","5/12","2/7","3/12"]'::jsonb, 1, 'O MMC dos denominadores (3 e 4) é 12. Assim, 2/3 = 8/12 e 1/4 = 3/12. Somando: 8/12 + 3/12 = 11/12.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('mat7', 'matematica', 'Fácil', 'O número decimal 0,25 corresponde, em fração irredutível, a:', '["25/10","1/2","1/4","2/5","1/25"]'::jsonb, 2, '0,25 = 25/100. Simplificando por 25, obtém-se 1/4.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('mat8', 'matematica', 'Fácil', 'Um produto custa R$ 200,00 e recebe um desconto de 15%. Qual é o valor final após o desconto?', '["R$ 150,00","R$ 160,00","R$ 170,00","R$ 180,00","R$ 185,00"]'::jsonb, 2, '15% de 200 = 0,15 · 200 = 30. O valor final é 200 − 30 = R$ 170,00.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('mat9', 'matematica', 'Fácil', 'Em uma prova com 40 questões, um candidato acertou 32. Qual foi o percentual de acertos?', '["70%","75%","80%","85%","90%"]'::jsonb, 2, 'Percentual = (32 / 40) · 100 = 0,8 · 100 = 80%.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('mat10', 'matematica', 'Médio', 'Um capital de R$ 1.000,00 foi aplicado a juros simples de 2% ao mês durante 3 meses. Qual é o valor dos juros?', '["R$ 20,00","R$ 40,00","R$ 60,00","R$ 80,00","R$ 106,00"]'::jsonb, 2, 'Juros simples: J = C · i · t = 1000 · 0,02 · 3 = R$ 60,00. O montante seria R$ 1.060,00.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('mat11', 'matematica', 'Fácil', 'Qual é o valor de x na equação 3x - 7 = 14?', '["3","5","7","9","21"]'::jsonb, 2, '3x − 7 = 14 → 3x = 21 → x = 21/3 = 7.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('mat12', 'matematica', 'Médio', 'No sistema de equações x + y = 10 e x - y = 4, qual é o valor de x?', '["3","4","6","7","10"]'::jsonb, 3, 'Somando as duas equações: (x + y) + (x − y) = 10 + 4 → 2x = 14 → x = 7. (E y = 3.)')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('mat13', 'matematica', 'Fácil', 'Se 5 máquinas iguais produzem 200 peças por hora, quantas peças 8 máquinas iguais produzem por hora?', '["280","300","320","340","400"]'::jsonb, 2, 'As grandezas são diretamente proporcionais: 200 / 5 = 40 peças por máquina. Em 8 máquinas: 8 · 40 = 320 peças.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('mat14', 'matematica', 'Fácil', 'A medida de 2,5 km corresponde a quantos metros?', '["25 m","250 m","2.500 m","25.000 m","250.000 m"]'::jsonb, 2, '1 km = 1.000 m. Logo, 2,5 km = 2,5 · 1.000 = 2.500 m.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('mat15', 'matematica', 'Fácil', 'Um retângulo tem 8 cm de comprimento e 5 cm de largura. Qual é o seu perímetro?', '["13 cm","26 cm","40 cm","80 cm","130 cm"]'::jsonb, 1, 'Perímetro do retângulo = 2 · (comprimento + largura) = 2 · (8 + 5) = 2 · 13 = 26 cm.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('mat16', 'matematica', 'Fácil', 'Qual é a área de um triângulo com base de 10 cm e altura de 6 cm?', '["16 cm²","30 cm²","60 cm²","80 cm²","120 cm²"]'::jsonb, 1, 'Área do triângulo = (base · altura) / 2 = (10 · 6) / 2 = 60 / 2 = 30 cm².')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('mat17', 'matematica', 'Fácil', 'Qual é o ângulo complementar de 35°?', '["35°","45°","55°","65°","145°"]'::jsonb, 2, 'Dois ângulos são complementares quando somam 90°. Logo, o complementar de 35° é 90° − 35° = 55°.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('mat18', 'matematica', 'Médio', 'Qual é o próximo termo da sequência 2, 6, 12, 20, 30, ...?', '["36","40","42","44","46"]'::jsonb, 2, 'As diferenças entre os termos são 4, 6, 8 e 10 (aumentam de 2 em 2). A próxima diferença será 12: 30 + 12 = 42.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('mat19', 'matematica', 'Fácil', 'Considere: ''Todos os técnicos de informática são servidores públicos. Carlos é técnico de informática.'' Dessas premissas conclui-se corretamente que:', '["Carlos não é servidor público.","Carlos é servidor público.","Todos os servidores públicos são técnicos de informática.","Carlos pode não ser técnico de informática.","Nenhum técnico de informática é servidor público."]'::jsonb, 1, 'Se todo o conjunto dos técnicos está contido no conjunto dos servidores públicos e Carlos pertence ao conjunto dos técnicos, então Carlos necessariamente é servidor público.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('mat20', 'matematica', 'Fácil', 'Qual é o volume de um cubo com aresta de 4 cm?', '["12 cm³","16 cm³","48 cm³","64 cm³","96 cm³"]'::jsonb, 3, 'Volume do cubo = aresta³ = 4³ = 4 · 4 · 4 = 64 cm³.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptl71', 'pt-leitura', 'Médio', 'Leia o texto e responda:

A leitura digital ampliou o acesso à informação, mas não garantiu automaticamente a formação de leitores críticos. Navegar é diferente de interpretar: o excesso de conteúdos pode produzir usuários apressados, capazes de acessar muitos textos sem compreender o que leem.

Qual é a ideia central do texto?', '["A leitura digital deve ser proibida nas escolas.","O acesso à informação garante automaticamente o senso crítico.","A diferença entre acessar informação e formar leitores críticos.","Os jovens leem mais do que os adultos.","A internet é a única fonte confiável de leitura."]'::jsonb, 2, 'O texto contrapõe o acesso à informação (facilitado pelo meio digital) à formação do leitor crítico (interpretar), que não ocorre automaticamente. As demais alternativas extrapolam ou contradizem o texto.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptl72', 'pt-leitura', 'Fácil', 'Leia o trecho e responda:

Maria chegou à estação às 7h10. O ônibus das 7h05 havia acabado de partir e o próximo só sairia às 8h.

A partir do trecho, infere-se que:', '["Maria chegou antes de o ônibus das 7h05 partir.","Maria perdeu o ônibus das 7h05.","O ônibus das 8h cancelou a viagem.","Maria chegou à estação às 8h.","Não havia ônibus na estação."]'::jsonb, 1, 'Maria chegou às 7h10, depois de o ônibus das 7h05 já ter partido. Portanto, perdeu esse ônibus; o texto não afirma cancelamento nem chegada às 8h.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptl73', 'pt-leitura', 'Fácil', 'Considere o enunciado de uma campanha pública: "Vacine-se. A gripe pode levar a complicações graves." Qual é a finalidade principal desse enunciado?', '["Narrar uma história de vida.","Descrever um objeto.","Conscientizar o público sobre a importância da vacinação.","Vender um medicamento.","Defender a automedicação."]'::jsonb, 2, 'O enunciado tem caráter persuasivo/informativo e busca alertar a população para a importância de se vacinar contra a gripe, com foco na prevenção de complicações.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptl74', 'pt-leitura', 'Médio', 'Na frase "Depois de três anos, João voltou a estudar para concursos", o verbo "voltou" pressupõe que:', '["João nunca havia estudado para concursos.","João já havia estudado para concursos antes.","João foi aprovado no concurso.","João abandonou os estudos para sempre.","João estudou apenas por três dias."]'::jsonb, 1, 'O verbo "voltar" indica retomada de uma ação anterior: se João voltou a estudar, então já havia estudado antes. A aprovação e o abandono definitivo não são pressupostos.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptl75', 'pt-leitura', 'Médio', 'Um anúncio afirma: "O único curso que aprova 100% dos alunos." Do ponto de vista da leitura crítica, essa afirmação deve ser recebida com cautela porque:', '["todo anúncio é sempre verdadeiro.","apresenta linguagem absoluta e promessa sem comprovação de dados.","não utiliza imagens para convencer o leitor.","é escrita em linguagem formal demais.","não se destina a candidatos de concurso."]'::jsonb, 1, 'Termos absolutos como "o único" e "100%" são típicos de apelos publicitários e carecem de comprovação. A leitura crítica questiona generalizações e promessas exageradas.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptw31', 'pt-reescrita', 'Médio', 'Assinale a opção em que a concordância verbal está conforme a norma-padrão:', '["Fazem dez anos que ele trabalha aqui.","Faz dez anos que ele trabalha aqui.","Houveram muitos problemas na prova.","Existe várias vagas abertas.","Haviam pessoas na fila."]'::jsonb, 1, 'O verbo "fazer" indicando tempo decorrido é impessoal e fica no singular: "Faz dez anos...". Já "existir" concorda com o sujeito ("Existem várias vagas"), e "haver" no sentido de existir é impessoal ("Houve muitos problemas", "Havia pessoas").')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptw32', 'pt-reescrita', 'Médio', 'Assinale a alternativa em que o uso da crase está correto:', '["Refiro-me à servidora responsável pelo setor.","Refiro-me a servidora responsável pelo setor.","Entreguei o processo à ele.","Cheguei à pé ao trabalho.","Vou à Brasília amanhã."]'::jsonb, 0, 'Em "Refiro-me à servidora", ocorre a preposição "a" (regida por "referir-se") fundida com o artigo definido "a" que antecede o substantivo feminino "servidora". Não há crase antes de pronome pessoal ("a ele"), de palavra masculina ("a pé") nem diante de nome de cidade que não admite artigo ("a Brasília").')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptw33', 'pt-reescrita', 'Médio', 'Assinale a opção em que a regência verbal está de acordo com a norma-padrão:', '["Assistimos o filme ontem.","Assistimos ao filme ontem.","Preferi o filme do que o livro.","Cheguei no escritório cedo.","Obedeceu o regulamento."]'::jsonb, 1, '"Assistir" no sentido de ver é transitivo indireto e exige a preposição "a": "Assistimos ao filme". "Preferir" pede "a" (não "do que"); "chegar" pede "a" ("Cheguei ao escritório"); "obedecer" pede "a" ("Obedeceu ao regulamento").')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptw34', 'pt-reescrita', 'Médio', 'Qual reescrita preserva o sentido original de "Embora estivesse cansado, terminou o relatório"?', '["Terminou o relatório, apesar de estar cansado.","Terminou o relatório, portanto estava cansado.","Estava cansado, pois terminou o relatório.","Terminou o relatório, para que estivesse cansado.","Como terminou o relatório, estava cansado."]'::jsonb, 0, '"Embora" introduz concessão: admite um fato contrário ao que se poderia esperar (estar cansado não impediu terminar o relatório). "Apesar de" mantém a mesma relação concessiva; as demais opções alteram para conclusão, causa ou finalidade.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptc31', 'pt-coesao', 'Fácil', 'Em "Estudou muito, portanto foi aprovado", o conectivo "portanto" estabelece relação de:', '["oposição","conclusão","causa","concessão","alternância"]'::jsonb, 1, '"Portanto" é um conectivo conclusivo: apresenta o resultado/conclusão decorrente do fato anterior (estudou muito). Oposição seria "mas", concessão "embora" e alternância "ou".')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptc32', 'pt-coesao', 'Fácil', 'Em "João encontrou Pedro e disse-lhe que o relatório estava pronto", o pronome "lhe" refere-se a:', '["João","Pedro","o relatório","o setor","ninguém"]'::jsonb, 1, 'O pronome oblíquo "lhe" retoma Pedro, a quem João dirigiu a informação. O sujeito de "disse" é João, mas "lhe" indica o destinatário (Pedro).')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptc33', 'pt-coesao', 'Médio', 'Em "Ana comprou um carro novo. O veículo é econômico", a expressão "O veículo" retoma "carro novo" por meio de:', '["elipse","repetição literal","referência pronominal","substituição lexical","conjunção conclusiva"]'::jsonb, 3, '"Veículo" substitui "carro novo" por um sinônimo/hiperônimo, mantendo a referência sem repetir a expressão: trata-se de coesão lexical por substituição. Elipse seria omitir o termo; referência pronominal usaria um pronome.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptg31', 'pt-generos', 'Fácil', 'Assinale a característica típica do gênero notícia:', '["Apresenta uma sequência de instruções para o leitor executar uma tarefa.","Relata um fato atual de interesse público, com informações essenciais no lide.","Defende uma tese com argumentos e contra-argumentos.","Descreve detalhadamente um personagem fictício.","Organiza-se em versos com rima e métrica."]'::jsonb, 1, 'A notícia é um gênero jornalístico informativo que relata um fato de interesse público, geralmente respondendo no lide (primeiro parágrafo) a perguntas como o quê, quem, quando, onde e por quê.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptg32', 'pt-generos', 'Fácil', 'Textos que orientam o leitor a realizar uma tarefa, com verbos no imperativo e sequência de passos, pertencem à tipologia:', '["narrativa","descritiva","dissertativa","injuntiva/instrucional","expositiva-argumentativa"]'::jsonb, 3, 'A tipologia injuntiva (ou instrucional) caracteriza-se por instruir, orientar ou prescrever ações, com uso frequente de verbos no imperativo e organização em passos (ex.: receitas, manuais, regras de uso).')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptr31', 'pt-recursos', 'Fácil', 'Em "Suas palavras são um mar de sabedoria", a figura de linguagem predominante é:', '["metonímia","metáfora","hipérbole","eufemismo","antítese"]'::jsonb, 1, 'Há uma comparação implícita (sem conectivo comparativo) entre "palavras" e "mar de sabedoria", transferindo o sentido por semelhança: é uma metáfora. Hipérbole seria um exagero; eufemismo suavizaria uma expressão.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptr32', 'pt-recursos', 'Médio', 'Em "Maria, que era a responsável pelo setor, entregou o relatório", as vírgulas isolam:', '["um aposto enumerativo.","uma oração subordinada adjetiva explicativa.","uma oração subordinada adverbial causal.","um vocativo.","uma oração coordenada adversativa."]'::jsonb, 1, 'O trecho "que era a responsável pelo setor" é uma oração subordinada adjetiva explicativa: acrescenta uma informação sobre Maria e vem entre vírgulas. Vocativo seria um chamamento; aposto enumerativo enumera termos.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptr33', 'pt-recursos', 'Médio', 'Na frase "Se eu tivesse estudado mais, teria sido aprovado", a locução verbal "teria sido aprovado" está no:', '["futuro do presente composto do indicativo.","pretérito mais-que-perfeito composto do subjuntivo.","futuro do pretérito composto do indicativo.","presente do subjuntivo.","pretérito perfeito composto do indicativo."]'::jsonb, 2, '"Teria sido aprovado" é formada por "teria" (futuro do pretérito do indicativo de ter) + "sido" (particípio de ser) + "aprovado": futuro do pretérito composto do indicativo, indicando um resultado hipotético no passado.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptv31', 'pt-variacao', 'Fácil', 'A frase "Os mano tá na área" é um exemplo de:', '["variedade linguística coloquial, adequada em situações informais.","erro decorrente da ausência de regras na língua.","língua portuguesa padrão exigida em documentos oficiais.","variação diacrônica do português antigo.","variação exclusiva de falantes de outras línguas."]'::jsonb, 0, 'A frase pertence à variedade popular/coloquial do português brasileiro, com marcas de informalidade ("mano", concordância vernacular). Toda variedade tem regras próprias; a inadequação só ocorreria em contextos que exigem a norma-padrão.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptv32', 'pt-variacao', 'Fácil', 'Assinale a frase adequada à escrita formal de um requerimento:', '["A gente precisa do documento o quanto antes.","Preciso que você mande logo o documento.","Solicito a emissão do documento.","Manda esse documento aí, por favor.","Quero o documento agora."]'::jsonb, 2, 'O requerimento exige registro formal, impessoalidade e norma-padrão. "Solicito a emissão do documento" é objetiva, cortês e adequada ao gênero; as demais usam marcas de oralidade/informalidade.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ptv33', 'pt-variacao', 'Médio', 'De acordo com os estudos sociolinguísticos, é correto afirmar que:', '["a variedade não padrão é uma forma de língua sem regras.","toda variedade linguística é sistemática e cumpre funções comunicativas.","somente a norma-padrão pode expressar ideias complexas.","o preconceito linguístico baseia-se em critérios científicos.","as variações linguísticas devem ser eliminadas do ensino."]'::jsonb, 1, 'A Sociolinguística demonstra que todas as variedades são sistemas organizados, com regras próprias e capacidade de expressar qualquer conteúdo; a hierarquização entre variedades é social, não linguística.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('hw51', 'hardware', 'Fácil', 'O firmware responsável por executar os testes iniciais e iniciar o processo de boot do computador fica armazenado em:', '["Memória RAM","Memória ROM (BIOS/UEFI)","Disco rígido (HD)","Memória cache","Pendrive de instalação"]'::jsonb, 1, 'A BIOS/UEFI é gravada em memória ROM (flash) na placa-mãe. Ela executa o POST, inicializa os componentes e localiza o dispositivo de inicialização; a RAM é volátil e o HD guarda arquivos e o sistema operacional.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('hw52', 'hardware', 'Fácil', 'Sobre a memória ROM, assinale a opção CORRETA:', '["É volátil e perde os dados ao desligar o computador.","É não volátil e mantém seu conteúdo mesmo sem energia.","Armazena apenas arquivos temporários do usuário.","É utilizada exclusivamente como memória de massa.","Substitui a memória RAM durante a execução dos programas."]'::jsonb, 1, 'ROM (Read-Only Memory) é uma memória não volátil: mantém seu conteúdo mesmo desligada a energia. É usada para firmware como BIOS/UEFI; não substitui a RAM nem armazena arquivos do usuário.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('hw53', 'hardware', 'Fácil', 'O conector HDMI é utilizado principalmente para:', '["conectar o computador à tomada de energia.","transmitir áudio e vídeo digital entre dispositivos.","conectar discos rígidos IDE.","conectar cabos de rede coaxial.","transferir dados apenas por luz infravermelha."]'::jsonb, 1, 'HDMI (High-Definition Multimedia Interface) transmite vídeo e áudio digitais de alta definição entre computadores, TVs, monitores e projetores substituindo conexões analógicas como VGA.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('hw54', 'hardware', 'Fácil', 'Um técnico substitui uma fonte de alimentação queimada após o computador parar de ligar. Essa ação caracteriza manutenção:', '["preventiva","preditiva","corretiva","adaptativa","evolutiva"]'::jsonb, 2, 'A manutenção corretiva é feita após a ocorrência de uma falha, para restaurar o funcionamento (como trocar uma fonte queimada). A preventiva busca evitar falhas com limpeza e verificações periódicas.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('hw55', 'hardware', 'Médio', 'A pasta térmica aplicada entre o processador e o dissipador tem a função de:', '["aumentar a capacidade da memória RAM.","melhorar a transferência de calor entre o processador e o cooler.","proteger o processador contra vírus.","fornecer energia elétrica ao processador.","acelerar a conexão com a internet."]'::jsonb, 1, 'A pasta térmica preenche microimperfeições entre a superfície do processador e o dissipador, reduzindo a resistência térmica e melhorando a condução de calor para o cooler.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('so50', 'so', 'Fácil', 'No Linux, o comando utilizado para criar um novo diretório é:', '["touch","mkdir","rmdir","cp","cd"]'::jsonb, 1, '"mkdir" (make directory) cria um ou mais diretórios. "touch" cria/atualiza arquivos vazios; "rmdir" remove diretórios vazios; "cp" copia; "cd" muda de diretório.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('so51', 'so', 'Fácil', 'No Windows 10/11, qual atalho bloqueia rapidamente a sessão do usuário?', '["Win+D","Win+E","Win+L","Alt+Tab","Ctrl+Shift+Esc"]'::jsonb, 2, 'Win+L bloqueia a estação de trabalho/sessão. Win+D mostra a área de trabalho; Win+E abre o Explorador de Arquivos; Alt+Tab alterna janelas; Ctrl+Shift+Esc abre o Gerenciador de Tarefas.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('so52', 'so', 'Médio', 'Qual sistema de arquivos é nativo do Linux, oferece journaling e é amplamente utilizado em distribuições modernas?', '["FAT32","NTFS","ext4","exFAT","ISO 9660"]'::jsonb, 2, 'O ext4 é o sistema de arquivos nativo mais usado em distribuições Linux atuais, com suporte a journaling, arquivos grandes e volumes de grande capacidade. FAT32/exFAT são voltados a compatibilidade/removíveis, NTFS é padrão do Windows e ISO 9660 é usado em mídias ópticas.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('so53', 'so', 'Fácil', 'No Windows, a ferramenta nativa que permite visualizar processos em execução, uso de CPU e memória e finalizar tarefas é:', '["Painel de Controle","Gerenciador de Tarefas","Explorador de Arquivos","Bloco de Notas","Registro do Windows"]'::jsonb, 1, 'O Gerenciador de Tarefas (acessado por Ctrl+Shift+Esc) mostra processos, uso de CPU/memória/disco/rede, serviços e desempenho, permitindo finalizar tarefas. O Painel de Controle configura o sistema; o Regedit edita o registro.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('so54', 'so', 'Médio', 'No Linux, o arquivo que armazena informações básicas das contas de usuário do sistema é:', '["/etc/hosts","/etc/passwd","/var/log/syslog","/bin/bash","/etc/fstab"]'::jsonb, 1, '/etc/passwd contém os dados das contas locais (nome, UID, GID, diretório home, shell). /etc/hosts mapeia nomes/IPs localmente; /var/log/syslog registra logs; /bin/bash é o interpretador de comandos; /etc/fstab define sistemas de arquivos montados.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('rd53', 'redes', 'Fácil', 'O protocolo responsável por traduzir nomes de domínio em endereços IP é o:', '["DHCP","DNS","FTP","SMTP","ARP"]'::jsonb, 1, 'O DNS (Domain Name System) converte nomes como www.exemplo.com em endereços IP. DHCP atribui IPs automaticamente; FTP transfere arquivos; SMTP envia e-mails; ARP associa IP a endereço MAC na rede local.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('rd54', 'redes', 'Fácil', 'O protocolo que atribui automaticamente endereços IP, máscara de sub-rede e gateway para dispositivos em uma rede é o:', '["DNS","DHCP","HTTP","SSH","ICMP"]'::jsonb, 1, 'O DHCP (Dynamic Host Configuration Protocol) distribui automaticamente configurações de rede (IP, máscara, gateway e DNS) aos clientes. DNS resolve nomes; HTTP acessa páginas; SSH é acesso remoto seguro; ICMP é usado em diagnóstico (ping).')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('rd55', 'redes', 'Fácil', 'Qual é a porta padrão do protocolo HTTPS?', '["21","25","80","110","443"]'::jsonb, 4, 'HTTPS utiliza por padrão a porta 443. A porta 80 é HTTP; 21 é FTP; 25 é SMTP; 110 é POP3.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('rd56', 'redes', 'Médio', 'Assinale a alternativa que apresenta um endereço IPv4 pertencente a uma faixa privada:', '["192.168.1.10","200.147.35.100","8.8.4.4","172.15.0.1","1.1.1.1"]'::jsonb, 0, 'As faixas IPv4 privadas são 10.0.0.0/8, 172.16.0.0/12 (172.16 a 172.31) e 192.168.0.0/16. Apenas 192.168.1.10 pertence a uma delas; 172.15.0.1 está fora da faixa 172.16–172.31 e os demais são públicos.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('rd57', 'redes', 'Fácil', 'O protocolo SMTP é utilizado principalmente para:', '["receber páginas web.","enviar mensagens de correio eletrônico.","traduzir nomes de domínio.","transferir arquivos via SSH.","atribuir endereços IP."]'::jsonb, 1, 'SMTP (Simple Mail Transfer Protocol) é usado no envio e retransmissão de mensagens de e-mail entre clientes e servidores. A leitura costuma usar IMAP ou POP3; páginas web usam HTTP/HTTPS.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ae50', 'escritorio', 'Fácil', 'No Microsoft Excel, a fórmula =SOMA(A1:A5) tem como resultado:', '["a média dos valores de A1 até A5.","a soma dos valores do intervalo de A1 até A5.","a contagem de células preenchidas.","o maior valor do intervalo.","a concatenação dos textos."]'::jsonb, 1, 'A função SOMA adiciona os valores numéricos do intervalo informado (A1 até A5). Para média usa-se MÉDIA; para contagem CONT; para o maior valor MÁXIMO.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ae51', 'escritorio', 'Fácil', 'No Microsoft Excel, a função MÉDIA(A1:A4) é utilizada para:', '["somar os valores do intervalo.","calcular a média aritmética dos valores do intervalo.","contar apenas valores negativos.","arredondar os valores para inteiros.","multiplicar os valores do intervalo."]'::jsonb, 1, 'MÉDIA soma os valores numéricos do intervalo e divide pela quantidade de valores, retornando a média aritmética. A soma é feita por SOMA.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ae52', 'escritorio', 'Médio', 'No PowerPoint/Impress, o recurso Slide Mestre serve para:', '["alterar apenas a cor de fundo do slide atual.","padronizar layout, fontes e elementos visuais de vários slides.","exportar a apresentação para PDF automaticamente.","inserir fórmulas matemáticas nos slides.","compactar imagens da apresentação."]'::jsonb, 1, 'O Slide Mestre define o modelo base da apresentação (posição de títulos, textos, fontes, cores, logotipo, plano de fundo), aplicando essas configurações de forma padronizada aos slides vinculados.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ae53', 'escritorio', 'Fácil', 'No Word/Writer, o recurso que localiza uma palavra no documento e permite substituí-la por outra é:', '["Mala Direta","Localizar e Substituir","Sumário Automático","Controlar Alterações","Comentários"]'::jsonb, 1, '"Localizar e Substituir" procura ocorrências de um termo e permite trocá-las por outro, individualmente ou em todo o documento. Mala Direta gera documentos personalizados; Sumário cria índice automático; Controlar Alterações registra revisões.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('in49', 'internet', 'Médio', 'Sobre a navegação anônima/privada nos navegadores, assinale a opção CORRETA:', '["garante anonimato total na internet, mesmo para o provedor e os sites.","impede que o provedor de internet veja o tráfego.","evita que o histórico e os cookies sejam salvos localmente, mas não torna o usuário invisível na rede.","criptografa todo o tráfego automaticamente com VPN.","bloqueia todos os anúncios e malwares."]'::jsonb, 2, 'O modo anônimo/privado não guarda histórico, cookies e dados de formulários localmente ao encerrar a sessão, mas o provedor, a rede e os sites ainda podem identificar o acesso. Não equivale a uma VPN nem oferece anonimato total.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('in50', 'internet', 'Fácil', 'Na URL https://www.exemplo.gov.br/concursos, o trecho "https://" indica:', '["o nome do domínio do site.","o caminho da página dentro do servidor.","o protocolo seguro utilizado para acessar o recurso.","o formato do arquivo baixado.","o endereço IP do servidor."]'::jsonb, 2, 'O protocolo (https) aparece no início da URL e define como o recurso será acessado, com criptografia TLS/SSL. O domínio é www.exemplo.gov.br e /concursos é o caminho do recurso.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('in51', 'internet', 'Fácil', 'Enviar um arquivo do computador local para um servidor na internet é chamado de:', '["download","upload","streaming","cache","cookie"]'::jsonb, 1, 'Upload é o envio de dados do dispositivo local para um servidor remoto. Download é o inverso (trazer dados do servidor para o dispositivo); streaming é transmissão contínua de mídia.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sg50', 'seguranca', 'Fácil', 'O princípio da menor privilégio recomenda que:', '["todos os usuários tenham acesso de administrador para evitar problemas.","cada usuário receba apenas as permissões necessárias para executar suas funções.","as senhas sejam compartilhadas entre a equipe.","o firewall seja desativado para melhorar o desempenho.","os backups sejam guardados apenas no mesmo computador."]'::jsonb, 1, 'O princípio do menor privilégio limita direitos de acesso ao mínimo necessário para cada função, reduzindo o impacto de erros, contas comprometidas ou ações indevidas.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sg51', 'seguranca', 'Fácil', 'O processo que verifica a identidade de um usuário antes de permitir o acesso a um sistema é chamado de:', '["autorização","autenticação","auditoria","anonimização","compactação"]'::jsonb, 1, 'Autenticação confirma quem é o usuário (senha, token, biometria). Autorização define o que ele pode fazer após autenticado; auditoria registra e analisa ações; anonimização remove dados identificáveis.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sg52', 'seguranca', 'Médio', 'Um ataque que sobrecarrega um serviço com enorme volume de tráfego, tornando-o indisponível para usuários legítimos, é conhecido como:', '["ransomware","phishing","ataque DDoS","keylogger","SQL injection"]'::jsonb, 2, 'O ataque DDoS (Distributed Denial of Service) envia tráfego massivo de vários dispositivos para esgotar recursos e derrubar o serviço. Ransomware sequestra dados; phishing engana usuários; keylogger captura teclas; SQL injection explora consultas SQL.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sg53', 'seguranca', 'Médio', 'O princípio que garante que a informação não foi alterada de forma não autorizada, mantendo-se completa e correta, é o da:', '["confidencialidade","integridade","disponibilidade","irretratabilidade","autenticidade"]'::jsonb, 1, 'Integridade assegura que os dados permaneçam exatos e completos, sem alteração indevida. Confidencialidade protege contra acesso não autorizado; disponibilidade garante acesso quando necessário; autenticidade confirma a origem.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sg54', 'seguranca', 'Fácil', 'Engenharia social é uma técnica que consiste em:', '["explorar falhas de configuração de roteadores.","manipular pessoas para que forneçam informações ou acesso indevidos.","criptografar dados para pedir resgate.","sobrecarregar servidores com tráfego falso.","substituir o firmware do computador sem autorização."]'::jsonb, 1, 'Engenharia social explora a confiança e o comportamento humano (pretextos, urgência, falsa autoridade) para obter senhas, dados ou acesso. Não é uma falha técnica, e sim um ataque ao fator humano.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('bd53', 'bd-prog', 'Fácil', 'Em SQL, qual comando é utilizado para recuperar dados de uma tabela?', '["INSERT","UPDATE","DELETE","SELECT","DROP"]'::jsonb, 3, 'SELECT consulta e recupera dados de uma ou mais tabelas. INSERT adiciona registros; UPDATE altera; DELETE remove linhas; DROP exclui objetos (como tabelas).')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('bd54', 'bd-prog', 'Fácil', 'Em SQL, o comando INSERT INTO é utilizado para:', '["consultar registros existentes.","inserir novos registros em uma tabela.","apagar uma tabela do banco.","alterar a estrutura das colunas.","criar um índice automaticamente."]'::jsonb, 1, 'INSERT INTO insere novas linhas (registros) em uma tabela, geralmente com a cláusula VALUES ou a partir de um SELECT. Consultas usam SELECT; remoção de linhas usa DELETE; alterações estruturais usam ALTER/DROP.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('bd55', 'bd-prog', 'Fácil', 'A chave primária (primary key) de uma tabela tem como característica:', '["identificar unicamente cada registro, não podendo conter valores nulos ou repetidos.","armazenar apenas textos longos.","ser sempre composta por duas colunas.","permitir valores duplicados para flexibilizar o cadastro.","ser usada apenas para ordenar as consultas."]'::jsonb, 0, 'A chave primária identifica de forma única cada registro da tabela: seus valores não podem se repetir nem ser nulos. Pode ser simples ou composta.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('bd56', 'bd-prog', 'Médio', 'A Primeira Forma Normal (1FN) estabelece que:', '["cada tabela deve ter apenas uma coluna.","os atributos devem ser atômicos e não pode haver grupos de valores repetidos.","todos os dados devem estar em uma única tabela.","as chaves estrangeiras não podem existir.","as consultas devem usar apenas JOIN."]'::jsonb, 1, 'A 1FN exige atomicidade dos atributos e ausência de grupos repetidos (atributos multivalorados ou tabelas aninhadas). Cada célula deve conter um único valor indivisível.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('bd57', 'bd-prog', 'Fácil', 'Em lógica de programação, uma variável é:', '["um valor fixo que nunca se altera durante o programa.","um espaço nomeado na memória que armazena um valor que pode ser alterado durante a execução.","um comando que repete instruções indefinidamente.","um tipo de banco de dados relacional.","um operador lógico que retorna apenas verdadeiro."]'::jsonb, 1, 'Variável é uma abstração de um espaço na memória com nome (identificador) e tipo, cujo valor pode variar durante a execução. Valor fixo é constante; repetição é feita por laços.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ia48', 'ia', 'Fácil', 'Sobre a inteligência artificial generativa, assinale a opção CORRETA:', '["gera apenas relatórios estatísticos sem conteúdo textual.","produz texto, imagens ou outros conteúdos a partir de padrões aprendidos com dados de treinamento.","não precisa de dados para funcionar.","substitui integralmente a responsabilidade humana sobre as decisões.","funciona somente com regras fixas programadas manualmente."]'::jsonb, 1, 'A IA generativa cria novos conteúdos (textos, imagens, áudio, código) a partir de padrões estatísticos aprendidos em grandes conjuntos de dados. Ela depende de dados de treinamento e não elimina a responsabilidade humana.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ia49', 'ia', 'Fácil', 'Em IA generativa, um prompt é:', '["uma instrução ou entrada fornecida ao modelo para orientar a resposta gerada.","o hardware responsável pelo processamento do modelo.","um tipo de ataque cibernético.","uma base de dados relacional.","o valor da temperatura do processador."]'::jsonb, 0, 'Prompt é a instrução, pergunta ou contexto fornecido pelo usuário ao modelo generativo. A qualidade e a clareza do prompt influenciam diretamente a resposta produzida.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ia50', 'ia', 'Médio', 'O viés algorítmico ocorre quando:', '["o computador acelera demasiadamente as tarefas.","o modelo reproduz desigualdades ou preconceitos presentes nos dados de treinamento e nas decisões.","a rede elétrica apresenta oscilações durante o treinamento.","o modelo não requer dados para aprender.","a senha do usuário é armazenada com criptografia."]'::jsonb, 1, 'Viés algorítmico surge quando dados históricos ou escolhas de projeto carregam discriminações, e o modelo as reproduz ou amplifica (por exemplo, em triagem de currículos ou crédito). Mitigações incluem dados representativos, auditoria e revisão humana.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sp50', 'suporte', 'Fácil', 'No contexto de TI, o SLA (Service Level Agreement) é:', '["um tipo de vírus que ataca servidores.","um acordo que define níveis de serviço, prazos e responsabilidades entre prestador e cliente.","uma ferramenta de backup em nuvem.","um protocolo de roteamento de rede.","um sistema operacional para servidores."]'::jsonb, 1, 'O SLA (Acordo de Nível de Serviço) formaliza metas e responsabilidades, como disponibilidade, tempo de resposta e prazos de atendimento, entre a área de TI/prestador e o cliente.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sp51', 'suporte', 'Fácil', 'De acordo com a ITIL, o objetivo principal do gerenciamento de incidentes é:', '["identificar a causa raiz de todos os problemas.","restaurar a operação normal do serviço o mais rápido possível, minimizando impactos.","planejar mudanças na infraestrutura.","definir o catálogo de serviços.","realizar auditorias de segurança."]'::jsonb, 1, 'O gerenciamento de incidentes busca restaurar o serviço ao funcionamento normal rapidamente e minimizar o impacto nos negócios. Investigar a causa raiz é papel do gerenciamento de problemas.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sp52', 'suporte', 'Médio', 'No atendimento de chamados, o escalonamento consiste em:', '["encerrar o chamado sem solução.","transferir o chamado para outro nível de suporte ou responsável quando necessário.","reduzir a prioridade de todos os chamados.","apagar o histórico de atendimento.","impedir que o usuário acompanhe o andamento."]'::jsonb, 1, 'O escalonamento encaminha o chamado a um nível hierárquico ou técnico mais especializado (escalonamento funcional) ou a um gestor (hierárquico) quando não pode ser resolvido no nível atual, sem perder o histórico.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sp53', 'suporte', 'Fácil', 'Uma base de conhecimento no suporte de TI tem como finalidade:', '["aumentar o número de senhas dos usuários.","registrar e reutilizar soluções para agilizar e padronizar atendimentos.","substituir o backup dos dados.","bloquear o acesso dos usuários à internet.","controlar a temperatura dos servidores."]'::jsonb, 1, 'A base de conhecimento reúne artigos e soluções documentadas (procedimentos, erros conhecidos, FAQs) para que a equipe resolva chamados com mais rapidez e padronização, inclusive no autoatendimento.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sp54', 'suporte', 'Fácil', 'De acordo com a LGPD (Lei nº 13.709/2018), dado pessoal é:', '["qualquer informação de empresa, sem relação com pessoas.","informação relacionada a pessoa natural identificada ou identificável.","apenas o número de CPF de um usuário.","somente dados armazenados em papel.","exclusivamente informações financeiras sigilosas."]'::jsonb, 1, 'A LGPD define dado pessoal como informação relacionada a pessoa natural identificada ou identificável, incluindo nome, CPF, e-mail, endereço, IP, entre outros, independentemente do meio de armazenamento.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('hw56', 'hardware', 'Fácil', 'Qual interface é amplamente utilizada para conectar discos rígidos e SSDs internos à placa-mãe, tendo substituído o antigo padrão IDE/PATA?', '["HDMI","SATA","RJ-45","VGA","PCI Express"]'::jsonb, 1, 'A interface SATA (Serial ATA) conecta HDs e SSDs internos à placa-mãe com cabos mais finos e maior velocidade que o antigo IDE/PATA (paralelo). HDMI e VGA são interfaces de vídeo, RJ-45 é conector de rede e PCI Express é um barramento de expansão.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('hw57', 'hardware', 'Fácil', 'Em um processador, a ULA (Unidade Lógica e Aritmética) tem como função:', '["armazenar permanentemente arquivos do sistema operacional.","controlar exclusivamente a temperatura do processador.","realizar operações aritméticas e lógicas sobre os dados.","gerenciar as conexões de rede do computador.","converter corrente alternada em corrente contínua."]'::jsonb, 2, 'A ULA executa operações aritméticas (soma, subtração etc.) e lógicas (AND, OR, NOT etc.) sobre os dados recebidos de registradores. A unidade de controle coordena o processador; armazenamento permanente é papel dos discos, rede é da placa/adaptador de rede e a conversão de energia é da fonte.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('hw58', 'hardware', 'Médio', 'A função do chipset em uma placa-mãe é:', '["executar os programas do usuário como processador principal.","armazenar os dados de forma permanente no computador.","atuar como ponte de comunicação entre o processador e os demais componentes da placa-mãe.","fornecer a energia elétrica diretamente à rede elétrica.","substituir a memória RAM quando ela é insuficiente."]'::jsonb, 2, 'O chipset é o conjunto de circuitos responsáveis por intermediar a comunicação entre a CPU, a memória, os dispositivos de armazenamento e os periféricos. Processar programas é função da CPU, armazenar permanentemente é papel de HD/SSD e fornecer energia é tarefa da fonte.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('hw59', 'hardware', 'Médio', 'Qual nível de RAID combina espelhamento (mirror) com divisão em faixas (striping) e requer, no mínimo, quatro discos?', '["RAID 0","RAID 1","RAID 5","RAID 6","RAID 10 (1+0)"]'::jsonb, 4, 'O RAID 10 (ou 1+0) cria pares de discos espelhados (RAID 1) e depois distribui os dados em faixas entre esses pares (RAID 0), exigindo no mínimo quatro discos. RAID 0 usa apenas striping (mínimo 2 discos); RAID 1 usa espelhamento (mínimo 2); RAID 5 e 6 usam paridade (mínimo 3 e 4 discos, respectivamente).')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('hw60', 'hardware', 'Médio', 'A bateria CR2032 instalada na placa-mãe tem como função:', '["aumentar a capacidade da memória RAM.","manter o relógio de tempo real (RTC) e as configurações da BIOS/CMOS quando o computador está sem energia.","resfriar o processador durante o uso intenso.","armazenar o sistema operacional.","fornecer energia aos discos rígidos durante o funcionamento normal."]'::jsonb, 1, 'A bateria tipo moeda (CR2032) alimenta o circuito do relógio de tempo real (RTC) e mantém as configurações da CMOS/BIOS quando o computador está desligado ou desconectado da tomada. Durante o funcionamento normal, quem alimenta os componentes é a fonte.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('hw61', 'hardware', 'Fácil', 'Sobre conectores e portas de computadores, julgue os itens abaixo:
I. O HDMI transmite sinais de vídeo e áudio digitais por um único cabo.
II. O USB tipo C pode transmitir dados, fornecer energia e transportar sinal de vídeo em equipamentos compatíveis.
III. O conector P2 de 3,5 mm é utilizado para conectar cabos de rede Ethernet.
Marque a opção CORRETA:', '["Somente o item I está correto.","Somente os itens I e II estão corretos.","Somente os itens II e III estão corretos.","Todos os itens estão corretos.","Todos os itens estão incorretos."]'::jsonb, 1, 'Os itens I e II estão corretos: HDMI transporta vídeo e áudio digitais e o USB-C é versátil (dados, energia e, em alguns casos, vídeo como DisplayPort alternativo). O item III está incorreto: o conector P2 de 3,5 mm é usado para áudio (fones, microfones, caixas de som); a rede Ethernet utiliza o conector RJ-45.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('so55', 'so', 'Fácil', 'No Linux, qual comando é utilizado para copiar arquivos e diretórios?', '["mv","cp","rm","ls","cd"]'::jsonb, 1, 'cp (copy) copia arquivos e, com a opção -r, diretórios e seu conteúdo. mv move ou renomeia; rm remove; ls lista; cd altera o diretório atual.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('so56', 'so', 'Médio', 'No Linux, o comando tar -czf backup.tar.gz /home/usuario tem como finalidade:', '["listar os arquivos do diretório /home/usuario.","criar um arquivo compactado (tar.gz) com o conteúdo do diretório indicado.","apagar definitivamente o diretório /home/usuario.","alterar as permissões dos arquivos do diretório.","instalar um pacote de software a partir da internet."]'::jsonb, 1, 'No tar, as opções usadas significam: -c cria um novo arquivo, -z comprime com gzip e -f especifica o nome do arquivo de saída. Assim, o comando gera backup.tar.gz contendo o diretório informado. Listar usa -t; extrair usa -x; apagar usa rm; permissões usam chmod.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('so57', 'so', 'Fácil', 'No Prompt de Comando (cmd) do Windows, qual comando lista o conteúdo do diretório atual?', '["ls","dir","pwd","cd","cat"]'::jsonb, 1, 'No cmd do Windows, dir lista arquivos e subdiretórios. ls e pwd são comandos típicos do Linux (embora ls também funcione no PowerShell); cd altera de diretório; cat não é o comando padrão do cmd.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('so58', 'so', 'Médio', 'Em sistemas operacionais, a memória virtual é um mecanismo que:', '["aumenta fisicamente a quantidade de módulos de RAM instalados.","utiliza espaço em disco (swap/page file) como extensão da memória principal, permitindo executar programas que superam a RAM disponível.","armazena os arquivos do usuário de forma permanente e criptografada.","substitui a ULA do processador em operações matemáticas.","impede o funcionamento de múltiplos processos simultaneamente."]'::jsonb, 1, 'A memória virtual usa parte do armazenamento secundário (swap no Linux, page file no Windows) como extensão da RAM, paginando dados entre memória e disco. Isso não aumenta a RAM física nem armazena arquivos de forma permanente; apenas amplia o espaço de endereçamento e permite multitarefa.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('so59', 'so', 'Médio', 'No Linux, qual comando exibe o espaço utilizado e disponível nos sistemas de arquivos montados, em formato legível (como MB e GB)?', '["df -h","du -sh","free -m","top","ps aux"]'::jsonb, 0, 'df -h (disk free, human-readable) mostra o uso e a disponibilidade de espaço por sistema de arquivos montado. du mostra o espaço ocupado por arquivos/diretórios; free exibe memória RAM; top/ps mostram processos.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('so60', 'so', 'Difícil', 'Sobre particionamento e sistemas de arquivos, julgue os itens abaixo:
I. O esquema GPT suporta discos com mais de 2 TB e um número maior de partições que o MBR.
II. O esquema MBR, com setores de 512 bytes, está limitado a discos de até 2 TB e a até quatro partições primárias.
III. NTFS e FAT32 são sistemas de arquivos típicos do Windows, enquanto EXT4 e XFS são comuns no Linux.
Marque a opção CORRETA:', '["Somente o item I está correto.","Somente os itens I e II estão corretos.","Somente os itens II e III estão corretos.","Todos os itens estão corretos.","Todos os itens estão incorretos."]'::jsonb, 3, 'Os três itens estão corretos: GPT supera as limitações do MBR (discos > 2 TB, partições múltiplas com tabela própria), o MBR clássico limita-se a 2 TB e quatro partições primárias, e NTFS/FAT32 são do Windows enquanto EXT4/XFS são sistemas de arquivos do Linux.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('rd58', 'redes', 'Médio', 'Em uma rede IPv4 configurada com a máscara /26 (255.255.255.192), quantos endereços IP podem ser atribuídos a hosts?', '["30","62","64","126","254"]'::jsonb, 1, 'Uma máscara /26 reserva 26 bits para rede e 6 bits para hosts (32 - 26 = 6). O total de endereços é 2^6 = 64; descontando o endereço de rede e o de broadcast, restam 62 endereços utilizáveis para hosts.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('rd59', 'redes', 'Fácil', 'Qual protocolo é utilizado para sincronizar os relógios de computadores e dispositivos em uma rede?', '["NTP","SNMP","SMTP","DHCP","FTP"]'::jsonb, 0, 'O NTP (Network Time Protocol) sincroniza o relógio dos dispositivos com servidores de tempo. SNMP é usado para gerenciamento de rede; SMTP para envio de e-mail; DHCP para atribuição de endereços IP; FTP para transferência de arquivos.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('rd60', 'redes', 'Médio', 'A principal função de um ponto de acesso (access point) em uma rede local é:', '["atribuir endereços IP automaticamente aos dispositivos da rede.","interligar dispositivos sem fio à rede cabeada, atuando como ponte de comunicação.","traduzir nomes de domínio em endereços IP.","criptografar todo o tráfego da rede com certificados digitais.","converter sinais de fibra óptica em sinais elétricos para a rede local."]'::jsonb, 1, 'O access point conecta clientes sem fio (Wi-Fi) a uma rede cabeada, funcionando como ponte entre os meios. A atribuição de IP é feita pelo DHCP (que pode estar em um roteador/servidor), a tradução de nomes pelo DNS e a conversão de fibra óptica é função de equipamentos ópticos ONU/conversores.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('rd61', 'redes', 'Fácil', 'No modelo OSI, o endereçamento físico (MAC) e a comutação por switches de camada 2 ocorrem na camada de:', '["Aplicação","Transporte","Rede","Enlace de dados","Física"]'::jsonb, 3, 'A camada de enlace de dados é responsável pelo endereçamento físico (MAC), pelo enquadramento de dados e pela entrega de quadros entre dispositivos da mesma rede, função típica dos switches de camada 2. A camada de rede trata endereços IP; a física transmite bits.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('rd62', 'redes', 'Médio', 'O comando ping, usado para testar a conectividade entre hosts, baseia-se em mensagens do protocolo:', '["ICMP","TCP","UDP","ARP","SNMP"]'::jsonb, 0, 'O ping envia mensagens ICMP Echo Request e recebe Echo Reply, medindo conectividade e tempo de resposta. Ele não depende de TCP/UDP na camada de transporte; ARP resolve IP em MAC e SNMP serve ao gerenciamento de rede.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('rd63', 'redes', 'Médio', 'Qual das associações entre protocolo e porta padrão está CORRETA?', '["HTTP – 443","HTTPS – 80","SSH – 22","DNS – 25","SMTP – 53"]'::jsonb, 2, 'SSH usa a porta TCP 22 por padrão. HTTP é 80; HTTPS é 443; DNS usa 53 (TCP/UDP); SMTP usa 25 (também 587/465).')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ae54', 'escritorio', 'Médio', 'No Microsoft Excel, a função CONT.VALORES (COUNTA) é utilizada para:', '["somar apenas os valores numéricos de um intervalo.","contar o número de células não vazias de um intervalo.","retornar a média das células preenchidas.","localizar um valor em uma tabela e retornar outra coluna.","arredondar valores para cima conforme a quantidade de casas decimais."]'::jsonb, 1, 'CONT.VALORES (COUNTA) conta quantas células de um intervalo não estão vazias, sejam números, textos ou outros valores. CONT.NÚM conta apenas números; SOMA soma valores; MÉDIA calcula a média; PROCV localiza valores; ARREDONDAR.PARA.CIMA arredonda.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ae55', 'escritorio', 'Fácil', 'No Excel, o recurso Formatação Condicional permite:', '["criptografar a planilha com senha para impedir alterações.","destacar automaticamente células que atendam a determinadas regras, como valores acima de um limite.","criar gráficos dinâmicos a partir de outra pasta de trabalho.","bloquear a edição de fórmulas sem permissão do administrador.","compactar a planilha para envio por e-mail."]'::jsonb, 1, 'A formatação condicional aplica formatação (cores, ícones, barras de dados) automaticamente quando uma condição é atendida, como destacar valores maiores que 1.000 ou textos repetidos. Ela não criptografa nem compacta a planilha.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ae56', 'escritorio', 'Fácil', 'No Excel, qual recurso permite unir os textos das células A1 e B1 em uma única célula, com um espaço entre eles?', '["=A1+B1","=CONCATENAR(A1;\" \";B1)","=SOMA(A1:B1)","=SE(A1;B1)","=MÉDIA(A1:B1)"]'::jsonb, 1, 'A função CONCATENAR (ou o operador &) une textos: =CONCATENAR(A1;" ";B1) devolve o conteúdo de A1, um espaço e o conteúdo de B1. O sinal + somaria valores numéricos, SOMA/MÉDIA calculam valores e SE testa uma condição.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ae57', 'escritorio', 'Médio', 'No Microsoft Word, o recurso ''Controlar Alterações'' tem como finalidade:', '["traduzir automaticamente o documento para outro idioma.","registrar inserções, exclusões e formatações feitas por revisores, permitindo aceitá-las ou rejeitá-las.","compactar imagens do documento para reduzir o tamanho do arquivo.","transformar o documento em uma apresentação de slides.","proteger o documento com senha de leitura apenas."]'::jsonb, 1, 'O Controle de Alterações (Track Changes) registra as mudanças realizadas no documento por diferentes revisores, exibindo marcações que podem ser aceitas ou rejeitadas. Ele não traduz, não compacta imagens nem gera apresentações.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ae58', 'escritorio', 'Médio', 'No PowerPoint, a diferença entre transição e animação é que:', '["a transição aplica efeitos a objetos dentro de um slide, enquanto a animação ocorre entre slides.","a transição define efeitos visuais na passagem de um slide para outro, enquanto a animação aplica efeitos a objetos ou textos dentro do slide.","ambas são sinônimas e produzem o mesmo efeito.","a animação só funciona em modo de edição, e a transição só em modo de apresentação.","a transição serve para inserir gráficos e a animação para inserir áudio."]'::jsonb, 1, 'A transição controla o efeito visual na mudança de um slide para o próximo. A animação aplica movimento/efeitos a elementos específicos do slide (textos, imagens, formas). São recursos distintos e complementares.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ae59', 'escritorio', 'Fácil', 'No Microsoft Word (e no LibreOffice Writer), a combinação de teclas Ctrl+Enter tem a função de:', '["salvar o documento.","inserir uma quebra de página.","desfazer a última ação.","imprimir o documento.","selecionar todo o texto."]'::jsonb, 1, 'Ctrl+Enter insere uma quebra de página manual, levando o texto seguinte para uma nova página. Salvar, desfazer, imprimir e selecionar tudo possuem outros atalhos, que podem variar conforme o aplicativo e o idioma.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('in52', 'internet', 'Médio', 'Ao acessar uma página, o servidor retorna o código de status HTTP 500. Esse código indica que:', '["a página foi movida permanentemente para outro endereço.","o cliente não tem permissão para acessar o recurso.","o recurso solicitado não foi encontrado.","ocorreu um erro interno no servidor ao processar a requisição.","a requisição foi bem-sucedida."]'::jsonb, 3, 'Códigos 5xx indicam erro do servidor; o 500 (Internal Server Error) significa falha interna ao processar a solicitação. 301/302 indicam redirecionamento, 401/403 falta de autorização/permissão, 404 recurso não encontrado e 200 sucesso.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('in53', 'internet', 'Fácil', 'No navegador, o cache armazena cópias locais de páginas, imagens e scripts com o objetivo de:', '["aumentar a segurança da conexão com certificados digitais.","acelerar o carregamento de páginas já visitadas, reaproveitando recursos armazenados localmente.","sincronizar os e-mails do usuário com o servidor.","impedir que cookies sejam gravados pelos sites.","bloquear anúncios e pop-ups automaticamente."]'::jsonb, 1, 'O cache do navegador guarda temporariamente recursos (HTML, CSS, imagens) para carregar mais rápido páginas já visitadas e reduzir tráfego. Limpar o cache força o rebaixamento de arquivos atualizados. Segurança/cookies/bloqueio de anúncios dependem de outros mecanismos.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('in54', 'internet', 'Fácil', 'No protocolo HTTP, qual método é utilizado para remover um recurso no servidor?', '["GET","POST","DELETE","HEAD","OPTIONS"]'::jsonb, 2, 'DELETE solicita a exclusão do recurso identificado pela URI. GET recupera dados, POST envia dados para processamento, HEAD retorna apenas os cabeçalhos e OPTIONS descreve opções de comunicação.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('in55', 'internet', 'Médio', 'O modelo de computação em nuvem conhecido como SaaS (Software as a Service) caracteriza-se por:', '["fornecer apenas máquinas virtuais e infraestrutura de rede para o cliente gerenciar.","disponibilizar softwares prontos, acessados pela internet em geral via navegador, sem que o usuário administre servidores ou instale o aplicativo localmente.","exigir que o cliente instale e mantenha o sistema operacional dos servidores.","oferecer somente armazenamento de arquivos, sem aplicações.","ser restrito a redes locais sem conexão com a internet."]'::jsonb, 1, 'SaaS entrega aplicações prontas pela internet (webmail, Google Workspace, Microsoft 365), dispensando instalação e administração da infraestrutura pelo usuário. Infraestrutura como serviço (IaaS) é o modelo em que o cliente gerencia servidores/máquinas virtuais; armazenamento puro não define SaaS.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('in56', 'internet', 'Fácil', 'Assinale a alternativa que apresenta características típicas de uma mensagem de phishing:', '["comunicação oficial com o domínio da instituição, sem pedido de dados.","mensagem com sentido de urgência, links suspeitos e pedido para informar senha ou dados pessoais.","arquivo anexado com extensão .pdf contendo apenas boletim informativo.","atualização automática do sistema operacional.","uso de criptografia de ponta a ponta com certificado verificado."]'::jsonb, 1, 'Phishing explora a confiança do usuário: costuma usar urgência, ameaças, remetente falso e links para páginas clonadas a fim de capturar senhas e dados. Desconfie sempre de mensagens que pedem credenciais ou dados pessoais por link, mesmo que pareçam oficiais.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('in57', 'internet', 'Fácil', 'Em um cliente de e-mail, a função ''Responder'' (Reply) tem como objetivo:', '["enviar a mensagem para todos os destinatários originais e para o remetente.","criar uma nova mensagem em branco sem relação com a original.","responder apenas ao remetente da mensagem original, geralmente mantendo o histórico citado.","reencaminhar a mensagem com os anexos para outras pessoas.","marcar a mensagem como spam."]'::jsonb, 2, 'Responder cria uma resposta direcionada ao remetente original. ''Responder a todos'' inclui os demais destinatários em cópia; ''Encaminhar'' envia a mensagem a novos destinatários; ''Novo'' cria uma mensagem em branco.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sg55', 'seguranca', 'Fácil', 'Um gerenciador de senhas contribui para a segurança das contas porque:', '["dispensa o uso de autenticação de dois fatores.","armazena senhas fortes e únicas de forma criptografada, exigindo apenas uma senha mestra para acessá-las.","compartilha automaticamente as senhas com todos os contatos do usuário.","envia as senhas em texto puro por e-mail periodicamente.","elimina a necessidade de atualizar o sistema operacional."]'::jsonb, 1, 'O gerenciador armazena de forma cifrada (cofre) e gera senhas fortes e exclusivas para cada serviço; o usuário memoriza apenas a senha mestra. Ele não substitui o 2FA nem dispensa atualizações de segurança.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sg56', 'seguranca', 'Médio', 'Sobre a criptografia simétrica, assinale a opção CORRETA:', '["utiliza uma chave pública para cifrar e uma chave privada diferente para decifrar.","utiliza a mesma chave tanto para cifrar quanto para decifrar, sendo geralmente mais rápida para grandes volumes de dados.","não permite cifrar arquivos, apenas senhas.","garante a integridade dos dados sem precisar de chave.","só pode ser usada em conexões HTTP, nunca em HTTPS."]'::jsonb, 1, 'Na criptografia simétrica, emissor e receptor compartilham a mesma chave (ex.: AES), o que a torna eficiente para grandes volumes de dados; o desafio é distribuir a chave com segurança. A chave pública/privada diferente é característica da criptografia assimétrica (ex.: RSA).')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sg57', 'seguranca', 'Médio', 'Um programa instalado no computador sem o conhecimento do usuário para coletar informações como histórico de navegação, teclas digitadas e credenciais é classificado como:', '["spyware","ransomware","phishing","firewall","backup incremental"]'::jsonb, 0, 'Spyware é um software espião que monitora e coleta dados do usuário silenciosamente; o keylogger é um tipo de spyware que captura teclas. Ransomware sequestra/criptografa dados mediante resgate; phishing é golpe de engenharia social; firewall é mecanismo de proteção.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sg58', 'seguranca', 'Médio', 'Sobre firewall e IDS/IPS, assinale a opção CORRETA:', '["O firewall e o IPS executam exatamente a mesma função, sem diferença prática.","O firewall filtra tráfego conforme regras, enquanto o IDS detecta e alerta sobre atividades suspeitas e o IPS pode detectar e bloquear essas atividades.","O IDS substitui o antivírus e o firewall em qualquer organização.","O IPS funciona apenas para criptografar o tráfego web.","Firewall é um tipo de malware usado para roubar senhas."]'::jsonb, 1, 'Firewall aplica regras de permitir/bloquear tráfego entre redes. IDS (Intrusion Detection System) monitora e alerta sobre intrusões; IPS (Intrusion Prevention System) atua também bloqueando o tráfego malicioso. São camadas complementares de defesa.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sg59', 'seguranca', 'Médio', 'No backup incremental, cada execução copia:', '["todos os dados do servidor, independentemente de terem mudado.","apenas os dados alterados desde o último backup (completo ou incremental).","somente os dados que foram excluídos desde o último backup.","apenas os dados alterados desde o último backup completo, sem considerar os incrementais.","exclusivamente os arquivos de sistema do computador."]'::jsonb, 1, 'Backup incremental copia apenas o que mudou desde a última cópia (completa ou incremental), sendo rápido e econômico em espaço. O diferencial copia o que mudou desde o último backup completo. A restauração do incremental exige encadear o completo e todos os incrementais intermediários.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sg60', 'seguranca', 'Médio', 'Segundo a LGPD, o princípio da necessidade (minimização) estabelece que o tratamento de dados pessoais deve:', '["ocorrer pelo prazo mais longo possível para atender a qualquer finalidade futura.","limitar-se ao mínimo necessário para a realização de suas finalidades, com uso apenas dos dados pertinentes e adequados.","exigir o consentimento escrito para qualquer tipo de dado, sem exceções.","ser realizado apenas por órgãos públicos federais.","impedir o compartilhamento de dados entre sistemas de uma mesma organização."]'::jsonb, 1, 'A LGPD prevê, entre seus princípios, a necessidade/minimização: tratamento limitado ao mínimo necessário para as finalidades informadas, usando dados pertinentes, proporcionais e não excessivos. Há outras bases legais além do consentimento, e a lei se aplica a entes públicos e privados.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sg61', 'seguranca', 'Médio', 'Um ataque DDoS que deixa um site fora do ar para usuários legítimos afeta principalmente qual propriedade da segurança da informação?', '["Confidencialidade","Integridade","Disponibilidade","Irretratabilidade","Autenticidade"]'::jsonb, 2, 'A disponibilidade garante que dados e serviços estejam acessíveis quando necessários; o DDoS esgota recursos e torna o serviço indisponível. Confidencialidade protege contra acesso indevido; integridade evita alteração não autorizada; autenticidade confirma a origem das informações.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('bd58', 'bd-prog', 'Fácil', 'Em SQL, qual função de agregação retorna o número de registros (linhas) de uma consulta?', '["SOMA()","MÉDIA()","COUNT()","MÁXIMO()","ROUND()"]'::jsonb, 2, 'COUNT() conta linhas/registros de um conjunto ou grupo (ex.: SELECT COUNT(*) FROM alunos). SOMA/AVG/MAX calculam soma, média e máximo; ROUND arredonda valores.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('bd59', 'bd-prog', 'Médio', 'Em SQL, qual comando adiciona uma nova coluna a uma tabela já existente?', '["ALTER TABLE tabela ADD coluna tipo;","INSERT INTO tabela VALUES (coluna);","UPDATE tabela SET coluna = tipo;","CREATE ROW tabela ADD coluna;","SELECT ADD coluna FROM tabela;"]'::jsonb, 0, 'ALTER TABLE ... ADD (ou ADD COLUMN) altera a estrutura da tabela para incluir uma nova coluna. INSERT insere registros, UPDATE atualiza dados existentes e SELECT apenas consulta.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('bd60', 'bd-prog', 'Médio', 'No modelo relacional, um relacionamento N:N (muitos para muitos) entre duas tabelas é normalmente implementado por meio de:', '["duplicação de todos os registros das duas tabelas em uma única tabela.","uma tabela associativa (de junção) que contém chaves estrangeiras apontando para as chaves primárias das duas tabelas.","um campo do tipo texto contendo os nomes das entidades relacionadas.","uma chave primária composta apenas por valores aleatórios, sem relação com as entidades.","índices sem restrições de integridade referencial."]'::jsonb, 1, 'Um relacionamento N:N exige, na modelagem relacional, uma terceira tabela (associativa/junção) com chaves estrangeiras para as duas entidades; sua chave primária pode ser composta por essas FKs (ou ter um identificador próprio). Duplicar dados ou usar texto livre compromete integridade e normalização.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('bd61', 'bd-prog', 'Fácil', 'Qual estrutura de dados opera no princípio LIFO (Last In, First Out — último a entrar, primeiro a sair)?', '["Fila","Pilha","Lista circular apenas","Árvore binária de busca","Tabela hash"]'::jsonb, 1, 'A pilha segue LIFO: o último elemento inserido é o primeiro a ser removido (ex.: Ctrl+Z, chamadas de funções). A fila segue FIFO (primeiro a entrar, primeiro a sair).')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('bd62', 'bd-prog', 'Médio', 'Em programação, qual algoritmo busca um elemento em um vetor ORDENADO dividindo o intervalo de busca pela metade a cada comparação?', '["Busca sequencial linear","Busca binária","Ordenação por bolha (bubble sort)","Algoritmo de Dijkstra","Hash linear"]'::jsonb, 1, 'A busca binária compara o elemento com o valor central do vetor ordenado e descarta metade do intervalo a cada passo, tendo complexidade O(log n). A busca sequencial percorre os elementos um a um, O(n).')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('bd63', 'bd-prog', 'Médio', 'Em SQL, qual operador combina os resultados de duas consultas, removendo registros duplicados?', '["UNION ALL","UNION","JOIN","INTERSECT ALL","EXCEPT ALL"]'::jsonb, 1, 'UNION une os resultados de dois SELECTs e elimina duplicados; UNION ALL mantém os duplicados. JOIN combina colunas de tabelas diferentes; INTERSECT retorna a interseção e EXCEPT a diferença.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ia51', 'ia', 'Fácil', 'Em Inteligência Artificial, o termo aprendizado profundo (deep learning) refere-se a:', '["um método de criptografia utilizado para proteger redes neurais.","modelos baseados em redes neurais com múltiplas camadas, capazes de aprender representações complexas a partir de grandes volumes de dados.","um conjunto de regras manuais definidas por especialistas para substituir o aprendizado de máquina.","um banco de dados relacional usado para armazenar prompts.","uma técnica de compactação de arquivos de imagem."]'::jsonb, 1, 'Deep learning é um subcampo do machine learning baseado em redes neurais artificiais com muitas camadas, que aprendem representações hierárquicas dos dados (imagens, áudio, texto). Não é regra manual, banco de dados nem criptografia.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ia52', 'ia', 'Médio', 'A validação cruzada (cross-validation) em machine learning é utilizada para:', '["aumentar a quantidade de dados de treinamento sem custo.","avaliar o desempenho do modelo de forma mais robusta, particionando os dados em diferentes subconjuntos de treino e validação.","criptografar o dataset antes do treinamento.","garantir que o modelo nunca cometa erros em produção.","eliminar a necessidade de dados de teste."]'::jsonb, 1, 'A validação cruzada (ex.: k-fold) divide os dados em k partes e alterna quais são usadas para treino e validação, gerando uma estimativa mais confiável do desempenho e reduzindo a dependência de uma única divisão. Não elimina a necessidade de um conjunto de teste final nem garante erro zero.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ia53', 'ia', 'Médio', 'Em IA generativa, a técnica RAG (Retrieval-Augmented Generation) consiste em:', '["treinar um modelo do zero sempre que uma nova pergunta é feita.","buscar informações em uma base de conhecimento externa e fornecê-las ao modelo para apoiar a geração de uma resposta mais contextualizada.","substituir o modelo de linguagem por um banco de dados relacional.","impedir o uso de prompts pelos usuários.","gerar apenas imagens a partir de texto, sem uso de dados externos."]'::jsonb, 1, 'RAG combina recuperação de informações (retrieval) com geração: o sistema consulta uma base de documentos (ex.: políticas internas, manuais) e insere os trechos relevantes no contexto do LLM, melhorando precisão e atualidade sem necessariamente retreinar o modelo.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ia54', 'ia', 'Médio', 'No Processamento de Linguagem Natural (PLN), a tokenização é a etapa que consiste em:', '["traduzir automaticamente o texto para outro idioma.","dividir o texto em unidades menores (tokens), como palavras ou subpalavras, para que possa ser processado pelo modelo.","remover automaticamente todas as pontuações e acentos do texto original.","criptografar o texto para preservar a privacidade das conversas.","resumir o texto em uma única frase."]'::jsonb, 1, 'Tokenização é a segmentação do texto em tokens (palavras, subpalavras ou caracteres), passo fundamental para representar a linguagem em números compreensíveis pelos modelos. Tradução, resumo e remoção de pontuação são tarefas ou etapas distintas.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ia55', 'ia', 'Médio', 'No contexto de IA responsável, a explicabilidade (XAI) é importante porque:', '["permite que o modelo explique suas respostas em qualquer idioma.","ajuda a compreender como o modelo chegou a uma decisão ou resposta, apoiando auditoria, transparência e confiança.","elimina completamente os vieses dos dados de treinamento.","substitui a supervisão humana na tomada de decisões críticas.","garante que o modelo nunca produza informações incorretas."]'::jsonb, 1, 'A explicabilidade busca tornar compreensíveis os critérios e fatores que influenciam as decisões dos modelos, auxiliando auditoria, prestação de contas e uso confiável. Ela não elimina vieses nem erros, nem dispensa revisão humana.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ia56', 'ia', 'Fácil', 'A engenharia de prompts (prompt engineering) consiste em:', '["desenvolver hardware específico para executar modelos de IA.","estruturar instruções, contexto e exemplos de modo a orientar o modelo generativo a produzir respostas mais precisas e úteis.","criar bancos de dados relacionais para armazenar respostas de IA.","remover a necessidade de dados de treinamento dos LLMs.","garantir juridicamente que toda resposta gerada esteja correta."]'::jsonb, 1, 'Prompt engineering é a prática de elaborar e ajustar instruções, contexto, exemplos e restrições para obter melhores respostas do modelo generativo. Não envolve hardware, bancos de dados nem garante correção automática das respostas.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sp55', 'suporte', 'Fácil', 'No contexto da ITIL, a função do Service Desk é:', '["desenvolver novos sistemas operacionais para a organização.","atuar como ponto único de contato (SPOC) entre os usuários e a área de TI, registrando e encaminhando chamados.","realizar auditorias contábeis nos contratos de TI.","definir a arquitetura física dos servidores.","substituir o processo de gerenciamento de mudanças."]'::jsonb, 1, 'O Service Desk é o ponto único de contato para usuários de TI, recebendo, registrando, classificando e acompanhando incidentes e requisições, além de fornecer comunicação. Não define arquitetura nem substitui gestão de mudanças.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sp56', 'suporte', 'Médio', 'A métrica MTBF (Mean Time Between Failures) indica:', '["o tempo médio gasto para restaurar um serviço após uma falha.","o tempo médio entre ocorrências de falhas de um equipamento ou serviço, relacionado à sua confiabilidade.","a quantidade média de chamados abertos por dia.","o percentual de chamados resolvidos no primeiro contato.","o tempo médio de espera do usuário na fila de atendimento."]'::jsonb, 1, 'MTBF (tempo médio entre falhas) mede a confiabilidade: quanto maior, mais tempo o ativo/serviço opera sem falhar. O tempo médio de reparo/restauração é o MTTR; chamados por dia, resolução no primeiro contato (FCR) e espera são outras métricas de suporte.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sp57', 'suporte', 'Médio', 'Na ITIL, a prioridade de um incidente ou chamado é normalmente determinada pela combinação de:', '["impacto (importância para o negócio) e urgência (tempo disponível para resolvê-lo).","nome do usuário e departamento em que ele trabalha.","quantidade de anexos e tamanho da mensagem.","ordem alfabética dos chamados e hora de abertura.","custo do equipamento e marca do fabricante."]'::jsonb, 0, 'A prioridade resulta da matriz de impacto x urgência: impacto é a extensão do efeito no negócio e urgência é a rapidez necessária para resolver. Assim, incidentes com alto impacto e alta urgência são priorizados.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sp58', 'suporte', 'Médio', 'De acordo com a LGPD, o encarregado (DPO) tem, entre outras atribuições, a função de:', '["decidir unilateralmente sobre as finalidades do tratamento de dados.","atuar como canal de comunicação entre os titulares, o controlador e a ANPD, orientando sobre boas práticas e recebendo reclamações.","executar exclusivamente a manutenção dos equipamentos de rede.","substituir o controlador na definição dos dados coletados.","representar a empresa em processos judiciais trabalhistas."]'::jsonb, 1, 'O encarregado (DPO) é indicado pelo controlador para ser o canal de comunicação com titulares e a ANPD, orientar funcionários sobre proteção de dados, receber comunicações e reclamações, além de desempenhar outras atribuições previstas. A decisão sobre finalidades e controle é do controlador.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sp59', 'suporte', 'Médio', 'Segundo a LGPD, dado anonimizado é aquele que:', '["pode ser facilmente identificado por qualquer pessoa, pois contém o CPF do titular.","perde a possibilidade de identificação de uma pessoa natural, considerando os meios técnicos razoáveis disponíveis.","é armazenado apenas em papel, sem registro eletrônico.","se refere exclusivamente a dados financeiros de empresas.","exige consentimento expresso para qualquer operação."]'::jsonb, 1, 'Dado anonimizado é aquele que não permite identificar a pessoa natural diretamente ou por meios razoáveis, deixando de ser considerado dado pessoal para a LGPD, salvo se o processo de anonimização puder ser revertido. A lei dispõe sobre dados pessoais, não apenas financeiros.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sp60', 'suporte', 'Fácil', 'No suporte técnico remoto, uma ferramenta de acesso remoto autorizado permite ao técnico:', '["instalar malware no computador do usuário sem seu conhecimento.","visualizar e controlar a tela do computador do usuário, com sua autorização, para diagnosticar e solucionar problemas sem deslocamento.","alterar fisicamente as peças do computador à distância.","acessar câmeras e microfones de qualquer usuário sem consentimento.","substituir o backup permanente dos dados do usuário."]'::jsonb, 1, 'Ferramentas de acesso remoto (ex.: TeamViewer, AnyDesk, Área de Trabalho Remota) permitem ao técnico ver e interagir com o equipamento do usuário, mediante autorização, agilizando suporte e diagnósticos. Elas não substituem backup nem permitem ações físicas.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('hw62', 'hardware', 'Médio', 'Em uma fonte de alimentação de computador, o selo 80 Plus indica que o componente:', '["possui certificação de segurança contra curtos-circuitos.","apresenta eficiência energética mínima de 80% na conversão de energia, variando conforme o nível (Bronze, Prata, Ouro etc.).","fornece 80% a mais de potência que sua capacidade nominal.","funciona apenas com tensão de 220 V.","dispensa ventoinha e dissipação de calor."]'::jsonb, 1, 'O selo 80 Plus certifica a eficiência da fonte na conversão de CA em CC: no mínimo 80% de eficiência em cargas típicas, com níveis superiores (Bronze, Prata, Ouro, Platina, Titânio). Não indica potência extra, tensão exclusiva nem dispensa de refrigeração.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('hw63', 'hardware', 'Médio', 'Na memória RAM, o modo dual channel (dois canais) caracteriza-se por:', '["utilizar apenas um módulo de memória, dividido em duas partes.","instalar dois módulos em canais independentes da placa-mãe, permitindo maior banda de transferência de dados.","aumentar a capacidade da memória ROM do computador.","substituir a memória cache do processador.","impedir o uso da memória virtual pelo sistema operacional."]'::jsonb, 1, 'O dual channel usa dois (ou mais) módulos em canais de memória independentes, possibilitando transferências em paralelo e aumentando a taxa de transferência teórica. Não altera a ROM, não substitui cache nem impede a memória virtual.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('hw64', 'hardware', 'Médio', 'A tecnologia de multithreading simultâneo (como o Hyper-Threading) permite que:', '["um único núcleo físico execute duas threads simultaneamente, sendo visto pelo sistema como núcleos lógicos adicionais.","o processador funcione sem memória RAM.","a placa de vídeo execute instruções do processador.","o computador tenha dois sistemas operacionais ao mesmo tempo.","a memória cache seja convertida em memória principal."]'::jsonb, 0, 'O multithreading simultâneo duplica certos recursos internos do núcleo para que duas threads sejam executadas ao mesmo tempo em um mesmo núcleo físico, apresentando núcleos lógicos extras ao sistema. Não elimina RAM nem se confunde com virtualização de sistemas.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('hw65', 'hardware', 'Médio', 'Um computador liga normalmente (ventoinhas e LEDs ativos), mas o monitor exibe ''sem sinal''. Qual é o primeiro procedimento de diagnóstico mais adequado?', '["Formatar o sistema operacional imediatamente.","Trocar a fonte de alimentação antes de qualquer verificação.","Verificar a conexão do cabo de vídeo, a entrada selecionada no monitor e testar com outro cabo/monitor, além de conferir o encaixe da placa de vídeo.","Substituir todos os módulos de memória RAM de uma vez.","Atualizar o navegador de internet."]'::jsonb, 2, 'Antes de trocar peças ou formatar, devem-se isolar as causas mais simples: cabo de vídeo solto/defeituoso, entrada errada no monitor (HDMI/DisplayPort), monitor desligado e má conexão da placa de vídeo. Testes com outro cabo/monitor e a observação de bipes da BIOS ajudam a identificar o problema.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('hw66', 'hardware', 'Médio', 'Nos discos rígidos e SSDs, a tecnologia S.M.A.R.T. tem como finalidade:', '["aumentar automaticamente a capacidade de armazenamento do disco.","criptografar os arquivos do disco com chave do fabricante.","monitorar indicadores de saúde do disco, como erros, temperatura e setores realocados, alertando sobre possível falha.","sincronizar os arquivos com a nuvem.","impedir a instalação de sistemas operacionais não licenciados."]'::jsonb, 2, 'S.M.A.R.T. (Self-Monitoring, Analysis and Reporting Technology) coleta e reporta indicadores internos do disco (erros de leitura/escrita, setores realocados, temperatura, horas de uso), permitindo tomar backup e substituir o dispositivo antes de uma falha total.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('hw67', 'hardware', 'Fácil', 'Sobre o padrão USB (Universal Serial Bus), assinale a opção CORRETA:', '["Só permite conectar dispositivos com o computador desligado.","Permite conexão a quente (plug and play) e, em muitos casos, fornece energia elétrica ao dispositivo conectado.","Transmite apenas sinais de vídeo, não sendo usado para dados.","Não suporta a conexão de teclados, mouses ou impressoras.","Foi projetado exclusivamente para conectar cabos de rede Ethernet."]'::jsonb, 1, 'O USB permite conectar e desconectar dispositivos com o computador ligado (plug and play), transmite dados e fornece alimentação elétrica (5 V em versões clássicas; Power Delivery em USB-C). É usado por teclados, mouses, impressoras, pendrives e diversos periféricos.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('so61', 'so', 'Fácil', 'No Linux, qual comando é utilizado para exibir no terminal o conteúdo de um arquivo de texto?', '["cat","mkdir","touch","cd","chmod"]'::jsonb, 0, 'cat concatena e mostra o conteúdo de arquivos no terminal (ex.: cat registro.log). mkdir cria diretórios, touch cria/altera arquivos, cd muda de diretório e chmod altera permissões.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('so62', 'so', 'Médio', 'No Linux, o comando ps aux é utilizado para:', '["exibir o espaço livre em disco.","listar os processos em execução no sistema, com detalhes como usuário, PID e consumo de recursos.","compactar os arquivos do diretório atual.","listar o conteúdo de um arquivo de texto.","alterar o endereço IP da interface de rede."]'::jsonb, 1, 'ps exibe processos; as opções aux mostram todos os processos de todos os usuários, com detalhes como usuário, PID, %CPU, %MEM e comando. Espaço em disco é df; compactar é tar/gzip; listar arquivos é ls; IP é configurado com ip/ifconfig.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('so63', 'so', 'Médio', 'No Windows 10/11 Pro/Enterprise, qual ferramenta administrativa permite configurar políticas de segurança e restrições para usuários e computadores locais?', '["Gerenciador de Tarefas","Editor de Política de Grupo (gpedit.msc)","Calculadora","Bloco de Notas","Painel de Controle de Energia"]'::jsonb, 1, 'O Editor de Política de Grupo Local (gpedit.msc) permite aplicar políticas administrativas em computadores locais, como restrições de senha, bloqueio de painéis e regras de atualização. Em edições Home, o recurso não está disponível nativamente (pode-se usar o Registro).')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('so64', 'so', 'Fácil', 'No Windows, qual comando pode ser executado na caixa Executar (Win+R) para abrir o Editor do Registro?', '["cmd","msconfig","regedit","explorer","taskmgr"]'::jsonb, 2, 'regedit abre o Editor do Registro do Windows. cmd abre o Prompt de Comando; msconfig abre a Configuração do Sistema; explorer abre o Explorador de Arquivos; taskmgr abre o Gerenciador de Tarefas.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('so65', 'so', 'Fácil', 'Em sistemas operacionais, o kernel (núcleo) é:', '["um programa de edição de textos instalado por padrão.","o componente central que gerencia recursos de hardware (CPU, memória, dispositivos) e oferece serviços aos programas, operando com privilégios elevados.","o navegador de internet do sistema.","um tipo de sistema de arquivos usado apenas no Windows.","um periférico responsável por armazenar dados permanentemente."]'::jsonb, 1, 'O kernel é o núcleo do sistema operacional: controla processos, memória, sistema de arquivos, rede e drivers, mediando o acesso do software ao hardware em modo privilegiado. Navegador, editor de texto e sistema de arquivos são componentes ou softwares distintos.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('so66', 'so', 'Difícil', 'No Linux, qual arquivo armazena as senhas dos usuários na forma de hash, normalmente acessível apenas pelo usuário root?', '["/etc/passwd","/etc/shadow","/etc/hosts","/etc/fstab","/etc/group"]'::jsonb, 1, '/etc/shadow guarda os hashes das senhas e informações de expiração, com permissão restrita ao root. /etc/passwd contém dados públicos das contas (sem senha legível), /etc/hosts mapeia nomes/IPs locais, /etc/fstab define montagens e /etc/group lista grupos.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('rd64', 'redes', 'Médio', 'A rede 172.16.0.0/16 foi dividida em sub-redes /24. Quantas sub-redes /24 podem ser criadas?', '["16","64","128","256","512"]'::jsonb, 3, 'A rede /16 usa 16 bits para rede; cada sub-rede /24 adiciona 8 bits de sub-rede. Logo, 2^8 = 256 sub-redes /24 possíveis, cada uma com 254 endereços utilizáveis para hosts.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('rd65', 'redes', 'Médio', 'Qual protocolo é utilizado para monitorar e gerenciar dispositivos de rede, coletando estatísticas e recebendo alertas (traps) de switches e roteadores?', '["SNMP","SMTP","NTP","FTP","DNS"]'::jsonb, 0, 'SNMP (Simple Network Management Protocol) permite consultar e receber informações de dispositivos gerenciáveis (agentes) por meio de uma estação de gerência, incluindo alertas chamados traps. SMTP é e-mail, NTP sincroniza relógio, FTP transfere arquivos e DNS resolve nomes.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('rd66', 'redes', 'Médio', 'Sobre cabos de par trançado (UTP) e fibra óptica, assinale a opção CORRETA:', '["A fibra óptica transmite dados por pulsos de luz, oferecendo maior alcance e imunidade a interferências eletromagnéticas que o UTP.","O UTP transmite sinais luminosos e a fibra óptica transmite sinais elétricos.","Ambos são totalmente imunes a interferências eletromagnéticas.","A fibra óptica é mais suscetível a ruídos elétricos porque não possui blindagem metálica.","O cabo UTP é utilizado apenas em redes de longa distância entre cidades."]'::jsonb, 0, 'A fibra óptica usa luz em vez de eletricidade, sendo imune a interferências eletromagnéticas e adequada a maiores distâncias e taxas. O par trançado UTP conduz sinais elétricos e sofre mais com EMI, mas é barato e adequado a LANs. Redes metropolitanas de longa distância usam fibra, não UTP.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('rd67', 'redes', 'Médio', 'No modelo OSI, a camada responsável pela tradução de formatos de dados, compressão e criptografia é a camada de:', '["Apresentação","Sessão","Transporte","Rede","Enlace de dados"]'::jsonb, 0, 'A camada de apresentação (camada 6) trata da sintaxe e representação dos dados: conversão de formatos (ex.: ASCII/Unicode), compressão e criptografia. A sessão gerencia diálogos; transporte segmenta e controla fluxo; rede endereça por IP; enlace trata quadros/MAC.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('rd68', 'redes', 'Médio', 'No Windows, qual comando exibe a tabela ARP, mostrando o mapeamento entre endereços IP e endereços MAC conhecidos na rede local?', '["arp -a","ping -t","tracert","ipconfig /release","netstat -an"]'::jsonb, 0, 'arp -a lista as entradas da tabela ARP (IP ↔ MAC). ping testa conectividade (ICMP), tracert mostra a rota, ipconfig /release libera o IP DHCP e netstat -an lista conexões/portas abertas.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('rd69', 'redes', 'Médio', 'Qual protocolo é utilizado para transferir arquivos de forma segura entre cliente e servidor, aproveitando a criptografia da conexão SSH?', '["SFTP","TFTP","FTP","HTTP","SNMP"]'::jsonb, 0, 'SFTP (SSH File Transfer Protocol) transfere arquivos sobre uma sessão SSH criptografada, garantindo confidencialidade e autenticação. FTP é textual/sem criptografia; TFTP é simples e sem segurança; HTTP/SNMP não são protocolos de transferência de arquivos.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ae60', 'escritorio', 'Médio', 'No Excel, o recurso Atingir Meta (Goal Seek) é utilizado para:', '["ordenar os dados de uma tabela em ordem alfabética.","encontrar o valor de uma célula de entrada necessário para que uma fórmula atinja um resultado desejado.","gerar automaticamente gráficos de barras.","comparar duas planilhas e destacar diferenças.","criptografar a pasta de trabalho com senha."]'::jsonb, 1, 'O Atingir Meta ajusta iterativamente uma célula de entrada até que uma fórmula dependente dela atinja o valor desejado (ex.: qual taxa de juros gera a meta de parcela). Ordenação, gráficos, comparação e criptografia são outros recursos.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ae61', 'escritorio', 'Médio', 'No Excel, uma macro (VBA) tem como finalidade:', '["substituir o sistema operacional do computador.","automatizar tarefas repetitivas por meio de uma sequência de comandos, que pode ser gravada ou escrita no editor do VBA.","aumentar a capacidade física da memória RAM.","impedir a abertura de planilhas da internet.","realizar backup automático na nuvem sem conexão."]'::jsonb, 1, 'Macros são procedimentos automatizados (linguagem VBA no Excel) usados para executar tarefas repetitivas, como formatar relatórios ou consolidar dados. Podem ser criadas pelo Gravador de Macros ou pelo editor VBA, com atenção à segurança (arquivos habilitados para macros).')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ae62', 'escritorio', 'Fácil', 'No Microsoft Word (ou LibreOffice Writer), qual recurso permite inserir textos e informações que se repetem no topo ou na parte inferior de todas as páginas do documento?', '["Cabeçalho e rodapé","Mala direta","Pincel de formatação","Controle de alterações","Caixa de texto"]'::jsonb, 0, 'Cabeçalho e rodapé são áreas reservadas para conteúdo repetido no topo/parte inferior das páginas (títulos, numeração, data, logotipos). Mala direta gera documentos personalizados; pincel de formatação copia formatação; controle de alterações registra revisões.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ae63', 'escritorio', 'Fácil', 'No Microsoft Word, a ferramenta Pincel de Formatação serve para:', '["copiar a formatação de um texto ou objeto e aplicá-la a outro elemento.","corrigir a ortografia de todo o documento.","inserir uma tabela com cálculo automático.","salvar o documento em PDF automaticamente.","comparar a versão atual com outra cópia do arquivo."]'::jsonb, 0, 'O Pincel de Formatação copia características de formatação (fonte, tamanho, cor, parágrafo) do elemento de origem e as aplica ao destino; com duplo clique, permanece ativo para vários usos. Correção ortográfica, tabelas, PDF e comparação são funções distintas.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ae64', 'escritorio', 'Médio', 'No PowerPoint, o recurso Anotações do Apresentador (notas) permite:', '["editar o conteúdo do slide simultaneamente em todos os computadores da sala.","registrar lembretes e um roteiro visível ao apresentador durante a apresentação, sem serem exibidos nos slides projetados.","criptografar os arquivos de mídia da apresentação.","transformar os slides em uma planilha do Excel.","bloquear a alteração do tema por outros usuários."]'::jsonb, 1, 'As anotações do apresentador aparecem na tela do palestrante (Modo Apresentador) junto com o slide atual, o próximo slide e o cronômetro, mas não são projetadas para o público. Servem de apoio ao roteiro da apresentação.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ae65', 'escritorio', 'Médio', 'No PowerPoint, para exibir a apresentação continuamente em loop, até que o usuário pressione Esc, é necessário configurar na guia Configurar Apresentação de Slides:', '["a opção de ocultar todos os slides.","a apresentação em modo contínuo (quiosque/loop) com transição automática definida.","o salvamento automático em formato .docx.","o bloqueio de edição com senha forte.","a conversão de todos os slides em imagens estáticas."]'::jsonb, 1, 'Na caixa Configurar Apresentação de Slides, escolhe-se Apresentar em quiosque/loop contínuo e ativa-se o avanço automático dos slides (com tempos definidos nas transições), até que se pressione Esc. Bloqueio de edição/criptografia são configurações separadas.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('in58', 'internet', 'Fácil', 'No protocolo HTTP, qual método é utilizado para solicitar a representação de um recurso, sem alterar o estado no servidor?', '["GET","POST","PUT","DELETE","PATCH"]'::jsonb, 0, 'GET é um método seguro e idempotente: recupera dados do servidor sem modificar seu estado (ideal para consultas). POST cria/envia dados, PUT substitui um recurso, PATCH altera parcialmente e DELETE remove.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('in59', 'internet', 'Médio', 'Na URL https://www.gov.br/pi/noticias?pagina=2#topo, o trecho ''?pagina=2'' corresponde:', '["ao esquema/protocolo utilizado na conexão.","ao nome do domínio da página.","aos parâmetros de consulta (query string) enviados ao servidor.","ao caminho do recurso no servidor.","à âncora que aponta para uma seção interna da página."]'::jsonb, 2, 'O que vem após ''?'' é a query string, composta por pares chave=valor (?pagina=2) enviados ao servidor. ''https'' é o esquema, ''www.gov.br'' o domínio, ''/pi/noticias'' o caminho e ''#topo'' a âncora/fragmento interno.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('in60', 'internet', 'Médio', 'O modelo IaaS (Infrastructure as a Service) caracteriza-se por:', '["disponibilizar aplicativos prontos pela internet, como webmail.","fornecer recursos de infraestrutura virtualizados (máquinas virtuais, armazenamento, redes) sob demanda, cabendo ao cliente gerenciar o sistema operacional e as aplicações.","oferecer apenas plataformas de desenvolvimento gerenciadas, sem acesso ao sistema operacional.","exigir que toda a infraestrutura permaneça nos servidores físicos do cliente.","ser um modelo de rede local que dispensa a internet."]'::jsonb, 1, 'IaaS entrega infraestrutura computacional sob demanda (VMs, discos, redes virtuais). O provedor cuida do hardware/virtualização e o cliente gerencia sistema operacional, middlewares e aplicações. Aplicativos prontos são SaaS; plataformas gerenciadas são PaaS.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('in61', 'internet', 'Médio', 'Ao usar uma rede Wi-Fi pública (como a de um aeroporto ou hotel) para acessar serviços sensíveis, qual conduta é mais segura?', '["Confiar na rede por ser pública e dispensar HTTPS.","Realizar transações bancárias sem qualquer proteção adicional, pois redes Wi-Fi são criptografadas por padrão.","Evitar acessar dados sensíveis ou utilizar uma VPN confiável, além de verificar o HTTPS e desativar o compartilhamento automático de arquivos.","Desligar o firewall do notebook para melhorar a velocidade.","Compartilhar a senha da rede com outros usuários sempre que possível."]'::jsonb, 2, 'Redes Wi-Fi públicas podem ser monitoradas ou falsas (evil twin). O mais seguro é evitar operações sensíveis, usar VPN confiável (criptografa o tráfego) e sempre verificar HTTPS; também se recomenda desativar compartilhamento e manter firewall ativo.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('in62', 'internet', 'Fácil', 'O que é spam em um serviço de correio eletrônico e qual medida ajuda a lidar com ele?', '["É um recurso de backup de mensagens; deve ser ativado sempre.","É uma mensagem não solicitada, geralmente enviada em massa com fins comerciais ou maliciosos; usar filtros antispam e marcar como lixo eletrônico ajuda a contê-lo.","É um tipo de anexo criptografado; deve ser aberto para verificação.","É a pasta de rascunhos do cliente de e-mail.","É uma atualização automática do servidor de e-mail."]'::jsonb, 1, 'Spam é o envio massivo de mensagens não solicitadas, frequentemente com propaganda ou conteúdo malicioso. Filtros antispam, marcar como lixo eletrônico e nunca clicar em links/anexos suspeitos são medidas recomendadas.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sg62', 'seguranca', 'Médio', 'Um ataque de dicionário contra uma senha caracteriza-se por:', '["testar todas as combinações possíveis de caracteres de forma exaustiva.","tentar adivinhar a senha utilizando uma lista de palavras, nomes e combinações comuns previamente montada.","explorar falhas no protocolo HTTPS.","sobrescrever os dados do disco com zeros.","interceptar pacotes de rede com ARP spoofing."]'::jsonb, 1, 'O ataque de dicionário usa um arquivo (dicionário) com palavras e senhas comuns para tentar o acesso, sendo diferente da força bruta, que testa combinações exaustivas de caracteres. Senhas longas, aleatórias e únicas com MFA reduzem esse risco.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sg63', 'seguranca', 'Médio', 'Na assinatura digital de um documento, o signatário geralmente utiliza:', '["a chave pública para cifrar o documento e a chave privada para decifrá-lo.","uma função de hash do documento combinada com criptografia assimétrica, cifrando o resumo com sua chave privada.","apenas criptografia simétrica com uma chave compartilhada entre todos os usuários.","um antivírus atualizado que valida o documento no servidor.","um certificado de firewall instalado no navegador."]'::jsonb, 1, 'A assinatura digital gera o hash (resumo) do documento e cifra esse resumo com a chave privada do signatário. O receptor recalcula o hash e verifica a assinatura com a chave pública, garantindo autenticidade, integridade e não repúdio. Cifrar com chave pública é usado em confidencialidade, não na assinatura.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sg64', 'seguranca', 'Médio', 'Comparando backup diferencial e incremental, o backup diferencial caracteriza-se por:', '["copiar apenas os dados alterados desde o último backup (completo ou diferencial), como no incremental.","copiar todos os dados alterados desde o último backup completo, o que torna a restauração mais simples que no incremental.","copiar apenas os dados excluídos desde o último backup completo.","não permitir combinação com backup completo.","substituir o backup completo em todas as situações."]'::jsonb, 1, 'O backup diferencial copia todos os arquivos alterados desde o último backup completo; assim, para restaurar basta o último completo e o último diferencial. O incremental copia apenas o que mudou desde o backup anterior (completo ou incremental), exigindo encadear vários conjuntos na restauração; tende a ser mais rápido de gerar, mas mais complexo de restaurar.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sg65', 'seguranca', 'Médio', 'A segmentação de rede com VLANs e zona desmilitarizada (DMZ) contribui para a segurança porque:', '["elimina a necessidade de firewall e antivírus.","separa grupos de dispositivos e isola serviços expostos à internet em uma DMZ, limitando a movimentação lateral de ataques.","criptografa automaticamente todos os dados dos usuários.","impede qualquer acesso legítimo à internet.","substitui a autenticação de usuários na rede."]'::jsonb, 1, 'VLANs separam logicamente setores da rede (ex.: financeiro, visitantes, servidores), e a DMZ isola servidores públicos da rede interna. Isso reduz o alcance de um invasor (movimentação lateral) e contém incidentes, mas não dispensa firewall, antivírus, autenticação ou criptografia.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sg66', 'seguranca', 'Fácil', 'Qual conjunto de práticas ajuda a reduzir o risco de ataques de ransomware?', '["Manter backups atualizados e preferencialmente offline (regra 3-2-1), aplicar atualizações de segurança e evitar abrir anexos/links suspeitos.","Desativar atualizações e antivírus para melhorar o desempenho.","Utilizar a mesma senha forte para todos os sistemas.","Conectar todos os backups à rede permanentemente sem proteção.","Pagar o resgate para garantir a recuperação dos dados."]'::jsonb, 0, 'A recomendação é manter backups atualizados e isolados (offline/off-site), atualizar sistemas e softwares, usar antivírus/EDR, treinar usuários e desconfiar de anexos e links. Pagar resgate não garante recuperação e incentiva os criminosos.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sg67', 'seguranca', 'Médio', 'Ao identificar um incidente de segurança em uma estação de trabalho (por exemplo, infecção por malware), qual é uma conduta adequada como primeira resposta?', '["Continuar usando a máquina normalmente e excluir o antivírus.","Isolar o equipamento da rede, preservar as evidências e comunicar imediatamente a equipe de segurança da informação.","Formatar o computador antes de qualquer registro e sem comunicar a ninguém.","Enviar as senhas comprometidas por e-mail para toda a empresa.","Desligar todos os servidores da organização."]'::jsonb, 1, 'O primeiro passo é conter o incidente (isolar a máquina da rede), registrar/preservar evidências e acionar o time responsável para análise e remediação, seguindo o plano de resposta a incidentes. Formatar sem registro destrói evidências; ações drásticas indiscriminadas podem causar mais danos.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('bd64', 'bd-prog', 'Médio', 'Em SQL, a função COALESCE(coluna, ''Sem valor'') é utilizada para:', '["substituir todos os valores da coluna por ''Sem valor''.","retornar o primeiro valor não nulo da lista de expressões, exibindo ''Sem valor'' quando a coluna for nula.","somar os valores não nulos da coluna.","ordenar a coluna em ordem alfabética.","criar uma restrição de chave estrangeira."]'::jsonb, 1, 'COALESCE retorna a primeira expressão não nula entre seus argumentos; assim, COALESCE(coluna, ''Sem valor'') mostra o conteúdo da coluna ou o texto padrão quando ela é NULL. Não altera dados, não soma nem ordena.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('bd65', 'bd-prog', 'Médio', 'Em SQL, qual é a diferença entre os comandos DROP TABLE e TRUNCATE TABLE?', '["DROP TABLE remove todos os registros e mantém a estrutura da tabela; TRUNCATE TABLE exclui a tabela.","TRUNCATE TABLE exclui a tabela e sua estrutura; DROP TABLE apenas apaga os registros.","DROP TABLE exclui a tabela e sua estrutura; TRUNCATE TABLE remove todos os registros, mantendo a estrutura.","Ambos são idênticos em efeito e desempenho.","TRUNCATE TABLE só pode ser usado em tabelas com chave estrangeira, e DROP TABLE em views."]'::jsonb, 2, 'DROP TABLE exclui a tabela como objeto (dados, estrutura, índices e permissões). TRUNCATE TABLE remove rapidamente todas as linhas, mantendo a definição da tabela. DELETE também remove linhas, mas linha a linha e podendo ser filtrado com WHERE.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('bd66', 'bd-prog', 'Médio', 'Na normalização de bancos de dados relacionais, a Segunda Forma Normal (2FN) exige que a tabela esteja na 1FN e que:', '["todos os atributos sejam compostos por listas de valores.","todos os atributos não-chave dependam da chave primária inteira, eliminando dependências parciais.","exista apenas uma tabela no banco de dados.","todas as colunas possuam a mesma quantidade de caracteres.","não existam chaves estrangeiras."]'::jsonb, 1, 'A 2FN exige que a tabela esteja na 1FN e que nenhum atributo não-chave dependa apenas de parte da chave primária (quando a chave é composta), eliminando dependências parciais. A 3FN elimina dependências transitivas.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('bd67', 'bd-prog', 'Médio', 'Em programação, a passagem de parâmetro por referência diferencia-se da passagem por valor porque:', '["na passagem por valor, alterações no parâmetro dentro da função não afetam a variável original; na passagem por referência, a função recebe um acesso ao endereço da variável e pode alterar seu valor original.","a passagem por valor não permite receber parâmetros em funções recursivas.","a passagem por referência só funciona com números inteiros.","ambas sempre impedem que a função modifique a variável original.","na passagem por referência, uma cópia independente do valor é criada na pilha."]'::jsonb, 0, 'Na passagem por valor, a função recebe uma cópia do argumento; alterações locais não refletem no original. Na passagem por referência, passa-se o endereço/referência da variável, permitindo que a função modifique o original. A cópia independente é característica da passagem por valor.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('bd68', 'bd-prog', 'Médio', 'Em programação, a recursão caracteriza-se por:', '["uma estrutura de repetição que nunca termina.","uma função que chama a si mesma para resolver versões menores do problema, necessitando de um caso base para evitar recursão infinita.","um tipo de banco de dados onde as tabelas referenciam a si mesmas.","um operador lógico que retorna verdadeiro quando as duas condições são falsas.","uma técnica de compactação de arquivos executáveis."]'::jsonb, 1, 'Recursão é uma função que se chama de dentro de si mesma para reduzir o problema até um caso base, que encerra as chamadas. Sem caso base, ocorre recursão infinita (estouro de pilha). Ex.: fatorial(n) = n * fatorial(n-1), com caso base fatorial(0) = 1.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ia57', 'ia', 'Médio', 'A diferença entre IA estreita (fraca) e IA geral (forte) é que:', '["a IA estreita é projetada para tarefas específicas, enquanto a IA geral teria capacidade ampla de aprender e executar qualquer tarefa intelectual humana.","a IA estreita só funciona sem computadores.","a IA geral já está amplamente disponível em assistentes comerciais atuais.","a IA estreita é sempre mais inteligente que a IA geral.","não existe diferença conceitual entre os termos."]'::jsonb, 0, 'IA estreita (narrow) é especializada em domínios específicos (reconhecimento de imagens, tradução, recomendação) e é o que existe hoje. IA geral (AGI) seria capaz de compreender e realizar qualquer tarefa cognitiva humana com flexibilidade; ainda é um objetivo teórico/de pesquisa.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ia58', 'ia', 'Médio', 'No fluxo de machine learning, o conjunto de validação é utilizado para:', '["guardar a resposta final do modelo em produção.","ajustar hiperparâmetros e acompanhar o desempenho durante o desenvolvimento, separado do conjunto de teste final.","substituir os dados de treinamento aumentando a quantidade de exemplos rotulados.","criptografar os dados usados pelo modelo.","garantir que o modelo não precise de dados de teste."]'::jsonb, 1, 'Os dados são divididos normalmente em treino (aprende os parâmetros), validação (seleciona hiperparâmetros/modelos e monitora overfitting) e teste (avaliação final imparcial). Usar o teste para ajustes contamina a avaliação; validação não cria rótulos nem substitui treino.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ia59', 'ia', 'Médio', 'Em uma classificação binária, um falso positivo ocorre quando o modelo:', '["prevê a classe positiva para um caso que na realidade é negativo.","prevê a classe negativa para um caso que na realidade é positivo.","acerta a classe positiva.","não gera saída para nenhuma classe.","elimina os dados de entrada."]'::jsonb, 0, 'Falso positivo (FP) é prever positivo quando o real é negativo (alarme falso). Falso negativo (FN) é prever negativo quando o real é positivo. Verdadeiros positivos/negativos são acertos; os FP/FN compõem a matriz de confusão e influenciam precisão e recall.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ia60', 'ia', 'Médio', 'Em modelos de linguagem generativos, o parâmetro temperatura controla:', '["a velocidade do processador usada na inferência.","o grau de aleatoriedade/diversidade das respostas geradas; valores baixos tendem a respostas mais determinísticas e altos a respostas mais variadas.","o tamanho máximo do vocabulário do modelo.","a criptografia dos dados de treinamento.","o número de camadas da rede neural."]'::jsonb, 1, 'A temperatura ajusta a distribuição de probabilidade sobre os próximos tokens: valores próximos de 0 tornam a geração mais previsível/repetitiva, enquanto valores maiores aumentam diversidade e criatividade (também o risco de incoerência). Não é hardware, vocabulário, criptografia nem arquitetura.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ia61', 'ia', 'Médio', 'No aprendizado por reforço (reinforcement learning), o modelo (agente) aprende principalmente por meio de:', '["dados rotulados manualmente com a resposta correta para cada exemplo.","tentativa e erro, recebendo recompensas ou penalidades conforme suas ações interagem com o ambiente.","regras fixas definidas por especialistas, sem interação com o ambiente.","agrupamento de dados semelhantes sem qualquer sinal de recompensa.","consultas a um banco de dados relacional."]'::jsonb, 1, 'No reinforcement learning, um agente age em um ambiente e recebe sinais de recompensa/penalidade, aprendendo uma política que maximiza a recompensa acumulada (ex.: robótica, jogos). Dados rotulados caracterizam aprendizado supervisionado; agrupamento sem rótulos é não supervisionado.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sp61', 'suporte', 'Médio', 'No contexto da ITIL, o Catálogo de Serviços de TI tem como finalidade:', '["listar apenas os chamados já encerrados.","relacionar os serviços de TI oferecidos, com informações como descrição, níveis de serviço e canais para solicitação.","definir a folha de pagamento da equipe de TI.","substituir o gerenciamento de incidentes.","armazenar as senhas dos usuários com criptografia."]'::jsonb, 1, 'O Catálogo de Serviços é a fonte única de informações sobre os serviços ativos da TI, descrevendo o que é oferecido, para quem, níveis acordados e como solicitar. Ele apoia o Service Desk e a gestão de portfólio; não substitui processos nem guarda senhas.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sp62', 'suporte', 'Médio', 'A métrica FCR (First Contact Resolution) mede:', '["o tempo total de inatividade de um servidor.","o percentual de chamados resolvidos já no primeiro contato, sem escalonamento ou retorno.","a quantidade de mudanças aprovadas por mês.","o número de usuários cadastrados no sistema.","o custo médio de cada equipamento de rede."]'::jsonb, 1, 'FCR (Resolução no Primeiro Contato) indica a proporção de chamados resolvidos no primeiro atendimento, sem precisar escalar para outro nível ou reabrir. É um indicador de eficiência do Service Desk.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sp63', 'suporte', 'Fácil', 'Ao orientar um usuário por telefone ou chat para solucionar um problema técnico, uma boa prática é:', '["usar o máximo de siglas e termos técnicos para demonstrar conhecimento.","explicar em linguagem simples e objetiva, confirmar o entendimento do usuário e registrar o procedimento e a solução no chamado.","resolver tudo sem registrar nada no sistema.","interromper o usuário sempre que ele fizer perguntas.","encerrar o chamado antes de confirmar se o problema foi resolvido."]'::jsonb, 1, 'A comunicação deve ser clara, cordial e sem jargões desnecessários, confirmando o entendimento e validando a solução com o usuário. Registrar o atendimento garante histórico, rastreabilidade e base de conhecimento.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sp64', 'suporte', 'Médio', 'Segundo a LGPD, o consentimento do titular para o tratamento de dados pessoais deve:', '["ser livre, informado e inequívoco, com finalidade específica, podendo ser revogado a qualquer momento pelo titular.","ser obtido de forma implícita por qualquer uso do site, sem informação.","ser irrevogável após a primeira coleta.","abranger todas as finalidades futuras sem necessidade de informar.","ser dispensado em todas as atividades comerciais."]'::jsonb, 0, 'O consentimento, quando for a base legal escolhida, deve ser fornecido por escrito ou por outro meio que demonstre manifestação livre, informada e inequívoca, para finalidades determinadas, e pode ser revogado a qualquer momento. Também existem outras bases legais que dispensam consentimento.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sp65', 'suporte', 'Médio', 'Em caso de incidente de segurança que possa acarretar risco ou dano relevante aos titulares, a LGPD determina que o controlador:', '["mantenha o caso em sigilo absoluto, sem comunicar ninguém.","comunique a ANPD e os titulares afetados em prazo razoável, com informações sobre a natureza dos dados, os riscos e as medidas adotadas.","apague todos os registros do incidente para evitar exposição.","comunique apenas aos acionistas da empresa.","só comunique após decisão judicial."]'::jsonb, 1, 'A LGPD (art. 48) prevê que o controlador comunique à ANPD e ao titular afetado a ocorrência de incidente de segurança que possa acarretar risco ou dano relevante, em prazo razoável, informando os dados envolvidos, os riscos e as medidas de mitigação, conforme regulamentação da ANPD.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('hw68', 'hardware', 'Médio', 'A memória ECC (Error-Correcting Code), comum em servidores e estações de trabalho, tem como principal finalidade:', '["aumentar a capacidade de armazenamento permanente do computador.","detectar e corrigir automaticamente erros de bit nos dados armazenados na memória, aumentando a confiabilidade.","substituir a memória cache do processador em tarefas gráficas.","impedir que o computador utilize memória virtual no disco.","criptografar os dados da RAM com chave de 256 bits."]'::jsonb, 1, 'A memória ECC utiliza código de correção de erros para detectar e corrigir erros de bit (sobretudo single-bit errors), sendo empregada em servidores e workstations para maior integridade e confiabilidade dos dados. Ela não substitui cache nem criptografa a RAM.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('hw69', 'hardware', 'Médio', 'Em um servidor com três discos rígidos de 1 TB configurados em RAID 5, qual é a capacidade útil aproximada e qual falha o arranjo tolera?', '["1 TB úteis e tolera a falha de dois discos.","2 TB úteis e tolera a falha de um disco.","3 TB úteis e tolera a falha de um disco.","2 TB úteis e tolera a falha de dois discos.","3 TB úteis e não tolera falha de disco."]'::jsonb, 1, 'No RAID 5, a paridade é distribuída entre os discos e ocupa o equivalente à capacidade de um deles. Com três discos de 1 TB, sobram (n − 1) × 1 TB = 2 TB úteis, e o arranjo tolera a falha de apenas um disco por vez, mantendo acessibilidade.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('hw70', 'hardware', 'Fácil', 'Durante a manutenção, o técnico liga um computador e percebe cheiro de queimado e fumaça saindo da fonte de alimentação. Qual é a conduta mais adequada?', '["Manter o computador ligado para testar se o componente se recupera.","Desligar o computador da tomada imediatamente, evitar reutilizar a fonte e substituí-la por outra em boas condições, verificando possíveis curtos.","Apenas trocar o fusível da tomada e religar o equipamento.","Aplicar álcool no interior da fonte ainda energizada.","Ignorar o fato se o sistema operacional continuar funcionando."]'::jsonb, 1, 'Cheiro de queimado e fumaça indicam falha grave, com risco de incêndio e de danos a outros componentes. Deve-se cortar a energia, não reutilizar a fonte suspeita e substituí-la por uma unidade adequada, verificando curtos-circuitos antes de religar o sistema.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('hw71', 'hardware', 'Fácil', 'Qual é a função principal de um nobreak (UPS) em uma estação de trabalho?', '["Resfriar o processador em substituição ao cooler.","Fornecer energia elétrica ininterrupta por tempo limitado durante quedas de energia e proteger o equipamento contra variações da rede.","Aumentar a capacidade da memória RAM.","Funcionar como backup automático dos arquivos em nuvem.","Converter energia mecânica em energia elétrica sem uso de baterias."]'::jsonb, 1, 'O nobreak (UPS — Uninterruptible Power Supply) usa baterias e circuitos de condicionamento para fornecer energia temporária em caso de queda e reduzir danos por surtos e variações da rede, permitindo salvar o trabalho e desligar o equipamento com segurança.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('hw72', 'hardware', 'Fácil', 'Em relação à placa de vídeo (GPU), é correto afirmar que:', '["não possui memória própria, utilizando exclusivamente a memória do processador.","é responsável por processar e gerar as imagens exibidas no monitor, podendo executar cálculos paralelos em placas dedicadas.","substitui a fonte de alimentação no fornecimento de energia ao monitor.","só existe em servidores, pois computadores pessoais usam apenas vídeo integrado.","controla exclusivamente a inicialização do sistema operacional."]'::jsonb, 1, 'A GPU processa gráficos e gera o sinal de vídeo; placas dedicadas possuem memória própria (VRAM) e podem realizar processamento paralelo para jogos, edição e computação gráfica/IA. Opções integradas compartilham a memória RAM do sistema.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('hw73', 'hardware', 'Médio', 'Um módulo de memória RAM apresenta mau contato. Qual procedimento é adequado para limpar os contatos dourados antes de testá-lo novamente?', '["Lixar os contatos com lixa grossa para retirar a camada dourada.","Lavar o módulo em água corrente e recolocá-lo úmido.","Passar álcool isopropílico com pano macio ou borracha limpa suavemente, deixando secar antes da instalação.","Aplicar óleo lubrificante para melhorar a condução.","Aquecer os contatos com maçarico."]'::jsonb, 2, 'Álcool isopropílico ou borracha macia remove oxidação leve sem danificar o acabamento dourado; o módulo deve secar totalmente antes da instalação. Lixas, água, óleo e calor danificam os contatos e podem causar curto.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('so67', 'so', 'Médio', 'No Linux, qual comando é utilizado para criar uma conta de usuário diretamente pelo terminal, sem modo interativo?', '["useradd","passwd","addgroup","chmod","mount"]'::jsonb, 0, 'useradd cria a conta de usuário em nível de sistema (com opções como -m, -s e -G), sendo comum em scripts; adduser é a interface interativa em Debian/Ubuntu; passwd define a senha; chmod altera permissões; mount monta sistemas de arquivos.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('so68', 'so', 'Médio', 'No Linux com systemd, qual comando consulta os registros (logs) gerenciados pelo journal, permitindo filtrar por serviço e período?', '["dmesg","journalctl","crontab","systemctl list-units","fdisk"]'::jsonb, 1, 'journalctl consulta o journal do systemd (com filtros como -u serviço, --since e --until); dmesg exibe o buffer de mensagens do kernel; crontab agenda tarefas; systemctl list-units lista unidades; fdisk gerencia partições.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('so69', 'so', 'Médio', 'No Windows, o comando sfc /scannow, executado em prompt de comando com privilégios administrativos, tem como finalidade:', '["formatar o disco em que o sistema está instalado.","verificar e reparar arquivos de sistema protegidos que estejam corrompidos.","atualizar os drivers de vídeo automaticamente.","exibir a tabela de particionamento do disco.","criar um novo usuário administrador."]'::jsonb, 1, 'sfc (System File Checker) verifica a integridade dos arquivos de sistema protegidos e tenta repará-los usando o cache do sistema; exige privilégios administrativos. Para a imagem do sistema usa-se DISM; chkdsk verifica o disco.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('so70', 'so', 'Fácil', 'No Windows PowerShell, qual comando lista os arquivos e pastas de um diretório, sendo equivalente a dir ou ls?', '["Get-Content","Set-Location","Get-ChildItem","Remove-Item","Start-Process"]'::jsonb, 2, 'Get-ChildItem lista itens de um diretório (aliases dir, ls e gci). Get-Content lê conteúdo de arquivo; Set-Location muda de diretório (cd); Remove-Item exclui itens; Start-Process inicia um processo.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('so71', 'so', 'Fácil', 'Qual sistema de arquivos é adequado para pendrives e cartões SD comuns, pois é compatível com Windows, Linux e macOS e não possui o limite de 4 GB por arquivo do FAT32?', '["NTFS","ext4","exFAT","HFS+","ISO 9660"]'::jsonb, 2, 'O exFAT foi projetado para mídias removíveis: suporta arquivos/hospedeiros grandes e é lido/escrito por Windows e macOS (com suporte no Linux), sem o limite de 4 GB do FAT32. NTFS tem escrita limitada no macOS por padrão; ext4 e HFS+ são nativos de Linux e macOS, respectivamente.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('so72', 'so', 'Médio', 'No funcionamento de um sistema operacional, quando um dispositivo periférico precisa informar à CPU que concluiu uma operação ou requer atenção, ele normalmente aciona:', '["uma página de memória virtual.","uma interrupção (IRQ), desviando temporariamente o processador para o tratador adequado.","o bloco de inicialização (boot sector) do disco.","a tabela de partições do disco.","um arquivo temporário no diretório raiz."]'::jsonb, 1, 'Dispositivos sinalizam eventos por interrupções (IRQ/linhas de interrupção), fazendo a CPU suspender o fluxo atual e executar a rotina de tratamento (ISR) correspondente, o que evita espera ativa (polling).')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('rd70', 'redes', 'Fácil', 'Por que o Telnet é considerado inseguro para administração remota de servidores?', '["Porque só funciona em redes wireless.","Porque transmite os dados, inclusive usuário e senha, em texto puro, sem criptografia.","Porque exige IPv6 obrigatoriamente.","Porque não permite linha de comando.","Porque utiliza apenas a porta 80."]'::jsonb, 1, 'O Telnet (porta 23) transmite a sessão em texto claro, permitindo captura de credenciais por sniffers. Para acesso remoto seguro por linha de comando usa-se SSH (porta 22), que oferece criptografia e autenticação.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('rd71', 'redes', 'Médio', 'Ao não conseguir contato com o servidor DHCP, um computador Windows pode atribuir-se automaticamente um endereço no intervalo 169.254.0.0/16, conhecido como APIPA. Esse cenário indica:', '["que o computador recebeu um IP público válido pelo DHCP.","falha na obtenção de configuração de rede pelo DHCP, permitindo comunicação apenas com outros hosts na mesma faixa APIPA e normalmente sem acesso à internet/gateway.","que a placa de rede está configurada exclusivamente com IPv6.","que o DNS está resolvendo os nomes corretamente.","que o firewall está bloqueando apenas a porta 22."]'::jsonb, 1, 'O APIPA (Automatic Private IP Addressing) é um recurso de fallback com endereços link-local 169.254.x.x e máscara /16 quando o cliente não obtém resposta do DHCP; não fornece gateway/DNS, limitando a comunicação local até que o DHCP funcione.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('rd72', 'redes', 'Médio', 'O padrão Power over Ethernet (PoE) permite que:', '["a energia elétrica e os dados sejam transmitidos pelo mesmo cabo Ethernet, alimentando dispositivos como câmeras IP, APs e telefones IP.","a energia elétrica seja transmitida por fibra óptica.","os dados viajem apenas sem fio em redes industriais.","o cabo coaxial seja usado em redes Gigabit.","a energia do nobreak seja fornecida apenas via porta USB."]'::jsonb, 0, 'PoE injeta energia contínua em pares do cabo Ethernet junto com os dados, simplificando a instalação de dispositivos de baixo consumo (telefones IP, câmeras, access points) sem tomadas individuais, respeitando limites de potência por porta.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('rd73', 'redes', 'Médio', 'No modelo TCP/IP, a camada de Aplicação corresponde, em relação ao modelo OSI, às camadas de:', '["Física e Enlace de Dados.","Rede e Transporte.","Aplicação, Apresentação e Sessão.","Transporte e Sessão.","Enlace de Dados e Rede."]'::jsonb, 2, 'O modelo TCP/IP agrega as camadas superiores do OSI (Aplicação, Apresentação e Sessão) em uma única camada de Aplicação; Rede corresponde a Rede do OSI, Transporte a Transporte e Acesso à Rede agrega Enlace e Física.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('rd74', 'redes', 'Fácil', 'No Windows, qual comando rastreia o caminho (saltos) até um destino e exibe o tempo de resposta de cada roteador, equivalente ao traceroute do Linux?', '["ping","tracert","ipconfig /flushdns","netstat -a","route print"]'::jsonb, 1, 'tracert (Windows) e traceroute (Linux/macOS) enviam pacotes com TTL crescente e mostram cada roteador do caminho e os tempos de ida/volta. ping testa alcançabilidade; ipconfig /flushdns limpa o cache DNS; netstat mostra conexões; route print exibe rotas.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('rd75', 'redes', 'Fácil', 'Qual utilitário de linha de comando é usado para consultar registros DNS e descobrir, por exemplo, qual endereço IP corresponde a um nome de domínio?', '["nslookup","chkdsk","arp -a","scp","shutdown"]'::jsonb, 0, 'nslookup consulta o servidor DNS (o equivalente mais completo no Linux é dig). chkdsk verifica disco; arp -a mostra a tabela ARP; scp copia arquivos via SSH; shutdown encerra o sistema.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ae66', 'escritorio', 'Médio', 'No Microsoft Excel, qual função retorna o valor central de um conjunto de números ordenados, valor que separa a metade inferior da metade superior, diferentemente da média?', '["MÉDIA","MED","MODO","CONT.NÚM","SOMA"]'::jsonb, 1, 'MED (MEDIAN) retorna a mediana; MÉDIA retorna a média aritmética; MODO retorna o valor mais frequente; CONT.NÚM conta células numéricas; SOMA soma valores. A mediana é menos afetada por valores extremos.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ae67', 'escritorio', 'Médio', 'No Microsoft Excel, a função SEERRO(expressão; valor_se_erro) é utilizada para:', '["arredondar números com casas decimais.","retornar um valor alternativo quando a expressão avaliada resulta em algum erro, como #DIV/0! ou #N/D.","contar células que atendem a um critério.","substituir textos em uma planilha.","criar uma lista suspensa de valores."]'::jsonb, 1, 'SEERRO (IFERROR) avalia a expressão e, se ocorrer erro, devolve valor_se_erro; caso contrário, devolve o resultado da expressão. É diferente de SEERRO.PESQUISA (IFNA), que trata apenas #N/D, e de ÉERRO, que retorna VERDADEIRO/FALSO.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ae68', 'escritorio', 'Médio', 'No Microsoft Excel, para restringir o que pode ser digitado em uma célula a uma lista predefinida de opções, qual recurso deve ser configurado?', '["Formatação Condicional","Validação de Dados (Dados > Validação de Dados > Lista)","Tabela Dinâmica","Congelar Painéis","Comentário de Célula"]'::jsonb, 1, 'Validação de Dados, com critério Permitir: Lista, restringe os valores aceitos e pode exibir mensagem de entrada/alerta de erro. Formatação Condicional apenas altera aparência; Tabela Dinâmica resume dados; Congelar Painéis fixa linhas/colunas.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ae69', 'escritorio', 'Médio', 'No Microsoft Word, para que a primeira linha de uma tabela se repita automaticamente no topo de cada página, deve-se:', '["selecionar a linha e aplicar o comando Repetir Linhas de Título, no grupo Dados de Layout da Tabela.","inserir quebras de página manuais antes de todas as linhas.","transformar a tabela em imagem.","alterar a fonte da primeira linha para negrito.","salvar o documento como PDF."]'::jsonb, 0, 'Com o cursor na primeira linha (ou linhas de cabeçalho selecionadas), o comando Repetir Linhas de Título (Layout da Tabela > Dados) faz o cabeçalho aparecer no topo de cada página em que a tabela continuar.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ae70', 'escritorio', 'Fácil', 'No Microsoft PowerPoint e no Word, o recurso SmartArt serve para:', '["criptografar o documento com senha.","criar representações visuais como fluxogramas, organogramas e diagramas de ciclo a partir de listas de texto.","substituir planilhas de cálculo do Excel.","revisar a ortografia automaticamente.","compactar imagens inseridas no arquivo."]'::jsonb, 1, 'SmartArt gera diagramas editáveis (hierarquia/organograma, processo, ciclo, lista, relação) a partir de marcadores de texto, facilitando a comunicação visual em apresentações e documentos.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ae71', 'escritorio', 'Médio', 'No Microsoft Excel, ao copiar dados de uma planilha e usar a opção Transpor na Colar Especial, o resultado será:', '["a multiplicação de cada célula por um valor constante.","a inversão da orientação dos dados, transformando linhas em colunas e colunas em linhas.","a exclusão das fórmulas da seleção.","a conversão automática de números em texto.","a aplicação de filtros avançados."]'::jsonb, 1, 'Transpor (Colar Especial > Transpor) inverte linhas e colunas da matriz copiada. É útil para reorganizar tabelas; deve-se atentar a referências de fórmulas que podem ser ajustadas na cópia.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('in63', 'internet', 'Médio', 'Sobre extensões (complementos) de navegadores, é correto afirmar que:', '["são programas nativos do sistema operacional e não podem acessar dados do navegador.","adicionam funcionalidades ao navegador e, por isso, devem ser instaladas apenas de fontes confiáveis, pois podem acessar dados de navegação.","substituem o firewall do sistema.","só existem em navegadores de código aberto.","impedem todos os ataques de phishing automaticamente."]'::jsonb, 1, 'Extensões ampliam recursos (bloqueadores, gerenciadores de senha etc.), mas podem requisitar permissões amplas sobre abas, histórico e conteúdo de páginas. Instale apenas de repositórios oficiais, revise permissões e remova as desnecessárias.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('in64', 'internet', 'Médio', 'Em uma conexão HTTPS, o certificado digital do site é emitido por uma Autoridade Certificadora (CA) e tem como função principal:', '["garantir a velocidade máxima da conexão.","autenticar a identidade do servidor e fornecer a chave pública usada no estabelecimento do canal criptografado.","armazenar os cookies do usuário no servidor.","bloquear anúncios exibidos na página.","substituir o DNS na resolução de nomes."]'::jsonb, 1, 'O certificado vinculado ao domínio atesta a identidade do servidor perante a CA e contém sua chave pública, permitindo validar a identidade e negociar a sessão TLS (criptografia e integridade). Ele não acelera a conexão nem substitui o DNS.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('in65', 'internet', 'Fácil', 'Qual é a diferença básica entre utilizar um webmail e um cliente de e-mail instalado no computador?', '["O webmail só funciona com protocolo SMTP, e o cliente só com IMAP.","O webmail é acessado pelo navegador diretamente no servidor; o cliente de e-mail é um programa instalado que acessa a conta via protocolos como IMAP, POP3 e SMTP.","O cliente de e-mail dispensa senha e autenticação.","O webmail não permite enviar mensagens.","O cliente de e-mail não consegue visualizar anexos."]'::jsonb, 1, 'O webmail roda no próprio servidor e é usado pelo navegador. O cliente de e-mail (Outlook, Thunderbird etc.) é instalado no dispositivo e sincroniza/envia mensagens usando IMAP/POP3 (recebimento) e SMTP (envio), exigindo autenticação.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('in66', 'internet', 'Médio', 'No modelo de computação em nuvem PaaS (Platform as a Service), o provedor oferece:', '["apenas infraestrutura virtualizada, cabendo ao cliente administrar o sistema operacional.","uma plataforma gerenciada para desenvolvimento e implantação de aplicações, incluindo sistema operacional, runtime e serviços intermediários, sem exigir administração da infraestrutura.","apenas aplicativos prontos para uso dos usuários finais.","somente armazenamento de arquivos na nuvem.","uma rede física dedicada sem qualquer software gerenciado."]'::jsonb, 1, 'Em PaaS, o provedor gerencia infraestrutura, sistema operacional/runtime e serviços (ex.: Heroku, Azure App Service); o cliente concentra-se no código e na configuração da aplicação. Infraestrutura bruta é IaaS; aplicativos prontos são SaaS.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('in67', 'internet', 'Médio', 'O que caracteriza o spear phishing?', '["envio indiscriminado de mensagens iguais para milhões de endereços, sem personalização.","ataque de phishing direcionado a indivíduos ou organizações específicas, geralmente personalizado com informações reais da vítima para tornar a mensagem convincente.","uma falha exclusiva da camada física da rede.","uma técnica de backup incremental.","um tipo de spam que oferece apenas propagandas legítimas."]'::jsonb, 1, 'Spear phishing é phishing direcionado: o atacante coleta dados do alvo (cargo, contatos, projetos) e elabora mensagem personalizada, aumentando a chance de sucesso; pode anteceder fraude de identidade executiva (BEC) e deve ser tratado com verificação por outro canal.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sg68', 'seguranca', 'Médio', 'O ataque do tipo Man-in-the-Middle (MitM) ocorre quando:', '["o atacante intercepta e pode ler ou alterar a comunicação entre duas partes que acreditam estar falando diretamente.","o atacante destrói fisicamente o servidor.","o computador é desligado por falta de energia.","o usuário esquece a senha e pede redefinição.","o backup é armazenado em local remoto."]'::jsonb, 0, 'No MitM (homem no meio), o atacante se posiciona entre cliente e servidor (ex.: Wi-Fi falso, ARP spoofing, proxy malicioso) para interceptar ou modificar o tráfego. TLS/HTTPS, VPN e validação de certificados mitigam o risco.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sg69', 'seguranca', 'Médio', 'O que é um rootkit?', '["Um tipo de backup automático do sistema.","Um software malicioso projetado para se ocultar no sistema, muitas vezes com privilégios elevados, mantendo acesso não autorizado e escondendo suas atividades.","Um protocolo de e-mail seguro.","Um componente físico da fonte de alimentação.","Uma técnica de compactação de pacotes na rede."]'::jsonb, 1, 'Rootkits modificam o sistema (kernel, bibliotecas, ferramentas de diagnóstico) para esconder processos, arquivos e conexões do atacante e preservar acesso privilegiado. A detecção é difícil e a remediação costuma exigir varredura confiável ou reinstalação.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sg70', 'seguranca', 'Médio', 'Qual é a diferença entre criptografia e esteganografia?', '["A criptografia esconde a existência da mensagem, enquanto a esteganografia apenas a torna ilegível.","A criptografia transforma o conteúdo em algo ilegível sem a chave, enquanto a esteganografia oculta a existência da mensagem dentro de outro arquivo ou meio.","Ambas significam exatamente a mesma coisa.","A esteganografia substitui o firewall.","A criptografia é usada apenas em backups e a esteganografia apenas em e-mails."]'::jsonb, 1, 'Criptografia protege o sigilo do conteúdo (cifra os dados); esteganografia esconde a própria presença da mensagem (ex.: dentro de uma imagem ou áudio). As técnicas são complementares e podem ser combinadas.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sg71', 'seguranca', 'Fácil', 'Sobre o backup completo (full), é correto afirmar que:', '["copia apenas os arquivos alterados desde o último backup.","copia todos os dados selecionados, servindo de base para backups incrementais ou diferenciais, embora consuma mais tempo e espaço.","nunca permite restauração completa.","é sinônimo de backup diferencial.","só pode ser armazenado em fita magnética."]'::jsonb, 1, 'O backup completo copia todos os dados selecionados. Incremental copia alterações desde o último backup (de qualquer tipo) e diferencial desde o último completo; por isso o full consome mais recursos, mas torna a restauração mais simples e independente.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sg72', 'seguranca', 'Médio', 'O que é um teste de invasão (pentest)?', '["Um ataque criminoso realizado sem autorização para roubar dados.","Uma avaliação autorizada de segurança que simula ataques para identificar vulnerabilidades e falhas antes que sejam exploradas.","Um tipo de antivírus gratuito.","Um backup criptografado armazenado fora da empresa.","Uma política de senhas fortes aplicada aos usuários."]'::jsonb, 1, 'Pentest é um teste de segurança planejado, com escopo, contrato e autorização por escrito, que simula técnicas de ataque para identificar e reportar vulnerabilidades. Sem autorização, a atividade pode configurar crime.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sg73', 'seguranca', 'Médio', 'O conceito de privacidade desde a concepção (Privacy by Design), adotado em normas de proteção de dados e pela LGPD, significa que:', '["a proteção de dados deve ser incorporada desde a fase de planejamento e desenvolvimento de sistemas e processos.","a privacidade deve ser tratada somente após a ocorrência de um vazamento.","os dados pessoais podem ser coletados sem finalidade definida.","somente o setor jurídico pode decidir sobre segurança da informação.","a privacidade impede qualquer utilização de tecnologia."]'::jsonb, 0, 'Privacy by Design (e privacy by default) determina que medidas de proteção de dados sejam concebidas desde o início de sistemas, produtos e processos, com minimização, finalidade e segurança; é refletido nos princípios da LGPD (art. 6º) e nas obrigações de segurança.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('bd69', 'bd-prog', 'Médio', 'Em SQL, qual junção retorna todas as linhas da tabela da esquerda e as linhas correspondentes da tabela da direita, preenchendo com NULL quando não há correspondência?', '["INNER JOIN","LEFT JOIN (LEFT OUTER JOIN)","RIGHT JOIN","FULL JOIN","CROSS JOIN"]'::jsonb, 1, 'LEFT JOIN mantém todas as linhas da tabela à esquerda e preenche as colunas da direita com NULL se não houver correspondência. INNER só retorna correspondências; RIGHT mantém a direita; FULL mantém ambos; CROSS produz o produto cartesiano.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('bd70', 'bd-prog', 'Médio', 'Em SQL, qual comando é utilizado para criar um índice em uma coluna de uma tabela, com o objetivo de acelerar consultas?', '["CREATE TABLE","CREATE INDEX","CREATE VIEW","ALTER TABLE ... DROP COLUMN","GRANT"]'::jsonb, 1, 'CREATE INDEX cria uma estrutura auxiliar de busca ordenada em uma ou mais colunas, acelerando SELECTs/filtros e junções ao custo de espaço adicional e maior trabalho de escrita (INSERT/UPDATE/DELETE).')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('bd71', 'bd-prog', 'Médio', 'Na modelagem relacional, uma chave candidata é:', '["qualquer coluna que aceite valores nulos e repetidos.","um atributo ou conjunto de atributos que identifica unicamente cada registro e pode ser escolhida como chave primária; as não escolhidas tornam-se chaves alternativas.","uma chave estrangeira que referencia outra tabela.","um índice criado automaticamente pelo sistema.","um campo calculado usado apenas em relatórios."]'::jsonb, 1, 'Chave candidata é todo conjunto mínimo de atributos com unicidade e não nulos suficientes para identificar cada tupla. A escolhida como identificador principal é a chave primária; as demais são chaves alternativas. Chave estrangeira é outra coisa: referencia chave de outra (ou mesma) tabela.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('bd72', 'bd-prog', 'Fácil', 'Em programação, uma estrutura de dados do tipo vetor (array) caracteriza-se por:', '["armazenar elementos de tipos diferentes em posições não indexadas.","armazenar uma coleção de elementos geralmente do mesmo tipo em posições contíguas, acessadas por índice.","utilizar apontadores encadeados em nós alocados dinamicamente como única forma de acesso.","não permitir iteração sobre seus elementos.","ser sempre imutável e não permitir escrita."]'::jsonb, 1, 'Um array aloca N posições contíguas de um tipo (ou de um mesmo tipo) e permite acesso direto por índice (O(1)). Ponteiros encadeados em nós dinâmicos descrevem listas ligadas; em linguagens com tipos dinâmicos, arrays podem ser heterogêneos, mas o conceito clássico é homogêneo e indexado.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('bd73', 'bd-prog', 'Médio', 'Algoritmos de ordenação eficientes, como merge sort e quicksort em seu caso médio, possuem complexidade de tempo da ordem de:', '["O(1)","O(log n)","O(n)","O(n log n)","O(n²) sempre"]'::jsonb, 3, 'Merge sort é O(n log n) em todos os casos; quicksort é O(n log n) no caso médio/melhor e O(n²) no pior caso (dependendo do pivô). Algoritmos simples como bubble/selection/insertion sort são O(n²).')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ia62', 'ia', 'Médio', 'O aprendizado semi-supervisionado é caracterizado por:', '["utilizar apenas dados rotulados em grande quantidade.","utilizar apenas dados sem qualquer rótulo.","combinar uma quantidade reduzida de dados rotulados com um volume maior de dados não rotulados.","descartar os dados não rotulados durante o treinamento.","funcionar sem qualquer conjunto de dados."]'::jsonb, 2, 'O aprendizado semi-supervisionado usa poucos exemplos rotulados (caros/lentos de obter) e muitos exemplos não rotulados para melhorar a generalização, aproveitando a estrutura dos dados. Supervisionado usa só rotulados; não supervisionado, só não rotulados.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ia63', 'ia', 'Médio', 'O ajuste fino (fine-tuning) de um modelo de IA generativa consiste em:', '["treinar o modelo do zero com um conjunto totalmente novo e sem base prévia.","adaptar um modelo já pré-treinado por meio de treinamento adicional com dados específicos de um domínio ou tarefa.","aumentar apenas o tamanho da tela do dispositivo.","substituir o modelo por regras manuais codificadas.","apagar o modelo original e criar um banco de dados."]'::jsonb, 1, 'Fine-tuning parte de um modelo pré-treinado (base) e continua o treinamento com dados rotulados/específicos para adequá-lo a uma tarefa ou domínio, geralmente com menos custo que treinar do zero. Pode usar técnicas como LoRA para ajustar poucos parâmetros.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ia64', 'ia', 'Médio', 'Em grandes modelos de linguagem (LLMs), a janela de contexto refere-se:', '["ao tamanho máximo de tokens (entrada e saída) que o modelo consegue considerar em uma interação.","ao espaço de armazenamento dos dados de treinamento.","ao número máximo de usuários simultâneos.","à interface gráfica do aplicativo.","ao tempo de vida da bateria do servidor."]'::jsonb, 0, 'A janela de contexto é o limite de tokens que o modelo pode processar/considerar de uma vez (prompt + histórico + resposta). Prompts maiores que o limite precisam ser resumidos, truncados ou recuperados em partes (RAG).')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ia65', 'ia', 'Fácil', 'Em processamento de linguagem natural (PLN), a análise de sentimento tem como objetivo:', '["traduzir textos automaticamente para outros idiomas.","identificar e classificar a opinião ou emoção expressa em um texto, como positiva, negativa ou neutra.","extrair apenas números de uma imagem.","resumir a gramática normativa de um idioma.","criptografar mensagens de texto."]'::jsonb, 1, 'Análise de sentimento é uma tarefa de PLN que classifica a polaridade/emoção de textos (avaliações, redes sociais, atendimento), podendo ser por regras/lexicons ou modelos de machine learning. Tradução e resumo são outras tarefas.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('ia66', 'ia', 'Médio', 'O conceito de human-in-the-loop na adoção de sistemas de IA significa:', '["remover totalmente a participação humana de qualquer decisão automatizada.","substituir o modelo por trabalho manual em todas as tarefas.","manter a supervisão ou revisão humana em pontos críticos do processo decisório ou das saídas do modelo, especialmente em contextos sensíveis.","usar o modelo apenas para tarefas de digitação.","proibir qualquer uso de automação."]'::jsonb, 2, 'Human-in-the-loop prevê revisão, aprovação ou intervenção humana onde erros do modelo possam causar dano relevante (saúde, crédito, direito), além de feedback para melhoria contínua. Não elimina o modelo nem a automação.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sp66', 'suporte', 'Médio', 'No gerenciamento de mudanças do ITIL, uma mudança padrão (standard change) é aquela que:', '["apresenta alto risco e exige aprovação individual do CAB a cada ocorrência.","é pré-aprovada, de baixo risco e executada conforme procedimento documentado, sem necessidade de avaliação individual a cada vez.","não precisa ser registrada em nenhum sistema.","só pode ser realizada após uma falha grave.","é sinônimo de mudança emergencial não planejada."]'::jsonb, 1, 'Mudança padrão é pré-autorizada por ser repetitiva e de baixo risco, seguindo procedimento documentado (ex.: redefinir senha, instalar aplicativo aprovado). Mudanças normais exigem avaliação/autorização (CAB); emergenciais têm fluxo acelerado, mas ainda requerem registro.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sp67', 'suporte', 'Médio', 'No ITIL, qual é o papel do CAB (Change Advisory Board) no gerenciamento de mudanças?', '["Atender diretamente os usuários no primeiro nível do service desk.","Monitorar a disponibilidade da rede elétrica.","Avaliar e recomendar a aprovação de mudanças, analisando riscos, impacto e viabilidade.","Desenvolver o código-fonte dos sistemas da organização.","Realizar apenas o backup dos bancos de dados."]'::jsonb, 2, 'O CAB é um comitê consultivo formado por representantes das áreas envolvidas que avalia mudanças propostas, seus riscos, impactos e planos de implantação/rollback, recomendando aprovação ou não à autoridade de mudança.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sp68', 'suporte', 'Médio', 'No atendimento de suporte, a triagem de chamados consiste em:', '["encerrar os chamados mais antigos sem análise.","classificar e priorizar as solicitações conforme categoria, impacto e urgência, encaminhando-as ao nível de suporte adequado.","cadastrar usuários apenas quando o sistema falha.","substituir o registro formal dos atendimentos.","encaminhar todos os chamados diretamente ao nível três."]'::jsonb, 1, 'A triagem (classificação inicial) identifica o tipo do chamado, o impacto e a urgência (prioridade), verifica se há solução conhecida e encaminha ao grupo/nível adequado, garantindo tempo de resposta e escalonamento corretos.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sp69', 'suporte', 'Médio', 'Qual é a diferença entre anonimização e pseudonimização de dados pessoais?', '["São exatamente o mesmo conceito.","Na anonimização, perde-se irreversivelmente a possibilidade de associar o dado ao titular; na pseudonimização, essa associação ainda é possível mediante informações adicionais mantidas separadamente, continuando a ser dado pessoal.","A pseudonimização apaga definitivamente os dados e a anonimização mantém os identificadores.","A anonimização só vale para dados sensíveis e a pseudonimização para dados públicos.","A pseudonimização só pode ser feita por meio de criptografia simétrica."]'::jsonb, 1, 'A LGPD define anonimização como perda irreversível da possibilidade de associação ao titular (dado anonimizado não é dado pessoal). Na pseudonimização, identificadores são substituídos, mas a reversão ainda é possível com informação adicional guardada à parte, então o dado permanece pessoal.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.questions (id, topic, difficulty, question, options, answer, explanation)
values ('sp70', 'suporte', 'Médio', 'Antes de descartar ou doar computadores e mídias de armazenamento que contêm dados da organização, qual conduta está de acordo com boas práticas de segurança e com a LGPD?', '["Apagar apenas os atalhos da área de trabalho e a lixeira.","Realizar a sanitização segura dos dados (como sobrescrita/criptografia seguida de descarte adequado ou destruição física das mídias) antes de se desfazer do equipamento.","Formatar rapidamente e manter o disco na mesma máquina sem qualquer outro cuidado.","Deixar os dados armazenados para eventual consulta futura.","Vender o equipamento sem qualquer procedimento, pois os arquivos apagados da lixeira são irrecuperáveis."]'::jsonb, 1, 'O descarte deve prevenir recuperação indevida de dados: usar sanitização conforme o tipo de mídia (em HDDs, sobrescrita; em SSDs, criptografia prévia/destruição física ou recursos do fabricante) e registrar o processo, respeitando a política de segurança e os princípios da LGPD.')
on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;

insert into public.flashcards (id, topic, front, back)
values ('f-hw1', 'hardware', 'Qual a função da CPU?', 'Executar instruções e realizar operações aritméticas e lógicas. É o processador do computador.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-hw2', 'hardware', 'Por que a RAM é volátil?', 'Porque perde todo o conteúdo quando o computador é desligado ou reiniciado.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-hw3', 'hardware', 'SSD x HD: principal diferença?', 'SSD usa memória flash, sem partes móveis, sendo mais rápido e resistente. HD usa discos magnéticos giratórios.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-hw4', 'hardware', 'O que faz a fonte de alimentação?', 'Converte corrente alternada (AC) da tomada em corrente contínua (DC) para os componentes.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-hw5', 'hardware', 'O que é manutenção preventiva?', 'Conjunto de ações periódicas (limpeza, verificação de temperatura, atualizações) para evitar falhas.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-hw6', 'hardware', 'O que é POST?', 'Power-On Self-Test: autoteste de hardware executado na inicialização pela BIOS/UEFI.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-so1', 'so', 'Atalho do Gerenciador de Tarefas no Windows?', 'Ctrl + Shift + Esc (abre diretamente).')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-so2', 'so', 'Comando Linux para listar arquivos?', 'ls')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-so3', 'so', 'Para que serve o chmod no Linux?', 'Alterar permissões de leitura, escrita e execução de arquivos e diretórios.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-so4', 'so', 'O que é o princípio do menor privilégio?', 'Cada usuário deve ter apenas as permissões necessárias para suas funções.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-so5', 'so', 'O que é NTFS?', 'Sistema de arquivos padrão do Windows moderno, com permissões, journaling e criptografia.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-so6', 'so', 'Para que servem os drivers?', 'Permitir a comunicação entre o sistema operacional e os dispositivos de hardware.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-rd1', 'redes', 'O que faz o roteador?', 'Interliga redes diferentes e escolhe rotas para encaminhar pacotes com base no IP.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-rd2', 'redes', 'O que faz o DNS?', 'Traduz nomes de domínio (exemplo.com) em endereços IP.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-rd3', 'redes', 'O que faz o DHCP?', 'Atribui automaticamente IP, máscara, gateway e DNS aos dispositivos da rede.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-rd4', 'redes', 'Camadas do modelo TCP/IP?', 'Acesso à Rede, Internet, Transporte e Aplicação (4 camadas).')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-rd5', 'redes', 'Faixas de IP privado?', '10.0.0.0/8, 172.16.0.0/12 e 192.168.0.0/16.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-rd6', 'redes', 'Segurança de Wi-Fi: qual usar?', 'WPA2 ou WPA3 com senha forte. Evitar WEP e redes abertas.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-rd7', 'redes', 'Conector do cabo de par trançado?', 'RJ-45.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-rd8', 'redes', 'Portas padrão HTTP e HTTPS?', 'HTTP: 80. HTTPS: 443.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-ae1', 'escritorio', 'Fórmula de soma no Excel?', '=SOMA(A1:A10)')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-ae2', 'escritorio', 'O que significa $A$1?', 'Referência absoluta: fixa coluna e linha ao copiar a fórmula.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-ae3', 'escritorio', 'Equivalentes LibreOffice x Microsoft?', 'Writer = Word; Calc = Excel; Impress = PowerPoint; Base = Access.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-ae4', 'escritorio', 'O que é mala direta?', 'Gerar documentos personalizados combinando um modelo com uma base de dados.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-ae5', 'escritorio', 'Extensão padrão do LibreOffice Writer?', '.odt (Open Document Text).')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-ae6', 'escritorio', 'Para que serve PROCV?', 'Procurar um valor na primeira coluna de um intervalo e retornar dado de outra coluna.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-in1', 'internet', 'Navegador x mecanismo de busca?', 'Navegador exibe páginas (Chrome, Firefox). Mecanismo de busca localiza conteúdo (Google, Bing).')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-in2', 'internet', 'Protocolo de envio de e-mail?', 'SMTP (Simple Mail Transfer Protocol).')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-in3', 'internet', 'POP3 x IMAP?', 'POP3 baixa as mensagens; IMAP mantém no servidor e sincroniza entre dispositivos.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-in4', 'internet', 'O que é Cco (BCC)?', 'Cópia oculta: oculta os endereços dos destinatários entre si.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-in5', 'internet', 'O que o HTTPS garante?', 'Criptografia da comunicação entre navegador e servidor via TLS/SSL.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-in6', 'internet', 'Exemplos de nuvem e colaboração?', 'Nuvem: Google Drive, OneDrive, Dropbox. Colaboração: Teams, Google Workspace, Slack.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-sg1', 'seguranca', 'O que é phishing?', 'Fraude que engana o usuário para obter dados sensíveis por mensagens falsas.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-sg2', 'seguranca', 'O que é ransomware?', 'Malware que criptografa os dados e exige pagamento de resgate.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-sg3', 'seguranca', 'O que faz um firewall?', 'Filtra o tráfego de rede, permitindo ou bloqueando conexões conforme regras.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-sg4', 'seguranca', 'O que é backup 3-2-1?', '3 cópias dos dados, em 2 mídias diferentes, com 1 cópia fora do local.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-sg5', 'seguranca', 'Como proteger contas de usuário?', 'Senhas fortes e únicas por serviço + autenticação em dois fatores.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-sg6', 'seguranca', 'O que é engenharia social?', 'Manipulação psicológica de pessoas para obter informações ou acesso.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-bd1', 'bd-prog', 'Comando SQL de consulta?', 'SELECT.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-bd2', 'bd-prog', 'O que é chave primária?', 'Campo que identifica unicamente cada registro, sem nulos ou duplicados.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-bd3', 'bd-prog', 'Comando SQL para inserir dados?', 'INSERT INTO.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-bd4', 'bd-prog', 'Objetivo da normalização?', 'Reduzir redundância e evitar anomalias de inserção, atualização e exclusão.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-bd5', 'bd-prog', 'O que é um algoritmo?', 'Sequência finita e ordenada de passos para resolver um problema.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-bd6', 'bd-prog', 'O que faz um laço de repetição?', 'Executa um bloco de comandos várias vezes enquanto uma condição for atendida.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-bd7', 'bd-prog', 'Quando o operador E (AND) é verdadeiro?', 'Somente quando todas as condições são verdadeiras.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-bd8', 'bd-prog', 'Para que serve o JOIN?', 'Combinar registros de duas ou mais tabelas relacionadas.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-ia1', 'ia', 'O que é IA generativa?', 'IA que cria novos conteúdos (textos, imagens, códigos) a partir de padrões aprendidos.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-ia2', 'ia', 'O que são alucinações de IA?', 'Respostas plausíveis, mas falsas ou imprecisas, geradas pelo modelo.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-ia3', 'ia', 'Cuidados éticos no uso de IA?', 'Não inserir dados sensíveis, revisar respostas e manter responsabilidade humana.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-ia4', 'ia', 'O que é um prompt?', 'A instrução ou pergunta fornecida ao modelo de IA.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-ia5', 'ia', 'O que são LLMs?', 'Grandes modelos de linguagem treinados para compreender e gerar linguagem natural.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-ia6', 'ia', 'Como usar IA no suporte técnico?', 'Como apoio para triagem e sugestões, sempre com revisão e validação humana.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-sp1', 'suporte', 'O que é ITIL?', 'Conjunto de boas práticas para gerenciamento de serviços de TI.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-sp2', 'suporte', 'O que é SLA?', 'Acordo de Nível de Serviço: prazos, disponibilidade e níveis esperados.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-sp3', 'suporte', 'O que faz o suporte nível 1?', 'Registra chamados, resolve demandas simples e encaminha as complexas.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-sp4', 'suporte', 'Qual lei é a LGPD?', 'Lei 13.709/2018, sobre tratamento de dados pessoais.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-sp5', 'suporte', 'O que é dado pessoal sensível?', 'Origem racial/étnica, religião, política, saúde, biometria, genética, vida sexual etc.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-sp6', 'suporte', 'Boas práticas no atendimento?', 'Escuta ativa, registro do chamado e comunicação clara e cordial.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-sp7', 'suporte', 'Para que serve um ticket?', 'Registrar e acompanhar solicitações e incidentes, dando rastreabilidade.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-hw7', 'hardware', 'O que é a memória cache?', 'Memória rápida e pequena, próxima à CPU, que guarda dados e instruções usados com frequência.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-hw8', 'hardware', 'Qual a função da placa-mãe?', 'Interligar e permitir a comunicação entre CPU, memória, discos, placas e periféricos.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-so7', 'so', 'Comando Linux para mostrar o diretório atual?', 'pwd (print working directory).')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-so8', 'so', 'Comando Linux para remover arquivos?', 'rm; com a opção -r remove diretórios e seu conteúdo.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-rd9', 'redes', 'O que é o endereço MAC?', 'Endereço físico único de 48 bits gravado pelo fabricante no adaptador de rede.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-rd10', 'redes', 'A máscara 255.255.255.0 em CIDR equivale a?', '/24.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-ae7', 'escritorio', 'Referência relativa, absoluta e mista no Excel?', 'Relativa (A1) muda ao copiar; absoluta ($A$1) não muda; mista ($A1 ou A$1) fixa apenas coluna ou linha.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-ae8', 'escritorio', 'Para que serve Congelar Painéis no Excel?', 'Manter linhas/colunas visíveis enquanto a planilha é rolada.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-in7', 'internet', 'Diferença entre Cc e Cco?', 'Cc mostra os destinatários entre si; Cco os oculta.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-in8', 'internet', 'O modo anônimo do navegador torna o usuário invisível?', 'Não. Só evita o registro local; o endereço IP continua visível na rede.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-sg7', 'seguranca', 'O que é autenticação de dois fatores (2FA)?', 'Exigir um segundo fator além da senha (código, aplicativo, biometria) para acessar a conta.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-sg8', 'seguranca', 'O que é um ataque de força bruta?', 'Tentativa automatizada de várias combinações de senha até acertar.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-bd9', 'bd-prog', 'Comando SQL para atualizar registros?', 'UPDATE tabela SET ... WHERE ...')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-bd10', 'bd-prog', 'O que é chave estrangeira?', 'Campo que referencia a chave primária de outra tabela, criando relacionamento e integridade referencial.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-ia7', 'ia', 'O que é machine learning?', 'Área da IA em que algoritmos aprendem padrões a partir de dados para prever ou decidir.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-ia8', 'ia', 'O que significa LLM?', 'Large Language Model: grande modelo de linguagem treinado para compreender e gerar texto.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-sp8', 'suporte', 'O que é um incidente em TI?', 'Interrupção ou degradação não planejada de um serviço.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-sp9', 'suporte', 'Quem é o titular dos dados na LGPD?', 'A pessoa natural a quem se referem os dados pessoais.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-hw9', 'hardware', 'Para que serve a porta HDMI?', 'Transmitir vídeo e áudio por um único cabo, ligando o computador a monitores e TVs.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-hw10', 'hardware', 'O que é overclocking?', 'Aumentar a frequência de operação de um componente acima do padrão de fábrica, elevando desempenho, calor e consumo.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-so9', 'so', 'Atalho do Executar no Windows?', 'Win + R.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-so10', 'so', 'Para que serve o chown no Linux?', 'Alterar o proprietário (e grupo) de arquivos e diretórios.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-rd11', 'redes', 'O que faz o modem?', 'Converte sinais digitais em analógicos e vice-versa para comunicação com a operadora.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-rd12', 'redes', 'Para que serve o comando ping?', 'Testar a conectividade e medir a latência até outro host na rede.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-ae9', 'escritorio', 'Função do Excel que retorna o maior valor?', 'MÁXIMO.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-ae10', 'escritorio', 'Extensão padrão do Impress?', '.odp (Open Document Presentation).')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-in9', 'internet', 'O que significa WWW?', 'World Wide Web: sistema de documentos interligados por hiperlinks.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-in10', 'internet', 'O que são cookies?', 'Pequenos arquivos que o navegador armazena para lembrar sessões e preferências.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-sg9', 'seguranca', 'O que é um trojan?', 'Malware disfarçado de programa legítimo para enganar o usuário e executar ações maliciosas.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-sg10', 'seguranca', 'Como funciona a criptografia assimétrica?', 'Usa um par de chaves: a pública cifra e a privada decifra (ou vice-versa para assinaturas).')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-bd11', 'bd-prog', 'Cláusula SQL para filtrar registros?', 'WHERE.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-bd12', 'bd-prog', 'Cláusula SQL para ordenar resultados?', 'ORDER BY (ASC ou DESC).')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-ia9', 'ia', 'O que é aprendizado supervisionado?', 'Treinamento com dados rotulados, contendo entrada e saída esperada.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-ia10', 'ia', 'O que significa PLN/NLP?', 'Processamento de Linguagem Natural: campo da IA que lida com a linguagem humana.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-sp10', 'suporte', 'Quem é o controlador na LGPD?', 'Quem decide sobre as finalidades e os meios do tratamento de dados pessoais.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-sp11', 'suporte', 'Cite direitos do titular na LGPD.', 'Confirmação de tratamento, acesso, correção, anonimização, portabilidade e exclusão, entre outros.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-hw11', 'hardware', 'ROM x RAM: qual é não volátil?', 'A ROM é não volátil (mantém o conteúdo sem energia) e costuma guardar o firmware. A RAM é volátil.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-hw12', 'hardware', 'O que é manutenção preditiva?', 'Substituir componentes antes da falha com base no monitoramento de condição e vida útil.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-so11', 'so', 'Para que serve o grep no Linux?', 'Buscar padrões de texto em arquivos ou na entrada padrão, filtrando linhas.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-so12', 'so', 'O que faz o UAC no Windows?', 'Pede confirmação/elevação de privilégios antes de ações administrativas.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-rd13', 'redes', 'O que é o gateway padrão?', 'O endereço do roteador usado para encaminhar tráfego destinado a redes externas.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-rd14', 'redes', 'Quantos bits tem um endereço IPv4?', '32 bits, em quatro octetos. O IPv6 tem 128 bits.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-ae11', 'escritorio', 'Para que serve a função SE no Excel?', 'Retornar um valor conforme uma condição seja verdadeira ou falsa.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-ae12', 'escritorio', 'O que é uma Tabela Dinâmica?', 'Recurso do Excel para resumir, agrupar e analisar grandes volumes de dados.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-in11', 'internet', 'O que é computação em nuvem?', 'Uso de recursos de TI (armazenamento, processamento, software) via internet sob demanda.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-in12', 'internet', 'O cadeado do HTTPS garante que o site é confiável?', 'Não. Garante conexão criptografada, mas não atesta a idoneidade do site.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-sg11', 'seguranca', 'O que é um keylogger?', 'Software que registra as teclas digitadas para capturar senhas e dados sensíveis.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-sg12', 'seguranca', 'O que a assinatura digital garante?', 'Autenticidade do autor e integridade do conteúdo, via criptografia assimétrica e hash.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-bd13', 'bd-prog', 'Para que serve DISTINCT em SQL?', 'Remover registros duplicados do resultado da consulta.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-bd14', 'bd-prog', 'WHERE x HAVING em SQL?', 'WHERE filtra linhas antes do agrupamento; HAVING filtra grupos após o GROUP BY.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-ia11', 'ia', 'O que é viés em IA?', 'Tendência do modelo a reproduzir distorções presentes nos dados de treinamento.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-ia12', 'ia', 'O que é overfitting?', 'Quando o modelo se ajusta demais ao treino e generaliza mal em dados novos.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-sp12', 'suporte', 'O que é um KPI?', 'Indicador-chave de desempenho usado para medir processos e serviços de TI.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-sp13', 'suporte', 'Quem é o operador na LGPD?', 'Quem realiza o tratamento de dados em nome do controlador e conforme suas instruções.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-hw13', 'hardware', 'Firmware x software?', 'Firmware é o software embarcado no hardware (ex.: BIOS/UEFI) que controla funções básicas; software é o programa executado pelo sistema.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-hw14', 'hardware', 'O que a UEFI trouxe em relação à BIOS?', 'Interface mais moderna, suporte a GPT e discos acima de 2 TB, Secure Boot e inicialização mais rápida.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-hw15', 'hardware', 'O que é memória virtual?', 'Recurso do SO que usa parte do disco (pagefile/swap) como extensão da RAM quando ela está cheia.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-hw16', 'hardware', 'O que é um barramento?', 'Canal de comunicação que transporta dados, endereços e sinais entre os componentes (ex.: PCI Express).')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-hw17', 'hardware', 'RAID 1 x RAID 0?', 'RAID 1 é espelhamento (redundância); RAID 0 é striping (desempenho, sem proteção dos dados).')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-hw18', 'hardware', 'O que é hot swap?', 'Troca de componente com o equipamento ligado, comum em discos e fontes redundantes de servidores.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-hw19', 'hardware', 'Manutenção preventiva x corretiva?', 'Preventiva evita falhas (limpeza, atualizações, revisão). Corretiva corrige o que já falhou.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-hw20', 'hardware', 'Núcleo (core) x thread?', 'O núcleo executa instruções; a thread é a unidade lógica de execução. Hyper-threading cria 2 threads por núcleo.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-so13', 'so', 'Comando Linux para copiar arquivos?', 'cp; com cp -r copia diretórios e seu conteúdo.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-so14', 'so', 'Comando Linux para mover ou renomear?', 'mv (move arquivos/diretórios e também renomeia).')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-so15', 'so', 'Comando Linux para criar diretórios?', 'mkdir; com mkdir -p cria toda a árvore de caminho.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-so16', 'so', 'Como listar processos no Linux?', 'ps (ex.: ps aux) para uma foto; top/htop para monitorar em tempo real.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-so17', 'so', 'Como encerrar um processo no Linux?', 'kill PID; kill -9 força o encerramento.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-so18', 'so', 'O que é swap no Linux?', 'Área no disco usada como extensão da RAM quando a memória física se esgota.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-so19', 'so', 'su x sudo no Linux?', 'su troca para outro usuário (su - para root); sudo executa um comando com privilégios elevados.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-so20', 'so', 'Atalhos Win + L e Win + E?', 'Win + L bloqueia a sessão; Win + E abre o Explorador de Arquivos.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-rd15', 'redes', 'TCP x UDP?', 'TCP é orientado à conexão e confiável (handshake). UDP não tem conexão nem garantia de entrega.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-rd16', 'redes', 'Quais são as 7 camadas do modelo OSI?', 'Física, Enlace, Rede, Transporte, Sessão, Apresentação e Aplicação.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-rd17', 'redes', 'O que faz um switch?', 'Encaminha frames na camada 2 usando o endereço MAC, dentro da mesma LAN.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-rd18', 'redes', 'O que é VLAN?', 'Segmentação lógica de uma rede física em redes virtuais isoladas.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-rd19', 'redes', 'O que é NAT?', 'Tradução de endereços IP privados em públicos, permitindo que vários dispositivos acessem a internet.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-rd20', 'redes', 'Portas de e-mail (SMTP, POP3, IMAP)?', 'SMTP 25/587 (envio), POP3 110 e IMAP 143 (recebimento); com TLS: 465/587, 995 e 993.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-rd21', 'redes', 'O que é latência?', 'Tempo de ida e volta de um pacote até o destino, medido em milissegundos (ping).')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-rd22', 'redes', 'Wi-Fi 5 x Wi-Fi 6?', 'Wi-Fi 5 = 802.11ac; Wi-Fi 6 = 802.11ax (mais eficiência e desempenho em ambientes cheios).')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-ae13', 'escritorio', 'CONT.NÚM x CONT.VALORES?', 'CONT.NÚM conta células com números; CONT.VALORES conta células não vazias (texto, números etc.).')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-ae14', 'escritorio', 'Para que serve SEERRO?', 'Retorna um valor alternativo quando a fórmula gera erro, como #N/D ou #DIV/0!.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-ae15', 'escritorio', 'PROCV x PROCH?', 'PROCV procura na vertical (coluna); PROCH procura na horizontal (linha).')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-ae16', 'escritorio', 'Atalho para salvar no Office?', 'Ctrl + B (salva o arquivo no Word, Excel e PowerPoint).')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-ae17', 'escritorio', 'O que é .xlsx?', 'Formato atual do Excel (Office Open XML); .xls é o formato antigo.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-ae18', 'escritorio', 'Como concatenar textos no Excel?', 'Com o operador & (ex.: =A1&B1) ou a função CONCATENAR/CONCAT.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-ae19', 'escritorio', 'O que é referência circular?', 'Fórmula que referencia a própria célula, gerando erro ou loop de cálculo.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-ae20', 'escritorio', 'Extensão do LibreOffice Calc?', '.ods (Open Document Spreadsheet); Writer é .odt e Impress é .odp.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-in13', 'internet', 'O que é uma URL?', 'Endereço que localiza um recurso na web: protocolo + domínio + caminho.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-in14', 'internet', 'O que é HTTP?', 'Protocolo de transferência de hipertexto; sem criptografia (o HTTPS adiciona TLS).')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-in15', 'internet', 'Download x upload?', 'Download é receber dados do servidor; upload é enviar dados para o servidor.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-in16', 'internet', 'Para que serve o cache do navegador?', 'Guardar cópias locais de páginas e arquivos para acelerar o acesso e reduzir tráfego.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-in17', 'internet', 'O que é VPN?', 'Rede privada virtual: túnel criptografado que protege a conexão e oculta o tráfego.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-in18', 'internet', 'O que é spam?', 'Mensagens não solicitadas, geralmente publicitárias ou fraudulentas, enviadas em massa.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-in19', 'internet', 'O que é o campo Cc?', 'Cópia carbono: os destinatários da cópia ficam visíveis para todos.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-in20', 'internet', 'IaaS, PaaS e SaaS?', 'IaaS entrega infraestrutura, PaaS entrega plataforma e SaaS entrega software pronto (ex.: Drive, Office 365).')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-sg13', 'seguranca', 'O que é um vírus?', 'Malware que se anexa a arquivos ou programas e se replica quando executado.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-sg14', 'seguranca', 'O que é um worm?', 'Malware que se autorreplica pela rede sem precisar de um arquivo hospedeiro.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-sg15', 'seguranca', 'O que é spyware?', 'Software que espiona a atividade do usuário e coleta informações sem consentimento.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-sg16', 'seguranca', 'Phishing x pharming?', 'Phishing engana por mensagens/sites falsos; pharming redireciona o usuário a sites falsos via DNS/hosts.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-sg17', 'seguranca', 'O que é um honeypot?', 'Sistema isca para atrair atacantes, estudar técnicas e desviar a atenção de alvos reais.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-sg18', 'seguranca', 'O que é WAF?', 'Web Application Firewall: filtra o tráfego HTTP/HTTPS e protege aplicações web de ataques.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-sg19', 'seguranca', 'O que é hash?', 'Função que gera um resumo de tamanho fixo e irreversível, usado para verificar integridade.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-sg20', 'seguranca', 'Como funciona a criptografia simétrica?', 'Usa uma única chave para cifrar e decifrar, sendo rápida, mas exige compartilhar a chave com segurança.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-bd15', 'bd-prog', 'Comando SQL para excluir registros?', 'DELETE FROM tabela WHERE condição; sem WHERE apaga todas as linhas.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-bd16', 'bd-prog', 'Comando SQL para criar tabela?', 'CREATE TABLE nome (colunas e tipos).')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-bd17', 'bd-prog', 'DELETE x TRUNCATE x DROP?', 'DELETE remove linhas (aceita WHERE); TRUNCATE esvazia a tabela; DROP apaga a estrutura inteira.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-bd18', 'bd-prog', 'O que é índice em banco de dados?', 'Estrutura que acelera buscas, ao custo de espaço e de escrita mais lenta.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-bd19', 'bd-prog', 'O que significa ACID?', 'Atomicidade, Consistência, Isolamento e Durabilidade: propriedades de transações.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-bd20', 'bd-prog', 'O que é MER?', 'Modelo Entidade-Relacionamento: modelo conceitual com entidades, atributos e relacionamentos.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-bd21', 'bd-prog', 'O que é um SGBD?', 'Sistema de Gerenciamento de Banco de Dados, como MySQL, PostgreSQL e SQL Server.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-bd22', 'bd-prog', 'Para que serve GROUP BY?', 'Agrupar linhas para aplicar funções de agregação, como SUM, COUNT e AVG.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-ia13', 'ia', 'O que é uma rede neural?', 'Modelo computacional inspirado em neurônios, organizado em camadas que aprendem padrões.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-ia14', 'ia', 'O que é deep learning?', 'Aprendizado profundo: redes neurais com muitas camadas, capazes de aprender padrões complexos.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-ia15', 'ia', 'O que é aprendizado não supervisionado?', 'Treinamento sem rótulos; o modelo descobre padrões e agrupamentos nos dados.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-ia16', 'ia', 'O que é aprendizado por reforço?', 'Agente que aprende por tentativa e erro, recebendo recompensas e punições.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-ia17', 'ia', 'O que é um token em LLM?', 'Unidade de texto (parte de palavra) que o modelo processa e usa para prever o próximo token.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-ia18', 'ia', 'O que é engenharia de prompt?', 'Técnica de elaborar instruções claras e contextualizadas para obter melhores respostas da IA.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-ia19', 'ia', 'Fine-tuning x RAG?', 'Fine-tuning ajusta o modelo com dados próprios; RAG busca em uma base de conhecimento antes de responder.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-ia20', 'ia', 'IA discriminativa x generativa?', 'Discriminativa classifica/decide; generativa cria novos conteúdos (texto, imagem, código).')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-sp14', 'suporte', 'O que é NOC?', 'Network Operations Center: central que monitora redes e infraestrutura em tempo real.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-sp15', 'suporte', 'O que é help desk?', 'Central de atendimento que registra e resolve demandas dos usuários de TI.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-sp16', 'suporte', 'O que é um problema no ITIL?', 'Causa desconhecida de um ou mais incidentes; seu objetivo é eliminar a causa raiz.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-sp17', 'suporte', 'O que é uma mudança (change) no ITIL?', 'Alteração planejada e controlada em um serviço ou ambiente de TI.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-sp18', 'suporte', 'SLA x OLA?', 'SLA é o acordo com o cliente; OLA é o acordo interno de nível operacional entre equipes.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-sp19', 'suporte', 'O que é CMDB?', 'Base de dados de gerenciamento de configuração, com os itens de configuração e suas relações.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-sp20', 'suporte', 'O que é escalonamento de chamado?', 'Encaminhar o chamado a um nível superior quando não é resolvido no nível atual.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-sp21', 'suporte', 'O que é dado anonimizado na LGPD?', 'Dado que não permite identificar o titular; nesse caso, a LGPD não se aplica a ele.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-ptl1', 'pt-leitura', 'Compreensão x interpretação de texto?', 'Compreensão extrai informações explícitas e implícitas do texto; interpretação constrói sentidos a partir das pistas textuais e do contexto, sem fugir do texto.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-ptl2', 'pt-leitura', 'Informação explícita x implícita?', 'Explícita está declarada no texto; implícita é inferida a partir de pistas (conectivos, palavras, contexto).')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-ptl3', 'pt-leitura', 'O que é o tema de um texto?', 'A ideia ou assunto central sobre o qual o texto se desenvolve.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-ptl4', 'pt-leitura', 'O que é a finalidade de um texto?', 'Sua função comunicativa predominante: informar, convencer, instruir, narrar, emocionar.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-ptl5', 'pt-leitura', 'O que é inferência?', 'Conclusão autorizada pelas pistas do texto, mesmo sem estar escrita literalmente.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-ptl6', 'pt-leitura', 'O que é tese?', 'A ideia/opinião central defendida em um texto argumentativo.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-ptg1', 'pt-generos', 'Notícia x reportagem?', 'Notícia: breve, factual e concisa. Reportagem: aprofunda o tema com contexto, dados e entrevistas.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-ptg2', 'pt-generos', 'Narrar, descrever, dissertar e instruir?', 'Narrar conta fatos; descrever caracteriza; dissertar expõe/defende ideias; instruir ensina procedimentos.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-ptg3', 'pt-generos', 'O que é coerência textual?', 'O sentido global do texto, a relação lógica entre as ideias e a ausência de contradições.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-ptg4', 'pt-generos', 'Coesão x coerência?', 'Coesão é a articulação na superfície (conectivos, pronomes, repetição, substituição). Coerência é a lógica global do sentido.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-ptg5', 'pt-generos', 'Estrutura do texto dissertativo-argumentativo?', 'Tese (introdução) + desenvolvimento com argumentos + conclusão. A tese pode aparecer no início ou no fim.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-ptg6', 'pt-generos', 'Elementos da narração?', 'Personagens, tempo, espaço, enredo (situação inicial, complicação, clímax, desfecho) e narrador.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-ptc1', 'pt-coesao', 'O que é coesão textual?', 'A ligação entre as partes do texto por conectivos, pronomes, repetição e substituição lexical.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-ptc2', 'pt-coesao', 'O que é referenciação anafórica?', 'Retomada de termo já mencionado (ex.: Maria comprou um livro. Ela adora ler).')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-ptc3', 'pt-coesao', 'O que é catáfora?', 'Referência a algo que ainda será dito (ex.: Eis o plano: estudar).')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-ptc4', 'pt-coesao', 'Que relação o conectivo ''portanto'' indica?', 'Conclusão. Outros: ''mas'' = oposição; ''porque'' = causa; ''embora'' = concessão.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-ptc5', 'pt-coesao', 'Que relação o conectivo ''embora'' indica?', 'Concessão: fato que poderia impedir a ação principal, mas não impede.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-ptc6', 'pt-coesao', 'Sinonímia x antonímia?', 'Sinônimos têm sentido semelhante; antônimos têm sentido oposto.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-ptr1', 'pt-recursos', 'Denotação x conotação?', 'Denotação é o sentido literal/dicionário; conotação é o sentido figurado, dependente do contexto.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-ptr2', 'pt-recursos', 'O que é polissemia?', 'Uma mesma palavra com vários sentidos possíveis conforme o contexto.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-ptr3', 'pt-recursos', 'O que são pronomes relativos?', 'Palavras como ''que'', ''qual'' e ''onde'' que retomam um antecedente (ex.: o livro que li).')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-ptr4', 'pt-recursos', 'Oração adjetiva explicativa x restritiva?', 'Com vírgulas = explicativa (acrescenta informação); sem vírgulas = restritiva (limita o antecedente).')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-ptr5', 'pt-recursos', 'O que indica o futuro do presente do indicativo?', 'Ação futura em relação ao momento da fala (farei, irei, estudarei).')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-ptr6', 'pt-recursos', 'Que relação ''apesar de'' indica?', 'Concessão/contraste: ideia contrária que não impede o fato principal.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-ptv1', 'pt-variacao', 'Variação diatópica, diastrática e diafásica?', 'Diatópica = região; diastrática = grupo social; diafásica = situação/estilo.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-ptv2', 'pt-variacao', 'Variedade prestigiada x estigmatizada?', 'Prestigiada é a de grupos de maior prestígio social; estigmatizada sofre preconceito, o que não a torna linguisticamente inferior.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-ptv3', 'pt-variacao', 'O que é preconceito linguístico?', 'Julgar uma variedade como ''errada'' com base em critérios sociais, e não linguísticos.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-ptv4', 'pt-variacao', 'O que é adequação linguística?', 'Escolher o registro (formal/informal) conforme a situação comunicativa, o interlocutor e a finalidade.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-ptv5', 'pt-variacao', 'Oralidade x escrita?', 'Modalidades distintas, com características próprias; não há hierarquia de valor entre elas.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-ptv6', 'pt-variacao', 'Quando se exige a norma padrão?', 'Em contextos formais: redação oficial, textos escolares/acadêmicos e situações profissionais que pedem registro formal.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-ptw1', 'pt-reescrita', 'O que é paráfrase?', 'Reescrever um texto com outras palavras, preservando o sentido original.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-ptw2', 'pt-reescrita', 'Concordância com ''fazer'' indicando tempo?', 'Fica no singular: ''Faz dez anos que ele partiu''.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-ptw3', 'pt-reescrita', 'Quando ocorre crase?', 'Quando há preposição ''a'' + artigo/pronome ''a'' diante de feminino determinado: ''Vou à escola''.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-ptw4', 'pt-reescrita', '''Assisti ao filme'' x ''Assisti o filme''?', 'A norma padrão pede ''Assisti ao filme'' (assistir no sentido de ver exige a preposição ''a'').')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-ptw5', 'pt-reescrita', 'Vírgula em oração adverbial deslocada?', 'Separa-se por vírgula: ''Mesmo cansado, o aluno terminou a prova''.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

insert into public.flashcards (id, topic, front, back)
values ('f-ptw6', 'pt-reescrita', 'Concordância com ''haver'' indicando existência?', 'Fica no singular: ''Havia muitos alunos'', ''Houve problemas''.')
on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;

commit;
