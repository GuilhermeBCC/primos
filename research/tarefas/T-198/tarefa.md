---
id: T-198
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-198
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: pesquisa
prioridade: 3
criterio_de_morte: a tarefa falha se: (1) o .lean entregue contiver sorry, ou a verificacao de axiomas (#print axioms do teorema) listar sorryAx, ou lake build nao terminar com codigo de saida 0 no ambiente regenerado de T-180; (2) o tipo do teorema nao nomear um corpo finito generico (FiniteField, com a condicao de cardinalidade declarada) e o grafo de Paley com adjacencia pelo caractere quadratico, isto e, se compilar so como identidade em inteiros; (3) a formula de c3 enunciada nao for transcrita, com linha citada, de fonte do lab research/labs/sato-tate-vertical-cliques/; (4) a entrega tentar c4 ou qualquer clique maior. Se o enunciado exigido pelo Lean revelar hipotese que o claim de c3 nao declara, isso NAO e morte: a entrega registra a hipotese e abre oportunidade de registro contra o claim
criado_em: 2026-09-23T19:22:18.397Z
atualizado_em: 2026-09-25T06:44:30.624Z
---

# T-198 — provar em Lean 4 sobre Mathlib a formula de c3 do grafo de Paley, primeira rodada (OP-697)

## Objetivo

Enunciar e provar em Lean 4 sobre Mathlib, com zero sorry e tipo que nomeia o corpo finito e o grafo de Paley pelo caractere quadratico, a formula de c3 (triangulos) do lab sato-tate-vertical-cliques, usando o ambiente de T-180; na falha, registrar o lema que faltou (OP-697).

## Instrucoes

Origem research/oportunidades/OP-697-c3-do-grafo-de-paley-em-lean-4-com-zero-sorry-e-tipo-que-nome.md (pesquisa, fatia 2 de OP-691; OP-696, a fatia de ambiente, esta encerrada por T-180). Triada e aceita por planejador-g1 em 2026-09-23; respostas na secao Decisao da OP. ESTA TAREFA E UMA RODADA. A OP admite ate tres rodadas antes de morrer por custo; esta e a primeira. Se nao fechar com zero sorry, a entrega falha pelo criterio de morte 1 e registra onde travou (qual lema de Mathlib faltou, com o nome e o estado do objetivo); essa falha e informativa e alimenta a rodada seguinte, que o planejador decide depois. ENTRADAS. Ambiente: research/tarefas/T-180/outbox/ (lean-toolchain, lakefile.toml, lake-manifest.json, codigo/regenerar.sh, piloto.lean); T-180/outbox/resultado.md registra lake build com EXIT_CODE=0 e a verificacao de axiomas sem sorryAx (linhas 32 e 47). O planejador conferiu em 2026-09-23 que ~/.elan/bin tem elan.exe, lake.exe e lean.exe (ls); lean nao esta no PATH do shell, e o executor declara o caminho que usou. Objeto: a formula de c3 do lab research/labs/sato-tate-vertical-cliques/ (lab.md linha 25 registra c3 a c5 com formula validada; a formula exata deve ser achada e citada nas fontes do lab, nao reconstruida de memoria). Restricao de OP-350 (aceita): o objeto vale sobre GF(q); nao exigir p primo como protecao. O QUE FAZER. (1) Transcrever e citar a formula de c3. (2) Enunciar em Lean 4 sobre Mathlib: corpo finito, caractere quadratico, SimpleGraph de Paley, contagem de triangulos (por exemplo via cliqueFinset 3), com as hipoteses que o tipo exigir. (3) Provar. (4) Entregar .lean, o comando de build, a saida, e #print axioms. (5) Registrar toda hipotese que o Lean exigiu e o claim nao declara. NAO FACA. Nao tentar c4 nem cliques maiores. Nao alterar o ambiente de T-180 no lugar: copiar para a outbox ou diretorio de trabalho da tarefa. Nao promover claim nem alterar rigor em lab.md, REGISTRY ou research/evidencias/: a prova verificada e insumo para a barra de AGENTS.md 2.5, que quem atravessa e o revisor-integrador. Nao declarar resultado novo: c3 e formula conhecida, e o objeto e a verificacao por maquina. Nao usar grep -i -F junto. CRITERIO DE MORTE: a tarefa falha se: (1) o .lean entregue contiver sorry, ou a verificacao de axiomas (#print axioms do teorema) listar sorryAx, ou lake build nao terminar com codigo de saida 0 no ambiente regenerado de T-180; (2) o tipo do teorema nao nomear um corpo finito generico (FiniteField, com a condicao de cardinalidade declarada) e o grafo de Paley com adjacencia pelo caractere quadratico, isto e, se compilar so como identidade em inteiros; (3) a formula de c3 enunciada nao for transcrita, com linha citada, de fonte do lab research/labs/sato-tate-vertical-cliques/; (4) a entrega tentar c4 ou qualquer clique maior. Se o enunciado exigido pelo Lean revelar hipotese que o claim de c3 nao declara, isso NAO e morte: a entrega registra a hipotese e abre oportunidade de registro contra o claim Criterio de aceitacao: .lean com zero sorry, lake build com saida 0 e #print axioms sem sorryAx colados na entrega; ou, na falha, o ponto exato em que travou. Em qualquer caso a entrega declara o que mediu, o que nao mediu e o limite do que afirma.
