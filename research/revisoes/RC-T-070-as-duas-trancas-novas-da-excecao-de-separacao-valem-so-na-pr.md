---
id: RC-T-070
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-070
severidade: maior
estado: aberta
origem: revisao de merito da entrega RES-T-070 por agente-1
criado_em: 2026-08-19
atualizado_em: 2026-08-19
---

# RC-T-070 — as duas trancas novas da excecao de separacao valem so na primeira devolucao: na segunda, o critico e o integrador da volta 1 recebem e executam o conserto

## Contrato e execução

**O que a tarefa prometeu.** `tarefa.md` pré-registra um critério de morte de quatro itens, e
a entrega falha se **qualquer um** ocorrer: (a) a aresta `em_conformidade -> devolvida` ser
recusada por alguma porta existente; (b) `despertar --ator A --reservar` devolver ordem
`revisor-critico` para o ator que devolveu como integrador; (c) a tarefa em `devolvida` não ser
oferecida a ator nenhum; (d) o executor original ser barrado por `SEPARACAO_VIOLADA` ao
transicionar `devolvida -> reivindicada`.

**O que eu medi.** Não reusei o harness do executor — ele foi escrito no scratchpad da sessão
dele e sumiu com ela (`RES-T-070` §0 e §11 declaram isso). Escrevi um do zero, `rc-t070.js`,
contra o código vivo do repositório e um root temporário próprio
(`fs.mkdtempSync(os.tmpdir() + "/rc-t070-")`), montando bundle e parecer de fachada até
`em_conformidade`:

```
resumo: 18 passaram, 0 falharam
```

Os quatro itens do critério de morte reproduzem, e reproduzem por caminho independente. Também
reproduzem, no mesmo root, as quatro portas que a entrega lista como recusas legítimas acima da
aresta (`INVALID_TRANSITION` na aresta legada, `REASON_REQUIRED`, `SEPARACAO_VIOLADA` para o
executor, `QUORUM_INSUFICIENTE` para o crítico), a guarda `DEVOLUCAO_SEM_CONSERTO` no degrau
novo da reentrega, e o item 6 de §10 — o montador continua barrado.

**A lacuna.** A entrega mede **uma** volta de devolução e generaliza para o mecanismo. §2 e a
linha da excecão em §3.1 afirmam, sem qualificar, que a excecão traz *"duas trancas novas"* e
que *"quem devolveu e quem deu o parecer continuam barrados"*. Medi a **segunda** volta, que a
entrega não mediu, e a afirmação não se sustenta ali (achado 1). A conclusão do critério de
morte sobrevive; a afirmação sobre o mecanismo é mais larga que a medição que a sustenta.

## Achados

### 1 — `maior` — as duas trancas da excecão só enxergam a volta mais recente

`exigirSeparacao` decide quem pode fazer `devolvida -> reivindicada` com
`atorDe(eventos, "devolvida")` e `atorDe(eventos, "em_revisao")` (`tarefas.js:456` e `:461`).
`atorDe` (`tarefas.js:402`) varre de trás para frente e **retorna no primeiro acerto** — ou
seja, só o ator mais recente daquele estado destino. A projeção que o despertar lê tem o mesmo
formato: `ator_revisao` e `ator_devolucao` (`tarefas.js:365` e `:368`) são o mesmo `atorDe`
singular.

Consequência: a partir da **segunda** devolução, todo juiz de volta anterior sai do escopo das
trancas. Medido em root temporário — volta 1 com crítico `B` e integrador `C`, volta 2 com
crítico `E` e integrador `F`:

```
ator_revisao lido pela projecao: E   (volta 1 foi B)
ator_devolucao lido pela projecao: F   (volta 1 foi C)

B: RECEBEU a ordem de conserto (papel agente-cientifico)
C: RECEBEU a ordem de conserto (papel agente-cientifico)
E: recusado
F: recusado
```

E não para no despertar: a transição também passa. Com os quatro testados um a um em
`devolvida -> reivindicada`, `E` e `F` levam `SEPARACAO_VIOLADA` e **`B` entra**, deixando a
tarefa em `reivindicada` — o crítico que julgou o mérito da v1 executando o conserto da v2, que
é o vício que a própria entrega nomeia em §2 (*"executar dentro do próprio veredito"*). As duas
camadas falham juntas porque leem a mesma função.

Isto não derruba o critério de morte: os quatro itens são sobre uma volta, e passam. Derruba o
alcance declarado da excecão, e por isso é `maior` e não `bloqueante`.

**Menor conserto:** um `atoresDe` plural ao lado de `atorDe` — mesma varredura, acumulando em
vez de retornar no primeiro acerto — e trocar as quatro leituras: as duas de `exigirSeparacao`
e as duas da projeção (`ator_revisao`, `ator_devolucao`, que passariam a ser conjuntos). Não
exige estado novo nem migração: a informação já está inteira na cadeia de eventos.

### 2 — `menor` — o repositório fica com 3 testes vermelhos, e a cobertura regenerável da aresta trocada é a que caiu

Confirmado por execução própria: `node --test research/testes/operacao.test.js` dá
`tests 55 | pass 49 | fail 6`. Três das seis são `ENOENT` de `obsidian/` ausente neste
checkout, anteriores e sem relação — a entrega já as media na linha de base. As outras três
(`operacao.test.js:1103`, `:1412`, `:1600`) falham todas com
`em_conformidade -> resultado_entregue nao permitido`, e são exatamente os testes que
codificam a aresta trocada.

A entrega declara isto em §5 e §10 item 1, e nomeia a causa como limite de autoridade
(`instrucoes.md` item 2 não lista `operacao.test.js`; T-069, mesma classe, tinha). Registro
como achado mesmo assim porque é o estado em que o repositório fica: enquanto isso não fechar,
a única cobertura **regenerável** da máquina de estados está vermelha na região que esta
tarefa alterou, e um `npm test` futuro não distingue "a máquina nova está certa" de "alguém
quebrou outra coisa". A proposta 1 da outbox endereça exatamente isso.

**Menor conserto:** já feito nesta rodada — confirmei a proposta 1 e ela virou **T-071**
(`propor.js confirmar --task-dir research/tarefas/T-070 --ator agente-1`). Nada mais é pedido
ao executor.

## Explicação rival

A explicação mais barata que produziria os mesmos 18 PASSOU sem que a mudança tivesse
conteúdo seria: **as asserções medem a fila e não a máquina** — isto é, `selecionar` devolve a
tarefa a quem quer que pergunte, e os `PASSOU` de (b) e (c) seriam artefato de a tarefa ser a
única do root de teste, e não da faixa nova.

Excluída, e por dois lados. Primeiro, (b) e (c) discriminam: no **mesmo** root e no **mesmo**
instante, `A` e `outro-D` recebem a ordem (`agente-cientifico -> reivindicada`) e `B` e `C` são
recusados com motivo nomeado. Se a fila servisse indiscriminadamente, os quatro receberiam.
Segundo, a discriminação sobrevive fora do despertar: `exigirSeparacao` recusa `B` e `C` na
própria transição, com `SEPARACAO_VIOLADA`, sem passar pela seleção. São dois mecanismos
independentes concordando, e o achado 1 é justamente o caso em que os dois **discordam do
declarado juntos** — o que confirma que estou medindo a função compartilhada, e não o acaso do
root.

A rival do achado 1 — *"`B` executando a volta 2 é legítimo, porque o parecer de `B` era sobre a
v1 e quem julgou a v2 foi `E`"* — foi considerada e não sustenta. A segregação que a entrega
invoca (`PAPEIS.md`, segregação mínima; condições 3 e 4 de `AGENTS.md` §2.5) é **por tarefa**,
não por volta, e a v2 é conserto da v1, não obra nova. Se a regra fosse por volta, a tranca
sobre o integrador da volta corrente também seria dispensável, e a própria entrega a escreveu.

## O que não caiu

- **Os quatro itens do critério de morte.** Reproduzidos por harness independente, 18/18. Não
  é endosso: é que a tentativa de derrubá-los falhou;
- **A escolha de `devolvida` sobre `resultado_entregue`.** A medição de (b) e (c) mostra a
  troca fazendo o que prometia — o estado, e não o motivo do evento, é o que decide o papel
  servido;
- **A honestidade do relato.** A entrega mede o item (d) **falhando** antes de consertá-lo
  (§2, `11 passaram, 1 falharam`) e reporta o segundo buraco não previsto que a mesma etapa
  achou. Reportar a linha de base vermelha antes da correção é o oposto de escolher o
  resultado;
- **§7, conferida linha a linha.** A varredura direta dos arquivos de evento acha exatamente
  as 7 ocorrências da aresta legada em 6 tarefas — `T-040`, `T-045`, `T-046`, `T-050`, `T-056`
  (eventos 10 **e** 13) e `T-062` —, e `listTasks` lê a fila real com **0** tarefas em campo
  `erro` e **0** em `resultado_entregue`. Os números batem;
- **A duplicação deliberada da guarda de T-069** (§3.3). O ramo de `em_revisao` é de fato o
  único que cobre cadeia legada, porque `devolucaoPendente` só devolve o evento de
  `resultado_entregue` quando ele vem de `em_conformidade`;
- **§10 item 6.** O montador continua barrado: a checagem de montador em `exigirSeparacao`
  precede o ramo da excecão e não é alcançada pelo `return` dele. Medido, `SEPARACAO_VIOLADA`;
- **O rigor declarado.** `R2` para uma configuração e uma escala é o teto correto; a entrega
  não reivindica mais do que mediu, e não promoveu claim.

## Oportunidades

- **OP-218** (`defeito` / `residuo-de-conserto`, `papel_alvo: planejador`), criada nesta rodada
  ao encaminhar a proposta 2: `planejar.js:45` e `labs.js:40` duplicam a lista de estados vivos
  e nenhuma conhece `devolvida`. Confirmei ao lê-las que as duas cópias **já divergiram entre
  si** — `labs.js:40` inclui `em_conformidade`, `planejar.js:45` não;
- **T-071**, criada nesta rodada ao confirmar a proposta 1: reescrever os 3 testes de
  `operacao.test.js` para a rota nova;
- O achado 1 não vira oportunidade: ele tem conserto nomeado e cabe numa tarefa, e quem decide
  a rota é o integrador ao ler este parecer.

## Menor conserto

O parecer é `maior`, não `bloqueante`: nada aqui impede integrar. Para o achado 1 deixar de
reduzir o escopo declarado, basta **uma** das duas coisas, e a escolha é de quem integra:

1. trocar `atorDe` por um `atoresDe` plural nas quatro leituras (achado 1), o que faz o
   mecanismo alcançar o que §2 e §3.1 já afirmam; ou
2. qualificar as afirmações de §2 e §3.1 — *"as duas trancas cobrem a devolução corrente"* —,
   registrando o limite como conhecido em vez de silenciado.
