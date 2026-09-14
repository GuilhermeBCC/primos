---
id: OP-644
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: regressao
estado: encerrada
origem: preflight da rodada de zeladoria de agente-1 em 2026-09-07 (Z-057/Z-058)
criado_em: 2026-09-07
atualizado_em: 2026-09-14
---

# OP-644 — research/revisoes/RC-T-159-r3-a-soma-de-orcamento-da-secao-8-tem-seis-segundos-parede-e-so.md mudou fora do protocolo de historico e validar.js acusa deriva de digest desde 6dfedbc4, uma segunda instancia da mesma classe que OP-636 registrou para propriedade.md

## Oportunidade

`research/revisoes/RC-T-159-r3-a-soma-de-orcamento-da-secao-8-tem-seis-segundos-parede-e-so.md`
esta com o conteudo divergindo do `digest_depois` da ultima entrada do seu `.log.md`, ou seja, foi
editado sem passar pelo protocolo `research/governanca/protocolos/historico-de-arquivo.md`.
Falseavel: recomputar o digest do arquivo e compara-lo com a ultima linha do historico; se baterem,
o aviso e do validador e nao do documento.

## Por que vale

**Medido ao rodar `npm run research:preflight` no encerramento da rodada de zeladoria de
2026-09-07** (`Z-057` promovida, `Z-058` resolvida). Saida literal, depois de o unico aviso desta
rodada ter sido corrigido:

```
[AVISO] research/migracao/propriedade.md: mudou fora do protocolo — digest nao bate com a ultima entrada do historico
[AVISO] research/revisoes/RC-T-159-r3-a-soma-de-orcamento-da-secao-8-tem-seis-segundos-parede-e-so.md: mudou fora do protocolo — digest nao bate com a ultima entrada do historico
[RESEARCH] FALHOU (1 erro(s))
- research/evidencias/brain/C-020/evidencia.md: hipotese confirmada no escopo exige R3 ou R4
```

**Nao e desta rodada e nao e do zelador:** `git status` mostra o arquivo limpo, e o commit que o
trouxe e `6dfedbc4` (`autocommit: 2026-09-06 23:42:27`) — portanto a deriva ja estava no disco,
commitada, antes desta rodada comecar.

**Nao esta coberto por `OP-636`.** Aquela oportunidade, aberta e da mesma classe, nomeia
`research/migracao/propriedade.md` e o erro de `C-020`; este e um **terceiro** arquivo. Buscado
`RC-T-159` em `research/oportunidades/` e `research/zeladoria/`: aparece em `OP-632`, `OP-641` e
`Z-056`, mas em todos como *citacao do parecer*, nunca como deriva de digest. O que se perde ao nao
registrar: o aviso vira ruido de fundo do preflight, e a proxima deriva — que pode ser edicao real
fora do protocolo, e nao residuo — passa despercebida no meio dele.

## Custo estimado

Baixo por arquivo, se a deriva for so residuo: `node research/ferramentas/historico.js registrar
<alvo> --motivo ... --tipo <tipo>` fecha um. O que pode encarecer e o diagnostico anterior, que e o
trabalho de verdade: **descobrir o que mudou e por que**, comparando o conteudo atual com o
`digest_depois` da ultima entrada, para saber se foi edicao legitima sem registro (residuo barato)
ou edicao que ninguem sabia que aconteceu (caro, e e o caso que o protocolo existe para pegar).

## Criterio de morte

Recomputar o digest do arquivo e compara-lo com o `digest_depois` da ultima entrada do
`.log.md` correspondente. **Se baterem, o defeito nao esta no documento e sim em `validar.js`, e a
tarefa derivada muda de alvo** — passa a ser um falso positivo do validador, que e ferramenta do
fluxo e cai na zeladoria, nao aqui. Se nao baterem, a tarefa identifica qual edicao produziu a
diferenca e a registra pelo protocolo. A tarefa **falha** se fechar o aviso registrando uma entrada
de historico sem dizer o que mudou: isso alinha o digest e apaga a pergunta, que e o oposto do que o
protocolo mede.

## Busca de duplicata

Buscado `RC-T-159` em `research/oportunidades/` e `research/zeladoria/` (2026-09-07): `OP-632`,
`OP-641` e `Z-056`, todos citando o parecer pelo conteudo, nenhum pela deriva de digest. Buscado
`OP-636`: aberta, mesma classe (`regressao`), nomeia `propriedade.md` e `C-020` — **vizinha, nao
duplicata**. Nenhuma oportunidade nomeia este arquivo como derivado.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
