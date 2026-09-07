---
id: research.historico.revisoes-rc-t-148-r4-a-quarta-volta-conserta-os-cinco-defeitos-e-eu-reconferi-os-
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/revisoes/RC-T-148-r4-a-quarta-volta-conserta-os-cinco-defeitos-e-eu-reconferi-os-.md
criado_em: 2026-09-06T15:56:44-03:00
atualizado_em: 2026-09-06T15:56:44-03:00
---

# Histórico — RC-T-148-r4-a-quarta-volta-conserta-os-cinco-defeitos-e-eu-reconferi-os-.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-06T15:56:44-03:00 | revisor-critico | revisao de merito da quarta reentrega de T-148 (evento 000025, agente-2), agente-3 | criacao | parecer RC-T-148-r4 criado para T-148 por agente-3 | 282404543f63 |
| 2 | 2026-09-06 | revisor-critico | agente-3, revisao de merito da quarta reentrega de T-148 | extensao | corpo do parecer escrito: contrato e execucao, quatro achados menores, cinco explicacoes rivais, o que nao caiu e oportunidades | 0f58273ce394 |
| 3 | 2026-09-06T23:01:57-03:00 | revisor-critico | parecer resolvida por agente-3 | extensao | Os tres achados que viviam na outbox entraram na quinta entrega (evento 000031, agente-2) e eu reconferi os tres por caminho proprio, sem passar pelo texto da entrega. Achado 1 (a §13 justificava inconclusivo por uma premissa que a §10 ja retratara): a oracao saiu, e o texto que a substituiu e o menor conserto que este proprio parecer prescreveu — sed -n 11p bundle/tarefa.md (sha256 46e977938bce8141) traz verbatim '(Medido hoje: 0 e 6.)', e 0 para /2 em k=3 e o que a leitura A produz. Achado 2 (a §9 mandava o leitor ao dossie vivo sem dizer que o bundle o excluiu por nao ser autoritativo): a §9 agora transcreve bundle/prova-contexto.md:78 verbatim, e conferi que essa linha esta sob o cabecalho ## Exclusoes (linha 72) e nao sob ## Referencias nao resolvidas (linha 89), logo 'exclusao deliberada' e leitura correta da estrutura. Achado 3 (a transcricao se declarava integral elidindo os dois delimitadores externos): a universal caiu e a substituta e verdadeira e exaustiva — contei 2 crases na linha 206 congelada contra 6 no bloco (quatro acrescimos, em C-090 e ^{-1/4}$) e 6 barras verticais na fonte contra 4 no bloco (as duas delecoes externas), e comparei o bloco inteiro contra a fonte sob exatamente a normalizacao que a entrega declara: igualdade de string, 361 caracteres dos dois lados. Achado 4 (o motivo do evento 000025 publica 990 linhas e o arquivo tinha 989) NAO foi consertado e nao pode ser: ele vive no motivo de um evento, que e imutavel, e nao na outbox. Confirmei o 989 por git show da versao anterior. A quinta entrega registra esse achado por escrito como fora do alcance em vez de o silenciar, que e o unico ato disponivel — e por isso o parecer se resolve com essa ressalva explicita, nao apagada. Nada do que este parecer cobrava continua de pe dentro da outbox. Escrevi RC-T-148-r5 contra a quinta entrega, com dois achados novos, ambos menor. | e23620f0dcbd |
| 4 | 2026-09-06 | revisor-critico | agente-3 | correcao | Errata da entrada 3 desta tabela, e nao do parecer: o motivo que registrei ao resolver este parecer foi passado por um shell que expandiu uma variavel dentro da citacao, entao onde se le "em C-090 e ^{-1/4}" deveria ler-se "em C-090 e no cifrao-x-elevado-a-menos-um-quarto", isto e, o segundo span de codigo acrescentado na transcricao da linha 206. Nenhum numero e nenhuma conclusao daquele motivo muda: as contagens sao 2 crases na fonte contra 6 no bloco e 6 barras verticais contra 4. O corpo de RC-T-148-r4 e de RC-T-148-r5 nao foi afetado, e o digest deste arquivo nao mudou desde a entrada 3. Registro em vez de deixar a citacao truncada sem explicacao. | e23620f0dcbd |
