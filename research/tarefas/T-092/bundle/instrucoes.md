---
id: bundle:12299474-1dec-4c44-a542-d3e150de969a:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:12299474-1dec-4c44-a542-d3e150de969a
---

# Instrucoes

Terceira volta de `T-092`. A medicao de `p <= 10^7` foi feita e entregue na primeira volta
(evento `000010`, medicao de `agente-3`), julgada no merito por `RC-T-092` (severidade `maior`,
4 achados, nenhum bloqueante), e a segunda volta (`agente-2`, 2026-09-10) aplicou em prosa os
quatro consertos do parecer e registrou tudo em `outbox/resultado.md` secao 13. **A segunda
volta nunca chegou a `resultado_entregue`**: o portao `CODIGO_SEM_INTERFACE` recusou a
reentrega (evento `000021`, `OP-716`), e depois `OP-773` manteve a tarefa bloqueada (evento
`000024`). As duas oportunidades estao `encerrada` hoje, e a tarefa voltou a montagem pelo
evento `000025`.

**O objetivo e o criterio de morte de `tarefa.md` continuam valendo palavra por palavra e nao
sao seus para reescrever.** Eles foram pre-registrados antes da medicao. A entrega congelada
neste bundle declara `56109/664579 = 0,084428` contra `0,083951`, diferenca `0,000477`,
tolerancia `0,01`; esses numeros sao da entrega (`RES-T-092` secao 6.1, fonte
`tabelas/saida_10e7.txt`), nao desta montagem.

**Escopo desta volta: reentregar a outbox que a segunda volta deixou pronta, sem alterar
nenhum numero medido e sem tocar um byte da faixa pinada.** Em tres atos:

1. **Reconferir os doze pinos.** Os dez de `resultado.md` secao 11 e os dois de secao 13.7,
   cada um contra o arquivo da outbox viva, na convencao `LF` que a propria secao 11 declara
   (`tr -d '\r' < arquivo | sha256sum`). Publique o comando e o resultado por arquivo. Se um
   unico pino divergir, **pare**: nao regenere, nao recalcule o pino, devolva pelo papel
   secao 9 dizendo qual arquivo e os dois digests.
2. **Acrescentar uma secao datada nova ao fim de `outbox/resultado.md`** (secao 14, terceira
   volta), em prosa, fora da faixa pinada, dizendo: (i) por que ha terceira volta, com os
   numeros de evento da nota de montagem 1; (ii) o que mudou no mundo depois de 2026-09-10 e
   toca frases de secao 13 — a nota de montagem 3 lista o que medi, e cada item cita o
   arquivo congelado; (iii) a reconferencia do ato 1; (iv) a resposta `sim`/`nao` de
   transferencia que o papel secao 8 exige para esta volta. Atualize `atualizado_em` do
   cabecalho e acrescente em secao 0 uma linha datada apontando para a secao 14. **Nao
   reescreva a secao 13 nem nenhuma secao anterior**: sao registro datado de outra volta, e
   correcao de frase delas entra como errata na secao 14, citando secao e linha.
3. **Entregar.** A transicao `executando -> resultado_entregue` e o proprio teste desta
   volta: e ela que mede se o portao aceita a reentrega com os dois `.js` historicos intactos.

**A faixa autenticada por `sha256` nao se reescreve** (papel secao 9.1), e nesta volta ha uma
razao a mais, mecanica: a isencao que deixa `fracao_por_escala.js` e `patch_divergencia_ap.js`
atravessarem o portao compara o `sha256` dos bytes do disco com a fotografia derivada do commit
do evento `000010` (`RES-T-210`, congelado). **Um byte alterado em qualquer dos dois desfaz a
isencao** e o portao volta a recusar. Nao abra esses dois arquivos para escrita, nem para
"so acrescentar a interface".

**Criterio de aceitacao.** A entrega desta volta e aceita se: (a) os doze `sha256` estiverem
reconferidos contra a outbox viva ao fim da rodada, com comando e saida publicados; (b) a
diferenca entre `arquivos/research/tarefas/T-092/outbox/resultado.md` (o "antes", congelado
aqui) e o `outbox/resultado.md` entregue estiver confinada ao campo `atualizado_em`, a uma
linha nova em secao 0 e a secao 14 inteira — publique o comando de `diff` e a contagem de
linhas alteradas fora dessas tres regioes, que tem de ser medida, nao declarada; (c) cada
afirmacao de estado de oportunidade ou de parecer feita na secao 14 citar o arquivo congelado
e a linha de onde sai. **Tente refutar a secao 13 em vez de confirma-la:** para cada
oportunidade que as secoes 13.5 e 13.6 nomeiam, leia o campo `estado` na copia congelada de
hoje e procure uma que contradiga o que a secao 13 escreveu em 10/set; procure tambem, nas
copias congeladas de `OP-716`, `OP-773`, `OP-800` e `OP-801`, algo que torne falsa a ultima
frase de secao 13.12 (*"nada aqui precisa ser refeito"*). Se achar, isso e resultado e vai
para a secao 14 como errata; se nao achar, escreva o que procurou e onde. Nao vale repetir a
nota de montagem como se fosse segunda evidencia.

**Se a transicao for recusada de novo** por `CODIGO_SEM_INTERFACE` ou por outra porta: nao
contorne e nao reescreva codigo pinado. O contrato de despertar secao 5.5 e o papel secao 9
dizem o que fazer — registrar a medicao e bloquear citando a oportunidade.

NAO reexecutar o instrumento, NAO promover claim, NAO arbitrar `C-013`, NAO escrever fora da
`outbox/` e NAO escrever em `fontes-legadas/`.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

---

### Nota de montagem (agente-cientifico etapa 0, agente-4, 2026-10-01, terceira volta)

Escrita por quem montou, que e quem vai executar. Nao altera o objetivo nem o criterio de
morte de `tarefa.md`. Tudo aqui e medicao de montagem sobre o estado do repositorio, com o
comando ao lado; nada aqui e conclusao cientifica, e a nota nao decide o que a secao 14 vai
dizer.

#### 1. Por que ha terceira volta — a cadeia, com numero de evento

Lido nos arquivos de `research/tarefas/T-092/eventos/` (26 arquivos, `ls | wc -l`), campos
`estado_anterior`, `estado_destino`, `ator` e `motivo` de cada um:

| evento | data (UTC) | de -> para | ator | o que o motivo registra |
|---|---|---|---|---|
| `000010` | 2026-08-26 | `executando -> resultado_entregue` | `agente-2` | a unica entrega da cadeia; a medicao e de `agente-3` |
| `000012` | 2026-08-26 | `em_revisao -> em_conformidade` | `agente-1` | merito julgado, `RC-T-092` |
| `000013` | 2026-08-26 | `em_conformidade -> bloqueada` | `agente-3` | recusa de atestar o rito da propria medicao (`OP-442`) |
| `000014` | 2026-09-02 | `bloqueada -> contexto_pendente` | `auditoria-externa` | `OP-442` encerrada |
| `000018` | 2026-09-10 | `montando_contexto -> contexto_pronto` | `agente-2` | bundle da segunda volta |
| `000021` | 2026-09-10 | `executando -> bloqueada` | `agente-2` | reentrega recusada por `CODIGO_SEM_INTERFACE`; `OP-716` |
| `000022` | 2026-09-24 | `bloqueada -> contexto_pendente` | `codex-ator-b` | `OP-716` encerrada por `T-194`; declara que `OP-773` segue aberta |
| `000024` | 2026-09-24 | `montando_contexto -> bloqueada` | `agente-5` | `OP-773` permanece: nenhuma fotografia na cadeia |
| `000025` | 2026-10-02 | `bloqueada -> contexto_pendente` | `agente-1` | `OP-773` encerrada por `T-210` |
| `000026` | 2026-10-02 | `contexto_pendente -> montando_contexto` | `agente-4` | esta montagem |

Nenhum evento desta cadeia devolveu a entrega por defeito de medicao. Os eventos nao entram
no bundle (ver `Exclusoes`); o que deles importa esta nesta tabela.

#### 2. A outbox que voce recebe esta como a segunda volta a deixou — medido hoje

`sha256sum` e `tr -d '\r' < f | sha256sum` sobre os 14 arquivos de
`research/tarefas/T-092/outbox/` (`resultado.md`, `propostas.md`, 4 em `codigo/`, 8 em
`tabelas/`), em 2026-10-01:

- os **dez** arquivos pinados em `resultado.md` secao 11 (linhas 644 a 653) batem, um a um,
  na coluna `LF`; os sete `.txt` batem tambem na coluna `CRLF` com os bytes brutos;
- os **dois** arquivos de secao 13.7 (linhas 855 e 856) batem:
  `codigo/errata_2026-09-10.js` `804045f7...` e `tabelas/errata_2026-09-10.txt` `37da3268...`;
- `resultado.md` e `propostas.md` estao em `LF` (digest bruto igual ao digest sem `\r`).

Isto e a conferencia da montagem e **nao substitui o ato 1**: entre este congelamento e a sua
entrega a arvore pode mudar, e o criterio (a) pede a conferencia ao fim da rodada.

Os 14 arquivos estao congelados em `arquivos/research/tarefas/T-092/outbox/`, com
`origem_estado: montando_contexto` declarado na tabela de Arquivos — congelar fotografia de
outbox viva e decisao consciente, e esta e ela. `resultado.md` congelado e o "antes" do
criterio (b).

#### 3. O que mudou no mundo desde 2026-09-10 — medido, nao decidido

Para cada item, o comando foi `grep -m1 '^estado:'` no arquivo da oportunidade ou do parecer,
ou `grep '^estado_operacional:'` em `tarefa.md` da tarefa nomeada, em 2026-10-01.

**(a) O portao que barrou a segunda volta foi consertado em dois tempos.** `OP-716`:
`encerrada` (conserto por `T-194`, `concluida`). `OP-773`: `encerrada` (conserto por `T-210`,
`concluida`). As duas oportunidades e `RES-T-210` estao congelados aqui. O que `RES-T-210`
instalou, nas palavras do comentario de `tarefas.js` que eu li (linhas 238 a 244 do arquivo
vivo): quando o ultimo `resultado_entregue` nao gravou `outbox_codigo_sha256`, a fotografia e
derivada do git, do commit que acrescentou o evento.

**(b) Sonda de montagem, somente leitura, sem transicao.** Um script de rascunho meu chamou
`readEvents`, `fotografiaDeReferencia(eventos, null)` e `validateDeliveryReady` exportados por
`research/ferramentas/tarefas.js` sobre a pasta viva da tarefa. Saida: a fotografia devolvida
foi `fracao_por_escala.js=c74b8dc3...2d08;patch_divergencia_ap.js=146ea243...c4e3` (os mesmos
dois digests de secao 11); com ela `validateDeliveryReady` **nao lancou**; com fotografia
vazia lancou `CODIGO_SEM_INTERFACE` em `fracao_por_escala.js`. **Limite desta sonda, escrito:**
ela exercita so a porta de interface. Nao exercita claim lease, separacao de atores nem as
outras portas de `transitionTask`, e o script nao esta no bundle — voce nao pode reexecuta-lo
e nao deve cita-lo como evidencia sua. A evidencia da sua volta e a transicao real.

**(c) Dois residuos de desenho do conserto estao abertos e nomeiam este mecanismo.** `OP-800`
(`aberta`): a referencia derivada e o estado de `outbox/codigo` no **commit** que acrescentou o
evento, nao no instante do evento. `OP-801` (`aberta`): renomeacao de pasta por `git mv`. As
duas estao congeladas aqui para voce ler; a tabela de `OP-773` (secao *Evidencia nova*) traz,
para `T-092`, os blobs do commit `38af91f6` e registra `errata_2026-09-10.js` como ausente
daquele commit e com interface. Se alguma delas alcanca esta cadeia e pergunta sua, e faz
parte do "tente refutar" do criterio.

**(d) Estados que a secao 13 cita, como estao hoje.** `OP-310` `encerrada`, `OP-325`
`encerrada`, `OP-152` `encerrada`, `OP-288` `aceita`, `OP-329` `aceita`, `OP-309` `encerrada`,
`OP-436` `encerrada`, `OP-437` `encerrada`, `OP-438` `aceita`; `RC-T-092` `aberta`, severidade
`maior`. Mais forte que o estado: um `diff` das colunas `caminho` e `sha256` do manifesto de 09/set
contra este mostra que os nove arquivos de oportunidade, `RC-T-092` e `RC-T-091` tem hoje
**o mesmo `sha256`** que tinham no bundle da segunda volta — as unicas linhas que diferem
entre os dois manifestos sao as tres de norma do item (e), `resultado.md` e `propostas.md`
desta outbox, e as oito linhas novas (`OP-716`, `OP-773`, `OP-800`, `OP-801`, `RES-T-210`,
`busca-literal.js` e os dois `errata_2026-09-10`). Nao comparei nenhum desses arquivos com o
texto de secao 13 — isso e o seu "tente refutar".

**(e) A norma mudou.** O papel `agente-cientifico.md` congelado aqui (`13c56b98...`) nao e o
da segunda volta (`1926a3d0...`): o plano automatico de hoje, comparado por `diff` com as
linhas do manifesto de 09/set, mostra tres diferencas na norma — o papel, a ferramenta nova
`busca-literal.js` (que o papel secao 0.2 passou a nomear) e
`protocolos/historico-de-arquivo.md` (`2b747787...` -> `65b6f57b...`). As tres fontes
cientificas-nucleo (`REGISTRY.md`, `STATE.md`, `RETRACTIONS.md`) e os dois `.cpp` objeto da
tarefa tem hoje o mesmo `sha256` de 09/set. **Leia `papel.md` deste bundle, nao o da volta
anterior.**

#### 4. Portao de precedencia — reexecutado hoje

`node research/ferramentas/portao-precedencia.js buscar` com as mesmas **20 consultas** da
segunda volta (`0.083951`, `0,083951`, `0.084428`, `0,084428`, `6590`, `56109`, `664579`,
`78498`, `compute_ap_fast`, `compute_ap`, `divergencia_ap`, `divap`, `m2_ec_detrended`,
`MAX_P`, `cornacchia`, `eisenstein`, `C-013`, `theta_EC`, `0.894`, `0,894`), em
`fontes-legadas/brain/REGISTRY.md`, `fontes-legadas/brain/.research/RETRACTIONS.md` e
`fontes-legadas/brain/.research/STATE.md` (`arquivos_varridos: 3`), com dois controles
positivos, `C-013::REGISTRY.md` e `0.894::REGISTRY.md`, os dois com `passou: true`.

`total_hits: 11`: `C-013` 3 (`REGISTRY.md:21`, `:22`, `:101`), `eisenstein` 3 (`:21`, `:23`,
`:108`), `theta_EC` 1 (`:101`), `0.894` 1 (`:101`), `0,894` 1 (`:101`), `cornacchia` 1
(`:104`), `MAX_P` 1 (`:157`). **Zero hits para as oito consultas numericas e para
`compute_ap_fast`, `compute_ap`, `divergencia_ap`, `divap` e `m2_ec_detrended`.** A mesma
distribuicao que a nota de 09/set registrou; o hit de `MAX_P` em `:157` e o falso positivo
por substring que a proposta no 7 de `outbox/propostas.md` ja carrega.

**Limite deste negativo:** vale para estas 20 grafias nestes 3 arquivos, e nao mais. Nao
autoriza "zero precedentes" nem "o tema nao aparece". A consulta efetiva e os code points de
cada termo foram publicados pela ferramenta; a lista e a mesma da volta anterior, herdada e
nao rederivada — a tarefa nao afirma novidade e esta volta nao mede nada novo.

**A cerca sobre `C-013` continua imposta.** `REGISTRY.md:101` traz o claim e `REGISTRY.md:22`
o lista entre retratados; a contradicao nao e sua para arbitrar. Esta tarefa mede o
instrumento, nao `theta_EC`.

#### 5. Propriedade (papel secao 0.1)

Os dois motores entram por `fontes-legadas/`, raiz autoritativa para entidade em fase
`legado`, `preparada` ou `validada`. Os artefatos de `T-091` entram pela outbox de tarefa
`concluida` (imutaveis). Os de `T-092` entram pela outbox viva com `origem_estado` declarado.
`RES-T-210` entra pela outbox de tarefa `concluida`. Nenhuma entidade entra pelos dois lados.

#### 6. O bundle da segunda volta foi movido, nao apagado

O `build` recusa diretorio `bundle/` nao vazio (`OUTPUT_EXISTS`). O bundle de 2026-09-10
(`contexto_sha256` `2626d1b5e392118b47c005a81a758bf50557abb67285750ecd65a2d2bd2d3cf9`,
conferido por `sha256sum bundle/contexto.md` antes de mover, igual a linha 11 de
`prova-contexto.md` dele) foi **movido** por mim para a minha pasta de rascunho fora do
repositorio, e continua recuperavel pelo git: `git log -1 -- research/tarefas/T-092/bundle/contexto.md`
devolvia `e96178ed`, de 2026-09-09, antes da troca. O manifesto de montagem da segunda volta
foi sobrescrito por este no mesmo caminho e tambem fica no historico do git.

As quatro linhas que o manifesto de 09/set carregava em `Referencias nao resolvidas` nomeavam
caminhos sob `legacy/` herdados do manifesto de 26/ago (segundas copias dos dois motores,
`m2_ec_logdetrend.cpp` e `LOG_PESQUISA.md`). **Nao as carrego naquela tabela**: o papel secao
0.5 diz que referencia nao resolvida bloqueia a montagem, e nenhuma delas e fonte que esta
volta pede — sao historia de dois bundles atras. Ficam registradas aqui, em prosa, para que a
diferenca entre os bundles nao seja silenciosa: `legacy/` nao existe no disco, e os dois
motores autoritativos estao congelados a partir de `fontes-legadas/`.

#### 7. Fronteira desta volta

Voce reconfere doze pinos, acrescenta a secao 14 e entrega. Voce **nao** reexecuta o
instrumento, **nao** reescreve a faixa pinada nem as secoes 0 a 13 (salvo a linha nova de
secao 0 e o `atualizado_em`), **nao** arbitra `C-013`, **nao** conserta `OP-288`, `OP-329`,
`OP-438`, `OP-800` nem `OP-801`, e **nao** promove `0,083951` nem `0,084428` a constante.
O campo `ator: agente-3` do cabecalho de `resultado.md` nomeia quem mediu; cada volta assina
a propria secao, e trocar o campo apagaria essa proveniencia.

Se algo que voce precisa nao estiver no bundle, o papel secao 9 manda devolver com
ponto-alvo, e nao reabrir o repositorio.

## Equivalencias de caminhos legados

- `legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp` -> `fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp` (sha256 `4a367ad3ab25bb4bfd5e8ddf55ed68ff60121aa396b65d912eac54a692d48e7e`)
- `legacy/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_2026-05-14.md` -> `fontes-legadas/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_2026-05-14.md` (sha256 `3bcd27e773f61a61513d76a78b0ad639e151c5a6ae16daa219c0739edc8fd9c8`)
- `obsidian/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_psiE.cpp` -> `fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_psiE.cpp` (sha256 `56570a3d12a93bceb86aed18fa55b28c4e571b5872bdc17ca21465e583706d9f`)

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
