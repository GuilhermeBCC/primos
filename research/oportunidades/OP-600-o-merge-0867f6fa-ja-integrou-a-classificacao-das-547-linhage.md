---
id: OP-600
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: aceita
origem: T-133
papel_alvo: revisor-integrador
criado_em: 2026-09-04
atualizado_em: 2026-09-23
---

# OP-600 — o merge 0867f6fa ja integrou a classificacao das 547 linhagens junto com a entrega de T-133, e a decisao que OP-543 pede ao integrador ja foi tomada por omissao

## Oportunidade

`OP-543` (`aceita`, `papel_alvo: revisor-integrador`) pede ao integrador uma decisão que já
não existe: *"separar os dois merges, ou integrar juntos com a divergência declarada por
escrito"*. Medido em 2026-09-04: os dois já foram integrados juntos, em `main`, pelo merge
`0867f6fa`, e a divergência não foi declarada em lugar nenhum.

## Por que vale

Medição, reproduzível por qualquer um a partir da raiz do repositório:

```
git merge-base --is-ancestor 3c7686f1 main   # entrega de T-133  -> em main
git merge-base --is-ancestor ffed4303 main   # classificacao 547 -> em main
git log --oneline --ancestry-path ffed4303..main | tail -1
#   0867f6fa Merge migracao/classificar-linhagens: classificação proposta nas 547 linhagens
grep -rlE 'Classificacao proposta|Classificação proposta' research/linhagens/ | wc -l
#   547
```

`OP-543` foi escrita em 2026-08-31 e descreve a branch no presente — *"A branch **hoje**
carrega…"*, *"**Quem for integrar** precisa saber…"*. O merge `0867f6fa` é do mesmo dia. Ou
seja: a opinião foi registrada para uma decisão que, no instante do registro, já tinha sido
tomada — e tomada pelo ramo que `OP-543` listava como o que exigia declaração escrita.

O que se perde ao não registrar isto: um `revisor-integrador` acordado por `OP-543` vai
procurar uma decisão de merge a tomar, não vai achar nenhuma, e ou conclui que a
oportunidade é ruído ou repete a medição do zero. Pior, o item 2 de `OP-543` — *"a
classificação foi inserida contra um número que a revisão não sustenta"* — deixa de ser
risco e vira estado de `main`: as 547 linhagens em `main` carregam hoje `tipo_enunciado`,
`estado_epistemico` e `rigor` propostos, derivados de um censo cujas quatro contagens
centrais `RC-T-133` derrubou e que eu reproduzi de forma independente ao fechar aquele
parecer (ambos = 11 e não 0; "nada" = 250 e não 351; sinal em ao menos um eixo = 113 e não
23; amostra = 8 de 25 e não 1 de 25).

A favor do estado atual, e é material: o bloco inserido se declara **proposta pendente de
confirmação do revisor**, não atribuição. Nada foi promovido. É por isso que isto é
`registro` e não `defeito` — o que falta é a declaração escrita que `OP-543` pedia, não um
desfazimento.

## Custo estimado

Nenhum de código. Uma decisão escrita do integrador ou do dono: aceitar o merge já feito com
a divergência declarada, ou reverter a classificação proposta até que o censo de T-133 seja
refeito (`OP-541`, `aceita`, é quem hoje segura T-133 em `bloqueada`).

## Critério de morte

A tarefa derivada falha se a medição acima não se reproduzir — isto é, se `0867f6fa` não for
ancestral de `main`, ou se o número de linhagens com bloco de classificação em `main` for 0.
Nesse caso `OP-543` continua descrevendo uma decisão futura e esta oportunidade não tem
objeto.

## Busca de duplicata

Buscado em `research/oportunidades/` por `0867f6fa` (nenhum resultado) e por
`classificar-linhagens` (só `OP-543`). `OP-543` é o parente próximo e **não** é duplicata:
ela registra a existência do commit `ffed4303` na branch e pede uma decisão de merge; esta
registra que o merge já ocorreu e que a decisão pedida não foi tomada. `OP-541` e `OP-542`
são de mérito e montagem de T-133, não de integração.

## Decisão

**Aceita pelo planejador em 2026-09-23 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

Aceita, **sem tarefa**: é `registro` e corrige-se pelo rito do artefato afetado (`protocolos/oportunidades.md` §2). O ato é do `revisor-integrador` (`papel_alvo`): declarar em `OP-543` que a decisão que ela pede já foi tomada por omissão no merge `0867f6fa`, e escrever a divergência que o merge não declarou. `T-133` está `bloqueada` por `OP-541` (`aceita`), e esse registro serve ao `diretor` que a reescopar.

Seis perguntas: (1) vivo pela leitura; não reexecutei `git merge-base`; (2) morte observável (ancestralidade de `0867f6fa`); (3) —; (4) sem duplicata; (5) ato nomeado; (6) cabe.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
