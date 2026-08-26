---
id: bundle:87917665-f556-436e-ac4e-c1a0eb1e3fa5:prova-contexto
tipo_documento: avaliacao.auditoria
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:87917665-f556-436e-ac4e-c1a0eb1e3fa5
tarefa_sha256: 62db07280bc386537bfd2517cacecd63041ae5ecf1d8157f647b2ec9382ef5d7
tarefa_contrato_sha256: 04ced78bc57040827cc863854ee09c286d1dbc70dc5b6a224864586109736cc0
manifesto_propriedade_sha256: cb3b4fc9c5a5dd1465aa53712e209b99f72bc20efa561ee3eb6ef45dbe49f27d
contexto_sha256: 0ff0a788b9820b1bd3ebb89a0e1cdb10615747d4dc6bc039be43171ae290a191
---

# Prova de contexto

## Fontes incorporadas

| entidade | path | origin | sha256 | bytes |
|---|---|---|---|---|
| RES-T-107 | research/tarefas/T-107/outbox/resultado.md | research | 07a541baa778c26c5b17b2530344b72442d6a710fe509bc2c92021c8b7c1f4c0 | 32650 |
| RC-T-107 | research/revisoes/RC-T-107-a-diferenca-de-ordenacao-da-grade-primaria-vem-inteira-do-re.md | research | ef6d7d246fc7de16a4260b3c50406e68ec2a4976f8f6c8cac401c9a44b32e50b | 17283 |
| PROP-T-107 | research/tarefas/T-107/outbox/propostas.md | research | 76acc6cc8d572f108624fe5682f89c240591dd3f7d4ec98b0271332e7f228cc1 | 12403 |
| RES-T-106 | research/tarefas/T-106/outbox/resultado.md | research | 02f813fc798fdf8a33f3b8a51dc5d2760723a8426db752aec40199c2874f1d30 | 27801 |
| RC-T-106 | research/revisoes/RC-T-106-o-veredito-falha-por-falta-de-dado-e-negado-pela-propria-ent.md | research | ba799723c655f8656dc1ed2dab68b97647c8f595c676adf03d3e2cce172cdde4 | 18700 |
| RES-T-072 | research/tarefas/T-072/outbox/resultado.md | research | 3b992aa872543aefd6188039e9d8ae84cb52821b8b290c5d32a62ad564a3081f | 23228 |
| RC-T-072 | research/revisoes/RC-T-072-os-14-fechamentos-que-acendem-o-alarme-ao-vivo-tem-mediana-0.md | research | bfb7da09fbbb1de04a2635dcb480d6f082b739030121d075dac5cb96edcd7ddf | 18855 |
| RES-T-047 | research/tarefas/T-047/outbox/resultado.md | research | 80399416c8c55347f70d5fd7ced6811af276c1385d3b370ec1f8e5b411921155 | 17016 |
| research.ferramentas.retrospectiva | research/ferramentas/retrospectiva.js | research | 5a7696111a43f2531a65bfa434fe5aa2a24c564095711bae9c216315c068ca90 | 46657 |
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | research | 3e7aa07685b9de1f791253e7af6d38dde40dc666c552691bf5dbb7d77562a403 | 16920 |

## Exclusoes

| caminho | motivo |
|---|---|
| research/tarefas/T-107/outbox/tabelas/ordenacoes.txt e research/tarefas/T-107/outbox/codigo/estatistica.js | irresoluveis pela ferramenta: sem front matter, researchFrameworkSource recusa; e artefatoOutboxConcluida exige concluida, enquanto T-107 esta em_conformidade. Ver "Referencias nao resolvidas" — a tabela vai SUPRIDA por transcricao integral com sha256; o instrumento nao vai suprido, de proposito |
| research/tarefas/T-106/outbox/tabelas/varredura_w.txt e research/tarefas/T-106/outbox/codigo/replay.js | mesma causa, com T-106 bloqueada (OP-445). A parte que T-113 precisa — a coluna cobertura mediana da grade primaria — esta publicada em RES-T-106 secao 4, que ESTA congelada aqui; o resto vai transcrito |
| research/ferramentas/tarefas.js, metadata.js, lease.js, papeis.js, propor.js, revisao-critica.js, labs.js, oportunidades.js | os require relativos de retrospectiva.js. retrospectiva.js entra como LEITURA e nao como programa; fechar a transitividade (OP-394) custaria a cadeia inteira de ferramentas para um arquivo que ninguem vai executar. lease.js e nomeado nas Instrucoes por OP-446 como saida operacional, e usa-lo e ato de fluxo, nao leitura de fonte |
| research/projecoes/ (retrospectivas publicadas) | nenhuma tem coluna media_recente_horas — medido em RES-T-106 e reconferido pelo revisor em RC-T-106, zero ocorrencias em nove arquivos —, entao nao acrescentam nem a grandeza que Q ordena nem o n por W que falta nos oito pontos. Excluidas por redundancia declarada, e nao por esquecimento: foi a omissao SILENCIOSA de projecao que OP-367 mediu contra a montagem de T-072 |
| research/oportunidades/OP-138, OP-143, OP-179, OP-336, OP-367, OP-394, OP-443, OP-445, OP-446, OP-448 | achados de processo, todos resumidos nas Instrucoes com o numero que os sustenta e com o que o executor deve fazer a respeito (que e, em quase todos, nao abrir duplicata). Congelar dez integrais convidaria a reconciliar defeito de fluxo alheio, que nao e esta tarefa |
| research/tarefas/T-112 e research/tarefas/T-105 | tarefas irmas vivas. T-112 nomeia replay.js e estatistica.js e nao toca C2; T-105 nao toca a estatistica de selecao |
| research/tarefas/T-107/bundle/ e research/tarefas/T-106/bundle/ | copias congeladas mais antigas das mesmas fontes. Usar as vivas evita servir dois sha256 do mesmo arquivo no mesmo bundle |
| research/migracao/propriedade.md | nenhuma das dez entidades deste bundle aparece no manifesto de propriedade, conferido por busca literal por RES-T-107, RC-T-107, PROP-T-107, RES-T-106, RC-T-106, RES-T-072, RC-T-072, RES-T-047, retrospectiva e T-113 (zero linhas em 691). Ele e lido para validar a montagem e nao e fonte desta tarefa |
| legacy/ | nenhuma fonte legada e necessaria: o objeto e o criterio de admissibilidade de um parametro de alarme de fluxo, nao corpus. A varredura de precedencia leu REGISTRY.md e RETRACTIONS.md e o resultado esta na secao acima |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
| n(W, t) nos oito pontos para W = 0,5d, 1d, 3d, 5d e 10d | o numerador da cobertura. RES-T-072 secao 5 publica n so para 2d e 7d, e nenhuma outra fonte deste bundle o traz. Logo C2 NAO e diretamente computavel em 5 dos 7 W da grade dos oito pontos. NAO SUPRIDA e nao suprivel sem replay, que esta fora do escopo. O que o bundle da em lugar disso: os dois numeradores publicados, o denominador comum (34/34/41/41/52/64/68/71, conferido entre RES-T-072 secao 5 e RES-T-047 secao 4) e a monotonia de n em W com denominador fixo. As Instrucoes mandam bracketar e reportar os dois casos-limite, e proibem adivinhar |
| cobertura por instante na grade secundaria de 21 instantes | nao publicada em fonte nenhuma. Nao prejudica: a grade secundaria nao esta no criterio de morte, e sem cobertura C2 simplesmente nao se aplica a ela. Reporte-a, se reportar, so como sensibilidade de Q e sem C2 |
| research/tarefas/T-107/outbox/codigo/estatistica.js | o instrumento que gerou ordenacoes.txt. Irresoluvel por OP-448. NAO suprido, e de proposito: RES-T-107 secao 1.3 define Q por formula fechada, e reimplementar da definicao e reproduzir as 21 celulas de ground truth e um controle mais forte que copiar o codigo |
| serie de media_recente_horas em qualquer instante posterior a 25/ago 00:00Z | so existe por replay, e replay nao esta autorizado nesta tarefa. A decisao e tomada sobre as duas grades que o criterio de morte nomeia, ambas historicas e congeladas |
| serie de vazao.paradas filtrada por estado ao longo do tempo | herdada de RES-T-047 secao 5, RES-T-072 secao 12 item 5, RES-T-106 limitacao 4 e RES-T-107 limitacao 2. Continua nao resolvida em todas as montagens desta linhagem, e nao alcanca o objeto de T-113 |

Total de bytes de origem: 300845. Limite: 1000000.
