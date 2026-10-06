---
id: OP-857
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: passivo-cientifico
estado: aberta
origem: T-193 (proposta 1 de outbox/propostas.md, aceita por agente-4 revisor-critico)
criado_em: 2026-10-06
atualizado_em: 2026-10-06
---

# OP-857 — horizonte_eventos_primos.md L44 (blob d1ee4393, fonte da 1a, 2a e 4a lei de C-044) publica 417441 primos novos no salto 3 contra pi(4879681)=340621; a copia de entropia_salto_quadratico.js (blob f7f573ce) executada em scratchpad reproduz 417441 e deixa sobreviver 294011 compostos e perde 217187 primos (ja no salto 2: 120 compostos, 330 contra pi(2209)=329, X do salto 3 = 2209 = 47^2), entao saltos 2-3 da tabela L42-44 sao saida de crivo defeituoso

## Oportunidade

Os números medidos dos saltos 2 e 3 em `horizonte_eventos_primos.md` L42-44 (blob `d1ee4393`, recuperado em `research/tarefas/T-193/outbox/artefatos-recuperados/`) não são contagens de primos: são sobreviventes de um crivo defeituoso; falseável executando um crivo corrigido e comparando com π.

## Por que vale

A tabela é o único dado medido que a 1ª e a 2ª lei de C-044 tinham (`RES-T-193` §4-§5). Medido por `agente-4` (revisor-critico de T-193), em cópia no scratchpad, sem tocar no repositório:

- `node conferir-anomalias.js` (cópia de `outbox/codigo/`, lendo extração própria por `git show 329f324e^:<caminho>`): `pi(4879681)=340621`, ground truth `pi(1e6)=78498`, `pi(1e7)=664579` conferidos; saída idêntica à `outbox/tabelas/anomalias-saida.json`;
- `node exec-copia.js` (cópia byte a byte do blob `f7f573ce`, `entropia_salto_quadratico.js`): reproduz `Primos descobertos: 417.441`, `P(primo|spoke) 37.43%`, `H 0.953892`, e no salto 2 `326` e `Total primos acum.: 330`;
- `node checa-sobreviventes.js` (reconstrói `avalancheJump` do script e compara com crivo próprio): salto 2 — 120 compostos sobreviventes (primeiros: 121, 143, 169, 187, 209, 221) e 119 primos perdidos; salto 3 — 294011 compostos sobreviventes e 217187 primos perdidos; o "X" do salto 3 é 2209 = 47², composto.

Causa medida: a L39 do script (`if (val > 1) universe.push(val)`) descarta o candidato 1 da roda, e o índice `q*48+s_idx` da L64 continua contando-o, deslocando cada marcação para o spoke seguinte. Numa cópia com só essa linha trocada por `universe.push(val)` (`exec-corrigido.js`, 1 retirado da lista de primos), os totais viram 15, 329 e 340059 = π(49), π(2209) e π(2207²), este conferido por crivo próprio. Quem perde ao não fazer: H(bit), T medido (0,55 e 1,67) e a "subida" de H contra a Segunda Lei derivam deste crivo, e T-127 classificaria C-044 sobre eles.

## Custo estimado

Baixo: um crivo corrigido até 4.879.681 roda em segundos; o caro é decidir onde a nota entra (C-044, T-127).

## Critério de morte

Morre se um crivo corrigido, com ground truth π(1e6)=78498, reproduzir 417441 primos em (2209, 4879681], ou se a execução do blob `f7f573ce` não deixar sobreviver os 294011 compostos.

## Busca de duplicata

`grep -lE "417441|417\.441|horizonte_eventos_primos|CONJECTURA_REPULSAO_FORMAL|p ?= ?1217" research/oportunidades/*.md` (GNU grep 3.0, 1715 arquivos listados por `ls research/oportunidades | wc -l`; controle positivo: o mesmo padrão reencontra OP-742/OP-768, que citam os caminhos): devolveu OP-731, OP-742, OP-743, OP-768, OP-813 — todas tratam da existência/extração dos artefatos, nenhuma do conteúdo da tabela. Sem duplicata.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
