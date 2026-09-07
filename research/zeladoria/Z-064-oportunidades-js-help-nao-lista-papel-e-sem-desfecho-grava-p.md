---
id: Z-064
tipo_documento: operacao.fila
estado_documental: ativo
autoria: Guilherme Farias Lima
estado: resolvida
alvo: oportunidades.js
origem: parecer sub-auditoria-critico sobre a entrada 13 do log de revisor-integrador.md
ator_fechamento: agente-2
criado_em: 2026-09-07
atualizado_em: 2026-09-07
---

# Z-064 — oportunidades.js --help nao lista --papel, e sem-desfecho grava papel 'sistema' quando quem chama copia o uso

## O que esta errado

A linha de uso de `research/ferramentas/oportunidades.js` (l.651, antes do conserto) enumerava
`--papel-alvo P` e **nunca** `--papel`. Mas `encerrar` (l.615) e `sem-desfecho` (l.624) leem
`options.papel`, e os dois caem para o literal `"sistema"` quando a flag falta:
`papel: papel || "sistema"` em `encerrarOportunidade` (l.390) e em `marcarSemDesfecho` (l.471).

Quem copia o uso — que e o que o uso existe para permitir — escreve o comando sem `--papel`, e
o `.log.md` da oportunidade grava `sistema` no lugar do ator. `--papel-alvo`, que **esta** no
uso, e outra coisa: roteia a OP para um papel, nao diz quem agiu.

**Medido em 2026-09-07 sobre `research/oportunidades/*.log.md`:**

```
$ grep -rh "| sistema | oportunidades.js encerrar |" research/oportunidades/*.log.md | wc -l
41
$ grep -rh "oportunidades.js encerrar |" research/oportunidades/*.log.md | grep -v "| sistema |" | wc -l
131
```

**41 de 172 encerramentos (24%) nao nomeiam quem encerrou.** Em varios deles o ator aparece na
prosa do motivo (`OP-062`: *"criada por agente-3 (revisor-critico)"*), o que confirma que quem
chamou sabia o ator e mesmo assim nao o gravou no campo — o uso nao pediu.

`sem-desfecho` tem 1 chamada ate hoje (`OP-651`, `revisor-integrador`), e ela **passou**
`--papel`. O defeito ali e latente, nao consumado: o comando e novo, e a proxima chamada que
copiar o uso repete o que os 41 fizeram.

O efeito e o mesmo que `Z-060` mediu em `planejar.js`: ato sem ator no disco e ato que nenhuma
auditoria posterior consegue atribuir.

## O menor conserto

Acrescentar `--papel` a linha de uso, nomeando a consequencia da ausencia, para que a flag nao
seja lida como sinonimo de `--papel-alvo`:

```
[--motivo M] [--papel P: quem age em encerrar/sem-desfecho; sem ela o historico grava 'sistema' e o ator se perde] [--mesmo-com-parecer true]
```

Feito. `parseArgs` (l.334-339) casa a chave inteira, entao `--papel` e `--papel-alvo` nao
colidem — nao ha nada mais a consertar para que a flag funcione.

## Residuo declarado, e nao consertado

**Nao tornei `--papel` obrigatorio**, e a decisao e deliberada. Tornar obrigatorio quebra
chamadas programaticas legitimas — `"sistema"` e o ator correto quando ninguem humano age — e
escolher entre *"obrigatoria sempre"*, *"obrigatoria so na CLI"* e *"opcional com aviso"* e
decisao de escopo, que o zelador nao toma (papel, secao 5). Fica medido aqui, com os 41 casos,
para quem for decidir.

**Nao migrei os 41 registros historicos.** Reescrever entrada de `.log.md` fechada mexe na
cadeia de hashes do historico; e o ator, nesses casos, so existe na prosa de alguns deles.
