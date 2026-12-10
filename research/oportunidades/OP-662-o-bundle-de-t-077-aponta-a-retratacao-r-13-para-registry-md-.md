---
id: OP-662
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-077 (parecer RC-T-077-r3, 2026-09-07)
papel_alvo: agente-cientifico
criado_em: 2026-09-07
atualizado_em: 2026-12-10
---

# OP-662 — o bundle de T-077 aponta a retratacao R-13 para REGISTRY.md linha 232, que e a linha de R-12: R-13 esta na 233, e os dois caminhos citados usam o prefixo legacy/ que nao existe mais

## Oportunidade

A coordenada `REGISTRY.md linha 232` que o bundle de `T-077` publica para a retratacao `R-13`
aponta para a linha de `R-12`; `R-13` esta na linha **233** do mesmo arquivo congelado. O erro
esta em **dois** artefatos do bundle e foi copiado para a entrega:

- `research/tarefas/T-077/bundle/instrucoes.md` linha 165 (varredura de precedencia):
  *"`orbita`/`orbit` aparece em 3 linhas do REGISTRY (65, 136, 232)"* e *"`R-13` (REGISTRY 232 e
  RETRACTIONS 21)"*;
- `research/tarefas/T-077/bundle/prova-contexto.md`, linha de exclusao de
  `research/evidencias/brain/R-13/retratacao.md`: *"chega por legacy/brain/.research/RETRACTIONS.md
  linha 21 e legacy/brain/REGISTRY.md linha 232"*;
- e daí para `research/tarefas/T-077/outbox/resultado.md` §7, linha 562.

Medido por mim sobre a copia congelada
`research/tarefas/T-077/bundle/arquivos/fontes-legadas/brain/REGISTRY.md` (285 linhas):

```bash
grep -n "rbita" research/tarefas/T-077/bundle/arquivos/fontes-legadas/brain/REGISTRY.md
# 65:  - **Artefatos**: .../P-003_investigacao_ecdlp_orbita/
# 136: | C-087 | ... 34 orbitas em 34 passos ...
# 233: | R-13 | "Formula 'exata' de c5(G)/c7 ..." ...
```

`232` e a linha de `R-12` (*"4a lei de C-044: H·T ~ (ln ln X)³"*), que nao contem `orbita` nem
`orbit` — logo o proprio trio de hits que a varredura reporta (65, 136, 232) esta errado no
terceiro elemento. A copia viva `fontes-legadas/brain/REGISTRY.md` da o mesmo resultado, entao
nao e deriva entre congelado e vivo.

**Segundo defeito no mesmo par de frases:** o prefixo `legacy/` nao existe mais no repositorio.
A fonte congelada e `fontes-legadas/brain/...`, e o proprio `prova-contexto.md` a resolve por
esse caminho na tabela de Fontes incorporadas, enquanto a tabela de Exclusoes logo abaixo a
chama de `legacy/`. O mesmo arquivo usa os dois nomes.

## Por que vale

O conteudo de `R-13` que `T-077` usa esta certo — `RETRACTIONS.md` linha 21 e de fato `R-13` e
sustenta inteira a leitura de §7 (erro semantico, identidade formal em `Z[p]`, cinco predicoes
cegas com erro zero). O que falha e a coordenada, e ela falha no lugar exato onde o projeto
mais depende de coordenada: `R-13` e o precedente que o gate de tautologia cita, e a varredura
de precedencia da montagem e o unico controle de ineditismo que o bundle corre. Uma varredura
que reporta a linha errada como hit reporta tambem, implicitamente, que **conferiu** a linha —
e nao conferiu.

O custo de nao consertar: toda tarefa montada com o mesmo texto de varredura herda a
coordenada errada, e a proxima leitura que abrir `REGISTRY.md:232` encontra `R-12`, uma
retratacao de outro objeto, e ou desconfia do numero certo ou aceita o objeto errado. E o
mesmo mecanismo de `OP-093` (a varredura de `R-13` cobria unicode e ASCII e nao LaTeX) num
degrau anterior: ali faltava grafia, aqui falta conferir o hit que a varredura declara ter.

## Custo estimado

Baixo, e e de texto. Trocar `232` por `233` nos dois artefatos do bundle e no §7 da entrega, e
trocar `legacy/` por `fontes-legadas/` nas duas ocorrencias de `prova-contexto.md` e na de
`instrucoes.md`. Nenhum numero da entrega depende disso e nenhuma medicao precisa ser refeita.

O que a torna mais cara que o conserto pontual: se a linha `232` foi escrita por
`portao-precedencia.js` e nao a mao, o defeito e da ferramenta e cabe conferir se ela reporta
o numero de linha do hit ou o da linha anterior — ai o conserto alcanca todo bundle montado por
ela, nao so o de `T-077`.

## Criterio de morte

Falha se, aberta a copia congelada
`research/tarefas/T-077/bundle/arquivos/fontes-legadas/brain/REGISTRY.md`, a linha 232 contiver
a entrada de `R-13` — porque entao a coordenada do bundle esta certa e quem errou fui eu.
Falha tambem se a varredura que produziu o trio `(65, 136, 232)` tiver sido corrida contra uma
versao do arquivo com numeracao diferente da congelada e isso estiver declarado em algum lugar
do bundle, porque entao e deriva declarada e nao afirmacao errada.

## Busca de duplicata

Buscado em `research/oportunidades/`: `grep -l -i "R-13"` (17 arquivos) e varredura dos titulos
por `REGISTRY`, `retratacao`, `linha ` e `legacy`. Encontrados e descartados como objeto
diferente:

- `OP-093` — a varredura de retratacao cobre o simbolo em unicode e ASCII mas nao em LaTeX.
  Mesma familia (controle de precedencia de `R-13` subconta), mas mede **grafia nao coberta**,
  nao **coordenada errada de hit reportado**;
- `OP-137` — as duas copias do ledger de retratacoes divergem em texto em 8 das 13. Mede
  divergencia entre `REGISTRY` e `RETRACTIONS`, nao a numeracao de linha citada por um bundle;
- `OP-033`, `OP-034`, `OP-053`, `OP-057`, `OP-127`, `OP-136` — defeitos internos do `REGISTRY`
  (subcontagem, incoerencia de linha 101, retratacao afirmada e nao registrada). Nenhum toca a
  citacao que a montagem de `T-077` publica;
- `OP-247` — o portao de precedencia mede simbolo e nao forma. E sobre o **criterio** da
  varredura; este e sobre a **coordenada** que ela reporta.

Nenhuma oportunidade aberta cobre o fato medido aqui.

## Decisão

**Aceita pelo planejador em 2026-09-23 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

Sem tarefa nova: o conserto cai dentro da entrega de `T-077`, que está `bloqueada` e viva (`grep estado_operacional`). Vai na reentrega depois do reescopo pelo `diretor`. Uma tarefa separada duplicaria `T-077`. **Não criar tarefa derivada enquanto `T-077` estiver viva.** Quem concluir a reentrega encerra esta OP. O conserto é trocar a coordenada `232` por `233` e o prefixo `legacy/` pela raiz durável, na entrega.

Seis perguntas: (1) vivo pela leitura; (2) morte observável (abrir a cópia congelada, linha 232); (3) artefato existe; (4) sem duplicata; (5) conserto nomeado; (6) cabe.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
