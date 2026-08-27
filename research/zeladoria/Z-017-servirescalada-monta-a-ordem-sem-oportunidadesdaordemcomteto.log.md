---
id: research.historico.zeladoria-z-017-servirescalada-monta-a-ordem-sem-oportunidadesdaordemcomteto
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/zeladoria/Z-017-servirescalada-monta-a-ordem-sem-oportunidadesdaordemcomteto.md
criado_em: 2026-08-27
atualizado_em: 2026-08-27
---

# Histórico — Z-017-servirescalada-monta-a-ordem-sem-oportunidadesdaordemcomteto.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-27 | sistema | T-116 (ordem de diretor por esgotamento, agente-1, 2026-08-27) | criacao | achado em T-116 (ordem de diretor por esgotamento, agente-1, 2026-08-27): servirEscalada monta a ordem sem oportunidadesDaOrdemComTeto: toda ordem de escalada chega com zero achados e sem oportunidades_omitidas, corte silencioso que DESPERTAR.md proibe | b7cf216a6ef8 |
| 2 | 2026-08-27 | diretor | T-116 (ordem de diretor por esgotamento, agente-1, 2026-08-27) | extensao | corpo preenchido pelo ator que mediu: secoes "O que esta errado" e "O menor conserto", com a leitura de despertar.js (servirEscalada linha 466 x caminho normal linha 735), a contagem de 41 oportunidades abertas com papel-alvo diretor no instante da ordem, e as duas normas de DESPERTAR.md que o codigo diverge | 32938c481ead |
| 3 | 2026-08-27 | zelador | zeladoria.js resolver | reclassificacao | resolvido por agente-2: servirEscalada agora aplica ...oportunidadesDaOrdemComTeto('diretor', <dir da tarefa>), a mesma linha do caminho normal. Antes a faixa de escalada saia sem 'oportunidades' E sem 'oportunidades_omitidas' — corte de 100% em silencio, proibido pelas duas normas citadas no item. Medido apos o conserto sobre T-116/esgotamento: a ordem passa a trazer 12 achados e oportunidades_omitidas {quantas:73, de:85}. Ressalva honesta: o criterio do item pedia OP-475 entre as servidas OU o aviso de omissao; saiu pelo segundo ramo — OP-475 e declarada para 'diretor' mas cai fora do teto porque o desempate dentro do grupo declarado e ID crescente (norma deliberada de DESPERTAR.md: a aberta ha mais tempo corre mais risco), e ha 41 declaradas. Nenhum log.md criado: a regra de pareamento cobre X.md sob research/, nao .js — o porque ficou no comentario do codigo, como em Z-005. | 4f0271f17696 |
