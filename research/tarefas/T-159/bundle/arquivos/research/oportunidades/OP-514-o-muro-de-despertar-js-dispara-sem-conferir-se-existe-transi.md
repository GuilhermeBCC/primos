---
id: OP-514
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: Z-022, rodada de zelador de agente-1 em 2026-08-31
papel_alvo: diretor
criado_em: 2026-08-31
atualizado_em: 2026-08-31
---

# OP-514 — o muro de despertar.js dispara sem conferir se existe transicao legal, e a propria ordem de escalada realimenta a contagem: medido em T-120 (em_revisao), o dry-run em_revisao->em_conformidade retorna ok para agente-1 e agente-3, e a quarta linha de tentativas.jsonl foi gravada pela ordem de diretor servida pelo proprio muro

## Oportunidade

O muro de `research/ferramentas/despertar.js:800` dispara contando apenas *atores que
receberam a ordem e nao mudaram o estado*, sem nunca conferir se ainda existe transicao legal
a partir daquele estado — e a ordem de escalada que ele mesmo serve grava uma nova linha em
`tentativas.jsonl` no MESMO estado (`despertar.js:1075`), de modo que a contagem que o muro le
so pode crescer.

## Por que vale

MEDIDO em `T-120` (`em_revisao`), 2026-08-31, com o repositorio no estado atual.

`research/tarefas/T-120/tentativas.jsonl` tem quatro linhas, todas em `em_revisao`:

```
{"ator":"agente-3","estado":"em_revisao"}
{"ator":"agente-2","estado":"em_revisao","recusa":true}
{"ator":"agente-1","estado":"em_revisao"}
{"ator":"agente-1","estado":"em_revisao"}
```

`atoresQueBateram` (linhas nao-`recusa`) devolve `{agente-3, agente-1}` = 2 =
`ATORES_ANTES_DE_ESCALAR`, entao a tarefa esta murada e sai da fila servivel.

**Peca 1 — a transicao legal existe.** Com `tarefas.js transition --dry-run true` para
`em_revisao -> em_conformidade`:

| ator | dry-run |
|---|---|
| `agente-1` | `{"ok": true, "modo": "SEM ESCREVER", "estado_destino": "em_conformidade"}` |
| `agente-3` | `{"ok": true, "modo": "SEM ESCREVER", "estado_destino": "em_conformidade"}` |
| `agente-2` | `[SEPARACAO_VIOLADA] agente-2 entregou esta tarefa e nao pode julga-la` |

Dois dos tres atores do quadro podem mover `T-120` agora, por uma aresta que o grafo aceita e
que a separacao nao barra. O muro nao esta protegendo de um bloqueio: esta escondendo trabalho
servivel. A ordem que ele serve no lugar prescreve *"reescopar, decompor em filhas, ou
'bloqueada' com --oportunidade"* (`despertar.js:550`) — as tres saidas erradas para uma tarefa
que so precisa que alguem feche o merito. Vale notar que o esgotamento vizinho
(`despertar.js:696`) ja aprendeu a conferir elegibilidade (`barrados.has(ator)`, `unicoElegivel`
em Z-019); o muro ficou para tras.

**Peca 2 — a escalada se realimenta.** `servirEscalada` devolve `tarefa: m.tarefa.id`,
`estado_atual: m.tarefa.status` e `proximo_estado: null`. Com `--reservar`, o laco de
`despertar` cai no ramo `if (ordem.tarefa && !ordem.proximo_estado)` e chama
`registrarTentativa(dir, ator, ordem.estado_atual)` (`despertar.js:1075`) — gravando uma
tentativa em `em_revisao` para quem recebeu a ordem de **diretor**, nao a ordem de revisor. A
quarta linha de `T-120` e exatamente isso: `agente-1` aparece duas vezes.

O `Set` esconde o custo enquanto o mesmo ator repete; com atores distintos, cada rodada de
escalada adiciona um nome, e o `porque` servido ao diretor passa a afirmar que eles
*"receberam esta ordem em 'em_revisao' e o estado nao mudou"* — falso, porque receberam a
ordem de escalada. A lista que justifica o muro passa a ser composta pelas vitimas do muro.

O que se perde ao nao fazer: `T-120` (e toda tarefa que caia no mesmo padrao) fica fora da fila
servivel indefinidamente, com trabalho legal disponivel, enquanto consome rodadas de diretor
que prescrevem remedios inaplicaveis — o mesmo desperdicio de ciclo que `OP-099` e `OP-404` ja
mediram nesta mesma funcao.

## Custo estimado

Duas pecas, e a segunda e barata; a primeira e que exige julgamento e por isso este achado nao
foi resolvido na zeladoria.

1. **nao realimentar** (pequeno, um ato): nao gravar tentativa quando a ordem servida e a de
   escalada — a informacao ja e redundante, porque o muro que a produziu ja esta visivel. Nao
   muda o gatilho de nada;
2. **conferir legalidade antes de murar** (medio, e uma decisao de escopo): as opcoes nao sao
   equivalentes e escolher entre elas nao e ato de zelador. Nao murar enquanto houver ator
   elegivel com transicao legal muda QUAIS tarefas chegam ao diretor, e a competencia do
   diretor sobre *"tarefa em que dois atores bateram no mesmo muro"* esta declarada em norma
   (`PAPEIS.md` linha 80, `papeis/diretor.md` secao 6). Alternativas: (a) murar so quando
   nenhum ator do quadro passa no dry-run — mas isso e quase o teste de esgotamento, e os dois
   mecanismos precisariam ser reconciliados em vez de duplicados; (b) manter o muro e trocar o
   `porque` servido, para que o diretor seja instruido a servir a aresta legal em vez de
   reescopar; (c) elevar `ATORES_ANTES_DE_ESCALAR` quando ha aresta legal. Sao efeitos
   diferentes sobre a fila e sobre a carga do diretor.

## Criterio de morte

Se, com o conserto aplicado, `despertar --ator agente-1` NAO servir `T-120` (ou uma tarefa
equivalente: murada, com dry-run `ok` para o ator que pergunta) como ordem de trabalho normal,
e ela continuar saindo apenas como escalada de diretor, entao o conserto nao atacou a causa e
esta oportunidade falha. E se, apos duas rodadas de escalada servidas a atores distintos,
`tentativas.jsonl` da tarefa murada ganhar linhas novas no mesmo estado, a peca 2 nao foi
consertada.

## Busca de duplicata

Buscado `muro`, `emparedad`, `bateram`, `tentativa` em `research/ferramentas/despertar.js`,
`research/governanca/` e `AGENTS.md`. Encontrados os achados vizinhos, todos ja fechados e
nenhum cobrindo estas duas pecas: `OP-099` (o ramo do muro fazia `return` e escondia a fila —
corrigido para `push+continue`, e o proprio achado declara "recalibrar `registrarTentativa`"
como item 3 fora de escopo, que e exatamente a peca 2 aqui); `OP-404` (recusa na selecao nao
gravava nada, `bateram` ficava vazio — criou `registrarRecusa`); `OP-081` (criou a aresta
`em_revisao -> bloqueada`); `Z-019` (esgotamento em faixa singleton) e `Z-021` (contagem por
visita, nao por nome de estado) — os dois consertaram a CONTAGEM, nenhum conferiu a
LEGALIDADE. Em `research/oportunidades/`, nenhuma aberta cita `despertar.js` com este recorte.

Registro do desvio de fila: criada com `--forcar-op true`. O titulo nomeia so ferramenta do
fluxo, entao `oportunidades.js criar` a rotearia de volta para a zeladoria — de onde ela veio
(`Z-022`), e o item ja foi triado la. O motivo de estar aqui nao e ser ciencia: e a peca 2 do
custo mudar competencia declarada em norma, que `papeis/zelador.md` secao 5 proibe o zelador de
decidir.

## Decisao

**Encerrada em 2026-08-31, sem pesquisa nova.** O desenho passou a distinguir prova de
esgotamento de mera telemetria. Depois de lease, posse e guardas de separacao aceitarem o ator
corrente, duas ordens anteriores sem transicao ficam visiveis em
`tentativas_sem_progresso`, mas nao substituem a ordem normal por uma escalada. Falta de ator
continua chegando ao diretor somente pela faixa de esgotamento, que enumera atores barrados.

A ordem de escalada ganhou `tipo_ordem: escalada_esgotamento`, e `--reservar` nao a grava
novamente em `tentativas.jsonl`. O dry-run real
`node research/ferramentas/tarefas.js transition --root research/tarefas --id T-120 --status
em_conformidade --ator agente-1 --reason "conferencia sem escrita de OP-514" --dry-run true`
retornou `ok: true`, sem escrita. Os testes focados `OP-099/OP-514` e `esgotamento: nao
esconde...` passaram: o primeiro serve uma tarefa equivalente no papel normal apesar de dois
nomes no historico; o segundo prova byte a byte que servir a escalada nao acrescenta linha ao
ledger.

As vizinhas `OP-099`, `OP-404`, `OP-475`, `OP-476`, `OP-497` e `OP-498` ja estavam encerradas;
foram preservadas como causas adjacentes, nao reencerradas nem contadas de novo.
