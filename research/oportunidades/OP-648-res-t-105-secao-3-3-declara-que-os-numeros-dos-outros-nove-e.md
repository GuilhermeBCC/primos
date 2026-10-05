---
id: OP-648
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-105 / RC-T-105 achado 1 (bloqueante, agente-3)
papel_alvo: agente-cientifico
criado_em: 2026-09-07
atualizado_em: 2026-10-05
---

# OP-648 — RES-T-105 secao 3.3 declara que os numeros dos outros nove estados nunca foram publicados por ninguem, e as sete projecoes congeladas do proprio bundle os publicam: conferidas, 30 de 204 celulas divergem e o T de 15/ago esta 12h01 adiantado (9/30 celulas no instante declarado contra 30/30 em 2026-08-15T16:16Z)

## Oportunidade

A secao 3.3 de `RES-T-105` justifica ancorar so o estado `criada` com uma afirmacao de
ausencia — *"os numeros dos outros nove estados [...] nunca foram publicados por ninguem"* —
e a fonte que a refuta esta congelada dentro do proprio bundle da tarefa: as sete
`bundle/arquivos/research/projecoes/retrospectiva-2026-08-{12,13,14,15,16,18,19}.md`
publicam, na secao *"Vazao"*, uma tabela `horas | passagens | media` para os **dez** estados.
Conferindo-as (204 celulas: 9-10 estados x 3 colunas x 7 pontos), 174 batem e **30 divergem**,
concentradas em 15/ago (21) e 19/ago (8). A causa medida e o ponto, nao a varredura: o `T`
declarado para 15/ago (`2026-08-15T04:15Z`) reproduz 9 das 30 celulas, e
`2026-08-15T16:16Z` reproduz **30 de 30** — 12 horas e 1 minuto de adiantamento. Que 16/ago
feche 30/30 no instante declarado mostra que o metodo funciona.

## Por que vale

O conserto e de duas linhas e nao exige medicao nova, mas o que ele move e publicado:
a secao 7.3 cai de `2,04 x 1,62` para `1,61 x 1,55` (a diferenca vai de `0,42` para `0,06`,
e o exemplo deixa de ilustrar o que dizia ilustrar), e a contagem da secao 7.1
(*"8 das 14 travessias nao-top-1 com `media_horas <= 1h`"*) muda porque em 15/ago corrigido
`contexto_pronto` sai do piso (`0,4 -> 2,5`) e `em_revisao` tambem (`0,1 -> 0,9`).

Nao fazer custa mais do que a propria entrega: `T-162` e `T-163` foram confirmadas nesta
mesma rodada e **as duas recontam travessias a partir das tabelas por ponto de `RES-T-105`**.
Enquanto 15/ago estiver no instante errado, elas herdam o erro — o aviso ja esta escrito na
secao *Oportunidades* de `RC-T-105`, mas nada no fluxo o impoe.

O `T` de 15/ago nao nasceu aqui: veio de `RES-T-072` secao 2, e a secao 1 de `RES-T-105`
declara que os oito `T` *"nao foram decididos por mim"*. O defeito nao e te-lo usado; e ter
afirmado que a unica conferencia capaz de audita-lo era impossivel quando ela custava um
`grep` dentro do bundle. O ponto passou na ancoragem porque a ancoragem so olha `criada`,
cujos tres valores (`808 | 41 | 19,7`) sao estaveis na janela e batem nos **dois** instantes.

## Custo estimado

Baixo, e ja delimitado por quem mediu: (a) trocar a clausula de ausencia por
*"que as sete projecoes congeladas publicam, e que confiro abaixo"* e colar a tabela de 204
celulas — o dado ja existe no bundle; (b) recomputar a coluna de 15/ago com
`T = 2026-08-15T16:16Z`, ou declarar o ponto como nao-auditavel. A varredura ja roda nesse
instante sem alterar `outbox/codigo/varredura-estados.js`. O que encarece e a jusante: se
`T-162`/`T-163` ja tiverem contado, a recontagem tambem entra.

Fica **fora** desta oportunidade o achado 2 de `RC-T-105` (`maior`): `media_horas_fechadas`
e computado em `varredura-estados.js:124` e nunca lido, e sob o denominador simetrico o
conjunto muda em 4 dos 8 pontos, com `contexto_pendente` (o estado de maior distorcao do
corpus, `r = 5,12` em 19/ago) invisivel na entrega. Ele esta registrado no parecer com
menor conserto proprio e viaja com a tarefa; nao abro fila separada para ele.

## Critério de morte

Rodar `node outbox/codigo/varredura-estados.js` com `T = 2026-08-15T16:16Z` e comparar,
celula a celula, contra a secao *"Vazao"* de
`bundle/arquivos/research/projecoes/retrospectiva-2026-08-15.md`. **Se as 30 celulas do ponto
nao fecharem 30/30 nesse instante**, a causa nomeada aqui (offset de 12h01 no `T`) esta
errada, o conserto de duas linhas nao e suficiente, e esta oportunidade falhou como escrita —
o defeito seria da varredura ou da projecao, nao do ponto.

## Busca de duplicata

`grep -ril "T-105" research/oportunidades/` devolve 8 oportunidades distintas, conferidas uma a uma:
`OP-368`, `OP-431`, `OP-434`, `OP-443`, `OP-452` (todos sobre `propor.js`, classe e
front matter), `OP-642` (`fila-parada` reporta so o topo de um ranking), `OP-643` (o controle
shuffle nao separa a multiplicidade) e `OP-645` (o corpo `## Instrucoes` de `tarefa.md`
truncado pelo reescopo de `OP-452`). **Nenhuma toca a afirmacao de ausencia da secao 3.3 nem
o instante de 15/ago.** `RC-T-105` declara explicitamente *"nao abro oportunidade nova para o
achado 1 [...] a porta certa e a devolucao, nao a fila"*; ela existe porque a saida que o
codigo oferece a um parecer bloqueante em `em_revisao` e `bloqueada --oportunidade`
(`tarefas.js`, comentario de `BLOQUEAVEIS`), e sem este registro a medicao morreria na pasta.

## Decisão

**Aceita pelo planejador em 2026-09-23 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

Sem tarefa nova: `T-105` está `bloqueada` por esta OP (último evento de bloqueio, campo `oportunidade`), e o conserto é a reentrega de `T-105` depois do reescopo pelo `diretor` (`FLUXO.md` §3-ter), ou a decisão dele de cancelar ou decompor. Uma tarefa separada duplicaria `T-105`. `aceita` não trava o portão `BLOQUEIO_AINDA_ABERTO`, que só barra `aberta` (comentário de `despertar.js` perto da linha 658). **Não criar tarefa derivada enquanto `T-105` estiver viva.** Quem concluir a reentrega encerra esta OP.

Seis perguntas: (1) vivo pela leitura da OP: 30 de 204 células medidas pelo autor, não reexecutei; (2) morte observável (`varredura-estados.js` com o `T` corrigido); (3) o dado está no bundle de `T-105`; (4) sem duplicata: `OP-643` e `OP-650` são outros achados sobre `RES-T-105`; (5) conserto de duas linhas nomeado; (6) cabe.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
