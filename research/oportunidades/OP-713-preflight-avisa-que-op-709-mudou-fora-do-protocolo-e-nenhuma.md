---
id: OP-713
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: preflight de encerramento de sub-agente-2-q (rito de T-100) em 2026-09-10
papel_alvo: curador
criado_em: 2026-09-10
atualizado_em: 2026-09-14
---

# OP-713 — preflight avisa que OP-709 mudou fora do protocolo e nenhuma oportunidade o carrega: o arquivo vivo tem sha256 6791322376a5 e o log tem uma unica entrada, a de criacao de 2026-09-09, com digest_depois 12e535f55eb2; OP-703 lista os outros quatro avisos e nao este

## Oportunidade

`npm run research:preflight`, rodado em 2026-09-10 por `sub-agente-2-q` ao fechar o rito de
`T-100`, emite:

```
[AVISO] research/oportunidades/OP-709-a-guarda-pos-escrita-de-migrar-js-promote-reprova-por-reposi.md: mudou fora do protocolo — digest nao bate com a ultima entrada do historico
```

Medido: `sha256` do arquivo vivo `6791322376a5` (bruto e LF iguais); o `.log.md` dele tem
**uma** entrada, `| 1 | 2026-09-09 | sistema | ... | criacao | ... | 12e535f55eb2 |`. O unico
commit que tocou os dois arquivos e o autocommit `1845bf4e` (2026-09-09 22:59:06). Logo o corpo
mudou depois da criacao e nenhuma entrada registrou a mudanca. A frase falseavel: nenhuma
oportunidade ou item de zeladoria carrega este aviso.

## Por que vale

`OP-703` registrou o preflight vermelho com "1 erro e 4 avisos" e nomeia `OP-698`, `OP-699`,
`propriedade.md` e `RC-T-159-r3`. O aviso de `OP-709` e posterior a ela e esta fora da lista.
Hoje o preflight emite 4 avisos, mas nao sao os mesmos 4 (`OP-699` saiu e `OP-709` entrou), e
quem conferir so a contagem conclui que nada mudou. E o mecanismo que `OP-703` descreve: uma
OP preenchida a mao depois de `oportunidades.js criar`, sem `historico.js registrar`.

## Custo estimado

Minutos. Uma entrada nova no `.log.md` de `OP-709` com o motivo real da edicao de corpo e o
digest atual, sem tocar o corpo nem ajustar digest (protocolo de historico, secao 5).

## Critério de morte

Falha se, depois do conserto, `npm run research:preflight` ainda emitir o aviso para `OP-709`,
ou se o conserto editar o corpo de `OP-709` ou reescrever a entrada 1 do log em vez de
acrescentar uma entrada nova.

## Busca de duplicata

`grep -lF OP-709` em `research/oportunidades/`, `research/zeladoria/` e `research/revisoes/`,
fora dos proprios arquivos de `OP-709`: zero. `OP-703` (aberta) cobre o mesmo mecanismo em
outros quatro arquivos e nao nomeia `OP-709`. `OP-644` cobre so `RC-T-159-r3`. `OP-636`,
`OP-661` e `OP-678` cobrem o erro de `C-020`, que nao e este.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
