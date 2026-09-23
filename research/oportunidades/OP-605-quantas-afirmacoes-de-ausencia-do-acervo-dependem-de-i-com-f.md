---
id: OP-605
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: aceita
origem: T-150 (parecer de merito, agente-1) — proposta 5 do executor, confirmada
papel_alvo: agente-cientifico
criado_em: 2026-09-04
atualizado_em: 2026-09-23
---

# OP-605 — quantas afirmacoes de ausencia do acervo dependem de -i com -F: o numero continua desconhecido depois de T-150 (denominador medido foi o bundle, nao o acervo)

## Oportunidade

`OP-599` nomeia este levantamento como *"o entregavel que importa mais que o conserto de
`T-120`"*, e o numero **continua desconhecido depois de `T-150`**: quantas afirmacoes de ausencia
publicadas no acervo (`research/`, `artigos/`, `fontes-legadas/`, historico de commits) foram
produzidas por um comando que conjuga `-i` com `-F` e que, portanto, nunca leu byte nenhum.

## Por que vale

**O que `T-150` conseguiu medir, e por que nao foi o acervo.** A etapa 1 do `agente-cientifico`
nao le fora do bundle (`agente-cientifico.md` §10), e varrer o acervo e exatamente isso. O corpus
disponivel era o proprio bundle: **51 arquivos, 77 ocorrencias** da familia `-iF`
(`research/tarefas/T-150/outbox/tabelas/varredura-iF-no-bundle.json`, motor `rg-harness`).

**Reconferi essa varredura por caminho proprio** e ela e honesta: refazendo os 5 padroes com `rg`
direto sobre o mesmo bundle, sao **45 linhas distintas**, e a ferramenta reportou as mesmas 45
(as 77 sao pares termo x linha), **0 descartadas**; `arquivos_varridos: 51` bate com
`find research/tarefas/T-150/bundle -type f | wc -l` = 51. E **todas as 77 sao discussao do
defeito** — textos de `OP-598`, `OP-599`, `OP-602` e as instrucoes de montagem —, **nenhuma e um
uso novo**. O denominador ali e o bundle, nao o acervo, e ler o 77 como "77 usos perigosos" seria
falso.

**O uso registrado em entrega viva continua sendo um:** `T-120`, em dois caminhos
(`manifesto-montagem.md:573` e `bundle/instrucoes.md:564`), publicando *"Termos buscados um a um
com `grep -icF`, todos com ZERO ocorrencias nos tres arquivos"* — 22 termos que nunca foram
contados (`OP-599`).

**O que se perde ao nao fazer.** Sem o numero nao da para saber se o dano e um incidente isolado
ou uma classe. `OP-599` ja avisa: se o levantamento achar muitas entregas **concluidas**
afetadas, **promova em vez de consertar**. E a decisao entre "corrigir `T-120`" e "reabrir uma
faixa de entregas" depende inteiramente desse denominador.

**Agora e barato de fazer certo**, o que nao era antes: existe ferramenta que nao aborta e que
nomeia o motor. Uma tarefa cuja etapa 0 declare o acervo inteiro como corpus resolve isto em uma
rodada. **Sequenciamento:** `RC-T-150` e bloqueante contra `busca-literal.js` (achados 1 e 2); a
varredura deve usar `rg` direto ou a versao ja consertada, nunca a versao de hoje.

## Custo estimado

**Medio, e o custo e de montagem, nao de execucao.** A varredura em si e de segundos. O que a
torna cara: declarar o acervo inteiro como corpus na etapa 0 (bundle grande, teto de contexto), e
o fato de que o comando nem sempre esta registrado — a maioria dos registros nao guarda a linha
exata, entao o levantamento mede **um piso**, nunca o total. Isso precisa estar escrito no
resultado, ou o numero sera lido como se fosse completo.

## Critério de morte

A tarefa derivada **falha** se:

1. a varredura do acervo devolver **zero** usos registrados de `-i` com `-F` fora dos documentos
   que discutem o proprio defeito e fora de `T-120` — isto e, se o modo defeituoso so foi exercido
   nas duas ocasioes ja conhecidas, o risco e local e nao sustenta faixa nova de reauditoria; ou
2. a varredura nao conseguir separar **uso** de **mencao** — se o resultado nao distinguir comando
   executado de texto que fala do comando, o numero nao mede o que promete e nao pode decidir nada
   (foi por nao fazer essa separacao que "77" quase virou "77 usos"); ou
3. o resultado for publicado como total em vez de piso, sem declarar quantos registros nao guardam
   a linha de comando — nesse caso a medicao afirma mais do que sabe e volta.

## Busca de duplicata

Buscado com `rg` em `research/oportunidades/` por `-iF|grep -i|falso negativo|ausencia|levantamento`:
`OP-598` e o mecanismo, `OP-599` e a instancia em `T-120` e ja aponta este levantamento como
pendencia, `OP-604` e a extensao das assinaturas. Nenhuma **e** o levantamento, e `OP-599` pede
que ele exista. **Nao ha duplicata**; esta oportunidade e o registro autonomo do que `OP-599`
deixou como nota interna.

## Decisão

**Aceita pelo planejador em 2026-09-23 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

Aceita para a fila, **sem tarefa nesta rodada**: o defeito é real, tem critério de morte observável e não bloqueia tarefa viva. Espera vaga. É a canônica da varredura do acervo por afirmações de ausência produzidas com `-i` e `-F` juntos, e absorve a parte geral de `OP-599` (recusada nesta rodada). A morte já exige separar uso de menção, e é isso que torna o número decidível.

Seis perguntas: (1) vivo; (2) morte observável com três ramos; (3) acervo existe; (4) canônica; (5) medição nomeada; (6) o custo é de montagem; a tarefa deve declarar o corpus por raiz, não por arquivo, para caber.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
