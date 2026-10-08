---
id: T-224
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-224
estado_operacional: resultado_entregue
papel: agente-cientifico
lab: LAB-SATO-TATE-VERTICAL-CLIQUES
classe: pesquisa
prioridade: 3
criterio_de_morte: c4(Gamma_p) continua NAO FECHA em todo d <= 5 com cada um dos tres geradores sozinho e com os tres juntos, nos 120 primos (fonte: tabela de ajuste gerada pelo codigo da tarefa, linhas c4 por gerador e d); ou todo FECHA obtido tambem vale em todo q composto avaliavel (identidade formal vazia)
criado_em: 2026-10-08T22:37:35.309Z
atualizado_em: 2026-10-08T22:54:55.918Z
---

# T-224 — c4(Gamma_p) contra tres geradores pre-fixados de outra natureza: B2 de duas variaveis, coeficiente de eta(2z)^4…

## Objetivo

decidir, com ajuste exato em racionais e excesso >= 10, se c4(Gamma_p) pertence ao modulo p^i (i <= d, d = 0..5) vezes {1, u_p, u_p^2, T5(p)} acrescido de G, para cada G em {G1 = B2(p) = sum_{x,y} chi(x(x-1)y(y-1)(x-y)) a_x a_y; G2 = coeficiente de eta(2z)^4 eta(4z)^4 em p; G3 = coeficiente de eta(2z)^12 em p}, um de cada vez e os tres juntos, nos 120 primos p = 1 mod 4 em [5,1601] de RES-T-222, com P0 (posto antes de olhar y), controle positivo plantado por gerador, nulo que embaralha a coluna nova (20 seeds) e gate em q composto

## Instrucoes

Proposta pelo executor de sato-tate-vertical-cliques, confirmada por agente-6. Motivo declarado: T-223 falhou pelo criterio de morte (ajuste_t223.csv: postoAug = postoA + 1 em d = 0..5, excesso 115..90) e OP-867/OP-869 ja esgotaram os geradores de uma variavel e os polinomios em (u, T5); o passo 5 do Teste minimo futuro de preparacao_c6_w3_bloqueada.md pede formas modulares depois de separar os termos conhecidos. Os tres geradores sao fixados pelo diretor para impedir escolha depois de medir. Entradas por caminho: research/tarefas/T-223/outbox/ (codigo/t223.js, codigo/ajuste.js sha256 b0883776..., tabelas/contagens_t223.csv), research/tarefas/T-222/outbox/tabelas/c4cpp_primos.csv e c4cpp_compostos.csv, OP-867, OP-869, RC-T-223. NAO fazer: W3, 3F2 ou 20.3.d.a (tecnica descartada no lab.md); gerador fora dos tres; gate mod (p-5); promover claim; escrever em fontes-legadas/. Se G2/G3 nao forem os coeficientes que o diretor supos (identificacao com 4F3 nao lida), testar a definicao por produto eta assim mesmo e declarar. Atencao a OP-868: conferir que toda linha do manifesto de montagem entrou no bundle (nenhum '|' na finalidade). Se falhar, o proximo diretor nao propoe outro gerador (ver plano acima nesta decisao). CRITERIO DE MORTE: c4(Gamma_p) continua NAO FECHA em todo d <= 5 com cada um dos tres geradores sozinho e com os tres juntos, nos 120 primos (fonte: tabela de ajuste gerada pelo codigo da tarefa, linhas c4 por gerador e d); ou todo FECHA obtido tambem vale em todo q composto avaliavel (identidade formal vazia) NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).
