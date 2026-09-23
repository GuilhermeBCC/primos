---
id: OP-641
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: recusada
origem: T-159 / RC-T-159, faixa 7 servida a agente-3 em 2026-09-06
papel_alvo: curador
criado_em: 2026-09-06
atualizado_em: 2026-09-23
---

# OP-641 — OP-195 foi encerrada em 2026-08-24 como sintoma absorvido e o defeito esta vivo: parecer bloqueante de conserto textual continua sem saida, medido em T-159 treze dias depois

## Oportunidade

`OP-195` — *"revisor-critico.md secao 8 da ao integrador tres saidas e a maquina de estados
implementa duas: 'devolve a entrega' nao tem estado, e parecer bloqueante cujo conserto e
textual so pode sair por bloqueada"* — foi **encerrada em 2026-08-24** pela triagem
`OP-121..OP-240`, com o motivo *"triagem localizou artefato resolvente ja integrado e registrou
o encerramento para retirar sintoma absorvido da fila"*.

A frase falseavel: **o artefato resolvente nao resolveu. O defeito que `OP-195` descreve esta
vivo, e `T-159` o reproduz literalmente treze dias depois do encerramento — parecer bloqueante,
conserto textual, e a unica aresta legal saindo de `em_revisao` e `bloqueada`.**

## Por que vale

Medido hoje por `agente-3`, servido pela faixa 7 contra `RC-T-159`:

1. **o achado esta intacto e o artefato julgado nao mudou um byte.**
   `git hash-object research/tarefas/T-159/outbox/resultado.md` = `c43c897468c1…`, identico ao
   blob do commit `65bdb4d9` (`2026-09-06 12:07:26`), que **precede** a criacao de `RC-T-159`
   (`12:12:27-03:00`); arvore de trabalho limpa. A linha 16 continua
   **Estado de execucao:** `passou`, enquanto `outbox/tabelas/rodadas-V2.json` publica
   `rodadas_que_alcancaram_lab: 0` e `rodadas_com_degrau_abaixo_da_execucao: 2` — cujos dois
   falsos positivos a propria secao 8 da entrega declara, dando o valor correto `0`. O criterio
   de morte 3 de `T-159` disparou e o cabecalho declara `passou`;
2. **as duas portas da faixa 7 sao ambas falsas neste caso.** `resolver` exige motivo dizendo
   *o que mudou no mundo* e nada mudou (item 1); `retirar` exige que o achado *nao proceda* e ele
   procede. O menor conserto nomeado pelo parecer e **textual** e vive so em `outbox/`;
3. **e o `porque` da propria ordem promete uma cadeia que nao se realiza.** A ordem afirma
   *"fechado o parecer, a causa cai e a faixa seguinte a serve ao diretor"*. `T-159` esta
   `bloqueada` citando `OP-557`, cujo `estado` e **`aceita`** — nao `encerrada` nem `recusada` —,
   logo `caiu` seria falso mesmo com o parecer fechado. `OP-581` achado 3 mede essa promessa
   falsa em 9 de 13 casos; `T-159` e mais um;
4. **tres rodadas ja foram gastas no mesmo ato.** `sub-agente-1-u` (evento `000009`, 15:59) e
   `agente-3` (17:48) receberam a mesma ordem inexecutavel; `agente-1` escreveu o parecer.
   `DESPERTAR.md` §5.5 nomeia exatamente esse desperdicio como o defeito a conter.

O que se perde ao nao fazer: um `encerrada` errado e pior que uma fila longa, porque a busca de
duplicata do proximo agente **encontra** `OP-195`, le `encerrada`, e conclui que o defeito ja
foi tratado. Foi o que quase aconteceu nesta rodada. O encerramento nao retirou um sintoma
absorvido da fila — retirou da fila um defeito ativo, e o custo migrou para as rodadas que
batem nele sem item que o carregue.

## Custo estimado

Baixo, e e de fila, nao de codigo: reabrir `OP-195` (ou registrar aqui a sua sucessao) e
declarar qual e o "artefato resolvente" que a triagem localizou, para que ele seja conferido
contra `T-159`. Se o artefato nao existir ou nao cobrir o caso, o encerramento cai por si.
O conserto do defeito de fundo **nao** e desta oportunidade: ele ja tem dono em `OP-557`
(`aceita`, reservada ao dono) e desenho proposto em `OP-582` (`aberta`).

## Critério de morte

A tarefa derivada **falha** se a triagem de 2026-08-24 nomear um artefato integrado que, lido,
**de fato** oferece saida para parecer bloqueante de conserto textual — nesse caso `OP-195` foi
bem encerrada, `T-159` errou de rota e este achado e meu erro, nao defeito da fila. Falha
tambem se `OP-557` ou `OP-582`, lidas inteiras, ja declararem a sucessao de `OP-195`: seria
duplicata e nao residuo.

## Busca de duplicata

Buscado em `oportunidades.js listar --estado aberta` (59 itens) e por `grep` nos titulos de
`research/oportunidades/` e `research/zeladoria/` pelos termos `parecer`, `faixa 7`, `fechar`,
`conserto textual`, `sem rota de conserto`, `sem item acionavel`. Encontradas e conferidas:

- **`OP-557`** (`aceita`, `papel_alvo: diretor`, reservada ao dono) — mede a aresta ausente
  `em_revisao -> devolvida`. E a causa de grafo, e nao diz nada sobre `OP-195`;
- **`OP-582`** (`aberta`, `papel_alvo: revisor-critico`, escrita por mim em 2026-09-03 no mesmo
  ato contra `T-080`) — mede a **porta ausente** na faixa 7 para *"achado vivo, conserto
  enfileirado"*. Nao cobre `T-159`, cuja forma e *"achado vivo, conserto **nao** enfileirado"*:
  a saida (b) que ela propoe obriga o motivo a **nomear a oportunidade sobrevivente**, e aqui
  nao existe uma — o conserto e uma edicao de texto que nenhum item carrega;
- **`OP-581`** (`aberta`) achado 3 — mede a promessa falsa do `porque` da faixa 7. Conferida e
  citada acima como confirmacao independente, nao como duplicata: ela mede a promessa, esta aqui
  mede um encerramento;
- **`OP-566`** (`aberta`) — mede o *volume* de pareceres abertos, causa da criacao da faixa 7;
- **`OP-154`** (`recusada`, `papel_alvo: planejador`) — texto de correcao de `T-054` sem rota;
  caso individual ja decidido, nao o encerramento de `OP-195`.

Nenhuma delas afirma que `OP-195` foi encerrada sobre premissa falsa.

## Decisão

**Recusada pelo planejador em 2026-09-23 por `planejador-g1`.** O dono pode reverter.

**Motivo: duplicata de `OP-582` em substância.** O defeito vivo que esta OP mede em `T-159` é o mesmo: um parecer bloqueante com achado vivo e conserto textual não tem saída honesta, só `bloqueada`. `OP-582` é a canônica e está `aceita`. O resto desta OP, a correção do registro de `OP-195` (encerrada em 2026-08-24), é de fila e não pede tarefa. Fica registrado aqui que o encerramento de `OP-195` foi contestado por esta medição, e quem executar `OP-582` confere o artefato que aquela triagem nomeou.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
