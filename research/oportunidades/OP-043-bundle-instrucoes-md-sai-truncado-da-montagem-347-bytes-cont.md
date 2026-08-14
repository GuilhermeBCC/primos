---
id: OP-043
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: regressao
estado: encerrada
origem: T-022
criado_em: 2026-08-14
atualizado_em: 2026-08-14
---

# OP-043 — bundle/instrucoes.md sai truncado da montagem: 347 bytes contra as ~7KB de manifesto-montagem.md, e o executor perde escopo, permissoes e criterios de aceitacao

## Oportunidade

`montar-contexto.js` grava em `bundle/instrucoes.md` apenas o preambulo do bloco de instrucoes
(em T-022: 347 bytes, cortados no meio da primeira frase), enquanto o texto integral — escopo, entradas,
conflito registrado, saidas, permissoes, criterios de aceitacao e criterio de morte — fica so em
`manifesto-montagem.md`, na raiz da tarefa e **fora** do bundle.

## Por que vale

O papel `montador-contexto` diz que o executor "recebe isto e nada mais", e `DESPERTAR.md` §4 diz que o
bundle e o mundo do executor. Um executor que obedeca literalmente le 347 bytes e nao tem escopo, permissoes,
nem criterios de aceitacao — nao sabe que a lista de trabalho cobre DOIS labs, e alimenta `preparar-linhagem.js`
com a lista bruta, preparando 7 documentos de `mertens_oscilacao_segunda_ordem` sob o prefixo `ICG`. Esse e
exatamente o defeito que a montagem de T-022 detectou e pre-registrou por escrito, e que o truncamento apaga.

Pior: as `Exclusoes` do proprio `bundle/manifesto.md` remetem duas vezes a conteudo que nao esta la —
"digest registrado nas Instrucoes" e "ver o conflito registrado nas Instrucoes". O bundle aponta para si
mesmo e nao encontra nada.

Nesta rodada nao bloqueou porque o executor leu `manifesto-montagem.md` na pasta da tarefa. Isso e sorte,
nao contrato.

Achado secundario, mesma origem: a allowlist da outbox declara os 8 `.md` preparados mas nao os 8
`.log.md` de historico que `preparar-linhagem.js` emite por protocolo no mesmo ato. Hoje `validateDeliveryReady`
so confere presenca (`tarefas.js:97`), entao extras passam; se a checagem virar exclusiva, toda tarefa de
linhagem para na entrega.

## Custo estimado

Baixa. Provavelmente uma unica escrita em `montar-contexto.js` — emitir em `bundle/instrucoes.md` o mesmo
corpo integral ja gerado para `manifesto-montagem.md`, em vez do primeiro paragrafo. Verificacao barata:
comparar os dois byte a byte na montagem seguinte. O que a encarece e so decidir se `manifesto-montagem.md`
continua existindo em duplicidade ou passa a ser derivado do bundle.

## Critério de morte

Montar um bundle novo e medir: se `bundle/instrucoes.md` ja contiver as secoes `Escopo`, `Entradas`,
`Saidas`, `Permissoes` e `Criterios de aceitacao` e bater byte a byte com o bloco `## Instrucoes` de
`manifesto-montagem.md`, o defeito nao existe e a tarefa derivada falha — o corte visto em T-022 seria
artefato daquela montagem, nao do gerador, e a investigacao para.

## Busca de duplicata

Busca por termo exato em `research/oportunidades/` (`instrucoes.md`, `truncad`, `montar-contexto`,
`allowlist`), executada: 5 OPs citam algum desses termos — `OP-016`, `OP-017`, `OP-025`, `OP-028`, `OP-036`.

- **nenhuma cobre o truncamento de `bundle/instrucoes.md`**, que e o achado principal aqui;
- `OP-016` (T-001 nao cabe em bundle unico) e sobre teto de contexto, nao sobre conteudo perdido dentro do teto —
  aqui o bundle mediu 522.848 de 1.000.000 bytes e sobrou espaco de sobra;
- `OP-017` e `OP-025` sao de outro assunto: rota de integracao fora da outbox e resolucao de propriedade;
- `OP-028` e sobre `despertar.js` nao entregar oportunidades abertas ao montador;
- **`OP-036` e vizinha do achado secundario, nao dele**: registra que a allowlist omite `propostas.md` que o
  papel `agente-cientifico` exige. Mesma familia — allowlist declara menos do que o papel/protocolo produz —
  mas outro arquivo e outra origem (T-033). Se o planejador tratar a familia junta, o `.log.md` entra la; se
  tratar caso a caso, fica aqui.

Ausencia de duplicata exata nao prova que o defeito seja novo.

## Decisão

**Encerrada em 2026-08-14 como sintoma de `OP-046`, que era a causa mecanica.**

Esta oportunidade mediu o efeito — `bundle/instrucoes.md` saindo curto — e `OP-046` achou a
causa: a flag `m` em `section()`. Consertada a causa, o sintoma nao se reproduz.

Fica registrada em vez de apagada porque as duas mediram coisas diferentes e ambas estavam
certas: uma o tamanho entregue, outra a regex que o produzia.
