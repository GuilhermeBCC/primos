---
id: research.historico.governanca-papeis-zelador
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/governanca/papeis/zelador.md
criado_em: 2026-08-26
atualizado_em: 2026-09-08
---

# Histórico — zelador.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-26 | arquiteto | decisao do dono sobre roteamento de achados, 2026-08-26 | criacao | medido que 238 das 240 oportunidades abertas nunca receberam decisao do planejador, porque a OP era o unico lugar onde um agente podia escrever um achado e virou caderno em vez de pedido de decisao: o papel novo drena a fila de achados cujo conserto toca norma, schema, taxonomia ou texto, e a fila termina toda rodada em zero por construcao, com duas portas de saida e nenhuma terceira | a7be3641f777 |
| 2 | 2026-08-26 | arquiteto | primeiro uso da fila, 2026-08-26 | correcao | usar a fila revelou defeito no desenho: o primeiro item tinha conserto que so pode acontecer no ato da exclusao de legacy, e item que nao fecha na rodada travaria a faixa mais alta da escada para sempre, parando o fluxo inteiro em vez de atrasar uma tarefa; a regra passou a exigir que so entre achado cujo conserto pode ser feito agora | 1bac92588100 |
| 3 | 2026-08-26 | sistema | revisao-adversarial-zeladoria | correcao | os exemplos de promover nao tinham --op, que a ferramenta passou a exigir: o papel dava um comando que falha. Acrescentadas as regras que ganharam lastro em codigo (op obrigatorio, ator e motivo persistidos, so aberta fecha, sob lock) | f2f1518b4697 |
| 4 | 2026-08-26 | sistema | medicao-238-oportunidades | correcao | a tabela de roteamento exigia caminho completo e o corpus cita arquivo pelo nome puro: 65 das 238 oportunidades abertas eram roteadas para a zeladoria por engano, incluindo hecke_ap.js e REGISTRY.md. O padrao passa a ser a oportunidade, e a zeladoria vira recorte declarado | bce95d91a14e |
| 5 | 2026-08-26 | sistema | regra-do-dono-2026-08-26 | reclassificacao | a fila de oportunidades passa a ser so ciencia e ferramenta do proprio fluxo vem para a zeladoria. O corte e do proprio fluxo e nao e codigo: por extensao migrariam 53 das 238 abertas, a maioria ciencia com alvo .c ou .py, e com o corte certo migraram 4 | e92f781eac03 |
| 6 | 2026-08-26 | sistema | regra-nas-duas-pontas | extensao | a regra so era conferida na entrada da zeladoria e OP-466 vazou para a fila de oportunidades sobre tarefas.js: oportunidades.js criar passa a rotear em vez de recusar, e o residuo do caminho programatico fica declarado | 1c4640832a48 |
| 7 | 2026-08-27 | arquiteto | piloto Graphify e decisao do dono, 2026-08-27 | extensao | Graphify vive em research/ferramentas e package.json, mas faltava contrato de propriedade e limite de uso; o zelador passa a ser dono e primeiro usuario opcional, com confirmacao obrigatoria na fonte e sem transformar a projecao em despertar, prioridade ou gate | 052294b5b145 |
| 8 | 2026-08-29 | arquiteto | decisao do dono, 2026-08-29 | remocao | Graphify saiu do piloto e deixou de ser responsabilidade opcional do zelador; a descoberta local permanece no piloto LLM mais RAG | b05a40715a87 |
| 9 | 2026-09-08 | dono | ordem direta do dono, 2026-09-08, sobre proposta-final.md (digest 32c01a9c85fd) e revisao-adversarial-proposta-final.md | extensao | DEC-008: a secao 3 ganha a nota de que a excecao do piloto e a posicao da fila, nao a regra de terminar em zero; quem recebe a ordem de zeladoria leva todos como antes | 9464bd79e924 |
