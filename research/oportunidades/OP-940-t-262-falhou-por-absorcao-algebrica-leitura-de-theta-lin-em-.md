---
id: OP-940
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: aberta
origem: T-262 via RC-T-262
papel_alvo: planejador
criado_em: 2026-10-14
atualizado_em: 2026-10-14
---

# OP-940 — T-262 falhou por absorcao algebrica: leitura de theta_lin em T-245 e T-255 passa de ausencia de poder a invariancia a deriva constante por primo (3 ressalvas de RC-T-262)

## Oportunidade

Registro: T-262 falhou por criterio de morte (ramo ii; RC-T-262, menor, nenhum bloqueante). `theta_lin` e invariante, por identidade algebrica (`d = S0 - mu0*pi_x`: `mu` absorve a deriva `m`), a deriva aditiva constante por primo: F = 0 em 10000 de 10000 pares por escala (RC-T-262, `node` sobre `out_{7,8}_A.txt`). Tres consequencias de escrita, sem remedicao: (1) em T-245 e T-255, "theta nao discrimina" passa de ausencia de poder para invariancia exata a deriva CONSTANTE por primo; o `mu` e reportado a parte (`mu_linear` de T-245: original 0,1257 contra v2 -0,00074, conforme RC-T-262 achado 3) e nao e coberto por theta. (2) a absorcao NAO cobre deriva que dependa de `p` (por exemplo ~C/log p ou vies por classe de residuo): T-262 nao mediu nada sobre ela e nao a exclui. (3) lacunas de redacao em T-262: `resultado.md` s.5 diz que o teto "sugere" participar de p95D a 10^7, mas a medicao mostra coincidencia exata (1e-16, empate de 11 replicas; RC-T-255 achado 1, OP-933), e s.4 diz "propriedade medida" onde e propriedade provada com checagem numerica de implementacao; a frase de consequencia deve levar o escopo "constante por primo, mu reportado separadamente por T-245". Quem cita T-262 em T-245/T-255 sem o escopo repete o excesso.

## Por que vale

Evita que "theta nao discrimina" seja lido como baixo poder ou como evidencia contra o original, e evita o inverso (que a igualdade de theta entre original e v2 prove mesma deriva). Fontes: RC-T-262 achados 1 a 3; `outbox/resultado.md` de T-262 s.4, s.5, s.8, s.10. Conferencia do integrador-T262-s1 (ver Busca): nenhum documento canonico ou overlay afirma a leitura; ela vive so em T-255 (`outbox/resultado.md`) e em bundles de tarefa.

## Custo estimado

Nota de uma frase por item; nenhuma remedicao, nenhuma corrida. A outbox de T-262 e entrega congelada: nao foi editada pelo integrador. O teste informativo sobre deriva dependente de `p` e pesquisa nova e vai por oportunidade propria de quem a propuser (RC-T-262, secao Oportunidades), nao por esta.

## Critério de morte

Morre se um documento posterior a T-262 que cita "theta nao discrimina" (T-245, T-255 ou derivado) ja carrega o escopo "deriva constante por primo; mu reportado a parte": nao medido pelo integrador.

## Busca de duplicata

Motor: GNU grep 3.0 (Git Bash), sem `-i -F`. (a) `grep -rlE "theta_lin|θ_lin|theta lin" research/linhagens research/objetivos artigos research/labs research/evidencias` (denominador por `find -type f`: linhagens 1096, objetivos 2, artigos 78, labs 46, evidencias 226; `research/claims` e `research/estudos` nao existem e o grep devolveu erro para eles) achou so `research/linhagens/psq/PSQ-resultados-m2-ec-2026-05-16.md`, linha 94, que cita valores (`θ_raw = 0.918, θ_linear = 0.894`) e NAO afirma que theta nao discrimina. (b) `grep -rnE "(theta|θ)[^.]{0,60}n[aã]o discrimina|n[aã]o discrimina[^.]{0,60}(theta|θ)"` nas mesmas raizes: zero linhas. Controle positivo do mesmo caminho: `grep -rlE "n[aã]o discrimina" research/tarefas/T-255 research/revisoes` reencontrou `research/tarefas/T-255/outbox/resultado.md`, bundle e OP-932. Logo nenhum arquivo de `research/linhagens/psq/`, `research/objetivos/` ou `artigos/` afirma a leitura como evidencia (grafia pode variar; a ausencia vale para estas duas expressoes). Relacionadas, nao duplicatas: OP-933 (saturacao do teto), OP-935 e OP-937 (lease), OP-841 (theta detrended historico), OP-932 (sd de theta no nulo de T-245). OP-935 segue com o template vazio; nao foi preenchida por mim.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
