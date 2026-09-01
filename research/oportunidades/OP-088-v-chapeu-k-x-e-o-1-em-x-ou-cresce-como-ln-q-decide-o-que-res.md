---
id: OP-088
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: encerrada
origem: objeto do LAB-CRIVO-TENSORIAL-BRIDGE; CTB-P-001 formulada no legado; dono mandou por ciencia na esteira, 2026-08-15
criado_em: 2026-08-15
medido_em:
  - research/labs/crivo-tensorial-bridge/lab.md@4cac51dc7aa7
atualizado_em: 2026-08-31
---

# OP-088 — v-chapeu(k,x) e O(1) em x ou cresce como ln q: decide o que resta da CUN e da ponte condicional C-111

## Oportunidade

`v̂(k,x) = V_Λ(x;q)/x` é O(1) em x, ou cresce como `ln q`? A resposta decide se resta
alguma forma da CUN no intervalo `[q², X₀(k)]` — e, com ela, a ponte condicional `C-111`.

## Por que vale

`CTB-P-001` já está formulada no legado
(`obsidian/labs/crivo_tensorial_bridge/LOG_PESQUISA.md`, "O que ficou SABIDO em
02-03/ago") com **dois preditores rivais separados por 7,8× em k=5** — um experimento
decisivo, barato, em faixa fresca `x ∈ {10⁸, 3·10⁸}`, contra 2 nulos. Objeto declarado do
`LAB-CRIVO-TENSORIAL-BRIDGE` (`research/labs/crivo-tensorial-bridge/lab.md:20`).
**Precedência**: a linha adjacente foi fechada por teorema publicado (Fiorilli–Martin) —
esta OP não reivindica o enunciado geral, só o ponto de decisão empírica.

## Custo estimado

Médio, com um risco nomeado: os scripts extremos do legado (`cun_extreme_scale.exe` etc.)
estão **ausentes do repo** — número sem script não é evidência, então a tarefa começa
reconstruindo o gerador ou refazendo com `primesieve_src/`.

## Critério de morte

Os dois preditores rivais empatarem dentro do erro nos dois pontos de faixa fresca — o
experimento não decide, e a formulação volta para detalhamento. Falha formal distinta: o
gerador não ser reconstruível.

## Busca de duplicata

Buscado "CUN", "v_Lambda", "CTB", "C-111" na fila e em `research/oportunidades/`: OP-024
(rota CRT circular do fronteira3) e OP-060 (bacia K~0,43π²) são linhas distintas. Nenhuma
OP viva sobre `CTB-P-001`.

## Decisão

**Encerrada em 2026-08-31.** Confirmado por busca no repo inteiro (fontes-legadas/, research/tarefas/*/bundle/): nenhum script do lab CTB existe hoje, nem cun_extreme_scale/cun_arbitrary_k/fit_ratio_final nem o proprio btt_r3_validation.py que CTB-P-001 nomeia como base. Risco e mais amplo que o texto original (nao so scripts extremos, todo codigo/ ausente); nao ha versao executavel para rodar em nenhuma escala. Documentado em research/labs/crivo-tensorial-bridge/lab.md, Tecnicas descartadas, com data. Resultado negativo registrado, sem reconstruir gerador do zero (fora do escopo desta rodada).
