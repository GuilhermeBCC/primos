---
id: OP-640
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: aceita
origem: T-108, conferencia de proveniencia do revisor-integrador agente-1
papel_alvo: revisor-integrador
criado_em: 2026-09-06
atualizado_em: 2026-09-23
---

# OP-640 — digest de outbox/propostas.md publicado em RES-T-108 secao 13 (28baa5fe...1574d) nao confere hoje (da7f88f8...92bc43) porque propor.js confirmar escreveu decidido_por/decididas no mesmo arquivo depois da entrega; os outros 3 pinos da secao 13 conferem, entao o integrador ve divergencia sem poder distinguir adulteracao de anotacao do proprio fluxo

## Oportunidade

Um artefato da `outbox/` cujo `sha256` a entrega publica pode ser reescrito pelo proprio
fluxo depois da entrega, e nada distingue essa reescrita de adulteracao na conferencia de
proveniencia do `revisor-integrador` (item 1 da ordem de verificacao).

## Por que vale

**Medido em `T-108`, nesta rodada.** `outbox/resultado.md` secao 13 publica os `sha256` em
forma LF de quatro artefatos. Recalculei os quatro (`tr -d '' | sha256sum`):

| arquivo | pino da secao 13 | medido hoje |
|---|---|---|
| `outbox/codigo/enumeracao-mutantes-p3p5.py` | `fbfbbea6...f551f1` | **confere** |
| `outbox/codigo/conferir-digests.js` | `d687d6ab...ef79b` | **confere** |
| `outbox/tabelas/saida-enumeracao-p3p5.txt` | `f4bd6e02...023995` | **confere** |
| `outbox/propostas.md` | `28baa5fe24b97deb4bcf99866ba465e9511d5c81f92776688fe9e51f1131574d` | `da7f88f83e673c9b7fb49f77db51c0e630212aec7e7a2decff246d076f92bc43` — **diverge** |

A causa esta no proprio arquivo: `propor.js confirmar`, rodado por `agente-3` na passagem de
merito, gravou `decidido_por: agente-3` e `decididas: 4` no front matter (linhas 8-9), mais
`- decidido_por: agente-3` em cada bloco (linhas 34, 74, 114, 151) e um sumario de decisoes
(linha 202). A entrega estava correta quando foi assinada; o fluxo a anotou depois.

**O que se perde ao nao fazer.** O item 1 da ordem de verificacao do `revisor-integrador` e
*"proveniencia e hashes"*, e ele para no primeiro que reprovar. Um digest que diverge por
desenho ensina o integrador a aceitar divergencia de digest com uma explicacao plausivel — e
essa e exatamente a leitura que o item 1 existe para nao permitir. Nesta rodada a distincao
custou ler o arquivo inteiro e reconstruir quem escreveu o que; a proxima pode ser aceita por
analogia com esta, sem a leitura.

**O alcance nao foi medido.** Nao contei quantas outras entregas do acervo publicam o digest de
`outbox/propostas.md` na tabela de artefatos, nem quantas ja divergem pela mesma causa. O
denominador da familia e desconhecido, e a varredura faz parte do que esta oportunidade pede.

## Custo estimado

Pequeno para a varredura, pequeno para o conserto. A varredura e um `grep` pelas tabelas de
artefatos das entregas e um recalculo por arquivo citado. O conserto tem tres desenhos
possiveis, e escolher entre eles e o trabalho: (a) `propor.js confirmar` escreve a decisao
num arquivo irmao em vez de no proprio `propostas.md`; (b) a secao de artefatos declara
`propostas.md` como mutavel-por-decisao e publica o digest do estado entregue com a convencao
declarada, como ja se faz com CRLF/LF; (c) a conferencia de proveniencia consulta o evento da
entrega em vez do arquivo vivo. Nenhuma exige remedicao cientifica.

## Critério de morte

Falha se a varredura mostrar que `T-108` e o unico caso do acervo — isto e, se nenhuma outra
entrega publicar o digest de um artefato de `outbox/` que o fluxo reescreve depois da entrega.
Nesse caso o achado e uma coincidencia de uma entrega e nao uma familia de defeito, e o
resultado e a contagem de entregas varridas, quantas publicam tabela de artefatos, e quantas
citam `propostas.md` nela.

## Busca de duplicata

Busquei em `research/oportunidades/*.md` por `propostas.md` (acerta `OP-036`, que e sobre
allowlist de bundle colidindo com o papel, nao sobre digest) e por titulos contendo `digest`
cruzados com `outbox|propos|entrega` (acertam `OP-017`, `OP-047` e `OP-049`, todos sobre
`preparar-linhagem.js` e procedencia de linhagem). Nenhum trata de artefato de `outbox/`
reescrito pelo fluxo depois da entrega. `OP-590`, servida nesta mesma ordem, e vizinha mas
distinta: la o digest diverge por normalizacao de fim de linha na montagem, aqui por escrita
posterior no arquivo.

## Decisão

**Aceita pelo planejador em 2026-09-23 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

Aceita para a fila, **sem tarefa nesta rodada**: o defeito é real, tem critério de morte observável e não bloqueia tarefa viva. Espera vaga. `propor.js confirmar` reescreve `outbox/propostas.md` depois da entrega, e o integrador não consegue distinguir isso de adulteração. A morte pede primeiro a varredura das entregas que publicam o digest de `propostas.md`.

Seis perguntas: (1) vivo pela leitura: `28baa5fe` publicado contra `da7f88f8` hoje; (2) morte observável; (3) entregas existem; (4) sem duplicata; `OP-734` é outro caso de hash divergente, sem relação de causa; (5) conserto a nomear depois da varredura (a OP é de medição primeiro); (6) cabe.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
