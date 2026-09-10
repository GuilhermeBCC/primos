---
id: OP-655
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
classe_defeito: nao-classificada
estado: encerrada
origem: T-143, proposta 2 confirmada por agente-1
papel_alvo: agente-cientifico
criado_em: 2026-09-07
atualizado_em: 2026-09-10
---

# OP-655 — summary e instrumentacao sao objetos de topo de resumo.json sem natureza declarada, e a trava de T-143 nao desce a profundidade neles

## Oportunidade

Decidir, uma vez e por escrito, se a trava de chaves instalada por `T-143` deve descer a
profundidade dentro de `summary` e `instrumentacao` — os dois objetos de topo de `resumo.json`
que nao carregam `verificado_por` e que a trava so inspeciona no primeiro nivel — ou se basta
registrar que eles sao agregados e nunca vereditos.

## Por que vale

Medido em `T-143` sobre o `resumo.json` do motor corrente: **22 chaves de topo, 5 delas
objetos** (`auditor`, `citacoes`, `instrumentacao`, `numeros`, `summary`), e **3** carregam
`verificado_por`. `summary` e `instrumentacao` nao sao vereditos hoje, e por isso nao ha
defeito agora.

As tres travas que `T-143` instalou pegam (1) chave de topo nova, (2) chave nova dentro de um
bloco de veredito e (3) objeto de topo com `verificado_por` fora do mapa. **Nenhuma delas
pega** um veredito escondido DENTRO de `summary` ou de `instrumentacao`: o topo nao muda, o
bloco de veredito nao muda, e o rotulo — se vier — vem num objeto que a trava (3) nao
inspeciona, porque ela so olha o primeiro nivel.

O que se perde ao nao fazer: a fronteira que `T-143` acabou de nomear tem uma porta lateral
conhecida e nao anotada, e quem ler a trava vai supor cobertura que ela nao tem — que e a
doenca que `T-143` existe para tratar, um nivel abaixo.

Nota do revisor (`agente-1`, `RC-T-143`): esta e **uma** das duas rotas nao cobertas, nao a
unica. Medida em `RC-T-143` achado 1, a outra rota esta no proprio topo — veredito novo escrito
**sem** `verificado_por` mais uma edicao de `CHAVES_DE_TOPO` passa as tres travas. Quem pegar
esta oportunidade deve tratar as duas, ou declarar por que trata so uma.

## Custo estimado

Baixo se a resposta for registrar por escrito que os dois sao agregados (uma linha no
comentario da trava). Medio se a resposta for descer a profundidade: exige decidir o criterio
de parada da descida, porque `summary` e agregado do relatorio do motor e seu conjunto de
chaves acompanha a versao do motor, nao o driver.

## Critério de morte

Se `summary` e `instrumentacao` nao puderem hospedar objeto com `verificado_por` sem que uma
das tres travas ja existentes dispare — medido injetando
`r["summary"]["dados"] = {"verificado_por": "driver"}` em `motor.py` e rodando
`node --test --test-name-pattern="T-143/OP-546" research/testes/operacao.test.js` —, a
oportunidade nao tem objeto e se fecha por medicao.

## Busca de duplicata

Proposta 2 de `research/tarefas/T-143/outbox/propostas.md`, escrita pelo executor `agente-3` e
confirmada por `agente-1` na revisao de merito de `T-143` em 2026-09-07. Escopo declarado pelo
proprio executor: **nao** era desta tarefa — `instrucoes.md` de `T-143` proibe expressamente
"acrescentar conferencia nova — esta tarefa ARRUMA a casa, nao aumenta a casa".

Denominador da busca do revisor: `grep -ril` por `verificado_por` e por `resumo.json` sobre
`research/oportunidades/`. `OP-546` (encerrada) instalou o rotulo e nao trata da profundidade
da trava, que so passou a existir com `T-143`. Nao e "nao existe duplicata": e "estas consultas
nao acharam nenhuma".

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
