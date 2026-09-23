---
id: OP-611
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aceita
origem: T-152 (proposta 3 do executor, confirmada por agente-3 no parecer de merito)
papel_alvo: agente-cientifico
criado_em: 2026-09-05
atualizado_em: 2026-09-23
---

# OP-611 — o padrao 'refiltrar saida de motor externo por matcher proprio' nao foi varrido no repositorio: e o ramo 3 do criterio de morte de OP-606 e continua sem medicao

## Oportunidade

`OP-606` afirma que o padrao *"chamar um motor externo e depois re-testar a saida dele com um
matcher proprio, descartando em silencio o que os dois nao confirmam"* e **generico**, e o proprio
ramo 3 do criterio de morte dela diz que, se `varrerComRg` for o **unico** ponto do repositorio
com esse desenho, o achado e local e nao merece tarefa propria. `T-152` consertou o ponto e
**declarou, em `resultado.md` §6 item 3, que nao varreu o repositorio**. Ou seja: o conserto e
local sem que ninguem tenha medido se ele e local.

## Por que vale

**Onde esta a lacuna, e ela e do fluxo, nao da entrega.** `T-152` consertou `varrerComRg` e a
correcao foi conferida por caminho proprio no parecer de merito (os 5 fixtures de `OP-606` passam
a lancar `MOTOR_DIVERGIU` pela rota `rg`). O que continua sem medicao e o **denominador**: quantos
outros pontos do repositorio compoem produtor remoto forte com verificador local fraco.

**Candidatos nomeados pelo executor e nao conferidos por ninguem:** `portao-precedencia.js`
(normaliza Unicode/ASCII/LaTeX e depois compara — mesma familia exata), `rag-piloto.js` (funde
rankings de duas fontes) e o estagio hibrido `RAG + literal` de `T-151`.

**O que se perde ao nao fazer.** `OP-606` fica sem resposta para o proprio ramo 3, e o dano que
ela nomeia — ausencia **atestada** falsa — e o dano mais caro deste projeto, porque o falso
negativo sai com certificado. Se o padrao estiver em mais um lugar, o conserto de `T-152` nao
fecha nada: fecha um.

**A varredura ficou barata justamente por causa de `T-152`.** A ferramenta esta instalada e
exposta: `npm run research:buscar -- buscar --termo <padrao> --em research/ferramentas` varre as
ferramentas do fluxo em um lote, e desde esta rodada varre `research/` inteiro (11.291 arquivos,
28 lotes) sem estourar a linha de comando do Windows.

## Custo estimado

**Baixo a medio.** A varredura textual e uma chamada. O caro e a leitura: decidir, por ponto, se
refiltrar e legitimo. Em alguns lugares e — a intencao original do laco de `varrerComRg` era
recuperar **qual** `-e` casou, e ali a correcao certa seria atribuir a linha ao primeiro termo em
vez de descartar. A analogia diz *"procure o descarte sem contador"*, nao *"lance em todo lugar"*.

## Critério de morte

A tarefa derivada **falha** se:

1. a varredura achar que `varrerComRg` era o **unico** ponto com o desenho — nesse caso o ramo 3
   de `OP-606` responde "e local", o achado morre por medicao e isso e resultado, nao fracasso; ou
2. os pontos achados forem todos casos em que o refiltro e **legitimo e completo** (o descarte e
   contado ou impossivel), isto e, o padrao existe mas o dano nao; ou
3. a varredura nao conseguir distinguir, por leitura de codigo, "refiltra e conta" de "refiltra e
   descarta" — se o criterio nao for aplicavel sem executar cada ponto, a tarefa esta mal
   escopada e volta.

## Busca de duplicata

Buscado por `npm run research:buscar` (a ferramenta promovida em `T-152`, motor `rg-harness`,
zero linhas divergentes) em `research/oportunidades` (1231 arquivos, 4 lotes) pelos termos
`refiltr`, `descarta`, `matcher`, `divergenc`: os vizinhos sao `OP-606` (o ponto ja consertado,
que **nomeia** este ramo 3 e nao o executa), `OP-607` (o parser de argv da mesma ferramenta) e
`OP-598`/`OP-604` (o abort do binario). **Nenhuma varre o acervo atras do padrao.** Nao ha
duplicata; esta oportunidade e o ramo 3 de `OP-606` promovido a trabalho proprio, como a propria
`OP-606` prescreve.

## Decisão

**Aceita pelo planejador em 2026-09-23 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

Aceita para a fila, **sem tarefa nesta rodada**: o defeito é real, tem critério de morte observável e não bloqueia tarefa viva. Espera vaga. Carrega o ramo 3 do critério de morte de `OP-606` (recusada nesta rodada porque o conserto local já foi promovido por `T-152`): a varredura do padrão "refiltrar saída de motor externo por matcher próprio" no repositório.

Seis perguntas: (1) vivo: `T-152` declarou em `resultado.md` §6 item 3 que não varreu; (2) morte observável; (3) código existe; (4) sem duplicata; (5) medição nomeada; (6) cabe.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
