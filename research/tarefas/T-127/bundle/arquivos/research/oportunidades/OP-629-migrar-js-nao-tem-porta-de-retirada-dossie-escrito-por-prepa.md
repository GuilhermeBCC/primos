---
id: OP-629
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: aceita
origem: T-127
papel_alvo: agente-cientifico
criado_em: 2026-09-06
atualizado_em: 2026-09-23
---

# OP-629 — migrar.js nao tem porta de retirada: dossie escrito por prepare-claim so se desfaz apagando diretorio e editando propriedade.md a mao, os dois fora da outbox do executor

## Oportunidade

`migrar.js` expoe `prepare-claim|prepare-retraction|compare-claim|promote` e **nenhuma porta
de retirada**, entao uma preparacao que so se revela indevida depois de escrita nao tem como
ser desfeita pelo mesmo caminho que a abriu.

## Por que vale

Medido em T-127. O caso nao e hipotetico: para C-020 a colisao com `validar.js` (ver
[[research/oportunidades/OP-627-preparar-c-020-colide-com-rc-c-020-achado-2-estado-epistemic.md]])
**so aparece depois** de o arquivo estar em disco — `prepare-claim` devolveu `ok: true` e
`compare-claim` tambem. Desfazer exigiu apagar `research/evidencias/brain/C-020/` a mao e
editar `propriedade.md` a mao, os dois fora da outbox do executor.

Nesta rodada a remocao foi recusada tres vezes pelo classificador de permissao da sessao, e o
dossie orfao ficou em disco fazendo `validar.js` **falhar** — estado em que a entrega de T-127
foi entregue:

```
[RESEARCH] FALHOU (1 erro(s))
- research/evidencias/brain/C-020/evidencia.md: hipotese confirmada no escopo exige R3 ou R4
```

Uma porta `unprepare-claim --claim C-0XX` fecharia o ciclo pelo mesmo caminho que o abriu, e
o custo de nao ter e este: o repositorio inteiro fica vermelho por um artefato que ninguem
queria e que o autor nao pode remover.

## Custo estimado

Baixa. Remover o diretorio da entidade e a linha de `propriedade.md`, com a entrada de
historico correspondente — a operacao inversa da que `prepare-claim` ja faz. Precisa de uma
guarda: recusar retirada de entidade que ja saiu de `preparada`.

## Critério de morte

Se `unprepare-claim` existir e, apos um `prepare-claim` seguido dele, `validar.js` nao
voltar ao estado anterior (mesmo conjunto de erros e mesmo digest de `propriedade.md`), a
porta nao fecha o ciclo e o conserto falhou.

## Busca de duplicata

Buscado `unprepare`, `retirar` e `remover` sobre `research/ferramentas/migrar.js` e sobre a
fila aberta. A ferramenta nao tem a porta e nenhuma oportunidade aberta a pedia.

## Decisão

**Aceita pelo planejador em 2026-09-23 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

Aceita para a fila, **sem tarefa nesta rodada**: o defeito é real, tem critério de morte observável e não bloqueia tarefa viva. Espera vaga.

Seis perguntas: (1) vivo pela leitura: `migrar.js` expõe `prepare-claim`, `prepare-retraction`, `compare-claim` e `promote`, e nenhuma retirada; (2) morte observável (`validar.js` e o digest de `propriedade.md` voltam ao estado anterior); (3) código existe; (4) sem duplicata; (5) conserto nomeado (`unprepare-claim`); (6) cabe.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
