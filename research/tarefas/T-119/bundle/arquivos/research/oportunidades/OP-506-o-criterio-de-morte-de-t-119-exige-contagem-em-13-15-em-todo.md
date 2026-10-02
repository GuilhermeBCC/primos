---
id: OP-506
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-119
papel_alvo: planejador
criado_em: 2026-08-27
atualizado_em: 2026-08-30
---

# OP-506 — o criterio de morte de T-119 exige contagem em [13,15] em todo o eixo 5..30 e RC-T-116, a revisao que o confirmou, ja publicava contagem(9)=9: medido agora, fica na faixa em 7 dos 26 pisos e fora em 19

## Oportunidade

O criterio de morte de uma tarefa tem de poder disparar no instante em que a tarefa e criada; o
de `T-119` nao podia, e o numero que o falsifica estava no mesmo documento que o confirmou.

## Por que vale

O criterio de morte de `T-119`, integral em `research/tarefas/T-119/tarefa.md`, exige que a
contagem fique em `[13, 15]` em TODA a faixa de piso de 5 a 30. Ele veio da proposta 2 do
executor de `T-116`, escrita antes de `RC-T-116` existir, e foi confirmado no ato de
`RC-T-116` — que, na tabela do proprio achado 1, publica `contagem(9) = 9`. O piso `9` esta
dentro da faixa varrida e `9` esta fora de `[13, 15]`: **o antecedente ja era falso no instante
da criacao, pelo numero que estava no documento que a criou**. `RC-T-116` chega a escrever, na
nota 1 das Oportunidades, *"T-119 nao vai falhar ... a contagem vai de 7 (piso 5) a 18 (piso
20), e sai da faixa nos dois extremos"* — e confirma a proposta mesmo assim.

Medido em `research/tarefas/T-119/outbox/tabelas/curva_piso_c1.csv` (26 linhas): a contagem fica
em `[13, 15]` em **7** dos 26 pisos (`p = 10` a `p = 16`) e fora em **19**. O criterio nao pode
disparar em ponto nenhum do eixo.

GANHO CONCRETO: um passo de conferencia na confirmacao de proposta — quem confirma uma proposta
le os achados do parecer em que a confirma e recusa criterio de morte que algum deles ja
falsifica. Custa uma leitura do documento que acabou de escrever.

O QUE SE PERDE AO NAO FAZER: tarefa que nao pode falhar pelo proprio criterio. O executor gasta
a rodada declarando que o nao-disparo nao e evidencia (`RES-T-119` secoes 1.1 e 9), e leitor
apressado le o `passou` como se o criterio tivesse sido testado. E fabricar carimbo barato pela
porta da formulacao em vez da promocao.

## Custo estimado

Baixo. E regra de conferencia no ato de confirmar proposta, nao ferramenta nova. O material para
escreve-la ja existe: `T-119` e o caso medido de ponta a ponta.

## Critério de morte

Se, varrendo as propostas confirmadas ate hoje, nenhuma alem da que gerou `T-119` tiver criterio
de morte falsificado por achado do mesmo parecer que a confirmou, entao `T-119` e caso isolado e
nao justifica passo de processo — a tarefa derivada **falha**, e o conserto se resume a corrigir
a formulacao de `T-119`.

## Busca de duplicata

Buscado em `research/oportunidades/` por `criterio de morte` e pelas abertas com
`papel_alvo: planejador`. `OP-489` (contradicao prefixo/sufixo do `objetivo`, tambem
`papel_alvo: planejador`, tambem originada em `RC-T-116`) e vizinha mas nao a mesma: ela e sobre
o enunciado do objetivo, esta e sobre o criterio de morte e sobre o ato de confirmar. Nenhuma
duplicata encontrada.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
