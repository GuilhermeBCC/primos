---
id: OP-183
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-055 (parecer RC-T-055, achado 1, bloqueante)
papel_alvo: diretor
criado_em: 2026-08-18
atualizado_em: 2026-08-24
---

# OP-183 — o unico exemplo de falsificador executado de T-055 (ansatz de Jacobi, OP-107) produz sucesso nos casos de resposta conhecida e falha nos desconhecidos, invertendo a definicao de controle positivo da propria entrega, e OP-107 mede seus artefatos como ausentes do repositorio

## Oportunidade

A §6.2 da entrega de `T-055` define falsificador **executado** como aquele que exibe um
**controle positivo** — o mesmo procedimento, aplicado a um **caso de resposta conhecida**,
**produz o resultado de falha** — e em seguida apresenta o ansatz de Jacobi de `OP-107` como o
único caso concreto que a satisfaz. Ele não satisfaz: nos casos de resposta conhecida (`c₃`,
`c₄`) o procedimento **fecha** (sucesso), e a falha aparece em `c₅`/`c₆`, que são os casos de
resposta **desconhecida**. Isso é controle **negativo**. Além disso, `OP-107` — única fonte do
exemplo, congelada no bundle — declara em letra própria *"Nada aqui foi verificado"* e mede os
commits (`cdd5790`, `5ae771b`), os scripts (`claim_c6.py`), o relatório (`c6_report.json`) e a
árvore `descobrir-algo-novo/` como **ausentes deste repositório**, com `git cat-file` não
resolvendo nenhum dos hashes.

Consequência: o critério de morte 3 de `T-055` foi declarado *não disparado* apoiado numa
instância que (i) contradiz a formulação que deveria instanciar e (ii) é, pela definição da
própria entrega, falsificador **imaginável** — alguém declarou que rodou e o artefato não existe
para conferir. A prática (b) proposta pela tarefa existe exatamente para barrar *"declarou que
rodou"*, e está justificada por uma instância que ela mesma barraria.

## Por que vale

O conserto é de **redação**, não de reexecução, e devolve à prática (b) uma justificativa
coerente — mais forte que a atual, porque passa a apoiar-se num exemplo negativo **medido** em
vez de um exemplo positivo **alegado**:

1. na §6.2, reclassificar o ansatz de Jacobi como falsificador **imaginável** (*"o relatório
   externo declara ter executado; `OP-107` mede os artefatos como ausentes e nada foi
   verificado"*), usando-o como ilustração do que (b) **recusa**;
2. declarar que **nenhuma instância satisfeita de (b) foi encontrada no corpus medido**, e que o
   critério de morte 3 se decide pela formulação isolada — que continua não-vazia, justamente
   porque o exemplo negativo mostra que ela morde.

O que se perde ao não fazer: `T-055` fica parada em `bloqueada`, e os três critérios de morte
que **sobreviveram** à revisão (1 e 2 não disparam, com base reproduzível) não chegam a lugar
nenhum. A tarefa não é ruim — é um degrau que está mal apoiado.

## Custo estimado

Baixo: duas frases na §6.2 e uma declaração de ausência de instância. Não exige abrir artefato,
rodar script nem reexecutar medição. O que a encarece é apenas o rito — a entrega está fechada,
então o conserto passa por reescopar `T-055` (`contexto_pendente`) ou decompor em filha, decisão
que é do `diretor`.

Os achados 2 (`maior`), 3 (`maior`) e 4 (`menor`) de `RC-T-055` viajam junto se o reescopo os
absorver: são reescrita de escopo nas §§4.1, 8 e 7.3 e a lista literal das 20 grafias na §3.
Nenhum deles impede integração depois que o achado 1 cair.

## Critério de morte

A tarefa derivada falha se, ao reler a §6.2 corrigida, **ainda existir alguma afirmação de que
alguma instância do corpus satisfaz (b)** sem que o artefato correspondente exista e seja
regenerável no repositório — isto é, se o conserto trocar um exemplo alegado por outro exemplo
alegado. Medição: para toda instância citada como *executada* na §6.2 reescrita, o script e a
saída têm de resolver no repositório (`git cat-file` / caminho existente). Uma que não resolva
mata a tarefa.

## Busca de duplicata

Comando rodado, e a saída inteira:

```
grep -rliE 'falsificador|controle positivo|ansatz' research/oportunidades/*.md
OP-107  aberta   OP-121  em_tarefa   OP-135  aberta
OP-164  aberta   OP-172  aberta      OP-181  aberta
```

Seis vizinhas, nenhuma duplicata, e o motivo de cada uma:

- `OP-107` — é a **fonte** medida, não o defeito: ela registra que os artefatos do ansatz de
  Jacobi não existem neste repositório. Esta OP mede o **uso** dessa fonte, em `T-055`, como
  prova de que a formulação de (b) não é vazia;
- `OP-164` — *"controle positivo entra como prova de poder sem que ninguém meça se o mutante é
  degenerado"*, medida em `T-062`. Mesmo **eixo** (controle positivo mal aplicado), alvo e falha
  distintos: lá o mutante é degenerado, aqui o controle está **invertido** e a instância não foi
  verificada. Vizinha próxima, não duplicata;
- `OP-181` — controle positivo que se perde porque, em base prima, as duas colunas viram a mesma
  conta. Também é controle positivo defeituoso, também em outro alvo, e a falha é *degenerescência
  silenciosa*, não inversão;
- `OP-172` — orçamento de contagem no extremo caro da faixa. Casa o grep por *poder*/*teste*,
  assunto distinto;
- `OP-121` (`em_tarefa`) — é a oportunidade que **originou** `T-055`. Não é duplicata: é o
  ancestral cuja entrega esta OP mede;
- `OP-135` — `planejar.js` lê `meta.papel` e `oportunidades.js` grava `papel_alvo`. Defeito de
  rota, não de mérito. **Registro que ele alcança esta OP**: o `papel_alvo: diretor` declarado
  aqui pode não ser lido por quem cria a tarefa derivada, e nesse caso esta OP chega por
  `T-055`/`OP-107` no segundo sinal, ou não chega.

Nenhuma cobre o achado 1 de `RC-T-055`. Sem esta, a medição morreria dentro da pasta de `T-055`
e quem fosse decompor recomeçaria do zero.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

**Encerrada em 2026-08-24. `T-095` executou o falsificador no repositório, conferiu as âncoras `k=3,4`, testou `k=5,6` e acrescentou controle positivo. Artefato resolvente: `research/tarefas/T-095/outbox/resultado.md`; tarefa concluída.**

**Nota datada de 2026-09-01 (`OP-433`), que clarifica sem reescrever a linha acima
(`AGENTS.md` §2.4):** a frase de encerramento é verdadeira sobre o que rodou e omite o §8 de
`RES-T-095`. Lido esse §8 e o §9.1 contra a formulação de (b) em `T-055` §6.2, o controle
positivo de §9.1 (`k=3` FECHA, `k=4` NÃO FECHA, ambos como esperado) não é instância validada
de (b) por dois motivos que o próprio `RES-T-095` declara em letra própria: (1) os controles
"não estavam no pré-registro; foram acrescentados depois de ver o resultado primário" (§9); e
(2) o ramo (d) do critério de morte de `T-095` **disparou** para `k=3` e `k=4` e descartou as
duas candidatas que fecharam, por continuarem valendo em corpos não-primos — e o próprio §8
conclui "a execução não valida a afirmação de `OP-107` sob o critério pré-registrado". A
prática (b) permanece **sem exemplo positivo validado** no corpus medido; o exemplo negativo
(ansatz de Jacobi, imaginável) continua de pé como estava. Decidir se isso reabre `T-095`/`T-055`
é decisão de reescopo do `diretor` e não foi tomada aqui — ver `OP-433`.
