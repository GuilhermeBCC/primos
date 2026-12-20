---
id: T-155
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-155
estado_operacional: montando_contexto
papel: agente-cientifico
classe: plataforma
prioridade: 3
criterio_de_morte: falha se, depois da deduplicacao, o numero de chunks nao cair pelo menos 30% ao reincluir research/linhagens, ou se, no contrafactual tudo-migrado e medido POR DIGEST sobre todas as entidades com par (nao so as que viraram decisao de fase, e com indicesPropriedade guardando lista de registros por origem_legada), algum digest de entidade em fase migrada sobreviver em fontes-legadas
criado_em: 2026-09-05T03:58:38.124Z
atualizado_em: 2026-12-20T19:57:06.511Z
---

# T-155 — deduplicar o indice por digest e resolver o ponteiro pela fase declarada em `propriedade.md`

## Objetivo

hoje `research/linhagens` fica FORA do indice porque 92,8% dos seus chunks sao byte a byte identicos a `fontes-legadas` (medido em T-151); a consequencia e que, para entidade em fase `migrada`, a busca devolve o ponteiro LEGADO quando o autoritativo e o lado `research/`. Deduplicar por sha256 do texto e escolher o ponteiro sobrevivente pela fase de `propriedade.md` devolve a cobertura sem pagar a duplicata.

## Instrucoes

Proposta pelo executor de T-151, confirmada por agente-2. Motivo declarado: e a divida que T-151 declarou em vez de esconder. Sem ela, quem usar a busca precisa resolver propriedade a mao antes de citar, e a §0.1 do papel diz que incluir a mesma entidade pelos dois lados e dual-write. CRITERIO DE MORTE: falha se, depois da deduplicacao, o numero de chunks nao cair pelo menos 30% ao reincluir research/linhagens, ou se, no contrafactual tudo-migrado e medido POR DIGEST sobre todas as entidades com par (nao so as que viraram decisao de fase, e com indicesPropriedade guardando lista de registros por origem_legada), algum digest de entidade em fase migrada sobreviver em fontes-legadas NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).
