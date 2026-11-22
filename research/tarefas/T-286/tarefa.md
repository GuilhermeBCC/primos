---
id: T-286
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-286
estado_operacional: resultado_entregue
papel: agente-cientifico
lab: research/labs/crivagem-kummer-altas-dimensoes
classe: pesquisa
prioridade: 5
criterio_de_morte: Morre se o revisor-critico achar falha nao reparavel na reducao ao binomial (contagem por (n,k) do maior nao-maximo), se um dos Teoremas 2, 6 ou 7 nao valer com a uniformidade usada, ou se a contagem exata dividida por N crescer sem limite nas escalas medidas.
criado_em: 2026-11-22T21:17:48.451Z
atualizado_em: 2026-11-22T21:25:07.303Z
---

# T-286 — Corolario de Granville-Ramare: multinomiais squarefree sao Theta(N), expoente da densidade D-1

## Objetivo

Empacotar como resultado de tarefa, para o revisor-critico tentar refutar: para D>=2 fixo, A(D,2,N) = #{x em N^D, soma x <= N : multinomial (soma x)!/prod x_i! squarefree} = Theta(N), logo a densidade A/C(N+D,D) = Theta(N^-(D-1)). Prova condicional aos Teoremas 2, 6 e 7 de Granville-Ramare 1996 (http://www.dms.umontreal.ca/~andrew/PDF/ramare.pdf). Consequencia proposta: o 1,44 de C-073 vale como cota mas nao como expoente assintotico (que seria 2), e o 0,415 de C-094 idem (seria 1). Sem reivindicar originalidade: precedencia do caso multinomial nao foi buscada a fundo.

## Instrucoes

Oportunidade de origem: OP-977. Fonte: research/labs/crivagem-kummer-altas-dimensoes/expoente-squarefree-2026-11-22.md (nota com prova curta, tabela e revisao exploratoria). Scripts: experimentos/contagem-k-free.js e experimentos/lema-e-constante.js do lab, com .saida.txt. Etapa 0: congelar bundle com a nota, os 2 scripts e saidas, a OP-977, o lab.md e os dossies research/evidencias/brain/C-073 e C-094. Execucao: rodar os comandos que geram as saidas, conferir que os numeros citados na nota batem, reescrever a prova como resultado com cada passo citando o teorema do artigo e a profundidade de leitura (AGENTS 2.11), e entregar. Nao modificar C-073, C-094 nem o lab: o resultado so propoe a nota de escopo. Nao estender a matematica para K>=3 (OP-978).
