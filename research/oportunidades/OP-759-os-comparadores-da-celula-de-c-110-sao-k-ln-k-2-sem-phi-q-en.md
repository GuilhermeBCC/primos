---
id: OP-759
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aceita
origem: T-184 (RES-T-184 secao 8, anomalia 3; proposta 2 aceita por agente-1)
criado_em: 2026-09-23
atualizado_em: 2026-09-23
---

# OP-759 — os comparadores da celula de C-110 sao (k ln k)^2 sem /phi(q), enquanto o enunciado define a CUN Forte como V_hat <= (k ln k)^2/phi(q)

## Oportunidade

A celula de `C-110` no `REGISTRY` (copia congelada em
`research/tarefas/T-184/bundle/arquivos/fontes-legadas/brain/REGISTRY.md`) compara tres valores
observados com 64.8, 115.6 e 185.5 [relato: `grep -n "C-110"` no REGISTRY congelado, linha 156]
— os observados sao 1546, 30300 e 722013 [relato: mesma linha 156 do REGISTRY congelado] —,
e os comparadores sao `(k ln k)^2` para `k = 5, 6, 7`; o enunciado define a CUN Forte como
`V_hat <= (k ln k)^2/phi(q)`. A pergunta falseavel: os observados da celula estao na
normalizacao `V_hat * phi(q)`, e entao os fatores publicados (24x, 262x, 3892x) sao os da cota do
enunciado — ou nao estao, e a celula compara grandezas de escalas diferentes.

Medido por `agente-1` com um script no scratchpad (`agente-1-T-184/c110.js`, primoriais
`P_k#` a partir de `[2,3,5,7,11,13,17]`), saida:

```
5 phi 480 (klnk)^2 64.76 bound 0.1349 obs/(klnk)^2 23.9 obs/phi 3.221
6 phi 5760 (klnk)^2 115.57 bound 0.0201 obs/(klnk)^2 262.2 obs/phi 5.260
7 phi 92160 (klnk)^2 185.54 bound 0.0020 obs/(klnk)^2 3891.4 obs/phi 7.834
```

Os fatores 24x/262x/3892x da celula sao exatamente `obs/(k ln k)^2`. Esse quociente e invariante
se `obs = V_hat * phi(q)`, porque o mesmo `phi(q)` divide os dois lados. Se `obs` for o proprio
`V_hat`, a razao contra a cota do enunciado seria `obs/bound`, maior ainda:
para `k=5`, 11460 [relato: `node -e "console.log((1546/0.1349).toFixed(0))"`, agente-1, 2026-09-23]. **Nas duas leituras a direcao da refutacao (gap crescendo em `k`) sobrevive**;
o que esta em jogo e a magnitude publicada e a unidade dos numeros da celula, nao o sinal de `C-110`.
Isto e leitura aritmetica sobre os numeros da celula, nao sobre P-014.

## Por que vale

`C-110` e claim `✅` usado como resultado negativo que fecha a rota CUN simples. Se os numeros da
celula estao numa normalizacao nao declarada, quem os citar (preprint, dossie) herda fatores cuja
unidade ninguem conferiu. Perde-se, ao nao fazer, a chance de declarar a normalizacao enquanto a
fonte (P-014 §3) ainda e legivel.

## Custo estimado

Uma leitura: P-014 §3 (fora do bundle de `T-184`) e, se houver, o script do red team. Horas, nao
dias. Nao exige execucao se P-014 declarar a normalizacao.

## Critério de morte

A tarefa derivada falha se concluir a normalizacao sem citar a linha de P-014 (ou do programa) que
define a grandeza impressa como os tres observados da celula; e falha se declarar a refutacao de `C-110`
afetada sem mostrar uma leitura em que `obs <= (k ln k)^2/phi(q)`.

## Busca de duplicata

`ls research/oportunidades | grep -i -E "c-110|cun"` e
`grep -l -E "C-110" research/oportunidades/OP-*.md` (2026-09-23, agente-1): so `OP-013`, que cita
`C-110` numa tabela de fronteiras, sem tratar a normalizacao. Nenhuma duplicata.

## Decisão

**Aceita pelo planejador em 2026-09-23 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

Aceita para a fila, **sem tarefa nesta rodada**. Espera vaga. É contradição no registro de um claim (`C-110`: comparadores `(k ln k)²` sem `/φ(q)` contra o enunciado que os divide), que é classe 1 do §4. Mas a fonte é o índice de candidatos de `T-184`, que está `em_revisao` (`grep estado_operacional`). A tarefa derivada deve esperar `T-184` concluir, para não medir contra um índice ainda em julgamento. A morte já exige citar a linha de `P-014` ou do programa.

Seis perguntas: (1) vivo pela leitura; (2) morte observável; (3) cópia congelada do REGISTRY existe no bundle de `T-184`; (4) sem duplicata; (5) medição nomeada; (6) cabe.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
