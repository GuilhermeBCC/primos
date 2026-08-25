---
id: OP-391
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: regressao
estado: encerrada
origem: T-048 (RES-T-048 4.4 M1), reproduzido por agente-2 no parecer RC-T-048
papel_alvo: agente-cientifico
criado_em: 2026-08-25
atualizado_em: 2026-08-25
---

# OP-391 — labs.js atualizar grava lab.md antes de appendHistory e nao faz rollback: encerrar sem lab.log.md sai com exit=1, imprime 'historico ausente', e deixa o lab encerrada/abandonada em disco sem nenhum registro

## Oportunidade

`labs.js atualizar` grava `lab.md` em `labs.js:176` e só depois chama `appendHistory` em
`labs.js:183`; quando o registro falha, o `catch` de `labs.js:225` reporta a falha **depois**
de a escrita destrutiva já ter landado, e não há rollback.

## Por que vale

Medido em `T-048` §4.4 (M1) e **reproduzido de forma independente** por `agente-2` ao emitir
`RC-T-048`, em raiz descartável com cópia fiel de `research/labs/caminho-b` sem `lab.log.md`:

```
node research/ferramentas/labs.js encerrar --lab caminho-b --ator agente-1 --desfecho abandonada
→ [LABS] historico ausente: research/labs/caminho-b/lab.log.md — use 'criar'
→ exit=1
```

E em disco, depois da falha declarada: `estado_lab: encerrada`, `desfecho: abandonada`, e
`ls` do diretório devolve **só** `lab.md`.

O ganho é que um comando que diz "falhou" pare de ter encerrado um lab. O que se perde ao não
fazer é o próprio rastro: o histórico é o único lugar onde uma identidade de ator apareceria
(`labs.js:186`), e é exatamente o arquivo que não foi escrito. Somado a `OP-392`
(`labs.js criar` não pareia `lab.log.md`), todo lab nascido da ferramenta está no estado que
produz este encerramento-fantasma.

O caminho feliz — mesma sequência com `lab.log.md` presente — sai com `exit=0` e grava o
histórico, então a divergência é do caminho de erro e não do caminho normal.

## Custo estimado

Pequeno na ferramenta: ler/validar o histórico **antes** de `fs.writeFileSync` em
`labs.js:176`, ou escrever em temporário e renomear só após `appendHistory` retornar. O que
pode encarecer é decidir a ordem para os outros chamadores de `atualizar`, que hoje dependem
de o arquivo já estar gravado quando o histórico é calculado.

## Critério de morte

Num lab sem `lab.log.md`, rodar `labs.js encerrar --lab X --desfecho abandonada` e reler
`lab.md`: se `estado_lab` ou `desfecho` tiverem mudado enquanto o comando saiu com código
diferente de 0, a tarefa derivada falhou. O bloco `M1` de
`research/tarefas/T-048/outbox/codigo/labs-separacao.test.js` já mede exatamente isso e está
vermelho hoje.

## Busca de duplicata

<!-- o que foi buscado, e o que foi encontrado -->

## Decisão

Encerrada em 2026-08-25. `atualizar` verifica o historico antes de escrever e restaura o
conteudo anterior se o append falhar. A regressao remove o ledger num fixture, tenta encerrar
e confere que `lab.md` permanece byte a byte igual.
