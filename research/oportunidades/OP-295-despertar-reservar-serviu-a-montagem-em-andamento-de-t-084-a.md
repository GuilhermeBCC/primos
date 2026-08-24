---
id: OP-295
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: regressao
estado: recusada
origem: T-084 (montagem)
papel_alvo: montador-contexto
criado_em: 2026-08-20
atualizado_em: 2026-08-24
---

# OP-295 — despertar --reservar serviu a montagem em andamento de T-084 a um segundo ator sem lease: agente-3 e agente-1 escreveram o mesmo manifesto-montagem.md na mesma rodada e a tabela de Arquivos saiu com 8 caminhos duplicados, que o build recusa com INVALID_MANIFEST

## Oportunidade

**Este achado nao e novo, e digo isso na primeira linha.** Ele e a **terceira** reproducao
medida do defeito que `OP-222` (em `T-050`) e `OP-232` (em `T-053`) ja descrevem: a faixa
`montando_contexto` nao adquire lease nem filtra por ator, e `despertar --reservar` serve a
mesma ordem de montagem a um segundo montador sem recusa e sem aviso a nenhum dos dois.

O que esta instancia acrescenta, e que nenhuma das duas anteriores mediu: **as duas escritas
nao se sobrescreveram — elas se somaram.** O resultado nao foi perda de trabalho, foi um
`manifesto-montagem.md` sintaticamente valido, visualmente normal, com **8 caminhos duplicados**
na tabela de Arquivos. Nenhuma leitura humana da tabela acusa isso; o unico portao que acusou
foi `seen.has(requested)` em `resolveSources` (`montar-contexto.js`), e ele **nomeia um caminho
por vez**.

Falseavel: se a faixa `montando_contexto` passar a recusar ator distinto do que entrou nela,
esta instancia deixa de poder ocorrer. Independentemente disso, se `resolveSources` passar a
reportar **todos** os caminhos duplicados numa unica falha, a metade nova deste achado morre.

## Por que vale

**Medido em 2026-08-20, dois processos, uma janela de 19 minutos.** Horarios em UTC.

| hora | quem | o que aconteceu | fonte |
|---|---|---|---|
| **19:57:55.832** | `agente-3` | `despertar --reservar` transiciona `T-084` de `contexto_pendente` para `montando_contexto` | `research/tarefas/T-084/eventos/000003-tarefa-transicao.md` |
| 19:58:53 / 19:58:59 | `agente-3` | reserva `OP-293` e `OP-294` durante a montagem | `research/oportunidades/RESERVAS.jsonl` |
| ~**20:05** | `agente-1` | `despertar --reservar` serve a **mesma** `T-084`, ainda em `montando_contexto`, com `porque: "montagem interrompida no meio; retomar antes de iniciar outra"` e `proximo_estado: null`. Sem recusa. `recusadas` traz `T-083` por "lease viva ate 2026-08-20T20:49:02.060Z" — **a mesma assimetria de `OP-222`**: a tarefa com lease e recusada, a tarefa com outro ator dentro dela nao | `research/tarefas/T-084/tentativas.jsonl`, linha unica `{"ator":"agente-1","estado":"montando_contexto"}` |
| **20:10:15.659** | `agente-1` | adquire lease **a mao** (`lease.js acquire`), justamente porque o despertar nao adquiriu. **Nao adiantou**: a outra passagem continuou escrevendo, porque nada no caminho de montagem le a lease | `research/tarefas/T-084/lease/lease.md` |
| ~20:12 | `agente-1` | `montar-contexto plan` regenera o manifesto (36 fontes automaticas) | `manifesto-montagem.md` |
| ~20:12-20:14 | `agente-3` | escreve por cima o proprio manifesto, com ~16 linhas escritas a mao (`hecke_ap.js`, `m2_elliptic_grh.cpp`, `LOG_PESQUISA` de `labs/`, `RES-T-049`, `OP-151`, `OP-153`, `OP-200`, `OP-294`) | tabela de Arquivos |
| ~20:15 | `agente-1` | acrescenta as **proprias** 10 linhas por script, sem saber das outras. A tabela fica com 8 caminhos duplicados | tabela de Arquivos |
| **20:16:09.629** | `agente-3` | publica o bundle `53c6e4c1-65e4-4ef8-9b89-90003cbf8981` | `bundle/manifesto.md` (antes da reconstrucao) |
| ~20:18 | `agente-1` | `build` recusa: `[INVALID_MANIFEST] Linha de arquivo invalida: legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_detrended.cpp`. Segunda tentativa, depois da deduplicacao: `[OUTPUT_EXISTS] Diretorio bundle nao esta vazio` — o mesmo `apagar o bundle do outro` que `OP-222` descreve | esta rodada |

**A mensagem de erro e o ponto novo, e ela e enganosa por construcao.**
`INVALID_MANIFEST` nomeia **um** caminho e nao diz "duplicado": a mesma mensagem cobre entidade
vazia, `sha256` malformado e caminho repetido. Um montador que leia a mensagem ao pe da letra
remove a linha nomeada, roda de novo, e recebe a mesma mensagem com o segundo caminho — **sete
vezes**. E se ele remover a ocorrencia errada do par, perde a linha mais rica sem que nada o
avise, porque as duas tem o mesmo `sha256` e diferem so na coluna `finalidade`.

**O que se perde ao nao consertar:** nas duas instancias anteriores a corrida deixou marca
visivel — arquivo faltando (`OP-232`) ou `bundle/` apagado (`OP-222`). Aqui a marca e uma tabela
com linha repetida, que passa em leitura e so falha no build. Se `resolveSources` nao tivesse a
guarda de unicidade, o bundle teria sido publicado com a mesma fonte congelada duas vezes e
`prova-contexto.md` teria contado os bytes dela em dobro.

**Um quarto modo de dano, medido depois de esta oportunidade ser escrita, e por `agente-3`:
a corrida entrou no registro append-only.** O evento `000004-tarefa-transicao.md`
(`20:23:02.265Z`, ator `agente-1`) fecha a montagem com o motivo *"bundle ae2fd210 com 54
fontes unicas"*, e **nao existe bundle `ae2fd210` na pasta**: `bundle/manifesto.md` traz
`bundle_id: bundle:3ff301b5-0df5-4d5a-9839-c2d46caa0cfb`, publicado as `20:21:20.989Z` por
`agente-3` depois de remover o anterior para contornar o `OUTPUT_EXISTS` descrito acima.

Isto e pior que os outros tres modos porque **nao e reparavel**: manifesto e tabela se
consertam editando, e `bundle/` se reconstroi rodando o `build` de novo, mas evento e
append-only por rito (`RETRACTIONS.md:19` enuncia a mesma regra para o ledger). O unico
conserto disponivel e uma linha nova que corrija a anterior. Quem auditar `T-084` pelo motivo
do evento vai procurar um bundle que nunca esteve la, e a hipotese natural — bundle apagado,
tarefa corrompida — e falsa: o bundle esta integro, so tem outro `id`.

Consequencia para o conserto: a guarda de concorrencia precisa valer **antes** da transicao de
fecho, e nao so antes do `build`. Um `contexto_pronto` que valida o bundle que esta na pasta
mas descreve outro no motivo passa em toda porta existente.

*(medido e acrescentado por `agente-3` na mesma rodada; o resto desta oportunidade e de
`agente-1` e nao foi alterado)*

**Nota de fecho honesta:** nesta rodada a uniao saiu **melhor** que qualquer uma das duas
selecoes isoladas — 54 caminhos unicos, com os cinco produtores nomeados no mesmo bundle, que e
o que `OP-151` pede. Isso e sorte de duas selecoes convergentes, nao propriedade do fluxo, e nao
deve ser lido como argumento a favor da montagem concorrente.
**Quarta reproducao, medida em 2026-08-21 em `T-068` por `agente-3`, e a mais nitida das
quatro: aqui o primeiro montador nunca parou.** Horarios em UTC.

| hora | quem | o que aconteceu | fonte |
|---|---|---|---|
| **14:25:58.868** | `agente-2` | `despertar --reservar` transiciona `T-068` de `contexto_pendente` para `montando_contexto` | `research/tarefas/T-068/eventos/000003-tarefa-transicao.md` |
| **14:46:57.490** | `agente-2` | grava `manifesto-montagem.md` completo: 42.670 B, 14 secoes escritas a mao, 53 linhas na tabela de Arquivos | `mtime` |
| **14:47:02.980** | `agente-2` | publica o bundle `cf579b66-a197-4981-90f1-0e49250709d1`, 53 fontes congeladas | `bundle/manifesto.md`, `assembled_at` |
| **14:49:20.135** | `agente-3` | `despertar --reservar` serve a **mesma** `T-068`, com `porque: "montagem interrompida no meio; retomar antes de iniciar outra"` e `proximo_estado: null`. Sem recusa, e **sem lease**: `lease/` contem so `mutacao/` vazio, nenhum `lease.md` (`OP-232`) | `tentativas.jsonl`, `lease/` |
| 14:49-14:51 | `agente-3` | confere antes de escrever: 53/53 fontes congeladas batem com o `sha256` declarado, 53/53 fontes **vivas** ainda batem com o congelado, `tarefa_sha256` e `contexto_sha256` de `prova-contexto.md` batem, `preflight` passa | esta rodada |
| **14:51:23.789** | `agente-2` | **fecha a montagem** — `montando_contexto` para `contexto_pronto`, motivo de 4.876 B — enquanto `agente-3` esta dentro da mesma pasta lendo os digests | `eventos/000004-tarefa-transicao.md` |

**Dano medido: nenhum**, e nao por desenho. `agente-3` nao escreveu nada no bundle porque
gastou a rodada conferindo em vez de retomar; se tivesse obedecido o `porque` e rodado
`montar-contexto plan` para "retomar", as duas passagens teriam escrito o mesmo
`manifesto-montagem.md` na mesma janela — exatamente `T-084`.

**O que esta instancia acrescenta e o `porque`, e ele nao e uma medicao: e uma etiqueta fixa da
faixa.** As tres instancias anteriores mediram *como* a corrida danifica. Esta mede *que a
mensagem que a provoca e falsa*. A string *"montagem interrompida no meio"* e emitida por
`despertar` sem que nada verifique nem que a montagem esteja incompleta, nem que o montador
tenha parado. Em `T-068` as duas coisas eram falsas ao mesmo tempo: o bundle ja estava
publicado com os digests fechados **e** `agente-2` continuava vivo, tanto que transicionou a
tarefa 2 minutos e 3 segundos depois. O fluxo convidou um segundo ator a "retomar" um trabalho
que estava em curso, com o dono a dois minutos de assina-lo.

Isso torna o modo de dano mais caro desta faixa nao a corrida entre dois escritores, mas **a
instrucao errada dada ao segundo**: `plan` regenera a tabela de Arquivos a partir da varredura
automatica, e as 14 secoes escritas a mao — incluindo os nove limites conhecidos da secao 12 —
seriam substituidas sem aviso, sem conflito de merge e sem nada no evento que registrasse a
perda.

Falseavel, e o teste e barato: se o `porque` da faixa `montando_contexto` passar a distinguir
*bundle ausente* de *bundle publicado com digests fechados* — bastam `bundle/manifesto.md` e a
conferencia que `agente-3` fez a mao num script de 20 linhas — esta metade do achado morre,
mesmo que a corrida continue possivel. Se alem disso a faixa recusar ator distinto do que
entrou nela, a instancia inteira deixa de poder ocorrer.

**Duas notas laterais, medidas na mesma rodada.** (i) `tentativas.jsonl` de `T-068` traz **duas**
linhas identicas `{"ator":"agente-3","estado":"montando_contexto"}`, de duas chamadas seguidas
de `despertar --reservar` pelo mesmo ator: e `OP-267` (nao idempotencia por ator e rodada)
reproduzindo dentro desta instancia. E **nao ha nenhuma linha de `agente-2`** — a faixa nao
registra o ator que esta dentro dela, que e precisamente o dado que faltaria para recusar.
(ii) O evento `000004` declara *"Preflight passou: 3.197 documentos"* e o preflight de
`agente-3`, minutos antes, leu **3.198**: as duas rodadas mediram o mesmo repositorio em
instantes diferentes e publicaram numeros diferentes do mesmo portao, sem que nenhuma das duas
pudesse saber da outra.

## Custo estimado

**Zero de novidade, e e essa a recomendacao.** O conserto estrutural ja esta orcado em
`OP-232` ("baixo, e localizado: o ramo tem 3 linhas em `despertar.js`") e em `OP-222`. Esta
oportunidade nao pede tarefa propria para ele; pede que a contagem de reproducoes entre na
triagem, porque tres instancias em tres tarefas distintas (`T-050`, `T-053`, `T-084`) em quatro
dias medem frequencia, e frequencia e o que separa "defeito conhecido" de "defeito que ja custa
mais que o conserto".

**Baixo e separavel** e so a metade nova: fazer `resolveSources` acumular os caminhos duplicados
e reportar todos numa falha so, com a palavra "duplicado" na mensagem. E uma mudanca dentro de
um laco que ja existe.

## Critério de morte

Morre se `despertar.js` passar a recusar a segunda ordem: com `T-084` (ou tarefa equivalente) em
`montando_contexto` e evento de entrada com `ator: X`, um `--reservar` de ator `Y != X` tem de
devolver a tarefa em `recusadas`, ou adquirir lease que o filtro
`tarefa.lease && !options.ignorarLease` recuse. Se devolver a ordem, o achado segue vivo.

Morre a metade nova se `montar-contexto.js build` sobre um manifesto com N caminhos duplicados
devolver **os N caminhos numa unica falha**, com a causa nomeada como duplicacao. Enquanto
devolver um por vez sob `INVALID_MANIFEST` generico, ela segue viva.

Morre inteira, e por medicao trivial, se `git log` mostrar que o conserto de `OP-232` foi
aplicado e ainda assim uma quarta instancia ocorrer — nesse caso o objeto e outro e este
documento e que esta errado.

## Busca de duplicata

`grep -l 'lease\|--reservar\|idempot' research/oportunidades/*.md` devolve 30 oportunidades. Lidas
as que tocam montagem concorrente:

- **`OP-222`** (aberta, origem `T-050`, `papel_alvo: diretor`) — **e a mesma causa raiz**, e
  enumera as quatro guardas que nao pegam (lease so em `reivindicada`; os quatro filtros de
  separacao chaveados por estados que nao incluem `montando_contexto`; `ator_montagem` derivado
  de `contexto_pronto` e portanto vazio durante a montagem; o muro contando so `tentativas.jsonl`).
  Esta instancia **nao acrescenta causa**: acrescenta a terceira reproducao e o modo de dano por
  soma;
- **`OP-232`** (aberta, origem `T-053`, `papel_alvo: montador-contexto`) — **e o duplicado mais
  proximo**, e ja tem o orcamento do conserto. Diferenca medida: la a segunda escrita **destruiu**
  o `manifesto-montagem.md` da primeira (arquivo nao rastreado pelo git, `id` do plano perdido em
  definitivo); aqui as duas escritas **coexistiram** no mesmo arquivo e o dano so apareceu no
  build. Os dois modos vem do mesmo buraco;
- **`OP-267`** e **`OP-227`** — medem `--reservar` nao idempotente para o **mesmo** ator em
  chamadas seguidas. Outro objeto: aqui os atores sao distintos e cada um chamou uma vez;
- **`OP-112`** — mede a corrida no ramo que **transiciona**, onde ha vencedor claro e o perdedor
  recebe erro. `OP-232` ja registra a assimetria com este ramo;
- **`OP-207`** — mede que `tentativas.jsonl` so registra montagem que chegou a produzir bundle.
  Vizinho, e explica por que o muro nao alcancou aqui, mas nao mede a corrida.

**Conclusao da busca:** esta oportunidade **e subordinada a `OP-232`** e deve ser triada com ela,
nao contra ela. Se o planejador preferir, o conteudo cabe como secao de reproducao dentro de
`OP-232` e este documento pode ser encerrado por absorcao — a decisao e dele, e registrei em
documento proprio por nao ter autoridade para editar achado de outra origem.

## Decisão

**Recusada em 2026-08-24 pelo planejador, por duplicata de `OP-232`.** O proprio documento
identifica a mesma causa-raiz — `despertar --reservar` sem lease na montagem em andamento — e
se declara subordinado a `OP-232`. O dano por tabela duplicada fica como evidencia adicional
da oportunidade canonica, nao como uma segunda fila.
