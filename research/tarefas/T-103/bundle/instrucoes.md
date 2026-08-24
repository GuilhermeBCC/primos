---
id: bundle:2a1663e5-59d6-48f8-8586-0fec5bed9bd1:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
bundle_id: bundle:2a1663e5-59d6-48f8-8586-0fec5bed9bd1
---

# Instrucoes

Origem OP-108 e ordem do dono de resolver os consertos mais faceis. Produzir em outbox resultado.md, proposta-patch.md e teste-regressao.md. O patch minimo deve exigir --ator na rota criar, gravar ator no front matter, documentar a flag no uso e acrescentar regressao que recusa ausencia e confirma round-trip do ator. Nao retroagir pareceres antigos, nao editar legacy/, nao alterar severidade ou semantica dos pareceres.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.
