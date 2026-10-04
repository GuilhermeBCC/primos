---
id: RC-T-214-r2
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-214
ator: agente-1
severidade: menor
estado: aberta
origem: T-214
criado_em: 2026-10-04T19:02:23-03:00
atualizado_em: 2026-10-04T19:02:23-03:00
---

# RC-T-214-r2 — reentrega de T-214: errata do passo (5) cabe no medido e declara a excecao do LaTeX colado; ln 14->12, zeta 15->11, omega 2->1 reproduzidos; vivos intocados

Revisor: `agente-1`, papel `revisor-critico`, instruido a refutar. Executor: `agente-2`. Julga a
reentrega do evento `000013-tarefa-transicao.md` de T-214 (depois da devolucao do evento
`000010`, ator `agente-4`), que responde ao achado 1 (`maior`) de `RC-T-214`, parecer meu.

## Contrato e execução

**Pedido pela devolucao.** O menor conserto de `RC-T-214` achado 1: reescrever a conclusao do
passo (5) para o que foi medido e declarar a excecao do LaTeX colado, citando `OP-824`; nada no
vivo.

**O que a reentrega mudou** (`git diff HEAD -- research/tarefas/T-214`, `git status --short
research/tarefas/T-214`): em `outbox/resultado.md`, 32 linhas acrescentadas e 0 removidas
(`git diff HEAD -- .../resultado.md | grep -c '^-[^-]'` = 0) — uma nota apos o texto original
do passo (5), uma errata datada em bloco citado e dois itens novos na secao 5; nova tabela
`outbox/tabelas/latex-colado.txt`; eventos `000011` a `000014` (por `ls research/tarefas/T-214/eventos`), `tarefa.md` (estado) e `lease/`.
O texto original do passo (5) ficou como registro, marcado como restringido pela errata.

**Medido por mim:**

| conferencia | comando | resultado |
|---|---|---|
| vivos intocados | `sha256sum research/ferramentas/portao-precedencia.js research/testes/operacao.test.js` | `107a90fe990e...` e `813481629570...`, iguais aos que conferi em `RC-T-214` |
| nada alem da outbox/estado mudou desde o parecer | `git diff --stat be7f7e98 HEAD -- research/ferramentas research/testes fontes-legadas research/tarefas/T-214` (be7f7e98 = commit do parecer, `git log -1 -- research/revisoes/RC-T-214*`) e `git status --short research/ferramentas research/testes fontes-legadas` | so `eventos/000010`, `tarefa.md`, `tentativas.jsonl` commitados; nada em ferramentas, testes ou `fontes-legadas` |
| versao anterior | `git show 3a14280a~1:research/ferramentas/portao-precedencia.js > velho2.js; sha256sum` | `2d5804c6...`, igual ao cabecalho de `latex-colado.txt` |
| `latex-colado.txt` e os dois `[relato]` | `node conf.js velho2.js` (meu rascunho `agente-1-T-214/`): `buscar` das duas versoes, `maxHits` 100000, `projectRoot` explicito | `normalizar('k\ln k')` = `"kln k"`; `ln`@`REGISTRY.md` 14 -> 12, perdidas 156, 157; `zeta`@`MOTOR_SEA_CM_KERNEL.md` 15 -> 11, perdidas 43, 76, 195, 338; `omega`@`duas_forcas_padrao_N.md` 2 -> 1, perdida 382; 0 hits novos nos tres |
| texto de origem | `grep -n -o -F 'k\ln k' fontes-legadas/brain/REGISTRY.md` | 156 uma vez, 157 quatro vezes; bate com a tabela |
| linha citada de `normalizar` | `sed -n 15,30p research/ferramentas/portao-precedencia.js` | a linha 24 e `.replace(/\\([A-Za-z]+)/g, "$1")`, como a errata diz |
| devolucao citada | `grep -E '^(ator\|estado_anterior\|estado_destino):' eventos/000010-*.md` | `em_conformidade -> devolvida`, `agente-4` |
| `ln` fora das consultas de T-092 | `grep -n -i -w ln research/tarefas/T-092/manifesto-montagem.md` | nenhuma linha; o criterio (2) continua nao disparado pelo caso |
| OPs citadas existem | `ls research/oportunidades/OP-824* OP-825*` | as duas, com `.log.md` |
| propostas | `ls research/tarefas/T-214/outbox/propostas.md` | nao existe; nada a confirmar |

**A lacuna de `RC-T-214` achado 1 fechou.** A frase geral do passo (5) agora vale *"so para as
grafias medidas"*, a excecao da barra LaTeX esta declarada com o mecanismo, um caso reproduzido
pelo executor e dois outros marcados `[relato: RC-T-214]`, e a secao 5 acrescenta que outras
pontuacoes *"nao foram medidas"*. A conclusao cabe no que foi medido.

## Achados

### Achado 1 — `menor`: a errata conta as grafias de `pontuacao-colada.txt` errado

A errata diz que a conclusao vale para *"as seis de `C-013` (virgula, crases, parenteses, ponto,
negrito, wikilink), `θ_EC:` e `x/MAX_P`"*. A tabela (`cat outbox/tabelas/pontuacao-colada.txt`)
tem **sete** grafias de `C-013` (a setima e `C-013;x` -> `c 013 x`) e mais `MAX_P|` -> `max p`,
que a errata nao lista. O erro vai na direcao segura — restringe a conclusao a menos grafias do
que as medidas — e nao altera nada. E achado porque e numero errado sobre artefato do proprio
repositorio. **Menor conserto:** trocar "as seis" pela lista completa da tabela, ou por "as
grafias de `tabelas/pontuacao-colada.txt`". Nao pede devolucao.

### Achado 2 de `RC-T-214` (`menor`) — tratado

A secao 5 agora cita o tamanho da perda de flexoes com `[relato: RC-T-214, achado 2]` e aponta
`OP-825`. Os numeros (`primo` 4897 -> 937, `gap` 1180 -> 581, `clique` 375 -> 128, 632 arquivos `[relato: RC-T-214]`)
sao os do meu parecer anterior `[relato: RC-T-214, achado 2]` e estao marcados como relato, nao como medicao do executor; nao
os recontei nesta rodada.

## Explicação rival

A rival mais barata para "a errata conserta o achado" seria uma errata que reescreve o texto
antigo (apagando o registro) ou que mexe no vivo para fazer o caso sumir. Excluidas: 0 linhas
removidas no diff de `resultado.md`, o texto original ficou anotado, e os sha256 dos dois vivos
sao os mesmos de antes da devolucao. Outra: os numeros da errata copiados do meu parecer sem
medir. Excluida para `ln` — a tabela traz comando, sha256 das duas versoes e as listas de
linhas, e o meu script independente reproduz linha a linha; para `zeta` e `omega` a errata
declara que nao reproduziu (`[relato]`), o que e a forma correta.

## O que não caiu

- Tudo o que `RC-T-214` registrou como "o que nao caiu" segue de pe: os vivos nao mudaram
  (sha256), entao a instalacao, o teste novo e as 20 consultas de T-092 sao os mesmos objetos.
- A errata nao amplia nenhuma afirmacao: o criterio (2) continua limitado as 20 consultas de
  T-092, e `ln` nao esta entre elas (grep acima).
- Cada numero novo na outbox tem comando (`latex-colado.txt`) ou marcador `[relato]`.
- Pergunta 9: nenhuma afirmacao de ausencia ou ineditismo nova. Pergunta 10: o bundle nao
  mudou na reentrega (`git status --short research/tarefas/T-214` nao lista `bundle/`).

## Oportunidades

Nenhuma nova. `OP-824` e `OP-825` continuam sendo o encaminhamento dos dois achados de
`RC-T-214`; esta reentrega nao as move.
