---
id: OP-053
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: sem_desfecho
origem: OP-033, ao marcar C-012
papel_alvo: revisor-critico
criado_em: 2026-08-14
medido_em:
  - research/ferramentas/recertificar.js@7b12863d2e22
atualizado_em: 2026-09-07
---

# OP-053 — resumo do REGISTRY declara C-013 retratado por R-10, mas a R-10 retrata outra frase e nao o cita

## Oportunidade

A linha 22 do `REGISTRY` declara *"Claims retratados: **C-012, C-013** (R-09, R-10)"*, mas a
seção 3 não corrobora a metade `C-013`: a linha de `R-10` retrata a frase *"θ_S1=0.363
confirma GRH via soma convergente"* e cita como referência `m2_generic_run.cpp` — **não**
`C-013`, cujo enunciado é `θ_EC(Σa_p/√p, detrend linear) = 0.894`.

Falseável: se `R-10` cobre `C-013`, a coluna de referência dela deve citá-lo, como `R-09`
cita `C-012` e `R-04` cita `C-004`. Não cita.


## Por que vale

Medido em 2026-08-14, ao aplicar a convenção de retratação em `C-012` (OP-033). Das 13
retrações, 6 citam claim na coluna de referência, e o cruzamento dessas 6 com a tabela dá:

| claim | retração que o cita | tem a marca `~~…~~ ❌ R-NN`? |
|---|---|---|
| `C-004` | `R-04` | sim |
| `C-034` | `R-08` | sim |
| `C-046` | `R-03` | sim |
| `C-012` | `R-09` | **não** — corrigido em 14/ago |
| `C-044` | `R-12` | não, e **está certo**: `R-12` é retratação *parcial* da 4ª lei, e a própria linha de `C-044` já a documenta |
| `C-051` | `R-07` | não, e **está certo**: `R-07` retrata *"Gaps seguem GUE"* e `C-051` diz *"não-GUE"* — `C-051` é a **prova** da retração, não o retratado |

Ou seja: a coluna de referência de uma retração mistura *o claim retratado* com *a evidência
que a sustenta*, e só a leitura do enunciado distingue os dois. Foi o que quase me fez marcar
`C-051` como retratado.

`C-013` é o caso que sobra e que nenhuma das duas leituras resolve: o resumo afirma a
retratação e a seção 3 não a registra. Marcá-lo com base só no resumo seria afirmar mais do
que a evidência sustenta — o mesmo tipo de salto que `R-09` retratou. O que se perde ao não
fazer: `C-013` fica com `⚠️` e o resumo continua contradizendo a seção 3, e quem ler o
resumo acredita numa retração que não existe onde as retrações moram.


## Custo estimado

Baixo em execução, e a decisão é científica e não de rito. Três saídas plausíveis:

1. `R-10` de fato cobre `C-013` e a coluna de referência dela está incompleta — conserto:
   acrescentar `C-013` ali, e então marcar o claim;
2. `R-10` **não** cobre `C-013`, e falta uma retração própria — conserto: registrar `R-14`
   com o enunciado de `C-013` e a medição que o derruba;
3. `C-013` não está retratado, e o resumo é que erra — conserto: tirar `C-013` da linha 22.

Quem decidir precisa ler `m2_generic_run.cpp` e o `m2_ec_psiE.cpp`, que imprime
*"θ_EC (Σa_p/√p, ANTIGO): 0.894 (era soma ERRADA!)"* — o mesmo 0.894 de `C-013`, chamado
de errado pelo instrumento. Isso favorece (1) ou (2), mas não decide entre eles.

Qualquer edição no `REGISTRY` custa a recertificação das 84 entidades
(`research/ferramentas/recertificar.js`, um comando).


## Critério de morte

Ler a coluna de referência das 13 retrações e o enunciado de cada uma. Se `R-10` mencionar
`C-013` em qualquer campo, ou se seu enunciado for o de `C-013` sob outra redação, esta
oportunidade morre como erro de leitura minha e o conserto é a saída (1).

Se, além disso, nenhuma das 13 retrações mencionar `θ_EC`, `0.894` ou `detrend linear`,
então nenhuma retrata `C-013` e a saída é (2) ou (3) — e a escolha entre elas depende de o
0.894 estar ou não derrubado, que é medição e não bibliografia.


## Busca de duplicata

Buscado por `C-013`, `R-10`, `0.894` e `retratad` na fila `OP-001..OP-052` e no `REGISTRY`.

- `OP-033` aponta a mesma linha 101 por outro motivo — data e evidência —, e foi encerrada;
- `OP-038` refuta a premissa de data de `OP-033` e não toca na retratação;
- `OP-031` trata de `C-108`, e `OP-032` de `R-06`: outras linhas.

Nenhuma registra que o resumo afirma uma retratação que a seção 3 não corrobora.


## Decisão

**Aceita pelo planejador em 2026-08-15.** Encaminhada para `T-045`.
