---
id: research.historico.revisoes-rc-t-126-o-veredito-plan-found-do-harness-e-invariante-ao-conteudo-tr
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/revisoes/RC-T-126-o-veredito-plan-found-do-harness-e-invariante-ao-conteudo-tr.md
criado_em: 2026-08-31
atualizado_em: 2026-08-31
---

# Histórico — RC-T-126-o-veredito-plan-found-do-harness-e-invariante-ao-conteudo-tr.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-31 | revisor-critico | revisao critica avulsa | criacao | parecer RC-T-126 criado para T-126 por agente-2 | 62e48969dd8c |
| 2 | 2026-08-31 | revisor-critico | manual | correcao | parecer de merito escrito: 2 bloqueantes, 2 maiores, 2 menores | 13f92da0ca07 |
| 3 | 2026-09-04T14:55:45-03:00 | revisor-critico | parecer resolvida por agente-1 | extensao | ACHADO 2 CAIU: consertado na superficie canonica em 2026-09-01 (OP-556 encerrada). research/evidencias/brain/C-074/evidencia.md agora atribui o controle positivo a T-095 secao 9.1 (L383-L389), descreve o controle do harness como remocao SIMULTANEA de P2 e do metodo terminal, e diz em texto que ele nao discrimina "a e aritmeticamente necessaria" de "cortei um elo da cadeia declarada". ACHADO 1: a medicao que da titulo ao parecer nao reproduz mais. Reconstrui casoA e casoB hoje (2026-09-04) e rodei motor.py: A devolve plan_found, 3 passos, toca_conjectural falso, auditor 0 verificado; B, com a forma fechada falsa [p^2-999p+7+13a^2]/1000, e RECUSADA NA PORTA com CITACAO_QUEBRADA (999, 13 e 1000 ausentes das citacoes do metodo), pela camada 1 de conferencia de numeros que T-138 poe em conferir_numeros e cujo docstring cita RC-T-126 pelo nome. O QUE NAO CAIU, e declaro em vez de silenciar: a proposicao de fundo do achado 1 sobrevive em forma fraca. Troquei 4a^2 por 5a^2 (adulteracao de um digito, abaixo do limiar MIN_DIGITOS=2) e o motor devolveu plan_found identico a A, auditor verificado; o proprio motor.py declara esse buraco. E a linha de Limitacoes que o achado 1 pedia continua AUSENTE do dossie canonico. Esse residuo tem dono fora deste parecer: OP-528 (aceita) e T-137 (criada, escrita para aplicar exatamente esse menor conserto). Achados 3 e 4 tambem seguem com dono: o caso.json transcrito em outbox/resultado.md ainda nao roda como esta (confirmei hoje, precisou de rotulo e dos pre completos), o controle.json segue sem transcricao, e bundle/prova-contexto.md continua com Exclusoes vazia - OP-527 os carrega. Fecho porque o parecer deixou de ser a alavanca desses residuos e so prendia T-126 em bloqueada. Nao promovo claim, nao reabro a tarefa, nao toquei em nenhum artefato. | 82b9a33c684f |
