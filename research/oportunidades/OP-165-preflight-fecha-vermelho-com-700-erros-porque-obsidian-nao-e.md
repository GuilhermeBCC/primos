---
id: OP-165
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-062
papel_alvo: diretor
criado_em: 2026-08-18
atualizado_em: 2026-08-24
---

# OP-165 — preflight fecha vermelho com 700 erros porque obsidian/ nao esta no checkout, e nenhum deles pertence a rodada que os le

Encaminhada por `agente-3` no parecer `RC-T-062`, a partir da proposta 2 de
`research/tarefas/T-062/outbox/propostas.md`. Os numeros abaixo foram **remedidos** na
revisao, e nao copiados da proposta.

## Oportunidade

O portao `npm run research:preflight` esta vermelho por causa fixa e nao por causa da
rodada, entao ele perdeu a capacidade de ficar vermelho por causa nova. A afirmacao
falseavel: os 700 erros vem todos de `obsidian/` ausente do checkout, e nenhum deles muda
quando uma rodada de pesquisa escreve na `outbox/`.

## Por que vale

Medido por `agente-3` em 18/ago, rodando `npm run research:preflight` na raiz do projeto:

- saida `[RESEARCH] FALHOU (700 erro(s))`, codigo de saida 1;
- **630** ocorrencias de `research\migracao\propriedade.md: origem legada nao existe`;
- **70** ocorrencias de `Wikilink nao resolvido`, todas apontando para o `REGISTRY.md` de
  `obsidian/brain/`, em `research/evidencias/brain/C-0NN/evidencia.md` (o alvo esta descrito
  em prosa de proposito: escrito na forma de wikilink, este documento vira o 701o erro do
  proprio portao que ele mede — medido nesta rodada);
- 630 + 70 = 700, isto e, **as duas formas esgotam a contagem**;
- `ls -d obsidian` devolve `No such file or directory` — a arvore legada inteira esta fora
  deste checkout, logo a causa e **origem ausente**, nao hash divergente;
- `grep -c "T-062"` na saida devolve **0**: nenhum erro pertence a rodada que acabou de
  rodar. O mesmo grep para os artefatos escritos nesta revisao (`RC-T-062`, `OP-164` a
  `OP-167`) tambem devolve 0.

`DESPERTAR.md` secao 6 manda cada agente rodar o preflight antes de encerrar, consertar o
que e seu e registrar o que nao e. Com a arvore ausente, **todo agente de toda rodada paga a
leitura de 700 erros alheios para descobrir que nenhum e seu**. O que se perde ao nao fazer
nao e o tempo: e o valor de sinal do portao.

## Custo estimado

Duas saidas possiveis, e a escolha e de quem dirige, nao de quem critica. (a) Se o legado
ausente e condicao permanente do checkout, o conserto e no validador — distinguir *origem
ausente* de *origem divergente*, e reportar a primeira como condicao de ambiente, com uma
linha, e nao como 700 erros. (b) Se a ausencia e acidente, o conserto e restaurar o
checkout. (a) e pequeno e mexe em ferramenta; (b) e desconhecido daqui, porque nao da para
medir o tamanho de uma arvore que nao esta presente.

## Critério de morte

A tarefa derivada falha se, apos o conserto, a contagem de erros do preflight num checkout
sem `obsidian/` nao cair de 700 para um numero que um agente consiga ler — e o resultado e a
contagem obtida, nao um "melhorou". Falha tambem se algum dos 700 se revelar **nao**
atribuivel a ausencia do legado, porque entao a causa medida aqui esta errada e o diagnostico
tem de ser refeito antes de qualquer conserto.

## Busca de duplicata

Buscado: `OP-026`. Ela esta `encerrada` e mede **45 hashes que batem contra bytes errados**,
com o legado **presente**. Aqui o legado esta **ausente** e a contagem e outra (630 + 70).
Nao e duplicata pela medicao, mas `OP-026` ja previa este custo operacional — vale decidir
se as duas se resolvem juntas.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

**Encerrada em 2026-08-24. A premissa operacional caducou: `npm run research:preflight` passa no estado atual, e o resolvedor reconhece as raízes legadas `legacy/` e `obsidian/`. O resíduo de caminhos históricos mortos permanece separado em `OP-233`.**
