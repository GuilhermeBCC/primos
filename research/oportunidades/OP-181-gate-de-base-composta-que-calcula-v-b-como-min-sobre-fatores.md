---
id: OP-181
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: encerrada
origem: T-065
papel_alvo: revisor-critico
criado_em: 2026-08-18
atualizado_em: 2026-08-31
---

# OP-181 — gate de base composta que calcula v_b como min sobre fatores via contagem de carries perde o controle positivo: em base prima as duas colunas viram a mesma conta e concordarem nao mede nada, e nada no output acusa

## Oportunidade

Um gate de base composta que calcula `v_b(C(n,k)) = min_q floor(v_q(C)/e_q)` com `v_q` obtido por
contagem de carries (Kummer) perde o controle positivo em base prima: quando `b` e primo a
fatoracao e `[(b,1)]` e a expressao colapsa em `v_b = carries`, entao as duas colunas do gate
passam a ser a **mesma conta** e concordarem nao mede nada.

## Por que vale

A substituicao e a otimizacao obvia — 10 a 100 vezes mais rapida que fatorar o inteiro de fato —
e apaga o controle **em silencio**: a coluna continua imprimindo `OK` em toda base prima e nada
no output acusa. `RC-T-063` nao tem o defeito porque fatora `C(n,k)` com `math.comb` e divisao
sucessiva; `T-065` trocou a rota, declarou o defeito no proprio artefato (`RES-T-065` secao 7.2)
e por ele nao declarou R4.

Verifiquei nesta revisao que a estrutura do gate de `T-065` reproduz o efeito: nas 48 linhas do
`gate-base-composta.csv`, a coluna `v_b` falha em 0 linhas de base prima — resultado que, pela
construcao acima, era garantido antes de rodar.

O que se perde ao nao registrar: o proximo agente que reescrever este gate "mais rapido" herda o
defeito sem aviso, e um gate de tautologia sem controle positivo valido nao distingue
"a formula tem conteudo aritmetico" de "minha implementacao concorda consigo mesma".

## Custo estimado

Baixo. O conserto e manter uma linha de controle por fatoracao real (`math.comb` + divisao
sucessiva) em pelo menos um ponto de base prima por gate, ou fazer o gate abortar quando detectar
que as duas colunas compartilham a rotina de `v_q`. Em `T-065` o custo dessa linha e da ordem de
segundos ate `m=3`.

## Critério de morte

Falha se, num gate assim construido, existir base prima em que as duas colunas divirjam — o que
mostraria que o colapso `v_b = carries` nao e total e que o controle ainda tem conteudo. Falha
tambem se a insercao do controle por fatoracao real nao mudar o veredito de nenhum gate ja
rodado **e** custar mais que a propria medicao, caso em que o registro nao paga o conserto.

## Busca de duplicata

Buscadas as 179 oportunidades existentes. `OP-164` ("controle positivo entra como prova de poder
sem que ninguem meca se o mutante e degenerado", origem `T-062`) e irma: mesma familia — controle
positivo degenerado —, mas outro artefato e outro mecanismo (la o mutante e a funcao constante
zero em `p=2`; aqui e o colapso da fatoracao trivial de um primo). Registro separado e cito
`OP-164`. Nenhuma duplicata exata.

## Decisão

**Encerrada em 2026-08-31.** Conserto ja existia no proprio artefato: coluna_aritmetica_real() em research/tarefas/T-065/outbox/contagem-carries.py (chamada a partir de main(), nao codigo morto) computa T por fatoracao real de C(n,k) para p em {7,11,13} -- exatamente o controle por fatoracao real que a OP pede. Reproduzido hoje do zero: 0 divergencias em 6.266.702 coeficientes fatorados de fato, ~6s. T-067 ja estendeu o mesmo controle a p=13 m=4 e p=17,19, tambem 0 divergencias. Fechamento documentado em research/tarefas/T-065/outbox/resultado.md secao 7.2, que antes descrevia isso como 'proposto, nao feito' quando ja estava implementado no mesmo arquivo. Risco estrutural (min-sobre-fatores colapsa em base prima) confirmado real, mas o controle independente ja existe e ja rodou sem achar divergencia.
