---
id: RC-T-037
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-037
severidade: maior
estado: aberta
origem: revisao critica avulsa
criado_em: 2026-08-15
atualizado_em: 2026-08-15
---

# RC-T-037 — transcricao verbatim confere 4/4 por medicao independente, mas 3 afirmacoes da entrega tem escopo maior que a evidencia: declaracao truncada na primeira linha perde 'Promovido a R3 como identidade global', 'nao depende de R-13' foi medido por varredura lexica, e os 3 ALERTAS do inventario nao chegaram a outbox

## Contrato e execução

T-037 promete **transcricao verbatim** dos 4 documentos `migrar=sim` do lote
`sato-s1-provas` para a fase `preparada`, sob 8 criterios de aceitacao, com isencao de
criterio de morte declarada no front matter (*"a correcao e o digest da origem conferir na
integracao, nao uma medicao que possa falsear hipotese"*). Nao promete classificar, promover
nem validar, e a entrega e explicita em nao faze-lo.

**Refiz as medicoes centrais em vez de conferir a aritmetica da entrega**, e elas conferem —
em dois casos contra alvo mais forte que o declarado:

| medida | entrega afirma | medicao independente |
|---|---|---|
| sha256 das 4 origens | 4/4 contra copia congelada | 4/4 contra **origem viva** e contra congelada, e as duas identicas |
| verbatim `dest.endsWith(orig)` | 4/4 contra copia congelada | 4/4 contra **origem viva** |
| bytes origem → preparado | 6.109→6.925, 1.584→2.440, 5.597→6.479, 5.488→6.327 | identicos |
| `.jsonl`: sha256, bytes, linhas | `ec3ca180…`, 56.853, 90 | identicos |
| `migrar` sim/talvez | 4 / 86 | 4 / 86 |
| populacao dos `talvez` | 78 `cientifico`, 8 `morto` | 78 / 8 |
| `tipo_documento: formal.prova` transcrito, nao atribuido | sim | **confirmado**: as 4 linhas do `.jsonl` declaram `formal.prova` |
| varredura R-13 (11 termos, ASCII e Unicode) | zero nos 4 | **zero nos 4**, reproduzida termo a termo |
| `obsidian/` intocado | zero arquivos | `git status`: **zero** |
| escritas fora de `T-037/` | nenhuma | `git status`: **nenhuma** |

**A lacuna nao esta no que foi medido — esta em tres afirmacoes cuja redacao vai alem do
metodo que as sustenta**, e numa contagem errada. Nenhuma delas derruba a transcricao, que e
o que a tarefa entrega; todas exigem reescrita de escopo. Detalhe em `## Achados`.

Nao havia `outbox/propostas.md`: nada a confirmar ou recusar sob o §12 do papel.

## Achados

O vocabulario de severidade do papel (`bloqueante` | `substantivo` | `menor` | `observacao`)
nao existe na ferramenta que grava este parecer, que aceita `bloqueante` | `maior` | `menor` —
e `OP-068`, aberta e roteada a este papel. Gravei `maior`; **leia-se `substantivo`**, e os
achados abaixo trazem a severidade do papel.

---

### A — `substantivo` · a declaracao transcrita e cortada na primeira linha fisica, e o trecho perdido e o que liga o documento a R-13

O bloco `o original declara` apresenta como citacao literal uma frase truncada, sem marca de
elisao. A causa e `transcrever()` em `preparar-linhagem.js` (~linha 105):
`linhas.slice(i + 1, i + 4).find((l) => l.trim())` leva **a primeira linha nao-vazia** e
descarta o resto do paragrafo. 2 dos 4 saem cortados:

- `STV-prova-composicao-j-2u-v1` transcreve *"Composicao de elos R3 auditados isoladamente,
  com lema de paridade interno novo."* e descarta a linha seguinte do mesmo `## Status`:
  **"Promovido a R3 como identidade global."**;
- `STV-prova-monomios-t5-g1-g2-v1` corta no meio do parentese — *"(orbitas G1 e G2 do
  grupo"* — e descarta **"A orbita G3 (6 monomios com fator `y-z`) permanece pendente."**

O primeiro e o caro, e nao por gosto: `R-13` retratou o R3 **desta linhagem** por identidade
formal em `Z[p]`, e a frase descartada e a unica do cabecalho que declara promocao a R3
**como identidade global**. Quem ler o preparado para decidir promocao le um cabecalho sem o
sinal.

A auditoria §3 afirma *"Nenhuma declaracao perdida (`OP-039`)"*. A afirmacao vale para
**blocos** — 2, 3, 2, 2, e conferi a contagem —, nao para o **texto** de cada um, que nao foi
comparado com o paragrafo de origem.

**Nao invalida a entrega:** o corpo e verbatim integral, e a frase esta la — verifiquei
`endsWith` contra a origem viva, 4/4. O defeito e do bloco de citacao, e e invisivel a
qualquer conferencia por digest ou `endsWith`, que e o que o torna classe e nao caso.

**Menor conserto:** na auditoria §3, trocar *"Nenhuma declaracao perdida"* por *"nenhum bloco
de declaracao perdido; o valor transcrito e a primeira linha fisica de cada bloco, e em
`prova_composicao` e `prova_monomios_t5_g1_g2` o restante do paragrafo ficou fora da citacao —
integro no corpo verbatim"*, nomeando as duas frases. Ferramenta: `OP-075`.

---

### B — `substantivo` · "nao **depende** de R-13" foi medido por varredura lexica, que mede "nao **cita**"

`resultado.md` §2 e auditoria §7 afirmam: *"nenhuma das 4 provas usa ou depende da identidade
retratada"*. A evidencia e varredura de 11 termos exatos sobre os 4 corpos. O criterio da
propria tarefa diz **"cite ou dependa"**, e sao dois predicados: varredura de termo decide o
primeiro e e cega ao segundo por construcao — dependencia transitiva, por elo citado, nao
deixa rastro lexico.

Isto importa aqui porque `prova_composicao_j_2u_v1` **e** uma composicao: cita 9 elos, e o
`motivo` do inventario alerta que *"cada elo citado usa concordancia numerica em poucos primos
(8 a 21) como auditoria complementar"*.

**Estendi a varredura um nivel** — os 9 elos citados existem no legado e dao **zero** nos
termos de R-13 tambem. Isso encarece a hipotese de dependencia, mas foi medicao minha, nao da
entrega: a base declarada continua sendo os 4 corpos.

**Nao invalida:** a conclusao sobrevive com o escopo que a medicao alcanca, e alcanca mais do
que a entrega mediu.

**Menor conserto:** trocar *"nao usa ou depende"* por *"nao cita, em nenhuma das duas grafias,
nem nos 4 corpos nem nos 9 elos citados por `prova_composicao`"*, declarando o alcance. Nao
exijo experimento novo — o gate de metodo vira `OP-076`, nao condicao deste parecer.

---

### C — `substantivo` · os 3 ALERTAS do inventario nao chegaram a `outbox/`, e a entrega afirma o negativo no mesmo eixo

O `.jsonl` e entrada nomeada pela tarefa (`--lista`) e carrega, no campo `motivo`, tres
alertas escritos sobre o eixo R-13 — e os 4 documentos classificados com `confianca: media`,
com a razao autodeclarada (*"nao reli os 5 arquivos-elo citados"*, *"nao li o arquivo
inteiro"*). Varri a `outbox/` inteira: `ALERTA`, `predicao`, `confianca media`, `poucos
primos`, `8 a 21`, `padrao do R3 retratado` → **zero ocorrencias**.

Um deles e dirigido a esta operacao: *"vale confirmar **na migracao** que a predicao foi de
fato demonstrada e nao apenas verificada numericamente"* (`prova_monomios_t5_g3_v1`).

A entrega leu o `.jsonl` em detalhe — dela vieram 78/8, o sha256, bytes e linhas. Os numeros
subiram; os alertas do mesmo campo, nao. E a auditoria §5 afirma que `formal.prova` e *"o que
a propria linha da lista declara — transcrito, nao atribuido"*, o que e verdade e omite que a
lista o declara com `confianca: media`: transcrever o valor e descartar o qualificador deixa
o campo mais firme que a fonte.

**Nao invalida:** nada foi classificado nem promovido, e a fase `preparada` nao converte o
campo em claim.

**Menor conserto:** uma linha por documento na auditoria §5 com `confianca` e o `ALERTA`
correspondente, verbatim do `motivo`. Custo: quatro linhas.

---

### D — `menor` · a contagem de arquivos da `outbox/` esta errada, e alimenta o criterio de morte de `OP-070`

`resultado.md` §3 afirma: *"a allowlist enumera 7 caminhos; a execucao produziu **9** arquivos
na `outbox/`. Os **2** a mais…"*. Contei: **11 arquivos, 4 a mais**. A propria secao se
contradiz duas linhas abaixo (*"Sao **4** `.log.md` negados, um por documento"*) e tres linhas
abaixo (*"**2 arquivos por documento**"*, que da 8 + 3 = 11). A auditoria §9 acerta: *"a
ferramenta emitiu **4** arquivos `.log.md`"*.

Nao altera a conclusao da secao — `OP-070` esta reproduzida com 4 tanto quanto com 2, e a
decisao de nao abrir oportunidade nova segue certa. Mas o numero e oferecido como evidencia ao
**criterio de morte de `OP-070`**, que trata do conjunto emitido como funcao deterministica da
lista de trabalho; entregar "9 / 2 a mais" a essa medicao entrega o dado errado.

**Menor conserto:** `9` → `11`, `2 a mais` → `4 a mais`, em `resultado.md` §3.

---

### E — `observacao` · o gate de tautologia nunca foi exercido sobre esta camada formal

Nao e achado contra a entrega: a fase `preparada` nao promove, e o gate so e obrigatorio antes
de `R2+`. Registro porque os 4 declaram `R3`, um declara *"identidade global"*, e a linhagem
ja pagou `R-13` por exatamente esse mecanismo. Vira `OP-076`, nao bloqueio.

## Explicação rival

**A explicacao mais barata para "zero ocorrencias nos 4" nao e independencia — e vocabulario
disjunto.**

`R-13` nomeia seus objetos no vocabulario do pipeline de contagem de orbitas de `c₅`/`c₇`:
`0_rep0x0_sz1`, `O₂₅₆`, `O₁₁`, `c₅(Γ)`. Os 4 documentos sao provas formais no vocabulario
`T5`/`J`/`S_253`/`N_D`. **Duas notacoes disjuntas dao interseccao vazia mesmo sob dependencia
total**, e a varredura de termo exato nao consegue distinguir os dois casos: o resultado
negativo e o mesmo nos dois mundos.

A propria entrega chega perto disso na auditoria §7.1, ao notar que a lista ASCII da montagem
casaria zero contra o `RETRACTIONS.md` Unicode — mas trata o achado como questao de **grafia**
e conclui que a repeticao nas duas grafias resolve. Nao resolve: grafia e o caso facil.
Vocabulario disjunto sobrevive a qualquer numero de grafias do mesmo termo.

**Tentei excluir a rival e so consegui encarece-la.** Estendi a varredura aos 9 elos citados
por `prova_composicao` — os 9 existem no legado e dao zero. Isso elimina um salto de
dependencia, nao a classe: os elos partilham a notacao dos 4, entao o mesmo argumento se
aplica um nivel abaixo.

**O que discriminaria e um teste de metodo, nao de termo:** avaliar as formas fechadas em `p`
nao-primo, que e precisamente o mecanismo pelo qual `R-13` caiu — e precisamente o que o
`motivo` do inventario pede (*"vale checar se essas auditorias tambem testam p nao-primo/fora
do dominio"*), num alerta que nao chegou a `outbox/` (achado C).

**A rival nao esta excluida.** Ela nao e bloqueante aqui porque **nao ataca a conclusao que a
tarefa entrega**: a entrega e transcricao verbatim, nao juizo de dependencia, e nenhum dos 8
criterios de aceitacao depende do resultado da varredura R-13. Ataca uma frase secundaria — e
por isso o efeito e reescrita de escopo (achado B), nao devolucao. Se a mesma frase reaparecer
sustentando promocao, ai ela e bloqueante, e e o que `OP-076` existe para pegar.

## O que não caiu

Tentei derrubar o nucleo da entrega e **nao consegui** — e em dois pontos ele resistiu a um
teste mais duro que o declarado:

- **verbatim**. `dest.endsWith(orig)` confere 4/4 nao so contra as copias congeladas, que e o
  que a auditoria mediu, mas contra a **origem viva** em `obsidian/`. O acrescimo em bytes
  (816, 856, 882, 839) e integralmente front matter + bloco de migracao;
- **digest**. Os 4 sha256 batem **nos tres pontos**: origem viva, copia congelada e valor
  declarado. Nao ha deriva desde a montagem;
- **lista de trabalho**. sha256, 56.853 bytes, 90 linhas, 4/86 — todos reproduzidos;
- **os 86 `talvez`**. 78 `cientifico` / 8 `morto` confere, e nenhum foi tocado;
- **`tipo_documento`**. Conferi as 4 linhas do `.jsonl`: as quatro declaram `formal.prova`. A
  afirmacao de que foi transcrito e nao atribuido esta correta (com a ressalva do achado C
  sobre o qualificador);
- **nenhum campo epistemologico**. Zero ocorrencias no front matter dos 4. `estado_documental`
  e ciclo de vida documental, nao eixo epistemico — nao conta como atribuicao;
- **fronteira de escrita**. `git status`: **zero** arquivos de `obsidian/` modificados, e
  **nenhuma** escrita fora de `research/tarefas/T-037/`. `research/linhagens/`,
  `propriedade.md` e `migracao/auditorias/` intocados;
- **varredura R-13**. Reproduzi os 11 termos, ASCII e Unicode: zero nos 4. O achado B e sobre
  o **alcance** da conclusao, nao sobre a execucao da varredura, que esta correta;
- **separacao dos dois atos**. `aplicar` nao foi executado, e a entrega diz por que e de quem
  e. `propriedade.md` nao foi tocado; o pedido de integracao ficou na `outbox/` como
  `propriedade-pendente.md`, com o digest **completo** de cada origem — o que compensa, para o
  integrador, o digest truncado a 16 hex no cabecalho dos preparados;
- **honestidade sobre residuos**. `OP-070`, `OP-071` e `OP-074` foram reconhecidas em vez de
  contornadas, e a entrega recusou abrir oportunidade nova para cada uma — decisao certa. A
  contribuicao ao criterio de morte de `OP-071` (as 4 origens nao tem front matter, logo este
  lote **nao** decide se o defeito e estreito ou largo) e uma nao-conclusao declarada como
  tal, que e o comportamento que este papel pede;
- **`R3` nao promovido**. As declaracoes entram entre aspas como *"o original declara"*. A
  segunda declaracao de `prova_monomios_t5_g1_g2` — *"R3 para os 9 monomios de G1/G2; R1
  (numerico) para a extensao aos 15"* — foi transcrita **integral**, preservando a divisao de
  rigor que mais importa no documento. O truncamento do achado A atingiu o `## Status`, nao
  esta.

Em suma: **a transcricao esta correta e a entrega e honesta sobre o que nao fez.** Os quatro
achados sao de redacao, de omissao de entrada e de contagem — nenhum toca o artefato
transcrito.

## Menor conserto

Este parecer e `substantivo` (gravado `maior`), **nao bloqueante**: nao impede integracao por
merito. Para fecha-lo, quatro edicoes na propria `outbox/`, nenhuma exigindo medicao nova:

1. **auditoria §3** — trocar *"Nenhuma declaracao perdida"* por *"nenhum bloco de declaracao
   perdido; o valor transcrito e a primeira linha fisica"*, nomeando as duas frases cortadas,
   entre elas **"Promovido a R3 como identidade global."** (achado A);
2. **`resultado.md` §2 e auditoria §7** — trocar *"nao usa ou depende"* por *"nao cita, nas
   duas grafias, nem nos 4 corpos nem nos 9 elos citados"*, declarando o alcance medido
   (achado B);
3. **auditoria §5** — quatro linhas com `confianca: media` e o `ALERTA` verbatim do `motivo`
   de cada documento (achado C);
4. **`resultado.md` §3** — `9` → `11`, `2 a mais` → `4 a mais` (achado D).

Nenhuma dessas edicoes e minha: reescrever a entrega deixaria de ser critica. O integrador
aceita o parecer, devolve a entrega, ou rejeita com motivo escrito — nao pode rebaixar a
severidade (`DEC-004`).

## Oportunidades

Duas abertas neste ato, ambas com criterio de morte e busca de duplicata preenchidos:

- **`OP-075`** (`defeito` / `divergencia-nao-comparada`, `papel_alvo: diretor`) —
  `preparar-linhagem.js` transcreve so a primeira linha fisica da declaracao em cabecalho, sem
  marca de elisao. Classe, nao caso: atinge toda origem cujo `## Status` quebre linha. Distinta
  de `OP-039`/`OP-044` (encerradas), que eram cabecalho **nao reconhecido**;
- **`OP-076`** (`pesquisa`, `papel_alvo: revisor-integrador`) — o gate de tautologia nunca foi
  exercido sobre a camada formal STV, que entra em `preparada` declarando `R3` e, num caso,
  *"identidade global"*, na linhagem em que `R-13` caiu por identidade formal em `Z[p]`. Nao
  bloqueia esta entrega; bloqueia quem propuser promover.

**Nao abri oportunidade** para: `OP-070` (allowlist × `.log.md`, reproduzida pela terceira
linhagem — ja aberta), `OP-071` (`criado_em` carimbado, 4 casos novos — ja aberta), `OP-074`
(lista de termos escolhida a mao — ja aberta e diretamente relacionada ao achado B), e
`OP-068` (vocabulario de severidade — ja aberta, e a atingi ao gravar este parecer).
