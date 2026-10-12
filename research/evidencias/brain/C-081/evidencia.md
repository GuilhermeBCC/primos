---
id: EVD-A-BRAIN-C-081
tipo_documento: evidencia.dossie
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-10-11
alvo: "[[research/evidencias/brain/C-081/evidencia.md#^A-BRAIN-C-081]]"
tipo_enunciado: estimativa
estado_epistemico: confirmado_no_escopo
rigor: R2
originalidade: nao_avaliada
modo_sustentacao:
  - evidencia_computacional
legado_id: C-081
legado_status: CONFIRMED
legado_claim_sha256: 7ae33aa388ec703dd6b8a65235f3c41560ca2b1e5dec6bafd3b033c77c3e8db4
legado_evidencia_sha256: 29ee5a2727dec1a51c00f1bed290701e20f246bff38cd01846bf125a91ee64aa
legado_registry_sha256: c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26
relacoes:
  cita:
    - '[[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]'
---

# Dossiê preparado — C-081

> [!afirmacao] A-BRAIN-C-081 — estimativa
> Conjectura polilogarítmica empírica: ω₀/ln(p) ≈ 1.17 para 95 primos (p≤1201)
> Evidência: [[research/evidencias/brain/C-081/evidencia.md]]
^A-BRAIN-C-081

## Estado legado

- Status: CONFIRMED
- Escopo: F-09
- Data: 24/mai

## Evidência registrada no legado

`complexity_analysis.js`, consistente com ω=O(log p). ⚠️ **NÚMERO NÃO REGENERA — retratação pendente de rito por `OP-105`.** O script citado usa 8 primos e mede tempo de swap, não a razão. O 1.17 vem da tabela P7 de `pattern_search.js` (evidência de C-078), que **executada** imprime ω₀/ln(p) para **5** primos (13,17,29,37,41): a linha de p=13 vale **1.170** e a média das 5 vale **1.1741** — as duas leituras caem na mesma tabela de 5 primos, reescrita aqui como se fosse de 95. Medição exata sobre a amostra declarada: média **1.5512**, faixa [1.0589; 1.9263], deriva **1.4123 → 1.6872** entre as metades (corte em p=569, a fronteira da verificação exata de C-076), e **ω(P₁₂₀₁)=13** (não ~8.3). O rótulo *consistente com ω=O(log p)* é **falso por citação**: ω(P_p) ≥ n(p) (segmento inicial é clique, 0 violações em 116 primos) e Graham–Ringrose (1990) dá n(p)=Ω(log p·log log log p) para infinitos p ⟹ ω/log p ilimitado. Essa cota é o **estado da arte publicado** para cliques de Paley, não achado do projeto. Sobrevive intacta a conjectura ω = O(polylog p). Fonte: `research/evidencias/externas/MED-C081-omega-exato-ate-1493.md`; regenerável em 2.2s por `research/evidencias/omega-paley-exato.c`

## Limitações

Equivalente em fase `preparada`: não é autoritativo e não altera o claim legado. Classificação e equivalência exigem revisão do revisor-integrador.

⚠️ **O número transcrito não regenera.** `complexity_analysis.js` usa 8 primos e mede tempo de swap, não a razão `ω₀/ln p`; o 1.17 é a média exata dos **5** primos de `pattern_search.js` (evidência de C-078), valor 1.1741. Sobre a amostra declarada (95 primos, p≤1201) a medição exata dá **1.5512**, com deriva 1.4123 → 1.6872 e ω(P₁₂₀₁)=13. O rótulo `ω = O(log p)` é falso por citação (Graham–Ringrose, via ω ≥ n(p)). Fonte: [[research/evidencias/externas/MED-C081-omega-exato-ate-1493.md]]. **Retratação não executada** — pendente do rito de `AGENTS.md §2.5` por [[research/oportunidades/OP-105-c-081-registra-1-17-como-medida-de-95-primos-mas-o-valor-vem.md]].

## Nota datada 2026-10-11 — a cota superior de n(p) e a rota ω ≥ n(p) (T-233)

`T-233`, origem `OP-895`, base `RES-T-229` e `RC-T-229`. Não toca o claim C-081, nem
`estado_epistemico`, `rigor` ou `legado_status`, nem a retratação pendente de `OP-105`: só
registra o que a cadeia `ω(P_p) ≥ n(p)` citada na célula (`REGISTRY.md:130`) pode e não pode
render, depois de `openai/math` 003a.

- **O que 003a declara, condicional à sua correção.** *"Corollary 1.2. There are absolute
  constants A, C > 0 such that, for every odd prime p, the least positive quadratic nonresidue
  n(p) satisfies n(p) ≤ C(log p)A."* [LIDO — excerto de 003a, §1, l.285-288; a prova do
  corolário, l.295-300, também lida; os resultados de Bhargava–Ivanyos–Mittal–Saxena que ela
  invoca NÃO foram lidos] (`(log p)A` é o expoente `A` achatado pela extração de texto; a
  prova dá "for example with A = 32", l.299).
- **Consequência para a rota.** Se o corolário vale, a cota inferior `ω(P_p) ≥ n(p)` nunca
  passa de `C(log p)^A`. Logo a rota do segmento inicial **nunca refuta** `ω = O(polylog p)`, o
  alvo vivo que a célula e `F-03` declaram intocado. Antes desta nota, a célula dizia que a
  conjectura "sobrevive intacta"; para essa rota passa a haver uma razão (condicional a 003a)
  além da ausência de refutação.
- **O que a nota NÃO faz.** (a) Não muda que `ω = O(log p)` está registrado como falso por
  citação: a cota superior de 003a e Graham–Ringrose (`n(p) = Ω(log p·log log log p)` para
  infinitos `p`) coexistem, pois com `A ≥ 2` vale `log log log p ≤ (log p)^(A-1)` a partir de
  algum `p` (`RES-T-229` §2.1). A perna Graham–Ringrose segue contestada, nunca lida
  (`OP-209`, `OP-333`). (b) Não limita `ω(P_p)` por cima: cota superior de uma cota
  inferior não limita `ω`; `MED-C081` §9 tem `ω(P_853) = 13` com `n(853) = 2`
  (`RES-T-229` §2.2).
- **Sob GRH, a mesma conclusão já valia.** `RC-T-229` A2: a cota de Ankeny sob GRH,
  `n(p) = O(log² p)`, dá a mesma consequência para a rota `ω ≥ n(p)` [NÃO LIDO — conhecimento
  geral do revisor; nem Ankeny nem Bach estão no bundle de T-229]. O que 003a acrescenta, se
  correto, é torná-la **incondicional**, não criá-la. O próprio 003a chama estas
  consequências de clássicas (*"the following classical consequences unconditional"*, l.282) e
  o companheiro 003b atribui a passagem do semiplano livre de zeros a `n(p)` polilogarítmico
  ao *"method originating with Rodosskiĭ [42], in the form recorded in [33, Theorem 13.12]"*
  (l.81-82), com [33] = Montgomery–Vaughan [LIDO — excerto de 003b, §1, l.80-84]. O release atribui a passagem a Rodosskiĭ; o que ele apresenta como
  novo é o semiplano livre de zeros (Teorema 1.1). Que só isso seja novo é leitura do projeto, não frase de 003b.
- **Estado de verificação em 2026-10-11.** `lean-docs/003.md` l.12: *"The paper's later
  applications are not included."* O catálogo declara `review: status: unchecked`
  (l.26), e `README-openai-math.md` l.7 e l.9 dizem que a coleção tem resultados "at different
  stages of verification" e que alguns não formalizados "could have issues". O Corolário 1.2
  não está formalizado em Lean. Esta nota não julga se 003a está correto, e nenhum Lean foi
  compilado por este projeto.
- **Se o corolário for retirado ou contestado pelos autores, esta nota cai.** `main` de
  `openai/math` = `fd4aeeb2` em 2026-10-11.

## Proveniência e reprodução

Fonte: [[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]. SHA-256 do arquivo: `036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463`.
