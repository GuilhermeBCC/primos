---
id: RES-T-070
tipo_documento: operacao.resultado
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-070
papel: agente-cientifico
ator: agente-3
estado_execucao: passou
rigor_alcancado: R2
criado_em: 2026-08-19
atualizado_em: 2026-08-19
---

# RES-T-070 — `devolvida` como estado lateral de destino da devolucao por defeito formal

## 0. Ambiente e o que foi rodado

| item | valor |
|---|---|
| node | `v26.7.0` (`node -v`) |
| repositorio | `C:\Users\guilh\projects\javascript\primos` |
| root de teste | diretorio temporario por execucao, `fs.mkdtempSync(path.join(os.tmpdir(), "t070-"))` |
| root real | **nunca transicionado**. Os unicos comandos contra `research/tarefas` foram leituras: `tarefas.js list` e o `despertar --reservar` da propria ordem desta rodada |
| harness | `roundtrip.js` e `efeito-vivas.js`, escritos no scratchpad da sessao, **fora do repositorio** |
| arquivos do repositorio alterados | `research/ferramentas/tarefas.js` e `research/ferramentas/despertar.js` — os dois unicos que o bundle autoriza (item 2 de `instrucoes.md`) |

Divergencia entre o congelado no bundle e o vivo, conferida **antes** de editar, com
`sha256sum` de cada par:

```
tarefas.js    d8c0a7002701b1d9e42118558599d398fe14b0ca92f25d231792ebbcd1a9f266  (46.662 B)  congelado == vivo
despertar.js  18c861d849a7a5b042ffe6c36a1854044648912cf9a9cc5ab51a9c97311944e6  (27.881 B)  congelado == vivo
```

O digest de `tarefas.js` bate com o que `instrucoes.md` item 2 declara, entao o conserto de
T-069 ja estava na base editada. Nao ha achado de divergencia nesta rodada.

Depois da edicao:

```
tarefas.js    365b0462fb3cb60852815ba96b63644e71881ebfdefab597c7bf1a0751d6d74b  (51.506 B, +82 linhas)
despertar.js  70cdfea374a4e5b7a0d2a9b27df5ed73b89ad179f220867c434876fbacb73be4  (29.802 B, +27 linhas)
```

## 1. Hipotese pre-registrada

- **Hipotese:** se a devolucao por defeito formal apontar para um estado lateral proprio
  (`devolvida`) em vez de reentrar em `resultado_entregue`, entao a tarefa devolvida passa a
  ser servida como TRABALHO ao papel dela e nao como JULGAMENTO a um revisor — porque o
  estado, e nao o motivo do evento, e a unica coisa que o despertar le para decidir que papel
  serve.
- **Predicao:** com a aresta trocada, `devolvida` em `EXIGEM_ATOR`, faixa propria no
  despertar acima de `resultado_entregue` e a excecao de separacao para o executor original,
  os quatro itens do criterio de morte passam num roundtrip completo.
- **Criterio de sucesso:** os quatro itens (a), (b), (c) e (d) passam na mesma execucao.
- **Criterio de morte:** copiado integral de `tarefa.md`. Falha se qualquer uma das quatro
  ocorrer — (a) a aresta `em_conformidade -> devolvida` recusada por alguma porta existente;
  (b) `despertar --ator A --reservar` devolver ordem com papel `revisor-critico` para o ator A
  que devolveu como integrador; (c) a tarefa em `devolvida` nao ser oferecida a ator nenhum;
  (d) o executor original ser barrado por `SEPARACAO_VIOLADA` ao transicionar
  `devolvida -> reivindicada`.
- **Rigor pretendido:** R2 — medicao executavel e reprodutivel sobre a propria maquina de
  estados, sem afirmacao sobre a fila real.

## 2. Linha de base — o item (d) reproduz, e foi medido antes de ser consertado

O item (d) do criterio de morte e um achado que `tarefa.md` declara **nao** estar em OP-111,
OP-155 nem OP-211. Ele foi medido, e nao deduzido: a implementacao rodou em **duas etapas**.

**Etapa 1** — `devolvida` instalada por inteiro (aresta, `EXIGEM_ATOR`, `NEXT.devolvida`,
faixa do despertar), **sem** a excecao de separacao. Roundtrip com 12 asercoes:

```
PASSOU  (a) em_conformidade -> devolvida aceita
PASSOU  (b) integ-C nao recebe ordem revisor-critico para a tarefa devolvida
PASSOU  (c) a tarefa devolvida e servida ao papel da tarefa
FALHOU  (d) o executor original retoma sem SEPARACAO_VIOLADA
        SEPARACAO_VIOLADA: exec-A entregou esta tarefa e nao pode julga-la. Merito e
        conformidade exigem ator distinto do executor (research/governanca/protocolos/
        revisao-critica.md secao 5).

resumo: 11 passaram, 1 falharam
```

A mensagem e exatamente a que `tarefa.md` previa: a regra certa (quem entrega nao julga)
aplicada ao ato errado (consertar defeito formal e refazer a entrega, nao julga-la). Sem a
excecao, a tarefa devolvida ficaria sem ninguem que pudesse move-la — o mesmo livelock que
`bloqueada` existe para evitar.

A mesma etapa 1 mediu um segundo buraco, este **nao** previsto na tarefa: sem excecao
nenhuma, `integ-C` (quem devolveu) e `crit-B` (quem deu o parecer) **passavam** em
`devolvida -> reivindicada`, porque a checagem de executor so barra o executor. O integrador
consertaria o defeito que ele mesmo nomeou. A excecao escrita na etapa 2 e, por isso, uma
excecao com duas trancas novas, e nao um afrouxamento.

## 3. O que foi implementado

### 3.1 `tarefas.js` — a maquina

| mudanca | onde | efeito |
|---|---|---|
| `NEXT.em_conformidade.add("devolvida")` no lugar de `add("resultado_entregue")` | aresta de OP-077 | a devolucao deixa de reentrar no estado que o despertar serve ao critico |
| `NEXT.devolvida = {reivindicada, bloqueada, cancelada}` | estado lateral, como `bloqueada` | conserto, ou o defeito nao cabe aqui, ou a tarefa morre |
| `devolvida` em `EXIGEM_ATOR` | separacao | a devolucao passa a gravar QUEM devolveu |
| `devolvida` junto de `concluida` na trava de `QUORUM_INSUFICIENTE` | `exigirSeparacao` | o critico do merito nao emite tambem o veredito de rito |
| excecao `reivindicada` vindo de `devolvida` | `exigirSeparacao` | o executor original retoma; quem devolveu e quem deu o parecer continuam barrados |
| `outbox_sha256` gravado na entrada em `devolvida` | payload do evento | o digest de T-069 muda de degrau junto com a aresta |
| `DEVOLUCAO_SEM_CONSERTO` tambem em `resultado_entregue` vindo de `executando` | porta 6 | ver 3.3 |
| `REASON_REQUIRED` em `devolvida` | porta de motivo | a devolucao continua tendo de dizer QUAL defeito |
| `requireClaimLease` simplificado | `resultado_entregue` | o estado voltou a ter uma unica porta de entrada |
| `ator_devolucao` em `listTasks` | projecao | o despertar precisa saber quem devolveu |

### 3.2 `despertar.js` — a fila

Faixa nova no topo de `PRIORIDADE`, **acima** de `resultado_entregue`:

```
{ estado: "devolvida", papel: (t) => t.papel, proximo: "reivindicada", porque: "..." }
```

`papel: (t) => t.papel` e o ponto da mudanca inteira. `proximo: "reivindicada"` porque este e
degrau de TRABALHO e nao de veredito — reservar aqui nao julga nada, e a transicao devolve a
claim lease. Mais um filtro de selecao, irmao dos quatro que ja existiam: quem devolveu e
quem deu o parecer sao recusados na selecao, para nao gastar a rodada e estourar so na
transicao.

### 3.3 A interacao que `instrucoes.md` mandou medir: a guarda de T-069

`instrucoes.md` avisa que a aresta trocada e exatamente onde T-069 instalou
`DEVOLUCAO_SEM_CONSERTO`, e que trocar o destino **move ou orfana** a guarda. Medido: **orfana**,
e por isso ela foi duplicada em vez de movida.

Na rota legada, a tarefa devolvida ia direto para `resultado_entregue` e o proximo degrau era
`em_revisao` — era ali que a devolucao podia ser desfeita por transicao, e era ali que a
guarda estava. Na rota nova o caminho e
`devolvida -> reivindicada -> executando -> resultado_entregue`, e o degrau em que a devolucao
se desfaz virou a **reentrega**. Deixada onde estava, a guarda nunca dispararia: em
`em_revisao` a devolucao ja nao esta pendente.

O ramo de `em_revisao` **continua existindo**, e nao por simetria: ele e o unico que cobre
cadeia gravada antes desta mudanca, em que a devolucao aponta para `resultado_entregue`.
Apagar aquele ramo reabriria, para as tarefas legadas, o buraco que T-069 fechou. `devolucaoPendente`
passou a reconhecer as duas rotas varrendo de tras para frente e parando na primeira entrada
em `devolvida` ou em `resultado_entregue`.

Medido no roundtrip, nesta ordem, na rota nova:

```
PASSOU  (T-069) reentrega sem tocar na outbox e recusada   -> DEVOLUCAO_SEM_CONSERTO
PASSOU  (T-069) reentrega apos conserto e aceita
```

## 4. Roundtrip — 22 asercoes, 22 passaram

Execucao final, root `C:\Users\guilh\AppData\Local\Temp\t070-KOJFKD\tarefas`:

```
PASSOU  estado apos parecer
PASSOU  (a1) devolvida sem motivo e recusada                         REASON_REQUIRED
PASSOU  (a2) o executor nao devolve a propria entrega                SEPARACAO_VIOLADA
PASSOU  (a3) o critico do merito nao emite o veredito de rito        QUORUM_INSUFICIENTE
PASSOU  (a4) a aresta legada em_conformidade -> resultado_entregue nao existe mais
                                                                     INVALID_TRANSITION
PASSOU  (a) em_conformidade -> devolvida aceita
PASSOU  (a) digest da outbox gravado no evento da devolucao          d37c096b92fe3210...
PASSOU  (b) integ-C nao recebe ordem revisor-critico para a tarefa devolvida
PASSOU  (b) a recusa nomeia o motivo
PASSOU  (c) a tarefa devolvida e servida ao papel da tarefa
PASSOU  (c) tambem e servida a um ator novo
PASSOU  (d) o executor original retoma sem SEPARACAO_VIOLADA
PASSOU  (d) a retomada devolve claim lease
PASSOU  (T-069) reentrega sem tocar na outbox e recusada             DEVOLUCAO_SEM_CONSERTO
PASSOU  (T-069) reentrega apos conserto e aceita
PASSOU  em_revisao aceita apos a reentrega consertada
PASSOU  em_conformidade de novo
PASSOU  concluida pelo integrador
PASSOU  (d0) quem devolveu nao executa o proprio conserto            SEPARACAO_VIOLADA
PASSOU  (d0) o critico do merito tampouco executa o conserto         SEPARACAO_VIOLADA
PASSOU  bloquear a partir de devolvida exige oportunidade            BLOQUEIO_SEM_ACHADO
PASSOU  devolvida -> bloqueada com oportunidade

resumo: 22 passaram, 0 falharam
```

Leitura item a item do criterio de morte:

- **(a) nao ocorreu.** A aresta passa. As quatro recusas acima dela sao portas existentes
  fazendo o que devem, nao recusas da aresta: sem motivo, pelo executor, pelo critico, e pela
  rota antiga que deixou de existir.
- **(b) nao ocorreu.** `despertar --ator integ-C --reservar` nao devolveu ordem
  `revisor-critico` para T-901. A recusa registrada foi
  *"integ-C julgou esta tarefa (devolucao ou parecer de merito) e nao pode executar o
  conserto; aguarda o executor ou outro ator"*, e o despertar seguiu para outra frente
  (devolveu ordem de `diretor`, sem tarefa).
- **(c) nao ocorreu.** `selecionar(root, "exec-A")` e `selecionar(root, "outro-D")` devolvem
  os dois a mesma ordem: tarefa `T-901`, papel `agente-cientifico`, proximo estado
  `reivindicada`.
- **(d) nao ocorreu** depois da excecao — e **ocorreu** antes dela (secao 2), que e a medicao
  que justifica a excecao existir.

Como as quatro passaram, vale a clausula final do criterio: *"se as quatro passarem e a
tarefa ainda nao andar, a decisao de rota de T-057 estava certa e a causa era outra"*. Nao ha
como afirmar aqui que a tarefa "anda" na fila real — isso so se mede quando uma devolucao real
acontecer. O que esta medido e que a rota existe, e servida ao papel certo, e fecha o ciclo
completo ate `concluida`.

## 5. Anomalia reportada antes de interpretada: 3 testes do repositorio quebram

**Esperado:** que a troca de aresta nao afetasse teste nenhum fora dos dois arquivos
autorizados. **Observado:** `node --test research/testes/operacao.test.js` sai de
**52 passando / 3 falhando** para **49 passando / 6 falhando**.

Linha de base, medida **antes** de qualquer edicao:

```
tests 55 | pass 52 | fail 3
  planejador monta automaticamente nucleo, papel, normas e fonte pedida
  vizinhanca externa marca o claim sem tocar em status, e denuncia entidade inexistente
  OP-079: quando o rotulo casa sem valor na mesma linha, a transcricao busca o valor ...
```

As tres da linha de base falham por `ENOENT` em caminhos de `obsidian/` ausentes neste
checkout (`obsidian/brain/REGISTRY.md`,
`obsidian/labs/sato_tate_vertical_cliques/teorias/auditoria_promocao_s512_c3_k5_v1.md`). Sao
anteriores a esta rodada e nao tem relacao com a mudanca.

Depois da edicao, as **tres novas**, todas com a mesma causa:

```
✖ OP-077: em_conformidade devolve por defeito formal, com motivo e sem autodevolucao do executor
    Error: em_conformidade -> resultado_entregue nao permitido.   (operacao.test.js:1103)
✖ devolucao por defeito formal: a segunda volta nao deixa o executor se passar por integrador
    Error: em_conformidade -> resultado_entregue nao permitido.   (operacao.test.js:1412)
✖ devolucao por defeito formal so e desfeita por conserto: outbox intocada barra a reentrada,
  outbox mudada libera
    Error: em_conformidade -> resultado_entregue nao permitido.   (operacao.test.js:1600)
```

**Por que e estranho:** nao e. E a consequencia direta e correta do objetivo desta tarefa —
os tres testes sao exatamente os que **codificam a aresta legada** que o objetivo manda
trocar. Nao ha bug a distinguir de fenomeno aqui; o que ha e uma entrega **incompleta por
limite de autoridade**: `research/testes/operacao.test.js` nao esta na lista do item 2 de
`instrucoes.md`, e o item 4 diz que nenhum outro arquivo do repositorio pode ser escrito.
Precedente registrado no proprio bundle: T-069, mesma classe e mesmo papel, teve
`operacao.test.js` na lista de arquivos autorizados; T-070 nao teve.

O que os tres testes precisam passar a exercer (a semantica que verificavam continua toda
coberta, so muda o estado alvo): a devolucao vai para `devolvida`; a autodevolucao do executor
continua barrada por `SEPARACAO_VIOLADA`; o motivo continua obrigatorio; a guarda de digest
continua recusando reentrada sem conserto, agora no degrau da reentrega. As 22 asercoes da
secao 4 cobrem os tres casos — mas num harness de scratchpad, que some com a sessao. Proposta 1
em `propostas.md` pede a tarefa que os reescreve dentro do repositorio.

**Nao rodei `npm test` inteiro** com o legado: as tres falhas de base ja mostram que o
checkout nao tem `obsidian/` completo, e o resultado nao seria interpretavel.

## 6. Segundo efeito colateral, medido: `devolvida` nao conta como tarefa viva

`planejar.js:45` e `labs.js:40` mantem cada um a **propria** lista de estados vivos, em vez de
importar a de `tarefas.js`. Nenhuma das duas conhece `devolvida`, e os dois arquivos estao
fora do que o bundle autoriza editar.

Medido com `efeito-vivas.js`, root de teste proprio, a MESMA tarefa nos dois estados:

```
com 1 tarefa em resultado_entregue: vagas=11 de teto=12
com a MESMA tarefa em devolvida:    vagas=12 de teto=12
DIFERENTE: devolvida NAO conta como viva (delta 1 vaga)
```

Consequencia em duas frentes, uma medida e outra lida:

1. **medida** — `planejar.js`: uma tarefa devolvida libera uma vaga no teto da fila. Trabalho
   real, ja executado e ja julgado no merito, deixa de ocupar vaga, e o planejador pode criar
   tarefa nova por cima dele. E o oposto do que a faixa nova do despertar acabou de
   estabelecer, que e servir a devolvida ANTES de qualquer entrega nova;
2. **lida** — `labs.js:133` filtra por `VIVAS` para decidir se um lab ficou sem trabalho e
   precisa de `diretor`. Lendo a linha 40, um lab cuja unica tarefa esteja em `devolvida`
   apareceria como lab sem trabalho em curso. Nao medi esta segunda: `labs.js` le os labs de
   `PROJECT_ROOT` e a medicao exigiria lab de teste, fora do escopo desta rodada.

Proposta 2 em `propostas.md`. O risco fica nomeado aqui e nao silenciado: enquanto essas duas
listas nao conhecerem `devolvida`, a fila sub-conta o trabalho devolvido.

## 7. Legado: nenhuma cadeia deixou de ser legivel

A troca de aresta faz `em_conformidade -> resultado_entregue` sair de `NEXT`, e `reduceEvents`
trata transicao fora de `NEXT` como **historica** e nao como erro. Conferido por leitura da
fila real, com `tarefas.js list --root research/tarefas` (leitura, nenhuma transicao):

- **70 tarefas lidas, 0 com campo `erro`**;
- **6 tarefas** carregam a aresta legada como transicao historica: `T-040`, `T-045`, `T-046`,
  `T-050`, `T-056` (duas vezes, eventos 10 e 13) e `T-062` — todas continuam legiveis;
- as 8 mais antigas (`T-008`..`T-015`) ja carregavam `em_revisao -> concluida` como historica,
  de uma mudanca anterior, e seguem iguais;
- nenhuma tarefa da fila real esta hoje em `resultado_entregue`, entao nenhuma esta com
  devolucao legada pendente no momento da mudanca. Distribuicao lida: `cancelada` 21,
  `concluida` 28, `contexto_pendente` 15, `bloqueada` 3, `em_conformidade` 1, `reivindicada` 1,
  `falhou` 1.

## 8. Preflight

```
npm run research:preflight
> node research/ferramentas/validar.js
[RESEARCH] PASSOU: 2628 documentos, 2628 IDs
```

## 9. Classificacao da saida

- **estado de execucao:** `passou` — os quatro itens do criterio de morte pre-registrado
  passaram na mesma execucao. Isto e o que a execucao mediu, e nada alem: nao e claim
  confirmado, e quem julga o merito e o `revisor-critico`;
- **rigor alcancado:** R2.

## 10. Limitacoes e o que ficou fora do escopo

1. **A entrega esta incompleta por limite de autoridade**, e a lacuna e nomeada: os 3 testes
   de `research/testes/operacao.test.js` que codificam a aresta legada quebram, e o bundle nao
   autoriza toca-los (secao 5). O repositorio fica, ate isso ser feito, com a maquina certa e
   3 testes desatualizados;
2. **`planejar.js` e `labs.js` nao conhecem `devolvida`** (secao 6). Medido para o primeiro,
   lido para o segundo;
3. **A rota nova nunca rodou contra a fila real.** Todo o roundtrip e de root temporario. A
   primeira devolucao real e que dira se a faixa serve a ordem como esperado;
4. **A guarda de digest continua medindo *que mudou*, nunca *que consertou*** — limitacao
   herdada de T-069, inalterada aqui;
5. **Nao medi concorrencia.** Dois atores acordando ao mesmo tempo contra a mesma tarefa
   devolvida sao filtrados pela lease viva, mecanismo existente que esta rodada nao exercitou;
6. **A excecao de separacao permite qualquer ator que nao seja o integrador da devolucao nem o
   critico do merito** — inclusive um executor diferente do original. Foi decisao, nao
   esquecimento: `tarefa.md` pede que o executor original POSSA retomar, e nao que so ele
   possa; barrar um substituto reintroduziria o livelock quando o executor original nao
   voltasse. O montador do bundle continua barrado, pela checagem que ja existia.

## 11. Rastreabilidade dos numeros desta pagina

| numero | de onde veio |
|---|---|
| `52 pass / 3 fail` e `49 pass / 6 fail` | `node --test research/testes/operacao.test.js`, antes e depois da edicao |
| `22 passaram, 0 falharam` / `11 passaram, 1 falharam` | `roundtrip.js` (scratchpad), etapa 2 e etapa 1 |
| `vagas=11` / `vagas=12` | `efeito-vivas.js` (scratchpad), `planejar({root, ator})` sobre a mesma tarefa em dois estados |
| `70 tarefas, 0 erro, 6 com a aresta legada` | `tarefas.js list --root research/tarefas` |
| `2628 documentos` | `npm run research:preflight` |
| sha256 e tamanhos | `sha256sum` e `wc -c` sobre os dois arquivos, antes e depois |
| `+82` e `+27` linhas | `diff -u <original do scratchpad> <arquivo vivo> \| grep -c "^+"` |
