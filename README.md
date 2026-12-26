# questoes-para-concurso-de-TI

Plataforma de estudos para o **Concurso Unificado do Piauí (COPESE/UFPI)** — cargo **Técnico de Informática** — com upload de editais em PDF de diferentes bancas.

## Funcionalidades

- **Painel** com progresso por disciplina, monitoramento de evolução, pontos fortes/fracos e assuntos ordenados por probabilidade de cair na prova
- **Upload de edital em PDF** para identificar a banca, extrair o conteúdo programático e estudar cada matéria com questões relacionadas (processamento local no navegador, sem envio do arquivo)
- **Matéria pronta: Matemática e Raciocínio Lógico** com módulos, prioridades por tópico, progresso salvo e ordem recomendada de estudo
- **Questões comentadas** (850 questões) com filtros por disciplina, assunto, dificuldade, busca e favoritas — todas as disciplinas divididas em subtemas, incluindo Matemática e novas questões de Língua Portuguesa e Informática
- **Língua Portuguesa** organizada pelos tópicos do edital (leitura, gêneros, coesão, recursos linguísticos, variação e reescrita)
- **Blocos no padrão COPESE/UFPI**: Língua Portuguesa com 4 blocos completos de 10 questões (texto-base, 5 alternativas A-E, julgamento de itens I/II/III) e 145 questões de Informática no estilo da banca, incluindo 105 questões novas nas áreas de hardware, sistemas operacionais, redes, escritório, internet, segurança, banco de dados/programação, IA e suporte/LGPD
- **Quiz** com questões embaralhadas, filtro por assunto e correção comentada
- **Simulados completos** no padrão COPESE/UFPI: 50 questões, 4 horas, cartão-resposta, cronômetro, correção automática com mínimos por bloco, revisão comentada e histórico — 5 provas prontas + simulado personalizado
- **Flashcards** com modo de revisão e marcação de domínio
- **Bizus & Banca** com macetes, pegadinhas clássicas, perfil da COPESE/UFPI e estratégia de prova
- **Banco de questões online** via Supabase (com fallback para os dados locais)
- Tema claro/escuro e progresso salvo no navegador (localStorage)

## Tecnologias

- Next.js 15 (App Router)
- React 19
- Tailwind CSS
- Supabase (PostgreSQL gratuito)

## Banco de dados online (Supabase)

O app busca as questões e flashcards do Supabase quando as variáveis de ambiente estão configuradas. Sem elas, usa automaticamente os dados embutidos em `lib/data.js`.

1. Crie um projeto gratuito em [supabase.com](https://supabase.com).
2. No **SQL Editor**, execute `supabase/schema.sql` e depois `supabase/seed.sql`.
3. Copie `.env.example` para `.env.local` e preencha `NEXT_PUBLIC_SUPABASE_URL` e `NEXT_PUBLIC_SUPABASE_ANON_KEY` (Project Settings > API).
4. Reinicie o servidor (`npm run dev`). Na Vercel, cadastre as mesmas variáveis em **Settings > Environment Variables** e faça o redeploy.

Para atualizar o seed após editar as questões em `lib/data.js`, rode:

```bash
npm run seed:sql
```

Isso regenera `supabase/seed.sql` e `supabase/setup.sql`; depois basta executá-los novamente no SQL Editor.

Para enviar as questões/flashcards direto para o Supabase (sem copiar SQL), com `SUPABASE_SECRET_KEY` no `.env.local`, rode:

```bash
npm run seed:db
```

O comando faz upsert das questões e flashcards existentes em `lib/data.js`.

## Desenvolvimento

```bash
npm install
npm run dev
```

Acesse http://localhost:3000.

## Build de produção

```bash
npm run build
npm start
```

## Deploy

Deploy na [Vercel](https://vercel.com). O projeto é detectado automaticamente como Next.js.
