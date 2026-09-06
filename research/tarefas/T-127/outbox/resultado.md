---
id: RES-T-127
tipo_documento: operacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
tarefa: T-127
papel: agente-cientifico
ator: agente-1
criado_em: 2026-09-06
atualizado_em: 2026-09-06
estado_execucao: passou
rigor: R2
---

# T-127 — 5 dossies preparados, 3 pendencias nomeadas, e o criterio de morte (b) disparou tres vezes

## 0. Estado de execucao e leitura em uma linha

`estado_execucao: passou` no sentido estrito do papel §8: a execucao satisfez o criterio
pre-registrado. **Isso nao quer dizer que a tarefa entregou os 8.** Entregou **5**, e as
outras **3** entram como pendencia nomeada, que e exatamente o desfecho que o
`criterio_de_morte` (b) chama de legitimo. Nenhum claim foi promovido, retratado ou
reescrito.

**`validar.js` NAO passa nesta entrega, e o motivo esta medido na secao 4.** O criterio de
aceitacao pede que passe; ele nao passa por um residuo que eu nao consegui remover, e nao
por classificacao inventada. Isso esta declarado aqui e nao omitido.

## 1. O que foi preparado

Cinco dossies, um `prepare-claim` por claim, nenhum abort:

| claim | tipo_enunciado | rigor | originalidade | modo_sustentacao | sha256 do dossie (LF) |
|---|---|---|---|---|---|
| C-043 | `estimativa` | R2 | `nao_avaliada` | `evidencia_computacional` | `3762ff17ee2579c7995baac9da3a2e5d2085ed5e0e0023861eb6f6333d979fdc` |
| C-092 | `intuicao` | R1 | `nao_avaliada` | `evidencia_computacional` | `61998ba773e8defab4478d1e41344e433b0f0f1d3636870fdb22da9d02dccee2` |
| C-093 | `identidade` | R2 | `nao_avaliada` | `evidencia_computacional` | `8207e83d4327db3e15adacc680861151f777ab49c6a27b95043de5c4aa889ffc` |
| C-094 | `estimativa` | R2 | `nao_avaliada` | `evidencia_computacional` | `66108f50d2b8abd9108bf24747f90acd6b9de532906faaa8d24c7f4b9cfa1cb5` |
| C-112 | `no_go` | R2 | `nao_avaliada` | `demonstracao_formal`, `evidencia_computacional` | `68cf2a175f5f6fd1f543a6ea9bc0b0a014d3278134601707e44f19415e321690` |

Digest normalizado `CRLF -> LF` antes do calculo, conforme papel §6, porque os cinco arquivos
sao versionados sob a politica `* text=auto eol=lf`. Comando:
`tr -d '\r' < research/evidencias/brain/<C>/evidencia.md | sha256sum`.

**`estado_epistemico` nao foi escolhido por mim e nao aceita flag.** Medido na saida da
propria ferramenta: um `check` verde no REGISTRY produz `legado_status: CONFIRMED` e
`estado_epistemico: confirmado_no_escopo` (C-043, C-112); o circulo amarelo produz
`legado_status: PARTIAL` e `estado_epistemico: apoiado_parcialmente` (C-092, C-093, C-094).
Isso e o que torna a fase `preparada` transcricao e nao juizo — e e tambem a causa da
pendencia de C-020 (secao 3).

## 2. De onde cada classificacao foi derivada

O pre-registro das oito decisoes foi gravado em
`outbox/tabelas/classificacao-derivada.tsv` **antes** do primeiro `prepare-claim`, para que
a ordem entre decidir e medir fique legivel.

Regra unica aplicada a `originalidade` nos cinco: **`nao_avaliada`**. Nao e desatencao, e a
leitura literal de `research/taxonomia/estados.md`, que resolve `OP-270` no proprio texto do
eixo: *"o eixo classifica o documento que carrega o campo — como aquele artefato foi
produzido —, nunca a originalidade do enunciado, formula ou fato de que o documento trata"*,
e manda a precedencia do OBJETO ir *"em prosa no corpo do documento"*. Um dossie de fase
`preparada` e produzido por extracao verbatim e nenhuma busca de precedencia foi executada
para ele. Por isso **C-093 nao recebe `conhecida`** apesar de a auditoria P-012 dizer que
seus itens 1-4 sao Kummer (1852) e Legendre: esse e um fato sobre o enunciado, nao sobre a
producao do dossie, e escreve-lo no campo seria justamente o erro que `OP-270` mediu.

### C-043 — `estimativa`, R2

- **rigor: declarado literalmente na celula.** A linha 166 do `REGISTRY` congelado diz
  *"Rigor sustentado: R2 — um unico conjunto de 10 pontos, uma configuracao, sem metodo
  independente"*. Nao ha derivacao a fazer: o numero esta escrito.
- **tipo: `estimativa`** (*"aproximacao com incerteza ou erro"*). A celula publica um valor
  extrapolado com erro declarado (`L = -0,0289`, RMSE `6,5e-4`) e uma condicionalidade
  declarada (exclusao de x = 10^9).
- **`limite` foi considerado e recusado**, e a recusa e o ponto: `limite` e *"afirmacao
  assintotica ou de convergencia"*, e certificar convergencia aqui atropelaria o achado 3 de
  `RC-C-043`, que segue **aberto** e diz que separar *"converge para -0,029"* de *"cresce
  devagar sem limite"* exige pontos em x >= 10^19, que e medicao nova. `estimativa` registra
  o valor com a incerteza; `limite` teria afirmado a convergencia que o parecer diz
  indecidida.

### C-092 — `intuicao`, R1

- **rigor: declarado.** Linha 70 (fronteira F-08) e linha 208 do `REGISTRY`:
  *"enunciado nao-falseavel ('mais estavel', 'menor variancia' sem metrica) — reescrever
  com desigualdade/metrica precisa ou rebaixar a R1"*.
- **tipo: `intuicao`** (*"ideia geradora sem sustentacao suficiente"*). A auditoria declara o
  enunciado nao-falseavel, e `hipotese_experimental` exige por definicao ser *"falseavel por
  observacao ou experimento"*. Como a propria frase registrada no `REGISTRY` e a
  comparativa sem metrica (*"com menor variancia"*), o defeito esta no enunciado registrado,
  nao numa parafrase minha.
- **Limite honesto desta escolha:** a auditoria oferece dois ramos, *reescrever com metrica*
  **ou** *rebaixar a R1*. O ramo da reescrita nao e desta tarefa (mudaria o enunciado).
  Executado o outro ramo, `intuicao` e o tipo compativel. Se algum dia a reescrita com
  metrica acontecer, **este tipo muda** — e isso e propriedade do enunciado, nao erro daqui.

### C-093 — `identidade`, R2

- **tipo: `identidade`** (*"igualdade valida sob as condicoes declaradas"*), derivado da
  palavra do artefato citado: P-012 secao 4 diz *"Formulamos e provamos sete identidades
  analiticas fundamentais"*.
- **`teorema` foi considerado e recusado.** P-012 rotula o claim *"Teorema Provado"*, mas
  `research/taxonomia/enunciados.md` exige que `teorema` tenha *"rastreabilidade para
  `formal.prova`"*, e `research/taxonomia/estados.md` exige que essa prova esteja `completa`
  ou `verificada_independentemente`. Nao ha `formal.prova` no bundle, e o unico artefato
  citado (`16_kummer_cumulative_valuation.py`) esta registrado como **referencia nao
  resolvida** no manifesto de montagem (zero ocorrencias sob `fontes-legadas/` em
  2026-09-01). Chamar de `teorema` seria certificar rastreabilidade que nao existe.
- **rigor: esta e a derivacao mais fraca das cinco, e digo isso de proposito.** Nao ha letra
  escrita para C-093. O que existe e (i) um **teto declarado**: a linha 70 agrupa
  C-092/C-093/C-094 como *"sub-R3"*, o que exclui R3 e R4; e (ii) uma **evidencia
  declarada** em P-012 secao 4: *"7 scripts de validacao cruzada computando as identidades
  exatas mod p^2 sem violacoes"*, que excede *"teste exploratorio"* (R1) e portanto exclui R1
  e R0. Sobra R2 por eliminacao entre um teto declarado e um piso declarado. **E derivacao
  por eliminacao, nao leitura direta** — e o unico dos cinco em que isso acontece. Se o
  revisor achar que o teto "sub-R3" nao autoriza escolher dentro dele, C-093 vira a quarta
  pendencia e eu nao discuto o ponto.
- Por que a auditoria nao da letra a C-093: o reparo pedido para ele e **atribuicao**
  (*"Citar [Teorema conhecido] no preprint"*), nao rigor — diferente de C-092 (para R1) e
  C-094 (para R2), onde o reparo e sobre a forca da afirmacao.

### C-094 — `estimativa`, R2

- **rigor: declarado literalmente.** Linha 210: *"expoente -0.415 e fit empirico sem
  forma fechada -> 'lei de potencia empirica R2', nao 'Teorema Provado'"*.
- **tipo: `estimativa`.** A mesma linha nega explicitamente *"Teorema Provado"* e chama o
  numero de fit empirico; P-012 secao 5 declara o erro (*"erro < 0.01"*) e a escala
  (N <= 10^7). Valor aproximado com erro declarado e literalmente a definicao de
  `estimativa`.

### C-112 — `no_go`, R2

- **tipo: declarado no proprio enunciado.** A linha 142 comeca com
  *"Barreira espectral (no_go):"*. Nao ha escolha a fazer.
- **rigor: teto na celula, valor na entrega citada por ela.** A celula diz *"Rigor a atribuir
  por quem migrar: afirmacao de impossibilidade so chega a R3+ com prova ou varredura
  exaustiva do espaco, e o par Shrikhande/L(K4) e uma amostra"* — isso veta R3 e R4. E
  `research/entregas/T-011-c-097.md`, citada pela celula e congelada no bundle, ja escreveu o
  numero: *"rigor sugerido: R2"*, com secao propria (*"Por que R2 e nao R4 para a
  barreira"*). Teto da celula e valor da entrega coincidem.
- **modos: `hibrida` decomposta, como o schema manda.** A celula declara as duas pernas:
  *"com prova encerrada em [qed]"* (secao 8, Teorema 4) **e** *"verificacao Shrikhande vs
  L(K4), ambos SRG(16,6,2,2): colisao persistente em P_k para k=1..8"*.
  `research/schemas/evidencia.schema.md` diz que *"`hibrida` enumera cada modo componente"*,
  entao passei os dois componentes — `demonstracao_formal` e `evidencia_computacional` — em
  vez do rotulo agregado.
- **Escopo, que e o achado que nasceu com este claim:** `T-011` mediu que o enunciado antigo
  de C-097 afirmava a barreira para cospectrais **em geral** e a prova da secao 8 so a
  estabelece para **SRGs cospectrais de mesmos parametros**. A celula de C-112 ja carrega o
  escopo estreitado. O dossie transcreve o estreitado, que e o correto.

## 3. As tres pendencias, e o que faltou em cada uma

`criterio_de_morte` (b): *"se, para qualquer um dos 8, a classificacao exigida nao puder ser
derivada do que o `REGISTRY` e os artefatos citados declaram, aquele claim NAO e preparado e
entra na entrega como pendencia nomeada, com o que faltou"*. Disparou tres vezes.

**Fato que atravessa as tres, e vale registrar sozinho:** o manifesto de montagem de T-127
registra os **oito** artefatos citados pelas oito celulas como **referencias nao resolvidas**
— nenhum existe em disco (`fontes-legadas/` preservou as origens declaradas em
`propriedade.md`, que sao documentos, e codigo nunca esteve declarado). Isto e, para os 8
claims desta tarefa a classificacao teve de sair da **celula**, porque o **artefato** nunca
esteve disponivel. Cinco celulas bastaram. Tres nao.

### C-044 — pendente em `tipo_enunciado`, `rigor` e `modo_sustentacao`

Celula (linha 167), integral: *"4 Leis Termodinamicas Primorial | [confirmado] | Framework
completo; 4a lei corrigida H.T~(ln ln X)^2 (era ^3) — retratacao parcial R-12 | mai"*.

- **modo: nao derivavel.** A evidencia declarada e a frase *"Framework completo"*. E
  literalmente o padrao que `RC-C-020` achado 1 nomeou — *"evidencia declarada e uma frase,
  nao um artefato"* — e o manifesto de montagem confirma: **C-044 e a unica das 8 celulas
  que nao cita caminho nenhum**.
- **tipo: nao derivavel.** *"4 Leis"* empacota quatro enunciados sob um ID e nenhum deles tem
  tipo declarado. `research/taxonomia/enunciados.md` diz que *"cada um recebe ID e
  classificacao proprios quando sustenta decisao ou claim"*; escolher **um** tipo para os
  quatro escolheria por eles.
- **rigor: nao derivavel.** R-12 (congelada no bundle, em `RETRACTIONS.md` e no `REGISTRY`)
  registra que o expoente correto e 2 e que isso foi conferido por *"3 vias: leis 1a+2a; eq.
  de estado linha 115; codigo"*. Isso e evidencia **da correcao do expoente**, nao uma nota
  de rigor das quatro leis. Nada no bundle grada C-044.
- **O que desbloqueia:** o artefato por tras de *"Framework completo"*, ou uma decisao do
  dono sobre se C-044 e um claim ou quatro.

### C-083 — pendente em `rigor` e `modo_sustentacao`

Celula (linha 132), integral: *"Conjectura de Repulsao de Cliques: C_V(M_1)^2 <= C.omega(P_p),
limitando o excesso | [confirmado] | `docs/CONJECTURA_REPULSAO_FORMAL.md` | 30/mai"*.

- **tipo: este eu derivaria** — `conjectura_matematica` (*"afirmacao matematica formal ainda
  nao demonstrada"*), pela palavra *"Conjectura"* no proprio enunciado e pela desigualdade
  formal que ele traz. Registro isso para que o proximo nao refaca o trabalho.
- **modo: nao derivavel.** O unico artefato e um `.md` **ausente do disco** (manifesto de
  montagem: *"zero ocorrencias sob `fontes-legadas/` em 2026-09-01"*). Nao da para saber se
  sustenta por argumento teorico, por computacao ou por nada — e `demonstracao_formal` esta
  fora por construcao, porque conjectura e o que ainda nao foi demonstrado.
- **rigor: nao derivavel.** A celula nao grada, e a fronteira F-09 (linha 35) so lista C-083
  entre *"Claims confirmados"*, sem letra. Diferente de F-08, que grada C-092/093/094
  nominalmente na linha 70. Conferido por `grep -n "R0\|R1\|R2\|R3\|R4\|rigor\|Rigor"` no
  `REGISTRY` congelado: **nenhuma das linhas devolvidas menciona C-083**.
- **O que desbloqueia:** `docs/CONJECTURA_REPULSAO_FORMAL.md`.

### C-083 e C-044 nao sao a mesma pendencia que C-020

Nos dois acima, **falta informacao**. Em C-020, a informacao existe e a conclusao e outra.

### C-020 — pendente porque a classificacao correta e recusada pelo validador

Este e o achado da rodada, e ele nao e um contratempo: e a materializacao, no dia e no lugar
previstos, de um achado aberto desde 11/ago.

`RC-C-020` achado 2 (`maior`, **aberto**) diz, textual: *"`hipotese_experimental` combinado
com `CONFIRMED` e o rigor que esta evidencia sustenta quebra o validador — a ferramenta
esta funcionando. A saida de trocar o tipo por um que passe no gate e o defeito, nao o
conserto. Menor conserto: manter o tipo correto e ajustar o estado, nao o contrario."* E a
nota de encerramento do mesmo parecer diz que esse achado *"so se decide quando `C-020`
ganhar dossie em `research/evidencias/brain/` (hoje nao tem) e alguem tiver de escolher tipo
de enunciado e estado epistemico"*.

**Foi o que aconteceu.** Executei
`prepare-claim --claim C-020 --tipo-enunciado hipotese_experimental --rigor R2
--originalidade nao_avaliada --modos evidencia_computacional`. A ferramenta **nao abortou**
(`ok: true`), e `compare-claim` devolveu `ok: true`. O dossie saiu com
`estado_epistemico: confirmado_no_escopo`, derivado do simbolo verde, sem flag que o alcance.
Entao `validar.js` parou:

```
- research/evidencias/brain/C-020/evidencia.md: hipotese confirmada no escopo exige R3 ou R4
```

Restam tres saidas, e duas sao proibidas por escrito:

1. **trocar `hipotese_experimental` por um tipo que passe no gate**
   (`resultado_computacional` passaria). E a saida que o parecer nomeia como *"o defeito, nao
   o conserto"*. Recusada;
2. **subir o rigor para R3.** Recusada **por medicao, nao por escrupulo**: R3 e *"validado no
   escopo e reproduzido conforme a norma"*, e `research/entregas/T-009-c-020.md` registra que
   *"o artefato nao foi executado nesta tarefa — nomear nao e verificar"*, enquanto o
   manifesto de montagem registra o `.cpp` **e** o arquivo de saida como referencias nao
   resolvidas, com zero ocorrencias em disco. Nao ha o que reproduzir. R3 seria numero
   inventado;
3. **baixar `estado_epistemico`,** que e o menor conserto que o parecer prescreve. **Nao e
   ato desta tarefa:** `instrucoes.md` diz *"preparar e TRANSCREVER o legado verbatim"* e
   *"nao promover nem retratar nada"*, e baixar o estado e decidir que o `CONFIRMED` de C-020
   esta errado desde maio — revisao cientifica do dono.

Logo C-020 **nao e preparado nesta rodada**, e a decisao esta em `outbox/propostas.md`,
proposta 1.

## 4. Residuo em disco que eu nao consegui remover — e por que `validar.js` falha

**Isto e uma falha da entrega e esta declarada como tal, nao contornada.**

Decidido que C-020 nao seria preparado, tentei desfazer o que `prepare-claim` ja tinha
escrito. Consegui metade:

- **feito:** a linha `| C-020 | ... | preparada | ...` foi removida de
  `research/migracao/propriedade.md`. Conferido por
  `grep -n "^| C-0" research/migracao/propriedade.md`: o arquivo termina com exatamente
  **5** linhas novas desta rodada (C-043, C-092, C-093, C-094, C-112, linhas 701-705), uma
  por dossie preparado, e **nenhuma de C-020**. Nota de rastreio: uma agenda de autocommit
  do repositorio commitou o estado no meio desta rodada (`cbb821fd`, `47052c4a`), entao a
  conferencia acima e sobre o conteudo do arquivo, nao sobre `git diff`;
- **nao feito:** `research/evidencias/brain/C-020/evidencia.md` e `evidencia.log.md`
  continuam em disco. **Tres tentativas de remocao foram recusadas pelo ambiente desta
  sessao** (`rm -rf`, `Remove-Item -Recurse` e `Remove-Item` arquivo a arquivo, as tres
  barradas pelo classificador de permissao). Nao insisti nem procurei rota alternativa,
  porque contornar a recusa seria pior que o residuo.

Consequencia medida, e o valor exato de `validar.js` no fecho desta entrega:

```
[AVISO] research/migracao/propriedade.md: mudou fora do protocolo - digest nao bate com a ultima entrada do historico
[RESEARCH] FALHOU (1 erro(s))
- research/evidencias/brain/C-020/evidencia.md: hipotese confirmada no escopo exige R3 ou R4
```

O unico erro e o dossie orfao de C-020. **Os cinco dossies entregues nao produzem erro
nenhum.** O criterio de aceitacao pede `validar.js` passando e ele nao passa; a diferenca
entre o estado atual e o estado que passa e **apagar dois arquivos que eu nao tenho
permissao para apagar nesta sessao** — nao e reclassificar nada.

**O `[AVISO]` e separado do erro e nao e resolvivel por mim.** Medido: no HEAD, o sha256 de
`research/migracao/propriedade.md` (`3aa7ad8aa3ffea08...`) batia com o digest da entrada 36
de `propriedade.log.md` (`3aa7ad8aa3ff`); depois dos `prepare-claim` deixou de bater, porque
a ferramenta acrescenta a linha do ledger e **nao escreve a entrada de historico**. Fechar
isso exigiria escrever em `propriedade.log.md`, fora da outbox deste papel. Registrado como
proposta 2.

## 5. Anomalia reportada antes de interpretada (papel §7)

**Esperado:** as 8 celulas do `REGISTRY` citam artefatos; ler o artefato citado e uma das
duas fontes que `instrucoes.md` autoriza para derivar classificacao (*"Derive do que a celula
do `REGISTRY` declara e do artefato que ela cita"*).

**Observado:** **8 de 8** artefatos citados estao ausentes do disco. O manifesto de montagem
os lista um a um em `Referencias nao resolvidas`, todos com a mesma causa —
`fontes-legadas/` preservou as **origens declaradas em `propriedade.md`**, que sao
documentos, e **codigo nunca esteve declarado**. Sao 3 `.py`, 2 `.cpp`, 2 `.md` e uma celula
sem caminho.

**Por que e estranho:** metade da regra de derivacao que a tarefa escreve e, na pratica,
inaplicavel para todos os 8 — e nao por acidente desta tarefa, mas por uma decisao estrutural
de qual classe de arquivo entrou em `fontes-legadas/`. Cinco claims sobreviveram porque a
**celula** ja carregava a graduacao (efeito colateral das auditorias P-012, `RC-C-020` e
`RC-C-043`, que escreveram na celula o que o artefato diria). Os tres que nao tiveram
auditoria sao exatamente os tres que ficaram pendentes. **A correlacao e perfeita nos 8** e
sugere que a triagem util nao e "qual claim e bom", e sim "qual claim ja foi auditado".

**Teste que distingue bug de fenomeno:** contar, sobre os **80** claims do `REGISTRY`,
quantos citam artefato presente em `fontes-legadas/`. Se for ~0, e propriedade estrutural do
recorte de migracao (a hipotese acima) e toda tarefa futura de preparacao herda o mesmo
limite; se for alto, entao os 8 desta tarefa sao um subconjunto enviesado e a causa e outra.
**Nao executei** este teste: exige varrer o repositorio fora do bundle, o que a etapa 1
proibe. Fica como medicao nomeada, nao como conclusao.

## 6. Limitacoes

- **Transcricao, nao validacao.** Nenhum dos 5 dossies foi conferido contra o artefato que
  cita, porque nenhum artefato existe em disco. Os dossies transcrevem a celula e fixam os
  tres digests legados; nao atestam que o claim e verdadeiro;
- **as 7 secoes nao foram completadas**, por instrucao explicita — fase `preparada` e
  transcricao;
- **`C-012` e `C-013` nao foram tocados**, por instrucao explicita (contradicao viva do
  `REGISTRY`, `OP-020`);
- **o harness nao foi executado.** `instrucoes.md` diz que o veredito dele nao e desta tarefa
  porque mudaria o que se transcreve. Nao rodei, e portanto **nao ha `no_verified_path` a
  reportar em nenhum dos 8** — a ausencia deste relato e por nao-execucao, nao por resultado
  limpo;
- **C-093 e o unico rigor derivado por eliminacao** (secao 2), e esta sinalizado ali;
- **a diferenca `REGISTRY` x `brain` nao fechou.** Eram 10 (80 claims contra 70 dossies);
  esta tarefa cobria 8, entregou 5. Restam 5 sem dossie: C-012, C-013 (fora de escopo por
  norma) e C-020, C-044, C-083 (as pendencias desta entrega).

## 7. A estrutura abstrata deste resultado se aplica a outra frente?

**Sim.**

**Estrutura abstrata:** *quando um pipeline transcreve verbatim de uma fonte A para um
destino B, e B tem um validador com regras cruzadas entre campos, existem registros de A cuja
transcricao fiel e invalida em B — e o pipeline nao tem como saber disso antes de escrever,
porque a colisao so aparece na validacao.* O caso extremo e quando **o campo que causa a
colisao e derivado, nao parametrizado**: ai nao existe entrada honesta nenhuma, e as unicas
saidas sao mentir num campo parametrizado ou nao transcrever. C-020 e esse caso: o gate
`hipotese_experimental` x `confirmado_no_escopo` x `rigor < R3` cruza tres eixos, o terceiro
e livre, o primeiro e prescrito por um parecer aberto e o segundo e derivado do simbolo da
fonte.

**Frentes candidatas, dentro deste repositorio:**

1. **as outras 70 entidades ja em fase `preparada`.** Elas passaram `validar.js` no dia em
   que foram escritas, mas os gates cruzados de `documento.schema.md` sao avaliados contra a
   norma **vigente**: uma regra nova cruzando eixos torna invalido o que ja esta em disco,
   sem que nada tenha mudado nos arquivos;
2. **`prepare-retraction`**, a porta irma que eu nao usei. Mesma forma: transcreve verbatim e
   deriva campo de simbolo da fonte;
3. **`recertificar.js`**, que reafirma digests de entidades contra uma fonte legada editada —
   mesma assimetria entre o que a fonte diz e o que o destino aceita.

**Custo real de testar:** baixo para (1) e barato de decidir. `validar.js` ja varre
`research/` inteiro e ja foi executado tres vezes nesta rodada; ele devolveu **exatamente
um** erro, e o erro e o meu residuo. Isso e evidencia direta de que **hoje** nenhuma das 70
`preparada` colide. O teste que falta nao e rodar o validador, e sim: **quantos dos 80 claims
do `REGISTRY` combinam o simbolo verde com um tipo cujo gate exige R3+, e qual rigor a celula
deles autoriza?** E uma passada sobre o `REGISTRY` mais a tabela de condicionais de
`documento.schema.md`, sem execucao cientifica — ordem de uma tarefa curta. Para (2) e (3) o
custo e maior e nao estimo aqui.

**Risco de falsa analogia, nomeado:** C-020 nao colidiu por ser um caso generico de
transcricao. Colidiu porque um parecer aberto **prescreve** o tipo e proibe troca-lo. Sem
esse parecer, um executor honesto teria escolhido `resultado_computacional`, passado no gate,
e ninguem teria medido nada. **Logo o achado pode ser raro por um motivo que nao tem nada a
ver com a estrutura abstrata:** e raro haver parecer aberto amarrando a mao. A varredura
proposta acima mede a colisao **potencial**; ela nao mede quantas vezes alguem escolheu o
tipo pela guarda que ele evita, que e o defeito de verdade e que nenhum validador pega.

## 8. Reproducao

Ambiente: Node.js v26.7.0, Windows 11, repositorio em
`C:\Users\guilh\projects\javascript\primos`. Sem benchmark: nenhum tempo e reivindicado nesta
entrega, portanto nao ha denominador de parede a declarar.

```
node research/ferramentas/migrar.js prepare-claim --claim C-043 --tipo-enunciado estimativa --rigor R2 --originalidade nao_avaliada --modos evidencia_computacional
node research/ferramentas/migrar.js prepare-claim --claim C-092 --tipo-enunciado intuicao --rigor R1 --originalidade nao_avaliada --modos evidencia_computacional
node research/ferramentas/migrar.js prepare-claim --claim C-093 --tipo-enunciado identidade --rigor R2 --originalidade nao_avaliada --modos evidencia_computacional
node research/ferramentas/migrar.js prepare-claim --claim C-094 --tipo-enunciado estimativa --rigor R2 --originalidade nao_avaliada --modos evidencia_computacional
node research/ferramentas/migrar.js prepare-claim --claim C-112 --tipo-enunciado no_go --rigor R2 --originalidade nao_avaliada --modos demonstracao_formal,evidencia_computacional
```

`compare-claim` foi executado para os cinco e devolveu, para cada um,
`{"ok": true, "phase": "preparada", "issues": []}`. A saida integral dos cinco esta em
`outbox/tabelas/compare-claim.json`.

O comando de C-020, executado e depois revertido pela metade, esta na secao 3.
