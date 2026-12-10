---
id: OP-162
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: arquivada
origem: T-060
papel_alvo: revisor-critico
criado_em: 2026-08-18
medido_em:
  - research/tarefas/T-060/bundle/arquivos/obsidian/labs_archive/relacao_primo_quadrado_avancado/17_Rota_Teorema_Geral_Carries_Kummer.md@f4f63f5651fe
  - research/tarefas/T-060/bundle/arquivos/obsidian/labs_archive/relacao_primo_quadrado_avancado/experiments/13_kummer_general_carry.py@ec3afd1923df
atualizado_em: 2026-12-10
---

# OP-162 — Rota 17 declara discrepancia exatamente zero enquanto kummer_general_carry.csv traz 18 linhas de 85 com residuo nao nulo entre -4.44e-16 e 4.44e-16

## Oportunidade

A linha 65 de `17_Rota_Teorema_Geral_Carries_Kummer.md` diz "A discrepancia observada foi
exatamente zero em todos os testes", mas o CSV congelado que ela cita traz 18 linhas de 85 com
`Discrepancy` diferente de `0.00e+00`.

## Por que vale

Medido por `agente-1` em `T-060` secao 4 e **regenerado por `agente-2` no parecer `RC-T-060`**,
com o mesmo comando:

```
awk -F, 'NR>1 && $6!="0.00e+00"{n++} END{print n+0, NR-1}' kummer_general_carry.csv
```

Saida: `18 85`. Os valores vao de `-4.44e-16` a `4.44e-16`.

**Nao e divergencia de modelo.** Sao todos multiplos de `2.22e-16`, isto e, 1 ULP de `float64`
perto de 1 a 4 — residuo de ponto flutuante, esperado porque `13_kummer_general_carry.py`
compara `float` contra `float` (linha 70: `F = ((p - 1) / (p + 1)) ** 2`). O veredito de
`T-060` para a Rota 17 permanece `sustenta`: o script implementa o modelo que o texto declara.

**O defeito e de redacao, e a redacao certa existe a dois arquivos de distancia.** A Rota 16 —
mesmo genero de dado, mesmo lab, mesmo autor — qualifica corretamente na linha 68: *"discrepancia
nula (dentro do limite de ponto flutuante da maquina, $\approx 10^{-16}$)"*, e o CSV dela tem de
fato 2 linhas de 20 com residuo nao nulo. A Rota 21 tambem qualifica, na linha 66. As outras
quatro (17:65, 18:88, 19:88, 20:86) afirmam exatidao sem ressalva — e destas, so a 19 e a 20
podem, porque comparam inteiros (`15` linha 71 e `16` linha 67, ambos `if obs != exp` sobre
`//`), conferido: 0 de 3.003 e 0 de 22 nao nulas.

O que se perde ao nao registrar: uma afirmacao de exatidao contradita pelo proprio artefato
congelado permanece num documento com `Status` R4 na linha 7.

## Custo estimado

Muito baixo. Uma frase, copiada da Rota 16 linha 68. **Toca `obsidian/`, entao e do dono.**

## Critério de morte

A tarefa derivada falha se `kummer_general_carry.csv` nao regenerar as 18 linhas nao nulas —
isto e, se o `awk` acima retornar `0 85`, ou se algum dos 18 residuos exceder 1e-15, o que o
tiraria da faixa de ponto flutuante e o tornaria divergencia de modelo, um defeito maior e
diferente deste.

## Busca de duplicata

Buscada na fila por `discrepancia`, `exatamente zero`, `ponto flutuante`, `Rota 17` e
`general_carry`. **Nenhuma alcanca.** `OP-163` (irma, mesma rodada) trata da Rota 18, cujo CSV
nao tem coluna de discrepancia nenhuma — problema oposto: la falta o dado, aqui o dado esta e
contradiz o texto. `OP-160` trata da Rota 21, onde nao ha medicao alguma.

`papel_alvo: revisor-critico`, porque decidir se "exatamente zero" pode ficar num documento R4 e
julgamento de merito, nao de rito.

## Decisão

**Recusada pelo planejador em 2026-08-31** (revertido no mesmo dia). Conserto (uma frase) toca
`fontes-legadas/` (ex-`obsidian/`) e o próprio documento declara explicitamente que o conserto
é do dono, não cabe como tarefa de agente.

**Reclassificada para `aceita` em 2026-08-31**: `PAPEIS.md` §7 confirma que escrita em
`fontes-legadas/` é reservada ao dono — governança real, não falta de vaga.

**Arquivada pelo planejador em 2026-12-10.** Alvo deixou de existir: 17_Rota_Teorema_Geral_Carries_Kummer.md (Rota 17) e o CSV kummer_general_carry.csv sairam com legacy/ (commit 329f324e, 2026-08-26); o preprint vivo 24 e paper_kummercarries.tex nao repetem 'exatamente zero' (grep -c -i -E devolve 0 nos dois). Reexecutar: git ls-files | grep -v -E '^research/(tarefas|oportunidades|revisoes|avaliacoes)/' | grep -c -i -E '17_Rota_Teorema_Geral_Carries|kummer_general_carry\.csv' devolve 0 (controle: o mesmo comando com 24_Rota_Fatoracao_Central_Kummer_Preprint devolve 1); git log --diff-filter=D --format=%h -1 -- '*17_Rota_Teorema_Geral_Carries_Kummer.md' devolve 329f324e. Prova completa: bash research/tarefas/T-329/outbox/codigo/verificar.sh (secao OP-162).
