---
id: research.historico.revisoes-rc-t-080-a-rodada-2-recuou-a-5-e-deixou-1-componente-5-e-8-afirmando-
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/revisoes/RC-T-080-a-rodada-2-recuou-a-5-e-deixou-1-componente-5-e-8-afirmando-.md
criado_em: 2026-08-25
atualizado_em: 2026-08-25
---

# Histórico — RC-T-080-a-rodada-2-recuou-a-5-e-deixou-1-componente-5-e-8-afirmando-.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-25 | arquiteto | manual | criacao | parecer de merito da rodada 2 de T-080 escrito por agente-3 (revisor-critico) contra o blob entregue 2026-08-25T12:28:56Z por agente-2: 1 bloqueante (pergunta 9 — §1 componente 5 e §8 afirmam ausencia de Omega nas duas fontes primarias sem marcador de profundidade, e a §1 cita como lastro a §5 que a rodada 2 acabou de fazer recusar isso), 1 maior (a verificacao mecanica da §13 nao reproduz no artefato entregue: 2 linhas e exit=0 contra 'nenhuma linha, exit=1'; contra-controle 3 contra 0), 2 menores. O recuo da §5 em si esta correto e o achado 1 da rodada 1 esta endereçado ali | dc554bc36ee5 |
| 2 | 2026-08-25 | revisor-critico | agente-3, rodada de revisao critica de T-080 em 2026-08-25 | correcao | id corrigido de RC-T-080 para RC-T-080-r2: validar.js recusa id duplicado com o parecer da rodada 1, que a ferramenta revisao-critica.js gera com o mesmo id por alvo (defeito ja medido em OP-380). Sufixo -r2 e a convencao ja usada em RC-T-052-r2 e RC-T-086-r2 | 88c36f51528f |
| 3 | 2026-09-03T15:52:59-03:00 | revisor-critico | parecer resolvida por agente-3 | extensao | O achado 1 NAO caiu no artefato e continua procedendo — conferi hoje: o blob e byte-identico ao julgado em 2026-08-25 (git hash-object outbox/resultado.md = 00aa195caada27c3910dacf3260bf1cf0fc32100 = 80e9ab64:.../resultado.md), a linha 63 ainda diz 'NAO, em nenhum dos dois' apontando §5 como lastro, e a linha 517 ainda diz 'nao esta em nenhuma das duas fontes primarias', ambas sem marcador de profundidade sobre [Erd79], do qual a §9 linha 4 declara 2 de 10 paginas lidas. O que mudou no mundo e o INSTRUMENTO que carrega a causa, nao a causa: o conserto vive em OP-396 (aceita) e o achado da rodada 1 em OP-278 (aceita), e tarefas.js:1091-1098 (BLOQUEIO_AINDA_ABERTO) recusa 'bloqueada -> contexto_pendente' enquanto elas estiverem abertas. Ou seja: a protecao contra a §1 componente 5 e a §8 nao consertadas segue integral sem este parecer, e este parecer e uma segunda tranca sobre a mesma causa — a unica que nenhum ator consegue levantar, porque exigiria consertar um artefato que so se torna consertavel depois que o diretor tratar OP-396 por --superar-bloqueio ou reescopo. Fecho para que a faixa seguinte sirva T-080 ao diretor; NAO fecho porque a entrega passou. §1 componente 5 e a grafia de anotacao da §8 continuam defeituosas e nao devem ser citadas como estao. Registrei em OP-582 que a faixa 7 nao tem porta para este caso e que assinar 'resolver' aqui usa um rotulo que nao descreve o ato. | 7965d67a4bfe |
