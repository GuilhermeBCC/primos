---
id: T-208
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-208
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: plataforma
prioridade: 1
criterio_de_morte: falha se, numa fixture com a copia corrigida, a visita de em_revisao aberta por `despertar --reservar` de um ator X ficar sem pasta de lease de veredito com owner X, ou se um ator Y que desperte com --reservar durante essa visita receber ordem de merito dela ou conseguir fecha-la; ou se algum teste de research/testes/ que passa com despertar.js vivo falhar com a copia.
criado_em: 2026-09-25T06:54:07.366Z
atualizado_em: 2026-09-25T07:04:54.335Z
---

# T-208 — a lease de veredito de em_revisao nasce com quem desperta depois, e nao com quem abre a visita por resultado_entregue -> em_revisao (OP-624, OP-777)

## Objetivo

Depois do conserto, a visita de em_revisao aberta por um ator X via `despertar --reservar` (aresta resultado_entregue -> em_revisao) sai com lease de veredito em nome de X e o token na ordem, e um ator Y que desperte durante essa visita nao recebe ordem de merito dela nem consegue fecha-la.

## Instrucoes

Oportunidade de origem: research/oportunidades/OP-624-*.md (canonica; secao "Evidencia nova" de 2026-09-25 traz a tabela T-196/T-197/T-200/T-201 com os comandos), absorvendo OP-685 e OP-777 (ambas recusadas como duplicatas). Causa por LEITURA do planejador, nao medicao: research/ferramentas/despertar.js:1752 so cunha a lease de veredito quando ordem.estado_atual ja esta em ESTADOS_DE_VEREDITO; a transicao que abre em_revisao (despertar.js:1792, transitionTask com proximo_estado) nao cunha nenhuma, e quem desperta depois recebe a lease. Reproduza em fixture ANTES de consertar.

Entradas: research/ferramentas/despertar.js (bloco --reservar, 1740-1800), research/ferramentas/tarefas.js (diretorioLeaseVeredito, exigirLeaseVereditoAtiva), research/governanca/DESPERTAR.md secao 2 (linhas 92-102, que descrevem onde a lease nasce), testes de despertar em research/testes/.

Saidas na outbox: (1) copia corrigida de despertar.js; (2) texto proposto para DESPERTAR.md secao 2, se o contrato da ordem mudar; (3) teste de fixture com o PAR ASSIMETRICO de OP-685: X entra por resultado_entregue -> em_revisao via --reservar; Y desperta com --reservar durante a visita; antes do conserto a lease fica com Y (ou X fica sem lease) e, depois, a pasta lease/veredito/em_revisao-<visita> tem owner X, Y nao recebe ordem de merito daquela visita, e X fecha com o token da propria ordem; (4) medicao, sobre todo research/tarefas/*/eventos, da duracao de cada visita de em_revisao (evento que abre -> evento que fecha): quantas excedem VEREDITO_TTL_MS, com o comando. Menor conserto: depois que transitionTask devolve estado em ESTADOS_DE_VEREDITO, adquirir a lease de veredito da visita nova em nome do ator e por o token em ordem.lease_veredito_token. Declare se a abertura manual (tarefas.js transition sem despertar) fica coberta ou nao.

Quorum de nivel 3: NAO se aplica a despertar.js — ele nao esta em ARQUIVOS_N3 (research/ferramentas/catraca-normativa.js:64-71) nem carrega ancora (grep -a -o 'arquivo: "[^"]*"' catraca-normativa.js | sort | uniq -c nao o lista). tarefas.js CARREGA 2 ancoras e entra em ARQUIVOS_ANCORADOS, que e a lista que arquivosNivel3Tocados confere (tarefas.js:821): se o conserto precisar tocar tarefas.js, declare, e saiba que a transicao de fechamento cobrara quorum de nivel 3.

NAO fazer: nao mudar VEREDITO_TTL_MS (a medicao do item 4 vai para oportunidade nova se mostrar visita maior que o TTL); nao mexer na claim lease, na lease de rodada nem na regra de uma rodada, uma ordem (Z-063); nao remover a excecao de escalada_esgotamento (OP-552); nao instalar no arquivo vivo (a entrega e copia na outbox); nao tratar a contagem de piloto.jsonl (OP-781/OP-782). NAO promover claim, nao classificar, nao escrever em legacy/ nem em fontes-legadas/ (a barra e AGENTS.md secao 2.5 e quem a atravessa e o revisor-integrador).

Criterio de aceitacao: a entrega declara o que mediu (com comando e saida), o que nao mediu, e o limite do que afirma; o teste do item 3 falha contra despertar.js vivo e passa contra a copia; npm test e npm run research:preflight rodados depois da mudanca, com a saida registrada.
