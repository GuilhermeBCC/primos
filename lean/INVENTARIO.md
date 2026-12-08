---
id: lean.inventario
tipo_documento: sintese.nota_tecnica
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-12-08
atualizado_em: 2026-12-08
---

# Inventário de claims para formalização em Lean

> **Arquivo gerado**, não editar à mão: `node lean/scripts/lean.js inventario` (ou `npm run lean:inventario`). Lê o cabeçalho de `research/evidencias/brain/C-*/evidencia.md` e o `lean/registro.json`.

Dossiês lidos: **78** (os diretórios `C-NNN` de `research/evidencias/brain/` com `evidencia.md`). Com teorema Lean registrado em `lean/registro.json`: **0**.

**A coluna "classe" é triagem por `tipo_enunciado`, juízo e não fato.** Ela diz *por onde começar a ler*, não que o claim seja formalizável. Quem for formalizar lê o `## Enunciado-alvo` do dossiê, decide a classe de verdade e escreve o enunciado Lean antes de qualquer prova (a lição de `OP-691`: o tipo do teorema tem de nomear o objeto, ou a identidade fecha vazia).

| classe | o que significa | quantos |
|---|---|--:|
| A. enunciado matematico | enunciar em Lean e provar; e o alvo principal | 35 |
| B. calculo finito | enunciar o fato finito exato (`decide`, `norm_num`, `simp`), nao a medicao; tempo e benchmark nao formalizam | 28 |
| C. negativo ou limite do metodo | enunciar a refutacao ou o contraexemplo, se for matematico; senao fica fora | 5 |
| D. fora do alcance | nao se formaliza (metodo, tese, intuicao, hipotese experimental) | 7 |
| X. retratado | nao formalizar: o claim foi retratado | 3 |

## Claims

| claim | tipo_enunciado | estado | rigor | classe | teorema Lean | título |
|---|---|---|---|:-:|---|---|
| [C-001](../research/evidencias/brain/C-001/evidencia.md) | limite | confirmado_no_escopo | R2 | A | — | Dossiê preparado — C-001 |
| [C-002](../research/evidencias/brain/C-002/evidencia.md) | resultado_computacional | confirmado_no_escopo | R2 | B | — | Dossiê preparado — C-002 |
| [C-003](../research/evidencias/brain/C-003/evidencia.md) | limite | confirmado_no_escopo | R2 | A | — | Dossiê preparado — C-003 |
| [C-004](../research/evidencias/brain/C-004/evidencia.md) | limite | retratado | R0 | X | — | Dossiê preparado — C-004 |
| [C-010](../research/evidencias/brain/C-010/evidencia.md) | resultado_computacional | confirmado_no_escopo | R2 | B | — | Dossiê preparado — C-010 |
| [C-011](../research/evidencias/brain/C-011/evidencia.md) | resultado_computacional | confirmado_no_escopo | R2 | B | — | Dossiê preparado — C-011 |
| [C-014](../research/evidencias/brain/C-014/evidencia.md) | resultado_computacional | confirmado_no_escopo | R3 | B | — | Dossiê preparado — C-014 |
| [C-015](../research/evidencias/brain/C-015/evidencia.md) | reproducao_resultado_conhecido | confirmado_no_escopo | R3 | A | — | Dossiê preparado — C-015 |
| [C-016](../research/evidencias/brain/C-016/evidencia.md) | metodo | confirmado_no_escopo | R2 | D | — | Dossiê preparado — C-016 |
| [C-017](../research/evidencias/brain/C-017/evidencia.md) | reproducao_resultado_conhecido | confirmado_no_escopo | R3 | A | — | Dossiê preparado — C-017 |
| [C-018](../research/evidencias/brain/C-018/evidencia.md) | reproducao_resultado_conhecido | confirmado_no_escopo | R3 | A | — | Dossiê preparado — C-018 |
| [C-019](../research/evidencias/brain/C-019/evidencia.md) | reproducao_resultado_conhecido | confirmado_no_escopo | R3 | A | — | Dossiê preparado — C-019 |
| [C-020](../research/evidencias/brain/C-020/evidencia.md) | hipotese_experimental | apoiado_parcialmente | R2 | D | — | Dossiê preparado — C-020 |
| [C-021](../research/evidencias/brain/C-021/evidencia.md) | tese_argumentativa | confirmado_no_escopo | R2 | D | — | Dossiê preparado — C-021 |
| [C-030](../research/evidencias/brain/C-030/evidencia.md) | resultado_computacional | confirmado_no_escopo | R2 | B | — | Dossiê preparado — C-030 |
| [C-031](../research/evidencias/brain/C-031/evidencia.md) | resultado_computacional | confirmado_no_escopo | R3 | B | — | Dossiê preparado — C-031 |
| [C-032](../research/evidencias/brain/C-032/evidencia.md) | resultado_computacional | confirmado_no_escopo | R2 | B | — | Dossiê preparado — C-032 |
| [C-033](../research/evidencias/brain/C-033/evidencia.md) | medicao | confirmado_no_escopo | R2 | B | — | Dossiê preparado — C-033 |
| [C-034](../research/evidencias/brain/C-034/evidencia.md) | estimativa | retratado | R0 | X | — | Dossiê preparado — C-034 |
| [C-040](../research/evidencias/brain/C-040/evidencia.md) | estimativa | confirmado_no_escopo | R3 | A | — | Dossiê preparado — C-040 |
| [C-041](../research/evidencias/brain/C-041/evidencia.md) | resultado_computacional | confirmado_no_escopo | R3 | B | — | Dossiê preparado — C-041 |
| [C-042](../research/evidencias/brain/C-042/evidencia.md) | resultado_computacional | confirmado_no_escopo | R3 | B | — | Dossiê preparado — C-042 |
| [C-043](../research/evidencias/brain/C-043/evidencia.md) | estimativa | confirmado_no_escopo | R2 | A | — | Dossiê preparado — C-043 |
| [C-045](../research/evidencias/brain/C-045/evidencia.md) | resultado_computacional | confirmado_no_escopo | R1 | B | — | Dossiê preparado — C-045 |
| [C-046](../research/evidencias/brain/C-046/evidencia.md) | afirmacao_condicional | retratado | R0 | X | — | Dossiê preparado — C-046 |
| [C-050](../research/evidencias/brain/C-050/evidencia.md) | resultado_computacional | confirmado_no_escopo | R1 | B | — | Dossiê preparado — C-050 |
| [C-051](../research/evidencias/brain/C-051/evidencia.md) | resultado_negativo | confirmado_no_escopo | R1 | C | — | Dossiê preparado — C-051 |
| [C-060](../research/evidencias/brain/C-060/evidencia.md) | identidade | confirmado_no_escopo | R3 | A | — | Dossiê preparado — C-060 |
| [C-061](../research/evidencias/brain/C-061/evidencia.md) | proposicao_demonstrada | confirmado_no_escopo | R3 | A | — | Dossiê preparado — C-061 |
| [C-062](../research/evidencias/brain/C-062/evidencia.md) | resultado_computacional | confirmado_no_escopo | R2 | B | — | Dossiê preparado — C-062 |
| [C-063](../research/evidencias/brain/C-063/evidencia.md) | resultado_negativo | confirmado_no_escopo | R3 | C | — | Dossiê preparado — C-063 |
| [C-064](../research/evidencias/brain/C-064/evidencia.md) | resultado_computacional | confirmado_no_escopo | R2 | B | — | Dossiê preparado — C-064 |
| [C-065](../research/evidencias/brain/C-065/evidencia.md) | resultado_computacional | confirmado_no_escopo | R2 | B | — | Dossiê preparado — C-065 |
| [C-066](../research/evidencias/brain/C-066/evidencia.md) | metodo | confirmado_no_escopo | R2 | D | — | Dossiê preparado — C-066 |
| [C-067](../research/evidencias/brain/C-067/evidencia.md) | estimativa | confirmado_no_escopo | R2 | A | — | Dossiê preparado — C-067 |
| [C-068](../research/evidencias/brain/C-068/evidencia.md) | identidade | confirmado_no_escopo | R2 | A | — | Dossiê preparado — C-068 |
| [C-069](../research/evidencias/brain/C-069/evidencia.md) | proposicao_demonstrada | confirmado_no_escopo | R3 | A | — | Dossiê preparado — C-069 |
| [C-070](../research/evidencias/brain/C-070/evidencia.md) | resultado_computacional | confirmado_no_escopo | R2 | B | — | Dossiê preparado — C-070 |
| [C-071](../research/evidencias/brain/C-071/evidencia.md) | resultado_computacional | confirmado_no_escopo | R3 | B | — | Dossiê preparado — C-071 |
| [C-072](../research/evidencias/brain/C-072/evidencia.md) | limite | confirmado_no_escopo | R3 | A | — | Dossiê preparado — C-072 |
| [C-073](../research/evidencias/brain/C-073/evidencia.md) | limite | confirmado_no_escopo | R3 | A | — | Dossiê preparado — C-073 |
| [C-074](../research/evidencias/brain/C-074/evidencia.md) | reproducao_resultado_conhecido | confirmado_no_escopo | R3 | A | — | Dossiê preparado — C-074 |
| [C-075](../research/evidencias/brain/C-075/evidencia.md) | identidade | confirmado_no_escopo | R3 | A | — | Dossiê preparado — C-075 |
| [C-076](../research/evidencias/brain/C-076/evidencia.md) | afirmacao_condicional | confirmado_no_escopo | R2 | A | — | Dossiê preparado — C-076 |
| [C-077](../research/evidencias/brain/C-077/evidencia.md) | resultado_benchmark | confirmado_no_escopo | R2 | B | — | Dossiê preparado — C-077 |
| [C-078](../research/evidencias/brain/C-078/evidencia.md) | resultado_computacional | confirmado_no_escopo | R1 | B | — | Dossiê preparado — C-078 |
| [C-079](../research/evidencias/brain/C-079/evidencia.md) | resultado_computacional | confirmado_no_escopo | R3 | B | — | Dossiê preparado — C-079 |
| [C-080](../research/evidencias/brain/C-080/evidencia.md) | identidade | confirmado_no_escopo | R2 | A | — | Dossiê preparado — C-080 |
| [C-081](../research/evidencias/brain/C-081/evidencia.md) | estimativa | confirmado_no_escopo | R2 | A | — | Dossiê preparado — C-081 |
| [C-082](../research/evidencias/brain/C-082/evidencia.md) | identidade | confirmado_no_escopo | R3 | A | — | Dossiê preparado — C-082 |
| [C-084](../research/evidencias/brain/C-084/evidencia.md) | tese_argumentativa | confirmado_no_escopo | R1 | D | — | Dossiê preparado — C-084 |
| [C-085](../research/evidencias/brain/C-085/evidencia.md) | estimativa | confirmado_no_escopo | R2 | A | — | Dossiê preparado — C-085 |
| [C-086](../research/evidencias/brain/C-086/evidencia.md) | resultado_computacional | confirmado_no_escopo | R2 | B | — | Dossiê preparado — C-086 |
| [C-087](../research/evidencias/brain/C-087/evidencia.md) | resultado_computacional | confirmado_no_escopo | R2 | B | — | Dossiê preparado — C-087 |
| [C-088](../research/evidencias/brain/C-088/evidencia.md) | resultado_computacional | confirmado_no_escopo | R2 | B | — | Dossiê preparado — C-088 |
| [C-089](../research/evidencias/brain/C-089/evidencia.md) | resultado_computacional | confirmado_no_escopo | R2 | B | — | Dossiê preparado — C-089 |
| [C-090](../research/evidencias/brain/C-090/evidencia.md) | reproducao_resultado_conhecido | confirmado_no_escopo | R3 | A | — | Dossiê preparado — C-090 |
| [C-091](../research/evidencias/brain/C-091/evidencia.md) | identidade | confirmado_no_escopo | R3 | A | — | Dossiê preparado — C-091 |
| [C-092](../research/evidencias/brain/C-092/evidencia.md) | intuicao | apoiado_parcialmente | R1 | D | — | Dossiê preparado — C-092 |
| [C-093](../research/evidencias/brain/C-093/evidencia.md) | identidade | apoiado_parcialmente | R2 | A | — | Dossiê preparado — C-093 |
| [C-094](../research/evidencias/brain/C-094/evidencia.md) | estimativa | apoiado_parcialmente | R2 | A | — | Dossiê preparado — C-094 |
| [C-095](../research/evidencias/brain/C-095/evidencia.md) | resultado_computacional | confirmado_no_escopo | R3 | B | — | Dossiê preparado — C-095 |
| [C-096](../research/evidencias/brain/C-096/evidencia.md) | resultado_computacional | confirmado_no_escopo | R2 | B | — | Dossiê preparado — C-096 |
| [C-097](../research/evidencias/brain/C-097/evidencia.md) | equivalencia | confirmado_no_escopo | R2 | A | — | Dossiê preparado — C-097 |
| [C-098](../research/evidencias/brain/C-098/evidencia.md) | resultado_computacional | confirmado_no_escopo | R3 | B | — | Dossiê preparado — C-098 |
| [C-099](../research/evidencias/brain/C-099/evidencia.md) | resultado_computacional | confirmado_no_escopo | R3 | B | — | Dossiê preparado — C-099 |
| [C-100](../research/evidencias/brain/C-100/evidencia.md) | limite | confirmado_no_escopo | R3 | A | — | Dossiê preparado — C-100 |
| [C-101](../research/evidencias/brain/C-101/evidencia.md) | identidade | confirmado_no_escopo | R3 | A | — | Dossiê preparado — C-101 |
| [C-105](../research/evidencias/brain/C-105/evidencia.md) | limite | confirmado_no_escopo | R3 | A | — | Dossiê preparado — C-105 |
| [C-106](../research/evidencias/brain/C-106/evidencia.md) | reproducao_resultado_conhecido | confirmado_no_escopo | R3 | A | — | Dossiê preparado — C-106 |
| [C-107](../research/evidencias/brain/C-107/evidencia.md) | metodo | confirmado_no_escopo | R2 | D | — | Dossiê preparado — C-107 |
| [C-108](../research/evidencias/brain/C-108/evidencia.md) | resultado_negativo | confirmado_no_escopo | R3 | C | — | Dossiê preparado — C-108 |
| [C-109](../research/evidencias/brain/C-109/evidencia.md) | teorema | confirmado_no_escopo | R4 | A | — | Dossiê preparado — C-109 |
| [C-110](../research/evidencias/brain/C-110/evidencia.md) | resultado_negativo | confirmado_no_escopo | R3 | C | — | Dossiê preparado — C-110 |
| [C-111](../research/evidencias/brain/C-111/evidencia.md) | afirmacao_condicional | confirmado_no_escopo | R3 | A | — | Dossiê preparado — C-111 |
| [C-112](../research/evidencias/brain/C-112/evidencia.md) | no_go | confirmado_no_escopo | R2 | C | — | Dossiê preparado — C-112 |
| [C-113](../research/evidencias/brain/C-113/evidencia.md) | afirmacao_condicional | apoiado | R3 | A | — | forma fechada do ruído de Kummer de P-007 (dossiê nativo, rigor R3 como afirmação condicional) |
| [C-114](../research/evidencias/brain/C-114/evidencia.md) | afirmacao_condicional | apoiado | R3 | A | — | teto ω(C1000.9) ≤ 114 por árvore "primeiro vértice" com theta certificado por Cholesky (dossiê nativo, rigor R |
