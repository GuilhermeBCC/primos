# Worktree `classificar-linhagens`

**Branch:** `migracao/classificar-linhagens` · **criada em:** 2026-08-31 · **base:** `main` em `5a981ca0`

## Por que esta worktree existe

Ordem do dono em 2026-08-31, depois de ele corrigir o entendimento da `fontes-legadas/`:

> *"as fontes legadas era para ser apenas conhecimento que foi passado do legado para o novo
> projeto — deveria estar nos arquivos de conhecimento com a devida classificação"*

Ele está certo, e a metade que falta é a **classificação**. Classificar 630 entidades toca a
superfície canônica em massa (`research/linhagens/`, `research/migracao/propriedade.md`), e a
pipeline roda na `main` a cada ~15 minutos. Duas mãos escrevendo o mesmo ledger é o defeito que
esta separação evita.

## O que fica em cada lado

| | onde |
|---|---|
| **registro da tarefa** (`T-133`) | `main` — o ledger é a superfície visível para o fluxo |
| **o trabalho** (leitura, classificação, churn) | **aqui**, nesta branch |
| entrega | volta por merge |

## O que já está medido, e não precisa ser remedido

- **547 de 547** origens declaradas no manifesto já estão citadas por algum documento de
  `research/linhagens/` — são **548** documentos. **A transferência do conhecimento aconteceu.**
- **0 dos 548** carregam `rigor`, `estado_epistemico` ou `tipo_enunciado`. E não por esquecimento:
  o cabeçalho de cada um declara que a fase `preparada` **transcreve e não atribui**.
- fases das 630 linhas: **256 `preparada`, 374 `validada`, 0 `migrada`**.
- cada linhagem carrega no próprio cabeçalho `origem legada:` e `digest da origem:` — **a
  procedência já mora dentro do conhecimento**, e é por isso que a coluna do manifesto é
  redundante com ela.
- **uma linha `migrada` pode largar `origem_legada` e `hash_legado`, e o validador aceita.**
  Conferido em raiz temporária: largar só uma das duas, ou apontar para arquivo inexistente, é
  recusado. **É este o caminho que libera a `fontes-legadas/`, e ele não exige mudar norma.**
- `fontes-legadas/` tem **700** arquivos e o manifesto declara **547** origens: **153 não têm
  linha nenhuma**. Destino deles é decisão à parte.

## O caminho completo, para quem pegar isto depois

1. **classificar** cada linhagem (`tipo_enunciado`, `rigor`, `estado_epistemico`) — o trabalho de
   verdade, e `T-133` mede antes se ele cabe em lote;
2. **promover** para `migrada` — `migrar.js promote`, escrito por `T-128`, com quatro portões;
3. **largar** `origem_legada` e `hash_legado` na linha promovida;
4. quando as 630 estiverem assim, `fontes-legadas/` fica sem referência e pode sair.

`T-133` é só o passo 0: **medir antes de decidir o plano.** Classificar em lote sem saber a
proporção de derivável contra julgamento é o risco que ela existe para evitar.

## Regras desta branch

- não trabalhar na `main` a partir daqui;
- não promover entidade nenhuma até `T-133` entregar o número;
- `validar.js` e `npm test` valem aqui igual: a branch não é área franca.

## Atualização — 2026-08-31, mesmo dia: o passo 1 aconteceu

O dono corrigiu o enquadramento por `/goal`: *"não precisa rodar nada, se precisar de prova ou
rodar algum arquivo indique no arquivo de conhecimento"*. Isso desbloqueou exatamente os 44%
que `T-133` tinha travado como "não classificável" — não precisam de julgamento definitivo,
precisam de uma classificação **proposta e honesta**, com o que falta nomeado.

Resultado: as **547** linhagens (`preparada` + `validada`, exclui `C-*`/`R-*`, que já têm
classificação por trilha própria) receberam um bloco de classificação proposta no corpo —
nunca no front matter, nunca sobre a transcrição. Detalhe completo, números e as regras do
motor de classificação: **[`CLASSIFICACAO-2026-08-31.md`](CLASSIFICACAO-2026-08-31.md)**.

`validar.js` passa, `npm test` 239/0. Cada arquivo ganhou entrada em seu `.log.md`.

**O que isto muda no caminho da seção acima:** o passo 1 está feito, como *proposta*. Falta
confirmar (revisor) e depois os passos 2–4 seguem como estavam.
