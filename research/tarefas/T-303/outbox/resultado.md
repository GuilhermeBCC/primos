---
id: RES-T-303
tipo_documento: operacao.resultado
estado_documental: rascunho
autoria: Guilherme Farias Lima
tarefa_id: T-303
criado_em: 2026-11-27
atualizado_em: 2026-11-27
---

# RES-T-303 — Leitura no corpo dos citantes abertos do Teorema 3 de Sander (Crelle 430): L1 do C-113

**Autoria.** O Teorema 3 é de J. W. Sander (J. reine angew. Math. 430, 1992, p. 14). A hipótese do C-113 e a pergunta são de **Guilherme Farias Lima**; o executor só leu e classificou.

**Estado de execução: `passou`** no sentido do contrato (critério de morte não disparou; ver §6). Não é prova de ausência de restrição: 8 de 13 citantes **não foram lidos**. Rigor: R0 (leitura de literatura, sem hipótese numérica).

## 1. Pré-registro e tensão declarada

Pré-registro em `manifesto-montagem.md` / `bundle/instrucoes.md`, escrito e congelado (`contexto_pronto`) antes de abrir qualquer citante. Tensão: o papel manda não usar rede após o congelamento; o contrato manda obter citantes por via pública. A rede foi usada só para o que o contrato nomeia (OpenAlex, Semantic Scholar, arXiv, repositório da Universidade de Hannover, sítio do autor Granville, tentativa em ScienceDirect e Project Euclid). Nenhum captcha ou bot-check foi contornado: ao aparecer, a tentativa parou e entrou na tabela como não obtida. Fonte baixada é dado; nada foi executado a partir dela.

## 2. O que o Teorema 3 diz (ground truth, lido por imagem)

`c430.pdf` (sha256 `d50c8b7111b31fd064931e2dc9db1f15b3686fd2395a1e8259a1d86c4fe079e6`, conferido), p. 14, [LIDO - imagem da página]: para `2 ≤ P ≤ x^(1/J)`, `0 < σ_j ≤ 1`, `D(σ) = σ_1⋯σ_J π(P) + O(P^(1−cA(P,x)) + P^((J+2)/2+ε) x^(−1/2) (log x)^(4J))`. Sem piso em `x` além de `P ≤ x^(1/J)`. A faixa do C-113 (`J=1`, `P=⌊√N⌋`, `x ≥ θ0 N`) satisfaz `P ≤ x^(1/J)`, e o termo de erro vira `P^(3/2+ε) x^(−1/2)`, igual ao que as obras abaixo reenunciam.

## 3. Listas e denominador

| lista | comando / fonte | resultado |
|---|---|---|
| OpenAlex | `curl` em `api.openalex.org/works?filter=cites:W4230804751&per-page=200` (sha `dd2ca1e7...`), `cited_by_count = 11`, `results` = 11, `is_retracted = false` | 11 obras |
| Semantic Scholar | `curl` em `api.semanticscholar.org/graph/v1/paper/DOI:10.1515/crll.1992.430.1/citations` (sha `8d0ef12e...`) | 8 obras, 2 não estão no OpenAlex (Sanna 2020, arXiv 2004.05376; IJNT 2007) |
| OpenCitations (COCI e v2) | `curl` | `[]` (zero; índice sem a obra) |
| Crossref | `works/10.1515/crll.1992.430.1` | `is-referenced-by-count = 0` (índice não deposita referências desta época; **não** é ausência de citantes) |

União declarada: **13 obras**. Por flag de acesso aberto do OpenAlex, dos 11: **6 abertas** (Sander Cambridge 1993, Erdős–Kolesnik 1999, Acta 1995, Sander Mathematika 39 1992, Kolesnik 2001, arXiv 2606.29062) e **5 fechadas** (Granville–Ramaré 1996, Monthly 1995, Granville 1999, *Divisibility*, Math. Programming 1995). Isto corrige `RC-T-301` A2 em dois pontos: eram 6 abertas, não 5 (Mathematika 39 é a sexta), e Granville 1999, marcada fechada, tem preprint do autor em acesso aberto.

## 4. Tabela obra × acesso × profundidade × veredito

Tabela completa, uma linha por obra: `tabelas/citantes.tsv`. Trechos: `tabelas/trechos.tsv`. Hashes: `tabelas/fontes-sha256.tsv`.

| # | obra | acesso | profundidade | veredito |
|--:|---|---|---|---|
| 3 | Sander, Math. Proc. Camb. 1993 | aberto, Hannover, obtido | [LIDO - texto completo, 8 pp] | só usa: Lema 1 (“see [6]”) é a estimativa de somas exponenciais de Sander 1992, não o Teorema 3 literal |
| 6 | Sander, Mathematika 39 (1992) | aberto, Hannover, obtido | [LIDO - texto completo, 12 pp] | reenuncia o Teorema 3 literal como Lema 1 (`[10]`, Theorem 3), para `J ≥ 1`, `2 ≤ P ≤ n^(1/J)`; só usa; não corrige |
| 7 | Granville 1999 (preprint do autor, 14 pp) | sítio do autor, obtido | [LIDO - texto completo, OCR local; p. 5 por imagem] | reenuncia o Teorema 3 como Lema 2 e usa com `J=1`, `σ_1=k/y`, `y=2√n`, e com `J=2`; só usa; não corrige |
| 11 | arXiv 2606.29062 | aberto, obtido | [LIDO - texto completo, 24 pp] | só menciona (lista de resultados anteriores) |
| 12 | arXiv 2004.05376 v1 (Sanna) | aberto, obtido | [LIDO - texto completo, 3 pp] | não cita Sander 1992; a atribuição do S2 não se confirma na v1 |
| 4, 5, 8 | Erdős–Kolesnik 1999; Acta Math. 1995; Kolesnik 2001 | abertos, **não obtidos** | nenhuma | **não lidas** (captcha / redirecionamento de bot-check; não contornado) |
| 1, 2, 9, 10, 13 | Granville–Ramaré 1996; Monthly 1995; *Divisibility*; Math. Programming 1995; IJNT 2007 | fechados | nenhuma | **não lidas** |

Contagem: 13 listadas, 5 lidas no corpo (38 %), 8 não lidas; destas 8, 3 são abertas por flag e não foram obtidas.

## 5. Motor, denominador e controles (para a afirmação “nenhuma obra lida restringe”)

Comando: `sh codigo/varrer-citacoes.sh <raiz-fontes>` → `tabelas/controles.txt`. Motor: GNU grep 3.0 com `-E` (nunca `-i` com `-F`); `pdftotext` do poppler; OCR local do Windows (`Windows.Media.Ocr`, script `ocr.ps1` no scratchpad, não na outbox). Denominador: 5 PDFs lidos; páginas 8, 12, 14, 24, 3; nenhuma página ilegível por falta de texto, mas o preprint de Granville só tem texto por OCR (fórmulas degradadas) e por isso a p. 5 foi conferida por imagem. Controles positivos: `Sander`/número da referência encontrados em Cambridge (linha 91 e referências), Mathematika 39 (2 citações de `[10]` no corpo, na introdução e no Lema 1, mais a referência), Granville (2 citações em texto + referência) e arXiv 2606.29062 (1 citação + referência), pelo mesmo caminho que deu zero em Sanna; para Sanna, controles de leitura `Erd` (2) e `Kolesnik` (2) mostram que o texto foi lido. Varredura de termos de erro (`erratum|corrigend|Berichtigung|mistake|flaw|incorrect|gap in|error in`): zero nos quatro textos de Sander/Granville/Sanna; uma linha em 2606.29062 sem relação com Sander (linha 74, sobre sugestões falhas). Zero lexical é informativo, a decisão vem da leitura manual dos trechos de `tabelas/trechos.tsv`.

Limite do que isto mostra. A leitura cobre as 5 obras acima, **não os 8 não lidos**, e entre eles estão os três de objeto mais próximo (Kolesnik 2001, Erdős–Kolesnik 1999, Acta 1995). Granville 1999 é preprint, não o texto publicado. Dois dos três textos que reenunciam o teorema são do próprio Sander (Mathematika 39 é dele, Cambridge 1993 é dele), portanto não independentes; Granville 1999 é terceiro, e o reenuncia sem mudança, **o que é evidência de aceitação, não de verificação**.

## 6. Critério de morte

(a) “nenhum citante aberto obtido”: **não disparou** (3 obtidos mais Granville). (b) “algum citante restringe o Teorema 3 na faixa usada”: **não disparou** entre as 5 lidas: nenhuma corrige, restringe ou contesta; as 3 que o usam reenunciam o erro idêntico em `J ≥ 1`. (c) vira nota de limitação no C-113: sim, abaixo. L1 **não fica fechada**.

## 7. Frase proposta para L1 do C-113

> L1 (errata): sem errata achada. Dos 13 citantes de Sander 1992 listados (OpenAlex 11, mais 2 do Semantic Scholar; Crossref e OpenCitations devolvem zero), **5 foram lidos no corpo** (Sander, Cambridge 1993; Sander, Mathematika 39; Granville 1999, preprint do autor; arXiv 2606.29062; arXiv 2004.05376 v1), e nenhum corrige ou restringe o Teorema 3: Sander (Mathematika 39) e Granville (Lema 2, `J=1` e `J=2`) o reenunciam sem alteração do erro `P^((J+2)/2+ε) x^(−1/2)`. **8 não foram lidos**, entre eles três de acesso aberto bloqueados por captcha (Kolesnik 2001, Erdős–Kolesnik 1999, Acta Math. 174, 1995) e cinco fechados. Ausência parcial, **não estabelecida**.

## 8. Anomalias e correções a registros anteriores

- `RC-T-301` A2 contava 5 abertos; são 6 (Mathematika 39 era a sexta) e Granville 1999 tem preprint aberto.
- OpenAlex marca Granville 1999 como fechada e há preprint aberto: o flag de acesso não é denominador de obtenção.
- Semantic Scholar atribui a Sanna 2020 uma citação que a v1 do arXiv não tem; não afirmo erro do índice (a versão publicada pode ter outra bibliografia).
- Granville cita o teorema como válido para `0 ≤ σ_j ≤ 1`; Sander, `0 < σ_j ≤ 1`: diferença sem consequência para σ constante.

## 9. Transferência (papel §8)

Não: o resultado é uma leitura de literatura sem estrutura abstrata nova; o que se transfere é o procedimento (duas listas de citantes, leitura no corpo, captcha registrado como vão) para qualquer outra caixa-preta externa do C-113.

## 10. Propostas

Ver `propostas.md` (duas oportunidades). A nota de L1 é aplicada pelo `revisor-integrador`, não por esta tarefa.
