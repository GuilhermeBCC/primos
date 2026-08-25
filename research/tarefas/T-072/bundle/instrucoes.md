---
id: bundle:9aff507f-8a98-4f6a-9d58-eee6375e1024:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
bundle_id: bundle:9aff507f-8a98-4f6a-9d58-eee6375e1024
---

# Instrucoes

Esta montagem executa o reescopo do diretor sobre `OP-371`; ela nao reabre o experimento original.

1. Use apenas este bundle e os dois alvos vivos explicitamente autorizados abaixo. Nao use rede, nao procure fonte adicional e nao refaca medicao.
2. Em `research/tarefas/T-072/outbox/resultado.md`, cuja versao viva tinha sha256 `3b992aa872543aefd6188039e9d8ae84cb52821b8b290c5d32a62ad564a3081f` na montagem, retire da secao 4 a propriedade 2 de complementaridade e reescreva a secao 8 para classificar o unico disparo fora da amostra como lote de destravamento, nao como taxa.
3. Em `research/ferramentas/retrospectiva.js`, e somente nesse fonte externo a outbox, baixe `gargalo-espera-recente` para severidade `baixa` e remova-o de `EMITEM`, preservando o registro impresso. O fonte congelado neste bundle e o estado de partida e tinha sha256 `f565a7a6c8c75d22cfbf60e05e491e4a977c09c4fa79d906f5bea5740418e4ed`.
4. Antes de editar cada alvo vivo, confira o sha256. Se divergir do valor acima, nao sobrescreva: devolva a tarefa informando a divergencia.
5. Nao altere janela, limiar, valores, estatistica ou codigo de medicao. Nao rode experimento. Os achados nao bloqueantes do parecer recebem somente ressalvas textuais que nao exijam nova medicao.
6. Registre em `outbox/resultado.md` o antes/depois, os comandos de verificacao e a declaracao explicita de que nenhuma medicao foi refeita.
7. Nao escreva em `legacy/`, nao promova claim, nao altere parecer ou oportunidade e nao integre a propria entrega.

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.
