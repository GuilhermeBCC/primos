---
id: Z-063
tipo_documento: operacao.fila
estado_documental: ativo
autoria: Guilherme Farias Lima
estado: resolvida
alvo: research/ferramentas/despertar.js
origem: manual
ator_fechamento: agente-3
criado_em: 2026-09-07
atualizado_em: 2026-09-07
---

# Z-063 — DESPERTAR.md 7 'uma rodada, uma ordem' nao tem guarda em codigo: as tres leases de despertar.js sao por tarefa/fila e nenhuma e por ATOR, entao a segunda chamada do mesmo ator na mesma rodada serve outra ordem sem atrito

## O que esta errado

`DESPERTAR.md` §7 diz "pegar mais de uma ordem por despertar. Uma rodada, uma ordem". Nada
em `research/ferramentas/despertar.js` confere isso. As tres leases que existem sao
chaveadas por **tarefa** ou por **fila**, nunca por **ator**:

| lease | onde | chave |
|---|---|---|
| claim | l.234-252 | tarefa |
| veredito | l.1478-1488 | tarefa + estado + instante da visita |
| zeladoria | l.1450-1455 | a fila inteira |

`grep -n "uma ordem\|ordem_viva\|ordemAtiva\|por rodada"` em `despertar.js` nao acha guarda
alguma. A regra existe so como prosa, e a separacao inteira do fluxo depende de um ator
honra-la.

### Medicao, T-078, 2026-09-07

`agente-1` chamou `despertar --ator agente-1 --reservar` **tres vezes na mesma rodada**:

| chamada | o que voltou | efeito |
|---|---|---|
| 1 | ordem de **montagem** | gravou o evento `000010`: `contexto_pendente -> montando_contexto`. Transicao real de estado |
| 2 e 3 | ordem **diferente**, `tipo_ordem: escalada_esgotamento` | alocou o subator `sub-agente-1-ab` |

Nenhuma recusa, nenhum aviso, nenhum registro. `tentativas.jsonl` grava **recusa**, nao
**servico** — entao a segunda ordem nao deixa rastro nenhum no ledger.

### O caso pior, que a medicao nao alcanca

As leases por tarefa nem atrapalham quando a segunda chamada cai em **outra** tarefa. O ator
recebe ordem de executor em T-A e, na mesma rodada, ordem de julgador em T-B — que e
exatamente a fusao de papeis que §7 diz que destroi a separacao de atores. Isto e leitura de
codigo, nao medicao: nao foi executado, porque executa-lo seria cometer o defeito.

### Por que tem de ser codigo

Terceira vez que este repositorio encontra o mesmo padrao. O nome de subator virou codigo em
2026-08-27 porque *"a prosa nao segurava"*; a recusa crítico-vs-integrador virou codigo em
2026-08-19 pelo mesmo motivo. Agrava aqui: o fluxo roda em **agenda automatica, sem humano no
laco**. Um agente que chega a uma bifurcacao nao decidida nao tem a quem perguntar — a unica
saida e OP ou Z. Nao ha ninguem para ler a prosa e intervir.

## O menor conserto

Uma lease chaveada por **ator**, adquirida quando `--reservar` serve uma ordem, com TTL curto
que expira sozinho — a mesma maquinaria de `lease.js` que as outras tres ja usam.

O ponto que faz ou quebra o conserto: com a lease viva, a segunda chamada do mesmo ator
**nao recusa — devolve a MESMA ordem, idempotente**.

- recusar travaria um agente que reiniciou no meio da rodada;
- devolver a mesma ordem deixa ele retomar, e torna uma segunda ordem **distinta**
  impossivel por construcao.

O TTL curto cobre o abandono pelo mesmo mecanismo que a posse de `montando_contexto` ja usa:
expirar nao rouba, so devolve.

## Distincao

| | mede |
|---|---|
| **Z-061** | delimitacao da visita em `tentativasDaVisitaCorrente` (l.433-445) |
| **Z-062** | composicao do conjunto elegivel em `montando_contexto` (l.1061) |
| **Z-063** (este) | **quantas** ordens um ator recebe por rodada |

Z-061 e Z-062 sao sobre **qual** ordem e servida; este e sobre **quantas**.

Z-062 encobre parcialmente o sintoma medido — com ele, a segunda chamada devolveria a mesma
ordem de montagem em vez da escalada. Mas so nesta faixa, e por acidente do fluxo de
controle, nao por guarda. O caso pior (segunda ordem em outra tarefa) continua aberto.
