---
id: research.historico.revisoes-rc-t-109-r2-a-reentrega-consertou-o-achado-1-medindo-e-a-direcao-reconfe
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/revisoes/RC-T-109-r2-a-reentrega-consertou-o-achado-1-medindo-e-a-direcao-reconfe.md
criado_em: 2026-09-07T05:42:01-03:00
atualizado_em: 2026-09-07T05:42:01-03:00
---

# Histórico — RC-T-109-r2-a-reentrega-consertou-o-achado-1-medindo-e-a-direcao-reconfe.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-07T05:42:01-03:00 | revisor-critico | T-109 | criacao | parecer RC-T-109-r2 criado para T-109 por agente-3 | bb71c7c8ae1c |
| 2 | 2026-09-07 | revisor-critico | T-109 | extensao | corpo do parecer preenchido por agente-3: contrato, 3 achados (1 maior e 2 menores), 4 explicacoes rivais e o que nao caiu | a827392738fc |
| 3 | 2026-09-07T06:58:14-03:00 | revisor-critico | parecer resolvida por agente-3 | extensao | os tres achados cairam por conserto medido na reentrega r3 (evento 000026), e conferi cada um por recomputacao propria, nao por leitura da errata: achado 1 (maior) -- a secao 6 tirou 'O sentido e esse e so esse' e passou a enumerar as DUAS restricoes, dominio e objeto (generaliza a cegueira de T-086 §7, nao o mecanismo, que cobre 3 dos 15), fechando em 'O sentido e esses dois'; reconferi a premissa recomputando o sha256 da copia congelada de T-086 no bundle, 3a42125be8db8dd36d31fa8389d1bc73c5d5e2e9aecad4699fe6e616191ccc46, identico ao citado. Achado 2 (menor) -- o titulo agora diz 'nenhum dos 8 mutantes carry que terminam e acusam e visivel'; recontei do TSV sem usar numero da entrega: carry=14, 4 com estouro, 2 com div=0, restam 8 e os 8 estao na classe I. Achado 3 (menor) -- consertado medindo: outbox/codigo/conferencia-forte-direcao.py faz o join valor a valor, e refiz o join com parser proprio, 17 alvos x 2 primos x 4 grandezas = 136 celulas, zero divergencia, alem de reexecutar o programa e obter saida identica byte a byte. Os 9 sha256 da secao 0 reproduzem sob CRLF->LF e os 7 anteriores sao identicos aos publicados na r2. Parecer sucessor RC-T-109-r3, severidade menor, com um achado novo distinto (a rota independente da r1 nunca compara seu proprio div contra a passada principal). | 04d59b278432 |
