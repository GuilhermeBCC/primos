---
id: montagem:T-092:434e34dc-a859-4e4b-8aa0-f74533dcf530
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-09-09
atualizado_em: 2026-09-09
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-092
papel: agente-cientifico
tarefa_sha256: ed2c31839e9dfe85f34a7ced4897a19c35f570a90c823e9c9630a556c6987c63
tarefa_contrato_sha256: 986668988867e8c03408259cb086029377c04fc8ec6228ed8df9dd50de41f046
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-092

## Instrucoes

Segunda volta de `T-092`. A medicao de `p <= 10^7` ja foi feita, entregue e julgada no
merito: `RES-T-092` declarou `passou` com rigor `R2`, e `RC-T-092` (severidade `maior`,
4 achados, **nenhum bloqueante**) reproduziu cada inteiro e cada fracao da entrega e nao
derrubou o veredito. A tarefa voltou a `contexto_pendente` por esgotamento de ator no degrau
de conformidade (`OP-435`/`OP-442`, ambas encerradas em 28/ago), nao por defeito da medicao.

**O objetivo e o criterio de morte de `tarefa.md` continuam valendo palavra por palavra e
nao sao seus para reescrever.** Eles foram pre-registrados e ja foram cumpridos:
`56109/664579 = 0,084428` contra `0,083951`, diferenca `0,000477`, tolerancia `0,01`.

**Escopo desta volta: os quatro `Menor conserto` de `RC-T-092`, aplicados a
`outbox/resultado.md`.** O parecer declara, com estas palavras, que nenhum deles pede
reexecucao (`Nenhuma reexecucao e necessaria`, `Zero reexecucao`, `sem reexecutar`). Os
quatro estao congelados no bundle em
`arquivos/research/revisoes/RC-T-092-os-numeros-de-t-092-reproduzem-todos-mas-a-entrega-afirma-qu.md`:
Achado 1 (`maior`, secao 7.5 e a oportunidade no 2 afirmam ausencia de ambiente em
`RES-T-091`, cuja secao 2 declara maquina, compilador, flags e threads), Achado 2 (`maior`,
converter a tolerancia para sigma e publicar a tabela das quatro perturbacoes), Achado 3
(`menor`, publicar as bandas disjuntas ao lado dos nove cortes cumulativos), Achado 4
(`menor`, a comparacao de forca entre as secoes 6.3 e 6.2 esta invertida em relacao a
resolucao).

**A faixa autenticada por `sha256` nao se reescreve** (papel secao 9.1). Os dez artefatos de
`outbox/codigo/` e `outbox/tabelas/` e a tabela de pinos da secao 11 de `resultado.md` sao o
pre-registro que autentica a medicao. Conferi hoje os dez contra os pinos `LF` publicados na
propria secao 11: **os dez conferem**. Corrija em prosa; se um conserto cair dentro da faixa
pinada, registre-o como errata datada **fora** dela, com os dois digests.

**Tres coisas mudaram no mundo depois que o primeiro bundle congelou (26/ago), e a decisao
sobre elas e sua, nao minha** — a nota de montagem no 4 traz os documentos e os numeros, e
os arquivos estao congelados aqui. Nenhuma delas exige reexecucao; todas podem exigir que
uma frase de `resultado.md` mude de escopo.

**Criterio de aceitacao.** A entrega desta volta e aceita se: (a) os quatro consertos
estiverem aplicados ou explicitamente recusados com a medicao que sustenta a recusa (papel
secao 9.1: a devolucao vincula o defeito demonstrado, nao a redacao sugerida — se a sugestao
do parecer contrariar a evidencia, corrija o defeito e declare a divergencia); (b) os dez
`sha256` da secao 11 continuarem conferindo contra os arquivos da outbox ao fim da rodada, e
voce publicar essa reconferencia; (c) as tres mudancas de mundo da nota 4 estiverem
decididas por escrito, uma a uma, inclusive quando a decisao for "nao muda nada" com a razao
medida. Nao vale repetir a afirmacao do parecer como se fosse segunda evidencia: cada
conserto cita o arquivo congelado e a linha de onde a correcao sai.

NAO promover claim, NAO arbitrar `C-013`, NAO escrever fora da `outbox/` e NAO escrever em
`fontes-legadas/`.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

---

### Nota de montagem (agente-cientifico etapa 0, agente-2, 2026-09-09, segunda volta)

Escrita por quem montou, que e quem vai executar. Nao altera o objetivo nem o criterio de
morte de `tarefa.md`, que continuam sendo os pre-registrados na proposta do executor de
`T-091`.

#### 1. Por que esta tarefa voltou a montar, e por que isso NAO e defeito da medicao

A cadeia esta nos eventos da propria tarefa: `000010` entregou (`passou`, `R2`), `000011` e
`000012` julgaram o merito (`RC-T-092`, severidade `maior`, 4 achados, **nenhum
bloqueante**), `000013` **bloqueou** — `agente-3` recusou atestar o rito da propria medicao —
e `000014` destravou porque `OP-435` e `OP-442` foram corrigidas em 28/ago. O destravamento
levou a tarefa a `contexto_pendente`, isto e, ao inicio do ciclo, e por isso ha uma etapa 0
de novo.

**Nada disso reprova `0,084428`.** `RC-T-092` recomputou cada inteiro e cada fracao da
entrega contra as tabelas congeladas e declara, na secao `O que nao caiu`, que a medicao
nao cedeu em nenhum ponto. O que voltou para a fila foi o rito, nao o numero.

#### 2. A faixa autenticada esta intacta — medido hoje, nao suposto

`resultado.md` secao 11 publica `sha256` de dez artefatos em duas colunas (`LF`, que e o que
o git guarda, e `CRLF`, que e o que o binario escreveu no Windows). Reconferi os dez
**contra a coluna `LF`**, normalizando `CRLF -> LF` antes do digest, conforme a convencao que
a propria secao 11 declara:

```
OK  codigo/divergencia_ap_escala.cpp            OK  tabelas/saida_10e6_sem_oraculo.txt
OK  codigo/fracao_por_escala.js                 OK  tabelas/saida_10e6_sem_oraculo_sem_fase1.txt
OK  codigo/patch_divergencia_ap.js              OK  tabelas/saida_10e7.txt
OK  tabelas/fracao_por_escala_10e7.txt          OK  tabelas/saida_3e5_congelado.txt
OK  tabelas/saida_10e6_controle_congelado.txt   OK  tabelas/saida_3e5_escala.txt
```

Dez de dez. Os sete `.txt` tambem batem na coluna `CRLF` com os bytes brutos da arvore.
**Consequencia operacional:** a faixa pinada nao precisa ser regenerada e, pelo papel secao
9.1, nao deve ser reescrita. Os dez arquivos estao congelados neste bundle sob
`arquivos/research/tarefas/T-092/outbox/`, com `origem_estado: montando_contexto` declarado
na tabela de Arquivos — congelar fotografia mutavel e decisao consciente, e esta e ela.

#### 3. O que os quatro consertos de `RC-T-092` custam: zero reexecucao, por palavra do parecer

Nao e leitura minha. Sao as palavras do parecer, uma por achado: Achado 1 — *Nenhuma
reexecucao e necessaria: os dois textos ja estao no repositorio e a comparacao e de
leitura*; Achado 2 — *Zero reexecucao*; Achado 3 — *e subtracao das linhas que ja estao
na tabela, sem reexecutar*; Achado 4 — o defeito e a comparacao de forca, e o parecer
recomputou os dois numeros e diz que batem.

O parecer esta congelado inteiro no bundle. **Nao resumi os consertos para voce**: leia-os
la, porque a redacao sugerida importa e porque o papel secao 9.1 manda conferir a evidencia
antes de editar — inclusive contra a sugestao, se ela contrariar a medicao.

#### 4. TRES MUDANCAS DE MUNDO desde o congelamento de 26/ago — decida cada uma, nao herde

O primeiro bundle congelou em 2026-08-26. Estas tres entidades **mudaram de estado depois**,
e as tres tocam frases que `RES-T-092` ja escreveu. Registro o que medi e **nao decido**: o
papel secao 0.6 me proibe de formular conclusao cientifica enquanto monto, e as tres estao
congeladas aqui para voce ler por inteiro.

**(a) `OP-310` era `aberta` e hoje esta `encerrada`, e ela e a premissa do titulo desta
tarefa.** O titulo diz *a escala em que `m2_ec_detrended.cpp` de fato rodou*, e `RES-T-092`
secao 8 **corrigiu essa premissa** para *em `p <= 10^7`, a escala que o fonte compila*,
recusando explicitamente arbitrar `OP-310` — recusa que `RC-T-092` louva como *a resposta
certa*. Em 2026-08-31 `OP-310` foi encerrada como **absorvida por `OP-325`**, que mede que
`10M` (teto `MAX_P` de `m2_ec_detrended.cpp:98`) e `664K` (a contagem) sao **teto e contagem
da mesma execucao**, e nao duas escalas incompativeis; `RES-T-085` secao 5.2 chamava `664579`
de `pi(10^6)` e o valor e `pi(10^7)`. `OP-325` esta congelada no bundle. **A pergunta que e
sua:** a recusa de secao 8 continua correta como escrita, virou desnecessaria, ou precisa de
errata datada dizendo que a divergencia foi dissolvida por outra rodada? Nao respondo.

**(b) `OP-152` era `aberta` e hoje esta `encerrada` com medicao propria em TRES escalas,
uma delas a sua.** O encerramento de 2026-08-31 instrumentou os `return 0` de falha de
`compute_ap_fast` em `m2_ec_psiE.cpp` e publicou: `6589/78496` em `10^6`, `56108/664577` em
`10^7` e `486644/5761453` em `10^8`. Os dois primeiros numeradores sao os mesmos inteiros que
a linha `nenhum-candidato` de `FAST` traz nas suas duas tabelas (`6589` e `56108`). **Isto e
um terceiro ponto de escala, obtido por outra rota, que nao existia quando voce mediu.**
Registro os numeros e o arquivo; **nao** afirmo que medem a mesma grandeza — os
denominadores diferem dos seus (`78496` contra `78498`, `664577` contra `664579`) e decidir
se a diferenca e o par `{2,3}` ou outra coisa e trabalho, nao leitura. Se voce concluir que
medem a mesma coisa, isso muda o que a secao 6.2 pode dizer sobre resolucao; se concluir que
nao, diga por que. `OP-152` esta congelada no bundle.

**(c) `OP-288` e `OP-329` eram `aberta` e hoje estao `aceita`, e continuam nao sendo suas.**
`OP-288` foi aceita e esta **bloqueada por alvo**: o conserto exige editar
`m2_ec_detrended.cpp` dentro de `fontes-legadas/`, que e santuario dono-exclusivo. Isso
confirma a fronteira que a montagem anterior ja impunha e que voce respeitou — nao mude nada
por causa disto, so nao escreva que estao `abertas`.

**As tres oportunidades que nasceram desta entrega tambem estao no bundle**, porque duas
delas ja foram encerradas e a terceira aceita, e `RES-T-092` as cita como pendentes:
`OP-436` (`encerrada`; o encaminhamento **ja corrigiu** a premissa falsa do Achado 1 — a
medicao do executor sobrevive, o diagnostico dele nao), `OP-437` (`encerrada`; os pinos em
`CRLF`) e `OP-438` (`aceita`; o contador `6 -> 8`).

#### 5. Portao de precedencia — reexecutado hoje, com controles nomeados

Rodei `research/ferramentas/portao-precedencia.js buscar` sobre as tres raizes cientificas
(`fontes-legadas/brain/REGISTRY.md`, `.research/RETRACTIONS.md`, `.research/STATE.md`,
3 arquivos varridos) com **20 consultas exatas**: `0.083951`, `0,083951`, `0.084428`,
`0,084428`, `6590`, `56109`, `664579`, `78498`, `compute_ap_fast`, `compute_ap`,
`divergencia_ap`, `divap`, `m2_ec_detrended`, `MAX_P`, `cornacchia`, `eisenstein`, `C-013`,
`theta_EC`, `0.894`, `0,894`. **Dois controles positivos nomeados, os dois passaram:**
`C-013::REGISTRY.md` e `0.894::REGISTRY.md`.

`total_hits: 11`, e **nenhum deles e sobre esta medicao**: zero para as oito consultas
numericas da tarefa (`0.083951`, `0,083951`, `0.084428`, `0,084428`, `6590`, `56109`,
`664579`, `78498`) e zero para `compute_ap_fast`, `compute_ap`, `divergencia_ap`, `divap` e
`m2_ec_detrended`. Os 11 se distribuem em `C-013` (3), `eisenstein` (3), `theta_EC` (1),
`0.894` (1), `0,894` (1), `cornacchia` (1) e `MAX_P` (1) — todos na cerca ou incidentais.

**O de `MAX_P` e falso positivo, e medi o mecanismo em vez de supo-lo.** `normalizar()` de
`portao-precedencia.js` devolve `"max p"` para `MAX_P` (o `_` cai na classe
`[^\p{L}\p{N}]+ -> " "`), e a comparacao e `includes()`, isto e, **substring sem fronteira de
token**. A linha `REGISTRY.md:157` (claim `C-111`) contem `\max\|\psi\|`, que normaliza para
`"max psi"`, e `"max p"` e prefixo de `"max psi"`. Nao ha mencao ao teto compilado
`MAX_P = 10^7` em nenhuma das tres raizes.

Registro isto como **defeito da ferramenta**, nao so como ruido desta rodada: e a mesma
anatomia que `OP-588` mede na camada 1 de `motor.py` — casamento por substring sem fronteira,
que faz um termo curto passar contra fonte que fala de outra coisa. Aqui o erro e conservador
(inventa hit, nao apaga hit), mas num portao de precedencia um falso positivo custa rodada de
quem for conferi-lo. Nao abro oportunidade: o papel secao 10 me proibe de criar e a secao 9.5
manda propor pela `outbox/`, que e ato da etapa 1. Fica aqui para nao morrer.

**O limite deste negativo, escrito e nao subentendido:** ele vale para estas 20 grafias, nas
3 raizes varridas, e **nao mais que isso**. Nao autoriza dizer "zero precedentes" nem "o tema
nao aparece" (`OP-093`, `OP-247`, `OP-253`, `OP-377` medem exatamente esse erro).

**A cerca sobre `C-013` continua imposta, identica a da montagem anterior.** `REGISTRY.md:101`
traz `C-013 | theta_EC(Soma a_p/raiz p, detrend linear) = 0.894` com marca de aviso, e
`REGISTRY.md:22` diz `Claims retratados: C-012, C-013`. As duas linhas se contradizem;
`RETRACTIONS.md` vai ate `R-13` e **nenhuma linha dela cita `C-013`**. Essa contradicao e
`OP-053` e **nao e sua para arbitrar**. Esta tarefa mede o **instrumento**, nao `theta_EC`:
voce nao conclui nada sobre `0.894`, nao o confirma, nao o retrata e nao o compara com
`0.96`.

#### 6. A raiz legada mudou de nome desde o primeiro bundle, e tres exclusoes antigas morreram com ela

O manifesto de 26/ago escrevia `legacy/`. `legacy/` e `obsidian/` **nao existem mais no
disco**; a raiz e `fontes-legadas/`, e ela contem so as origens declaradas, nao uma copia do
acervo. Conferi caminho a caminho: os dois `.cpp` objeto da tarefa remapeiam com **`sha256`
identico** (`4a367ad3...` e `f2c17abe...`), e por isso a proveniencia atravessa sem perda.

Tres exclusoes do manifesto antigo nomeiam caminhos que **hoje nao existem** —
`legacy/labs/curvas_elipticas_schoof/codigo/m2_ec_fast.cpp` e `...m2_ec_detrended.cpp` (as
segundas copias vivas) e `legacy/brain/.../m2_ec_logdetrend.cpp`. Nao as carreguei para
`Exclusoes`, porque so se exclui o que esta no disco, e uma exclusao de caminho inexistente
afirma que ha algo la. Elas estao em `Referencias nao resolvidas`, para que a diferenca entre
os dois bundles nao seja silenciosa.

`m2_ec_psiE.cpp` **existe** em `fontes-legadas/` (foi restaurado pelo proprio encerramento de
`OP-152`) e por isso volta a `Exclusoes` com motivo, junto com os dois `resultados_m2_ec_*`.
Os tres `.cpp` do diretorio do objeto estao cobertos: dois entram, um e excluido — nenhum
some sem registro.

#### 6.1 Este manifesto pina `sha256` em LF, e o de 26/ago pinava CRLF

Nao e escolha de estilo: `montar-contexto.js` calcula o digest das fontes textuais **em LF**,
e a primeira tentativa de `build` desta rodada falhou com `HASH_MISMATCH` em **7 fontes**
exatamente por isso — eu havia escrito os valores brutos da arvore. Os sete sao **seis dos
sete `.txt`** desta outbox e a `saida_divergencia.txt` de `T-091`. O `.txt` que **nao** divergiu
e `tabelas/fracao_por_escala_10e7.txt`, e a razao esta na propria entrega: os artefatos escritos
por Node saem em LF e nunca passam pela normalizacao, enquanto os que saem de `printf` no
Windows saem em CRLF. Os tres `.js`/`.cpp` de `codigo/` tambem nao divergiram, pelo mesmo motivo.

O caso de `T-091` merece o registro por extenso, porque ele **muda um pino publicado**: o
manifesto de 26/ago pinava `cfa51617149d2209...`, que e o byte da arvore em `CRLF`; o valor
que um checkout limpo entrega e `4eb6f048317d71c5...`, e e esse que este manifesto pina.
Os dois numeros descrevem o mesmo arquivo, e a diferenca entre eles e precisamente o defeito
que `OP-437` mede e que nasceu desta entrega. **Nao reescrevi o pino antigo** — ele esta no
bundle congelado de 26/ago e em `prova-contexto.md` daquela volta, que sao registro datado e
nao se reescrevem (papel secao 6). Este e o pino novo, com a convencao declarada ao lado.

A conferencia da nota 2 continua valendo e e a mesma coisa dita do outro lado: os dez
artefatos batem na coluna `LF` da secao 11, que e a coluna que a propria entrega ja declarava
ser a que vale.

#### 7. Fronteira desta volta

Voce corrige **prosa** em `outbox/resultado.md`, decide por escrito as tres mudancas de mundo
da nota 4, e reconfere os dez `sha256`. Voce **nao** reexecuta o instrumento, **nao** reescreve
a faixa pinada, **nao** arbitra `C-013`, **nao** conserta `OP-288`, `OP-329` nem `OP-438`,
**nao** aplica consertos em `RES-T-091` (alvo fora da sua outbox) e **nao** promove
`0,083951` nem `0,084428` a constante.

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
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 1926a3d00a022fe9f5412e0716cde1942bb2780e8ead31800b3f1bd99bd3f112 | perfil normativo e papel |  |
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
| research.protocolo.historico-arquivo.v1 | research/governanca/protocolos/historico-de-arquivo.md | 2b74778742f47b73031fd2ca5a3b8669ba4fa77a61ba21bbb3a82fa409c8c3fd | Wikilink normativo de research/schemas/historico.schema.md |  |
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | 90b8b161c1b53345d47e09c45d79c740bb27d1109b608f82081c40a4c3f8e203 | Wikilink normativo de research/governanca/protocolos/melhoria-continua.md |  |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | 2eb964914fa488abd383572650bd8be9625496d28b8c6ba8d9abc42d78cd2267 | Wikilink normativo de research/governanca/protocolos/oportunidades.md |  |
| SRC-M2-EC-FAST-CPP | fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp | 4a367ad3ab25bb4bfd5e8ddf55ed68ff60121aa396b65d912eac54a692d48e7e | objeto da tarefa: motor 1, compute_ap_fast em L96-127, MAX_P=10^9 em L131. Remapeado de legacy/ para fontes-legadas/ com sha256 identico ao congelado em 26/ago |  |
| SRC-M2-EC-DETRENDED-CPP | fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_detrended.cpp | f2c17abe7cdf0489186c98458b391ccde1f970adceb74e0b0ea7d6e8d376f210 | objeto da tarefa: motor 2, compute_ap em L79-89; MAX_P=10000000 em L98, que OP-325 mede ser o teto E a contagem de UMA execucao. Remapeado de legacy/ com sha256 identico |  |
| SRC-DIVERGENCIA-AP-CPP | research/tarefas/T-091/outbox/codigo/divergencia_ap.cpp | 1536011459ea0ad7b06741eb791d3cdda1214145b6e0b1ecbadf6abbfd0e8eaf | o instrumento congelado de T-091, base do divergencia_ap_escala.cpp desta outbox; T-091 esta concluida, logo o artefato e imutavel |  |
| TAB-T-091-SAIDA | research/tarefas/T-091/outbox/tabelas/saida_divergencia.txt | 4eb6f048317d71c5b580ca621b225e188129b6edc8f14fbeb1fd5a38fa62631e | a saida integral de 10^6 de T-091, de onde sai a fracao 0,083951 do criterio de morte; e o alvo do controle da secao 5.1 da entrega. sha256 pinado em LF (o que um checkout entrega); o valor CRLF da arvore e cfa51617149d2209..., que e o que o bundle de 26/ago pinava — a diferenca e exatamente OP-437 |  |
| RES-T-091 | research/tarefas/T-091/outbox/resultado.md | 10ef69e6947bed363c931b931ffce5e974c8ef332956a5b2698f2905bdc02a62 | OBJETO DIRETO DO ACHADO 1 DE RC-T-092: a secao 2 'Instrumento e ambiente (papel 5)', linhas 43-57, declara maquina, compilador, flags e threads, contra o que RES-T-092 7.5 afirma |  |
| PROP-T-091 | research/tarefas/T-091/outbox/propostas.md | 30b1b124224432418a68ed7cd627c617ce76b4106c5c0b8297603bd1eecfb88e | a proposta integral que virou esta tarefa (bloco de :37 a :41); e contra ela que se confere que objetivo e criterio de morte nao foram truncados |  |
| RC-T-091 | research/revisoes/RC-T-091-reproduzi-os-12-numeros-de-res-t-091-com-instrumento-indepen.md | b9ff88ff832b1a270ad1cf4fa4a667fd55459865af605c812d012938aaa1d84a | OBJETO DO ACHADO 2 DE RC-T-092: o Achado 2 deste parecer (linhas 114-122) mede 6.589 -> 6.478 por troca de representante A ESCALA FIXA, que e a perturbacao concorrente da tabela de quatro linhas |  |
| RC-T-092 | research/revisoes/RC-T-092-os-numeros-de-t-092-reproduzem-todos-mas-a-entrega-afirma-qu.md | dedcccada2a5ad929287c505b6dfc9ef7a4c418f48479b1641d7070256ee4c8a | O PARECER DE MERITO DESTA TAREFA, estado aberta, severidade maior, 4 achados, nenhum bloqueante. E a razao desta segunda volta: os quatro 'Menor conserto' sao o escopo |  |
| OP-325 | research/oportunidades/OP-325-res-t-085-secao-5-2-identifica-664579-como-pi-10-6-e-o-valor.md | b6d5364a88cd665bee406322aea846bd22e4a00199545197142623a5b7a23d36 | MUDANCA DE MUNDO (a): encerrada; mede que 10M e 664K sao teto e contagem da MESMA execucao, dissolvendo OP-310 e tocando a recusa da secao 8 de RES-T-092 |  |
| OP-310 | research/oportunidades/OP-310-o-corpus-legado-da-duas-escalas-incompativeis-para-m2-ec-det.md | 309a9263e2168bfe423ee453bca307c5d76ff4309880a9d7ff3deadacc1284bd | MUDANCA DE MUNDO (a): era aberta no bundle de 26/ago, hoje ENCERRADA (2026-08-31) como absorvida por OP-325; a secao 8 da entrega recusa arbitra-la |  |
| OP-152 | research/oportunidades/OP-152-compute-ap-fast-de-m2-ec-psie-cpp-usa-0-como-sentinela-de-3-.md | 5822b9e45c8669d097647b089160222a960123aeb69e194935f5bd07e12568af | MUDANCA DE MUNDO (b): era aberta, hoje ENCERRADA com medicao propria em 10^6, 10^7 e 10^8 (6589/78496, 56108/664577, 486644/5761453) por rota independente |  |
| OP-288 | research/oportunidades/OP-288-compute-ap-de-m2-ec-detrended-cpp-79-89-devolve-0-em-5-camin.md | 287659947a6c5299c12a12591d1576a63893394bde2d288face84966cc78eef5 | MUDANCA DE MUNDO (c): era aberta, hoje ACEITA e bloqueada por alvo em fontes-legadas/. Os cinco caminhos de retorno 0 que a anatomia por baldes da entrega separa |  |
| OP-329 | research/oportunidades/OP-329-m2-ec-fast-cpp-159-declara-corn-ok-e-corn-fail-e-nunca-os-in.md | 4b5b44665a3a42dff2bf25ea65c874b0c7c4199b3057fcbd443f1ea43e9c4a03 | MUDANCA DE MUNDO (c): era aberta, hoje ACEITA. corn_ok e corn_fail declarados e nunca incrementados |  |
| OP-309 | research/oportunidades/OP-309-resultados-m2-ec-2026-05-16-md-atribui-o-detrend-linear-a-do.md | 58840fb01e06053d6bc24e7445caa47fb5acd2a150d1da3f6c49ba181843f94a | era aberta, hoje ENCERRADA no mesmo lote de OP-310; vizinho documental da atribuicao dupla do detrend linear |  |
| OP-436 | research/oportunidades/OP-436-tempo-absoluto-declarado-em-entrega-vira-base-de-planejament.md | dfbf00319e0910539e7e7f31865d2919d04336a8d634adc4a7f49a958e8d2cd3 | nasceu desta entrega (origem: T-092 via RC-T-092), hoje encerrada; traz o Achado 1 ja com a premissa corrigida, e e o texto que RES-T-092 7.5 tem de passar a refletir |  |
| OP-437 | research/oportunidades/OP-437-pino-de-sha256-sobre-saida-de-programa-e-tomado-em-crlf-na-a.md | 4d16fdff13db39430b01daea06421abd78bcf6e4ba42a51840856d10272162f8 | nasceu desta entrega, hoje encerrada; os pinos CRLF contra LF que a secao 11 da entrega ja documenta nas duas colunas |  |
| OP-438 | research/oportunidades/OP-438-o-contador-de-mais-de-um-candidato-anulando-o-ponto-vai-de-6.md | ae05b60a6fd6e0504ed1bcab4b444fb163efd5592ff76223ece7b96e04715a19 | nasceu desta entrega, hoje aceita; o contador 6 -> 8 e as duas linhas que nao escalam por 8,466. NAO e conserto seu nesta volta |  |
| ART-T-092-RESULTADO | research/tarefas/T-092/outbox/resultado.md | 81d12255634d4e023ccb9432439ac7413255d3e45d6f6f7fe840c8e067131a93 | A ENTREGA QUE VOCE VAI CORRIGIR, congelada como estava ao entrar nesta etapa 0. E o 'antes' contra o qual os quatro consertos de RC-T-092 se aplicam | montando_contexto |
| ART-T-092-PROPOSTAS | research/tarefas/T-092/outbox/propostas.md | ce9902686b35efae5b427bd1fc83878344d7fe937dbdd58a4c62fc8c60f682df | as seis propostas ja decididas por agente-1 na primeira volta; a de numero 2 carrega a premissa falsa que o Achado 1 corrige | montando_contexto |
| ART-T-092-COD-ESCALA | research/tarefas/T-092/outbox/codigo/divergencia_ap_escala.cpp | c1301f7d53310f3bbac215da6368ce8c2a4f970d71b85308462a8578a1129996 | faixa pinada na secao 11: o instrumento desta tarefa. NAO reescrever | montando_contexto |
| ART-T-092-COD-FRACAO | research/tarefas/T-092/outbox/codigo/fracao_por_escala.js | c74b8dc3a5443659d61cae08c8c468ce3e4b16d07402de233b79127e80cb2d08 | faixa pinada na secao 11: gera a tabela por corte que o Achado 3 manda diferenciar em bandas disjuntas | montando_contexto |
| ART-T-092-COD-PATCH | research/tarefas/T-092/outbox/codigo/patch_divergencia_ap.js | 146ea243d2957187b873bf5b1c17cf3e82b53301740c7e9338e806f0debbc4e3 | faixa pinada na secao 11: regenera o instrumento a partir do congelado de T-091 | montando_contexto |
| ART-T-092-TAB-CORTES | research/tarefas/T-092/outbox/tabelas/fracao_por_escala_10e7.txt | 080725dad0b9439ac454081bfa66f2484b68c6bed4e8e2acf4a67fa1f142c124 | faixa pinada: os nove cortes CUMULATIVOS. O Achado 3 se resolve por subtracao destas linhas, sem reexecutar | montando_contexto |
| ART-T-092-TAB-10E6-CTRL | research/tarefas/T-092/outbox/tabelas/saida_10e6_controle_congelado.txt | f12ea82354d62aad7eb8f2edf8d7b9437f31cb3ccf05f21f2f9e3351c976d05b | faixa pinada, sha256 em LF, identico ao pino LF da secao 11 (o valor CRLF da arvore e 4a7f1405...): o controle da secao 5.1 e a fonte de 6590/78498 | montando_contexto |
| ART-T-092-TAB-10E6-SO | research/tarefas/T-092/outbox/tabelas/saida_10e6_sem_oraculo.txt | 27c56b9e0610d16775e066da6b5889f286ac0eb4e800eeb88c2a0bd9dc04b6d1 | faixa pinada, sha256 em LF identico ao pino LF da secao 11: um dos tres controles de oraculo da secao 5.3 | montando_contexto |
| ART-T-092-TAB-10E6-SOSF | research/tarefas/T-092/outbox/tabelas/saida_10e6_sem_oraculo_sem_fase1.txt | 4ba6e8b7d4986dd016644c66e79b5a1d32f02de192bbad52afc197c839e6d2b9 | faixa pinada, sha256 em LF identico ao pino LF da secao 11: o terceiro controle de oraculo da secao 5.3 | montando_contexto |
| ART-T-092-TAB-10E7 | research/tarefas/T-092/outbox/tabelas/saida_10e7.txt | b2a2f356854f84f028f4aecade7513659578f0de4aeb3bff7af7ada94f27126d | faixa pinada, sha256 em LF identico ao pino LF da secao 11: O RUN PRINCIPAL. Fonte de 56109/664579 = 0,084428 e do ground truth pi(10^4..10^7) impresso no proprio output | montando_contexto |
| ART-T-092-TAB-3E5-CONG | research/tarefas/T-092/outbox/tabelas/saida_3e5_congelado.txt | 91447bd7aecf7e249f9890c3ca70035ce31d76810c95713c9f29b6d2d15d49cd | faixa pinada, sha256 em LF identico ao pino LF da secao 11: metade do controle de inercia de ORA_MAX da secao 5.2 | montando_contexto |
| ART-T-092-TAB-3E5-ESC | research/tarefas/T-092/outbox/tabelas/saida_3e5_escala.txt | 8000add44b2399cdb5815128aef7426243b8ba8dbeca0a885cd5ac60841b7f2a | faixa pinada, sha256 em LF identico ao pino LF da secao 11: a outra metade do controle da secao 5.2 | montando_contexto |

## Exclusoes

| caminho | motivo |
|---|---|
| research/migracao/propriedade.md | excluido deliberadamente por quem montou: 196.083 B de ledger de migracao que esta volta nao consulta — a resolucao de propriedade e ato da etapa 0 e ja esta feita e registrada na nota 6. Chegou por Wikilink de research/governanca/papeis/agente-cientifico.md, nao por escolha. O sha256 00803c02c0673bac7eb48fd8d07ee2f078b16f350cf082ac80a9cfc8bf21bfa6 fica pinado aqui, entao a resolucao continua auditavel sem os bytes. A linha foi REMOVIDA da tabela de Arquivos para que esta exclusao seja verdadeira (OP-175) |
| research/tarefas/T-091/outbox/tabelas/divergencias.csv | excluido deliberadamente: 372.821 B, dado por primo de 10^6. Esta volta corrige PROSA e nao compara primo a primo. sha256 da arvore (CRLF) d28c145fee3aa158c90f5e0409eeb5825f456578312798d81d55f1f794d88762; o blob que um checkout entrega e f2355522a4a4d34d... — a distincao esta medida em OP-437, congelada neste bundle |
| fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_psiE.cpp | existe no disco (14.068 B) e e o TERCEIRO .cpp do diretorio dos dois motores, por isso e excluido com motivo e nao em silencio: e o alvo de OP-152, cujo encerramento o restaurou e o instrumentou. A medicao que dele importa esta dentro da propria OP-152, congelada aqui; congelar o fonte convidaria a reexecutar, que esta fora do escopo desta volta |
| fontes-legadas/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_2026-05-14.md | existe no disco (2.567 B): e uma das duas metades da divergencia de escala que OP-310 registrava. OP-310 esta ENCERRADA e o argumento inteiro esta dentro dela e de OP-325, as duas congeladas aqui. Congelar os resultados convidaria a rearbitrar o que outra rodada ja fechou |
| fontes-legadas/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_2026-05-16.md | existe no disco (3.038 B): e o alvo de OP-309 (encerrada), a atribuicao dupla do detrend linear. Mesmo motivo da linha acima — a medicao esta dentro da oportunidade congelada, e detrend nao e objeto desta tarefa |
| research/tarefas/T-088/outbox/resultado.md | existe no disco (18.333 B): origem de segunda ordem (nomeou T-091, nao T-092). O que dela importa atravessou para RES-T-091, congelada, e o crivo que ela publica esta citado dentro de OP-325, tambem congelada |
| research/tarefas/T-091/bundle/ | existe no disco (921.534 B): o bundle inteiro da tarefa anterior. As fontes que esta volta precisa estao congeladas aqui a partir da ORIGEM, nao da copia de T-091, para que a proveniencia seja de primeira mao. Incorpora-lo estouraria sozinho 92% do teto de contexto |
| research/tarefas/T-092/bundle/ | existe no disco: o bundle da PRIMEIRA volta desta mesma tarefa, congelado em 26/ago com contexto_sha256 58af892275788cf5f291bf327ba6b401174a48344f582d2fb2944afa3cc296d5. Nao entra: e substituido por este, e congelar o bundle antigo dentro do novo duplicaria cada fonte e faria o executor ler duas versoes da mesma norma |
| research/oportunidades/OP-426-a-claim-lease-de-300-s-expira-no-meio-de-tarefa-de-leitura-v.md | existe no disco (4.517 B) e foi o destino da proposta no 1 desta entrega, mas mede defeito de PROCESSO (lease), nao o objeto cientifico. sha256 a2cb5ac99813a27adb78b5bf1131cc9f6d43ca1e7b63a3039d6b44a3d778532a pinado aqui; encerrada |
| research/oportunidades/*.log.md e research/revisoes/*.log.md | exclusao EM BLOCO da serie inteira: 705 arquivos .log.md em research/oportunidades/ e 179 em research/revisoes/ presentes no disco, um por entidade, contendo o rastro de transicoes e nao conteudo cientifico. Nenhum entra. Nomeada como classe porque a serie e grande e o motivo e unico — o que nao pode e a ausencia silenciosa |
| research/tarefas/T-092/eventos/, lease/ e tentativas.jsonl | existem no disco: rastro operacional da propria tarefa (17 eventos, a lease e o ledger de tentativas). O que dele importa para entender por que ha uma segunda volta esta transcrito com numero de evento na nota de montagem 1 |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
| legacy/labs/curvas_elipticas_schoof/codigo/m2_ec_fast.cpp | caminho do manifesto de 26/ago que NAO EXISTE MAIS no disco: era a segunda copia viva, byte a byte identica a congelada, e legacy/ foi removido pela migracao para fontes-legadas/. Registrado aqui, e nao em Exclusoes, porque nao se exclui o que nao esta la; sem esta linha a diferenca entre os dois bundles ficaria silenciosa |
| legacy/labs/curvas_elipticas_schoof/codigo/m2_ec_detrended.cpp | mesmo caso da linha acima: segunda copia viva do motor 2, ausente do disco depois da migracao. O fonte autoritativo esta congelado a partir de fontes-legadas/, com sha256 identico ao que a montagem de 26/ago mediu |
| legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_logdetrend.cpp | excluido pelo manifesto de 26/ago como fora de escopo (detrend LOGARITMICO, F-02); hoje nao existe em fontes-legadas/, que contem so as origens declaradas. Nao e lacuna desta volta — o detrend nunca foi objeto desta tarefa —, mas a ausencia fica registrada em vez de sumir |
| legacy/brain/pesquisas/primos_curva_eliptica/LOG_PESQUISA.md | excluido pelo manifesto de 26/ago como uma das duas metades de OP-310; hoje nao existe nesse caminho em fontes-legadas/. OP-310 esta ENCERRADA e o argumento esta dentro dela e de OP-325, ambas congeladas neste bundle, entao o conteudo que importava nao se perdeu |
