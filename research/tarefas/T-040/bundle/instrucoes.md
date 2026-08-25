---
id: bundle:ceb5e9eb-c735-4984-bf39-84b328deb8c8:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
bundle_id: bundle:ceb5e9eb-c735-4984-bf39-84b328deb8c8
---

# Instrucoes

Origem do reescopo: decisao do arquiteto de 2026-08-19 sobre OP-111 (papel_alvo diretor), fechando o bloqueio registrado no evento 000012 de T-040.

AS TRES EDICOES, verbatim da secao 'Menor conserto' de RC-T-040:

1. `outbox/resultado.md` secao 3 e `outbox/auditoria-fidelidade-stv-s4.md` secao 4 — retirar a afirmacao de que o risco `R-13` esta concentrado nos 3 `talvez` (hoje em `auditoria-fidelidade-stv-s4.md:103`, refutada por OP-102) e por a medicao no lugar;
2. `outbox/resultado.md` secao 6 — reportar 707.357 B / 71%, que e o numero do evento 000004 e de `bundle/prova-contexto.md:133`, e nomear que 512.049 B e a soma das copias congeladas (hoje `resultado.md:115` publica 512.049 B / 51% como se fosse o total);
3. `outbox/resultado.md` secao 5 — 'tres' vira 'quatro', com `OP-094` e a exposicao medida de 2/65.

O QUE NAO FAZER: nao remedir nada, nao rodar script nenhum, nao reabrir a migracao do lote s4, nao tocar nos arquivos migrados, nao alterar a severidade nem o estado de RC-T-040 (isso e do critico), nao promover nem retratar claim, e nao escrever em obsidian/. Se a releitura mostrar que alguma das tres edicoes ja esta aplicada, registre isso e nao invente edicao nova.

CRITERIO DE ACEITACAO: a entrega mostra, para cada uma das tres, o texto antes e o texto depois, e declara explicitamente que nenhuma medicao foi refeita.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.
