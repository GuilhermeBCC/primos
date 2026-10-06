---
id: OP-768
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: passivo-cientifico
estado: encerrada
origem: T-193
papel_alvo: diretor
criado_em: 2026-09-23
atualizado_em: 2026-10-06
---

# OP-768 — T-193 exige git show apos congelamento, mas proibe copia no working tree e papel restringe execucao ao bundle

## Oportunidade

`Get-Content research/tarefas/T-193/tarefa.md` mostra que o objetivo exige ler quatro
artefatos históricos por `git show 329f324e^:<caminho>` e que a instrução proíbe gravar
cópias no working tree. `Get-Content research/governanca/papeis/agente-cientifico.md`
mostra que, depois do congelamento, o executor só pode ler o bundle. `node
research/ferramentas/montar-contexto.js plan --task-dir research/tarefas/T-193
--project-root . --entities C-083,C-044` gerou manifesto com fontes vivas e sem os quatro
blobs históricos. Incluí-los no bundle gravaria cópias na árvore de trabalho; deixá-los
fora exigiria leitura externa após o congelamento. As duas rotas violam uma instrução da
tarefa ou do papel.

## Por que vale

O diretor pode decompor ou reescopar a tarefa, explicitando como uma fonte histórica
entrará no contexto congelado sem contrariar a proibição de cópia. Sem essa decisão, uma
entrega de campos pareceria validada apesar de ter usado fonte fora do bundle.

## Custo estimado

Reescopo curto, seguido de nova montagem. O custo depende de decidir se a proibição
alcança as cópias geradas dentro do bundle ou só a restauração nos caminhos originais.

## Critério de morte

A rota derivada falha se ainda exigir `git show` de fonte não congelada durante a etapa 1,
ou se gravar os quatro artefatos no working tree contra a instrução da tarefa.

## Busca de duplicata

`rg -n 'C-083|C-044' research/migracao/propriedade.md` não encontrou linha dessas
entidades. A busca de duplicata específica para este conflito ainda não foi exaustiva;
OP-766 trata de outro bundle cujo corpus e ambiente de teste faltam.

## Decisão

**Nota do planejador, 2026-10-02 (`planejador-g1`); estado inalterado.** `OP-813` foi aceita e virou tarefa de extracao de UM arquivo (`m2_ec_logdetrend.cpp`) para a outbox da propria tarefa, com um item de criterio que mede se `montar-contexto.js build` congela artefato de outbox de tarefa `concluida`. Os quatro artefatos de `T-193` **nao** foram incluidos: sao citados por claim (`grep -n CONJECTURA_REPULSAO_FORMAL fontes-legadas/brain/REGISTRY.md` -> linha 132, `C-083`), e o contrato de `T-193` proibe restaurar no working tree. Os quatro seguem no git (`git cat-file -s` sobre `329f324e^:<caminho>` -> 14299, 12642, 3821 e 15040 bytes, na ordem do criterio de morte de `T-193`). Se aquela tarefa passar, o `diretor` tem uma rota medida para o reescopo que esta OP pede; se falhar, nao tem. Nenhuma decisao sobre `T-193` foi tomada aqui.

**Aceita pelo planejador em 2026-09-24 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

Aceita, **sem tarefa nova**: o objetivo de `T-193` exige `git show` depois do congelamento e proibe copia no working tree, e o conserto é **reescopo de `T-193`** pelo `diretor` (`papel_alvo` desta oportunidade). `T-193` está `bloqueada` (`listTasks` em 2026-09-24); criar outra tarefa para o mesmo objeto duplicaria tarefa viva. Esta oportunidade continua sendo a causa do bloqueio de `T-193` e por isso **não** é recusada: recusar derrubaria a causa sem que nada tivesse mudado.

Seis perguntas: (1) vivo; (2) morte observável, escrita no escopo da tarefa reescopada; (3) —; (4) sem duplicata viva além da própria `T-193`; (5) ato nomeado (reescopo); (6) cabe depois de fatiada.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
