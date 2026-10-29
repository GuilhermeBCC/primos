---
id: RC-T-278
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-278
ator: critico-T278-s1
severidade: maior
estado: aberta
origem: revisao critica de T-278
criado_em: 2026-10-28T22:18:13-03:00
atualizado_em: 2026-10-28T22:18:13-03:00
---

# RC-T-278 — T-278 contagem reproduz (R05=42) mas omite que o conserto nomeado foi medido e rejeitado em T-274

## Contrato e execução

A entrega promete: das 138 entradas em `bloqueada`, R05 (parecer bloqueante sem aresta de devolução) tem 42, com conserto nomeado (`tarefas.js`, `NEXT.em_revisao` + `devolvida`); critério de morte não disparou. Conferido por mim, com comandos (motor `node` local, Windows):

- `node research/tarefas/T-278/outbox/codigo/classificar_bloqueios_t278.js --sha256 3056319a...188d` reproduz 138 entradas, 5 SEM_CAUSA, 32 multi-regra, R05=42 (em_revisao 40, em_conformidade 2), R02 17, R07 16. `sha256sum` de script, codificação, tsv, pre-registro e resumo bate com os declarados. Efeito colateral: o rerun regravou `resumo_t278.json` com +1 evento (3788 eventos lidos e 3496 transições na saída do rerun; [hipótese] o evento novo é transição posterior à execução do executor); restaurei os dois campos a 3787/3495 por `sed` e o sha256 voltou a `f1190562...2308`.
- Amostra (awk sobre `entradas_t278.tsv` + leitura de `eventos/*.md`): 42 R05 lidas por varredura de "bloqueante" no motivo completo. 40 trazem a palavra; T-105#16 (grafia "BLOQUEANTE", ok) e T-238#9 não: T-238#9 diz severidade `maior`, ou seja, não é bloqueante. Os 4 de T>=200 (T-203#10, T-227#9, T-230#9, T-238#9) são pareceres do crítico seguidos de `em_revisao -> bloqueada`; 3 bloqueantes, 1 `maior`. T-040#24 e T-077#63 são recusas do integrador (já declaradas). Portanto R05 genuíno (parecer bloqueante do crítico) = 39 a 40, não 42.
- Ordem das regras: `awk` sobre a coluna `regras_que_casam`: R05 casa em 45 entradas; casa **sozinha** em 36. Com qualquer permutação de ordem R05 fica >= 36 (e 3 delas a perde para R04 só pela ordem). Não cai abaixo de 20. A ordem não decide o veredito.

## Achados

1. **maior** — Omissão de precedente medido. `RES-T-278` §3 e §4 apresentam o conserto de R05 como "candidata A de `RES-T-272`, já parecerizada", sem dizer que a mesma aresta foi **medida e rejeitada** por T-274 (`research/tarefas/T-274/outbox/resultado.md` §2-3: X/G=0.793 [relato: resultado.md de T-274, lido] > 0.5, decisão BASE; `RC-T-274` confirma). `grep -c "T-274\|RC-T-274"` nos seis arquivos de `bundle/*.md` e em `outbox/resultado.md` e `propostas.md` de T-278 dá 0: nem entrou no bundle nem figura em `prova-contexto.md` como exclusão (pergunta 10; e a afirmação de que A foi só "parecerizada" é frase por omissão, pergunta 9). Escopo reduzido, não derrubado: T-274 mediu o custo de ator em devoluções por `maior|menor` (G=29), e R05 é outra população (pareceres bloqueantes que hoje vão a `bloqueada`), então a rejeição não transfere automaticamente. Menor conserto: acrescentar a `resultado.md` §3/§4 que o mecanismo nomeado em R05 é o já rejeitado por T-274 em população vizinha, com o número, e que "conserto identificável" aqui significa nomeado e não viável.
2. **menor** — Rótulo R05 "parecer bloqueante" casa também `merito reprovado` com severidade `maior` (T-238#9) e recusas do integrador (T-040#24, T-077#63). Ressalva do executor cobre só os dois do integrador. Menor conserto: citar T-238 na ressalva; efeito no veredito nulo (R05 >= 39).
3. **menor** — Codificação não cega (declarada) e `peek` não versionado (declarado): o executor leu os 138 motivos antes de escrever as regras. Só afeta o poder das categorias, não a contagem de R05, que o regex de R05 (`rc-t-N` perto de `bloqueante`) reproduz e eu verifiquei por leitura. Aceito como declarado; o `peek` não sustenta nenhum número.
4. **observação** — A saída por `bloqueada` é desenho defendido no próprio `tarefas.js` (comentário OP-081, linhas 100-126; `NEXT.em_revisao` sem `devolvida` por `grep`). O conserto de R05 é troca de desenho, não correção de defeito; o executor já disse isso.

## Critério de morte

Não disparou, e a razão é a redação: o critério e a exigência (6) do planejador pedem conserto **nomeado** (arquivo + mecanismo), não viável nem aceito. R05 com 42 (>= 36 sob qualquer ordem) nomeia `research/ferramentas/tarefas.js` e o mecanismo. O fato de a candidata A estar rejeitada por T-274 não faz o conserto deixar de estar nomeado; faz o resultado dever declarar a rejeição (achado 1). Leitura alternativa (conserto precisa ser viável) mataria a tarefa, mas isso reinterpreta o critério depois do resultado, o que o papel proíbe; fica para o integrador/dono, não para mim.

## Explicação rival

A contagem 42 é só frequência do evento mais comum no fluxo (todo parecer bloqueante de crítico vai a `bloqueada`, por desenho) e não indica defeito. Não excluída, e o executor a declara ("contagem não é custo"). Não altera o que a tarefa afirma, que é contagem sob regras fixas.

## O que não caiu

Reprodução integral (138, 5, 32, 42, hashes), controle cruzado com T-272, congelamento da codificação antes da execução (`pre-registro.txt`), R05 robusto à ordem (>= 36), ausência de outra causa >= 20 (R08 18 como máximo secundário, [relato: resultado.md §3]), linguagem ("não é custo", "R1").

## Oportunidades

Nenhuma nova; a proposta do executor (medir horas em `bloqueada` das entradas R05) vem de pergunta que o resultado pediu e tem critério de morte a verificar na confirmação.
