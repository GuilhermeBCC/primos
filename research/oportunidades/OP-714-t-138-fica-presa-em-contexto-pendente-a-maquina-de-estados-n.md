---
id: OP-714
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: aberta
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

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
