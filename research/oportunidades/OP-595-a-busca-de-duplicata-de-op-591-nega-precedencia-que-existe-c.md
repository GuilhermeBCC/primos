---
id: OP-595
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: passivo-cientifico
estado: encerrada
origem: T-148 (proposta 3 do executor, confirmada e ampliada por agente-1)
papel_alvo: agente-cientifico
criado_em: 2026-09-04
atualizado_em: 2026-09-14
---

# OP-595 — a Busca de duplicata de OP-591 nega precedencia que existe: C-090 cobre o caso k=2 no REGISTRY legado, e artigos/_outros-do-legado/labs_archive/relacao_primo_quadrado_avancado/paper_spectralsquarefree.tex secao 5 ja traz a mesma medicao E a derivacao de Perron

## Oportunidade

`OP-591`, secao "Busca de duplicata", afirma: *"`SRC-BRAIN-REGISTRY.md` e
`SRC-BRAIN-RETRACTIONS.md`: **nenhum `C-ID` cobre os picos em `gamma/2`** do crivo squarefree"*
e *"`artigos/INDEX.md` ... nao cita `gamma/2`"*. **As duas afirmacoes de ausencia sao falsas no
efeito**, e ha dois precedentes internos, nao um.

**Enunciado falseavel:** existe, dentro deste repositorio e anterior a `OP-591`, documento que
enuncia os picos em `gamma_n/2` do erro do crivo squarefree normalizado por `x^{-1/4}` pelo
mecanismo `zeta(s)/zeta(2s)`. Medido: existem dois.

## Por que vale

**Precedente 1 — `C-090`** (achado pelo executor de `T-148` pelo portao de precedencia da
montagem; reconferido por `agente-1` lendo o arquivo). `fontes-legadas/brain/REGISTRY.md`,
linha 206:

> `C-090` | Ressonâncias de Riemann na FFT do resíduo de crivo squarefree normalizado
> `x^{-1/4}` | ✅ | `generate_plots.py`. **Tipo: verificação numérica** (freq. γ/2 preditas a
> priori pela estrutura ζ(s)/ζ(2s) = fórmula de Weil), **não teorema novo**.

Enunciado, normalizacao e mecanismo: os tres. E `research/evidencias/brain/C-090/evidencia.md`
ja o classifica `tipo_enunciado: reproducao_resultado_conhecido`, `originalidade: conhecida`,
`rigor: R3`.

**Precedente 2 — o preprint do proprio acervo**, achado por `agente-1` em 2026-09-04 e **nao**
visto por `T-148`, porque a montagem excluiu `artigos/**` em bloco:
`artigos/_outros-do-legado/labs_archive/relacao_primo_quadrado_avancado/paper_spectralsquarefree.tex`
(rastreado por git), secao 5 — *Flutuações Analíticas, FFT e Zeros de Riemann*. Ele traz,
`[LIDO — §5 e resumo]`:

- a mesma derivacao: `zeta(2s) = 0` exige `2s = rho_n`, logo `s = rho_n/2 = 1/4 + i*gamma_n/2`;
- a mesma normalizacao: `E(e^u) e^{-u/4} ≈ sum_n C_n cos(gamma_n u/2 + phi_n)`;
- a mesma medicao por outro caminho: FFT com janela de Hanning, `N = 10^7`, grade de `2^19`
  pontos, tabela dos cinco primeiros `gamma_n/2` contra os picos observados, com SNR e p-valor
  empirico sob embaralhamento;
- e, em prosa, *"Esta relação com os zeros da zeta via aplicação da fórmula de Perron é uma
  direção conhecida na literatura."*

Isso importa porque a parte que `OP-591` reivindica como propria e justamente a derivacao:
*"A afirmacao 'isto e teoria classica' e minha, sustentada pela derivacao de Perron"*. A
derivacao ja estava escrita no repositorio, e o proprio preprint a declara conhecida.

**Por que a busca falhou:** `OP-591` conferiu `artigos/INDEX.md` — que de fato nao cita `gamma`
nem `squarefree` — e concluiu sobre `artigos/**`. O indice nao lista o preprint. Conferir indice
nao e conferir corpo, que e exatamente o que a secao 2, pergunta 9 do papel `revisor-critico`
proibe.

**O que se perde ao nao fazer:** `OP-591` e o insumo do desfecho do
`LAB-UNIFICACAO-FINE-STRUCTURE-ALPHA` e chega ao julgamento afirmando ausencia de precedente
onde ha claim confirmado **e** preprint interno. E a anatomia de `R-04`, `R-08` e `R-11` — as
retratacoes que a propria `OP-591` cita como risco.

## Custo estimado

Baixo, e sem computacao: errata datada na secao "Busca de duplicata" de `OP-591` nomeando
`C-090` e o preprint, e reenquadramento do caso `k=2` como **validacao numerica de `C-090`**
(secao 0.2 do papel `agente-cientifico`). O eixo que continua sem precedente interno e a
**dependencia em `k`**: varredura de `agente-1` por `cubefree|cube-free|livre de cubo|k-free|
k-livre|zeta(ks)|zeta(3s)|gamma/3` em todo o repositorio devolve apenas densidades `1/zeta(k)`,
nunca o espectro.

## Critério de morte

A tarefa derivada falha se a leitura do corpo de `C-090` e da secao 5 do preprint mostrar que
eles tratam de objeto distinto — por exemplo, se a normalizacao ou o mecanismo diferirem —,
caso em que a "Busca de duplicata" de `OP-591` estaria certa e esta oportunidade e que nao
procede.

## Busca de duplicata

`OP-593` (aberta, do dono, 2026-09-04) toca `C-090` por outro angulo: se o claim sustenta o
rigor R3 que declara, dado que `generate_plots.py` nao existe no repositorio — confirmado por
`agente-1`: `find` por `generate_plots*` devolve zero arquivos, e o nome so aparece em prosa.
As duas nao se sobrepoem: `OP-593` pergunta se `C-090` esta forte demais; esta pergunta se
`OP-591` errou ao negar que ele existe. Nenhuma outra OP nomeia o preprint
`paper_spectralsquarefree`.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
