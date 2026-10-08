---
id: T-222
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-222
estado_operacional: resultado_entregue
papel: agente-cientifico
lab: LAB-SATO-TATE-VERTICAL-CLIQUES
classe: pesquisa
prioridade: 0
criterio_de_morte: a tarefa falha se (1) as duas implementacoes de c4(Gamma_p) discordarem em algum p e a entrega nao localizar o defeito; (2) algum veredito FECHA for declarado com excesso menor que 10 ou sem o gate em q composto rodado; (3) a identidade c6 = p(p-1) c4(Gamma)/60 falhar em algum p conferido e a entrega mesmo assim usar o fator 60; (4) algum valor de exploratorio_c6/ entrar como entrada. Nenhum desfecho do ajuste (fecha ou nao fecha) e morte.
criado_em: 2026-10-08T16:27:41.646Z
atualizado_em: 2026-10-08T16:54:43.192Z
---

# T-222 — contar 4-cliques na vizinhanca comum de uma aresta de Paley e testar se c4(Gamma_p) fecha no modulo de c5, primeiro passo de c6

## Objetivo

Contar c4(Gamma_p) - o numero de 4-cliques no subgrafo Gamma_p induzido pelos vizinhos comuns da aresta {0,1} do grafo de Paley P_p, isto e, os x com chi(x)=chi(x-1)=1 - para todo primo p = 1 mod 4 numa faixa que de excesso de pelo menos 10 equacoes sobre o numero de parametros do ajuste; conferir a identidade de incidencia c6(P_p) = p(p-1) c4(Gamma_p) / 60 contra contagem direta de c6; e decidir se c4(Gamma_p) pertence ao modulo M_d gerado por p^i (i <= d) vezes {1, u_p, u_p^2, T5(p), alpha(p)}, com alpha o coeficiente da newform CM 16.3.c.a, como controle CM antes de qualquer forma nao-CM.

## Instrucoes

Origem: ordem direta do dono em 2026-10-08 ('Pode iniciar a pesquisa relacionada aos primos'), sob DEC-012. Tarefa do dono: entra na frente de tudo (planejador.md secao 4). Admitida como frente do piloto de DEC-008 em research/governanca/piloto-frente-admitida.md. CONTEXTO. E o passo 1-2 do 'Teste minimo futuro' de fontes-legadas/labs/sato_tate_vertical_cliques/teorias/preparacao_c6_w3_bloqueada.md: fixar uma estrutura comum por transitividade, contar c4 na estrutura condicionada por metodo direto, e so depois comparar. A camada abaixo ja fechou assim: c5(P_p) = p(p-1) c3(Gamma)/40 com c3(Gamma) = S_512/3072 (fontes-legadas/labs/sato_tate_vertical_cliques/STATUS_GLOBAL_POS_512.md; research/linhagens/stv/STV-N-001.md). O fator 60 do objetivo e a mesma conta de incidencia (p(p-1)/4 arestas, 15 arestas por 6-clique, transitividade de arestas de P_p) e e hipotese a conferir, nao dado. T-095 (research/tarefas/T-095/outbox) tem contagens diretas c_k e o gate de tautologia; reuse como controle independente, nao como substituto da sua contagem. O QUE FAZER. (1) Contar c4(Gamma_p) por duas implementacoes independentes (ex.: JS e C++), que precisam concordar em todo p. (2) Conferir a identidade do fator 60 contra c6 direto em todos os p onde c6 direto for viavel, declarando quantos. (3) Definir u_p e T5(p) exatamente como STATUS_GLOBAL_POS_512.md os usa, e alpha(p) pela LMFDB 16.3.c.a com fonte; medir o posto da base antes do ajuste e declarar colinearidades (alpha pode ser combinacao de u). (4) Para d = 0,1,2,3, ajustar em aritmetica exata (racionais), declarar numero de parametros, numero de equacoes e excesso; um sistema fecha ou nao fecha, sem limiar de residuo. (5) Gate de tautologia: computar a mesma grandeza com o simbolo de Jacobi para q composto = 1 mod 4 e avaliar ali qualquer forma que fechar; se valer em q composto, e identidade formal vazia e se registra assim. (6) Entregar em outbox/resultado.md, com como-regenerar.md, dados em CSV e os comandos. NAO FACA. Nao usar nenhum valor, coeficiente ou invariante de exploratorio_c6/ ou de research/linhagens/stv/STV-dossie-c6.md como entrada. Nao comparar com 20.3.d.a, W3 nem 3F2 nesta tarefa. Nao declarar formula de c6 como resultado nem promover claim: e insumo para o lab. Nao escrever em fontes-legadas/, research/evidencias/ nem REGISTRY. Nao usar grep -i -F juntos. Nao alterar ferramenta nem norma (DEC-012). Criterio de aceitacao: tabela c4(Gamma_p) por p com as duas implementacoes; tabela da identidade do fator 60 com o numero de primos conferidos; tabela por d com parametros, equacoes, excesso, posto e veredito FECHA ou NAO FECHA; resultado do gate em q composto; e a entrega declara o que mediu, o que nao mediu e o limite do que afirma. NAO FECHA em todo d e desfecho valido, nao morte.
