---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-10-12T14:06:44.943Z
atualizado_em: 2026-10-12T14:06:44.943Z
id: 942d2bb1-fa7c-4d73-9b65-e51b4daa8b36
evento_id: 942d2bb1-fa7c-4d73-9b65-e51b4daa8b36
tarefa_id: T-237
sequencia: 10
tipo_evento: tarefa.transicao
ocorrido_em: 2026-10-12T14:06:44.943Z
hash_anterior: f335e2d64d6205bac4d992d48f5382340d6ad97fcde494980f1d0d593a63f58b
hash: f1686051af7b3cefe18975a4ac07126e3d7fb70c31ef0d0620220dc70fea880e
estado_anterior: em_conformidade
estado_destino: devolvida
motivo: Defeitos formais no texto da norma da outbox (outbox/norma/FONTES-E-ESCRITA.md, copia que sera aplicada; confirmado por grep nas linhas citadas; RC-T-237 MAIOR aberto, nao rebaixavel): (A1) linha 131 diz 'fontes-t225 e a primeira' raiz de copia verbatim/so-no-git, mas fontes-t225 contem scripts/excerto.js, portao/*.json, extratos do projeto e sidecars de cientifico-T231-s1 (ls/find do critico); falta clausula de excecao historica declarando fontes-t225 (e T-080/fontes-externas, A4) com a regra valendo daqui para frente. (A2) linhas 144-156 e resultado.md l.25: OP-889 resolvida por declaracao ('nao existe superficie viva'): abre 2o caminho (nota no corpo do sidecar) sem justificar por que nao usa overlay/relacao da tabela da secao 2; corpo do sidecar nao e validado; o texto dos objetivos fica sem forma editavel para o dono; a afirmacao de ausencia nao nomeia comando/motor/denominador/controle positivo (AGENTS.md 2.10; o controle do critico voltou null). (A3) linhas 85 e 100: secao 7 ambigua, nota em .tex e comentario (entao o item 5 'PDF defasado' nao tem objeto) ou texto compilado (entao integrador escreve no artigo sem texto/aprovacao do dono). Decidir e remover a contradicao. Menores A4-A6 a tratar na mesma reentrega (criterio 'bytes sao evidencia' de A4; secao 9 nivel 2 'por exclusao, nao por mapa' de A5; papel/data antecipados na entrada 4 do .log.md, A6). DECISAO DO COORDENADOR (nao vinculante quanto a redacao, vinculante quanto ao rumo) para A2: o texto dos 6 objetivos ganha superficie viva propria em research/ (ex.: research/objetivos/OBJETIVOS.md + .log.md), inicializada como copia verbatim do brain README secao Objetivos com proveniencia; o corpo e de autoria exclusiva do dono (so ele altera status e texto); agentes so acrescentam notas datadas delimitadas pelo integrador; a nota A1 de T-228 passa a ter lugar ali. A norma diz isso; criar o arquivo e ato de aplicacao do integrador seguinte. Texto substituto, se oferecido, e sugestao nao vinculante. Nada foi aplicado na norma viva.
ator: integrador-T237-s1
outbox_sha256: 6e744cb48b74d3176d071d2666191b0a4c2ccc249da09be5fe14f6ee7335a218
outbox_markdown_sha256: norma%2FFONTES-E-ESCRITA.log.md=ecb599c402c42ca94be7231ff53c5225f26367a8cd4b4368c03aea806fcfd3e4;norma%2FFONTES-E-ESCRITA.md=0eaf8a4dd5a7ec4573a4bdc992a6dcd1d0d764319776ff5b0effc8d205475eab;resultado.md=ffe7bbdadf402dd4514e0499da805091c8bc1669ab8597c1a56f5079b9c0ac0a
outbox_codigo_sha256: aplicar-norma-t237.js=dfa77524308c44f47dc988a6ded294ef3dcadf2f139361ba1ecc523fa5a7c28e;simular-t237.js=a3716564b022f6faed5cd2912a9439e55a72b7908377c38458637b00615095c6
---

# Evento 000010 — tarefa.transicao

## Motivo

Defeitos formais no texto da norma da outbox (outbox/norma/FONTES-E-ESCRITA.md, copia que sera aplicada; confirmado por grep nas linhas citadas; RC-T-237 MAIOR aberto, nao rebaixavel): (A1) linha 131 diz 'fontes-t225 e a primeira' raiz de copia verbatim/so-no-git, mas fontes-t225 contem scripts/excerto.js, portao/*.json, extratos do projeto e sidecars de cientifico-T231-s1 (ls/find do critico); falta clausula de excecao historica declarando fontes-t225 (e T-080/fontes-externas, A4) com a regra valendo daqui para frente. (A2) linhas 144-156 e resultado.md l.25: OP-889 resolvida por declaracao ('nao existe superficie viva'): abre 2o caminho (nota no corpo do sidecar) sem justificar por que nao usa overlay/relacao da tabela da secao 2; corpo do sidecar nao e validado; o texto dos objetivos fica sem forma editavel para o dono; a afirmacao de ausencia nao nomeia comando/motor/denominador/controle positivo (AGENTS.md 2.10; o controle do critico voltou null). (A3) linhas 85 e 100: secao 7 ambigua, nota em .tex e comentario (entao o item 5 'PDF defasado' nao tem objeto) ou texto compilado (entao integrador escreve no artigo sem texto/aprovacao do dono). Decidir e remover a contradicao. Menores A4-A6 a tratar na mesma reentrega (criterio 'bytes sao evidencia' de A4; secao 9 nivel 2 'por exclusao, nao por mapa' de A5; papel/data antecipados na entrada 4 do .log.md, A6). DECISAO DO COORDENADOR (nao vinculante quanto a redacao, vinculante quanto ao rumo) para A2: o texto dos 6 objetivos ganha superficie viva propria em research/ (ex.: research/objetivos/OBJETIVOS.md + .log.md), inicializada como copia verbatim do brain README secao Objetivos com proveniencia; o corpo e de autoria exclusiva do dono (so ele altera status e texto); agentes so acrescentam notas datadas delimitadas pelo integrador; a nota A1 de T-228 passa a ter lugar ali. A norma diz isso; criar o arquivo e ato de aplicacao do integrador seguinte. Texto substituto, se oferecido, e sugestao nao vinculante. Nada foi aplicado na norma viva.
