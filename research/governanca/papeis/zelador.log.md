---
id: research.historico.governanca-papeis-zelador
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/governanca/papeis/zelador.md
criado_em: 2026-08-26
atualizado_em: 2026-08-26
---

# Histórico — zelador.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-26 | arquiteto | decisao do dono sobre roteamento de achados, 2026-08-26 | criacao | medido que 238 das 240 oportunidades abertas nunca receberam decisao do planejador, porque a OP era o unico lugar onde um agente podia escrever um achado e virou caderno em vez de pedido de decisao: o papel novo drena a fila de achados cujo conserto toca norma, schema, taxonomia ou texto, e a fila termina toda rodada em zero por construcao, com duas portas de saida e nenhuma terceira | a7be3641f777 |
| 2 | 2026-08-26 | arquiteto | primeiro uso da fila, 2026-08-26 | correcao | usar a fila revelou defeito no desenho: o primeiro item tinha conserto que so pode acontecer no ato da exclusao de legacy, e item que nao fecha na rodada travaria a faixa mais alta da escada para sempre, parando o fluxo inteiro em vez de atrasar uma tarefa; a regra passou a exigir que so entre achado cujo conserto pode ser feito agora | 1bac92588100 |
