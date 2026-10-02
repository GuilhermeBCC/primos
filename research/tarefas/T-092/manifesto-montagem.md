---
id: montagem:T-092:bcf00fa7-ea3f-4eb3-a1c8-98cd04ba6865
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-10-01
atualizado_em: 2026-10-01
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-092
papel: agente-cientifico
tarefa_sha256: 9c952c4fde64211eae7000b261860174f28ef0ef9b8ce3ae818989ef5dc28107
tarefa_contrato_sha256: 986668988867e8c03408259cb086029377c04fc8ec6228ed8df9dd50de41f046
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano de contexto — T-092 (terceira volta)

## Instrucoes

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

## Arquivos

| entidade | caminho | sha256 | finalidade | origem_estado |
|---|---|---|---|---|
| SRC-BRAIN-REGISTRY | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | fonte cientifica autoritativa |  |
| SRC-BRAIN-STATE | fontes-legadas/brain/.research/STATE.md | 1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab | fonte cientifica autoritativa |  |
| SRC-BRAIN-RETRACTIONS | fontes-legadas/brain/.research/RETRACTIONS.md | 662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d | fonte cientifica autoritativa |  |
| research.manifesto | research/MANIFESTO.md | 66d0a5a69e26451cc32d4a24c953225d34ff1dce0eabb32ab04adc03531dc977 | perfil normativo e papel |  |
| research.taxonomia.documentos.v1 | research/taxonomia/documentos.md | 159494c95a1e0de09d5c7c468a56f044f43bead4f0f3f6bff76cde63f8c451ee | perfil normativo e papel |  |
| research.taxonomia.enunciados.v1 | research/taxonomia/enunciados.md | eb92e1a59d4ee065a4e08f24e63271ca8ce96f67a45a2b1a7d3d295a8cd3210c | perfil normativo e papel |  |
| research.taxonomia.estados.v1 | research/taxonomia/estados.md | af9cbfbd5f4f155f7db1a2098c2529d8ea3c1a74e13080ac0d62ae01b15c66ac | perfil normativo e papel |  |
| research.taxonomia.relacoes.v1 | research/taxonomia/relacoes.md | e97e3c7038b3bac52e6f7b52d653bcfa08c91837ff4c35f91cb02d192a76eed0 | perfil normativo e papel |  |
| research.taxonomia.aliases-legado.v1 | research/taxonomia/aliases-legado.md | fa2e0cb893cc49b3bd1b2c8c2f1202a60eb7698bd6fa26a39e4f9e0fa0b95114 | perfil normativo e papel |  |
| research.schemas.documento.v1 | research/schemas/documento.schema.md | 6a351f2c87d4677e57329ac098f52cbcfba8f50e31fb9e6243ac3643566ec5db | perfil normativo e papel |  |
| research.schemas.evidencia.v1 | research/schemas/evidencia.schema.md | dca455f26d0c59936bca9f323a85f9a82078dc536f747cd3150ee95cc4d7b2df | perfil normativo e papel |  |
| research.schemas.estudo.v1 | research/schemas/estudo.schema.md | 6a48d2ff5f1cf73eb07ba4deffa6176d664dc450f84aee7c0ad2821b49546269 | perfil normativo e papel |  |
| research.schemas.tarefa.v1 | research/schemas/tarefa.schema.md | 4ebcee17dc83f3446babc44bb23a8d2cf368997779e077b897c8eda85250b437 | perfil normativo e papel |  |
| research.schemas.evento.v1 | research/schemas/evento.schema.md | 8ba5231b6fd861ea7424c57090a602b02635fc97d68a241a0a985d12ecb2b93e | perfil normativo e papel |  |
| research.protocolo.isolamento-aplicacao.v1 | research/governanca/protocolos/isolamento-aplicacao.md | a268d3d96c19c9f2d8c8f7bf14ccc591f69f98e2ffab45ac672be7cf4f470512 | perfil normativo e papel |  |
| research.protocolo.ciclo-tarefa.v1 | research/governanca/protocolos/ciclo-tarefa.md | c380b052e2785bee61685512b1e33c6a30d60532f33c81b9d20b04ec4bab0e45 | perfil normativo e papel |  |
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 13c56b98548fcee43761749d0b469d10769fca3120ac7e868cf290211635af58 | perfil normativo e papel |  |
| research.ferramentas.busca-literal | research/ferramentas/busca-literal.js | 31ed901cd96c32a21cb92f489dfd16d9630b558d8f106f21696f9458adeef876 | perfil normativo e papel |  |
| research.ferramenta.extrair-declaracao-js | research/ferramentas/extrair-declaracao-js.js | 27e435d6635d5f4032562c69d9a041bfb0a195bfe56e284fba1550b06c88414f | perfil normativo e papel |  |
| research.governanca.papeis.v1 | research/governanca/PAPEIS.md | f19be1a434f4bf73d34425a8f345bb429136c6e26601085ebae932a6c5b0a6a2 | Wikilink normativo de research/MANIFESTO.md |  |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | 3c51b382ffb5fbdbce2559028de845971b2eb274181decf066c92c0175485676 | Wikilink normativo de research/taxonomia/aliases-legado.md |  |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | f4e630890d712030ce7eb4b884cd37664283f1fd76d288ccb8b13fddfffca08f | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.papel.montador-contexto.v1 | research/governanca/papeis/aposentados/montador-contexto.md | db6bd782fd478eff2fe55a2062dfe9bb6c2c2f21bdfe51eaa40afe64c84a7875 | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | 189578670f0e19216dd0b7d56378123d5b61a98ee9fb157caec1dc43f63060cc | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.curador.v1 | research/governanca/papeis/curador.md | 827d9bb2cf592a38cdf112dcd6cd6db8c253a1ed02a20b6004b0cc8bfbb33041 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.diretor.v1 | research/governanca/papeis/diretor.md | cd2927f3022bee9123543b79d53080a8186b017242e4ebd87836cdb5395dd857 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.revisor-critico.v1 | research/governanca/papeis/revisor-critico.md | d8c4d5ab825478315f2c1feba9b6a46f5c66c0e2652bade1c200c5b31548de69 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.revisor-integrador.v1 | research/governanca/papeis/revisor-integrador.md | 5d9c215a03ffd5fb18944d9743c24905dcd76799ada11ccef698906bd5cf9da1 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.protocolo.melhoria-continua.v1 | research/governanca/protocolos/melhoria-continua.md | 2d7584ef7c6326e928dc0ef783c33dd8b89ed29597c8b4f4965a4a187a639754 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.protocolo.pulso-da-pesquisa.v1 | research/governanca/protocolos/pulso-da-pesquisa.md | 032aace14e8c19780a13b265accfb86f6ff6f6dc2d5d640040b458ae3a69c456 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.zelador.v1 | research/governanca/papeis/zelador.md | c000dc683daf0a028426462ab088a8856a6d1afae2171d46ee518f49f34be592 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.governanca.convivencia.v1 | research/governanca/PROTOCOLO-DE-CONVIVENCIA.md | cfa35552cf89b04158d670a0fbb3f70cc14e8de4ba589c0956889e6040e831e5 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.protocolo.historico-arquivo.v1 | research/governanca/protocolos/historico-de-arquivo.md | 65b6f57bf3f2d0f844fa7b3b23151eba3447c6c43cea01ee3760b798c7ccf0c8 | Wikilink normativo de research/schemas/historico.schema.md |  |
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | 90b8b161c1b53345d47e09c45d79c740bb27d1109b608f82081c40a4c3f8e203 | Wikilink normativo de research/governanca/protocolos/melhoria-continua.md |  |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | 2eb964914fa488abd383572650bd8be9625496d28b8c6ba8d9abc42d78cd2267 | Wikilink normativo de research/governanca/protocolos/oportunidades.md |  |
| SRC-M2-EC-FAST-CPP | fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp | 4a367ad3ab25bb4bfd5e8ddf55ed68ff60121aa396b65d912eac54a692d48e7e | objeto da tarefa: motor 1, o fonte de compute_ap_fast. Mesmo sha256 das duas montagens anteriores |  |
| SRC-M2-EC-DETRENDED-CPP | fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_detrended.cpp | f2c17abe7cdf0489186c98458b391ccde1f970adceb74e0b0ea7d6e8d376f210 | objeto da tarefa: motor 2, o fonte de compute_ap e do teto MAX_P que o titulo da tarefa cita. Mesmo sha256 das duas montagens anteriores |  |
| SRC-DIVERGENCIA-AP-CPP | research/tarefas/T-091/outbox/codigo/divergencia_ap.cpp | 1536011459ea0ad7b06741eb791d3cdda1214145b6e0b1ecbadf6abbfd0e8eaf | o instrumento congelado de T-091, base do divergencia_ap_escala.cpp desta outbox; T-091 esta concluida, logo o artefato e imutavel |  |
| TAB-T-091-SAIDA | research/tarefas/T-091/outbox/tabelas/saida_divergencia.txt | 4eb6f048317d71c5b580ca621b225e188129b6edc8f14fbeb1fd5a38fa62631e | a saida integral de 10^6 de T-091, de onde sai a fracao 0,083951 do criterio de morte. sha256 em LF, que e como a ferramenta de montagem congela saida textual de outbox |  |
| RES-T-091 | research/tarefas/T-091/outbox/resultado.md | 10ef69e6947bed363c931b931ffce5e974c8ef332956a5b2698f2905bdc02a62 | a entrega de T-091: fonte da fracao de referencia e objeto do Achado 1 de RC-T-092, ja tratado em RES-T-092 secao 13.1 |  |
| PROP-T-091 | research/tarefas/T-091/outbox/propostas.md | 30b1b124224432418a68ed7cd627c617ce76b4106c5c0b8297603bd1eecfb88e | a proposta integral que virou esta tarefa; e contra ela que se confere que objetivo e criterio de morte nao foram truncados |  |
| RC-T-091 | research/revisoes/RC-T-091-reproduzi-os-12-numeros-de-res-t-091-com-instrumento-indepen.md | b9ff88ff832b1a270ad1cf4fa4a667fd55459865af605c812d012938aaa1d84a | parecer de merito de T-091, citado pelo Achado 2 de RC-T-092 e por RES-T-092 secao 13.2 |  |
| RC-T-092 | research/revisoes/RC-T-092-os-numeros-de-t-092-reproduzem-todos-mas-a-entrega-afirma-qu.md | dedcccada2a5ad929287c505b6dfc9ef7a4c418f48479b1641d7070256ee4c8a | O PARECER DE MERITO DESTA TAREFA, estado aberta, severidade maior, 4 achados. A secao 13 de RES-T-092 diz ter aplicado os quatro consertos; e contra este texto que isso se confere |  |
| OP-716 | research/oportunidades/OP-716-o-portao-codigo-sem-interface-barra-a-reentrega-de-tarefa-qu.md | eef3dcefc66efd6386ec4f4b9937b029d326b200229958c8c7aa0e3fddbe2175 | MUDANCA DE MUNDO DESTA VOLTA: a oportunidade que bloqueou a segunda volta (evento 000021), hoje encerrada. RES-T-092 secao 13.12 a cita como recem-registrada |  |
| OP-773 | research/oportunidades/OP-773-t-092-continua-barrada-por-codigo-sem-interface-depois-do-co.md | 25a85ff931e84fbdffe7c61d5bd9d78459efc869584ebabc3195888c3d0d8004 | MUDANCA DE MUNDO DESTA VOLTA: o residuo de OP-716 que manteve T-092 bloqueada (evento 000024), hoje encerrada. Traz a tabela dos blobs do commit do evento 000010 para os tres .js desta outbox |  |
| OP-800 | research/oportunidades/OP-800-depois-de-t-210-a-referencia-derivada-do-git-para-resultado-.md | 9b5ff658eabcf87a149f8d7d39257cbc0e3c17e1233d673d50f361762beaa84c | residuo ABERTO do conserto de OP-773: a referencia derivada e o estado do commit, nao o do instante do evento. Parte do tente-refutar do criterio de aceitacao |  |
| OP-801 | research/oportunidades/OP-801-depois-de-t-210-pasta-de-tarefa-renomeada-por-git-mv-faz-fot.md | a0857c7bf91d6ffeda79168b4cd6d742ccb8073a6deefba70a6741dc68bb7e55 | residuo ABERTO do conserto de OP-773: pasta renomeada por git mv. Parte do tente-refutar do criterio de aceitacao |  |
| RES-T-210 | research/tarefas/T-210/outbox/resultado.md | b5271f85f67530805f983e0548ed3a102d840d8e02edbc3d38eebaac50a9c7cd | a entrega que instalou a fotografia derivada do git em tarefas.js; T-210 esta concluida, logo o artefato e imutavel. E a fonte de primeira mao do mecanismo que deixa os dois .js historicos atravessarem o portao |  |
| OP-325 | research/oportunidades/OP-325-res-t-085-secao-5-2-identifica-664579-como-pi-10-6-e-o-valor.md | b6d5364a88cd665bee406322aea846bd22e4a00199545197142623a5b7a23d36 | citada em RES-T-092 secao 13.5; encerrada. Congelada na versao de hoje para o tente-refutar |  |
| OP-310 | research/oportunidades/OP-310-o-corpus-legado-da-duas-escalas-incompativeis-para-m2-ec-det.md | 309a9263e2168bfe423ee453bca307c5d76ff4309880a9d7ff3deadacc1284bd | citada em RES-T-092 secao 13.5; encerrada. Congelada na versao de hoje para o tente-refutar |  |
| OP-152 | research/oportunidades/OP-152-compute-ap-fast-de-m2-ec-psie-cpp-usa-0-como-sentinela-de-3-.md | 5822b9e45c8669d097647b089160222a960123aeb69e194935f5bd07e12568af | citada em RES-T-092 secao 13.5; encerrada, com medicao propria em tres escalas. Congelada na versao de hoje |  |
| OP-288 | research/oportunidades/OP-288-compute-ap-de-m2-ec-detrended-cpp-79-89-devolve-0-em-5-camin.md | 287659947a6c5299c12a12591d1576a63893394bde2d288face84966cc78eef5 | citada em RES-T-092 secao 13.5; aceita. NAO e conserto desta tarefa |  |
| OP-329 | research/oportunidades/OP-329-m2-ec-fast-cpp-159-declara-corn-ok-e-corn-fail-e-nunca-os-in.md | 4b5b44665a3a42dff2bf25ea65c874b0c7c4199b3057fcbd443f1ea43e9c4a03 | citada em RES-T-092 secao 13.5; aceita. NAO e conserto desta tarefa |  |
| OP-309 | research/oportunidades/OP-309-resultados-m2-ec-2026-05-16-md-atribui-o-detrend-linear-a-do.md | 58840fb01e06053d6bc24e7445caa47fb5acd2a150d1da3f6c49ba181843f94a | vizinho documental de OP-310, encerrada; estava no bundle da segunda volta e segue para que a secao 13 seja conferida contra o mesmo conjunto |  |
| OP-436 | research/oportunidades/OP-436-tempo-absoluto-declarado-em-entrega-vira-base-de-planejament.md | dfbf00319e0910539e7e7f31865d2919d04336a8d634adc4a7f49a958e8d2cd3 | nasceu desta entrega; encerrada. Citada em RES-T-092 secao 13.6 |  |
| OP-437 | research/oportunidades/OP-437-pino-de-sha256-sobre-saida-de-programa-e-tomado-em-crlf-na-a.md | 4d16fdff13db39430b01daea06421abd78bcf6e4ba42a51840856d10272162f8 | nasceu desta entrega; encerrada. Fundamenta a convencao LF dos doze pinos |  |
| OP-438 | research/oportunidades/OP-438-o-contador-de-mais-de-um-candidato-anulando-o-ponto-vai-de-6.md | ae05b60a6fd6e0504ed1bcab4b444fb163efd5592ff76223ece7b96e04715a19 | nasceu desta entrega; aceita. NAO e conserto desta tarefa |  |
| ART-T-092-RESULTADO | research/tarefas/T-092/outbox/resultado.md | a2e400954adaa8c9f0bc814af29edd504adc442fda530d8056d7f3a7db74f94b | A ENTREGA DA SEGUNDA VOLTA, congelada como estava ao entrar nesta etapa 0. E o antes do criterio de aceitacao (b): a secao 14 se acrescenta a este texto | montando_contexto |
| ART-T-092-PROPOSTAS | research/tarefas/T-092/outbox/propostas.md | e2f5da6e4cd9798ec9576a486c9e2f4f3109d6041732404693d0eec2fc8a00ee | as propostas desta tarefa, incluida a de numero 7, escrita na segunda volta | montando_contexto |
| ART-T-092-COD-ESCALA | research/tarefas/T-092/outbox/codigo/divergencia_ap_escala.cpp | c1301f7d53310f3bbac215da6368ce8c2a4f970d71b85308462a8578a1129996 | faixa pinada na secao 11: o instrumento desta tarefa. NAO reescrever | montando_contexto |
| ART-T-092-COD-FRACAO | research/tarefas/T-092/outbox/codigo/fracao_por_escala.js | c74b8dc3a5443659d61cae08c8c468ce3e4b16d07402de233b79127e80cb2d08 | faixa pinada na secao 11, SEM interface: atravessa o portao so enquanto o sha256 do disco for igual a fotografia derivada do commit do evento 000010. NAO abrir para escrita | montando_contexto |
| ART-T-092-COD-PATCH | research/tarefas/T-092/outbox/codigo/patch_divergencia_ap.js | 146ea243d2957187b873bf5b1c17cf3e82b53301740c7e9338e806f0debbc4e3 | faixa pinada na secao 11, SEM interface: mesma condicao da linha acima. NAO abrir para escrita | montando_contexto |
| ART-T-092-COD-ERRATA | research/tarefas/T-092/outbox/codigo/errata_2026-09-10.js | 804045f703281f3aad84b8ad766dbf821da90a4b48039d22178f86392eb2fb2b | pinado em secao 13.7: o script da segunda volta, com module.exports e require.main. Nao estava no bundle anterior porque nasceu depois dele | montando_contexto |
| ART-T-092-TAB-ERRATA | research/tarefas/T-092/outbox/tabelas/errata_2026-09-10.txt | 37da32684af81436977717f65461afcb7af3bebc556515a62d40cb8f074643ff | pinado em secao 13.7: a saida do script da segunda volta, fonte dos numeros novos de secao 13 | montando_contexto |
| ART-T-092-TAB-CORTES | research/tarefas/T-092/outbox/tabelas/fracao_por_escala_10e7.txt | 080725dad0b9439ac454081bfa66f2484b68c6bed4e8e2acf4a67fa1f142c124 | faixa pinada na secao 11: os nove cortes cumulativos | montando_contexto |
| ART-T-092-TAB-10E6-CTRL | research/tarefas/T-092/outbox/tabelas/saida_10e6_controle_congelado.txt | f12ea82354d62aad7eb8f2edf8d7b9437f31cb3ccf05f21f2f9e3351c976d05b | faixa pinada na secao 11, sha256 em LF: o controle da secao 5.1 | montando_contexto |
| ART-T-092-TAB-10E6-SO | research/tarefas/T-092/outbox/tabelas/saida_10e6_sem_oraculo.txt | 27c56b9e0610d16775e066da6b5889f286ac0eb4e800eeb88c2a0bd9dc04b6d1 | faixa pinada na secao 11, sha256 em LF: controle de oraculo da secao 5.3 | montando_contexto |
| ART-T-092-TAB-10E6-SOSF | research/tarefas/T-092/outbox/tabelas/saida_10e6_sem_oraculo_sem_fase1.txt | 4ba6e8b7d4986dd016644c66e79b5a1d32f02de192bbad52afc197c839e6d2b9 | faixa pinada na secao 11, sha256 em LF: controle de oraculo da secao 5.3 | montando_contexto |
| ART-T-092-TAB-10E7 | research/tarefas/T-092/outbox/tabelas/saida_10e7.txt | b2a2f356854f84f028f4aecade7513659578f0de4aeb3bff7af7ada94f27126d | faixa pinada na secao 11, sha256 em LF: O RUN PRINCIPAL, fonte da fracao em 10^7 e do ground truth impresso no proprio output | montando_contexto |
| ART-T-092-TAB-3E5-CONG | research/tarefas/T-092/outbox/tabelas/saida_3e5_congelado.txt | 91447bd7aecf7e249f9890c3ca70035ce31d76810c95713c9f29b6d2d15d49cd | faixa pinada na secao 11, sha256 em LF: metade do controle da secao 5.2 | montando_contexto |
| ART-T-092-TAB-3E5-ESC | research/tarefas/T-092/outbox/tabelas/saida_3e5_escala.txt | 8000add44b2399cdb5815128aef7426243b8ba8dbeca0a885cd5ac60841b7f2a | faixa pinada na secao 11, sha256 em LF: a outra metade do controle da secao 5.2 | montando_contexto |

## Exclusoes

| caminho | motivo |
|---|---|
| research/migracao/propriedade.md | excluido deliberadamente por quem montou: 196.257 B (wc -c) de ledger de migracao que esta volta nao consulta — a resolucao de propriedade e ato da etapa 0 e esta registrada na nota de montagem 5. Chegou ao plano automatico por Wikilink de research/governanca/papeis/agente-cientifico.md, nao por escolha. sha256 c7a5753f43a4c39a2a0402675d4d5cc3c7fb102eaf9ceef276cda405cd8add3e (sha256sum, bytes brutos) pinado aqui, e a prova de contexto pina o mesmo arquivo em manifesto_propriedade_sha256. A linha foi REMOVIDA da tabela de Arquivos para que esta exclusao seja verdadeira (OP-175) |
| research/tarefas/T-091/outbox/tabelas/divergencias.csv | existe no disco (372.821 B, wc -c): dado por primo de 10^6 de T-091. Esta volta nao compara primo a primo e nao reexecuta. sha256 dos bytes brutos d28c145fee3aa158c90f5e0409eeb5825f456578312798d81d55f1f794d88762 |
| fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_psiE.cpp | existe no disco (14.068 B) e e o terceiro .cpp do diretorio dos dois motores (ls devolve tres nomes), por isso e excluido com motivo e nao em silencio: e o alvo de OP-152, e a medicao que dele importa esta dentro da propria OP-152, congelada aqui. Congelar o fonte convidaria a reexecutar, que esta fora do escopo |
| fontes-legadas/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_2026-05-14.md | existe no disco (2.567 B): uma das metades da divergencia de escala de OP-310, encerrada; o argumento esta dentro de OP-310 e OP-325, congeladas aqui |
| fontes-legadas/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_2026-05-16.md | existe no disco (3.038 B): alvo de OP-309, encerrada e congelada aqui; detrend nao e objeto desta tarefa |
| research/tarefas/T-088/outbox/resultado.md | existe no disco (18.333 B): origem de segunda ordem (nomeou T-091, nao T-092). O que dela importa atravessou para RES-T-091, congelada |
| research/tarefas/T-091/bundle/ | existe no disco (921.534 B, du -sb): o bundle inteiro da tarefa anterior. As fontes que esta volta precisa estao congeladas aqui a partir da origem |
| research/tarefas/T-092/bundle/ (segunda volta) | NAO esta mais neste caminho: era o bundle de 2026-09-10 (1.134.341 B por du -sb, contexto_sha256 2626d1b5e392118b47c005a81a758bf50557abb67285750ecd65a2d2bd2d3cf9) e foi MOVIDO por quem montou para fora do repositorio, porque o build recusa diretorio nao vazio. Nao entra: este bundle o substitui, e as fontes dele que continuam valendo foram recongeladas a partir da origem. Recuperavel pelo historico do git (nota de montagem 6) |
| research/tarefas/T-092/eventos/, lease/ e tentativas.jsonl | existem no disco: rastro operacional da propria tarefa (26 eventos por ls, a lease e o ledger de tentativas). O que deles importa esta transcrito, com numero de evento, na tabela da nota de montagem 1 |
| research/ferramentas/tarefas.js | existe no disco (106.427 B): a ferramenta que contem o portao CODIGO_SEM_INTERFACE e a fotografia derivada do git. Nao entra: o executor nao audita a ferramenta nesta volta, ele a exercita pela transicao; o mecanismo esta descrito em RES-T-210 e em OP-773, congelados aqui |
| research/tarefas/T-210/outbox/tabelas/instalacao-diff.txt | existe no disco (16.083 B): o diff de instalacao de T-210 em tarefas.js. Mesmo motivo da linha acima; RES-T-210 entra e o cita |
| research/tarefas/T-194/outbox/ | existe no disco (resultado.md 11.433 B e propostas.md 2.495 B): a entrega que encerrou OP-716, o primeiro tempo do conserto. Nao entra: o que dela alcanca T-092 e que o conserto NAO a alcancava, e isso esta em OP-773, congelada aqui, com a contagem que o sustenta |
| research/revisoes/RC-T-194-r2-isencao-prospectiva-medida-t-092-permanece-fora-do-alcance.md | existe no disco (955 B), estado retirada: parecer contra T-194, nao contra esta tarefa; o titulo nomeia T-092 e por isso a exclusao e escrita. O conteudo que dela importa e o mesmo de OP-773 |
| research/oportunidades/OP-798-t-066-barrada-por-codigo-sem-interface-na-reentrega-da-rodad.md | existe no disco (5.491 B), encerrada: o segundo caso do mesmo residuo, em T-066, fundido em OP-773. Mede outra tarefa |
| research/oportunidades/OP-571-o-portao-codigo-sem-interface-barra-a-reentrega-de-tarefa-de.md | existe no disco (11.348 B): causa-mae do portao (isencao apos devolvida). T-092 nunca passou por devolvida (tabela da nota de montagem 1), entao a isencao de OP-571 nao e o caminho desta cadeia |
| research/oportunidades/OP-426-a-claim-lease-de-300-s-expira-no-meio-de-tarefa-de-leitura-v.md | existe no disco (4.517 B), encerrada: destino da proposta no 1 desta entrega, mede defeito de processo (lease) e nao o objeto cientifico |
| research/oportunidades/ — as demais oportunidades cujo texto cita T-092 | exclusao EM BLOCO: grep -l T-092 sobre research/oportunidades/OP-*.md (sem os .log.md) devolve 20 arquivos; 6 entram (OP-436, OP-437, OP-438, OP-716, OP-773, OP-800) e OP-798 tem linha propria acima. Os outros 13 ficam fora: OP-434, OP-435, OP-442, OP-453, OP-459, OP-463, OP-470, OP-486, OP-564 e OP-565 tem titulo sobre esgotamento de ator, escalada, despertar, proposta, montagem ou bloqueio, em que T-092 foi caso; OP-439 mede tempo de parede e cita o fator de T-092 como segundo exemplo; OP-649 (aceita) mede que executor e revisor ainda pinam em CRLF e cita RES-T-092 secao 11 como quem ja faz as duas colunas a mao — a convencao LF desta volta esta em OP-437, congelada; OP-763 (recusada) mede compute_ap de OUTRO fonte, np_cm_transition.cpp de T-182, e cita T-092 so como ocorrencia incidental de busca. Nenhuma das 13 foi lida alem do titulo e da linha que cita T-092 |
| research/oportunidades/*.log.md e research/revisoes/*.log.md | exclusao EM BLOCO da serie inteira: 803 arquivos .log.md em research/oportunidades/ e 258 em research/revisoes/ (ls com wc -l), um por entidade, com o rastro de mudancas e nao o conteudo. Nenhum entra |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
