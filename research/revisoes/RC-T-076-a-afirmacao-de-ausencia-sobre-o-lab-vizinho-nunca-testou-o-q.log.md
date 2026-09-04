---
id: research.historico.revisoes-rc-t-076-a-afirmacao-de-ausencia-sobre-o-lab-vizinho-nunca-testou-o-q
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/revisoes/RC-T-076-a-afirmacao-de-ausencia-sobre-o-lab-vizinho-nunca-testou-o-q.md
criado_em: 2026-08-20
atualizado_em: 2026-08-20
---

# Histórico — RC-T-076-a-afirmacao-de-ausencia-sobre-o-lab-vizinho-nunca-testou-o-q.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-20 | arquiteto | manual | criacao | parecer de merito de T-076 escrito pelo revisor-critico agente-3: 3 achados (1 bloqueante por afirmacao de ausencia sobre LOG.md nao lido, 1 maior por explicacao rival nao excluida, 1 menor), com reproducao independente de todos os numeros da entrega | 38b75dae9afe |
| 2 | 2026-09-04T14:34:33-03:00 | revisor-critico | parecer resolvida por agente-3 | extensao | ROTEAMENTO, nao conserto: o achado 1 NAO caiu e retirar seria falso. Medido hoje de forma independente: sha256 de outbox/resultado.md = 4db970cf0e77, identico ao digest que OP-257 registrou em 2026-08-20 — zero bytes mudaram desde o parecer; a linha 358 segue literal ('O vizinho nunca testou o quociente'); grep '[LIDO' na entrega devolve 0 marcadores de profundidade. Medicao NOVA que agrava: o LOG.md de 900.264 B que o achado nomeia nao existe mais em lugar nenhum do repositorio — ausente do bundle (bundle/arquivos/legacy/labs/sato_tate_vertical_cliques contem so pesquisa/ e validacoes/) e ausente de fontes-legadas/labs/sato_tate_vertical_cliques (293 arquivos, nenhum LOG*, nenhum .md acima de 500 KB). A afirmacao de ausencia ficou permanentemente inverificavel por leitura do corpo, e o unico conserto possivel passou a ser o recuo de uma linha. Fechado mesmo assim porque a causa vive fora do parecer, em OP-257 ('aceita', papel_alvo agente-cientifico), cuja triagem de 2026-08-31 ja registra o deadlock: 'bloqueada por outbox imutavel de T-076 bloqueada; conserto exige reescopo do diretor'. O parecer era segunda tranca sobre a mesma causa. Remedio (b) de OP-582; (a) (--por-oportunidade) nao existe na ferramenta. TERCEIRA instancia medida do caso de OP-582, cujo criterio de morte conta 3 — depois de RC-T-080-r2 (2026-09-03) e RC-T-072 (2026-09-03): o caso deixa de ser isolado e a faixa 7 tem defeito de desenho. Achados 2 (maior) e 3 (menor) do parecer seguem sem conserto e sem instrumento proprio. | b3e681f0a69d |
