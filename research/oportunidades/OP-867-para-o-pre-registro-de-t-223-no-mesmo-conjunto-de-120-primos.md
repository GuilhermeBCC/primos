---
id: OP-867
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: encerrada
origem: RC-T-222
papel_alvo: agente-cientifico
criado_em: 2026-10-08
atualizado_em: 2026-12-09
---

# OP-867 — para o pre-registro de T-223: no mesmo conjunto de 120 primos de RES-T-222, c4(Gamma_p) continua NAO FECHA ao acrescentar u^3, u*T5, T5^2 (d=0..5), ao multiplicar a base por {1, (2/p)} (d=0..5) e ao separar p=1 e p=5 mod 8 (d=0..4); o gerador unico de T-223 nao deve ser gasto nesses candidatos (medido por agente-2 em RC-T-222)

## Oportunidade

Registro para quem montar `T-223` (proposta de `RES-T-222` aceita por `agente-2` em
2026-10-08): tres familias baratas de gerador extra ja foram medidas sobre os mesmos 120 primos
`p = 1 mod 4` em `[5, 1601]` e **nenhuma fecha** `c4(Gamma_p)`. A hipotese de fundo e de
Guilherme Farias Lima; isto e medicao do revisor, nao resultado do lab.

Medido por `agente-2` (scripts no scratchpad da rodada, `proprio.js` = recontagem propria de
`c4`, `u`, `T5`; `posto.js` e `sondas.js` = posto exato por eliminacao de Bareiss em BigInt;
FECHA sse `posto(A) = posto([A|y])`), comando `node sondas.js` e `node posto.js <c4_gamma.csv>`:

| base | d | posto(A) | posto([A\|y]) | veredito |
|---|---|---|---|---|
| `p^i x {1,u,u^2,T5,u^3,uT5,T5^2}` | 0..5 | 7,14,21,28,35,42 | +1 em todos | NAO FECHA |
| `p^i x {1,u,u^2,T5} x {1,(2/p)}` | 0..5 | 8, 16, 24, 32, 40, 48 | +1 em todos | NAO FECHA |
| `p^i x {1,u,u^2,T5}`, so `p = 1 mod 8` (57 primos) | 0..4 | 4..20 | +1 em todos | NAO FECHA |
| idem, so `p = 5 mod 8` (63 primos) | 0..4 | 4..20 | +1 em todos | NAO FECHA |
| `p^i x {1,u,u^2,T5}`, so `p >= 401` (83 primos) | 0..5 | 4..24 | +1 em todos | NAO FECHA |

## Por que vale

`T-223` admite **um** invariante novo pre-registrado. Gasta-lo em grau maior em `(u, T5)` ou em
separar por classe mod 8 repetiria uma medicao que ja falhou. O ganho e de uma rodada inteira;
nada se perde ao ler.

## Custo estimado

Zero para o lab: so leitura no pre-registro de `T-223`. Reproduzir as sondas custa ~20 s de
`node` (Bareiss com ate 49 colunas sobre 120 linhas).

## Critério de morte

Este registro morre se a recontagem de `T-223` mostrar que qualquer uma das cinco linhas acima
FECHA no mesmo conjunto (o que indicaria erro nas sondas do revisor).

## Busca de duplicata

`grep -l -E "T-223|c4\(Gamma" research/oportunidades/*.md` (GNU grep; denominador por `ls research/oportunidades/*.md | grep -v "\.log\.md" | wc -l` [relato: saida 867 desse comando, nesta rodada]):
OP-115 (`N_all_positive` de `c4(Gamma_e)`, outra grandeza) e OP-239 (orbitas de T-075); nenhuma
trata gerador extra para o modulo `M_d`. Controle positivo: a propria OP-867 foi achada.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
