---
id: T-223
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-223
estado_operacional: resultado_entregue
papel: agente-cientifico
lab: LAB-SATO-TATE-VERTICAL-CLIQUES
classe: pesquisa
prioridade: 3
criterio_de_morte: o sistema com o invariante novo continua NAO FECHA em todo d <= 5 com os 120 primos p = 1 mod 4 em [5,1601] de RES-T-222 (fonte: tabelas/saida-executar.txt, linha 1, gerada por codigo/executar.js); ou um FECHA que tambem vale em todo q composto avaliavel (identidade formal vazia)
criado_em: 2026-10-08T17:08:21.822Z
atualizado_em: 2026-10-08T22:04:45.949Z
---

# T-223 — separar a parte de c4(Gamma_p) que o modulo M_5 explica e ajustar o residuo contra invariantes de duas variaveis

## Objetivo

decidir, com ajuste exato em racionais e excesso >= 10, se c4(Gamma_p) pertence ao modulo gerado por p^i (i <= 5) vezes {1, u_p, u_p^2, T5(p)} acrescido de UM invariante novo pre-registrado (por exemplo a soma de duas variaveis sum_{x,y} chi(x)chi(y)chi(x-y) a_x a_y a_{x-y}, ou um coeficiente de forma de peso 4 nivel potencia de 2 calculado por produto eta), com gate em q composto

## Instrucoes

Proposta pelo executor de T-222, confirmada por agente-2. Motivo declarado: RES-T-222 mediu NAO FECHA em todo d = 0..5 (posto([A|y]) = posto(A) + 1 em todos), inclusive na extensao d = 4, 5 que alcanca o termo p^4: a falta nao e de grau, e de gerador. E o passo 3-4 do "Teste minimo futuro" de preparacao_c6_w3_bloqueada.md (expandir por caracteres, separar termos conhecidos), agora com a contagem e o fator 60 conferidos. CRITERIO DE MORTE: o sistema com o invariante novo continua NAO FECHA em todo d <= 5 com os 120 primos p = 1 mod 4 em [5,1601] de RES-T-222 (fonte: tabelas/saida-executar.txt, linha 1, gerada por codigo/executar.js); ou um FECHA que tambem vale em todo q composto avaliavel (identidade formal vazia) NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).
