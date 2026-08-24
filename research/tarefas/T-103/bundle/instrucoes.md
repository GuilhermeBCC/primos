---
id: bundle:ecd1c4c2-aba7-4fdf-a83c-e6d34c8caacf:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
bundle_id: bundle:ecd1c4c2-aba7-4fdf-a83c-e6d34c8caacf
---

# Instrucoes

Esta rodada e exclusivamente o conserto editorial delimitado por `OP-357` e
`RC-T-103`. Leia integralmente as fontes congeladas e preserve a outbox viva ja existente:
edite somente `resultado.md`, `proposta-patch.md` e `teste-regressao.md`, sem apagar o
trabalho anterior.

O menor conserto e acrescentar a proposta que rejeita tanto ator ausente ou vazio quanto a
sentinela textual `"true"` produzida pelo parser quando `--ator` aparece sem valor. Acrescente
a regressao CLI correspondente: `criar ... --ator` sem argumento deve terminar com codigo
diferente de zero e sem criar parecer. Preserve o teste direto de ausencia e o round-trip
exato de um ator valido.

Nao aplique o patch em `research/ferramentas/revisao-critica.js` nem edite
`research/testes/operacao.test.js`: ambos sao alvos congelados para a proposta. Nao execute
pesquisa, nao migre nem reescreva parecer preexistente, nao altere schema, severidade,
estados, roteamento ou semantica fora da validacao de identidade. Nao escreva em `legacy/`,
na fila ou fora da outbox.

Use somente o bundle. Se faltar contexto, devolva a tarefa com o ponto-alvo; nao procure por
conta propria.

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.
