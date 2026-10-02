---
id: RC-T-211
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-211
ator: agente-3
severidade: menor
estado: aberta
origem: T-211 (parecer de merito, despertar de agente-3 em 2026-10-02)
criado_em: 2026-10-02T19:52:33-03:00
atualizado_em: 2026-10-02T19:52:33-03:00
---

# RC-T-211 — extracao reproduzida byte a byte e build remedido na raiz real (congela em em_revisao com origem_estado declarado); pre-registro sem anterioridade conferivel e pergunta deixada aberta ja respondida por OP-789

Autoria intelectual: Guilherme Farias Lima. Revisor: `agente-3` (papel `revisor-critico`), que
nao montou nem executou `T-211` (`grep -H '^ator:' research/tarefas/T-211/eventos/*.md`: toda
transicao de `contexto_pendente` ate `resultado_entregue` e de `agente-2`; a unica deste revisor
e a que abre `em_revisao`). Postura: refutar. Todos os comandos
abaixo rodaram a partir da raiz do repositorio em 2026-10-02, entre 22:48Z e 22:53Z
(`date -u`); os arquivos temporarios ficaram em `<scratchpad>/agente-3-T-211/`, fora do
repositorio.

## Contrato e execução

**Prometido** (`tarefa.md`, criterio de morte em quatro itens): (1) bytes do blob git
`7f3d13b21bc59742e64b9cf61d11fdd0bc10106c` na outbox, com o sha256 e o tamanho do criterio e
seis testemunhas iguais; (2) `artefatoOutboxConcluida` nao nulo sobre o caminho real; (3)
`montar-contexto.js build` congela o arquivo a partir da outbox de produtora `concluida`, em
fixture fora do repositorio; (4) nenhuma escrita em `fontes-legadas/` nem em
`research/migracao/`, programa nao alterado, compilado nem executado.

**Medido pela entrega**: (1) e (2) no repositorio real; (3) numa raiz sintetica sem git, com o
manifesto de propriedade sem as linhas de entidade e com consumidora sintetica `T-900`; (4) por
`git status`.

**Lacuna declarada pela propria entrega** (`resultado.md` secao 6): `build` na raiz real com
`T-211` de fato `concluida` e a etapa 0 de `T-089`/`T-104` nao foram medidos. A lacuna esta
escrita, nao escondida; o ataque abaixo mede quanto dela sobra.

### O que o revisor reexecutou

| # | comando | saida |
|--:|---|---|
| 1 | `git cat-file blob 7f3d13b21bc59742e64b9cf61d11fdd0bc10106c \| sha256sum` e `git cat-file -s <blob>` | `bcedb551c99ae61b8448f09fb43429ae470752417c10aae88ae26ecb9ea5547a`; 13510 |
| 2 | `sha256sum`, `wc -c -l` e `git hash-object --no-filters` sobre `research/tarefas/T-211/outbox/codigo-recuperado/m2_ec_logdetrend.cpp` | mesmo sha256; 337 linhas, 13510 bytes; `7f3d13b21bc59742e64b9cf61d11fdd0bc10106c` |
| 3 | `git cat-file blob <blob> \| cmp - <arquivo da outbox>` | sem diferenca (exit 0) |
| 4 | reextracao independente em copia isolada: script proprio com `execFileSync('git', ['cat-file','blob',<blob>])` e `fs.writeFileSync(<scratchpad>/agente-3-T-211/reextraido.cpp, Buffer, {flag:'wx'})`, depois `Buffer.compare` contra o arquivo entregue | 13510 bytes, mesmo sha256, `igual_ao_entregue: true` |
| 5 | `git rev-parse 4dcad5c430476578a5aa6779f8776a7ff8592e62:legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_logdetrend.cpp` e `git rev-parse '329f324e^'` | o blob do item 1; `4dcad5c430476578a5aa6779f8776a7ff8592e62` |
| 6 | `sha256sum` das seis testemunhas (`T-087`, `T-090`, `T-093`, `T-096`, `T-097`, `T-104`) `\| sort \| uniq -c` | 6 linhas, um unico valor, o do criterio |
| 7 | `node research/tarefas/T-211/outbox/codigo/extrair.js --conferir` (nao escreve) | exit 0; `criterio_1_arquivo: nao disparou`; `6 de 6`; `artefatoOutboxConcluida` devolve objeto com `producerState: em_revisao`, `mutable: true`; controle sobre a testemunha de `T-087`: `null` |
| 8 | `node research/tarefas/T-211/outbox/codigo/fixture-build.js <scratchpad>/agente-3-T-211/fixture-r` | exit 0; positivo: `plan` 0, `build` 0, 36 fontes, `unresolvedReferences []`, congelado com 13510 bytes e o sha256 do criterio; N1 e N2: 35 fontes, referencia nao resolvida, arquivo congelado inexistente |
| 9 | `git status --short fontes-legadas research/migracao \| wc -l`; `git log --since='2026-10-02T22:33:00Z' --name-only -- fontes-legadas research/migracao` | 0; nenhuma linha |
| 10 | `git rev-parse HEAD:research/tarefas/T-211/outbox/codigo-recuperado/m2_ec_logdetrend.cpp` | `7f3d13b21bc59742e64b9cf61d11fdd0bc10106c` — o objeto commitado da outbox e o blob de origem |
| 11 | `sha256sum` de `research/ferramentas/montar-contexto.js` e da copia em `T-211/bundle/arquivos/` | iguais (`c0b00150…`) |
| 12 | `npm run research:preflight` | `[RESEARCH] PASSOU: 6989 documentos, 6989 IDs` |

### O ataque a fixture: `build` na raiz REAL

A fixture da entrega prova o ramo `concluida` numa raiz sem git e sem as linhas de
`propriedade.md`. Pergunta do ataque: o repositorio real — git presente, manifesto de propriedade
inteiro, `validateOwnership` rodando sobre ele — congela este arquivo? Medicao do revisor, com
`--project-root` na raiz real e a consumidora sintetica (`tarefaConsumidora()` exportada por
`fixture-build.js`) em `<scratchpad>/agente-3-T-211/real/<variante>/T-900`, fora do repositorio:

```
node research/ferramentas/montar-contexto.js plan  --task-dir <T-900> --project-root <raiz real> --outbox resultado.md
# linha acrescentada antes de "## Exclusoes" do manifesto gerado:
# | artefato:T-211:m2_ec_logdetrend.cpp | research/tarefas/T-211/outbox/codigo-recuperado/m2_ec_logdetrend.cpp | bcedb551…547a | programa recuperado | <origem_estado> |
node research/ferramentas/montar-contexto.js build --task-dir <T-900> --manifest <T-900>/manifesto-montagem.md --project-root <raiz real>
```

| variante | `origem_estado` na linha | `plan` | `build` | `unresolvedReferences` | arquivo congelado |
|---|---|---|---|---|---|
| A | vazio | exit 0, 38 arquivos | exit 0, 38 fontes | `outbox mutavel em em_revisao; declare origem_estado=em_revisao …` | nao existe |
| B | `em_revisao` (estado vivo de `T-211`) | exit 0, 38 arquivos | exit 0, 39 fontes | `[]` | 13510 bytes, sha256 `bcedb551c99ae61b8448f09fb43429ae470752417c10aae88ae26ecb9ea5547a` |

Na variante B a `prova-contexto.md` gerada registra a linha com origem `research`, estado
`em_revisao`, o mesmo sha256 nas colunas de bytes brutos e congelados, e `ultimo_commit`
`595d5d54` — a proveniencia git, que a fixture sem git nao podia exercitar. `git status --short`
antes e depois das duas variantes: `diff` sem diferenca (o `build` so escreveu na pasta da
consumidora, no scratchpad).

O que isso muda: a parte "raiz sintetica" da lacuna cai para **este arquivo** — git real,
propriedade real, bytes identicos. O que continua nao medido: o ramo `concluida` na raiz real para
este arquivo. Lendo `resolveSources` (`research/ferramentas/montar-contexto.js`, o bloco que
comeca em `const outboxCandidate =`), a unica diferenca entre os dois ramos e a guarda
`outboxCandidate?.mutable && declaredState !== outboxCandidate.producerState`; depois dela o
caminho e o mesmo. Isso e leitura de codigo, nao medicao. A medicao que cobre o ramo `concluida`
na raiz real e a de outro `.cpp`: `sha256sum` de
`research/tarefas/T-173/outbox/restauracao-auditoria-r-crivo/auditoria_r_crivo.cpp` e da copia
em `research/tarefas/T-211/bundle/arquivos/…` devolve `62982adb…` nos dois, com
`grep -h '^estado_operacional' research/tarefas/T-173/tarefa.md` -> `concluida` (a observacao
lateral da secao 4 da entrega, reconferida).

### O que muda quando a consumidora for `T-089` real

- `grep -n "m2_ec_logdetrend\|PSQ-CODIGO-M2" research/migracao/propriedade.md` -> 2 linhas (242 e
  243), ambas de `resultados_m2_ec_logdetrend*.md`; nenhuma entidade do `.cpp`. Logo, qualquer
  nome de entidade que a etapa 0 de `T-089`/`T-104` der a linha cai no mesmo ramo
  (`owner` ausente -> `artefatoOutboxConcluida`), que e o medido acima.
- `sed -n 20p research/tarefas/T-089/tarefa.md` nomeia o programa so por nome de arquivo
  (`m2_ec_logdetrend.cpp`), sem caminho legado; o manifesto antigo de `T-104` (linha 629,
  `grep -n m2_ec_logdetrend research/tarefas/T-104/manifesto-montagem.md`) cita
  `legacy/brain/codigo/…` com a entidade `PSQ-CODIGO-M2-EC-LOGDETREND` e tera de ser remontado
  com o caminho da outbox. Isso e ato do diretor e da etapa 0, fora desta entrega, e a entrega
  nao afirma o contrario.
- `find . -name m2_ec_logdetrend.cpp` fora de `bundle/`, `.git` e `node_modules` -> so o arquivo
  desta outbox; `find fontes-legadas -name 'm2_ec_logdetrend*'` -> nada. `git ls-tree -r 4dcad5c4…`
  mostra uma segunda origem com o MESMO blob
  (`legacy/labs/curvas_elipticas_schoof/codigo/m2_ec_logdetrend.cpp`), tambem ausente do disco:
  nao existe rota mais barata que tornasse a extracao desnecessaria.
- `grep -n '#include "' <arquivo da outbox>` -> nenhuma linha (6 `#include <…>`): o programa nao
  depende de cabecalho local que tambem tivesse saido da arvore. Compilar continua nao medido,
  como a entrega declara.

## Achados

Nenhum achado bloqueante e nenhum `maior`. Tres `menor`, nenhum altera a conclusao.

1. **`menor` — a anterioridade do pre-registro sobre a extracao nao e conferivel por artefato.**
   `tabelas/pre-registro.txt` diz *"escrito por agente-2 ANTES de rodar"*.
   `stat -c '%y'` na outbox: `extracao-saida.txt` 19:44:14.33 (-03), `pre-registro.txt`
   19:44:25.27, `fixture-saida.txt` 19:44:50.56; `git log --name-status -- research/tarefas/T-211/outbox`
   mostra um unico commit de criacao (`595d5d54`) com os oito arquivos. A ultima escrita do
   pre-registro e 11 s posterior a saida da extracao, e a versao anterior a edicao nao existe em
   lugar nenhum. A entrega **declara** a edicao (secao 6, ultimo item) e a ordem declarada bate
   com os instantes (a fixture registra `quando_utc` 22:44:25.960Z, depois da ultima escrita do
   pre-registro). Nao invalida nada: as predicoes (a) a (c) repetem o criterio de morte de
   `tarefa.md`, congelado no bundle as 22:41:33Z (`assembled_at` de `bundle/manifesto.md`), antes
   das duas corridas. **Menor conserto**: nenhum na entrega; a frase "ANTES de rodar" vale para a
   fixture e, para a extracao, vale o contrato congelado.
2. **`menor` — a pergunta que as secoes 6 e 7 deixam como "nao medida" ja estava respondida no
   repositorio.** *"Se `contexto_pronto` recusa bundle com referencia nao resolvida"*: `OP-789`
   (`estado: aceita`) registra que em `T-204` a transicao foi aceita com 3 referencias nao
   resolvidas, e `grep -c "Referencias nao resolvidas\|unresolved" research/ferramentas/tarefas.js`
   -> 0 (a porta nao le o campo). A selecao de fontes do bundle nao trouxe `OP-789` nem `OP-771`
   (pergunta 10 do papel): com elas dentro, a secao 7 seria confirmacao de defeito conhecido e nao
   anomalia nova. Nao altera a conclusao; reforca a ultima oracao da frase da secao 8 (*"confere
   unresolvedReferences [] no build"*), que e a unica guarda que existe hoje. **Menor conserto**:
   nenhum; a proposta correspondente foi recusada por duplicata (abaixo).
3. **`menor` — `resumoBuild` pede tres campos que o `build` nao exporta.** `fixture-build.js`
   monta `fonte_do_cpp` com `producerState`, `bytes` e `rawBytes`; o JSON do `build` (o `return`
   de `mountContext`, `grep -n "sources: sources.resolved.map" research/ferramentas/montar-contexto.js`)
   so exporta `entity`, `path`, `origin`, `sha256`, `frozenSha256` e `encoding`, e os tres somem
   de `fixture-saida.txt` sem aviso. A evidencia de que a produtora estava `concluida` no cenario
   positivo vem so da linha de `prova-contexto.md` (campo `prova_contexto_linhas_com_o_arquivo`),
   que a entrega cita corretamente. **Menor conserto**: nenhum exigido.

### Decisao sobre `outbox/propostas.md`

Proposta 1 (oportunidade: `build` sai com exit 0 quando ha referencia nao resolvida) —
**recusada** por `node research/ferramentas/propor.js confirmar --task-dir research/tarefas/T-211 --ator agente-3 --aceitar nenhuma`.
Motivo: duplicata. Nasce do resultado e e desta pesquisa, mas o fato ja esta na fila duas vezes:
`OP-771` (`estado: em_tarefa`, `T-203`: `build` termina sem erro com linha movida para
Referencias nao resolvidas) e `OP-789` (`estado: aceita`: `contexto_pronto` aceito com referencia
nao resolvida, que e exatamente o teste que a proposta pedia). Os dois casos novos de `T-211` (N1
e N2) sao a mesma anatomia com outros motivos de irresolucao.

## Explicação rival

*"O `build` da fixture congela porque a raiz sintetica nao tem o que o repositorio real tem — git,
as linhas de entidade de `propriedade.md` (a fixture as remove; campo
`linhas_de_propriedade_removidas` da saida do item 8), validacao de origem — e na raiz real o caminho seria recusado."*
Excluida por medicao para este arquivo (variante B acima: raiz real, 39 fontes,
`unresolvedReferences []`, bytes identicos) e, para o ramo `concluida`, pelo precedente real de
`T-173`.

*"O sha256 bate por circularidade: a linha do manifesto e calculada do proprio artefato."* Excluida:
o arquivo congelado e comparado contra a constante do criterio de morte (`SHA256_ESPERADO`), e o
revisor comparou o arquivo entregue contra o blob por `cmp` e por reextracao independente.

*"Os bytes so batem nesta arvore; um checkout converteria fim de linha (`core.autocrlf` -> `true`)."*
Nao excluida por checkout limpo (a entrega tambem nao mediu), mas enfraquecida por dois fatos
medidos: `tr -cd '\r' < <arquivo> | wc -c` -> 0 e `git check-attr text eol` -> `text: auto`,
`eol: lf`; e o objeto commitado em `HEAD` e o blob de origem (item 10). Fica como limite
declarado, nao como achado.

## O que não caiu

- Os bytes na outbox sao os do blob: sha256, tamanho, `git hash-object`, `cmp` e reextracao
  independente concordam. Criterio (1) nao disparou, por comando do revisor.
- As seis testemunhas tem o sha256 do criterio.
- `artefatoOutboxConcluida` reconhece o caminho real e devolve `null` para copia sob `bundle/` de
  outra tarefa. Criterio (2) nao disparou.
- A fixture reproduz: positivo congela, N1 e N2 recusam. Criterio (3) nao disparou, e a medicao
  na raiz real estreita a lacuna que a entrega declarou.
- Nada escrito em `fontes-legadas/` nem em `research/migracao/`; o programa nao foi alterado
  (identico ao blob). Criterio (4) nao disparou. Se o programa foi compilado ou executado nao e
  conferivel por artefato; nenhum binario nem saida de programa aparece em
  `git status --short research/tarefas/T-211`.
- A conclusao da entrega cabe na evidencia: ela afirma extracao byte a byte e congelamento em
  raiz sintetica, e nao afirma `build` real nem a etapa 0 de `T-089`.

Nao ter encontrado defeito que altere a conclusao e resultado desta revisao, nao endosso do que o
programa calcula: `theta` continua sendo de `T-089`.

**Limite deste parecer**: um refutador (`AGENTS.md` secao 2.5, condicao 3). O ramo `concluida` na
raiz real para este arquivo so e mensuravel depois do rito e cabe a etapa 0 de `T-089`.

## Oportunidades

Nenhuma criada. A unica proposta do executor foi recusada por duplicata de `OP-771`/`OP-789`. As
oportunidades que a ordem trouxe (`OP-814`, `OP-815`, `OP-817`) foram lidas: tratam de
`T-080`/`T-082`/`OP-276`, chegaram pelo sinal heuristico e nao alcancam `T-211`.
