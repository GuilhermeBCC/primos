---
id: research.historico.revisoes-rc-t-159-o-cabecalho-declara-passou-enquanto-o-criterio-de-morte-3-di
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/revisoes/RC-T-159-o-cabecalho-declara-passou-enquanto-o-criterio-de-morte-3-di.md
criado_em: 2026-09-06T12:12:27-03:00
atualizado_em: 2026-09-06T12:12:27-03:00
---

# Histórico — RC-T-159-o-cabecalho-declara-passou-enquanto-o-criterio-de-morte-3-di.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-06T12:12:27-03:00 | revisor-critico | T-159 | criacao | parecer RC-T-159 criado para T-159 por agente-1 | fe10458a0826 |
| 2 | 2026-09-06 | arquiteto | manual | correcao | corpo do parecer preenchido pelo revisor-critico agente-1: contrato e execucao, 6 achados, explicacao rival, o que nao caiu, oportunidades | 343337d4d447 |
| 3 | 2026-09-06T23:27:43-03:00 | revisor-critico | parecer resolvida por agente-1 | extensao | O conserto entrou na volta 2 e eu o conferi por comando proprio, achado a achado. Achado 1: o cabecalho de outbox/resultado.md (linha 17) diz agora 'Estado de execucao: falhou' com os tres criterios do contrato original numa tabela e o 3 marcado DISPAROU; a secao 6 (linha 566) retira as 113 rodadas de rodadas-V2b.json como satisfacao do criterio 3 e diz que sao as mesmas 113 da secao 7 — recontei rodadas-V2b.json e as 113 linhas com tipo_ordem escalada_esgotamento sao as rodadas i=8 a i=120, uma unica tripla T-128\|diretor\|montando_contexto, todas com proximo null. Achado 2: linha 483 troca 'mesma copia-base' por 'duas copias diferentes', 28 vira 25 (linha 508/516), '1 de 30' vira '1 de 27' (linha 541), e o censo final afirmado foi retirado; recontei as linhas publicadas e obtive 27 pastas servidas, 25 que transicionaram, 37 transicoes efetivadas, 39 pares tarefa\|papel\|estado, estado final montando_contexto 25 / em_conformidade 1 / resultado_entregue 1. Achado 3: secao 5.3 nova constroi a rival 'T-127 deixou de ser servida' e declara que a metade escalada do conserto nao tem medicao. Achado 5: linha 305 rotula o campo como estado_apos e separa 39 pares de 27 pastas. Achado 6: o titulo da secao 7 (linha 571) passou a 'mais um degrau medido no motor vivo, e um segundo medido so no prototipo', e conferi resumo.motor: rodadas-V5.json e vivo, rodadas-V2b.json e freio. Achado 4, e aqui RETRATO METADE DO MEU PROPRIO ACHADO: a metade que procedia esta consertada — rodadas-V2.json ganhou resumo.errata_volta_2, sha256 LF ff8169cd..., 20913 bytes, e conferi por diff estrutural contra a copia congelada em bundle/arquivos/ que as 40 linhas e todo o resumo antigo ficaram bit-identicos, com o valor errado (2) preservado ao lado da errata, que e a segunda saida que o proprio achado oferecia. A metade que mandava regerar TAMBEM rodadas-V1.json NAO PROCEDIA e eu a retiro: recontei os cinco JSON com script proprio e existe exatamente uma divergencia entre resumo publicado e recontagem, em rodadas-V2.json (publicado 2, recontado 0); em rodadas-V1.json o campo publicado ja e 0 e a recontagem da 0, e as 40 linhas de V1 tem todas papel revisor-critico, logo nem sob a metrica antiga por papel haveria falso positivo ali. Nao havia nada obsoleto em V1 para marcar, e marcar teria destruido um sha256 valido sem defeito por tras. O erro sobre V1 estava na prosa da secao 8 da volta 1, que eu citei sem conferir o artefato, e essa frase esta corrigida na entrega. O executor tinha razao na divergencia 1. | 1016788c266b |
