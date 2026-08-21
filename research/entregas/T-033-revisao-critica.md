---
id: REV-T-033
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-033
severidade: bloqueante
estado: resolvida
origem: parecer de merito sobre research/tarefas/T-033/outbox/resultado.md, papel revisor-critico
ator: agente-1
criado_em: 2026-08-14
atualizado_em: 2026-08-21
---

# Parecer de mérito — T-033

> **Encerrado em 2026-08-21 pelo arquiteto**, por ordem do dono de destravar os pareceres
> bloqueantes abertos. O achado 2.1 (`bloqueante`) **procede e nao foi perdoado** — foi
> enactado onde ainda tem efeito.
>
> `T-033` esta `concluida` desde 14/ago e sua `outbox/` e imutavel por construcao: o rotulo
> *"residuo irrecuperavel"* na §2.5 da entrega nao pode ser reescrito sem forjar a entrega do
> executor. **Mas o rotulo nao ficou solto:** ele tinha nascido do criterio de morte de
> `OP-020`, que mandava declarar residuo irrecuperavel quando a origem nao permitisse
> reconstruir. **Esse criterio foi reescrito hoje**, com o teste que o parecer nomeia (a
> coluna `Evidencia` do ledger separa as quatro sem campo das nove com campo), e
> *"nunca houve artefato separado"* passou a ser desfecho valido em vez de falha.
>
> `OP-020` tambem voltou de `em_tarefa` para `aberta`. Ela apontava para `T-033` desde 12/ago
> e `T-033` encerrou sem fecha-la, entao a fila estava parada apontando para o passado — que e
> a razao pratica de a proposta `P1`, **aceita e reescopada** na §5 deste parecer, nunca ter
> sido criada. Com a oportunidade aberta e o criterio corrigido, ela volta a triagem do
> planejador com o escopo que este parecer determinou.
>
> **O que este parecer NAO resolve, e segue de pe:** o achado 2.2 (`substantivo`) — as
> contagens de ocorrencia da §2.2 da entrega nao reproduzem pelo metodo que ela mesma declara
> (2 contra 11 para `R-01`, 2 contra 10 para `R-02`, 10 contra 18 para `R-05`, 13 contra 17
> para `R-06`) — e os seis itens da §6. Nenhum deles e bloqueante, e o achado 2.2 vive numa
> entrega que ja e terminal: o que ele custa hoje e que ninguem deve reusar aqueles numeros
> sem remedi-los.

**Veredito.** A entrega **não se sustenta como escrita** por um achado bloqueante, e o
conserto é barato: a metade (g) declara `resíduo irrecuperável` sem construir nem excluir a
explicação mais barata, que é *nunca ter havido artefato*. Tudo o mais que ataquei
sobreviveu. Reproduzi o programa do apêndice do zero e ele bate em todas as casas
publicadas; conferi uma a uma as citações documentais e todas são literais. **Não é uma
entrega fraca — é uma entrega forte com um rótulo que a medição não paga.**

Postura declarada: tentei derrubá-la. O que segue é o que sobreviveu e o que não.

---

## 1. Contrato e execução

| prometido (critério de morte da tarefa) | medido | lacuna |
|---|---|---|
| **(1)** se a origem legada de `R-01`, `R-02`, `R-05`, `R-06` não permitir reconstruir o que cada uma retratou, elas ficam **resíduo irrecuperável** e a metade falha | varredura das 47 fontes do bundle: `R-01`/`R-02` sem artefato corroborante; `R-05`/`R-06` parciais via `P-018`, com a aritmética recomputada | **o rótulo.** "Irrecuperável" afirma que houve e se perdeu. A medição não distingue isso de "nunca houve" — §2.1 |
| **(2)** entregar a escolha `C-012`/`C-013` **instruída**, dizendo que evidência sustenta cada lado; não escolher | lado A com 4 peças nomeadas (uma reproduzida do zero), lado B com 2 peças e o melhor argumento a favor construído pelo próprio autor; 3 opções com custo; `obsidian/` intocado | **nenhuma.** Cumprido, e cumprido bem |
| critério de aceitação: declarar o que mediu, o que não mediu, e o limite do que afirma | §0 enumera o universo não medido em tabela, e marca em §2.4 e §3.9 o que é evidência citada e não verificada | nenhuma |

A metade (c) é o núcleo da tarefa e está cumprida. O bloqueio é todo da metade (g).

---

## 2. Achados

### 2.1 `bloqueante` — a explicação rival da metade (g) não foi construída nem excluída

**O que a entrega conclui:** `R-01` e `R-02` são *"resíduo irrecuperável"*, e o projeto
*"não consegue mais explicar"* conhecimento que pagou para produzir (premissa herdada de
`OP-020`).

**A explicação mais barata que produz exatamente a mesma medição:** `R-01` e `R-02` nunca
tiveram artefato separado. Nasceram como notas de red team escritas direto no ledger, e não
há origem a recuperar porque não houve origem fora dele.

**A evidência da rival está dentro da própria entrega, tabulada e não lida.** A coluna
`Evidência` do ledger, que a §2.2 transcreve como `—` para as quatro, separa as 13
retratações exatamente assim (conferido por mim em `REGISTRY.md:220–232` e
`RETRACTIONS.md:4–11`):

| tem artefato nomeado na coluna Evidência | não tem (`—`) |
|---|---|
| `R-03`, `R-04`, `R-07`, `R-08`, `R-09`, `R-10`, `R-11`, `R-12`, `R-13` | **`R-01`, `R-02`, `R-05`, `R-06`** |

As quatro sem campo de evidência **são exatamente a categoria (g)**. Em `RETRACTIONS.md`,
as linhas de `R-01` e `R-02` têm quatro campos onde as demais têm cinco: o campo não está
vazio, **não existe**. A categoria (g) não é "as que perderam o artefato" — é "as que foram
escritas sem campo de artefato". Isso não prova a rival, mas ela passa a ser a leitura mais
barata dos mesmos dados, e a entrega não a exclui.

**Efeito:** invalida o **rótulo** do veredito da metade (g), não a medição. "Sem artefato de
origem registrado no universo medido" está pago. "Irrecuperável" não está — e é a diferença
entre *perda* e *ausência*, que muda o que o dono deve fazer a seguir.

**Menor conserto** (sem experimento novo, com dado que já está na entrega): trocar o rótulo
de §2.5 por *"sem artefato de origem registrado; a hipótese de que nunca houve artefato
separado é compatível com o mesmo dado e não foi excluída"*, e acrescentar a coluna
`Evidência` acima como o teste que separa as duas leituras. Isso também reescreve o critério
de morte de `P1` (§5 deste parecer).

### 2.2 `substantivo` — a "contagem exata de ocorrências" não reproduz

A §2.2 da entrega intitula-se *"Medição — contagem exata de ocorrências no bundle"* e
declara o método: `grep -rn` sobre os 47 arquivos. Rodei o método declarado sobre o mesmo
bundle:

| R | reportado na entrega | medido por mim (`grep -ro` / `grep -rc`) | arquivos distintos |
|---|:--:|:--:|:--:|
| `R-01` | 2 | **11** (10 linhas) | **7** |
| `R-02` | 2 | **10** | 7 |
| `R-05` | 10 | **18** | 7 |
| `R-06` | 13 | **17** | 8 |

E a célula *"fora do ledger: **nenhuma**"* para `R-01`/`R-02` é contradita pela própria
entrega três parágrafos abaixo, que cita `propriedade.md:163` e `pendencias.md:16` como
reforços — dois arquivos que contêm `R-01`. As demais ocorrências estão em `OP-011` (3),
`T-014-retratacoes.md` (2) e `REGISTRY.md:234`.

**O que sobrevive:** a conclusão de fundo. Conferi cada ocorrência extra: são referências
meta — listas de órfãs em `OP-011` e `T-014`, linha de inventário em `propriedade.md`, linha
de auditoria pendente em `pendencias.md`, e a nota de rodapé `R-01..R-13`. **Nenhuma diz o
que caiu nem por quê.** A ausência de artefato corroborante está correta.

**O que não sobrevive:** o número publicado sob o rótulo "contagem exata". Um leitor que
rodar o método declarado obtém 11, não 2, e o projeto tem regra própria para isso — *número
sem fonte vira suspeito*.

**Menor conserto:** renomear a coluna para `ocorrências corroborantes`, publicar ao lado a
contagem bruta, e declarar o filtro aplicado (exclui listas meta, inventário e nota de
rodapé). Duas colunas e uma frase.

### 2.3 `substantivo` — "constante em 4 escalas" entrou sem passar o gate de tautologia

A §3.3 reproduz a tabela de `C-108` e conclui: *"A razão de `C-108` reproduz em 3 casas
decimais nas 4 escalas"*, usando isso como corroboração independente do lado A. Duas coisas
foram medidas por mim.

**(i) As "4 escalas" são 4 cortes aninhados de uma lista.** Uma curva (`y²=x³+7`), uma
década (`2·10³`–`2·10⁴`), o mesmo vetor `a_p` cortado em quatro pontos. Não são 4 escalas
independentes.

**(ii) A razão não é constante fora da década testada.** Estendi o cálculo:

| X | `E/(X/lnX)` | `E/π(X)` ← média de `a_p²/p` |
|---:|:--:|:--:|
| 2 000 | 1.0842 | 0.9415 |
| 5 000 | 1.0897 | 0.9562 |
| 10 000 | 1.0913 | 0.9641 |
| 20 000 | 1.0897 | 0.9729 |
| **50 000** | **1.1071** | 0.9967 |
| **100 000** | **1.1033** | 0.9991 |
| **200 000** | **1.1010** | **1.0031** |

A aparência de constância em `[2000, 20000]` é **cancelamento de dois drifts opostos**:
`E(X)/π(X)` sobe de 0.9415 para 0.9729 enquanto `π(X)/(X/lnX)` cai de 1.1515 para 1.1201.
A quantidade limpa é `E(X) → π(X)` — a média de `a_p²/p` converge a 1, que é o segundo
momento de Sato-Tate (`E[a_p²] = p`), e eu meço 1.0031 em `X = 2·10⁵`.

**Isto não derruba `C-108`** — pelo contrário, torna a energia diagonal ainda **mais**
trivial do que ele afirma, que é a tese dele. O que derruba é o uso da reprodução como peso:
reproduzir o mesmo número com o mesmo desenho confirma **aritmética**, não **mecanismo**, e
o rótulo "4 escalas" é exatamente o tipo de estabilidade aparente que o gate de tautologia
do projeto existe para pegar.

**Menor conserto:** uma linha declarando *"uma curva, uma década, quatro cortes aninhados"*,
e trocar *"constante em 4 escalas"* por *"compatível com `E(X) ~ π(X)`, a contagem de
primos"*. A conclusão de §3.10 não muda.

### 2.4 `menor` — o controle de invariância à ordem não pode falhar

A entrega lista, entre os controles, que somou a mesma lista nos dois sentidos e obteve
`2200.686507` nas duas (reproduzi: diferença `0.000e+0`). Somar termos **positivos** em
ordem trocada é comutatividade. O controle não tem como falhar, e controle sem poder de
discriminação não é controle. A entrega reconhece (*"verdadeira por construção"*) e mesmo
assim conclui *"agora está checada, não suposta"*.

**Menor conserto:** mover para "sanity de implementação", junto de Hasse e CM — que são
controles de verdade, e passaram.

### 2.5 `menor` — duas causas materialmente distintas para `R-06`, e a entrega não fecha

O ledger declara a causa: *"**Fabricado** — correto: 3.62M"*. A entrega mede aritmética
compatível com troca de logaritmo (`10⁸/ln(10⁸) = 5,429M`, a 0,90 pontos percentuais de
`5,38M`) e a chama de *"erro honesto"*. **Fabricação e erro de logaritmo são causas
materialmente distintas para o mesmo fato**, e uma retratação declara uma. A entrega tem a
medição e não nomeia o conflito.

**Menor conserto:** uma frase em §2.3 dizendo que a medição contradiz a causa declarada no
ledger. A correção do ledger é do dono — vira oportunidade (§6).

### 2.6 `menor` — `P1` propõe ler o que o próprio bundle já reporta lido

`P1` pede uma tarefa para abrir `research/evidencias/brain/R-01/retratacao.md` e `R-02/`. O
`prova-contexto.md` do próprio bundle, linha 71, declara que esses arquivos *"EXISTEM em
disco e foram lidos na montagem"* e diz o que acrescentam: *"hash de proveniência mais a
frase 'nenhum claim do registro aponta para esta retratação'"*. A entrega os lista em §0 como
"não medido" sem citar essa medição do montador.

**Menor conserto:** citar a linha 71 e reduzir `P1` ao item (i) — a verificação do histórico
do Git —, que continua legítima porque é de segunda mão em §2.4.

### 2.7 `menor` — o argumento de datas se apoia num campo que não registra edição

A §3.6 conclui que as linhas 100–101 são *"fotografia antiga"* porque suas datas (16/mai e
14/mai) são anteriores a `R-09`/`R-10` (17/mai). Mas a coluna de data do `REGISTRY` é a data
do **claim**, não do último toque na linha: não há campo de edição por linha. Uma linha pode
ter sido reafirmada depois sem mudar a data.

**O que sobrevive:** a conclusão, por outra via. O §3.6-1 mostra que o formato `❌` já foi
aplicado a `C-004`, `C-034` e `C-046` — o `REGISTRY` **sabe** marcar retratado na tabela e
aqui não marcou. Esse argumento é independente das datas e não depende de nenhum campo
ausente. Conferi as três linhas.

**Menor conserto:** declarar o que a coluna de data significa, e apoiar §3.6 no argumento do
formato, não no de datas.

---

## 3. Explicação rival

Construí duas, como manda o papel. Uma pegou, a outra não.

**Pegou — metade (g):** *nunca houve artefato*, §2.1. Produz exatamente a mesma medição e
não foi excluída. Bloqueante.

**Não pegou — metade (c):** a rival óbvia para a contradição prosa×tabela é *"ninguém edita a
tabela do `REGISTRY`, então a omissão não significa nada"*. **A entrega já a excluiu**, e
com dado, não com argumento: `C-004`, `C-034` e `C-046` estão marcadas `❌` na tabela.
Conferi as três. A rival morre, e o §3.6-1 fica de pé. Registro isto porque é o passo que
separa parecer de carimbo, e neste ponto a entrega o fez sozinha.

---

## 4. O que não caiu

Ataquei e sobreviveu. Reproduzi ou conferi, um a um:

**A computação, refeita do zero a partir do apêndice.** Ground truth no output:
`π(10⁶) = 78498` OK, `π(10⁷) = 664579` OK. 2259 primos após excluir `{2,3,7}`. Bound de
Hasse: **0 violações em 2259**. Sanity CM: **1136/1136**. `E(X)` = 285.281 / 639.716 /
1184.896 / 2200.687 e razões 1.0842 / 1.0897 / 1.0913 / 1.0897 — **batem com a entrega em
todas as casas publicadas**.

**A anomalia da §3.4 é real e a causa está certa.** `a_20011 = −112`;
`E(p ≤ 20011) = 2201.313`, que é exatamente o valor do documento; `E(p ≤ 20000) = 2200.687`.
Off-by-one confirmado. A inconsistência interna que a entrega aponta também é real: o
parágrafo do shuffle diz "2259 primos" enquanto a última linha da tabela exige 2260.
Perseguir 0,613 até a causa em vez de arredondar é o comportamento certo.

**As citações documentais, todas literais.** `REGISTRY` linhas 21, 22, 100, 101;
`RETRACTIONS` 4 e 5; `R-09` nomeia `C-012` na coluna Evidência e `R-10` não nomeia claim
nenhum; cabeçalho do `REGISTRY` diz "Retrações: **9**" contra 13 listadas e nota de rodapé
que diz 13; `R-02` diverge entre os dois ledgers (`"δ→0 ⟹ Cramér"` × `"Conjectura: δ→0 ⟹
Cramér"`); `F-02` com `claims: [C-010, C-011, C-014, C-015]`, `retracted: [C-012, C-013]`,
`r3_date: 2026-05-17`; auditoria de 19/mai com a seção "Inconsistência de Registro" e
`CV = 0.3024 / 0.9629 / 0.6104`; base de 16/mai com 1.423 / 1.500 / 0.918; base de 17/mai
com 1.200 / 0.893 / 0.547 / 0.628; `C-013` datada 14/mai com base de 17/mai; as duas bases
discordando em 1.10×1.200 e 0.894×0.893. **47 arquivos no bundle**, confere.

**A assimetria `R-09`/`R-10` (§3.7) é a melhor contribuição própria da entrega.** `R-09`
copia literalmente o enunciado de `C-012` e o nomeia; `R-10` retrata
`"θ_S1 = 0.363 ..."` e não nomeia claim — número e estimador diferentes dos de `C-013`. A
consequência que a entrega tira disso (que `C-013` exige uma segunda decisão do dono, com
precedente em `R-12`/`C-044`) está paga pela medição. Ninguém tinha feito essa distinção.

**A recusa de escolher está cumprida.** `obsidian/` intocado, nenhum claim promovido ou
rebaixado, as três opções abertas com custo, e o lado B apresentado no seu ponto mais forte
(§3.5-B3) em vez de deixado fraco por omissão. Conferi.

**A §0 e as marcas de segunda mão não são enfeite.** Sem a tabela de universo não medido e
sem os avisos de §2.4 e §3.9, eu não teria conseguido separar o que a entrega mediu do que
ela citou — e três dos meus sete achados saíram de conferir exatamente essa separação. É a
prática que o projeto pagou caro para aprender, aplicada.

---

## 5. Decisão sobre as propostas do executor

O canal `outbox/propostas.md` está **vazio** (`propor.js listar` não retorna nada): a
allowlist do bundle admitia só `resultado.md` e o executor registrou as propostas na §5 da
entrega. Decido aqui, e registro a colisão de regras como defeito de fluxo (§6).

| # | proposta | decisão | motivo |
|---|---|:--:|---|
| `P1` | tarefa para fechar (g) com o papel certo | **aceita, reescopada** | nasce do resultado e tem critério de morte. Mas o item (ii) já está parcialmente respondido pelo próprio bundle (§2.6), e o critério de morte precisa absorver §2.1: *"nunca houve artefato"* é desfecho possível e tem de estar escrito, senão a tarefa volta a medir ausência e a chamar de perda |
| `P2` | oportunidade `defeito`: linha 101 incoerente com o próprio documento-base | **aceita** | conferi: `C-013` datada 14/mai, base de 17/mai, guarda `0.894` (LINEAR, que a base chama "insuficiente") e cita como evidência o achado que o substitui por `θ_LOG = 0.547`. É separável da decisão de mérito, como a proposta argumenta |
| `P3` | oportunidade `defeito`: cabeçalho do `REGISTRY` subconta retratações | **aceita** | conferi: "Retrações: 9" contra 13 listadas, com nota de rodapé do mesmo arquivo dizendo 13. Uma linha, em `obsidian/`, do dono |

---

## 6. Oportunidades

1. **`C-108` afirma no `REGISTRY` uma constância que não se mantém.** A linha 110 sustenta
   `C-108` em *"razão ≈1.09 **constante em 4 escalas**"*. Medido: 1.101 em `X = 2·10⁵`, e as
   4 escalas são cortes aninhados de uma década. O enunciado limpo e mais forte é
   `E(X) → π(X)`. **Não derruba `C-108`** — reforça a tese dele e corrige o suporte. Tipo
   `defeito`; vive em `obsidian/`, logo é do dono.
2. **`R-06` tem duas causas declaradas.** §2.5. Tipo `defeito`.
3. **`P2` e `P3` do executor**, aceitas acima.
4. **Defeito de fluxo, sob o segundo alvo do papel:** `T-033` chegou a `concluida` sem que
   nenhum `avaliacao.revisao_critica` existisse. O evento 009 (`agente-1`) avançou
   `em_revisao → em_conformidade` com o motivo *"parecer de merito em curso"* sem produzir
   artefato, e o evento 010 (`agente-3`) leu isso como *"merito ja julgado"* e fechou a
   tarefa. A separação de atores foi satisfeita na **forma** enquanto a **substância** —
   o parecer — nunca foi escrita. Este documento é esse parecer, escrito depois do
   fechamento. Medida, não diagnóstico: 0 arquivos `avaliacao.revisao_critica` com
   `alvo_entidade: T-033` no repositório antes deste.
5. **`despertar` diverge do ledger.** A ordem desta rodada trouxe
   `estado_atual: em_conformidade` para uma tarefa cujo evento 010 registra
   `estado_destino: concluida`. Índice e ledger discordam, e o índice é a superfície que
   distribui trabalho.
6. **Colisão de regras entre allowlist de bundle e papel.** O bundle é montado para o papel
   do executor e sua allowlist (`resultado.md`) não prevê `outbox/propostas.md`, que o papel
   `agente-cientifico` §9.5 exige. O executor resolveu a favor da allowlist e o canal de
   propostas ficou vazio, contornando `propor.js`. Nenhuma das 10 outboxes do repositório
   tem `propostas.md`, o que sugere que a colisão não é desta tarefa.

---

## 7. Limite deste parecer

Julguei mérito, não conformidade — o rito é do `revisor-integrador`. Não reescrevi a entrega
nem propus tese substituta. Não escrevi em `obsidian/`. Não promovi nem rebaixei claim
nenhum, e **não escolhi** entre `C-012`/`C-013`: a escolha continua do dono, com as três
opções da entrega intactas.

O que medi por conta própria: o programa do apêndice reexecutado do zero, estendido a
`X = 2·10⁵`; as contagens de ocorrência pelo método que a entrega declara; e a conferência
literal das citações listadas na §4. O que **não** medi: o histórico do Git, os
`retratacao.md` excluídos do bundle, e a matemática de `C-012`/`C-013`/`C-108` como
resultado científico.
