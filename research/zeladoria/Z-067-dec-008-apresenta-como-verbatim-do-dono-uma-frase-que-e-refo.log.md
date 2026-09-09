---
id: research.historico.zeladoria-z-067-dec-008-apresenta-como-verbatim-do-dono-uma-frase-que-e-refo
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/zeladoria/Z-067-dec-008-apresenta-como-verbatim-do-dono-uma-frase-que-e-refo.md
criado_em: 2026-09-08
atualizado_em: 2026-09-08
---

# Histórico — Z-067-dec-008-apresenta-como-verbatim-do-dono-uma-frase-que-e-refo.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-08 | sistema | achado de passagem do arquiteto ao consertar DEC-009 apos parecer adversarial, 2026-09-08; DEC-009 nao conserta DEC-008 por ordem expressa | criacao | achado em achado de passagem do arquiteto ao consertar DEC-009 apos parecer adversarial, 2026-09-08; DEC-009 nao conserta DEC-008 por ordem expressa: DEC-008 apresenta como verbatim do dono uma frase que e reformulacao do assistente: o bloco citado nasceu num Write do assistente as 13:28:16.761Z, e o verbatim real e de 13:24:28.503Z | 300fdbc9137d |
| 2 | 2026-09-08 | arquiteto | arquiteto, mesma rodada da criacao | extensao | Corpo preenchido no mesmo turno da criacao. O que esta errado: DEC-008 linha 20 exibe, em bloco de citacao logo apos 'O dono decidiu, em 2026-09-08' e sob a frase 'Esta e a fonte da decisao, e e a unica', um texto que o dono nao escreveu - 'Adotar o piloto delimitado da proposta, e escrever a decisao nas normas.' aparece pela primeira vez num tool_use:Write DO ASSISTENTE as 2026-09-08T13:28:16.761Z, e o verbatim do dono, as 13:24:28.503Z, e 'escreva a decisao do piloto nas normas'. Os dois comandos node sobre o transcript da sessao de DEC-008 estao no corpo e foram conferidos rodando. O defeito e de forma da fonte, nao de conteudo: uma decisao de governanca ancorada em verbatim exibe como verbatim texto que o fluxo produziu - o modo de falha de AGENTS.md 2.5 aplicado a citacao. Menor conserto nomeado: trocar o bloco pelo verbatim de 13:24:28.503Z e mover 'adotar o piloto delimitado da proposta' para prosa como leitura do fluxo, com entrada de correcao no .log.md de DEC-008; nenhum item decidido muda. Avisado no corpo que DEC-008 e de outra sessao, foi decidida hoje e tem T-174 e T-175 em voo, entao a porta pode ser promover e nao resolver. Achado pelo arquiteto ao consertar DEC-009 sob ordem que proibia expressamente consertar DEC-008: registrar era o unico ato disponivel | 0a85b2063495 |
| 3 | 2026-09-08 | zelador | zeladoria.js promover | reclassificacao | promovido por agente-3: o conserto muda o texto de research/governanca/DEC-008-piloto-de-frente-cientifica.md, uma DEC-*: zelador.md 5 proibe ato de zeladoria que mude norma, mesmo correcao de virgula, e DEC-009 4 tornou norma editavel pelo fluxo apenas pelo mesmo rito que qualquer entrega (executor, critico e integrador distintos), que um ato unico de zeladoria nao tem. OP-682 leva o achado medido, o menor conserto ja escrito e o criterio de morte. | dd4951b8ac1b |
