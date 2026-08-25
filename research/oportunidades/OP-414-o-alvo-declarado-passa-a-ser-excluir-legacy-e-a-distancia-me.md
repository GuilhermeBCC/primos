---
id: OP-414
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: aberta
origem: decisao do dono, 2026-08-25: o alvo e excluir legacy/, nao remendar as referencias
papel_alvo: diretor
criado_em: 2026-08-25
atualizado_em: 2026-08-25
---

# OP-414 — o alvo declarado passa a ser EXCLUIR legacy/, e a distancia medida ate poder excluir e 0 de 630 entidades em migrada, 2.777 arquivos nao-.md fora de qualquer inventario, e 19 consumidores vivos alem do server.js que serve o app inteiro de dentro do legado

## Oportunidade

`legacy/` pode deixar de existir no repositorio sem que nenhuma autoridade se perca — e hoje
nao pode. Este registro declara o alvo e mede a distancia ate ele. Ele **nao** propoe apagar
agora, e **nao** substitui [[research/migracao/PLANO-BRAIN.md]]: declara o destino que aquele
plano nao declara.

O que muda de direcao: ate aqui todo achado sobre o legado propunha **fazer as referencias
funcionarem** (`OP-170`, `OP-186`, `OP-262`, `OP-279`, `OP-317`, e as duas direcoes de custo
de `OP-233`). O alvo agora e o oposto — **sair** do legado, nao remendar o caminho ate ele.
Quem for escrever tarefa a partir de qualquer OP sobre `obsidian/` precisa saber disso antes
de escolher o conserto.

## Por que vale

Enquanto as duas arvores forem autoritativas ao mesmo tempo, o repositorio esta no dual-write
que [[research/MANIFESTO.md]] e [[research/governanca/PROTOCOLO-DE-CONVIVENCIA.md]] proibem —
e a proibicao nao e teorica: `research/migracao/pendencias.md` fecha dizendo, em texto,
*"`obsidian/` continua autoritativo"*.

E o passivo **cresce**. A medicao de 2026-08-25 registrada em `OP-233` mostrou oito
oportunidades **ja abertas** ganhando citacao ao prefixo morto dentro de uma hora, com o total
de abertas parado: cada rodada que registra achado sobre o legado reescreve o endereco que
depois vai precisar ser desfeito.

Ordem de grandeza do que esta parado do outro lado: `legacy/` tem **4.043 arquivos** e **1,2 GB**.

## Custo estimado

Alto, e a decomposicao importa mais que o total: sao quatro frentes independentes, e tres delas
ja tem dono documental. Nao e trabalho de uma sessao.

**Frente 1 — autoridade.** `research/migracao/propriedade.md` registra **630 entidades**:
374 `validada`, 252 `preparada`, 4 `legado`, e **0 `migrada`**. `validada` certifica que a
copia e fiel; so `migrada` transfere autoridade
([[research/governanca/protocolos/migracao-entidade.md]] §"O que cada fase exige"). A barra por
entidade e a de `DEC-004` §3 com a condicao 3 substituida por `DEC-005`: artefato regenerivel,
nenhum parecer bloqueante aberto, um parecer de merito do `revisor-critico`, e conformidade do
`revisor-integrador`. Hoje ha **9 entidades bloqueadas** — `node research/ferramentas/revisao-critica.js bloqueios`.

**Frente 2 — inventario.** O inventario de migracao cobre so os `.md`: **1.266** dos 4.043
arquivos. Os outros **2.777** nunca foram inventariados — 758 `.py`, 430 `.js`, 411 `.txt`,
321 `.cpp`, 123 `.json`, 101 `.csv`, 49 `.c`, 36 `.pdf`, 32 `.tex`. E o codigo que produziu os
numeros dos claims. Ja registrado por `OP-073`, que continua valendo por si.

**Frente 3 — consumidores dentro de `research/`.** Sete ferramentas leem `legacy/`
(`montar-contexto.js`, `validar.js`, `planejar.js`, `propor.js`, `recertificar.js`,
`auditar-escala.js`, `projetar-espinha.js`) e dez normas vivas apontam para la, incluindo
`DESPERTAR.md`, `PAPEIS.md` e quatro arquivos de papel.

**Frente 4 — consumidores fora de `research/`.** `server.js` serve o aplicativo **inteiro** de
dentro do legado: `caminhoLegado()` de `lib/legado.js` resolve a raiz e as rotas entregam
`index.html` e o resto de dentro dela. Tambem `brain.js` e `test/brain-file-backend.test.js`.
Esta frente ja estava nomeada em `PLANO-BRAIN.md` §Fase 4, item 15 — *"enquanto o frontend ler
`obsidian/brain/`, marcar algo como `migrada` cria o dual-write que a arquitetura proibe. Isso
e trabalho de engenharia que ninguem comecou"*. Continua sem comecar.

A ordem recomendada ja existe e nao e deste registro reescrever: `PLANO-BRAIN.md` §8.

## Critério de morte

Duas medicoes, e qualquer uma derruba este registro na forma em que ele esta escrito.

1. **A frente 4 e menor do que este texto afirma.** Num worktree descartavel, mover `legacy/`
   para fora da arvore e rodar `npm run research:preflight` e `npm test`. Se ambos passarem,
   as frentes 3 e 4 nao sao bloqueio de exclusao e sim de leitura sob demanda, e o programa
   encolhe. Medicao barata — **executada em 2026-08-25**, resultado na secao seguinte.
2. **A frente 1 nao e por entidade.** Se o `revisor-integrador` estabelecer que a autoridade
   pode ser transferida em **bloco** — um congelamento unico do legado por digest mais
   projecao — em vez de entidade a entidade pela fase `migrada`, entao as 630 entidades deixam
   de ser caminho critico e o custo cai de anos para semanas.

**O que este registro NAO pode virar:** tarefa que apague qualquer coisa. Nenhuma tarefa
derivada daqui exclui arquivo antes de as quatro frentes fecharem, e a exclusao em si e ato do
dono.

## Resultado do critério de morte 1 — executado em 2026-08-25

Par de controle num clone local descartavel (`git clone --local`), mesma arvore, duas
execucoes. A unica diferenca entre elas e a presenca de `legacy/`.

| execucao | `npm run research:preflight` | `npm test` |
|---|---|---|
| **com `legacy/`** (controle) | PASSOU, saida 0 | saida 0 — 129 testes, 129 `pass`, 0 `fail` |
| **sem `legacy/`** | FALHOU, saida 1, **700 erros** | saida 1 — 102 testes, 90 `pass`, **12 `fail`** |

Os 700 erros, por familia:

| familia | quantos | onde |
|---|--:|---|
| `origem legada nao existe` | 630 | `research/migracao/propriedade.md` — uma por entidade |
| `Wikilink nao resolvido '[[legacy/brain/REGISTRY.md]]'` | 70 | `research/evidencias/brain/C-*/evidencia.md` |

**E o mesmo 700 de `OP-170`.** Aquela oportunidade mediu, quando o rename `obsidian/` ->
`legacy/` entrou fora do rito, exatamente as mesmas duas familias com os mesmos numeros — 630
e 70. Renomear o legado e apagar o legado produzem o **mesmo conjunto de falhas**: o validador
tem 700 dependencias duras da arvore legada, e o nome dela nao importa. Isso reduz a frente 3
a uma lista fechada e contavel, o que e uma boa noticia — mas nao a elimina.

**Nos testes, 27 testes nao falham: eles somem.** De 129 para 102, porque tres dos sete
arquivos que o `npm test` executa moram dentro do legado —
`legacy/labs/_governanca/tests/lease-lock.test.js`, `ledger-operacional.test.js` e
`template_contract.test.js`. Os 12 `fail` restantes vem de `test/registry-parser.test.js`,
que invoca `legacy/scripts/validate_registry.js` como subprocesso. Ha ainda 13 scripts
`legado:*` em `package.json` apontando para dentro de `legacy/`.

**Ruido controlado.** As 172 linhas `mudou fora do protocolo — digest nao bate` aparecem nas
**duas** execucoes: sao artefato do checkout novo do clone (fim de linha), o mesmo efeito que
`OP-026` descreveu em 12/ago. Nao entram na conta dos 700.

**Veredito: o criterio de morte 1 NAO foi atingido.** As frentes 3 e 4 sao bloqueio real de
exclusao, e nao leitura sob demanda. O programa nao encolhe por aqui. O criterio de morte 2
— transferencia de autoridade em bloco em vez de entidade a entidade — segue sem medicao, e
agora e o unico caminho conhecido de encolhimento.

## Busca de duplicata

Buscado na fila por `excluir legacy`, `apagar legacy`, `remover legacy`, `deletar legacy`,
`excluir o legado` e `dual-write`. **Nenhuma oportunidade propoe a exclusao** — este e o
primeiro registro do alvo. Vizinhas, e nenhuma e esta:

- **`OP-233`** (aberta) — mede o residuo do rename `obsidian/` -> `legacy/` e propoe duas
  direcoes de conserto, ambas no sentido de fazer a referencia funcionar. Complementar, nao
  duplicata: `OP-233` mede o dano, este declara o destino. Quem executar `OP-233` precisa ler
  este antes de escolher entre as duas direcoes dela;
- **`OP-073`** (aberta) — o inventario de migracao cobre so `.md`. E a frente 2 acima, e
  continua valendo por si; este registro nao a absorve;
- **`OP-170`, `OP-186`, `OP-262`, `OP-279`, `OP-317`, `OP-165`** (encerradas) — todas
  consertaram referencia ao prefixo morto. Direcao oposta a esta, e por isso nao servem de
  precedente para o que vier daqui;
- **`PLANO-BRAIN.md`** — nao e oportunidade, e e a peca mais proxima: cobre as fases 0 a 4 e
  ja nomeia a frente 4 como trabalho nao comecado. Este registro nao o substitui.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
