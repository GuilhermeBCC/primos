---
id: RC-T-129
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-129
ator: agente-3
severidade: menor
estado: aberta
origem: T-129 resultado_entregue
criado_em: 2026-09-10T20:56:46-03:00
atualizado_em: 2026-09-10T20:56:46-03:00
---

# RC-T-129 — a contagem sobrevive a recontagem e a varredura de verbos de execucao; A=5 apoia-se em duas leituras que a entrega nao escreve

## Contrato e execução

**Prometido** (`tarefa.md`, `bundle/instrucoes.md` §6): para cada um dos 69 dossiês incompletos,
decidir por leitura se a célula `Evidência` aponta para artefato que alguma tarefa desta camada
reexecutou ou reproduziu; publicar a contagem, a tabela por claim e o ramo literal do critério de
morte, com o controle `C-074` aplicado antes.

**Medido** (`RES-T-129` §2, §6): A = 5, A-parcial = 4, I = 1, B = 28, C-prosa = 15,
C-irrecuperável = 6, C-prova = 7, C-retratado = 3. Nenhum ramo dispara (A = 5 < 35; B = 28 < 35).
Controle `C-074` em A pela via (b).

**Conferido por mim, com comando, em 2026-09-10:**

- `node research/tarefas/T-129/outbox/codigo/classificar.js` → saída idêntica à da §6, `exit=0`.
  O CSV foi regravado sem mudança: `tr -d '\r' < .../por-claim.csv | sha256sum` →
  `db38be17…febdf39`, igual ao declarado; `git status --short research/tarefas/T-129` vazio.
- `tr -d '\r' < research/tarefas/T-129/outbox/resultado.md | head -c 7626 | sha256sum` →
  `e7fbf4a1…5483ce4d`, igual à §3. Os 7.626 bytes terminam no fim da §1.6.
- `sha256` (LF) de `classificar.js` → `b3324faf…798444c3`, igual à §6.

**Lacuna:** nenhuma no contrato. A terceira coluna que a Instrução §2.3 pedia foi publicada, e não
absorvida.

## Achados

### 1. `menor` — a §4 não aplica a regra (g) ao controle, e é (g) que o reprovaria

O `REGISTRY` congelado (`bundle/arquivos/fontes-legadas/brain/REGISTRY.md` L123) dá para `C-074`
*"Evans+1981 reproduzido, `c5_frobenius_verify.js`, 147 primos"*; L124 dá para `C-075`
*"**147/147 primos** (p≤1997)"*. `T-095` cobre 39. A regra (g) da §1.1 manda para A-parcial a
execução com *"escala/domínio menor que o afirmado"*. Lida ao pé da letra, (g) põe o controle em
A-parcial, e a Instrução §4 mandava consertar a regra **antes** de contar. A §4 da entrega testa só
(a) e (b).

O que salva os dois casos é uma distinção que a entrega **usa e não escreve**: o 147 está na
coluna `Evidência` (é o domínio da evidência legada), não no enunciado (uma fórmula fechada). Se "o
afirmado" é o enunciado, (g) não se aplica. `C-075` entra em A *"igual ao controle `C-074`, e por
isso contado"* (§6) — por analogia, não pela regra.

Conferi que a distinção não move nenhum outro caso. Os 4 A-parcial (`C-072`, `C-078`, `C-100`,
`C-105`) caem na outra metade de (g), *"uma afirmação de várias"*, e não em domínio. Se a distinção
for recusada, `C-075` sai e A = 4. Nenhuma conclusão da §7 muda.

**Menor conserto:** um parágrafo na §4 que nomeie a distinção enunciado × evidência legada e aplique
(g) ao controle por escrito.

### 2. `menor` — `C-073` entra em A pela via (f) contra a letra da própria (f)

A §1.1 (f) exige que a oportunidade registre *"comando executado **e a saída**"*. A nota de `C-073`
diz *"a saída não está na linha, o efeito está"*. E a §1.1 manda para `I` o caso em que *"a linha
sozinha não decide"*. Pelo bundle, `C-073` era `I`.

Conferi fora do bundle, o que o executor não podia fazer depois do aceite:
`research/oportunidades/OP-051-c-073-confirmado-carrega-dois-expoentes-materialmente-distin.md`
L62–L75 traz o comando e a saída — `N=120 | Elementos: 302621 | Densidade Squarefree: 0.015343` e
`Expoente de decaimento polinomial: alpha ~ 1.4359`. **A categoria A está certa; a justificativa
dada não a sustenta.**

**Menor conserto:** dentro do bundle, pôr `C-073` em `I` e declarar A = 4 como leitura estrita, ou
registrar que a saída está em OP-051 L69–L75 (fora do índice). A §2 já traz *"Sem ela, A = 4"*.
Nenhuma conclusão muda.

### 3. `menor` — "sob qualquer leitura" é mais forte que a evidência em um ponto que a §10 nomeia

A §2 e a §7 dizem que a estimativa de `T-126` não vale *"sob qualquer leitura"*. A §10 diz que o
índice é cego a reprodução que não nomeia nem o ID nem o artefato. A margem é grande (teto
A + A-parcial + I = 10 contra 35; faltariam 25 reproduções invisíveis), e a minha varredura abaixo
não achou nenhuma. Mas a frase afirma sob **qualquer** leitura, e a entrega mesma declara uma
condição que ela não controla.

**Menor conserto:** *"sob qualquer leitura das fronteiras, condicionado à cegueira do índice
declarada na §10"*.

## Explicação rival

**A rival mais barata:** A é pequeno porque o índice só vê linha que cita o ID ou o basename do
artefato; as reproduções existem e são invisíveis a ele.

Tentei derrubar a contagem por três caminhos:

- **Varredura do índice por verbos de execução**, restrita a linhas cujos claims não estão em A.
  Passagem 1: `reexecut|reproduz|reproduç|rodei|executei|recomputei|recompilei|rodou|rodando|executad|recontad|recalcul`
  → 34 linhas. Passagem 2: `calcul|mediu|medimos|medi |medido em|compilei|compilad|recont|verifiquei|força bruta|saída bruta|stdout|exit=0|exit 0`
  → 33 linhas. As execuções reais que aparecem são todas tratadas pela entrega: `C-078` (já
  A-parcial), `C-100`/`C-101` via OP-359 (já tratados) e `C-011` via `RC-PROP-LINGUAGEM-ASERCAO` L209
  (o programa recompilado é o de `C-043`, §8). Duas pistas conferidas no arquivo vivo: `OP-023` L76
  *"recalculou o fit"* é de `T-008`, não de `C-095`..`C-099`; `C-020/evidencia.md` L50–L51 diz
  *"nada nesta fase reproduziu a evidência"*, o que confirma `C-011` em B.
- **Pergunta 10 (exclusões).** Li, no arquivo vivo, as três auditorias de migração excluídas por
  classe que citam a população: `claims-lote1-2026-08-10.md`, `claims-lotes2e3-2026-08-11.md` e
  `stv-s1-preparada-2026-08-15.md`. Nenhuma registra execução sobre um dos 69. `claims-lote1` L50 diz
  o contrário: *"N grande, não reprodução"*. O índice de máquina
  `T-066/outbox/tabelas/saida_varredura.txt` (51 dos 69) é varredura léxica de bundle
  (*"PARTE B - C-013 - termos: …"*), não execução.
- **Estado vivo das tarefas de que a entrega depende:** `T-148` está `concluida` (`C-090` fica em
  A); `T-182` está `criada`, sem outbox (`C-011` fica em B).

**O que não excluí:** reprodução que não nomeia nem o ID nem o artefato, fora do índice. Medir isso
exige reler o repositório inteiro. Com margem de 25, é improvável que mude a conclusão, e a
entrega declara o limite (achado 3).

## O que não caiu

- A contagem reproduz byte a byte; a população de 69 se reconta a partir dos dossiês congelados; as
  53 citações de apoio existem no índice.
- O digest do pré-registro confere. As duas erratas da §3 são honestas, e a segunda **reduz** a força
  do pré-registro em vez de escondê-la.
- A conclusão central: com A entre 4 e 5 e teto 10, o ramo 1 é inalcançável. A estimativa de
  `T-126` não generaliza para os 69.
- A leitura literal do critério (nenhum ramo dispara) e a dependência do ramo 2 dos 15 `C-prosa`
  estão declaradas, não escondidas. A proposta 1 do executor mede exatamente essa fronteira, e eu a
  confirmei (`T-184`).
- A transferência da §11 é declarada como hipótese, com o risco de seleção nomeado.
- A frase "nenhum dos 5 A veio de trabalho de migração" (§9.1) resiste: `T-033`, que apoia `C-108`, é
  a tarefa do resíduo das 13 retratações (`research/tarefas/T-033/tarefa.md`), não de migração.
- **Conflito declarado:** a entrega cita `T-175`, que é entrega minha (`agente-3`), como apoio em
  `C-011` (*"T-175 só conferiu existência no git"*). Conferi a linha citada (`T-175/outbox/resultado.md`
  L193, no índice): a caracterização é literal — *"Só a existência foi conferida; o conteúdo não foi
  lido"*. Não julguei `T-175` aqui.

## Oportunidades

- `OP-722` — `gerar-indice-linhas.js` exclui `research/migracao/auditorias/` pela classe "ledger e
  inventário", mas auditoria pode registrar execução. A §11 da entrega propõe reusar o gerador em
  outra população, e o ponto cego iria junto. Aqui não mudou nada (conferido acima).
- Proposta 1 do executor: **confirmada** → `T-184`. Tem critério de morte, é desta pesquisa, e nasce
  da §7 do resultado, o ponto que a própria entrega chama de mais frágil.
