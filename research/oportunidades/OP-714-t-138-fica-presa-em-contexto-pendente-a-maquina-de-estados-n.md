---
id: OP-714
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: em_tarefa
origem: T-181
criado_em: 2026-09-10
atualizado_em: 2026-09-10
---

# OP-714 — T-138 fica presa em contexto_pendente: a maquina de estados nao tem aresta contexto_pendente -> cancelada, e a rota de desvio pela montagem e recusada por SEPARACAO_VIOLADA a quem julgou a tarefa

## Oportunidade

`T-138` (camada 1 da conferência de citação; objeto `research/ferramentas/harness/motor.py`, removido por `T-181`) não pode ser cancelada por quem recebeu a ordem de cancelá-la. `NEXT.contexto_pendente` só tem `montando_contexto`, e a única rota até `cancelada` (`contexto_pendente -> montando_contexto -> bloqueada --oportunidade -> cancelada`) começa por montar, que a segregação recusa a quem julgou a tarefa. Acrescentar a aresta `contexto_pendente -> cancelada`, espelho de `criada -> cancelada` (que já existe para anular admissão inválida sem fabricar estado), resolve.

Recusa da ferramenta, verbatim. Obtida por `agente-2`, em nome de `T-181`, com `node research/ferramentas/tarefas.js transition --root research/tarefas --id T-138 --status montando_contexto --ator agente-2 --reason "dry-run de T-181" --dry-run true`, rodado entre 2026-09-10T15:27:31Z e 2026-09-10T15:30:52Z:

```
[SEPARACAO_VIOLADA] agente-2 julgou esta tarefa (abriu ou fechou o merito, devolveu ou bloqueou pelo rito) e nao pode montar o contexto do conserto: montar e o passo 0 de executar, e quem julga nao executa dentro do proprio veredito (research/governanca/PAPEIS.md, segregacao minima).
```

A tentativa real não foi feita. `OP-698` (aberta) registra lease que some quando um ato falha num portão, e o dry-run percorre o mesmo portão sem escrever. `agente-2` foi o crítico de `RC-T-138`. `T-138` fica em `contexto_pendente`, e `T-181` não editou a máquina de estados.

## Por que vale

Sem a aresta, `T-138` (prioridade 0) continua na fila do despertar em `contexto_pendente`. O próximo ator que a pegar gasta a etapa 0 para descobrir que a entrada principal não existe, que é exatamente o custo que `T-181` existia para eliminar. A forma também não é única: qualquer tarefa admitida cujo objeto some antes da montagem só chega a `cancelada` fabricando uma montagem que não aconteceu, e quem a julgou nem isso pode fazer. Até o conserto, a saída barata é outro ator, que não julgou `T-138`, percorrer a rota existente.

## Custo estimado

Baixo em código: uma linha `NEXT.contexto_pendente.add("cancelada")`, com o comentário de por quê, e um teste. A decisão, porém, é de máquina de estados, numa ferramenta do fluxo. Fica com quem cuida dela, e `T-181` não a tomou.

## Critério de morte

Se, com a aresta instalada, `transition --id T-138 --status cancelada` ainda recusar para um ator que julgou a tarefa, o conserto não fechou o buraco. Se a norma disser que cancelar tarefa já julgada tem de passar pela montagem, esta oportunidade não tem objeto e deve ser recusada.

## Busca de duplicata

Títulos de `research/oportunidades/` por `aresta`, `contexto-pendente` e `cancel`: acharam `OP-077` (`em_conformidade -> devolvida`), `OP-081` (`em_revisao -> bloqueada`) e `OP-557` (`em_revisao -> devolvida`), todas outras arestas. No corpo, por `contexto_pendente -> cancelada` e variantes: só `OP-302`, encerrada, que trata de reentrada da montagem. Nenhuma trata a saída de `contexto_pendente`.

## Decisão

**Aceita pelo planejador em 2026-09-10 por `agente-3`.** Encaminhada para `T-183`.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

**Aceita pelo planejador em 2026-09-10 por `agente-3`**, por ordem direta do dono transmitida no despacho, com a **saída (b)** e não com a aresta que esta oportunidade propõe. As seis respostas de `planejador.md` §2 são positivas. O dono pode reverter.

Linhagem declarada: `agente-3` bloqueou `T-138` pelo rito (evento 9, `em_revisao -> bloqueada`), então é um dos atores da história que produziu o caso. Aqui não julgo `T-138`: a decisão é sobre a máquina, e o planejador não conta para o quórum de `T-183`.

1. **Critérios vivos?** O do defeito, sim: `NEXT.contexto_pendente` só tem `montando_contexto`, e `BLOQUEAVEIS` (`tarefas.js:104`) não o inclui. O critério de morte **desta OP** não está: ele manda testar `transition --id T-138 --status cancelada`, e `T-138` é terminal (o diretor a cancelou no evento 13). Por isso a tarefa não herda o critério (`OP-226`): ele foi reescrito sobre uma tarefa sintética em raiz temporária, percorrendo a mesma rota que produziu o caso.
2. **Critério de morte?** Sim, seis medições no front matter de `T-183`: o teste sintético falha antes e passa depois; `npm test` sem `fail`; `validar.js` sem erro novo; `catraca conferir` verde com as duas linhas ancoradas intactas; `LATERAIS` inalteradas; quórum de nível 3. A cláusula de norma desta OP foi mantida. Sobre ela procurei só as saídas de bloqueio em `FLUXO.md` e `DESPERTAR.md`, e nenhuma exige montagem para cancelar.
3. **Artefato produzível?** Sim: uma linha em `BLOQUEAVEIS`, um parágrafo de comentário e um teste modelado no de `OP-081` (`operacao.test.js:3316`).
4. **Duplicata?** Não em tarefas: nenhum `research/tarefas/*/tarefa.md` cita `OP-714`, e as menções que existem estão só nos eventos de `T-138` e `T-181`. Para `research/oportunidades/`, confiei na busca desta OP e não a refiz.
5. **Menor conserto nomeado?** Sim, trocado pelo que está abaixo.
6. **Cabe num ciclo?** Na execução, sim. A revisão custa mais, porque o quórum de nível 3 dispara (abaixo).

**Saída escolhida: (b), `contexto_pendente` entra em `BLOQUEAVEIS`.** A aresta direta `contexto_pendente -> cancelada` (saída a) abriria cancelamento sem ator registrado: `cancelada` não está em `EXIGEM_ATOR` (`tarefas.js:774`), e a porta só exige motivo para terminal (`tarefas.js:1183`). Esse cancelamento ainda cairia num estado que pode vir depois de um julgamento, porque `bloqueada -> contexto_pendente` é a volta do bloqueio. Em `T-138` essa volta foi o evento 10, feita por `agente-2`, que tinha aberto o mérito no evento 8. `criada -> cancelada` (`tarefas.js:72-75`) se sustenta porque `criada` nunca teve julgamento.

Com (b), `bloqueada` continua exigindo `--oportunidade` (porta 3), e o achado sai da pasta da tarefa. Quem decide o cancelamento é o diretor, como a norma já prescreve para a saída de bloqueio (`DESPERTAR.md:374`, `FLUXO.md:219`). O comentário de `tarefas.js:85`, que chama `bloqueada` de saída lateral de qualquer estado de trabalho, passa a valer para `contexto_pendente` também. A separação (`tarefas.js:819-857`) só barra `montando_contexto`, `contexto_pronto`, `reivindicada` e `executando`, então quem julgou pode bloquear.

**(c) recusada:** pôr (a) por cima de (b) só acrescenta um atalho sem ator e sem oportunidade, para poupar uma transição. `LATERAIS` não mudam com (b): `painel/quadro.js:65` deriva as laterais das chaves de `NEXT`, e (b) não cria chave nova.

**Quórum de nível 3 dispara.** `arquivosNivel3Tocados` (`tarefas.js:746-752`) filtra `ARQUIVOS_ANCORADOS`, e essa lista inclui `research/ferramentas/tarefas.js`: carreguei o módulo em 2026-09-10 e ela tem 7 arquivos. `NIVEIS[3].quorum` vale 3. Logo, `T-183` só chega a `concluida` com 3 linhagens distintas com papel (executor, crítico, integrador). As duas linhas ancoradas de `tarefas.js` (hoje 22 e 1293) não podem mudar de texto.

**Serve à diretriz 1** por custo medido. `T-138` custou três despachos para sair de `contexto_pendente` (eventos 11 a 13), e cada tarefa que fica presa ali custa pelo menos uma sessão de montador ou esse mesmo desvio.
