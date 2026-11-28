---
id: OP-417
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: investigacao do criterio de morte 2 da OP-414, 2026-08-25
papel_alvo: revisor-integrador
criado_em: 2026-08-25
atualizado_em: 2026-08-31
---

# OP-417 — a fase legado_projetado transfere autoridade para research/ em quatro ferramentas e nenhuma norma escreve a barra dela: a tabela O que cada fase exige tem tres linhas para seis valores de fase, zero entidades usam a porta, e a OP-176 ja propoe usa-la

## Oportunidade

`legado_projetado` e uma fase que **transfere autoridade** de `legacy/` para `research/`, e
**nenhuma norma diz o que ela exige nem quem a concede**.

O que a declara — quatro lugares, todos apenas enumerando o valor:

- `research/governanca/PROTOCOLO-DE-CONVIVENCIA.md:36`
- `research/migracao/propriedade.md:16` e `:683` — esta ultima ja fixando o efeito:
  *"`Origem atual` e `research` nas fases `migrada`, `legado_projetado` e `encerrada`"*
- `research/governanca/papeis/montador-contexto.md:26`, que roteia a fase para `research/`

O que a **honra em codigo**, tratando-a como equivalente a `migrada`:

- `research/ferramentas/projetar.js:77` e `:200`
- `research/ferramentas/propriedade.js:107`
- `research/ferramentas/validar.js:457`

E o que falta: a tabela "O que cada fase exige" de
[[research/governanca/FLUXO.md]] §11 (antes `protocolos/migracao-entidade.md`, commit 348f3182) tem **tres linhas** — `preparada`,
`validada`, `migrada`. A enumeracao tem **seis valores**. `legado_projetado` nao esta na
tabela, e `encerrada` tambem nao.

Hoje **zero entidades** estao em `legado_projetado`: agrupando por fase as 630 linhas de
`propriedade.md`, o resultado e `{"legado":4,"validada":374,"preparada":252}`. A porta esta
construida, ligada aos consumidores, e nunca foi usada.

## Por que vale

**O caso concreto ja existe, e esta aberto.** `OP-176` propoe, na sua saida (A), registrar
`AGENTS.md` em `propriedade.md` — *"uma linha, fase `legado_projetado` ou..."*. Quem executar
aquela saida vai atribuir uma fase que transfere autoridade sem que exista barra escrita para
atribui-la, e o `validar.js` **nao vai reclamar**, porque a enumeracao casa.

Isso e o ponto: o comparador norma-codigo do proprio `validar.js` compara **enumeracoes**, e a
enumeracao esta correta nos dois lados. O buraco nao esta na lista de valores — esta na tabela
de requisitos, que nenhum comparador olha.

O modo de falha e o mesmo que `DEC-004` §3 foi escrita para fechar — promover sem barra —, so
que por uma porta lateral que a propria `DEC-004` nao menciona: ela fala em *"transferir
autoridade para `migrada`"*, e nao sabe que existe um segundo valor com o mesmo efeito.

Sem conserto, o custo e uma entidade virando `research/`-autoritativa sem artefato regenerivel,
sem parecer de merito e sem conformidade, e nenhum portao acusando.

## Custo estimado

Baixo, e e trabalho de norma, nao de codigo. Duas saidas plausiveis, e escolher entre elas e do
`revisor-integrador`:

1. **escrever a barra** — acrescentar `legado_projetado` e `encerrada` a tabela "O que cada fase
   exige", dizendo o que cada uma exige e quem concede. O passo 7 do mesmo protocolo — *"gerar o
   legado somente como projecao, entao encerrar consumidores antigos"* — descreve o que a fase
   provavelmente deveria significar, e e o rascunho natural da barra;
2. **retirar o valor** — se a fase nunca foi para ser usada, tira-la da enumeracao nos quatro
   lugares e dos quatro pontos de codigo. Zero entidades usam, entao a remocao nao migra nada.

O que **nao** e saida: deixar como esta e confiar em quem for atribuir. Foi assim que `PASSOU`
virou "confirmado" no registro antigo.

## Critério de morte

Rodar `node research/ferramentas/validar.js` numa copia com **uma** entidade movida a mao para
`legado_projetado` — sem parecer de merito, sem conformidade e sem artefato regenerivel — e
conferir se algum portao acusa.

**Se o validador reprovar**, a barra existe em codigo mesmo sem estar na tabela, e este achado
cai para defeito de documentacao: a norma so precisa transcrever o que o codigo ja faz.

**Se passar**, esta estabelecido que a porta abre sem fechadura, e a saida (1) ou (2) vira
obrigatoria.

A previsao deste registro e que **passa**: `validar.js:457` so acusa `legado_projetado` quando
ha **parecer bloqueante aberto**, que e a condicao 2 de `DEC-004` §3. As condicoes 1, 3 e 4 nao
sao conferidas em lugar nenhum para esta fase. Mas previsao nao e medicao, e ninguem rodou.

## Busca de duplicata

Buscado na fila por `legado_projetado`, `enumeracao`, `norma nao define` e `sem barra escrita`.
Duas ocorrencias, e nenhuma e esta:

- **`OP-176`** (aberta, `papel_alvo: montador-contexto`) — sobre `AGENTS.md` nao poder ser
  congelado em bundle nenhum. Cita `legado_projetado` como **saida proposta**, nao como objeto.
  E a vitima deste achado, nao a duplicata: quem executar a saida (A) dela precisa que este
  esteja resolvido antes, ou vai atribuir uma fase sem barra;
- **`OP-414`** (aberta) — o registro do alvo de excluir `legacy/`. A investigacao do criterio de
  morte 2 dela **produziu** este achado e o descreve numa secao propria, mas o objeto dela e o
  programa de exclusao e o deste e uma fase sem barra. Separados de proposito: a fase sem barra
  continua sendo defeito mesmo que o alvo de excluir `legacy/` seja abandonado amanha.

Nao proponho encerrar nem alterar nenhuma das duas.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
