---
id: OP-186
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: encerrada
origem: T-065, atestado de rito por agente-3 (revisor-integrador)
papel_alvo: curador
criado_em: 2026-08-18
atualizado_em: 2026-08-24
---

# OP-186 — OP-170 afirma que validar.js falha com 700 erros e o gate esta quebrado, mas preflight passa hoje com 2478 documentos e zero erro: o achado segue aberto sem que ninguem reavaliasse a medicao que o sustenta

## Oportunidade

`OP-170` esta `aberta` e afirma, como medicao central, que `validar.js` **FALHA com 700 erros**
(630 `origem legada nao existe` em `research/migracao/propriedade.md` e 70 `Wikilink nao
resolvido` em `research/evidencias/brain/C-*/evidencia.md`) e que, por isso, *"o gate que todo
agente roda no fim da rodada esta quebrado"* — mas a causa que ela mediu ja foi consertada, o
gate passa hoje, e nada no arquivo dela registra isso.

## Por que vale

**Medido em 2026-08-18, ao fechar `T-065`**, rodando o proprio comando que `DESPERTAR.md` §6
manda rodar:

```
npm run research:preflight
[RESEARCH] PASSOU: 2478 documentos, 2478 IDs
```

Zero erro, contra os 700 que `OP-170` publica. O conserto e localizavel: `propriedade.md` hoje
tem **0** ocorrencias de `obsidian/` e **630** de `legacy/` — exatamente a familia de 630 que
`OP-170` mediu —, e o diretorio `obsidian/` nao existe mais na arvore. As referencias foram
atualizadas depois que a oportunidade foi escrita, e fora dela.

**O ganho concreto** e que a fila para de servir como aberto um achado cuja medicao caiu. Um
agente que hoje ler `OP-170` para decidir trabalho recebe a informacao de que o gate esta
quebrado e de que 700 erros herdados o impedem de distinguir o que a propria rodada quebrou —
e as duas coisas sao falsas na arvore de hoje. Pior: a parte **verdadeira e nao resolvida** de
`OP-170` (o rename de 3 695 arquivos entrou fora do rito, sem tarefa e sem oportunidade que o
mencionasse) fica enterrada sob uma medicao caduca, e e essa parte que ainda merece decisao.

**O que se perde ao nao fazer:** a fila acumula achados que ninguem consegue distinguir de
achados vivos, e o custo de triagem sobe a cada rodada. Este e o mesmo modo de falha abstrato
que `OP-100` mede em parecer bloqueante e `OP-130` em campo de rigor — *medicao posta por um
ator, nunca reavaliada quando o mundo que ela media mudou* —, agora na terceira superficie: a
propria fila de oportunidades. Tres instancias do mesmo defeito em superficies distintas sugerem
que falta um mecanismo geral de reavaliacao, e nao tres consertos pontuais; registro a
observacao sem transforma-la em conclusao, porque nao a medi.

**Nao afirmo que `OP-170` deve ser encerrada.** Quem decide o estado dela e o `curador`, e a
decisao exige separar o que caiu (os 700 erros) do que continua de pe (o rename fora do rito).
Afirmo so que a medicao que ela publica nao vale mais, e que ninguem registrou isso.

## Custo estimado

Baixo para medir: um `npm run research:preflight` e dois `grep -c` sobre `propriedade.md`, tudo
ja verbatim acima. Medio para **decidir**, porque exige ler `OP-170` inteira e separar a parte
caduca da parte viva antes de mexer no estado dela.

## Critério de morte

Rodar `npm run research:preflight` na arvore de hoje. Se ele **falhar** — com 700 erros ou com
qualquer numero diferente de zero nas duas familias que `OP-170` nomeia —, entao a medicao dela
continua de pe e este registro e leitura errada de quem o abriu. Igualmente: se `grep -c
"obsidian/" research/migracao/propriedade.md` devolver numero maior que zero, a familia de 630
nao foi consertada e o achado morre.

## Busca de duplicata

Rodado `grep -ril` sobre `research/oportunidades/` para `OP-170`, `validar.js`, `preflight` e
`reavaliad`.

- `OP-170` e citada por `OP-141`, `OP-175` e `OP-176`: as tres a usam como contexto do rename e
  do congelamento de bundle, e **nenhuma** mede o estado do validador depois do conserto;
- `OP-100` (parecer bloqueante nao reavaliado quando a causa cai) e `OP-130` (campo de rigor
  parado depois que a razao dele caiu) sao **irmas de mecanismo, nao duplicatas**: medem a mesma
  falta de reavaliacao em parecer e em campo de rigor, nao em oportunidade aberta;
- `DEC-003` decide oportunidades abertas mas e anterior ao rename `425706c` e nao toca `OP-170`.

Nenhuma duplicata encontrada.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

**Encerrada em 2026-08-24. A reavaliação que esta OP pedia foi executada: `npm run research:preflight` passou com 3405 documentos e 3405 IDs. A premissa antiga de `OP-170` foi encerrada; `OP-233` conserva o resíduo distinto.**
