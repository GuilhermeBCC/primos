---
id: bundle:d10216ed-1491-4741-8140-d6847e04c235:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:d10216ed-1491-4741-8140-d6847e04c235
---

# Instrucoes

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

## Equivalencias de caminhos legados

- `legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp` -> `fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp` (sha256 `4a367ad3ab25bb4bfd5e8ddf55ed68ff60121aa396b65d912eac54a692d48e7e`)
- `legacy/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_2026-05-14.md` -> `fontes-legadas/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_2026-05-14.md` (sha256 `3bcd27e773f61a61513d76a78b0ad639e151c5a6ae16daa219c0739edc8fd9c8`)
- `obsidian/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_psiE.cpp` -> `fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_psiE.cpp` (sha256 `56570a3d12a93bceb86aed18fa55b28c4e571b5872bdc17ca21465e583706d9f`)

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
