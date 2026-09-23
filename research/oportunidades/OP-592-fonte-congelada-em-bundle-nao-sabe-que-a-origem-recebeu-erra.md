---
id: OP-592
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aceita
origem: RC-T-120-r6, ao remedir os 51 pinos do bundle de T-120 pelo lado vivo em 2026-09-04
papel_alvo: revisor-critico
criado_em: 2026-09-04
atualizado_em: 2026-09-23
---

# OP-592 — fonte congelada em bundle nao sabe que a origem recebeu errata depois da montagem: a copia de RES-T-116 no bundle de T-120 para na secao 13 (798 linhas) e a origem viva ganhou a secao 14 em 2026-08-29, que corrige a secao 7.4 que a copia congelada ainda afirma inteira

## Oportunidade

**Um bundle congela a fonte e nao congela a validade dela.** Nenhuma ferramenta e nenhum passo de
papel confere, entre a montagem e o julgamento, se alguma das fontes incorporadas recebeu errata,
retratacao ou parecer depois do congelamento — e o revisor que le a copia congelada nao tem como
saber que esta lendo uma frase que a origem ja corrigiu.

Medido em `T-120` (bundle congelado em `2026-08-27`, julgado em `2026-09-04`):

| lado | arquivo | bytes | linhas | ultima secao | `sha256` |
|---|---|--:|--:|---|---|
| bundle | `research/tarefas/T-120/bundle/arquivos/research/tarefas/T-116/outbox/resultado.md` | 50.906 | 798 | `## 13` | `8ba37eec44c62c25d4bfccf14649e98186008213a701b546ffe4e4538fcb69e5` |
| vivo (blob de `HEAD`) | `research/tarefas/T-116/outbox/resultado.md` | 51.551 | 809 | `## 14` | `b6ee8cf245f97742964d948ab3685179c6dae7b767692d45d7ab56cbf87755c5` |

As 11 linhas de diferenca sao **exatamente** a secao 14, e nada mais (`diff` da so `798a799,809`).
Ela se declara *"acrescentada em 2026-08-29 depois da medicao registrada em `OP-507`"* e chegou ao
repositorio no commit `ee4820d6` (`2026-08-31`) — os dois posteriores a montagem de `2026-08-27`.
Ela encerra `OP-507` e corrige a secao `7.4` da propria `RES-T-116`: onde a copia congelada diz
*"divergencia em 0 de 25 grades, no argmax **e no segundo**"*, a origem viva le *"no argmax `0 de
25`; no segundo, `1 de 25` (`S21`)"*.

Comando que reproduz a medicao, a partir da raiz do repositorio:

```
git show HEAD:research/tarefas/T-116/outbox/resultado.md > /tmp/live116.md
diff research/tarefas/T-120/bundle/arquivos/research/tarefas/T-116/outbox/resultado.md /tmp/live116.md
```

**Nesta ocorrencia o dano foi nulo e isso e sorte, nao desenho:** `RES-T-120` cita `RES-T-116`
pelas secoes `7.1` e `7.6`, nunca pela `7.4`, e a `7.4` e justamente a erratada. Trocasse a
secao citada e o veredito de `T-120` teria se apoiado numa frase retirada pela origem.

## Por que vale

**Ganho concreto:** a pergunta 10 do `revisor-critico` (*a selecao de fontes exclui algo que
mudaria a conclusao?*) so cobre o que ficou **fora** do bundle. Nao existe a pergunta simetrica —
*alguma fonte que ficou DENTRO deixou de valer?* —, e ela e mais barata de responder: os digests
das fontes ja estao na tabela `## Fontes incorporadas` de `bundle/prova-contexto.md`, e comparar
cada um contra o blob de `HEAD` e um `git show` por fonte. Em `T-120` seriam 51 comparacoes.

**O que se perde ao nao fazer:** quanto mais tempo uma tarefa passa entre `contexto_pronto` e o
julgamento — `T-120` levou 8 dias e 4 devolucoes —, maior a chance de a origem ter se movido, e o
movimento tipico e exatamente o que mais importa: errata, retratacao e parecer. O revisor que
conferir o bundle contra si mesmo nao ve nada; a copia congelada e internamente consistente e o
digest dela **confere**. Foi o que aconteceu aqui: os quatro ritos de `T-120` passaram sobre esta
divergencia sem que nenhum tivesse motivo para procura-la.

Nao se confunde com `OP-590`, que e a outra metade do mesmo arquivo: `OP-590` mede que o pino de
`prova-contexto.md` foi tomado em `CRLF` e a copia guardada em `LF` (defeito de `montar-contexto.js`,
mesmo instante). Esta aqui mede **deriva no tempo** e nao teria sido evitada por nenhum conserto
de fim de linha.

## Custo estimado

Baixo para medir, medio para decidir onde mora. Medir e um `git show` por fonte incorporada mais um
`sha256` — em `T-120`, 51 comparacoes, segundos. O caro e a decisao de desenho, que nao e minha:
se o aviso e do montador (que nao sabe o futuro), de `validar.js` (que roda em toda rodada e veria
o bundle envelhecer), ou de um passo do proprio `revisor-critico` antes de responder a pergunta 10.
E ha uma pergunta de politica embutida: fonte erratada **nao** invalida o bundle — o congelamento e
o que torna a medicao reproduzivel —, entao o efeito certo e um **aviso nomeando a secao mudada**,
nunca uma reprovacao automatica.

## Critério de morte

Varrer os bundles das tarefas ainda nao terminais e, para cada fonte incorporada, comparar o digest
declarado contra o blob de `HEAD` da mesma origem. **Se em nenhuma delas — fora do par ja medido em
`T-120` — a origem tiver mudado por errata, retratacao ou secao nova**, entao a deriva e um caso
isolado de uma tarefa que ficou 8 dias em revisao, o aviso proposto custaria mais ruido do que
informacao, e a tarefa derivada **falha**.

## Busca de duplicata

Buscado em `research/oportunidades/` por `errata`, `bundle` e `congelad` nos titulos, e listadas as
14 abertas (`oportunidades.js listar --estado aberta`).

- **`OP-590`** (aberta, `T-120`) — mesma dupla de arquivos, causa diferente: fim de linha na hora da
  montagem, nao deriva depois dela. Nao cobre;
- **`OP-507`** (encerrada, `T-119`) — e a origem da secao 14 que aqui aparece como ausente. Ela
  consertou `RES-T-116`; nao pergunta quem ja tinha congelado a versao anterior. Nao cobre;
- **`OP-437`**, **`OP-026`**, **`OP-098`**, **`OP-101`**, **`OP-113`** — a familia de fim de linha e
  digest legado, ja varrida por quem abriu `OP-590`. Nao cobre;
- **`OP-583`** (aberta) — `PARECER_AUSENTE` conta parecer em qualquer estado; e sobre o portao de
  merito, nao sobre a fonte congelada. Nao cobre.

Nenhuma oportunidade aberta ou encerrada pergunta se fonte **dentro** do bundle deixou de valer.

## Decisão

**Aceita pelo planejador em 2026-09-23 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

Aceita para a fila, **sem tarefa nesta rodada**: o defeito é real, tem critério de morte observável e não bloqueia tarefa viva. Espera vaga. A tarefa derivada começa pela varredura dos bundles de tarefas não terminais (digest declarado contra o blob de `HEAD`), e a morte dela decide se o aviso vale.

Seis perguntas: (1) vivo pela leitura: tabela `8ba37eec` contra `b6ee8cf2`; (2) morte observável; (3) bundles existem; (4) sem duplicata: `OP-507` está `encerrada`; (5) conserto a decidir depois da medição; (6) cabe.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
