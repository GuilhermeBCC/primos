---
id: OP-309
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-085 (proposta 1, confirmada por agente-3)
papel_alvo: agente-cientifico
criado_em: 2026-08-20
atualizado_em: 2026-08-31
---

# OP-309 — resultados_m2_ec_2026-05-16.md atribui o detrend linear a dois arquivos (:40 e :47 a m2_ec_fast.cpp, :67 a m2_ec_detrended.cpp) e so a atribuicao a m2_ec_fast carrega numero (50.8M, theta=0.894)

## Oportunidade

`resultados_m2_ec_2026-05-16.md` (`sha256 26ed0e49`) atribui o papel "detrend linear" a
dois programas diferentes: `:40` escreve "O detrending linear (m2_ec_fast.cpp) subtraiu
mu*pi(X)" e a coluna "Detrend usado" de `:47` diz "Linear (mu*pi)" na linha de `m2_ec_fast`,
enquanto `:67` descreve `m2_ec_detrended.cpp` como "versao com detrend linear". Das tres
atribuicoes, so as duas de `m2_ec_fast.cpp` carregam numero (50.8M primos, theta=0.894).

## Por que vale

Quem for reproduzir o `0.894` hoje tem dois candidatos e nenhuma regra escrita para escolher
entre eles. Ao nao fazer, o proximo leitor repete o cruzamento que `T-084` e `T-085` ja
fizeram — o custo exato que `OP-027` mediu.

## Custo estimado

Baixo. Os dois fontes ja estao congelados em `research/tarefas/T-085/bundle/arquivos/legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/`;
a decisao e de leitura, nao de execucao.

## Critério de morte

Morre se apenas um dos dois fontes contiver subtracao de drift, o que faz da divergencia um
erro de nome e nao uma duplicacao de papel. Morre tambem se o documento passar a nomear, em
alguma linha, qual dos dois produziu o `0.894`. Morre ainda se qualquer um dos dois arquivos
deixar de existir no corpus congelado.

## Busca de duplicata

Buscado em `research/oportunidades/` por `detrend`, `m2_ec_detrended` e `m2_ec_fast`.
`OP-288` cita `m2_ec_detrended.cpp:79-89` (codominio de `compute_ap`) — outro defeito, dentro
do fonte e nao no documento. `OP-151` mede a ausencia de congelamento dos quatro arquivos, nao
a atribuicao do papel. `T-088`, criada no mesmo ato de confirmacao desta proposta, decide qual
dos dois de fato detrenda por leitura dos fontes; **esta oportunidade e sobre o documento**, e
sobrevive a `T-088` mesmo que ela conclua que os dois detrendam.

## Decisão

**Encerrada em 2026-08-31 junto com `OP-310` e `OP-325`.** A leitura regenerável de `T-088`
já decidiu o objeto: ambos os fontes implementam o detrend, mas `50.8M = π(10⁹)` fixa o
`0.894` em `m2_ec_fast.cpp`, enquanto a escala de `m2_ec_detrended.cpp` traz `0.96`.
`RES-T-085` §5.1 agora incorpora explicitamente essa atribuição como camada de correção; a
fonte legada datada não foi reescrita.

A regressão `node --test --test-name-pattern="OP-309 OP-310 OP-325"
research/testes/operacao.test.js` passou. Digests: `RES-T-085` `09c807e598df` e `RES-T-088`
`0502cef31891`.
