---
id: bundle:f9648acf-fe5c-4280-8903-66a884e922c6:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
bundle_id: bundle:f9648acf-fe5c-4280-8903-66a884e922c6
---

# Instrucoes

Origem OP-108 e ordem do dono de resolver os consertos mais faceis. Produzir em outbox resultado.md, proposta-patch.md e teste-regressao.md. O patch minimo deve exigir --ator na rota criar, gravar ator no front matter, documentar a flag no uso e acrescentar regressao que recusa ausencia e confirma round-trip do ator. Nao retroagir pareceres antigos, nao editar legacy/, nao alterar severidade ou semantica dos pareceres.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

Leia integralmente os tres artefatos congelados que delimitam o conserto: `OP-108`,
`revisao-critica.js` e `operacao.test.js`, alem do papel e dos contratos normativos ja
incluidos no nucleo do bundle. Primeiro confirme por comando que `varrerPareceres` expoe
`meta.ator`; essa e a condicao pre-registrada que impede ampliar a tarefa para roteamento.

Produza exatamente `resultado.md`, `proposta-patch.md` e `teste-regressao.md`. O primeiro
registra os comandos e separa o defeito atual da medicao historica de OP-108. O segundo
propoe, sem aplicar, somente as mudancas localizadas em `revisao-critica.js`: exigir
`--ator` na rota `criar`, persistir o valor no front matter e documentar a flag no uso. O
terceiro propoe a regressao localizada em `operacao.test.js`, cobrindo (a) recusa quando o
ator falta e (b) round-trip exato do ator informado pelo parser existente. Nao migre
pareceres antigos, nao altere schema, severidade, estados, roteamento ou outro papel.

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.
