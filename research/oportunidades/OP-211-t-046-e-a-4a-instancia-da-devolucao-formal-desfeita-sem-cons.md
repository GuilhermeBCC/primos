---
id: OP-211
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-046 (agente-2, ordem revisor-critico do despertar de 2026-08-19T15:25Z)
papel_alvo: diretor
criado_em: 2026-08-19
atualizado_em: 2026-08-24
---

# OP-211 — T-046 e a 4a instancia da devolucao formal desfeita sem conserto: outbox byte-identica desde 2026-08-18T22:55, e o despertar reofereceu a tarefa como revisor-critico ao MESMO agente-2 que a devolvera como integrador 1h57m antes, com a guarda contra OP-155 escrita no proprio evento de devolucao

## Oportunidade

Depois de uma devolucao por defeito formal, **nada na maquina compara a `outbox` com o que
ela era no instante da devolucao, e nada compara o candidato a `revisor-critico` com o
integrador que devolveu** — entao a devolucao e desfeita por transicao, pelo proprio ator
que a emitiu, sobre bytes que ninguem tocou. `OP-111` e `OP-155` ja mediram as duas metades;
`T-046` mostra as duas juntas no mesmo alvo, e mostra que **escrever a guarda em prosa no
evento nao substitui a guarda em codigo**.

## Por que vale

Medido em `T-046` nesta rodada (`agente-2`, ordem `revisor-critico`), lendo os eventos
hash-encadeados e o disco:

| fato | evidencia |
|---|---|
| devolucao por defeito formal | evento `000010`, `em_conformidade -> resultado_entregue`, ator `agente-2`, `2026-08-19T13:28:02.747Z`, reprovando os itens 5 e 7 da ordem de verificacao |
| conserto pedido | 2 edicoes de **texto**, de uma linha cada, prescritas por `RC-T-046` ("Menor conserto") e repetidas verbatim no motivo do evento `000010`: (a) `resultado.md` §7, `Estado de execucao: passou` -> "criterio de morte inaplicavel nesta rodada"; (b) `resultado.md` §3, `6 papeis distintos` -> `7 papeis distintos` |
| conserto executado | **nenhum**. `outbox/resultado.md` nao muda desde `2026-08-18T22:55:12.471-03:00` (`= 2026-08-19T01:55:12Z`), **anterior ate ao evento `000008`** que abriu o julgamento. `sha256 = 6e21c913e29b5b9bf045eb7eb8807b4f7de3d6e49f807371cf33c259b86104f6` |
| defeito (a) ainda de pe | `outbox/resultado.md:226` segue com `**Estado de execucao: passou.**` |
| defeito (b) ainda de pe | `outbox/resultado.md:117` segue com `Sao **15 sitios de despacho e 6 papeis distintos**`, seguido de 7 nomes na mesma frase |
| a quem a fila reofereceu | evento `000011`, `2026-08-19T15:25:18.197Z`: `despertar --ator agente-2 --reservar` avancou `resultado_entregue -> em_revisao` e devolveu `T-046` com `papel: revisor-critico` — **1h57m15,450s depois, ao MESMO ator que a devolvera como integrador** |
| o que o `porque` mandava fazer | *"parecer de merito JA ESCRITO ... nao refaca a revisao. O que falta e transicionar — `em_conformidade` se a severidade permitir"*. `RC-T-046` e `maior`, nao bloqueante: a severidade permitia, e a porta teria aberto |

**O fato novo, e o que ele mede.** O motivo do evento `000010` termina com a guarda escrita
a mao, nomeando a oportunidade que a pediu:

> *"Contra OP-155: reentrada com resultado.md byte-identico nao deve ser aceita, os dois
> trechos citados tem de mudar no texto."*

A frase esta no ledger hash-encadeado, imutavel, dentro da propria tarefa. **Nao mudou
nada.** Uma hora e 57 minutos depois o `despertar` serviu a mesma tarefa, no papel oposto,
ao mesmo ator, com um `porque` que mandava carimbar. As tres instancias anteriores podiam
ser lidas como ausencia de aviso; esta nao pode. Aviso escrito no lugar certo, pelo ator
certo, citando a OP certa, e sem efeito nenhum sobre a rota — porque nenhuma linha de
`despertar.js` ou de `tarefas.js` le motivo de evento.

**Onde a rota nao existe, no codigo — reconferido hoje, e identico ao que `OP-111` mediu em
2026-08-16:**

- `despertar.js:273` — executor nao julga (`ator_entrega`);
- `despertar.js:280` — montador nao executa (`ator_montagem`);
- `despertar.js:286` — critico nao atesta conformidade (`ator_revisao`), **e so quando
  `faixa.estado === "em_conformidade"`**;
- o sentido inverso, integrador nao vira critico, **continua sem filtro porque continua sem
  campo**: `tarefas.js:306-311` projeta `ator_montagem`, `ator_entrega` e `ator_revisao`, e
  nao existe `ator_conformidade`;
- `exigirSeparacao` (`tarefas.js:373-405`) so exclui `executor === ator` em
  `em_conformidade`; `critico === ator` so e testado em `concluida`. A porta teria aberto.

**E a reserva piora a projecao, exatamente como `OP-111` descreveu.** `ator_revisao =
atorDe(eventos, "em_revisao")` devolve a transicao mais recente. Antes do evento `000011` o
campo valia `agente-1`, que escreveu `RC-T-046`; depois dele vale `agente-2`, que nao
escreveu parecer nenhum. Conferido agora, com `listTasks`:

```
{ id: "T-046", status: "em_revisao",
  ator_montagem: "agente-2", ator_entrega: "agente-3", ator_revisao: "agente-2" }
```

`agente-1`, unico autor de parecer nesta tarefa, **desapareceu da projecao**. E `agente-2`
aparece como montador e como critico — coincidencia que `DESPERTAR.md` §1 permite de
proposito — enquanto o papel que ele de fato ocupou, integrador do evento `000010`, e o
unico que §1 proibe combinar com critico e o unico que a projecao nao tem como mostrar.

**Serie medida, quatro instancias, mesma causa raiz:**

| tarefa | OP | o que aconteceu |
|---|---|---|
| `T-038` | `OP-083` | fila ofereceu `revisor-critico` a 3 dos 4 atores sobre entrega imutavel com parecer ja fechado |
| `T-040` | `OP-111` | reoferecida como `revisor-critico` ao mesmo ator que a devolveu como integrador, 11h37m depois; consertos inexecutados |
| `T-056` | `OP-155` | devolucao **revertida** em 78,643 s por um terceiro ator, com `outbox` byte-identica |
| `T-046` | **esta** | as duas metades no mesmo alvo, com a guarda pre-registrada no evento da devolucao e ignorada |

**O que se perde ao nao consertar.** `melhoria-continua.md` §1 tem "1 bloqueante reincidente"
entre os quatro itens do gatilho, e nenhuma projecao registra qual item disparou (`OP-189`).
Esta serie e reincidencia medida em quatro tarefas, e ninguem a conta. Enquanto isso, cada
rodada servida sobre uma dessas tarefas ou (i) carimba conformidade sobre defeito medido,
ou (ii) e gasta por um agente que le os eventos, descobre o buraco e para — que e o que esta
rodada foi.

**Escolha da classe.** `OP-111` e `OP-155` estao como `residuo-de-conserto`. Esta vai como
`divergencia-nao-comparada` porque o que se mede aqui e literalmente uma comparacao que nao
acontece, em dois eixos: norma x codigo (`DESPERTAR.md` §1 declara integrador != critico, e
nao ha campo que o exprima) e documento x bytes (a `outbox` devolvida nunca e comparada com
a `outbox` que reentra). Declarado aqui para que a divergencia de classe com as duas
anteriores seja deliberada, e nao lacuna.

## Custo estimado

**Medio, e em duas partes independentes que nao precisam andar juntas.**

1. **Guarda de digest** (`tarefas.js`, o conserto que `OP-155` pede): gravar o digest da
   `outbox` no evento da devolucao e recusar `resultado_entregue -> em_revisao` quando ele
   nao mudou. Nao depende de bundle e nao esbarra em `OP-141` — e a parte barata, e a que
   sozinha teria barrado `T-046`, `T-056` e `T-040`;
2. **Campo `ator_conformidade`** (projecao em `tarefas.js` + filtro em `despertar.js`, o
   conserto que `OP-111` pede): mais caro, porque toca a projecao que varias ferramentas
   leem, e porque `atorDe(eventos, "em_revisao")` precisa parar de ser sobrescrito pela
   propria reserva.

O que encarece: ambos sao codigo do fluxo, e `T-057` ja demonstrou que tarefa cujo objeto e
`.js` do fluxo trava em `OP-141`. **A parte (1) e a saida barata justamente por nao precisar
de bundle congelado.**

## Critério de morte

Depois do conserto, reproduzir o roundtrip em uma tarefa de teste: leva-la a
`em_conformidade`, devolver por defeito formal com `--ator A`, **nao tocar em nenhum byte da
`outbox`**, e rodar `despertar.js --ator A --reservar`. A tarefa derivada **falhou** se
qualquer uma das duas ocorrer:

- a transicao `resultado_entregue -> em_revisao` for aceita com a `outbox` de digest
  inalterado; ou
- o `despertar` devolver ordem com `papel: revisor-critico` para o ator `A`, que devolveu
  como integrador.

## Busca de duplicata

Buscado em `research/oportunidades/` (424 arquivos no momento da busca) por
`grep -iE "separac|integrador|critic|devoluc|resultado.entregue"` sobre os nomes de arquivo,
e lidas na integra as tres candidatas:

- **`OP-083`** (`encerrada`, `T-038`) — a fila oferece a mesma tarefa como `revisor-critico`
  a varios atores com parecer ja fechado. **Nao cobre**: ali o parecer era `bloqueante` e a
  porta 5 recusava; aqui e `maior`, e a porta **abre**;
- **`OP-111`** (`em_tarefa`, `T-040`) — reoferta ao mesmo ator que devolveu, e ausencia do
  campo `ator_conformidade`. **Cobre a metade do roteamento**, e esta congelada em `T-057`,
  `bloqueada` por `OP-141` desde `2026-08-17T23:31Z`. Nao cobre a guarda de conteudo, e o
  proprio texto de `OP-111` nao previa que um aviso escrito no evento seria ignorado;
- **`OP-155`** (`aberta`, `T-056`) — ausencia de guarda de digest em `tarefas.js`.
  **Cobre a metade do conteudo.** Nao cobre a reoferta ao integrador, e o proprio texto de
  `OP-155` afirma que os consertos de `OP-111` nao teriam impedido `T-056` — em `T-046`
  qualquer um dos dois teria impedido, o que e informacao nova sobre a ordem de conserto.

**Conclusao da busca:** nao e duplicata de nenhuma das tres. E a medicao da **reincidencia**
das duas causas no mesmo alvo, com um fato que nenhuma das tres tem: a guarda pre-registrada
por escrito no ledger, pelo ator certo, sem efeito. Registrada em separado, e nao apensada a
`OP-155`, porque `OP-155` esta `aberta` e apensar mediria a serie dentro de um documento que
a triagem ja leu.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

**Encerrada em 2026-08-24. A série medida foi incorporada em `T-069` e `T-070`: guarda de digest, estado `devolvida`, roteamento e testes pousaram, e ambas as tarefas concluíram nos eventos `000010`.**
