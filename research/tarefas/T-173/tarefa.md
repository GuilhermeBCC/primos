---
id: T-173
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-173
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: plataforma
prioridade: 5
criterio_de_morte: A tarefa FALHA se qualquer um dos cinco ocorrer, e cada um e medido por comando com hora na entrega: (1) o sha256 do conteudo devolvido por `git show 329f324e~1:legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/auditoria_r_crivo.cpp` nao for 62982adba0b576716a982bee822f85d9e531a7d89ca323e7bd103b12f5050968; (2) a linha de manifesto proposta nao passar em `validateOwnership` de research/ferramentas/propriedade.js com ZERO erros e ZERO avisos, avaliada contra uma raiz de teste no scratchpad que contenha o arquivo extraido no caminho relativo declarado pela propria linha — zero aviso e exigido de proposito: em fase `legado` a divergencia de hash so vira aviso, e sem essa exigencia o portao passaria com hash errado, que e o oposto do que esta tarefa existe para garantir; (3) o censo nao devolver, para CADA citacao de arquivo encontrada em linha de claim com status sustentado, os tres campos {claim, caminho citado, veredito}, com veredito em {presente, ausente_recuperavel_do_git, ausente_irrecuperavel} e, em cada `ausente_recuperavel_do_git`, o commit e o caminho de recuperacao nomeados; (4) o censo nao reencontrar `auditoria_r_crivo.cpp` sob `C-043` classificado `ausente_recuperavel_do_git` — o caso que originou a tarefa e o CONTROLE POSITIVO do instrumento, e um censo que nao alcanca o proprio caso ja conhecido esta medindo outra coisa; (5) a entrega introduzir erro ou aviso novo em `node research/ferramentas/validar.js` alem da base de 1 erro (research/evidencias/brain/C-020/evidencia.md, OP-636, outro ator) e 2 avisos, com a base medida pelo proprio executor no inicio e no fim da execucao (ha outras sessoes escrevendo em paralelo: so conta erro atribuivel a esta entrega).
criado_em: 2026-09-08T00:34:03.264Z
atualizado_em: 2026-09-08T13:35:41.742Z
---

# T-173 — OP-669: preparar restauracao de auditoria_r_crivo.cpp e censar citacoes de arquivo ausente em claims sustentados do REGISTRY

## Objetivo

Produzir, sem escrever em area governada, (a) o dossie de restauracao de auditoria_r_crivo.cpp para fontes-legadas/ com a linha de manifesto que passe no portao de propriedade.js, e (b) o censo das citacoes de arquivo nas 72 linhas de claim com status sustentado de fontes-legadas/brain/REGISTRY.md, separando presente, ausente_recuperavel_do_git e ausente_irrecuperavel.

## Instrucoes

Oportunidade de origem: research/oportunidades/OP-669-c-043-esta-com-status-sustentado-em-fontes-legadas-brain-reg.md (OP-669), triada por agente-3 (planejador) em 2026-09-07 com escopo AMPLIADO pelo dono: alem do caso de C-043, varrer o REGISTRY inteiro.

== POR QUE VALE, MEDIDO PELO PLANEJADOR EM 2026-09-07 21:26:45 (saida de `date` no mesmo comando) ==

`sed -n '166p' fontes-legadas/brain/REGISTRY.md` devolve C-043 com status sustentado e evidencia `auditoria_r_crivo.cpp`, descrita ali como execucao ('compilar e executar e o comando').

`find . -name "*auditoria_r_crivo*" -not -path "./.git/*" -not -path "./.claude/*"` devolve VAZIO com EXIT=0.

`git show 329f324e~1:legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/auditoria_r_crivo.cpp` devolve 118 linhas, sha256 62982adba0b576716a982bee822f85d9e531a7d89ca323e7bd103b12f5050968 — e essa versao ja traz o conserto de RC-C-043 de 2026-08-21.

ACHADO MAIOR QUE O ARQUIVO: `git show 329f324e:fontes-legadas/brain/REGISTRY.md | grep -c auditoria_r_crivo` devolve 1 — o REGISTRY ja citava o .cpp NO PROPRIO COMMIT QUE O APAGOU; e `grep -rn auditoria_r_crivo research/migracao/` devolve vazio (EXIT=1) — ele nunca esteve no manifesto de origens declaradas. A mensagem de 329f324e publica o placar 'citacoes que viram ponteiro vazio: 1 (um .exe)'. ESTA CITACAO NAO FOI CONTADA. Logo o defeito nao e um arquivo azarado: e furo no metodo da checagem de citacoes daquele commit.

SONDAGEM GROSSEIRA do planejador (2026-09-07 21:30:25, `grep` + `find` por basename, NAO e a entrega e NAO substitui o censo): das 51 citacoes distintas de arquivo de codigo em linhas de claim sustentadas, 47 nao casaram nenhum arquivo na arvore e 4 casaram. Trate esses numeros como indicio de que a varredura NAO e vazia, nao como resultado: a sondagem casou por basename, nao atribuiu por claim, nao separou recuperavel de irrecuperavel e nao usou a ferramenta sancionada.

== ENTREGA 1 — DOSSIE DE RESTAURACAO (nao aplique nada) ==

Grave em `outbox/restauracao-auditoria-r-crivo/`: (a) `auditoria_r_crivo.cpp`, o conteudo extraido do git, byte a byte, com o sha256 conferido; (b) `pedido.md` declarando o caminho de destino proposto dentro de `fontes-legadas/`, a LINHA DE MANIFESTO COMPLETA pronta para colar em research/migracao/propriedade.md (colunas: Entidade | Origem atual | Destino | Fase | Origem legada | Hash legado | Atualizado em), a saida literal do portao, e quem tem de aplicar.

COMO O PORTAO FUNCIONA, ja lido pelo planejador em research/ferramentas/propriedade.js: `origem_legada` e `hash_legado` sao declarados juntos ou nenhum; a `origem_legada` tem de EXISTIR no disco e bater o sha256; `origem_atual` so pode ser `obsidian` ou `research`, e so a fase `migrada` admite `research`; `destino` e OBRIGATORIO e tem de existir em toda fase que nao seja `legado`. Nao ha destino para um .cpp, entao a unica fase que fecha e `legado` com `origem_atual: obsidian` — e e exatamente por isso que o criterio de morte exige ZERO AVISO: em `legado` a divergencia de hash e rebaixada a aviso, e so a exigencia de zero aviso torna o hash vinculante.

Confira TAMBEM, contra o manifesto real, que o nome de entidade escolhido nao colide: `ownershipByEntity(parseOwnershipFile('research/migracao/propriedade.md'))` nao pode ja conter esse nome. Entidade duplicada e erro do portao.

Rode o portao assim: monte uma raiz de teste no scratchpad contendo SOMENTE o arquivo extraido no caminho relativo que a linha declara, monte um manifesto de teste com o cabecalho e a linha proposta, e chame `validateOwnership(manifesto, raizDeTeste, { warnings: [] })`. Reporte a saida literal e o array de avisos. NAO monte a raiz de teste dentro do repositorio.

== ENTREGA 2 — CENSO DAS CITACOES ==

Grave em `outbox/censo-citacoes-registry/` um `censo.md` e um `censo.csv`. Universo: as linhas de claim de fontes-legadas/brain/REGISTRY.md com status sustentado (o planejador contou 80 linhas de claim, 72 sustentadas, em 2026-09-07 21:30:13). Para cada citacao de arquivo nessas linhas, devolva {claim, caminho citado, veredito}.

OS TRES VEREDITOS SAO DISTINTOS E O CONSERTO DE CADA UM E OUTRO: `presente` (o arquivo esta na arvore hoje); `ausente_recuperavel_do_git` (nao esta na arvore, mas `git log --all --diff-filter=D` ou equivalente o encontra, e a entrega NOMEIA o commit e o caminho de recuperacao); `ausente_irrecuperavel` (nao esta na arvore e o git nao o tem — inclui o que saiu como binario nao rastreado). Nao colapse os dois ultimos: o primeiro se conserta por arqueologia, o segundo nao se conserta.

Declare no censo, com numero e comando, quantas citacoes o commit 329f324e contou como ponteiro vazio (a mensagem dele diz 1) e quantas o seu censo encontra. A diferenca e o tamanho do furo, e e o resultado que justifica a segunda metade desta tarefa.

== FERRAMENTA DE BUSCA — OBRIGATORIA ==

A varredura usa `node research/ferramentas/busca-literal.js`. NAO existe binario `rg` nesta maquina (so uma funcao de shell interativo), e `grep -i -F` juntos ABORTAM CALADOS com tres assinaturas diferentes (OP-598/OP-599/T-150). Ausencia afirmada por comando que aborta calado e ausencia nao medida.

== O QUE NAO FAZER ==

NAO escreva em `fontes-legadas/`. NAO escreva em `research/migracao/propriedade.md`. NAO escreva em `research/linhagens/`. MEDIDO PELO PLANEJADOR NESTA TRIAGEM: nenhum papel do fluxo escreve nessas tres superficies. O unico ato que toca propriedade.md e `preparar-linhagem.js aplicar --outbox <tarefa>/outbox --ator <revisor-integrador>`, e ele NAO SERVE AQUI: grava sempre `${id}.md`, recusa destino fora de `research/linhagens/` e prepende cabecalho — um .cpp nao passa por ele. Nenhuma ferramenta do repositorio escreve dentro de `fontes-legadas/`. Portanto esta tarefa ENTREGA O PEDIDO E PARA; aplicar e escalada ao dono, nao conserto que voce faz.

NAO mude status de claim. OP-669 nao autoriza rejulgar C-043: restaurar o artefato NAO e reabrir o merito. C-043 continua com o status que tem, e `RC-C-043` achado 3 (`maior`) CONTINUA ABERTO — a exclusao de x = 10^9 decide o sinal e nao foi declarada como criterio previo. Nada nesta tarefa fecha esse achado.

NAO promova claim e NAO classifique: a barra e AGENTS.md secao 2.5 e quem a atravessa e o revisor-integrador.

NAO reverta o encerramento de `OP-018`, que foi encerrada em 2026-09-07 e cujo `.log.md` ja declara que o criterio de morte proprio nao foi remediado. Este contrato nao contesta aquele encerramento.

NAO absorva nem edite `OP-545` (aceita, diretor), `OP-576`, `OP-632`, `RC-T-159-r2` nem `T-161`. `OP-545` e vizinha e NAO cobre: o eixo dela e `parecer fechado -> codigo`, este e `claim vivo -> evidencia`; sub-zelador-2 conferiu linha a linha. Se o seu censo mostrar que as duas medem o mesmo conjunto, REGISTRE o achado na entrega e pare — absorver e ato do diretor.

NAO rode `git commit`, `git add`, `git stash` nem `git checkout`. `git show` e leitura e e o comando certo. NAO escreva em `obsidian/`.

== PAPEL ==

Esta tarefa nasce `agente-cientifico` embora `OP-669` traga `papel_alvo: diretor`, e a troca e deliberada: o ato do diretor (decidir a rota, absorver OP-545, rebaixar status) esta EXPLICITAMENTE FORA DE ESCOPO e, no caso da escrita em `fontes-legadas/`, nao esta disponivel a papel nenhum. O que esta tarefa faz e a MEDICAO E A PREPARACAO que tem de preceder aquela decisao, e isso e trabalho de executor.

Criterio de aceitacao: a entrega declara o que mediu, o que NAO mediu, e o limite do que afirma; todo numero vem de comando proprio com hora; e as duas entregas ficam em `outbox/`, sem tocar superficie canonica.
