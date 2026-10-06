---
id: RES-T-127
tipo_documento: operacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
tarefa: T-127
papel: agente-cientifico
ator: agente-4
bundle_id: bundle:e0812474-bb7b-43c9-b861-de58ec4c8928
criado_em: 2026-09-06
atualizado_em: 2026-10-05
estado_execucao: passou
rigor: R2
---

# T-127 — reentrega: 5 dossies preparados e reconferidos, 2 pendencias delegadas a T-193, C-020 fora desta tarefa, e as afirmacoes de ausencia reescritas para o que foi medido

## 0. Estado de execucao e o que mudou nesta reentrega

`estado_execucao: passou` no sentido estrito do papel §8: a execucao satisfez o criterio
pre-registrado. **Nao quer dizer que a tarefa entregou os 8.** Entregou **5** dossies
(preparados em 2026-09-06 por agente-1, intocados nesta rodada); **C-083** e **C-044** saem
como pendencias nomeadas, com a derivacao delegada a `T-193`; **C-020** saiu desta tarefa e o
dossie que ficou em disco tem destino declarado na secao 4. Nenhum claim foi promovido,
retratado, preparado ou reescrito nesta rodada.

Esta reentrega cumpre o escopo que o diretor fixou no evento `000010` (congelado no bundle):

| item do evento 000010 | onde foi feito |
|---|---|
| (1) os 5 dossies ficam como estao, com `compare-claim` reexecutado | secao 1 (digests) e secao 8 (`compare-claim`) |
| (2) C-083 e C-044 pendentes com o motivo correto, sem "ausente do disco" | secao 3 e `tabelas/classificacao-derivada.tsv` |
| (3) achados 2, 3 e 4 de `RC-T-127` | secao 5 |
| (4) destino do diretorio `research/evidencias/brain/C-020/` | secao 4 |

Conferido nesta rodada, com comando:

- `node research/ferramentas/migrar.js compare-claim --claim <C>` para C-043, C-092, C-093,
  C-094 e C-112: os cinco devolvem `{"ok": true, "phase": "preparada", "issues": []}`, exit 0.
  A saida integral esta em `outbox/tabelas/compare-claim.json`, cujo `sha256` e
  `5f9fbfd0a50af6c10baeeab6cc4f7e29fe0ffe69376718b8198383e53a263179`, o **mesmo** do arquivo da
  entrega anterior (congelado no bundle com esse hash): a saida e byte a byte a de 2026-09-06;
- `tr -d '\r' < research/evidencias/brain/<C>/evidencia.md | sha256sum` para os cinco devolve
  os cinco valores da tabela da secao 1, iguais aos da nota N1 do bundle;
- `npm run research:preflight` no fecho: saida na secao 8.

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
pendencia de C-020 (secao 4).

## 2. De onde cada classificacao foi derivada

O pre-registro das oito decisoes foi gravado em
`outbox/tabelas/classificacao-derivada.tsv` (bytes originais preservados em `classificacao-derivada-preregistro-2026-09-06.tsv`, ver errata na secao 5) **antes** do primeiro `prepare-claim`, para que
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
  resolvida** no manifesto de montagem anterior (zero ocorrencias sob `fontes-legadas/` em
  2026-09-01; o caminho esta em `329f324e^` pela nota N4, nao lido nesta tarefa). Chamar de `teorema` seria certificar rastreabilidade que nao existe.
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

## 3. As duas pendencias, e por que continuam pendentes

`criterio_de_morte` (b): *"se, para qualquer um dos 8, a classificacao exigida nao puder ser
derivada do que o `REGISTRY` e os artefatos citados declaram, aquele claim NAO e preparado e
entra na entrega como pendencia nomeada, com o que faltou"*.

**O que mudou desde a entrega anterior, e o que nao mudou.** Na entrega de 2026-09-06 as duas
pendencias se apoiavam em *"o artefato esta ausente do disco"*. Isso era mais do que a medicao
autorizava: a medicao foi `find` **sob `fontes-legadas/`** em 2026-09-01 (manifesto de montagem
anterior). `RC-T-127` achado 1 e `RC-T-160` mediram depois que os artefatos estao no historico
git, e a nota N4 do bundle desta rodada confere por `git ls-tree -r --name-only 329f324e^` que
os caminhos existem. **A pendencia continua, mas o motivo e outro:** os artefatos existem e nao
foram lidos por esta tarefa, porque o diretor (evento `000010`) delegou a leitura e a derivacao
a `T-193` e mandou *"Nao derivar campos de C-083/C-044 nesta tarefa"*. `T-193` esta
`bloqueada` por `OP-768` (nota N6). A condicao (b) do criterio de morte **nao** esta
estabelecida para nenhum dos dois: o que esta estabelecido e que a derivacao ainda nao foi
feita, por decisao de escopo.

### C-083 — pendente em `rigor` e `modo_sustentacao`

Celula (linha 132 do `REGISTRY` congelado): *"Conjectura de Repulsao de Cliques: C_V(M_1)^2 <=
C.omega(P_p), limitando o excesso | [confirmado] | `docs/CONJECTURA_REPULSAO_FORMAL.md` |
30/mai"*.

- **tipo:** `conjectura_matematica`, derivavel da propria celula (palavra *"Conjectura"* e
  desigualdade formal). Registrado para que `T-193` nao refaca; **nao preparado**, porque
  preparar exige os quatro eixos;
- **rigor e modo: nao derivados nesta tarefa.** O artefato citado teve zero ocorrencias sob
  `fontes-legadas/` em 2026-09-01 e esta em `329f324e^` em
  `legacy/labs_archive/ramsey_paley_clique/docs/CONJECTURA_REPULSAO_FORMAL.md` (N4). Pelo que
  `RC-T-127` (congelado) relata do corpo, ele declara uma identidade com prova (secao 1),
  verificacao numerica (secao 2) e uma secao intitulada *"Nivel de Rigor R3"* (secao 5). **Nao
  li o corpo**: leitura do parecer nao e leitura do artefato, e o `R3` ali e autoavaliacao do
  documento, nao derivacao. Retiro o raciocinio da entrega anterior de que
  `demonstracao_formal` *"esta fora por construcao"*: `RC-T-127` achado 1 mostra que o mesmo
  documento prova uma identidade e chama de conjectura outro enunciado;
- **o que desbloqueia:** a entrega de `T-193`, que le o corpo por `git show 329f324e^:<caminho>`
  e propoe os dois campos com a linha que os sustenta.

### C-044 — pendente em `tipo_enunciado`, `rigor` e `modo_sustentacao`

Celula (linha 167): *"4 Leis Termodinamicas Primorial | [confirmado] | Framework completo; 4a lei
corrigida H.T~(ln ln X)^2 (era ^3) — retratacao parcial R-12 | mai"*.

- **a celula nao cita caminho.** E a unica das 8 nessa condicao (lido na linha 167). Os tres
  artefatos que `RC-T-160` associa a C-044 vem da proposta arquivada P-015, nao da celula:
  `legacy/brain/codigo/shared/algoritmos/em_validacao_3/entropia_salto_quadratico.js`,
  `legacy/brain/objetivos/obj_5_fisica_termodinamica/README.md` e
  `legacy/brain/objetivos/obj_5_fisica_termodinamica/analises/horizonte_eventos_primos.md`,
  listados por `RC-T-160` em `git ls-tree -r --name-only 329f324e^`. Esta tarefa nao os
  conferiu (estao fora do bundle) e nao os leu;
- **tipo:** *"4 Leis"* empacota quatro enunciados sob um ID. `research/taxonomia/enunciados.md`
  diz que cada um recebe classificacao propria quando sustenta decisao ou claim; escolher um
  tipo para os quatro escolheria por eles. Isto continua de pe sem depender de artefato;
- **rigor e modo:** R-12 (linha 232) registra a correcao do expoente, conferida por tres vias;
  isso e evidencia da correcao, nao nota de rigor das quatro leis. A derivacao a partir dos
  artefatos e de `T-193`;
- **o que desbloqueia:** `T-193`, e uma decisao sobre se C-044 e um claim ou quatro.

## 4. C-020 e o destino do diretorio `research/evidencias/brain/C-020/`

C-020 nao e preparado por esta tarefa. A entrega anterior (secoes 3 e 4 dela, congeladas) o
preparou, viu `validar.js` recusar `hipotese_experimental` + `confirmado_no_escopo` + `R2`,
removeu a linha de `propriedade.md` e nao conseguiu remover o diretorio.

**Estado medido na montagem (nota N3 do bundle):**

- o diretorio existe, com `evidencia.md` (10578 bytes) e `evidencia.log.md` de 4 entradas: a 1
  e a criacao por `prepare-claim` em 2026-09-06 (origem T-127); a 2, a 3 e a 4 sao de `T-175`,
  em 2026-09-10 — `estado_epistemico` rebaixado a `apoiado_parcialmente`, com
  `hipotese_experimental` e `R2` mantidos, mais duas correcoes de texto;
- `T-175` esta `concluida`; `OP-627` (a colisao de C-020) esta `encerrada`, e a secao
  `Decisao` dela (congelada) registra a absorcao por `T-175`;
- `grep -c "C-020" research/migracao/propriedade.md` devolve 0 (nota N2). A secao 6 da entrega
  de `T-175` (congelada) diz o mesmo: *"C-020 continua sem linha em `propriedade.md`"*, fora do
  escopo dela;
- `OP-629` (falta de porta de retirada em `migrar.js`) esta `aceita`, sem tarefa.

**Destino declarado:** o diretorio **nao e residuo desta tarefa para remover**. Desde
2026-09-10 ele e o dossie de C-020 mantido por `T-175`, que o reclassificou pelo menor conserto
que `RC-C-020` achado 2 prescreveu, e o portao voltou a passar (a entrega anterior desta tarefa
falhava em `validar.js` so por ele; ver secao 8 para o estado hoje). Apaga-lo agora destruiria
trabalho concluido de outra tarefa. **T-127 renuncia a ele**: nao o conta entre os seus
preparados e nao o edita.

**O que falta, e nao e desta tarefa:** a linha de C-020 em `propriedade.md`. Sem ela a entidade
C-020 resolve como legado puro (`OP-025`), enquanto existe em `research/` um dossie classificado
que diverge do `CONFIRMED` do `REGISTRY` de proposito. Registrar a linha exige decidir a fase e
escrever o ledger com historico, fora da outbox deste papel. Vai como proposta de oportunidade
em `outbox/propostas.md` (bloco novo desta rodada).

## 5. Resposta aos achados de `RC-T-127`

**Achado 1 (`bloqueante`, resolvido pelo autor).** A pendencia de C-083 nao se apoia mais em
ausencia: secao 3. A derivacao que o achado pedia foi delegada a `T-193` pelo diretor; esta
entrega nao a faz.

**Achado 2 (`maior`) — a ausencia alcancava C-112 e a secao 6 generalizava para os cinco.**
Reescrito. A secao 6 agora diz o que foi medido: os cinco dossies nao foram conferidos contra
os artefatos citados, que estao fora do bundle; o manifesto anterior mediu zero ocorrencias sob
`fontes-legadas/` em 2026-09-01; os oito caminhos estao em `329f324e^` (N4), incluindo
`TEOREMA_COMPLETUDE.md` de C-112. Acrescento um erro que o achado nao viu e que a remontagem
mediu (nota N5): o *"zero ocorrencias sob `fontes-legadas/` em 2026-09-01"* estava **errado**
para `resultados_np_cm_transition_2026-05-15.md` (citado por C-020), que esta em
`fontes-legadas/brain/pesquisas/primos_curva_eliptica/resultados/` desde o commit `e11181c3`
(2026-08-26) e e entidade declarada `PSQ-RESULTADOS-NP-CM-TRANSITION-2026-05-15`, fase
`validada`. Ele nao entra em nenhuma das cinco classificacoes; mas a frase da entrega anterior
de que *"o `.cpp` **e** o arquivo de saida"* de C-020 eram referencias nao resolvidas estava
meio errada, e a proposta 1 de 2026-09-06 (decidida, nao reescrita aqui) carrega o mesmo erro.

**Achado 3 (`maior`) — `research/evidencias/externas/` fora da lista de exclusoes.** O bundle
desta rodada incorpora `AUD-REGISTRY-79`, `MED-C093` e `PREC-C093` e exclui os outros quatro
documentos da pasta com motivo (`prova-contexto.md`, `Exclusoes`). Consequencias:

- a secao 7 anterior chamava de *"o teste que falta"* contar quantos claims citam artefato
  presente. **O teste ja foi feito**, em 2026-08-12, por `AUD-REGISTRY-79` sobre o repositorio
  inteiro (entao com `obsidian/`): 48 claims nomeiam script, 4 documento, 0 fonte publicada, 27
  so prosa; a errata 1 de la mostra que o segundo localizador de C-095..C-099 era
  `TEOREMA_COMPLETUDE.md`, que existia. O que falta e **refaze-lo depois de `329f324e`**,
  separando "presente no working tree", "presente so em `329f324e^`" e "ausente do historico" —
  a terceira categoria e a que a errata 3 de `AUD-REGISTRY-79` ja limitou a *"ausente desde que
  o repositorio passou a ser versionado"*;
- **C-093:** li `MED-C093-omega-central-2ln2.md` e `PREC-C093-item7-xylouris-2007.md` no bundle
  para a pergunta 10 do critico. Os dois tratam do item 7 de C-093 (medicao e precedencia) e
  classificam a propria producao, nao o claim. Nenhum grada o claim inteiro; o rigor `R2` de
  C-093 continua derivado por eliminacao entre o teto *"sub-R3"* e o piso de *"7 scripts"*, como
  a secao 2 ja dizia, e continua sendo o elo mais fraco das cinco classificacoes.

**Achado 4 (`menor`) — o comando da secao 4 nao casava `C-112`.** Trocado para
`grep -n "^| C-[0-9]" research/migracao/propriedade.md`, que devolve 75 linhas, entre elas
C-043, C-092, C-093, C-094 e C-112 nas linhas 701 a 705 (nota N2). `grep -c "C-020"` sobre o
mesmo arquivo devolve 0.

**Errata do pre-registro.** `outbox/tabelas/classificacao-derivada.tsv` era o pre-registro das
oito decisoes, gravado antes do primeiro `prepare-claim`. Papel §9.1 proibe reescrever
pre-registro depois do resultado, e o evento `000010` manda tirar dele *"ausente do disco"*.
Fiz as duas coisas: os bytes originais estao preservados em
`outbox/tabelas/classificacao-derivada-preregistro-2026-09-06.tsv` (`sha256`
`42b2018ee09c7c6f27fe2bb9bde0189d23c1501725ad715f43a2e3d201da1271`, o mesmo da copia congelada
no bundle), e `classificacao-derivada.tsv` foi corrigido nas linhas de C-083 e C-044 (motivo) e
de C-020 (coluna `preparar`). Nenhum valor de classificacao mudou.

## 6. Anomalia reportada antes de interpretada (papel §7)

**Esperado:** as 8 celulas citam artefatos, e `instrucoes.md` manda derivar *"do que a celula
do `REGISTRY` declara e do artefato que ela cita"*.

**Observado, com o denominador correto:** nenhum dos artefatos citados entrou no bundle de
2026-09-01, porque a montagem procurou so sob `fontes-legadas/`; para um deles
(`resultados_np_cm_transition_2026-05-15.md`) nem essa procura estava certa (N5); os oito
caminhos estao em `329f324e^` (N4). A metade *"artefato citado"* da regra de derivacao ficou
inaplicavel nesta tarefa **pelo metodo de montagem**, nao porque os artefatos nao existem.
`OP-576` mede a mesma invisibilidade criada pela exclusao de `legacy/`, e `OP-742` a parte de
busca.

**Hipotese, nao conclusao:** os cinco claims preparados sao os cinco cuja celula ja carregava
graduacao escrita por auditoria (P-012 para C-092, C-093 e C-094; `RC-C-043` para C-043;
`T-011` para C-112). A entrega anterior disse que *"a correlacao e perfeita nos 8"*; isso estava
errado e retiro: C-020 **tinha** auditoria (`RC-C-020`) e ficou pendente por outro motivo (a
colisao com o validador). Para C-044 e C-083, que nao tinham auditoria, a pendencia hoje e
delegacao de escopo, nao falta de informacao. O teste que distingue e o refazer de
`AUD-REGISTRY-79` descrito na secao 5.

## 7. Limitacoes

- **Transcricao, nao validacao.** Nenhum dos 5 dossies foi conferido contra o artefato que a
  celula cita: os artefatos estao fora do bundle (zero ocorrencias sob `fontes-legadas/` em
  2026-09-01 pelo manifesto anterior; caminhos presentes em `329f324e^` por N4, nao lidos). Os
  dossies transcrevem a celula e fixam os tres digests legados; nao atestam que o claim e
  verdadeiro;
- **as 7 secoes nao foram completadas**, por instrucao (fase `preparada` e transcricao);
- **`C-012` e `C-013` nao foram tocados** (contradicao viva do `REGISTRY`, `OP-020`);
- **o harness nao foi executado**; nao ha `no_verified_path` a relatar, por nao-execucao;
- **C-093 e o unico rigor derivado por eliminacao** (secao 2), e continua sinalizado;
- **a diferenca `REGISTRY` x `brain` nao fechou**: esta tarefa cobria 8 e entrega 5; C-044 e
  C-083 esperam `T-193`; C-020 tem dossie mantido por `T-175` e sem linha em `propriedade.md`;
  C-012 e C-013 estao fora por norma;
- **uma leitura fora do bundle durante a etapa 1, declarada:** para nao propor duplicata,
  rodei um `grep` sobre `research/oportunidades/OP-*.md` procurando oportunidade que ja
  tratasse a linha ausente de C-020 em `propriedade.md`; devolveu tres arquivos (`OP-025`,
  `OP-317`, `OP-683`), nenhum com esse objeto pelo titulo. Isso viola a letra do papel §10
  (*"consultar fonte fora do bundle depois de congela-lo"*); nao muda nenhuma classificacao nem
  o destino declarado na secao 4, e a decisao sobre duplicata e do revisor que confirmar a
  proposta. `compare-claim` e `research:preflight` tambem leem o repositorio, mas sao os
  comandos que o criterio de aceitacao manda rodar.

## 8. Reproducao e portao

Ambiente: Node.js, Windows 11, repositorio em `C:\Users\guilh\projects\javascript\primos`. Sem
benchmark; nenhum tempo e reivindicado.

Os cinco `prepare-claim` de 2026-09-06 estao na entrega anterior (congelada no bundle) e **nao
foram reexecutados**. Reexecutado nesta rodada:

```
node research/ferramentas/migrar.js compare-claim --claim C-043   # e C-092, C-093, C-094, C-112
tr -d '\r' < research/evidencias/brain/<C>/evidencia.md | sha256sum
grep -n "^| C-[0-9]" research/migracao/propriedade.md
npm run research:preflight
```

`compare-claim`: cinco `ok: true`, `issues: []`, exit 0; arquivo integral
`outbox/tabelas/compare-claim.json`, identico ao de 2026-09-06 (mesmo `sha256`).

Limpeza das afirmacoes de ausencia (criterio de aceitacao (b)), por
`node research/ferramentas/busca-literal.js buscar` com os termos `ausente do disco`,
`nenhum artefato existe`, `nao existe em lugar nenhum`, `8 de 8` e `existe em disco`, sobre
este `resultado.md`, o `classificacao-derivada.tsv` corrigido e, como leitura de referencia, a
copia congelada da entrega anterior: 11 hits, 5 na copia congelada (as afirmacoes antigas, o
que mostra que o instrumento le o corpus), **0** no `.tsv` corrigido e 6 neste arquivo (contados antes de este paragrafo, que cita os termos, existir) — todos
os 6 sao citacao entre aspas da frase antiga, nas secoes 0, 3, 5 e 9, nenhum e afirmacao. Os
termos sao uma lista manual: o zero no `.tsv` vale para estas cinco consultas, nao para toda
grafia possivel.

`npm run research:preflight`, no fecho desta entrega:

```
> primos@1.0.0 research:preflight
> npm run research:validate

> primos@1.0.0 research:validate
> node research/ferramentas/validar.js

[RESEARCH] PASSOU: 7162 documentos, 7162 IDs
```

## 9. A estrutura abstrata deste resultado se aplica a outra frente?

**Sim**, e a estrutura e outra da que a entrega anterior propos.

**Estrutura abstrata:** *uma afirmacao de ausencia herda o escopo do instrumento que a mediu,
e o texto que a usa tende a perder esse escopo.* Aqui, `find` sob `fontes-legadas/` virou
*"ausente do disco"*, depois *"nenhum artefato existe"*, e fechou duas classificacoes; e a
propria medicao estreita estava errada para um arquivo (N5). `T-160` repetiu a anatomia com
outro instrumento (working tree sem historico git), e `AUD-REGISTRY-79` errata 3 ja tinha
corrigido a versao forte (*"nao existe em lugar nenhum"*) para a fraca.

**Frentes candidatas:** toda tarefa de migracao que resolve artefato citado pelo `REGISTRY`
depois de `329f324e` (as preparacoes restantes, `T-193`), e toda auditoria de existencia
(`AUD-REGISTRY-79` refeita). **Custo real de testar:** baixo — para cada afirmacao de ausencia
gravada em entrega de migracao, conferir o instrumento declarado contra tres raizes (working
tree, `fontes-legadas/`, `git ls-tree 329f324e^`). **Risco de falsa analogia:** nem toda
ausencia escopada e erro; quando o escopo esta escrito ao lado (*"zero ocorrencias sob X"*), a
afirmacao e verdadeira e util. O defeito e so a perda do escopo no texto, e isso se mede
lendo, nao rodando.

A estrutura da entrega anterior (transcricao verbatim que colide com validador de regras
cruzadas) continua valida como observacao, e `T-175` foi a frente que a resolveu para C-020.
