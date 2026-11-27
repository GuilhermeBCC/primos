---
id: T-306
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-306
estado_operacional: resultado_entregue
papel: agente-cientifico
lab: research/labs/p007-lei-parabolica-r3
classe: pesquisa
prioridade: 3
criterio_de_morte: Morre se, na definicao de A_n de C-091 lida na fonte, ln A_n e Sum_{p<=sqrt(2n)} v_p ln p exatamente (a identidade e definicional e vira nota); ou se a diferenca ln A_n - sqrt(2n) C(2n) crescer como constante vezes sqrt(2n) (as quantidades diferem e a reconciliacao de C-091 deixa de valer). Falha se a definicao de A_n nao puder ser lida em nenhuma fonte do repositorio (registrar o vao). OP-982 morre se (1-sqrt2)*zeta(1/2) recalculado der 1,1048986.
criado_em: 2026-11-27T19:17:09.747Z
atualizado_em: 2026-11-27T19:27:28.427Z
---

# T-306 — Demonstrar ou refutar que ln A_n/sqrt(2n) de C-091 e C(N) do C-113 em theta=1/2 (OP-1000), e conferir o 1/2 do enunciado de C-091 (OP-982)

## Objetivo

Ler a definicao de A_n (e B_n) da fatoracao bipartida de binom(2n,n) em C-091: no dossie research/evidencias/brain/C-091/evidencia.md, na origem legada declarada em fontes-legadas/ e no script 06_central_binomial_factorization.py se existir. Com N=2n, comparar ln A_n com Sum_{p<=sqrt(N)} v_p(binom(2n,n)) ln p, que e sqrt(N)*C(N) do C-113 em theta=(1/2,1/2). Entregar: (a) prova da identidade, ou da diferenca exata e de sua ordem; (b) medicao regeneravel da diferenca em 4+ escalas de n; (c) para OP-982, o valor de (1-sqrt2)*zeta(1/2) recalculado por script e a leitura exata do que o enunciado de C-091 escreve, com a frase de correcao proposta.

## Instrucoes

Ordem direta do dono (Guilherme) em chat em 2026-11-27: 'Vamos atacar o que sobrou em aberto'. Origem: OP-1000 (RC-T-299) e OP-982 (T-288). Contexto: research/evidencias/brain/C-113/evidencia.md, research/tarefas/T-299/outbox/prova.md secao 6, research/evidencias/brain/C-091/. Creditar eta(1/2) a Sarkozy 1985 e H1* a Sander; a forma e de Guilherme. Calcular v_p por Kummer/Legendre exatos, sem ponto flutuante na contagem. Nao escrever em research/evidencias/ nem em fontes-legadas/ (nota em C-091 e C-113 e do revisor-integrador, e C-091 esta em fase preparada: conferir research/migracao/propriedade.md antes de propor onde a nota vai). Nao modificar README, AGENTS, MANIFESTO, OBJETIVOS. Nunca grep com -i e -F juntos; sem commit; Write/Edit, nada de heredoc ou node -e com barras.
