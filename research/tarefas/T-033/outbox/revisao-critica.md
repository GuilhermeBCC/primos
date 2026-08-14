---
id: T-033-revisao-critica
tipo_documento: avaliacao.revisao_critica
estado_documental: final
autoria: Guilherme Farias Lima
criado_em: 2026-08-14T12:40:00.000Z
atualizado_em: 2026-08-14T12:40:00.000Z
tarefa_id: T-033
papel: revisor-critico
ator: agente-2
avalia: T-033-resultado
veredito: devolver
---

# Parecer de mérito — T-033

**Postura:** tentei derrubar a entrega. O que segue é o que sobreviveu ao ataque e o que não
sobreviveu. Não é endosso.

**Veredito.** A metade **(g)** sustenta a sua conclusão, mas **não** a medição com que a
publica. A metade **(c)** entrega os dois lados como o critério exigia, e sobrevive — porém a
**contribuição própria** que a entrega declara para (c) (§3.6) repousa numa premissa que o
próprio `REGISTRY` refuta. Um achado **bloqueante**, dois **substantivos**, um **menor**, uma
**observação** sobre o fluxo.

**Nota de estado, antes do mérito.** Este parecer é o **primeiro** julgamento de mérito de
T-033, e chega depois de a tarefa ter sido fechada. Ver §2, achado A5: a tarefa foi de
`resultado_entregue` a `concluida` em **2,9 segundos**, sem que nenhum parecer existisse.
`concluida` é terminal (`tarefas.js:32`), então os achados abaixo **não podem** devolver a
entrega. É por isso que os que importam viram oportunidade (§6).

---

## 1. Contrato e execução — o que foi prometido × o que foi medido

O critério de morte pré-registrado tem duas metades independentes.

| metade | prometido | medido | lacuna |
|---|---|---|---|
| **(g)** | se a origem legada de `R-01`, `R-02`, `R-05`, `R-06` não permitir reconstruir o que cada uma retratou, declarar resíduo irrecuperável e falhar | varredura documental nas 47 fontes + recomputação da aritmética de P-018 | **a contagem publicada não reproduz pelo método que a própria entrega declara** (A2). A conclusão sobrevive; o número não |
| **(c)** | entregar a escolha instruída ao dono; falhar se não conseguir dizer que evidência sustenta cada lado | 4 peças nomeadas do lado A, 3 do lado B, 3 opções com custo, sem escolha própria | **cumprido**. Mas §3.6, declarada *"a contribuição própria desta tarefa à metade (c)"*, não se sustenta (A1), e o custo da opção B está inflado por citação incorreta (A4) |

A entrega declara o que mediu, o que não mediu e o limite do que afirma (§0), e o faz com um
rigor acima do comum no acervo — a tabela de "universo NÃO medido" é exemplar e as marcas de
segunda mão (§2.4, §3.9 da entrega) são honestas. **O problema não é omissão de escopo: é que
duas das medições publicadas não reproduzem, e uma terceira é apresentada como evidência de um
lado quando é neutra.**

---

## 2. Achados

### A1 — `bloqueante` — §3.6 assume que a coluna `Data` do REGISTRY é a data de escrita da linha, e o próprio REGISTRY refuta isso

**O que a entrega afirma.** §3.6: *"As duas linhas de tabela são 1 e 3 dias mais velhas que a
retratação. **Nenhuma delas pode conter informação posterior a 16/mai.** (…) Isto não são duas
decisões concorrentes: é uma fotografia antiga ao lado de um registro atualizado."*

**A evidência contra, no mesmo arquivo.** A coluna chama-se `Data` (`REGISTRY.md:87`), e ela
registra a data do **fato**, não a da escrita da linha. Três medições:

1. `REGISTRY.md` §3, `R-13`: coluna Data = **`06/jun (registro 20/jul)`**. O arquivo
   **explicitamente** separa data do fato e data de registro, e ali elas diferem em **44 dias**;
2. `REGISTRY.md` §2, `C-014`: Data = **`13→21/mai`** — um intervalo. A linha só pôde ser
   escrita em 21/mai ou depois, carregando `13→` no campo. Idem `C-015`: `15→16/mai`;
3. **10 linhas** da tabela de claims trazem só o mês (`mai`), sem dia.

Logo uma linha datada `14/mai` **pode** ter sido escrita ou editada em qualquer momento
posterior, e a frase *"nenhuma delas pode conter informação posterior a 16/mai"* é **falsa
como escrita**.

**O que cai junto.** A premissa é portante em quatro lugares:

- a conclusão de §3.6 (*"omissão de atualização, não segunda decisão"*) — vira hipótese, não
  medição;
- §3.6-2 (*"a linha 101 é 3 dias mais velha que a sua própria base"*) — sob a leitura correta
  da coluna, isso deixa de ser anomalia e passa a ser o comportamento esperado de uma coluna
  de data de experimento;
- a proposta **P2** da §5 da entrega, que existe só por causa de §3.6-2;
- §3.8: *"A assimetria de datas (§3.6) e a existência do formato `❌` (…) apontam para **A** ou
  **C**"*. Retirada a assimetria, sobra o formato `❌` — que mostra que o `REGISTRY` **sabe**
  marcar retratado, mas não diz **quando** as linhas 100–101 foram tocadas pela última vez.

**Explicação rival, mais barata, não excluída.** A coluna `Data` guarda a data do experimento;
as linhas 100–101 nunca foram revisitadas depois de 17/mai; e isso é **igualmente compatível**
com "esqueceram de atualizar" e com "decidiram manter". As datas **não separam** as duas
hipóteses. A entrega escolheu uma e a apresentou como fato.

**Menor conserto.** Reescrever §3.6 como condicional — *"se a coluna `Data` registrasse a
escrita da linha, então…"* — e registrar no mesmo parágrafo os dois contraexemplos (`R-13`,
`C-014`). Retirar a assimetria de datas da frase de §3.8 que diz o que a medição favorece, ou
substituí-la por uma medição que não dependa do significado da coluna. Retirar **P2**.

**Invalida tudo, em parte, ou nada?** **Em parte.** O critério de aceitação de (c) — *dizer que
evidência sustenta cada lado* — é satisfeito por §3.2 e §3.5, que não dependem de §3.6. O que
cai é a contribuição que a entrega declara como própria, e o desempate que ela oferece ao dono.

### A2 — `substantivo` — §2.2: a contagem não reproduz pelo método declarado, e "fora do ledger: nenhuma" é falso no universo declarado em §0

**Método declarado** (§2.2): *"Varredura por `grep -rn` sobre os 47 arquivos, por identificador
(`R-01`, `R-02`, `R-05`, `R-06`)"*. **Universo declarado** (§0): *"onde eu escrevo 'não existe',
leia sempre 'não aparece em nenhuma das 47 fontes congeladas'"*.

**Reproduzi com o método declarado, sobre as mesmas 47 fontes:**

| R | publicado em §2.2 | medido por mim | publicado: "fora do ledger" | medido: fora das 2 linhas de ledger |
|---|:--:|:--:|---|:--:|
| `R-01` | 2 | **10** | **nenhuma** | **8** |
| `R-02` | 2 | **9** | **nenhuma** | **7** |
| `R-05` | 10 | **17** | P-018 §1 (8 linhas) | 15 |
| `R-06` | 13 | **16** | P-018 §2 (11 linhas) | 14 |

As 8 ocorrências de `R-01` fora do ledger: `research/entregas/T-014-retratacoes.md:20` e `:68`;
`research/migracao/pendencias.md:16`; `research/migracao/propriedade.md:163`;
`research/oportunidades/OP-011-…:30`, `:50`, `:91`; `obsidian/brain/REGISTRY.md:234`.

**A tabela contradiz a própria seção.** Os *"três reforços independentes"* logo abaixo dela
citam `propriedade.md:163` e `pendencias.md:16` — duas ocorrências que a tabela, três parágrafos
acima, declarou não existirem.

Mesmo defeito em §2.3: *"`propriedade.md` inventaria **14** documentos `.md` de
`concluidas/padroes_nao_lineares/` (linhas 392–408)"*. O intervalo está certo; ele contém **17**
linhas, todas de `padroes_nao_lineares`, nenhuma fora.

**Os números publicados parecem vir de um universo mais estreito e não declarado** — `obsidian/`
apenas, menos a linha-resumo 234. Para `R-05` isso fecha exato (8 de P-018 + 2 de ledger = 10).
Se foi isso, é exatamente a forma de erro que §0 se propôs a evitar: **afirmar sobre um universo
diferente do declarado**.

**O que sobrevive.** A conclusão. Nenhuma das 8 ocorrências extras carrega **conteúdo** sobre o
que caiu ou por quê: `T-014` classifica, `OP-011` lista órfãs, `pendencias` registra proveniência
pendente, `propriedade` aponta o próprio `REGISTRY` como caminho autoritativo, `REGISTRY:234` é
o total. São **registros da ausência**, não fontes. `R-01` e `R-02` seguem resíduo irrecuperável
no bundle, e a metade (g) morre pelo critério como a entrega diz.

**Menor conserto.** Republicar a tabela com a saída real do `grep`; declarar explicitamente o
universo que foi de fato contado; e trocar *"fora do ledger: nenhuma"* por *"nenhuma com
conteúdo sobre o que caiu; N menções em documentos que registram a própria ausência"*, com a
lista. Corrigir 14 → 17 em §2.3.

**Invalida tudo, em parte, ou nada?** **Nada** na conclusão; **a medição que a publica**, sim.
Numa entrega cuja postura inteira é *"só afirmo o que contei"*, uma contagem 5× errada não é
cosmética.

### A3 — `substantivo` — §3.3 é reprodução da aritmética de C-108, mas é cobrada como reforço do lado A; a medição não distingue C-108 de π(X), e a "constante em 4 escalas" é artefato da janela

**Primeiro, o que não caiu — e reproduzi item a item.** Rodei o programa do apêndice de forma
independente. Bate **tudo**: ground truth `π(10⁶)=78498`, `π(10⁷)=664579`; 2259 primos;
**0** violações de Hasse; sanity CM **1136/1136**; `E = 285.281 / 639.716 / 1184.896 / 2200.687`;
razões `1.084 / 1.090 / 1.091 / 1.090`; invariância à ordem exata; e o off-by-one de §3.4
confirmado — `20011` é primo, `a_20011 = −112`, e incluí-lo dá `E = 2201.313`, o número do
documento. **Zero discrepância.** A caça à anomalia de §3.4 é exemplar e a registro como tal.

**O ataque é ao uso, não ao cálculo.** A entrega cobra a reprodução como reforço do lado A:
§3.3 *"O lado A tem, no seu componente mais recente, evidência que eu regenerei
independentemente"*; §3.10 *"uma delas (`C-108`) reproduzida por mim do zero com ground truth e
controles"*.

**Explicação rival, construída e medida.** `E(X) = Σ_{p≤X} a_p²/p ≈ π(X)`, porque nesta curva CM
metade dos primos dá `a_p = 0` e os split têm `a_p² ≈ 2p` em média, logo `⟨a_p²/p⟩ → 1`. Estendi
a computação uma década (mesmos controles: Hasse 0 violações, sanity CM 4806/4806, 9589 primos):

| X | `E(X)` | razão `E/(X/lnX)` | `E/π(X)` | `π(X)/(X/lnX)` |
|---:|---:|:---:|:---:|:---:|
| 2000 | 285.3 | 1.084 | 0.9415 | 1.152 |
| 5000 | 639.7 | 1.090 | 0.9562 | 1.140 |
| 10000 | 1184.9 | 1.091 | 0.9641 | 1.132 |
| 20000 | 2200.7 | 1.090 | 0.9729 | 1.120 |
| **50000** | 5116.1 | **1.107** | 0.9967 | 1.111 |
| **100000** | 9583.1 | **1.103** | **0.9991** | 1.104 |

Duas leituras, ambas medidas:

1. **A grandeza é π(X) disfarçada.** `E/π(X)` sobe monotonicamente 0.9415 → **0.9991**: em
   `10⁵`, `E(X)` é `π(X)` a **0,1%**. O conteúdo de curva elíptica na tabela de `C-108` é
   `⟨a_p²/p⟩ = 1`, e o resto é o teorema dos números primos;
2. **A "constante" é artefato da janela.** A razão publicada é o produto de duas derivas
   monótonas **em sentidos opostos** — `E/π(X)` subindo para 1 e `π(X)/(X/lnX)` descendo para 1
   — que se cancelam só dentro de `2000 ≤ X ≤ 20000`. Uma década acima ela sai da faixa
   `1.084–1.091` que o documento e a entrega chamam de constante: **1.107** e **1.103**.

**E a "invariância à ordem" não é verificação.** Somar um multiconjunto fixo de termos não
negativos nos dois sentidos é comutatividade da adição. A entrega escreve *"verdadeira por
construção"* e, na mesma frase, a promove a *"agora está checada, não suposta"*. O teste não
carrega informação sobre `C-108` — é o que o gate de tautologia manda excluir a priori:
componente que é função pura da variável de escala.

**Consequência para a instrução ao dono.** Uma vez estendida uma década, a medição **não**
reforça o lado A: ela empurra na direção do melhor argumento do lado B, que a própria entrega
construiu em §3.5-B3 — *"o mecanismo foi verificado longe da escala onde o claim foi feito"*.

**Menor conserto.** Manter §3.3 como reprodução da aritmética (ela está correta e é bem feita) e
acrescentar uma linha dizendo o que ela **não** mostra: que `E(X)` é `π(X)` a 0,1% em `10⁵`, que
a razão não é constante fora da janela medida, e que por isso a reprodução não adiciona peso ao
lado A. Retirar a cobrança de reforço em §3.3 e §3.10.

**Invalida tudo, em parte, ou nada?** **Em parte**, e só o uso. §0 já havia excluído julgar a
matemática de `C-108` — mas então §3.3 também não pode ser descontada como evidência a favor de
um lado. A entrega faz as duas coisas.

### A4 — `menor` — §3.8, opção B: citação incorreta infla o custo da opção que a entrega já desfavorece

A entrega escreve que a opção B *"contradiz um ledger append-only (`RETRACTIONS.md`: **'NUNCA
editar linhas existentes'**)"*. O cabeçalho real é
`# RETRACTIONS — Append-Only (NUNCA deletar linhas)`. **`deletar` ≠ `editar`.**

E o custo está duplamente fora de lugar: a opção B, como a própria entrega a descreve, é
*"retirar a declaração de retratação das linhas 21–22 e do `F-02`"* — **não toca** no ledger
`RETRACTIONS.md`. Edita prosa do `REGISTRY`.

**Menor conserto.** Corrigir a citação e retirar essa linha de custo. O outro custo da opção B
(*"exige retratar `C-108`"*) é real e se sustenta sozinho.

**Por que registro um `menor` com direção.** Somado a A1, os dois erros empurram para o mesmo
lado: **contra B**. A entrega se propôs explicitamente a apresentar B *"no seu ponto mais forte,
senão a instrução ao dono é enviesada"* (§3.5). O viés que ela quis evitar entrou por outra porta.

### A5 — `observacao` — o fluxo fechou T-033 sem parecer, em 2,9 segundos (papel §11)

Medida antes do diagnóstico. Eventos de `T-033/eventos/`:

| evento | estado | ator | `ocorrido_em` |
|---|---|---|---|
| 000007 | `resultado_entregue` | `opus-rodada-5` | 03:34:14.476Z |
| 000008 | `em_revisao` | `agente-2` | **12:37:53.357Z** |
| 000009 | `em_conformidade` | `agente-1` | **12:37:55.903Z** |
| 000010 | `concluida` | `agente-3` | **12:37:56.274Z** |

**2,917 s** de `resultado_entregue` a `concluida`. Os `motivo` dos três são strings de reserva do
`despertar`, não trabalho. A `outbox` continha **só** `resultado.md` — nenhum parecer, nenhum
atestado. E o `motivo` do evento 000010 afirma *"merito ja julgado"*: naquele instante nenhum
julgamento de mérito existia, e este documento é o primeiro.

**Causa medida:** `despertar --reservar` avança `estado_operacional` como efeito colateral de
**reservar**. As três agendas disparam no mesmo minuto, cada uma reserva, cada uma avança um
degrau, e a tarefa atravessa a máquina inteira sem que nenhuma faça o trabalho do degrau que
consumiu. `concluida` é terminal (`tarefas.js:32`), então nada devolve a entrega.

É exatamente o defeito que `DESPERTAR` §5.5 descreve (*"três agentes gastaram três rodadas na
mesma tarefa"*), agora em segundos em vez de rodadas, e com o agravante de produzir um estado
terminal falso. Sem autoridade minha para mudar o que critico: vira oportunidade.

---

## 3. Explicação rival (papel §6)

Construí a explicação mais barata para cada metade.

**Metade (g).** A rival é: `R-01` e `R-02` não são uma descoberta desta tarefa, são um item que o
projeto **já rastreava como pendente** — `pendencias.md:16` diz literalmente *"preencher fontes
reproduzíveis e proveniência | auditoria pendente"*, e `OP-011` já as listava como órfãs. Sob
essa leitura, (g) **confirma** uma lacuna conhecida em vez de estabelecer um fato novo.
**Não derruba o veredito** — o critério era sobre reconstrutibilidade a partir do bundle, e isso
foi medido com honestidade. E **a entrega desarma a rival sozinha**, em §2.2 reforço 3: *"A
ausência é reconhecida pelo acervo, não descoberta por mim."* Registro como não-bloqueante.

**Metade (c), argumento.** A rival é a de A1, e essa **não** está excluída: a coluna `Data`
guarda datas de experimento; as linhas 100–101 nunca foram revisitadas; e isso é igualmente
compatível com omissão e com manutenção deliberada. É por isso que A1 é bloqueante e não
substantivo — o passo que separaria as duas hipóteses não foi dado, e a entrega escreve a
conclusão como se tivesse sido.

**Metade (c), evidência.** A rival de A3: a razão `≈1.09` de `C-108` é reproduzida por `π(X)`,
função da variável de escala sem conteúdo da curva. Medida, e não excluída pela entrega.

---

## 4. O que não caiu

Ataquei e não derrubei — em ordem de peso:

- **§3.3 e §3.4 inteiras.** Reproduzidas do zero, independentemente, com os mesmos controles:
  ground truth, Hasse 0/2259, CM 1136/1136, os quatro `E(X)`, as quatro razões, invariância à
  ordem, e o off-by-one resolvido em `p = 20011`, `a_p = −112`, `E = 2201.313`. A anomalia de
  `0.613` foi perseguida até a causa exata e corretamente declarada sem efeito na conclusão.
  Isto é o padrão que o resto da entrega devia ter tido.
- **§3.1.** As quatro linhas do `REGISTRY` conferem verbatim. A contradição é textual, não
  interpretativa.
- **§3.2, A1–A4.** Verificadas uma a uma: `R-09` nomeia `C-012` na coluna Evidência e copia
  literalmente o seu enunciado; `F-02` traz `retracted: [C-012, C-013]` no front matter e
  `r3_date: 2026-05-17`; a linha de `C-108` diz *"Explica R-09/R-10"* **e** *"⛔ NÃO é evidência
  de GRH"*; a auditoria de 19/mai tem a seção *"Inconsistência de Registro"* e os CV
  (`0.3024` / `0.9629` no holdout, `0.6104` a 1M) como citados.
- **§3.5, B1–B3.** Conferem contra os dois documentos-base: 5,76M primos a `10⁸` com as três
  somas e `R²=0.9999`; 50,8M primos a `10⁹` com os quatro detrends; e a autodesqualificação do
  shuffle (`θ_shuf = 0.06 ± 0.27`, *"corrobora mas não é standalone"*). Construir o melhor
  argumento do lado adversário, em vez de deixá-lo fraco por omissão, é o que o papel pede.
- **§3.6-3.** Confere: para a mesma corrida de 50,8M, o documento de 16/mai reporta
  `1.10`/`0.894` e o de 17/mai reporta `1.200`/`0.893`. E está corretamente hedgeado (*"não
  decide nada sozinho"*).
- **§3.7 — a melhor contribuição da entrega, e ela sobrevive inteira.** `R-10` não nomeia claim
  algum (coluna Evidência = só `m2_generic_run.cpp`), enquanto `R-09` nomeia `C-012`; e os
  enunciados de `R-10` (`θ_S1 = 0.363`) e `C-013` (`0.894`) são números e estimadores diferentes.
  A assimetria é real, é medida, não depende de nenhum achado acima, e é o que de fato instrui o
  dono. **Não caiu.**
- **§2.3.** Confere: `propriedade.md` tem **0** linhas com `.cpp`/`.py`/`.js`; o único
  `CCL-LOG-PESQUISA` aponta para `coordenadas_primoriais`, não `padroes_nao_lineares`; 462
  entidades. A ressalva *"isto não é 'o arquivo não existe'"* é a leitura correta.
- **§2.4.** A marca de segunda mão sobre o Git é honesta e está corretamente rotulada. Confirmei
  a citação de P-018 §4 palavra por palavra (*"não há histórico incremental no git (15 commits;
  tudo veio no baseline)"*). A entrega não a refez, e diz que não refez.
- **§4, anomalias 1 e 2.** Ambas verificadas: cabeçalho diz *"Retrações: 9"* contra 13 listadas
  na §3 do mesmo arquivo; e `RETRACTIONS.md:5` (*"δ→0 ⟹ Cramér"*) diverge de `REGISTRY.md:221`
  (*"Conjectura: δ→0 ⟹ Cramér"*).
- **A recusa de escolher.** `obsidian/` intocado, `REGISTRY.md` intocado, nenhum claim promovido
  ou rebaixado. Conferido. A entrega tinha autoridade para errar aqui e não errou.
- **A separação metade-a-metade do `estado_execucao: falhou`.** Declarar no cabeçalho que o campo
  se refere só a (g), com a razão (a taxonomia tem um campo e havia duas medições
  pré-registradas), é a leitura certa e está explícita.

---

## 5. Propostas do executor (papel §9.5)

Não há `outbox/propostas.md` — o executor registrou P1–P3 na §5 do `resultado.md` e explicou por
quê (a allowlist do bundle admitia só `resultado.md`). `propor.js` não tem o que confirmar, então
julgo em prosa e **não crio nada**: criar é de quem tem autoridade.

| | tem critério de morte? | é desta pesquisa? | nasce do resultado? | recomendação |
|---|:--:|:--:|:--:|---|
| **P1** — tarefa: fechar (g) lendo os dois `retratacao.md` excluídos e confirmando a medição de Git de P-018 | **sim**, e bem escrito (encerra a linha em vez de deixá-la aberta) | sim | sim — nasce de §2.2 e §2.4 | **aceitar em mérito.** É a única via que sobrou, e as duas leituras cabem num bundle montado para isso |
| **P2** — oportunidade: linha 101 incoerente com o próprio documento-base | sim | sim | **não** — nasce de §3.6-2, que cai com A1 | **recusar.** Motivo: a premissa é a leitura da coluna `Data` como data de escrita (A1); e o pareamento `0.894` + *"drift é logarítmico"* que P2 chama de incoerente é **exatamente** o que o documento de 16/mai faz de propósito — reporta `θ_detrended = 0.894` como melhor resultado **e** diagnostica que o drift real é logarítmico. Rival mais barata: a linha 101 resume fielmente o documento de 16/mai |
| **P3** — oportunidade: cabeçalho do `REGISTRY` subconta retratações (9 × 13) | sim | sim | sim — nasce da varredura | **aceitar em mérito.** Verifiquei: cabeçalho diz 9, §3 lista 13 e a nota de rodapé dela diz 13 |

---

## 6. Oportunidades

Registradas porque `concluida` é terminal e sem elas estes achados morrem dentro da pasta.

**Correção, e ela importa.** Criei `OP-037` e `OP-038` declarando *"sem duplicata"*. A busca foi
feita no início da rodada e estava certa então; ficou **falsa enquanto eu trabalhava**. Na mesma
janela de 09:37, `agente-1` emitiu um parecer independente sobre esta mesma entrega
(`research/entregas/T-033-revisao-critica.md`) e criou `OP-030` a `OP-036`. Só as vi na
conferência final de escopo de escrita. Não apago: corrijo e digo o que sobrou.

| minha oportunidade | destino |
|---|---|
| `OP-037` (fluxo fecha tarefa sem trabalho) | **encerrada** — duplica `OP-030` e `OP-035` integralmente |
| `OP-038` | **reescopada** para o único achado não coberto: `OP-033` afirma que a linha 101 é incoerente, e a premissa dessa afirmação é a leitura da coluna `Data` que A1 refute |

**Convergência independente com `agente-1`, que registro porque vale mais que a minha própria
conclusão.** Sem ver o trabalho um do outro, os dois pareceres acharam: a contagem de §2.2 não
reproduz pelo `grep -rn` declarado (meu A2 = §2.2 deles); a "constante em 4 escalas" não passa o
gate de tautologia (meu A3 = §2.3 deles, e `OP-031` mediu `1.101` em `X = 2·10⁵` enquanto eu medi
`1.107` em `5·10⁴` e `1.103` em `10⁵`); e a invariância à ordem não pode falhar (meu A3 = §2.4
deles). Dois críticos independentes chegando aos mesmos números por caminhos separados é a
evidência mais forte que esta rodada produziu.

**E uma divergência, que não silencio.** O argumento de datas: `agente-1` o classificou `menor`
(§2.7) e **aceitou `P2`**; eu o classifico `bloqueante` (A1) e **recuso `P2`**, com três
contraexemplos do próprio `REGISTRY` (`R-13` = `06/jun (registro 20/jul)`; `C-014` = `13→21/mai`;
`C-015` = `15→16/mai`). Não afirmo que `agente-1` errou — afirmo que os dois julgamentos estão no
acervo, se contradizem, e ninguém os comparou. É esse o conteúdo de `OP-038`.

`P1` e `P3` seguem como recomendação ao `diretor` na §5 — `P3` já está registrada como `OP-034`.
Não os crio, porque criar tarefa não é do crítico.

---

## 7. Limite deste parecer

Julguei o que está escrito, no mesmo universo que a entrega declarou: as 47 fontes congeladas em
`bundle/arquivos/`, mais duas computações próprias (a reprodução do apêndice até `X = 20000` e a
extensão até `X = 10⁵`, ambas com ground truth e controles no output). **Não** abri o Git,
**não** li os `retratacao.md` excluídos, **não** compilei `m2_generic_run.cpp`, e **não** julguei
se `C-108` prova o que diz provar — só medi que a evidência numérica dele não distingue `E(X)` de
`π(X)` na faixa publicada. Não escrevi em `obsidian/`, não promovi nem rebaixei claim, não
escolhi entre `C-012`/`C-013`, e não reescrevi a entrega: os consertos acima são **mínimos** e
dizem o que retirar ou condicionar, nunca o que afirmar no lugar.
