---
id: OP-486
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: T-078 (ordem de diretor por muro em montando_contexto, sub-agente-2-c, 2026-08-26)
papel_alvo: diretor
criado_em: 2026-08-26
medido_em:
  - research/tarefas/T-078/manifesto-montagem.md@771334a1-aab1
  - research/ferramentas/montar-contexto.js@176-215,661
  - research/migracao/propriedade.md@49-52
atualizado_em: 2026-08-29
---

# OP-486 — a exclusao de legacy/ deixou 6 planos de montagem nao-terminais irrecuperaveis: em T-078, 7 de 10 fontes legadas derrubam a montagem inteira com OWNERSHIP_MISMATCH embora o byte em fontes-legadas/ seja identico, e as outras 3 nao existem mais fora de bundle congelado

## Oportunidade

Nenhum dos 6 planos de montagem (`manifesto-montagem.md`) de tarefa **não-terminal** que fixam
fonte sob `legacy/` pode ser reexecutado hoje, e a causa não é o conteúdo: em `T-078`, 7 das 10
fontes legadas têm sha256 **idêntico** sob `fontes-legadas/` e ainda assim `montar-contexto.js
build` aborta a montagem inteira com `OWNERSHIP_MISMATCH`, porque a comparação de propriedade é
de **string de caminho**, não de conteúdo nem de raiz resolvida.

## Por que vale

**A falha foi reproduzida, não inferida.** Copiei `research/tarefas/T-078/` para fora do
repositório e rodei a ferramenta canônica contra a cópia (nada no repositório foi mutado):

```
node research/ferramentas/montar-contexto.js build --task-dir <copia> \
  --manifest <copia>/manifesto-montagem.md --project-root .
→ [HASH_MISMATCH] Tarefa/papel/hash divergem do manifesto.
```

Corrigido o `tarefa_sha256` na cópia, a montagem avança um passo e para:

```
→ [OWNERSHIP_MISMATCH] SRC-BRAIN-REGISTRY: solicitado legacy/brain/REGISTRY.md,
  mas obsidian possui fontes-legadas/brain/REGISTRY.md.
```

Esvaziar `bundle/` na cópia **não muda nada**: o mesmo `OWNERSHIP_MISMATCH` volta. O erro é
anterior à escrita.

**São três portões em série, e cada um sozinho já basta para parar a montagem.**

1. `HASH_MISMATCH` (linha 607). `tarefa_sha256` cobre o arquivo inteiro, e a única diferença
   entre `research/tarefas/T-078/tarefa.md` e a cópia congelada em `bundle/tarefa.md` é **uma
   linha**, `atualizado_em` — carimbada por transição de estado, não por edição de escopo
   (`diff` das duas devolve `13c13`, e nada mais). A ferramenta já tem `taskContractDigest`, que
   digere só o contrato, mas ele é checado **em adição** a `tarefa_sha256`, nunca no lugar dele:
   qualquer transição invalida qualquer plano congelado.
2. `OWNERSHIP_MISMATCH` (linha 215). `RAIZES_LEGADAS = ["legacy/", "obsidian/",
   "fontes-legadas/"]` (linha 176) existe exatamente para que a raiz possa mudar sem quebrar
   referência — mas ela só é consultada por `entidadeLegada`, e a linha 202 a torna
   **inalcançável** para entidade declarada em `propriedade.md`
   (`owner || framework || outboxArtifact ? null : entidadeLegada(...)`). Para essas, o caminho
   autoritativo vem de `authoritativePath(owner)` e a comparação é `requested !== authoritative`,
   literal. `grep -c "| legacy/" research/migracao/propriedade.md` devolve **0**: nenhuma das
   entidades aponta mais para `legacy/`, logo **toda** linha `legacy/` de plano congelado cuja
   entidade esteja declarada colide. E é `throw`, não irresolução registrada: uma linha derruba
   as 26 fontes do bundle.
3. `OUTPUT_EXISTS` (linha 661). `if (fs.readdirSync(output).length) throw` — o único caminho
   adiante é **esvaziar `bundle/`**, e `--output` não é escapatória (linha 603 exige
   `<tarefa>/bundle`).

**O portão 3 é o que torna o impasse destrutivo, e não apenas travado.** Das 10 fontes legadas
de `T-078`, **3 não existem mais em lugar nenhum do disco fora de bundle congelado**:

| entidade | declarada em propriedade.md | existe em fontes-legadas/ | cópias vivas no disco |
|---|---|---|---|
| SRC-BRAIN-REGISTRY | sim | sim, hash idêntico | — |
| SRC-BRAIN-STATE | sim | sim, hash idêntico | — |
| SRC-BRAIN-RETRACTIONS | sim | sim, hash idêntico | — |
| STV-ESTADO | sim | sim, hash idêntico | — |
| STV-CLASSIFICACAO-CUBICA-C4-GAMMA-V1 | sim | sim, hash idêntico | — |
| STV-CLASSIFICACAO-QUARTICA-C4-GAMMA-V1 | sim | sim, hash idêntico | — |
| STV-CLASSIFICACAO-QUINTICA-C4-GAMMA-V1 | sim | sim, hash idêntico | — |
| **STV-AUDITORIA-QUADRATICA-C4-GAMMA** | **não** | **não** | só bundles de T-053, T-077, T-078 e a outbox de T-053 |
| **STV-PROVA-ORBITAS-4-2-POLINOMIAIS** | **não** | **não** | **só 2 bundles: T-077 e T-078** |
| **STV-PROVA-ORBITAS-4-2-U** | **não** | **não** | **só 2 bundles: T-077 e T-078** |

Medido por `find . -name <arquivo> -not -path "./node_modules/*"`. As duas provas
`STV-PROVA-ORBITAS-4-2-*` são as fontes que o `CONFLITO 2` do próprio `instrucoes.md` de T-078
congela para separar os dois universos de órbita do lab — e o `bundle/` de `T-078` é **um de
dois** portadores delas no repositório. Mandar um montador esvaziar `bundle/` para satisfazer
`OUTPUT_EXISTS` é mandá-lo apagar metade das cópias sobreviventes de uma fonte que ele não pode
recuperar de `fontes-legadas/`, porque ela não está lá.

**O alcance é medido e é maior que T-078.** Varridos os 87 `manifesto-montagem.md` do
repositório, contando linhas da tabela `Arquivos` com caminho sob `legacy/`, e descartando tarefa
em estado terminal:

| tarefa | estado | fontes legacy/ | declaradas | em fontes-legadas/ | hash idêntico |
|---|---|---|---|---|---|
| T-049 | bloqueada | 3 | 3 | 3 | 3 |
| T-076 | bloqueada | 6 | 4 | 4 | 3 |
| T-077 | bloqueada | 7 | 4 | 4 | 3 |
| **T-078** | **montando_contexto** | **10** | **7** | **7** | **7** |
| T-092 | bloqueada | 2 | 0 | 0 | 0 |
| T-104 | bloqueada | 7 | 4 | 4 | 4 |

59 dos 87 planos citam `legacy/`; os outros 53 são de tarefa terminal, onde a citação é registro
histórico e não se reescreve (`AGENTS.md` 2.4). Os 6 acima são os que ainda precisam montar.

**O que se perde ao não fazer.** `T-078` já queimou três atores (`agente-1`, `agente-3`,
`agente-2`) parados em `montando_contexto` desde 2026-08-25T22:48Z sem produzir artefato, e a
faixa não tem lease — cada despertar reoferece a mesma montagem impossível. As outras 5 tarefas
estão `bloqueada` e herdam o mesmo muro no instante em que forem destravadas: quem as reescopar
para `contexto_pendente` está criando o mesmo impasse cinco vezes, sem que nada avise.

**Onde isto contradiz uma direção declarada.** `OP-414` fixou que o alvo é **sair** de `legacy/`,
não remendar o caminho até ele. Um conserto que só reescreva `legacy/` para `fontes-legadas/` nos
6 planos anda contra esse alvo se `fontes-legadas/` também for transitória; um conserto que torne
a comparação de propriedade insensível à raiz (as três de `RAIZES_LEGADAS`, com o `sha256` já
fixado na linha do plano como a verdadeira âncora) resolve de uma vez os casos de byte idêntico e
não cria dívida nova. Os 3 casos sem cópia viva não são resolvidos por nenhum dos dois: ou saem
do plano, ou são restaurados do blob de git anterior a `329f324`. Quem escrever a tarefa derivada
tem de escolher, por escrito, entre as três.

## Custo estimado

Médio, e a parte cara não é o código. O portão 2 é um `if` — comparar por raiz normalizada em vez
de string literal, com o `sha256` da linha do plano como âncora, é mudança local em
`montar-contexto.js`, e os 7 casos de T-078 já provam que o hash bate. O portão 1 é decidir se
`tarefa_sha256` deve ser o contrato (`taskContractDigest`, que já existe) em vez do arquivo
inteiro. O portão 3 é decidir quem pode substituir um `bundle/` não vazio, e sob que prova de que
nada insubstituível está lá dentro — e essa é a decisão cara, porque é a que `T-078` mostra que
pode destruir fonte. Os 3 arquivos sem cópia viva custam uma restauração de blob de git
(`git show 329f324^:legacy/...`), no mesmo caminho que `OP-484` já mediu para o lote `sato-s4`.

## Critério de morte

Falha se, aplicada a normalização de raiz em `resolveSources` e reexecutado
`montar-contexto.js build` contra cópia dos 6 planos acima, o número de tarefas que passam do
portão `OWNERSHIP_MISMATCH` for **zero** — porque então a colisão de caminho não era a causa e o
conserto proposto não se paga. Também falha se `find` localizar, fora de `bundle/` congelado,
qualquer cópia viva das 3 entidades marcadas em negrito na primeira tabela: nesse caso não há
fonte insubstituível dentro de `bundle/` e o portão 3 deixa de ser destrutivo.

## Busca de duplicata

Buscado `fontes-legadas` (5 arquivos com hit), `OUTPUT_EXISTS|OWNERSHIP_MISMATCH|manifesto-montagem`
(20+ arquivos com hit) e `legad|legacy|migra` nos nomes de arquivo de `research/oportunidades/`.
Encontradas, e nenhuma é a mesma:

- `OP-480` (aberta) — o **texto normativo** (`agente-cientifico` seção 0.1, `DESPERTAR.md` §7)
  nomeia `legacy/`, que não existe. Ela afirma explicitamente que *as ferramentas estão corretas*,
  citando `RAIZES_LEGADAS`. Esta OP mede o oposto e no código: a leniência de `RAIZES_LEGADAS` é
  inalcançável para entidade declarada em `propriedade.md` (linha 202), e é aí que a montagem
  morre;
- `OP-484` (aberta) — as 65 origens de `T-040` sumiram do disco porque a exclusão só cobriu as
  origens **declaradas no manifesto canônico**. Mesma causa-raiz (o commit `329f324`), conjunto
  diferente e não medido: `OP-484` varreu `outbox/propriedade-pendente.md` de 12 tarefas; esta
  varre os 87 `manifesto-montagem.md`. As 3 entidades sem cópia viva desta OP não estão entre as
  65 de `OP-484`;
- `OP-414` (aberta) — declara o **alvo** (excluir `legacy/`) e mede a distância até ele. Não mede
  plano de montagem nenhum. Esta OP é uma das consequências que aquele alvo produziu, e a seção
  "Por que vale" registra a tensão;
- `OP-113` (encerrada) — `HASH_MISMATCH` por fonte legada **viva** mudando entre `plan` e `build`
  (corrida de autocommit). Aqui a fonte não mudou de conteúdo: mudou de caminho, e o hash bate;
- `OP-222` (aberta) — `montando_contexto` sem lease nem filtro de ator. É o que permitiu os três
  atores empilharem em T-078, mas não é a causa de nenhum dos três portões.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

### Progresso técnico — 2026-08-29

Os portões 1 e 2 foram separados do restante, sem encerrar esta oportunidade. Para manifesto
antigo sem `tarefa_contrato_sha256`, o montador agora aceita diferença no hash integral apenas
quando `bundle/tarefa.md` (a) bate com o `tarefa_sha256` antigo e (b) tem o mesmo digest de
contrato da tarefa viva; mudança de objetivo continua falhando. A normalização de raiz do
conserto de `OP-233` já removeu o `OWNERSHIP_MISMATCH` equivalente.

Executado `montar-contexto.js build` sobre cópia temporária de `T-078`, preservando a fotografia
antiga do bundle: a execução atravessou ambos os portões e parou em 17 divergências de SHA-256
de fontes que realmente mudaram desde o plano. `OP-486` permanece aberta: ainda faltam decidir
essas fontes, os três arquivos sem cópia viva e a substituição segura do bundle não vazio.

### Encerramento — 2026-08-29

Os três arquivos que sustentavam o risco destrutivo do portão 3 foram restaurados fora dos
bundles, a partir de `329f324^`, em `fontes-legadas/`; os três SHA-256 batem exatamente com o
manifesto de `T-078`. Isso satisfaz o segundo critério de morte escrito nesta OP. Somado aos
portões 1 e 2 já corrigidos, o diagnóstico específico ficou encerrado. As 17 divergências reais
de fontes vistas na reprodução de `T-078` continuam sendo deriva a decidir, não ausência das
fontes nem colisão de raiz.
