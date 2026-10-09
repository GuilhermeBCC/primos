---
id: bundle:7f36c491-1ecc-4b09-80cf-b54ab2a7572b:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:7f36c491-1ecc-4b09-80cf-b54ab2a7572b
---

# Instrucoes

Rodada 4 de T-080. Escopo vinculante: reescopo do diretor no evento 000026 (agente-5, 2026-10-08T23:49:56Z, transicao bloqueada -> contexto_pendente). Motivo integral do evento, citado verbatim:

> reescopo do diretor: a causa OP-797 (aceita) e as anteriores OP-278 e OP-396 (aceitas) tem o mesmo caminho declarado nas proprias decisoes — conserto de texto na outbox de T-080 pela proxima reivindicacao, nao tarefa nova; manter bloqueada reencontra a mesma parede sem dono. Escopo da proxima rodada, fechado: (1) as quatro passagens de outbox/resultado.md nomeadas por RC-T-080-r3 e OP-797 (linhas 70-71, 397, 404-405, 526) passam a escopar a negacao da ponte omega->Omega a Erdos/Xylouris ao que foi lido, com marcador de profundidade na mesma frase, sem enfraquecer a ausencia medida em [Erd73] (corpo integral lido); (2) a receita de verificacao da §14 troca a busca pela grafia do achado anterior pela de proposicao, com o tr que junta linhas descrito no criterio de morte de OP-797; (3) reconferir que os consertos de OP-278 (§5 recuada a profundidade de leitura) e OP-396 (celula do componente 5 e grafia da §8), que RC-T-080-r3 julgou corretos no artefato, seguem de pe. Opcional, menor: marcador na celula do componente 2 (achado 2 de RC-T-080-r3). Fora de escopo: fonte externa nova, experimento, promocao de claim. Criterio de morte da tarefa inalterado.

Entrada a editar: `outbox/resultado.md` vivo da tarefa (787 linhas em 2026-10-08, `wc -l`). A copia congelada em `arquivos/research/tarefas/T-080/outbox/resultado.md` e o estado anterior, contra o qual a edicao se compara. O parecer que delimita o conserto e `RC-T-080-r3` (achado 1 bloqueante; achado 2 menor, opcional; achado 3 menor, so registro). `OP-797` traz o criterio de morte do conserto e o apoio mecanico com `tr`. `OP-278`, `RC-T-080` rodada 1, `OP-396` e `RC-T-080` rodada 2 entram para a reconferencia do item (3); `OP-397` entra porque a verificacao da §13 que ela consertou nao pode regredir.

Criterios de aceitacao — medir no arquivo final, nao concordar com esta instrucao:

1. Item (1): ler no arquivo final cada uma das quatro passagens nomeadas (as linhas 70-71, 397, 404-405 e 526 sao as do arquivo congelado; no final podem ter se deslocado) e conferir, frase a frase, se alguma ainda nega a passagem omega -> Omega a Erdos ou a Xylouris sem marcador de profundidade ou escopo "nas paginas lidas" na mesma frase. Conferir tambem, pelo lado oposto, que a ausencia medida em [Erd73] (corpo integral lido) nao foi enfraquecida.
2. Item (2): a receita de verificacao publicada (§14 ou onde estiver) tem de buscar a proposicao, com o `tr` que junta linhas, e tem de ser reexecutada verbatim sobre o arquivo final; a saida publicada e a dessa reexecucao. Publicar tambem um controle positivo: a mesma receita sobre a copia congelada tem de reencontrar as quatro passagens (inclusive a de 70-71, que quebra linha). Se o controle nao reencontrar alguma, o zero no final nao vale e isso se declara. Apagar a verificacao nao e conserto.
3. Item (3): reexecutar, no arquivo final, as verificacoes de OP-278 (§5 recuada a profundidade de leitura), de OP-396 (celula do componente 5 e grafia da §8) e de OP-397 (verificacao da §13 reproduzivel), e publicar o resultado de cada uma; se alguma regredir, declarar.
4. Nenhuma medicao, tabela, sha256 ou conclusao das demais secoes muda. Se a edicao tocar algo alem das passagens dos itens (1) e (2) e do opcional (achado 2 de RC-T-080-r3), declarar e justificar; publicar o `diff` copia congelada x final em hunks.
5. O executor nao julga nem resolve parecer; nao promove claim; nao escreve em fontes-legadas/; nao rele fonte externa.

Portao de precedencia (§0.2 do papel): nao aplicavel — a rodada e conserto de redacao sobre entrega existente e nao afirma novidade; nenhuma busca de ausencia foi feita na montagem.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

## Equivalencias de caminhos legados

- `legacy/brain/.research/RETRACTIONS.md` -> `fontes-legadas/brain/.research/RETRACTIONS.md` (sha256 `662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d`)
- `legacy/brain/.research/STATE.md` -> `fontes-legadas/brain/.research/STATE.md` (sha256 `1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab`)
- `legacy/brain/REGISTRY.md` -> `fontes-legadas/brain/REGISTRY.md` (sha256 `c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26`)

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
