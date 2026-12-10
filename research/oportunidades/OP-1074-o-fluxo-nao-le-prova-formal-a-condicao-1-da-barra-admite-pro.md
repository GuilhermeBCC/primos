---
id: OP-1074
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: encerrada
origem: pedido do dono em chat, 2026-12-08 (preparar o repositorio para validar claims com Lean); lean/README.md secao 6
papel_alvo: planejador
criado_em: 2026-12-08
atualizado_em: 2026-12-09
---

# OP-1074 — O fluxo nao le prova formal: a condicao 1 da barra admite prova formal completa, mas o dossie nao aponta o .lean e o validador nao confere que o teorema registrado em lean/registro.json ainda compila

## Oportunidade

**Enunciado falseável:** hoje um claim `C-NNN` que tem prova em Lean **não se distingue**, para o fluxo, de um que não tem. O
dossiê não tem campo que aponte o `.lean`, e `validar.js` não confere que o teorema listado em `lean/registro.json` ainda
compila sem `sorryAx`. Falsifica-se se a conferência já existir: `git grep -n -E "lean|registro\.json" -- research/ferramentas/validar.js research/schemas`
devolve linha que lê `lean/registro.json` ou `lean/verificacao.json` (nesta data devolve nenhuma; controle positivo na busca de duplicata abaixo).

A oportunidade é a **ligação** entre dois artefatos que já existem: o projeto `lean/` (preparado em 2026-12-08: 3 teoremas verificados,
`npm run lean:verificar`, controle negativo `npm run lean:controle`) e a condição 1 de `AGENTS.md` §2.5, que já admite *"prova formal completa"*.

## Por que vale

**Alinhamento à diretriz 1 (`AGENTS.md` §2.0):** a prova formal é a modalidade mais forte da condição 1, e `DEC-011` lição 1 mediu que
nenhum dos claims do acervo era verificado por máquina. Sem a ligação, uma prova em Lean vira arquivo solto: o crítico não tem onde ler
o enunciado que o Lean imprime, e uma regressão (Mathlib que muda, `sorry` que entra) passa sem alarme, porque nada a confere.

**O que se perde ao não fazer:** a verificação existe e o fluxo a ignora; o primeiro claim formalizado dependerá de o ator lembrar de
rodar o comando, que é a forma de proteção que `AGENTS.md` §2.12 recusa (a barra não tem os estados que uma pessoa tem).

## Custo estimado

**Uma tarefa de ferramenta, com quórum de nível 3.** Menor conserto nomeado: (i) campo opcional `verificacao_formal:` no dossiê
(`research/schemas/`), com o teorema e o módulo; (ii) conferência em `validar.js` de que o teorema existe em `lean/registro.json`, de que
`lean/verificacao.json` o lista com `ok: true` e de que o `.lean` não mudou desde (digest). `validar.js` é nível 3 (`FLUXO.md` §14): três
linhagens independentes e a catraca no preflight. O que torna cara é essa exigência de quórum, e a decisão de **não** rodar o `lake build`
dentro do preflight (minutos, e exige Mathlib compilado): o validador confere o artefato gravado, e o `lean:verificar` o regenera.

## Critério de morte

A tarefa derivada **falha** se: (1) a conferência aceitar um dossiê cujo `verificacao.json` tenha `ok: false` ou lista de axiomas com `sorryAx`
(teste com `npm run lean:controle` como fixture); (2) a conferência passar com o `.lean` alterado depois de `verificacao.json`; (3) o preflight
passar a exigir Lean instalado em máquina que não o tem (a conferência lê o JSON, não roda `lake`). A oportunidade **morre** se a
ligação já existir em `validar.js` ou se o dono decidir que prova formal fica fora do rito (então o registro de `lean/README.md` §6 sai).

## Busca de duplicata

Buscado em 2026-12-08, motor `git grep -n -E` (GNU), sobre os arquivos rastreados de `research/ferramentas/*.js` e `research/schemas/*.md`:

```sh
git grep -n -E "verificacao_formal|lean/registro|lean/verificacao" -- research/ferramentas research/schemas   # nenhuma linha
git grep -c -E "validar" -- research/ferramentas/validar.js                                                   # controle positivo: > 0
```

Vizinhas: `OP-691` (recusada, mãe do piloto), `OP-696` e `OP-697` (encerradas: ambiente e `c3`; deram o `.lean` que está em `lean/`),
`OP-969` (aberta: *proof paper index* de `anthropics/formal-math` não copiado; é fonte externa, não a ligação). Nenhuma é duplicata:
esta é a conferência no rito, que nenhuma delas pede.

## Decisão

**Aceita pelo planejador em 2026-12-08 por `sub-arq-p`.** Encaminhada para `T-326`.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
