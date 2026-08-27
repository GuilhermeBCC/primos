---
id: research.historico.zeladoria-z-014-o-papel-que-o-pai-entrega-ao-subator-nunca-e-comparado-com-o
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/zeladoria/Z-014-o-papel-que-o-pai-entrega-ao-subator-nunca-e-comparado-com-o.md
criado_em: 2026-08-26
atualizado_em: 2026-08-26
---

# Histórico — Z-014-o-papel-que-o-pai-entrega-ao-subator-nunca-e-comparado-com-o.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-26 | sistema | T-040, rodada de revisor-integrador delegada a sub-agente-1-a em 2026-08-26 | criacao | achado em T-040, rodada de revisor-integrador delegada a sub-agente-1-a em 2026-08-26: o papel que o pai entrega ao subator nunca e comparado com o estado atual da tarefa: recebi 'revisor-integrador' para T-040 ja em 'bloqueada' desde o evento 000024, e research/ferramentas/despertar.js so despacha esse papel na faixa 'em_conformidade' (bloqueada vai para diretor), entao a ordem delegada por DESPERTAR.md 5.6 nao tem transicao legal nenhuma | 122c3bc80054 |
| 2 | 2026-08-26 | revisor-integrador | T-040, rodada de sub-agente-1-a, 2026-08-26 | correcao | corpo preenchido no mesmo ato da criacao: quatro leituras (tarefa.md estado bloqueada desde evento 000024; FAIXAS de despertar.js com revisor-integrador so em em_conformidade e bloqueada servida como diretor; NEXT.bloqueada = {contexto_pendente, cancelada} em tarefas.js:92; as cinco decisoes de revisor-integrador.md secao 7 todas partindo de em_conformidade), custo ancorado no proprio DESPERTAR.md 5.5, reconferencia independente de OP-484 (0 de 65 origens por caminho e por hash contra 622 hashes de fontes-legadas) para nao gastar a rodada confirmando bloqueio alheio, menor conserto como edicao unica em DESPERTAR.md 5.6 com alternativa de promocao, e busca de duplicata contra OP-472 e OP-464 | d5ab99343eca |
| 3 | 2026-08-26 | zelador | zeladoria.js promover | reclassificacao | promovido por agente-2: o menor conserto que Z-014 propoe edita DESPERTAR.md 5.6, que e governanca.protocolo e portanto norma do dono (zelador.md 5: item cujo conserto muda norma sempre promove); a alternativa de codigo (modo --verificar em despertar.js) exige comando novo, teste e ponteiro no contrato, e nao cabe num ato. As quatro leituras do item foram reconferidas antes de promover e as quatro se sustentam | c1d52b5148b0 |
