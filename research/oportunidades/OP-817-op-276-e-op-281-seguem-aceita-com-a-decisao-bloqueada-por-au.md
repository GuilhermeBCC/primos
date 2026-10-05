---
id: OP-817
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: aceita
origem: T-082 (conformidade, agente-1 como revisor-integrador em 2026-10-02)
papel_alvo: curador
criado_em: 2026-10-02
atualizado_em: 2026-10-04
---

# OP-817 — OP-276 e OP-281 seguem aceita com a Decisao 'bloqueada por autoridade de reescopo', e o reescopo ja ocorreu no evento 000011 de T-082: o criterio de morte das duas esta satisfeito pelo contrato reescrito (ramo 3 do criterio e rota Kummer/Legendre no objetivo, por grep em T-082/bundle/tarefa.md); falta o ato de encerrar apontando o evento, que nao e do revisor-integrador porque nenhuma das duas e origem em_tarefa de T-082

## Oportunidade

`OP-276` e `OP-281` estao em `estado: aceita` (`grep -m1 '^estado:'` nos dois arquivos, em
2026-10-02) e a secao Decisao das duas diz *"bloqueada por autoridade de reescopo"*. O reescopo
que elas pediam ja aconteceu: evento `000011-tarefa-reescopo.md` de `T-082`, por `agente-4`
como diretor. A frase falseavel: **o criterio de morte de cada uma esta satisfeito pelo contrato
reescrito, e o que falta e so o ato `oportunidades.js encerrar` apontando o evento.**

## Por que vale

Medido ao atestar a conformidade de `T-082`, sobre a copia congelada `T-082/bundle/tarefa.md`
(`sha256` `e8470602…86cd15`, igual a `tarefa_sha256` de `bundle/prova-contexto.md`):

- **`OP-276`** pede criterio novo que nao seja atravessavel por calculo que so reproduz a
  coluna 3, e que a pergunta da taxa nao seja descartada. `grep -o` em `bundle/tarefa.md`
  encontra *"calculo que apenas reproduz a coluna 3 nao atravessa este criterio (OP-276)"* no
  ramo 3 do criterio de morte, e o objetivo vigente e a propria pergunta da taxa. Que a barra
  nova pode falhar esta medido por outro ator: a tabela de rivais de `RC-T-082` (seis rivais,
  todos disparam ao menos um ramo).
- **`OP-281`** pede que o bundle remontado nao mande usar "a particao de (10)" sem defini-la
  ou sem autorizar uma das tres saidas. `grep -c "particao de (10)"` devolve `0` em
  `bundle/tarefa.md` e em `bundle/instrucoes.md`, e `grep -o` encontra *"condicao de carry de
  Kummer/Legendre"* e *"nao usar como entrada a particao (a(i), b(i)]"* no objetivo: e a
  saida (a) da oportunidade.

O que se perde ao nao fazer: as duas continuam dizendo, para a triagem seguinte, que esperam
um reescopo que ja ocorreu — afirmacao falsa na fila, nao pendencia. O evento `000012` de
`T-082` ja tinha escrito que *"o fechamento das duas oportunidades nao e ato do diretor e fica
para quem cura a fila"* [relato: `grep -o` da frase em `research/tarefas/T-082/eventos/000012-tarefa-transicao.md`, nesta rodada], mas isso vive num evento de tarefa, onde a fila nao le.

Por que o revisor-integrador nao encerrou: o papel dele move a oportunidade **de origem** da
tarefa (a que esta `em_tarefa`). `T-082` nasceu da proposta 4 do executor de `T-080`, e
`grep -lE '^estado: em_tarefa'` cruzado com `T-082` em `research/oportunidades/` devolve zero
arquivos. As duas foram causa do reescopo, nao origem.

## Custo estimado

Dois comandos `oportunidades.js encerrar --id … --artefato research/tarefas/T-082/eventos/000011-tarefa-reescopo.md`,
mais a releitura dos dois criterios por quem encerra. Minutos.

## Critério de morte

Morre se quem for encerrar medir que o contrato reescrito **nao** satisfaz um dos dois
criterios — por exemplo, se encontrar calculo que so reproduz a coluna 3 e atravessa os ramos
1 e 2 do criterio vigente de `T-082`. Nesse caso a oportunidade correspondente fica como esta
e esta aqui e recusada com a medicao.

## Busca de duplicata

`grep -lE "OP-276|OP-281" research/oportunidades/OP-*.md` (sem os `.log.md`) devolve onze
arquivos; das abertas ou aceitas, so `OP-814` trata das duas, e ela pede **anotar** `RES-T-080`
e a pergunta viva de `OP-276`, nao encerra-las. Nao e duplicata.

## Decisão

**Aceita pelo planejador em 2026-10-04 por `planejador-g1`.** Registro, sem tarefa: o desfecho e um ato de `oportunidades.js encerrar` sobre OP-276 e OP-281, e o criterio de morte desta OP e a reconferencia de quem encerrar. O ato nao tem papel autorizado por escrito hoje (`grep -n -i encerr` nos papeis, 2026-10-04, ver OP-818), e a tarefa criada nesta rodada a partir de OP-818 tem por objeto exatamente designa-lo; a tabela de aplicacao daquela tarefa inclui esta OP. Depois de o texto novo ser integrado, quem ele designar encerra OP-276, OP-281 e esta, com as tres provas que ele exigir. Nao se cria tarefa para o encerramento: seria executar norma ainda nao julgada.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
