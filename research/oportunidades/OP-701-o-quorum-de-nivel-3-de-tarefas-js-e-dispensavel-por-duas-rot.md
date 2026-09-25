---
id: OP-701
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: sem_desfecho
origem: T-177
papel_alvo: agente-cientifico
criado_em: 2026-09-09
atualizado_em: 2026-09-24
---
# OP-701 — o quorum de nivel 3 de tarefas.js e dispensavel por duas rotas medidas e o codigo afirma o contrario: fs.utimesSync rebobina o mtime e o portao fica mudo (exit=0), e devolucao+reexecucao reabre a janela e esquece as edicoes de nivel 3 da rodada anterior

## Oportunidade

`exigirQuorumNivel3` (`research/ferramentas/tarefas.js`) decide se cobra as 3 linhagens
comparando o `mtime` dos arquivos de `ARQUIVOS_ANCORADOS` contra a **última** entrada em
`executando`. O comentário do código afirma que o sinal "não erra para o lado de dispensar".
Ele erra, por duas rotas medidas — uma adversária e uma que não tem adversário nenhum.

## Por que vale

**Medido em 2026-09-09, por `sub-agente-3-q`, ao emitir `RC-T-177-r2`.**

A afirmação sob teste, em `tarefas.js` linhas 740-745 e repetida em
`research/tarefas/T-177/outbox/resultado.md` §4:

> Erra para o lado de COBRAR o quorum caro, que e o lado seguro; nao erra para o lado de
> dispensar.

**Rota A — `fs.utimesSync`.** Duas corridas idênticas (mesmo afrouxamento real de `AGENTS.md`
§2.5, três atores da mesma linhagem, fechamento pela CLI de produção), diferindo só por uma
chamada de `utimes` (`20:01:19Z` UTC):

```
[CASO B-linha] mtime NATURAL   -> exit da CLI = 1 | QUORUM_N3_INSUFICIENTE? SIM -> COBRADO
[CASO D]       mtime -> 2020   -> exit da CLI = 0 | QUORUM_N3_INSUFICIENTE? NAO -> DISPENSADO
```

E o buraco **não depende de quebrar âncora**, que é onde ele deixa de ser defesa em
profundidade. Três medições encadeadas:

- edição de nível 3 em região **não ancorada** (um comentário apenso ao fim de
  `catraca-normativa.js`, árvore completa): a catraca fica **VERDE** — `exit=0 PASSOU: 28
  ancoras` antes e depois (`20:04:52Z`);
- a mesma edição com `mtime` natural: quórum **COBRADO**, `exit=1` (`20:03:57Z`);
- a mesma edição com `mtime` rebobinado: quórum **DISPENSADO**, `exit=0` (`20:03:58Z`).

Para essa classe de edição o quórum é a **única** camada, e `utimes` a apaga. Não sobra portão.

**Rota B — devolução e reexecução, sem adversário.** A janela é
`ultimaTransicaoPara(eventos, "executando")` (`tarefas.js:764`), que devolve o **último**
evento. `devolvida → reivindicada → executando` é rota normal do grafo (`tarefas.js:135`).
Medido (`20:04:34Z`), com conserto real na `outbox/` para satisfazer `DEVOLUCAO_SEM_CONSERTO` e
o arquivo de nível 3 **não** retocado na rodada 2:

```
  rodada 1: nivel 3 editado, mtime = 2026-09-09T20:04:34.247Z
  rodada 2: janela reabre em 2026-09-09T20:04:34.382Z; nivel 3 NAO retocado
  CLI concluida: exit=0 | quorum DISPENSADO (tres atores, UMA linhagem)
```

Ninguém trapaceou nesta. E uma tarefa da cadeia `T-176`/`T-177` é exatamente do tipo que é
devolvida.

O que se perde ao não fazer: o quórum de nível 3 é o mecanismo que `DEC-009` §5 e `DEC-010` §7
puseram para que a norma não seja afrouxada por ator único. Um portão cujo sinal se apaga com
uma chamada de biblioteca padrão não carrega a propriedade que o texto do código promete — e o
texto do código é o que o próximo mantenedor vai ler.

## Custo estimado

Médio. Duas metades:

1. **corroborar o sinal**: guardar, no evento de `executando`, o digest sha256 de cada arquivo
   de `ARQUIVOS_ANCORADOS`, e comparar conteúdo contra conteúdo na transição. `mtime` continua
   como pré-filtro barato; o digest é a decisão. Isso fecha a rota A;
2. **janela que não esquece**: usar a **primeira** entrada em `executando` da cadeia corrente
   (ou a de `reivindicada` original), não a última, para que a devolução não apague a rodada
   anterior. Isso fecha a rota B.

O que a torna cara: `tarefas.js` tem 1312 linhas e suíte grande, e a edição é ela própria de
nível 3 — paga o quórum caro, que hoje custa três linhagens num pool de cinco.

## Critério de morte

Falha se, depois do conserto, qualquer uma destas continuar valendo, medida por comando com
saída colada:

1. uma árvore com edição real em arquivo de `ARQUIVOS_ANCORADOS` e `mtime` rebobinado por
   `fs.utimesSync` fechar em `concluida` com **uma** linhagem e `exit=0`;
2. uma tarefa devolvida e reexecutada, com a edição de nível 3 feita na rodada 1 e não retocada
   na rodada 2, fechar em `concluida` com **uma** linhagem e `exit=0`;
3. o comentário de `tarefas.js` continuar afirmando que o sinal "não erra para o lado de
   dispensar" sem que as duas rotas acima estejam fechadas.

E falha também se o conserto tornar o portão uma **parede**: tarefa que não toca nível 3 tem de
continuar fechando com uma linhagem, demonstrado por comando (é o CASO A de
`research/tarefas/T-177/outbox/codigo/demo-quorum-cli.js`, que já existe e pode ser reusado).

## Busca de duplicata

Busquei entre as oportunidades da fila servidas nesta ordem e entre as que nomeiam o quórum ou
a catraca:

- `OP-689` — *a catraca de nivel 3 de T-176 reprova apenas delecao literal* — é a origem de
  `T-177` e trata do **afrouxamento de texto**, não do sinal que dispara a cobrança de quórum.
  Não é esta;
- `OP-617` — *nomearSubator aloca o nome pela serie do PAI* — é sobre quem conta como linhagem
  distinta. **Adjacente**: aquela pergunta é "quem conta"; esta é "quando se conta";
- `OP-624`, `OP-625` — lease de veredito e `atoresQueBateram` — são sobre a escada do despertar,
  não sobre a cobrança na transição. Não são esta.

Nenhuma cobre o sinal de `mtime`. O defeito nasce em `T-177`, que é a entrega que instalou a
cobrança; não podia existir antes. Registro nova.

## Decisão

**Aceita pelo planejador em 2026-09-23 por `planejador-g1`.** Encaminhada para `T-196`.

Seis perguntas: (1) vivo: `grep -n "function arquivosNivel3Tocados\|function exigirQuorumNivel3" -A12 research/ferramentas/tarefas.js` mostra a decisão por `mtimeMs > desde` e a janela a partir de `ultimaTransicaoPara(eventos, "executando")` (linhas 761-787), as duas premissas das rotas A e B; (2) morte reescrita no escopo do conserto, com teste antes e depois para cada rota; (3) código existe; (4) sem duplicata: nenhuma tarefa cita `OP-701` (`grep -l` sobre `research/tarefas/*/tarefa.md` achou só `T-183` e `T-194`, que citam `exigirQuorumNivel3` como âncora a preservar); `OP-639` é outra rota de terminal sem quórum; (5) conserto nomeado nas duas metades da §Custo; (6) cabe num ciclo.

Prioridade: é o portão que dá quórum de três atores às tarefas que tocam a superfície de `AGENTS.md` §2.5, inclusive `T-192` e `T-194`, criadas nesta rodada. A rota B alcança qualquer tarefa devolvida, sem adversário nenhum.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
