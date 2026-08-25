---
id: montagem:T-086:29f5ba9a-9d51-454b-ab73-ca5811215418
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-08-25
atualizado_em: 2026-08-25
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
tarefa_id: T-086
papel: agente-cientifico
tarefa_sha256: 0893cb986ffe80f063fc4cdebce4386233f51f3bdddab8e0ec0381c4bce654e7
outbox: [resultado.md, propostas.md, codigo/verificacao-kummer-estendida.py, tabelas/saida-verificacao.txt]
outbox_opcional: []
---

# Plano automático de contexto — T-086

## Instrucoes

Proposta pelo executor de T-083, confirmada por agente-3. Motivo declarado: T-064 secao 7.2 declarou que o poder do comparador estava demonstrado contra erro grosseiro (taxa 0,715 em p=2) e nao contra erro raro, e propos T-083 para medir o piso. T-083 mediu: nenhum mutante de uma edicao fica abaixo de 0,01 nos CINCO primos, e o piso simultaneo e 0,696592. Mas a mesma enumeracao mediu, nos 31 subconjuntos de primos, que o maior subconjunto que admite mutante de uma edicao com 0 < taxa < 0,01 e {7, 11}, realizado por `carry = val // (p - 1)`, e que NENHUM subconjunto contendo p=2 admite algum (0 de 16). Ou seja: a metade inalcancavel do criterio de T-083 e 'nos cinco primos', nao 'uma edicao' — e o poder contra erro raro E demonstravel, so que em p=7 e p=11. Esta tarefa converte essa medicao em controle positivo real dentro do comparador, que e onde ela vale. O que se perde ao nao fazer: T-064 continua sustentando 'o laco nao tem erro grosseiro nesta faixa' quando ha um controle de taxa baixa disponivel e medido, e a limitacao registrada em 7.2 fica maior do que o necessario. CRITERIO DE MORTE: a tarefa falha se, rodado o comparador de `verificacao-kummer-estendida.py` com `carry = val // (p - 1)` no lugar do mutante atual, a taxa medida em p=7 ou p=11 nao ficar no intervalo aberto (0, 0,01), ou se o comparador nao acusar divergencia alguma em algum dos dois primos, ou se as contagens absolutas diferirem das 13.320 e 3.690 divergencias em 1.982.700 pares que T-083 mediu; nesse caso o resultado e a taxa obtida, a contagem, e a declaracao de que o controle de taxa baixa nao reproduz fora do programa de T-083. NAO promover claim e nao escrever em obsidian/.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

### Leitura conservadora das fontes

- `T-064` esta concluida. Seu comparador e o instrumento a modificar e seu resultado delimita
  o baseline: 9.913.500 pares e zero divergencias no laco original.
- `T-083` esta bloqueada e `RC-T-083` permanece aberto com severidade maior. Nao use
  `T-083/outbox/resultado.md` como autoridade: ele afirma "demonstrado" e "demonstravel"
  sobre o mesmo objeto. As unicas medicoes herdadas aqui sao as que o parecer reproduziu
  executando `enumeracao-mutantes.py`: 13.320 / 1.982.700 em `p=7` e 3.690 / 1.982.700 em
  `p=11` para `carry = val // (p - 1)`.
- O objetivo desta tarefa e fechar essa lacuna no comparador real. Nao reinterpretar o
  resultado bloqueado de `T-083`, nao remedir o catalogo dos 66 mutantes e nao promover claim.

### Execucao minima

1. Copiar o comparador congelado de `T-064` para
   `outbox/codigo/verificacao-kummer-estendida.py`, preservando o baseline.
2. Acrescentar o controle `carry = val // (p - 1)` somente para `p=7` e `p=11`, na faixa
   `n=201..2000` e todos os `k`, sem alterar a implementacao original conferida.
3. Rodar o comparador modificado e salvar stdout integral em
   `outbox/tabelas/saida-verificacao.txt`.
4. Em `outbox/resultado.md`, separar contagem absoluta, denominador e taxa por primo; nomear
   o script e o comando que produziram cada numero; aplicar o criterio de morte literalmente.
5. Registrar limitacoes e propostas em `outbox/propostas.md`; proposta vazia e valida, mas a
   decisao posterior precisa conseguir distinguir vazio de omissao.

### Criterios de aceitacao

- o laco original continua com zero divergencias no dominio executado;
- o controle acusa exatamente 13.320 de 1.982.700 pares em `p=7` e 3.690 de 1.982.700 em
  `p=11`, ou a tarefa declara falha pelo criterio de morte com os valores realmente medidos;
- as duas taxas ficam estritamente entre zero e 0,01, ou a falha e registrada;
- codigo, comando e stdout ficam dentro da allowlist; nenhuma escrita ocorre em `legacy/`;
- a conclusao se limita ao poder medido do comparador nesses dois primos e nessa faixa.

### Portao de precedencia

Executado da raiz: `rg -n -i "carry = val // \\(p - 1\\)|controle positivo|erro raro|verificacao-kummer-estendida" legacy/brain/REGISTRY.md legacy/brain/.research/RETRACTIONS.md`.
Resultado: zero ocorrencias. Ausencia nesses dois ledgers nao prova originalidade; apenas nao
foi encontrado claim ou retratacao com essas grafias exatas.

## Arquivos

| entidade | caminho | sha256 | finalidade |
|---|---|---|---|
| SRC-BRAIN-REGISTRY | legacy/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | fonte cientifica autoritativa |
| SRC-BRAIN-STATE | legacy/brain/.research/STATE.md | 1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab | fonte cientifica autoritativa |
| SRC-BRAIN-RETRACTIONS | legacy/brain/.research/RETRACTIONS.md | 662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d | fonte cientifica autoritativa |
| research.manifesto | research/MANIFESTO.md | bd653976788a6836a9930af55b3a951609d752e89f1e9ecb7dca0391d1c6b653 | perfil normativo e papel |
| research.taxonomia.documentos.v1 | research/taxonomia/documentos.md | 159494c95a1e0de09d5c7c468a56f044f43bead4f0f3f6bff76cde63f8c451ee | perfil normativo e papel |
| research.taxonomia.enunciados.v1 | research/taxonomia/enunciados.md | eb92e1a59d4ee065a4e08f24e63271ca8ce96f67a45a2b1a7d3d295a8cd3210c | perfil normativo e papel |
| research.taxonomia.estados.v1 | research/taxonomia/estados.md | c0eae04d9ac7282f204d5297631b5d9852fe181d8d4326cd82420301aa053ae1 | perfil normativo e papel |
| research.taxonomia.relacoes.v1 | research/taxonomia/relacoes.md | e97e3c7038b3bac52e6f7b52d653bcfa08c91837ff4c35f91cb02d192a76eed0 | perfil normativo e papel |
| research.taxonomia.aliases-legado.v1 | research/taxonomia/aliases-legado.md | fa2e0cb893cc49b3bd1b2c8c2f1202a60eb7698bd6fa26a39e4f9e0fa0b95114 | perfil normativo e papel |
| research.schemas.documento.v1 | research/schemas/documento.schema.md | 6a351f2c87d4677e57329ac098f52cbcfba8f50e31fb9e6243ac3643566ec5db | perfil normativo e papel |
| research.schemas.evidencia.v1 | research/schemas/evidencia.schema.md | dca455f26d0c59936bca9f323a85f9a82078dc536f747cd3150ee95cc4d7b2df | perfil normativo e papel |
| research.schemas.estudo.v1 | research/schemas/estudo.schema.md | 6a48d2ff5f1cf73eb07ba4deffa6176d664dc450f84aee7c0ad2821b49546269 | perfil normativo e papel |
| research.schemas.tarefa.v1 | research/schemas/tarefa.schema.md | 66a2fc0d49eca0ff1044cb763f7f240fbc4e929ec5138ff223935dcad9562864 | perfil normativo e papel |
| research.schemas.evento.v1 | research/schemas/evento.schema.md | e25943cc318d37432232b54c1267618fba901361c8872294c8dded4ce8d95732 | perfil normativo e papel |
| research.protocolo.isolamento-aplicacao.v1 | research/governanca/protocolos/isolamento-aplicacao.md | a268d3d96c19c9f2d8c8f7bf14ccc591f69f98e2ffab45ac672be7cf4f470512 | perfil normativo e papel |
| research.protocolo.ciclo-tarefa.v1 | research/governanca/protocolos/ciclo-tarefa.md | 7d48ba5dcc613a7e44342ae89e4d8f56b92d2254e5de90b935cf7866b6f3d4ff | perfil normativo e papel |
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 9307acc851c8af6a953d9ee21d039e852db83277c9794731b9420b713bbc3566 | perfil normativo e papel |
| research.governanca.papeis.v1 | research/governanca/PAPEIS.md | 46d1d07e25884b403c8c3e936591cafd7c88a70686b76a48b84fad3856d3bae3 | Wikilink normativo de research/MANIFESTO.md |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | 4e13b60ae68558cfb33ed00454b57d32c3043a1b0bdebc4009afebc5e756d752 | Wikilink normativo de research/taxonomia/aliases-legado.md |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | f4e630890d712030ce7eb4b884cd37664283f1fd76d288ccb8b13fddfffca08f | Wikilink normativo de research/schemas/documento.schema.md |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | Wikilink normativo de research/schemas/documento.schema.md |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | e6b7c219f8fe63518706e3c2a08d814f11d41e3f36edf808346758da50e260c0 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.curador.v1 | research/governanca/papeis/curador.md | 827d9bb2cf592a38cdf112dcd6cd6db8c253a1ed02a20b6004b0cc8bfbb33041 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.diretor.v1 | research/governanca/papeis/diretor.md | 7fcd35698fcbd69100190abe21508e97d8cab19254d9bd5f69c38a0c9ab13e80 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.revisor-critico.v1 | research/governanca/papeis/revisor-critico.md | c05e2537a0bc681649bd3388eb36df2d206ab246576975c03e093f7b8ff93e38 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.protocolo.melhoria-continua.v1 | research/governanca/protocolos/melhoria-continua.md | 2d7584ef7c6326e928dc0ef783c33dd8b89ed29597c8b4f4965a4a187a639754 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.protocolo.pulso-da-pesquisa.v1 | research/governanca/protocolos/pulso-da-pesquisa.md | 032aace14e8c19780a13b265accfb86f6ff6f6dc2d5d640040b458ae3a69c456 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.governanca.convivencia.v1 | research/governanca/PROTOCOLO-DE-CONVIVENCIA.md | 8a8ef817dc9a4a82af63a6b80cda92f944c39e5eba02f8236f4673393e5f2043 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | 130ccb3ac16d3025155666d66e90ea13584025ae2aa6de26c5328db6f8c730ce | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.protocolo.historico-arquivo.v1 | research/governanca/protocolos/historico-de-arquivo.md | 2b74778742f47b73031fd2ca5a3b8669ba4fa77a61ba21bbb3a82fa409c8c3fd | Wikilink normativo de research/schemas/historico.schema.md |
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | 9135522ec8d956e52b2f947d0500f6d2f598752de7ecad85ba17ae57aa4011cd | Wikilink normativo de research/governanca/protocolos/melhoria-continua.md |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | c412fbae2aa2b488a563782fb6af705e2d6c0737a97d6a3b9c6f9a804bd3bd79 | Wikilink normativo de research/governanca/protocolos/oportunidades.md |
| RES-T-064 | research/tarefas/T-064/outbox/resultado.md | 292e032ef1d958d5c4dbffdb917716b86b9c94b82222d420096646767d8838a3 | baseline concluido e interpretacao do comparador |
| SRC-T-064-COMPARADOR | research/tarefas/T-064/outbox/verificacao-kummer-estendida.py | e326f0f99bf7d15b1dc9a79b2d7518f84305ead8dcfc52ae261087fb81dec847 | instrumento concluido a modificar dentro da outbox |
| SRC-T-083-ENUMERACAO | research/tarefas/T-083/outbox/enumeracao-mutantes.py | 55a17bc41f7487e5e04b70d43eed223250bffec52aeb8aa10dcd931fbb1e1c8c | produtor das contagens do mutante E10; fonte de tarefa bloqueada |
| RC-T-064 | research/revisoes/RC-T-064-os-9-913-500-pares-reproduzem-em-execucao-independente-e-o-c.md | 5df3570fb7e0620b0e3bd3d7ba1e607b0ac3ef234e4490456efd6de60c9a1abe | reproducao independente e limites do baseline |
| RC-T-083 | research/revisoes/RC-T-083-o-poder-do-comparador-contra-erro-raro-e-declarado-demonstra.md | da37c5f22f21ef1aa164109fe15996c51a8d44ed9eb3212394076fd1bea84853 | reproducao independente de 13.320 e 3.690 e contradicao a nao herdar |
| OP-284 | research/oportunidades/OP-284-a-aptidao-de-um-controle-positivo-e-medida-por-duas-propried.md | a22b587d3d7390d19010a2bf0a763416f318669a058918d1a1c726f37d925990 | origem da exigencia de taxa baixa no controle positivo |

## Exclusoes

| caminho | motivo |
|---|---|
| research/tarefas/T-083/outbox/resultado.md | tarefa T-083 bloqueada e documento formalmente contraditorio; substituido, para as contagens usadas, pelo produtor enumeracao-mutantes.py e pela reproducao independente em RC-T-083 |
| research/tarefas/T-064/outbox/verificacao-kummer-estendida.py | `OP-174`: `.py` nao entra pela tabela automatica; congelado por copia direta em `bundle/arquivos/research/tarefas/T-064/outbox/`, sha256 `e326f0f99bf7d15b1dc9a79b2d7518f84305ead8dcfc52ae261087fb81dec847`, 26.458 bytes |
| research/tarefas/T-083/outbox/enumeracao-mutantes.py | `OP-174`: `.py` nao entra pela tabela automatica; congelado por copia direta em `bundle/arquivos/research/tarefas/T-083/outbox/`, sha256 `55a17bc41f7487e5e04b70d43eed223250bffec52aeb8aa10dcd931fbb1e1c8c`, 53.430 bytes; a origem esta bloqueada e o uso se limita as contagens reproduzidas em RC-T-083 |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|

_vazio apos as copias diretas declaradas acima e hasheadas no bundle._

## Registro que ja mediu estas entidades

> Cruzamento do registro consigo mesmo. O executor de T-032 concluiu que um artefato nao
> existia enquanto a entrega que o localizava estava no repositorio ha dois dias (OP-027).

| caminho | entidades | via | titulo |
|---|---|---|---|
| research/oportunidades/OP-282-o-mutante-que-a-instrucao-de-t-064-manda-usar-e-equivalente-.md | T-064 | titulo | OP-282 — o mutante que a instrucao de T-064 manda usar e equivalente: trocar carry = val / |
| research/oportunidades/OP-283-bundle-instrucoes-md-de-t-064-linha-117-declara-40-500-pares.md | T-064 | titulo | OP-283 — bundle/instrucoes.md de T-064 linha 117 declara 40.500 pares por primo na sonda e |
| research/oportunidades/OP-284-a-aptidao-de-um-controle-positivo-e-medida-por-duas-propried.md | T-064 | titulo | OP-284 — a aptidao de um controle positivo e medida por duas propriedades (acusa, nao e co |
| research/oportunidades/OP-285-propor-js-confirmar-resolve-a-raiz-de-tarefas-contra-process.md | T-064 | titulo | OP-285 — propor.js confirmar resolve a raiz de tarefas contra process.cwd() (linha 124: op |
| research/oportunidades/OP-286-o-gate-de-tautologia-de-revisor-critico-md-secao-3-e-obrigat.md | T-064, RES-T-064 | titulo | OP-286 — o gate de tautologia de revisor-critico.md secao 3 e obrigatorio antes de R2+ e n |
| research/oportunidades/OP-292-o-criterio-de-morte-de-t-083-e-satisfeito-na-letra-por-mutan.md | T-083 | titulo | OP-292 — o criterio de morte de T-083 e satisfeito na letra por mutante equivalente: dos 4 |
| research/oportunidades/OP-300-custo-py-da-montagem-de-t-083-modela-todo-mutante-pelo-laco-.md | T-083 | titulo | OP-300 — custo.py da montagem de T-083 modela todo mutante pelo laco ORIGINAL, que nunca e |
| research/oportunidades/OP-302-o-montador-executou-a-propria-montagem-na-primeira-volta-por.md | T-083 | titulo | OP-302 — o montador executou a propria montagem na PRIMEIRA volta porque a guarda so corre |
| research/oportunidades/OP-312-a-guarda-executor-montador-de-tarefas-js-444-esta-chaveada-n.md | T-083 | titulo | OP-312 — a guarda executor != montador de tarefas.js:444 esta chaveada no ESTADO reivindic |
| research/oportunidades/OP-316-a-faixa-devolvida-de-despertar-js-317-filtra-ator-devolucao-.md | T-083 | titulo | OP-316 — a faixa devolvida de despertar.js:317 filtra ator_devolucao e ator_revisao mas na |
| research/oportunidades/OP-322-t-083-esta-em-deadlock-de-tres-atores-tarefas-js-443-cobra-m.md | T-083 | titulo | OP-322 — T-083 esta em deadlock de tres atores: tarefas.js:443 cobra montador != executor  |
| research/oportunidades/OP-323-a-recusa-montador-executor-so-guarda-a-porta-contexto-pronto.md | T-083 | titulo | OP-323 — a recusa montador != executor so guarda a porta contexto_pronto -> reivindicada:  |
| research/revisoes/RC-T-064-os-9-913-500-pares-reproduzem-em-execucao-independente-e-o-c.md | T-064, RC-T-064 | alvo_entidade | RC-T-064 — os 9.913.500 pares reproduzem em execucao independente e o controle nao degener |
| research/revisoes/RC-T-083-o-poder-do-comparador-contra-erro-raro-e-declarado-demonstra.md | T-083, RC-T-083 | alvo_entidade | RC-T-083 — o poder do comparador contra erro raro e declarado demonstrado em p=7 e p=11 se |
