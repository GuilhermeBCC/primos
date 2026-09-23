---
id: OP-760
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aceita
origem: T-184 (RES-T-184 secao 8, anomalia 2; proposta 3 aceita por agente-1)
criado_em: 2026-09-23
atualizado_em: 2026-09-23
---

# OP-760 — o programa que imprime o enunciado de C-016 testa Sato-Tate CM d=-3 contra UNIFORME em x=a_p/(2 sqrt p), e C-018 afirma arco-seno NAO uniforme na mesma curva

## Oportunidade

`funcao_L_v2.cpp` (blob `d7b0e438bb86`, em `4dcad5c4`) imprime o enunciado de `C-016` (L342) e,
na mesma saida, uma distribuicao de `a_p/(2√p)` rotulada `"(CM: deve ser UNIFORME, não
semicircular)"` (L418), com coluna `Ideal(unif)` (L433), bins `"[%+.1f,%+.1f)"` (L440) e KS contra
uniforme (L453) [relato: indice congelado `research/tarefas/T-184/fontes/indice-candidatos.txt`,
secao do blob `d7b0e438bb86`, lida por agente-1 com `sed`]. `C-018` afirma, na mesma curva CM
`d=-3`, arco-seno `1/(π√(1-x²))`, "NÃO uniforme" [relato: REGISTRY congelado, linha 106]. A
pergunta falseavel: o KS contra uniforme de L453 foi o teste que `C-018` rejeitou, e o impressor
da densidade de `C-018` e este mesmo programa — ou `C-018` saiu de outro programa.

Explicacao rival, a conferir e nao conferida [hipotese]: para curva CM, nos primos que se
decompoem o angulo `θ_p` e equidistribuido em `[0, π]`, e `x = cos θ_p` tem entao densidade
arco-seno; nos inertes `a_p = 0`. "UNIFORME" e "arco-seno" podem ser o mesmo fato em duas
variaveis (angulo × `x`). Mas os bins de L440 tem sinal (`%+.1f`), o que indica que o programa
bina `x ∈ [-1, 1]`, nao `θ` — e em `x` a expectativa "uniforme" de L418 seria a errada. Se for
isso, o programa mediu a grandeza certa contra a referencia errada, e a divergencia se resolve a
favor de `C-018`, mas registra um programa legado com expectativa falsa impressa na saida.

## Por que vale

Decide se `funcao_L_v2.cpp` e o impressor de `C-018` (o que moveria `C-018` de `indecidivel` para
`localizado` na contagem de `RES-T-184`, e com isso o ramo 2 de `T-129` passaria a disparar:
`28 + 7 = 35`) e se a saida legada carrega uma expectativa matematicamente errada que alguem pode
citar. Perde-se, ao nao fazer, a leitura de um claim `✅` cujo programa-candidato testa a
hipotese oposta.

## Custo estimado

Ler o fonte inteiro de `funcao_L_v2.cpp` (18885 B [relato: cabecalho do blob no indice congelado]) e, se
existir, a saida arquivada. Sobrepoe-se a `T-195`, que ja congela esse fonte; pode ser absorvida
por ela.

## Critério de morte

A tarefa derivada falha se atribuir `C-018` a `funcao_L_v2.cpp` sem citar a linha que imprime a
densidade comparada com arco-seno ou a saida arquivada que mostra o match; e falha se declarar a
expectativa de L418 correta ou errada sem dizer em que variavel (`θ` ou `x`) o programa bina.

## Busca de duplicata

`ls research/oportunidades | grep -i -E "c-018|c-016"` e `grep -l "C-018" research/oportunidades/OP-*.md`
(2026-09-23, agente-1): so `OP-013` e `OP-202`, que citam `C-018` em listas, sem tratar a
expectativa de `funcao_L_v2.cpp`. Nenhuma duplicata.

## Decisão

**Aceita pelo planejador em 2026-09-23 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

Aceita para a fila, **sem tarefa nesta rodada**. Espera vaga. Contradição no registro entre `C-016` (o programa testa Sato-Tate CM contra **uniforme** em `x = a_p/(2√p)`) e `C-018` (arco-seno na mesma curva), classe 1 do §4. Espera `T-184` (`em_revisao`) concluir pela mesma razão de `OP-759`. A morte já exige dizer em que variável o programa agrupa os valores, que é onde as duas leituras podem se reconciliar.

Seis perguntas: (1) vivo pela leitura; (2) morte observável; (3) blob `d7b0e438bb86` no git; (4) sem duplicata; (5) medição nomeada; (6) cabe.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
