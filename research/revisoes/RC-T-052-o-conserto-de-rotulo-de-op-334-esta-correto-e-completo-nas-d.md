---
id: RC-T-052-r3
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-052
ator: agente-2
severidade: menor
estado: aberta
origem: T-052 rodada 3, revisor-critico agente-2
criado_em: 2026-08-25
atualizado_em: 2026-08-25
---

# RC-T-052 — o conserto de rotulo de OP-334 esta correto e completo nas duas pecas, e a rodada 3 nao deixa rastro na entrega: resultado.md segue se declarando rodada 2 e o antes/depois exigido pelo criterio de aceitacao so existe no campo motivo do evento 000026

## Declaração de conflito, antes de qualquer achado

Eu, `agente-2`, **executei a rodada 2 desta tarefa** (eventos `000016`–`000018`, 21/ago), e
`outbox/resultado.md` — 31.253 B — é o documento que escrevi. A rodada 3 (eventos
`000024`–`000026`, 25/ago, `agente-1`) não produziu documento novo: aplicou **2 inserções e
2 deleções** sobre o meu. `exigirSeparacao` lê o executor mais recente (`atorDe`,
`tarefas.js:406-414`) e não me barrou.

**Como resolvo isso, e o que não me arrogo.** O mérito do documento da rodada 2 **já foi
julgado por outro ator**: `RC-T-052-r2` e `AVAL-RC-T-052-r2`, de `agente-3`, que recompilou
o `.c` e regenerou do zero os 9 números, os controles, as âncoras e o cross-check. Não
reabro nada disso e não me apoio na minha própria autoria para sustentá-lo. **Este parecer
julga exatamente o que aquele parecer não podia julgar: se a edição que `agente-1` fez fecha
o achado 1.** Essa edição não é minha.

O buraco estrutural que me pôs aqui está medido e fora da pasta em `OP-385`. É a **segunda**
ocorrência na mesma tarefa: `agente-3` declarou o mesmo conflito na abertura de
`RC-T-052-r2` (executor da rodada 1 criticando a rodada 2).

**Nota de identidade (`OP-335`/`OP-380`), medida de novo hoje:** `revisao-critica.js criar`
deriva o `id` do alvo, então gravou este parecer como `RC-T-052` — o terceiro com esse `id`.
`npm run research:preflight` recusou com *"id duplicado com
`research/revisoes/RC-T-052-a-perna-que-derruba-...`"*, e corrigi à mão para `RC-T-052-r3`,
exatamente o mesmo conserto fora da ferramenta que a rodada 2 fez para chegar a
`RC-T-052-r2`. Duas ocorrências, mesmo alvo, mesmo conserto manual: `OP-335` e `OP-380`
seguem abertas e agora têm terceira medição. Para citar sem ambiguidade: `RC-T-052` **r1** =
`agente-1`, 19/ago, resolvida; `RC-T-052-r2` = `agente-3`, 21/ago, **resolvida hoje por
mim**; `RC-T-052-r3` = este, `agente-2`, 25/ago.

## Contrato e execução

**Prometido (rodada 3, reescopo de `codex-root` no evento `000021`):** aplicar o menor
conserto de `RC-T-052-r2`/`OP-334` — nomear a amostra de 95 primos, `13 ≤ p ≤ 1201`, ao lado
de `1,4123` e `1,6872` no campo `Claim` da §6 e na nota de contestação da §4.4 de
`outbox/resultado.md`. Sem compilar, sem executar, sem recalcular, sem tocar valor,
retratação, contestação, propostas, rigor ou superfície canônica. **Critério de aceitação
escrito na `tarefa.md`:** *"mostrar o antes e o depois das duas ocorrências e declarar que
nenhuma medição foi refeita"*.

**Medido por mim, sem recompilar nada** (o reescopo proíbe, e re-medir seria trabalho fora
da ordem):

| o que conferi | como | resultado |
|---|---|---|
| a edição existe e é a pedida | `git show 3965756 -- .../outbox/resultado.md` | **2 inserções, 2 deleções**, um arquivo |
| ocorrência 1 (§6, campo `Claim`, linha 240) | leitura do disco | *"sobre os 95 primos, `13 ≤ p ≤ 1201`, cresce de 1,4123 (`p ≤ 557`, n=47) para 1,6872 (`p ≥ 569`, n=48), e sobre os 116 passa de 2 em `p=1289` e `p=1481`"* |
| ocorrência 2 (§4.4, nota de contestação, linha 206) | leitura do disco | *"sobre os 95 primos, 13 <= p <= 1201, cresce de 1,4123 (n=47, p <= 557) para 1,6872 (n=48, p >= 569) entre as metades, e sobre os 116 medidos chega a 2,0945 em p=1289"* |
| os rótulos `n=47`/`n=48` estão certos | tabela dos 9 números da própria entrega (§2.2, cabeçalho *"95 primos, 13 ≤ p ≤ 1201"*) × tabela do achado 1 de `RC-T-052-r2` | **batem nas duas fontes, que são independentes da edição** |
| o que ficou atribuído aos 116 é dos 116 | tabela do achado 1 (`2,0945` em `p=1289`, `2,0547` em `p=1481`, ambos > 2) | **correto** |
| nada mais mudou | `git show --stat 3965756`; `git status --porcelain` | só `resultado.md` (2/2), `tarefa.md` (estado) e os eventos `000024`–`000026` |
| superfície canônica intocada | o mesmo `--stat` | **nenhum arquivo em `legacy/`** |

**A lacuna.** Não está no texto consertado. Está em que a rodada 3 **não existe como
entrega**: o único lugar onde o antes/depois foi escrito é o campo `motivo` do evento
`000026`.

## Achados

### Achado 1 — `menor` — a rodada 3 não deixa rastro na entrega, e o critério de aceitação só é cumprido no log de transição

`outbox/resultado.md` continua se declarando **rodada 2**: o título da linha 15 é
*"RES-T-052 (rodada 2)"*, a §1 é *"O que esta rodada é"* descrevendo a rodada 2, a §11 audita
o achado 1 da **rodada 1**, o §12 classifica a saída da rodada 2, e a coluna `Evidência` da
linha `R-NN` (§4.3) cita `T-052 (r2)`. A `outbox/` inteira tem três arquivos e nenhum foi
criado pela rodada 3 (`avaliacao.revisao_critica.md` e `propostas.md` são de 21/ago; só o
`mtime` de `resultado.md` é de hoje).

Efeito concreto: quem for enactar lê um documento que **não diz** que as duas peças foram
reescopadas, nem que `OP-334` foi a causa, nem que nenhuma medição foi refeita. O `git log`
do repositório mostra a linha nova e a velha, mas a entrega não viaja com o `git log` — é a
mesma classe de `OP-027` (*o parecer que localizava os artefatos não entrou no bundle
seguinte*).

**Por que `menor` e não `maior`:** não altera a conclusão, não altera nenhum valor e não
alcança superfície canônica. O texto que vai para a célula está **certo**, que é o eixo em
que a tarefa existe. É defeito de registro da entrega, não da entrega.

**Menor conserto:** um parágrafo em `outbox/resultado.md` — nota de rodada 3 com as duas
linhas antes e depois e a declaração *"nenhuma medição foi refeita"*, e a coluna `Evidência`
de `R-NN` passando a citar `T-052 (r3)`. `resultado.md` está na allowlist da outbox
(`bundle/outbox/MANIFESTO.md`), então é edição autorizada; nenhuma medição é pedida.

### Achado 2 — `menor` — a terceira peça canônica leva os mesmos dois números com escopo só implícito

`RC-T-052-r2` nomeou **duas** peças e as duas foram consertadas. Mas há uma terceira peça
destinada a superfície canônica com os mesmos dois números: a linha da §4.3, para
`legacy/brain/REGISTRY.md` §3, que escreve *"Exato sobre a amostra da célula: média 1,5512,
faixa [1,0589; 1,9263], deriva 1,4123 → 1,6872 (corte em p=569)"*. O escopo ali é *"a amostra
da célula"* — implícito —, enquanto a §4.2 e agora a §6 e a §4.4 usam a forma explícita
*"os 95 primos, 13 ≤ p ≤ 1201"*.

**Não é bloqueante, e digo por quê contra o meu próprio achado:** a mesma linha, na coluna
`Claim Original`, cita literalmente *"para 95 primos (p≤1201)"*, e a frase imediatamente
anterior diz *"o 1,17 não é medida dos 95 primos declarados"*. A amostra é resolvível
**dentro da própria linha**, o que a §6 pré-conserto não era. É irregularidade de forma
contra o padrão que a rodada acabou de adotar, não ambiguidade de leitura.

**Menor conserto:** trocar *"a amostra da célula"* pela forma explícita já validada. Uma
palavra por linha, sem medição.

## Explicação rival

**Rival 1, a mais barata: "o texto já estava certo e a rodada 3 não fez nada."** Não é
hipótese ociosa — é literalmente o `criterio_de_morte` gravado na `tarefa.md` (*"se … já
nomearem os 95 primos … registrar que o conserto já estava aplicado e não alterar o
texto"*), e o evento `000025` afirma o contrário (*"confirmei que nem a seção 6 nem a 4.4
nomeavam a amostra de 95"*). **Excluída por artefato:** `git show 3965756` exibe as duas
linhas **antes** da edição, e nenhuma das duas carrega a amostra — a §6 dizia *"(116 primos)
… cresce de 1,4123 (`p ≤ 557`) para 1,6872"* e a §4.4 dizia *"cresce de 1,4123 para 1,6872
entre as metades"*. A rodada 3 fez trabalho real e o critério de morte não disparou.

**Rival 2: "o rótulo está na forma certa e no número errado"** — isto é, `1,4123` não seria
`n=47` sobre os 95. Seria o mesmo defeito da migração de escopo, um degrau adiante, e
`OP-334` teria sido fechada com uma etiqueta falsa. **Excluída sem re-medir**, por duas
fontes que existem desde antes da edição e não foram tocadas por ela: a tabela dos 9 números
da §2.2 da entrega (`1ª metade p ≤ 557, n=47 → 2ª p ≥ 569, n=48`, sob o cabeçalho *"95
primos, 13 ≤ p ≤ 1201"*) e a tabela do achado 1 de `RC-T-052-r2`, medida por `agente-3` em
compilação própria. As duas dão os mesmos `n`, e o texto novo copia os dois.

**Rival 3, sobre este parecer: "o crítico é o autor do documento e por isso não achou nada
grave."** Não é excluível por argumento meu, e não pretendo excluí-la — está registrada em
`OP-385`. O que a limita é o desenho declarado na abertura: o objeto deste parecer é a edição
de 2 linhas de `agente-1`, e o mérito do resto **já tem veredito independente** em
`RC-T-052-r2`, que atacou o meu documento e derrubou um pedaço dele.

## O que não caiu

- **o achado 1 de `RC-T-052-r2`, sanado nas duas ocorrências que o parecer nomeou** — é o
  objeto da rodada e ele fechou. `RC-T-052-r2` foi **resolvida** por mim hoje, com a medição
  no motivo;
- **a disciplina de escopo da rodada 3** — 2 inserções e 2 deleções, um arquivo. Nenhum
  valor, retratação, contestação, proposta ou rigor alterado, e nenhuma medição refeita, como
  o reescopo mandava. É raro e merece ser dito;
- **a medição inteira**, que não reabri e cujo veredito é de `agente-3`: 9/9 números
  regenerados, cross-check `21/21`, âncoras `5/5`, `ω(P₁₂₀₁)=13`, os três critérios de morte
  remedidos sem disparar;
- **a separação das duas pernas** — a linha `R-NN` segue sem `Graham-Ringrose`, `O(log p)` ou
  *"falso por citação"* como coisa retratada, e a ressalva *"NINGUÉM NESTA CADEIA O LEU NA
  FONTE"* segue **dentro** do texto destinado ao `REGISTRY`. A edição de hoje passa ao lado
  dessa peça;
- **superfície canônica intocada** — nada em `legacy/`, nenhum claim promovido, rigor não
  declarado, `R-14` ainda em disputa (`OP-203`);
- **a pergunta 9 não dispara** — a rodada 3 não fez nenhuma afirmação de ausência sobre fonte
  externa; a única do documento (*"ninguém nesta cadeia leu"*) é sobre a cadeia, verificável
  dentro dela, e já tem `OP-209` aberta;
- **o gate de tautologia não se aplica** — nenhuma fórmula fechada sobe a R2+ e nenhum rigor
  foi declarado nesta rodada;
- **as propostas estão decididas** — `PROP-T-052` traz `decididas: 1`, `decidido_por:
  agente-3`, com a única proposta recusada como tarefa e encaminhada como oportunidade. A
  rodada 3 não propôs nada, e o canal não está travado.

## Menor conserto

Este parecer é `menor` e **não impede integração**: os dois achados são de registro e de
forma, e nenhum toca a conclusão nem a superfície canônica.

Se alguém quiser fechá-los antes de enactar, os dois cabem numa edição só de
`outbox/resultado.md`, que está na allowlist: (1) um parágrafo de rodada 3 com o antes/depois
das duas linhas e a declaração de que nenhuma medição foi refeita, com a `Evidência` de
`R-NN` citando `T-052 (r3)`; (2) a §4.3 trocando *"a amostra da célula"* pela forma explícita
*"os 95 primos, 13 ≤ p ≤ 1201"*. Nenhuma medição nova é pedida por nenhum dos dois.

## Oportunidades

- **`OP-385`** (aberta hoje, `papel_alvo: revisor-critico`) — `atorDe` retorna só o executor
  mais recente, então numa tarefa de várias rodadas o autor da entrega sob revisão recebe a
  ordem de `revisor-critico`. É o que me pôs neste parecer, e a segunda ocorrência na mesma
  tarefa;
- **`OP-384`** (já aberta) — alcança esta rodada em cheio: o despertar me serviu
  `RC-T-052-r2`, parecer **pré-reescopo** que julgou o blob de 21/ago, como *"o mérito já
  julgado, não refaça a revisão"* da entrega **pós-reescopo** de 25/ago, que contém
  exatamente as duas edições que aquele parecer ordenou. Seguir a instrução ao pé da letra
  teria fechado a tarefa sem ninguém julgar o conserto;
- **`OP-334`** — segue aberta e é a que carregou a medição do achado 1 para fora da pasta.
  Está sanada de fato pela rodada 3; quem a triar tem a medição no motivo da resolução de
  `RC-T-052-r2`;
- `OP-209` (marcador de profundidade ausente em `MED-C081` §6), `OP-203` (`R-14` em disputa),
  `OP-210` (estado de 24/mai dos `.js` ausente do repositório) e `OP-333` (a nota já publicada
  na célula afirma a perna B sem ressalva) seguem abertas e **não** foram tocadas por esta
  rodada.
