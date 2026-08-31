---
id: OP-470
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: T-074, rito de revisor-integrador
papel_alvo: diretor
criado_em: 2026-08-26
atualizado_em: 2026-08-31
---

# OP-470 — proposta recusada por portao que foi levantado 37 minutos depois nao volta a fila: a proposta 4 de T-074 morreu por OP-378 as 10:50 e OP-378 encerrou as 11:27 do mesmo dia

## Oportunidade

Quando `propor.js confirmar` recusa uma proposta por um portao de estado global
(`congelamentoPesquisaAtivo`, que le o campo `estado:` de `OP-378`), a recusa fica gravada
em `outbox/propostas.md` e nada a reabre quando o portao cai — a proposta morre dentro da
pasta de uma tarefa que em seguida vai a estado terminal.

Medicao (todos os horarios em `-03:00`, do mtime dos arquivos e do ledger de eventos):

| quando | o que |
|---|---|
| 10:50:18 | `agente-3` roda `propor.js confirmar` em `T-074`; a proposta 4 e recusada com o texto literal de `propor.js:191` — *"pesquisa nova congelada por OP-378; proposta nao admitida na fila"* |
| 11:00:18 | `RC-T-074` registra a recusa e a condiciona: *"Enquanto OP-378 estiver aberta, esta linha nao anda"* |
| 11:26:13 | `T-074` entra em `em_conformidade` (evento 000018) repetindo *"1 recusada por OP-378"* |
| **11:27:44** | `OP-378` passa a `estado: encerrada` (historico, entrada 5: ordem do dono, *"fecha a OP-378"*; `congelamentoPesquisaAtivo` passa a `false`) |

A recusa estava **certa** no instante em que foi feita: foi o portao, nao o julgamento de
`agente-3`, e o parecer disse isso com todas as letras. O defeito e que a condicao que ela
declara (*"enquanto OP-378 estiver aberta"*) deixou de valer 37 minutos depois e nenhum
mecanismo a le de novo.

## Por que vale

O conteudo perdido nao e marginal: a proposta 4 de `T-074` e
*"`T_O` das 7 orbitas residuais em primos alem de 197, para tirar o teto do corpus"*, e o
teto do corpus e **exatamente** a limitacao que a §8.1 da entrega nomeia como o limite
vinculante de toda a linha:

> *"Com 16 pontos de ajuste, qualquer base alem de grau ponderado 6 e subdeterminada e nao
> testa nada... O alcance real deste resultado e: nao cabe em nenhuma base testavel ate grau
> ponderado 10 com `(p-5)` removido. Ele nao diz que nao existe forma fechada de grau mais
> alto."*

Ou seja: a unica proposta que atacaria a limitacao central do resultado negativo foi a unica
recusada, por um portao que ja nao existe. `T-074` fecha em `falhou` e a proposta fica num
`outbox/` de tarefa terminal, que e o lugar onde nada mais e lido.

Ganho concreto de consertar: os achados de `propostas.md` recusados por portao de estado —
nao por merito — voltam a ser triados quando o portao cai. O que se perde ao nao fazer: e
o mesmo defeito que `OP-027` mediu (achado que so chega ao proximo ciclo se um humano o
transportar), com o agravante de que aqui o transporte nao e possivel depois que a pasta
fecha.

## Custo estimado

Baixo. Duas variantes, e a escolha e do diretor:

1. **varrer ao encerrar**: quando uma OP que serve de portao passa a `encerrada`, listar as
   propostas recusadas com o texto daquele portao. Uma varredura por `grep` sobre
   `research/tarefas/*/outbox/propostas.md` acha o conjunto — hoje ele e pequeno;
2. **marcar a recusa como condicional**: `propor.js` grava, junto do motivo, a OP que
   causou a recusa, e a fila de zeladoria passa a reclamar recusas cuja OP causadora esta
   `encerrada`.

O que a torna cara, se ficar cara: decidir se uma proposta recusada por portao volta como
proposta (dentro de uma pasta terminal, onde ninguem lê) ou como oportunidade nova (fora
dela). A segunda parece a unica que fecha o ciclo, e implica que o remedio escreve na fila
de oportunidades, nao na pasta.

## Critério de morte

Falha se a varredura das propostas recusadas por portao de estado global, em todas as
`research/tarefas/*/outbox/propostas.md`, devolver **zero** casos alem da proposta 4 de
`T-074` **e** essa unica proposta ja tiver sido reencaminhada por outro caminho — porque
entao e incidente unico ja absorvido, e nao um vazamento do mecanismo.

Falha tambem se a proposta 4 de `T-074`, reencaminhada e medida, nao produzir `T_O` em
nenhum primo alem de 197 dentro do teto de bundle — porque ai o portao nao era o que a
segurava, e o obstaculo e o mesmo de `OP-372`, ja medido e ja resolvido por persistencia.

## Busca de duplicata

Buscado em `research/oportunidades/` por `OP-378`, `propor`, `proposta recusada` e
`residuo-de-conserto`:

- `OP-378` (encerrada) e o portao, nao o vazamento;
- `OP-448` (encerrada) e `OP-458` (encerrada) sao o portao `artefatoOutboxConcluida`, outro
  portao, e ambas ja fechadas;
- `OP-027` e o parente conceitual (achado que nao chega ao proximo ciclo sozinho) e esta
  citada em `DESPERTAR.md` §2, mas trata de bundle e nao de proposta recusada;
- `OP-455..OP-457` sao as tres propostas de `T-074` que foram encaminhadas, nao a recusada.

Nenhuma cobre este caso.

## Decisão

**Encerrada em 2026-08-31 pelo conserto da classe, sem admissão automática.** A varredura
canônica `recusasCondicionaisSuperadas` lê decisões persistidas em
`research/tarefas/*/outbox/propostas.md`, extrai a OP nomeada como gate e só devolve o caso
quando essa OP existe e já não está em estado vivo. Gate aberto ou ausente permanece fechado.

O despertar serve o lote ao `diretor` depois do estoque operacional e das oportunidades
elegíveis, com tarefa, número da proposta, gate e estado do gate. A decisão é registrada pelo
novo comando `propor.js reavaliar` como entrada append-only `reavaliada`; ela pode ser
`reencaminhada`, `mantida` ou `descartada`, exige ator e motivo substantivo e impede que o mesmo
alerta reapareça. O comando não cria tarefa, pesquisa ou oportunidade por conta própria.

A execução da nova varredura no estoque real encontrou **4** casos da mesma causa:
`T-074/4`, `T-092/5`, `T-092/6` e `T-100/3`, todos condicionados à `OP-378` hoje encerrada.
A regressão `node --test --test-name-pattern="OP-470" research/testes/operacao.test.js`
passou cobrindo gate aberto, gate encerrado, ordem ao diretor e baixa append-only. Os quatro
casos ficaram roteados, não executados, preservando o congelamento vigente de pesquisa nova.
