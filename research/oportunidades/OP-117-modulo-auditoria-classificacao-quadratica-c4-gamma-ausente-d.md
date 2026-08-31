---
id: OP-117
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-050
papel_alvo: montador-contexto
criado_em: 2026-08-16
medido_em:
  - research/tarefas/T-050/bundle/prova-contexto.md@b6d25bed2a45
atualizado_em: 2026-08-30
---

# OP-117 — modulo auditoria_classificacao_quadratica_c4_gamma ausente do bundle e das exclusoes

## Oportunidade

A montagem do bundle nao segue as dependencias de import dos scripts que inclui: um modulo de
que dois scripts do bundle dependem nao esta em `arquivos/` nem aparece nas exclusoes de
`prova-contexto.md`, e nada compara a lista de fontes contra o que os scripts realmente
importam.

## Por que vale

`contra_auditoria_p61_e7_e8.py` e `classificacao_excecoes_agregados_e7.py` — os dois scripts
que produziram as tabelas de `p=61/73/89` — importam `FACTORS`, `chi` e `factor_value` de
`auditoria_classificacao_quadratica_c4_gamma`. Esse modulo nao esta em `arquivos/` do bundle
de T-050 e nao aparece nas exclusoes declaradas em `prova-contexto.md`.

A distincao importa: **nao e truncamento declarado**. Truncamento o executor le e contorna,
porque a montagem disse que truncou. Isto e dependencia que a montagem nao seguiu e nao
declarou — as duas representacoes do que o bundle contem (a lista de fontes e o grafo de
imports dos scripts incluidos) nunca foram comparadas, e a divergencia so apareceu no
primeiro uso real.

Em T-050 a lacuna foi contornada reenumerando com as definicoes do `.cpp`, que estava no
bundle, e as 57 contagens bateram. Mas o contorno so existiu porque havia uma segunda
implementacao do mesmo objeto — nao havera sempre.

O que se perde ao nao fazer: a proxima montagem deste lab entrega tabelas cuja definicao de
fator o executor nao pode ler, e a auditoria vira confianca.

## Custo estimado

Baixo a medio. O caso minimo e incluir o modulo. O conserto que fecha a forma e a montagem
varrer os `import`/`from` dos scripts que inclui e ou trazer o alvo, ou declara-lo nas
exclusoes com motivo — o que transforma a divergencia silenciosa em item lido.

## Critério de morte

Varrer os imports de todos os scripts ja incluidos em bundles montados e nao encontrar
nenhuma outra dependencia nao-declarada. Isso faria de `auditoria_classificacao_quadratica_c4_gamma`
um esquecimento isolado, corrigivel adicionando o arquivo, e nao uma lacuna estrutural da
montagem que valha automatizar.

## Busca de duplicata

Buscado `auditoria_classificacao`, `prova-contexto` e `exclusoes` em `research/oportunidades/`.
Encontrados OP-043 (bundle/instrucoes.md sai truncado), OP-095 e OP-104 (teto e objeto medido
contra o teto), OP-101 (ordem de build e transicao), OP-113 (fonte viva muda entre plan e
build). Todos sobre tamanho, ordem ou hash das fontes ja listadas; nenhum sobre fonte que a
lista nunca contemplou. Sem duplicata.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
