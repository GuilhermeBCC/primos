---
id: EVD-A-BRAIN-C-073
tipo_documento: evidencia.dossie
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-11-22
alvo: "[[research/evidencias/brain/C-073/evidencia.md#^A-BRAIN-C-073]]"
tipo_enunciado: limite
estado_epistemico: confirmado_no_escopo
rigor: R3
originalidade: nao_avaliada
modo_sustentacao:
  - evidencia_computacional
legado_id: C-073
legado_status: CONFIRMED
legado_claim_sha256: f4653baf195500703418f10a525ebc3ed81fe9a8e7756b52de0fca99167a0622
legado_evidencia_sha256: a5cc5778b44bf265a1f1aa691eb0341fa71a99b57c72d3159ea3859c2425cf39
legado_registry_sha256: c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26
relacoes:
  cita:
    - '[[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]'
---

# Dossiê preparado — C-073

> [!afirmacao] A-BRAIN-C-073 — limite
> Densidade squarefree de trinomiais (D=3) converge a zero de forma sub-exponencial rápida $O(N^{-1.44})$: $41.6\% \to 1.53\%$ em 12 escalas monotônicas
> Evidência: [[research/evidencias/brain/C-073/evidencia.md]]
^A-BRAIN-C-073

## Estado legado

- Status: CONFIRMED
- Escopo: F-08
- Data: 26/mai

## Evidência registrada no legado

`25_densidade_nula_3d.py`, 302.621 elementos em N=120

## Limitações

Equivalente em fase `preparada`: não é autoritativo e não altera o claim legado. Classificação e equivalência exigem revisão do revisor-integrador.

## Nota datada 2026-11-22 — de onde vem o 1,44 e qual é o expoente-limite (T-287)

`T-287`, origem `OP-977`, base `RES-T-286` e `RC-T-286`. Não toca o enunciado de C-073, nem
`estado_epistemico`, `rigor` ou `legado_*`: só registra o que o 1,44 é, o que o mesmo estimador
dá em N maior e o que se pode dizer do expoente-limite.

- **O que o 1,44 é.** É a inclinação log–log de **dois** pontos, d(40) e d(120), de
  `25_densidade_nula_3d.py` (`research/tarefas/T-144/outbox/codigo/`, linhas 59 e 66), com
  d(N) = fração dos trinomiais x+y+z ≤ N cujo multinomial é squarefree. Não é ajuste sobre as 12
  escalas. `node research/labs/crivagem-kummer-altas-dimensoes/experimentos/alfa-dois-pontos.js 1800`
  reproduz o valor (1,4359) e as densidades 7,4305 % (N=40) e 1,5343 % (N=120), com saída idêntica
  byte a byte à guardada. O script Python em si não foi executado (o ambiente não tem `numpy`); o
  que reproduz é o estimador reimplementado no lab, que usa o mesmo objeto e o mesmo teste de
  Legendre. [RES-T-287 §3.1, A1]
- **Não é o ajuste de `RES-T-286`.** O ajuste OLS em N = 10, 20, …, 120 (12 pontos) dá 1,3591, e
  esse número **não** reproduz o 1,44: é outro estimador. [RES-T-287 §3.1, A3]
- **O mesmo estimador, em N maior, sobe até cerca de 2.** alpha(N, 3N): 1,0933 (N=10); 1,4021
  (20); **1,4359 (40)**; 1,7839 (60); 1,8017 (100); 1,8151 (200); 2,0391 (300); 2,0005 (400);
  2,0782 (500); 2,0568 (600, o último com N ≤ 1800). A subida **não é monótona** (1,7839 → 1,7007 de
  N=60 a N=80; 2,0391 → 2,0005), e passa de 2 em N=500: para N ≥ 300 oscila entre 2,00 e 2,08. A
  hipótese do lab para as oscilações (a contagem depende dos dígitos de N em base p) não foi
  testada. [RES-T-287 §3.1, A1]
- **Por que o 1,44 fica abaixo (medido).** A contagem A(N) de trinomiais squarefree dividida por N
  vale 22,9 em N=40 e 38,7 em N=120: nessa janela ela ainda cresce, e o alpha de dois pontos lê
  esse crescimento como decaimento mais lento da densidade. O 1,44 é, portanto, o valor que o
  estimador de dois pontos tem em N = 40..120; não é o expoente da densidade. [RES-T-287 §3.1, A2]
- **O expoente-limite é 2, condicional.** A Proposição de `RES-T-286` (Teoremas 2, 6 e 7 de
  Granville–Ramaré 1996 [LIDO — enunciados, pp. 2–4; provas não lidas]) dá A(3,2,N) = Θ(N) e, com
  C(N+3,3) ≈ N³/6, a densidade Θ(N⁻²). A prova de `RES-T-286` depende dos três teoremas e não
  tem N₀ efetivo; é R2 condicional. As medições acima são coerentes com o limite 2 e **não o
  provam**.
- **O que fica de pé.** O enunciado `O(N^-1.44)` segue verdadeiro **como cota**, sob a mesma
  condição (N⁻² ≤ N⁻¹·⁴⁴ para N ≥ 1, a menos de constante); é cota frouxa. Os quatro valores
  legados (41,6084 / 7,4305 / 3,1007 / 1,5343 em N = 10, 40, 80, 120) foram regenerados; os
  outros oito dos 12 pontos não foram impressos aqui, e a monotonia entre eles não foi conferida.
- **O que cai.** A leitura de `P-008`, citada pela nota do lab, de que o expoente "converge a
  1,44" (`P-008` não foi lida nesta tarefa; a frase é a que a nota do lab lhe atribui): o
  estimador que gerou o 1,44 passa de 1,7 já no par (60, 180) e fica perto de 2 a partir de N ≈ 300.
- **O que a nota NÃO faz.** Não prova Θ(N⁻²) (condicional a três teoremas cujas provas nenhum papel do
  fluxo conferiu; um revisor exploratório relata ter lido partes, sem verificação); não estende o resultado a K ≥ 3 (`OP-978`); não declara originalidade (os
  teoremas são de Granville e Ramaré, e a precedência do caso multinomial não foi buscada a fundo).
  A cópia de Granville–Ramaré não foi aberta por `T-287`: a profundidade acima vem de `RES-T-286`
  §2 e `RC-T-286`.
- **Se a Proposição de `RES-T-286` cair** (um dos Teoremas 2, 6, 7 não valer com a uniformidade
  usada, ou erro no Passo 3), esta nota cai no que diz do expoente-limite; o que ela diz do 1,44
  como estimador de dois pontos, e das medições, fica.

Fontes: [[research/tarefas/T-286/outbox/resultado.md]] (`RES-T-286`, `sha256`
`42927be2fee63d33403f89cc52309cf14920742f8b11b03cf622d524ce2cbf66`);
[[research/revisoes/RC-T-286-t-286-a-prova-sobrevive-nota-de-escopo-de-c-073-e-c-094-afir.md]]
(`RC-T-286`, achados maiores 1 e 2); [[research/labs/crivagem-kummer-altas-dimensoes/experimentos/alfa-dois-pontos.js]]
e sua saída `alfa-dois-pontos.saida.txt` (`sha256` `5450c441…1946`);
`research/tarefas/T-144/outbox/codigo/25_densidade_nula_3d.py`; [[research/tarefas/T-287/outbox/resultado.md]].

## Proveniência e reprodução

Fonte: [[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]. SHA-256 do arquivo: `036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463`.
