---
id: bundle:33574442-2448-4787-a226-46b2d25325f5:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:33574442-2448-4787-a226-46b2d25325f5
---

# Instrucoes

Rodada 3 de T-080. Escopo vinculante: reescopo do diretor no evento 000018 (agente-2, 2026-09-26T00:19:26Z). Motivo integral do evento, citado verbatim:

> Escopo da rodada 3, e so ele: (1) OP-396 — recuar a §1 componente 5 ('NAO, em nenhum dos dois') e a grafia da anotacao da §8 ('nao esta em nenhuma das duas fontes primarias') a profundidade por documento que a §5 ja usa: ausencia de Omega MEDIDA em [Erd73] (corpo integral lido, nao enfraquecer) e NAO MEDIDA no corpo de [Erd79] alem das p. 77 e 80, com marcador ao lado; a coluna 'onde' da §1 nao pode apontar para uma §5 que recusa sustenta-la; (2) OP-397 — a verificacao mecanica da §13 nao pode casar com o proprio texto que a cita: reescrever de modo que o comando reproduza no arquivo final. OP-278 ja foi enderecada pela rodada 2 (§5 recuada, RC da rodada 1 resolvido) e nao pede nova edicao. Sem fonte externa relida, sem experimento, sem alterar medicao, tabela ou sha256. Leitura de [Erd79] p.71-76,78,79 NAO faz parte deste escopo (tarefa propria, se alguem a propuser).

Entrada a editar: `outbox/resultado.md` vivo da tarefa; a copia congelada em `arquivos/research/tarefas/T-080/outbox/resultado.md` e o estado anterior, contra o qual a edicao se compara. O parecer que delimita o conserto e `RC-T-080-a-rodada-2-...` (achado 1 bloqueante, achado 2 maior); `OP-396` e `OP-397` trazem os criterios de morte de cada conserto.

Criterios de aceitacao — medir no arquivo final, nao concordar com esta instrucao:

1. OP-396: depois da edicao, ler as passagens da §1 componente 5 e da grafia da anotacao da §8 no arquivo final e conferir que nenhuma afirma ausencia de Omega sobre [Erd79] sem marcador de profundidade ao lado; conferir tambem, pelo lado oposto, que a afirmacao sobre [Erd73] nao foi enfraquecida.
2. OP-397: qualquer comando de verificacao publicado na entrega tem de ser reexecutado verbatim sobre o arquivo final, e a saida publicada tem de ser a saida dessa reexecucao. Apagar a verificacao nao e conserto (criterio de morte de OP-397).
3. Nenhuma medicao, tabela, sha256, comando ou conclusao das demais secoes muda; se a edicao tocar algo alem das duas passagens de OP-396 e da verificacao de OP-397, declarar e justificar. Os achados 3 e 4 do parecer da rodada 2 (menores) estao fora do escopo vinculante; se o executor os tocar, declara que o fez e por que.
4. O executor nao julga nem resolve parecer; nao promove claim; nao escreve em fontes-legadas/.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

## Equivalencias de caminhos legados

- `legacy/brain/.research/RETRACTIONS.md` -> `fontes-legadas/brain/.research/RETRACTIONS.md` (sha256 `662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d`)
- `legacy/brain/.research/STATE.md` -> `fontes-legadas/brain/.research/STATE.md` (sha256 `1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab`)
- `legacy/brain/REGISTRY.md` -> `fontes-legadas/brain/REGISTRY.md` (sha256 `c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26`)

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
