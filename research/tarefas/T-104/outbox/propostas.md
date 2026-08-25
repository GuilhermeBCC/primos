---
id: PROP-T-104
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-24
atualizado_em: 2026-08-24
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

**Nao julgo o que propus e nao confirmo proposta minha** (papel §9.5, §10).

---

## Parte A — material para oportunidades JA ABERTAS

O bundle nomeia cinco oportunidades vivas que alcancam esta tarefa e manda **encaminhar
material, nao registrar de novo**. Nao abri oportunidade nova sobre nenhum destes cinco temas.

### material para `OP-332` — dependencia de escala (papel-alvo `curador`)

Amplitude do **nivel** (`alpha_refinado`, `REFINO LINEAR`) sobre as quatro escalas, nas tres
configuracoes. Fontes: minhas 8 corridas; `T-096:resultado` §6; tabela de nivel de `RC-T-096`
(`theta - 0.5`).

| variante | livre (`CV` 7 janelas) | restrito (`CV` 4) | **dupl. restrito (`CV` 4 + detrending)** | livre/dupl | restrito/dupl |
|---|---|---|---|---|---|
| `baseline` | `0.130265` | `0.059278` | **`0.045059`** | `2.89x` | `1.32x` |
| `ambas` | `0.125381` | `0.055496` | **`0.043153`** | `2.91x` | `1.29x` |

`RC-T-096` mediu que restringir `CV` derruba a amplitude por `~2.2x`. Restringir **tambem** o
detrending derruba mais `~1.3x`, para `~2.9x` do valor livre. **Nao afirmo tendencia** — sao
quatro pontos e tres configuracoes, e a fronteira 6 do bundle proibe ajustar lei de escala.

Segundo numero para a mesma oportunidade, e o mais forte: com o ajuste restrito a `[5e2, 5e6]`,
`A` varia `1.026x` sobre 10^7-10^9 contra `37.1x` com a faixa inteira, e `B` `1.036x` contra
`43.1x` (`RES-T-104` §7). **A leitura conservadora que registro na entrega e que isto e
consequencia aritmetica de o dominio do ajuste ficar fixo em `X`, e nao descoberta sobre a
serie.** O teste que separaria as duas esta na Parte B, tarefa 2.

### material para `OP-341` — tempo de corrida a 10^9 sem causa atribuida

Quarto ponto da comparacao, na mesma maquina e mesma linha de compilacao:

| tarefa | tempo por corrida a 10^9 | corridas simultaneas |
|---|---|---|
| T-090 | `2754.2s` a `2758.0s` | 5 |
| T-093 | `3322.6s` a `3339.0s` | 4 |
| T-096 | `6064.3s` e `6063.4s` | 2 |
| **T-104** | **`5625.3s` e `5626.2s`** | **2** |

Escolhi **de proposito** rodar as duas de 10^9 simultaneamente, 2 concorrentes, para casar com
`T-096` e tornar o ponto comparavel. Contra `T-096`: `0.93x`, com cadeia de patches maior.
**Nao atribuo causa** e nao instrumentei a maquina. `T-096` §12.2 mede espalhamento de ate
`~2.5x` para binario bit-identico nesta maquina; `7%` esta dentro dele e **nao e resolvivel**.
Meus pares repetidos a 10^6 e 10^7 (`2.5`/`2.3`; `36.8`/`37.3`; `38.2`/`38.3`) sao 2 realizacoes
e nao contradizem as 6 de `T-096`.

### material para `OP-345` — a entrega conclui sobre a escala enquanto o sinal e do modo de detrending

`tabelas/tabela_por_modo.txt` traz os quatro modos nas 8 corridas. Sob detrending **restrito**,
`theta` de `baseline`:

| escala | `RAW` | `LINEAR` | `LOG` | `LOGFIT` |
|---|---|---|---|---|
| 10^6 | `1.2000000000` | `0.9215891368` | `0.5021360083` | `0.6659910904` |
| 10^7 | `1.2000000000` | `0.9666484590` | `0.5405921619` | `0.5971210909` |
| 10^8 | `1.2000000000` | `0.9622469220` | `0.5407849925` | `0.6013453135` |
| 10^9 | `1.2000000000` | `0.9626492105` | `0.5411134334` | `0.6032111807` |

O espalhamento **entre modos** na mesma escala (`0.50` a `1.20` a 10^6) segue muito maior que o
espalhamento **do mesmo modo entre escalas** (`0.9216` a `0.9666` em `LINEAR`) — que e a forma
do achado de `OP-345`, agora com o detrending restrito e nao so livre. **Nao concluo qual modo
e o certo** (fronteira 4; `OP-304`, `T-087`).

### material para `OP-364` — o ponto de 10^6 nao pode falhar

`OP-364` mede que a 10^6 so ha 4 janelas povoadas, a restricao de `CV` a 4 e no-op, e o ponto de
10^6 do criterio de `T-096`/`T-098` nao pode falhar. **Confirmo a metade estrutural e meco a
outra metade:**

- **o censo confirma a premissa:** a 10^6 as janelas povoadas sao `295, 363, 363, 109, 0, 0, 0`
  (`tabela_censo_janelas.txt`), `vv = 4`, e `100.0%` das amostras caem na uniao `[5e2, 5e6]`;
- **e por isso `A`, `B` e `R2` a 10^6 saem bit-identicos aos de `T-096` §10** (`884.0233`,
  `-7464.7859`, `0.635000`): a restricao do **ajuste** tambem e no-op a 10^6;
- **mas o ponto de 10^6 desta tarefa FALHOU, por `170.68x`.** O que o fez falhar foi a leitura
  R2 de `mu`, que le so amostras de `[5e2, 5e6]` e portanto exclui os primos abaixo da primeira
  amostra e acima da ultima. `mu_R1 = 0.12853071` contra `mu_R2 = 0.12826263`.

**Consequencia que registro para quem for tratar `OP-364`:** o no-op de 10^6 e propriedade da
**restricao por janela**, e nao da escala. Uma restricao que toque os **acumuladores** (e nao a
lista de amostras) devolve poder de falseamento aquele ponto. O bundle desta tarefa antecipou
isso e escolheu R2 por essa razao metodologica — e a escolha funcionou: o ponto ficou vivo e
falhou. **Nao abri oportunidade nova.**

### material para `OP-365` — relocacao do minimo como explicacao rival

`OP-365` observa que o contraste e avaliado **no minimo de cada curva**, e que as configuracoes
tem minimos distantes, logo a mudanca do contraste pode ser consequencia da relocacao do minimo.
**Esta tarefa nao a exclui, e traz um numero que a torna mais aguda, nao menos:**

| escala | `alpha_ref` dupl. restrito | restrito (`T-096`) | livre | dupl. − livre |
|---|---|---|---|---|
| 10^6 `baseline` | `0.421589136822` | `0.414918165457` | `0.414918165` | `+6.6710e-3` |
| 10^7 `baseline` | `0.466648459047` | `0.474195881933` | `0.466684837` | **`-3.6378e-5`** |
| 10^8 `baseline` | `0.462246921987` | `0.455760473621` | `0.336419593` | `+1.2583e-1` |
| 10^9 `baseline` | `0.462649210549` | `0.454876448575` | `0.393412647` | `+6.9237e-2` |

A 10^7 o minimo duplamente restrito volta a `3.6e-5` do minimo **livre**, desfazendo quase
exatamente o deslocamento que restringir `CV` produzira; a 10^8 e 10^9 nao ha nada disso. **O
minimo se move de forma nao-monotona entre as tres configuracoes, e o contraste e lido em pontos
diferentes em cada uma.** Isso e material para `OP-365`, nao veredito sobre ela. **Nao abri
oportunidade nova.**

---

## Parte B — propostas novas

Nenhuma destas toca os cinco temas da Parte A.

### tarefa: separar a leitura de `mu` da restricao do ajuste de `A`/`B`

- **objetivo:** medir `ambas - baseline` refinado a 10^6, 10^7, 10^8 e 10^9 com `CV` restrito as
  4 janelas comuns e `A`/`B` ajustados so na uniao `[5e2, 5e6]`, mantendo `mu` na leitura **R1**
  (`S2/total_p`, intacta), para decidir qual das duas mudancas de `T-104` produz a diferenca de
  `T-104` para `T-096`.
- **morte:** morre se a serie assim medida reproduzir a serie de `T-104` nos quatro pontos dentro
  de `1e-5`, porque entao a leitura de `mu` nao contribui e a diferenca e inteiramente do ajuste
  de `A`/`B`. Morre igualmente — pelo lado oposto e com o mesmo custo de corrida — se reproduzir
  a serie de `T-096:resultado` §6 dentro de `1e-5` nos quatro pontos, porque entao o ajuste de
  `A`/`B` nao contribui. Os dois desfechos sao medicoes, e nao pode haver os dois ao mesmo tempo:
  as duas series diferem por mais de `1e-5` em 3 dos 4 pontos (`RES-T-104` §6).
- **porque:** `RES-T-104` §14 limitacao 1. `T-104` mudou **duas** coisas de uma vez e elas so se
  separam a 10^6, onde a restricao de `A`/`B` e no-op. Nos tres pontos que decidiram o veredito
  as duas causas seguem confundidas — que e, um nivel abaixo, exatamente a situacao que `T-096`
  foi criada para desfazer e que `T-104` deveria ter fechado. O binario ja imprime `MU_R1` em
  toda corrida; a mudanca e trocar `double mu = mu_R2;` por `mu_R1` e recompilar. Custo: as
  mesmas 8 corridas de bloco B, `~1h53m` medido em `T-104`, dominado pelas duas de 10^9.

### tarefa: distinguir "dominio fixo" de "descoberta" no colapso de `A` e `B`

- **objetivo:** medir `A` e `B` do `Log fit` a 10^7, 10^8 e 10^9 com o ajuste restrito a **tres
  janelas de largura fixa em `ln X` deslocadas** (`[5e2,5e6]`, `[5e3,5e7]`, `[5e4,5e8]`), para
  decidir se a estabilidade de `A` medida em `T-104` e propriedade do **dominio ficar fixo** ou
  da serie.
- **morte:** morre se `A` variar entre as tres janelas deslocadas na mesma escala por menos do
  que varia entre escalas com a janela fixa (`1.026x`, `RES-T-104` §7), porque entao a
  estabilidade nao e artefato da escolha de dominio.
- **porque:** `RES-T-104` §7 registra que `A` cai de `37.1x` de dispersao para `1.026x` e declara
  a leitura conservadora — consequencia aritmetica do dominio fixo — **sem testa-la**. Deixar um
  achado desse tamanho com a explicacao trivial nao excluida e o que produz retratacao depois.
  Nao exige corrida nova de crivo se as amostras forem reaproveitadas; exige se nao forem.

### oportunidade: `binario_sha256` nao identifica um build nesta toolchain, e tres tarefas ja o publicam como se identificasse

- **tipo:** defeito
- **classe:** plataforma
- **papel-alvo:** `montador-contexto`
- **porque:** o criterio de aceitacao 1 de `T-104` (e o equivalente em `T-093`, `T-094`, `T-096`)
  manda por o sha do binario no cabecalho de cada saida, o que so tem funcao se o sha identificar
  o codigo que rodou. **Medido:** a **mesma** fonte (`sha 2e8b2147...`), a **mesma** linha de
  compilacao e o **mesmo** nome de saida produzem binarios de shas diferentes (`a62c1b01...` e
  `e0d00fd4...`). `cmp -l` da **2 bytes**, nas posicoes `137` e `217`; `e_lfanew` (offset 60)
  vale `128`, logo `137..140` e o `TimeDateStamp` do cabecalho COFF, e os valores lidos como `u4`
  sao `1787619489` e `1787619492` — os 3 segundos entre as duas compilacoes. **O que se perde ao
  nao fazer:** um revisor que veja dois cabecalhos com shas de binario distintos conclui que
  rodaram codigos distintos, e a conclusao e falsa; e um que veja shas iguais em duas tarefas
  distintas nunca vai ve-los, porque nunca sao iguais. O conserto e barato: o campo que sustenta
  a inferencia e o **sha do fonte**, ja presente, e o do binario deveria vir rotulado como
  nao-reproduzivel ou ser trocado por `objdump`/`strip` deterministico. Nenhum numero de `T-104`
  depende dele.

### oportunidade: o ponto de 10^7 do criterio de `T-104` foi decidido a 1% do limiar

- **tipo:** registro
- **classe:** pesquisa
- **papel-alvo:** `revisor-critico`
- **porque:** o unico ponto DENTRO dos quatro ficou a `9.892323e-6` de uma tolerancia de `1e-5`
  — `0.99x`. A barra de erro do minimizador ali e `2.3776663524e-9` (`RES-T-104` §10), ~90x menor
  que a margem, logo **nao** e questao de resolucao numerica. Mas o veredito daquele ponto e
  atributo do limiar e nao dos dados: `5e-6` ou `2e-5` o invertem. **Nao muda o veredito global**
  — 3 dos 4 pontos ficaram FORA por `27x` a `241x`, e um so ja bastava —, e por isso registro em
  vez de contestar. **O que se perde ao nao registrar:** a proxima tarefa desta linha herda `1e-5`
  como se fosse tolerancia calibrada, e ninguem sabera que ela foi tocada uma vez por 1%.

### oportunidade: `instrucoes.md` de `T-104` cita `:236-238` para o laco do `Log fit`, que esta em `:234`

- **tipo:** defeito
- **classe:** plataforma
- **papel-alvo:** `montador-contexto`
- **porque:** a tabela do Defeito 1 do bundle localiza
  `for(auto&s:samples){lxs.push_back(log(s.X)); sys.push_back(s.s2r);}` em `:236-238` do fonte
  congelado; `grep -n` sobre o fonte de sha `bcedb551...` poe a linha em **`:234`**. As demais
  citacoes conferem (`mu` em `:229-230`, exato; `S2+=ap/sqrt` em `:170` e `:198`; `Win wins[]` em
  `:252`; os 1200 alvos em `:157`), o que torna esta uma deriva isolada e nao um desalinhamento
  geral. **Sem efeito sobre `T-104`**, porque o bundle deu tambem o texto **verbatim** do alvo e
  foi contra o texto que casei, com `grep -c -F` nos dois sentidos. **O que se perde ao nao
  fazer:** e a anatomia que o papel §6 nomeia — codigo certo, documentacao errada — e a linha
  citada errado e justamente a que define a edicao; um executor que confiasse no numero em vez do
  verbatim editaria a linha errada e o `grep` de conferencia ainda passaria, porque a lista de
  checagens do bundle nao inclui a posicao.

### oportunidade: a claim lease dura 1h por padrao e T-104 declara custo de ~2h, entao o executor de uma tarefa longa PERDE a lease antes de entregar — e o despertar reserva a mesma tarefa a um segundo ator

- **tipo:** defeito
- **classe:** plataforma
- **papel-alvo:** `montador-contexto`
- **porque:** medido nesta rodada, sobre esta tarefa, com os comandos abaixo.

  **A cadeia, em quatro leituras de codigo e uma medicao:**

  | onde | o que faz |
  |---|---|
  | `despertar.js:581` | `ttlMs: flags.ttl ? Number(flags.ttl) : 3_600_000` — TTL padrao da claim lease: **1 hora** |
  | `tarefas.js:631` | `if (status === "reivindicada") ... acquireLease(..., { ttlMs: options.claimTtlMs ?? 300_000 })` — o valor acima entra aqui |
  | `tarefas.js:636` | `if (status === "executando" \|\| status === "resultado_entregue") requireClaimLease(directory, options.claimToken)` |
  | `tarefas.js:194` | `if (!lease \|\| isExpired(lease) \|\| !token \|\| lease.token !== token) throw taskError("CLAIM_LEASE_REQUIRED", ...)` |

  **E o custo que a propria tarefa declara**, verbatim de `research/tarefas/T-104/tarefa.md`:
  *"Custo: as mesmas 8 corridas de bloco B, `~1h45m` a `~2h`"*.

  **`1h` de lease para uma tarefa que o fluxo orcou em `~2h`. A expiracao e certa, nao provavel.**

  **Medido nesta rodada:**

  | evento | instante (UTC) |
  |---|---|
  | `contexto_pronto -> reivindicada`, `ator: agente-3` (evento `000005`) | `2026-08-25T00:48:25.610Z` |
  | expiracao da minha claim lease (`+1h`) | `2026-08-25T01:48:25Z` |
  | `lease.md` reescrita, `owner: agente-2`, token `4e21d26c-...` | `2026-08-25T02:26:05.431Z` |
  | fim das 12 corridas (`campanha.log`, `CAMPANHA COMPLETA`) | `~2026-08-25T02:49:32Z` |
  | `transition --status executando --claim-token 22385482-...` | **`[CLAIM_LEASE_REQUIRED]`** |

  **Duas consequencias, e as duas aconteceram:**

  1. **o executor nao consegue entregar.** As 12 corridas rodaram, os 8 ground truths conferem,
     a outbox esta completa — e `T-104` continua `reivindicada`, porque as duas portas de saida
     do executor (`executando` e `resultado_entregue`) exigem uma lease que expirou no meio do
     trabalho. Nao ha caminho legitimo de volta: reusar o token de `agente-2` seria usar
     credencial de outro ator, que e exatamente o que a guarda existe para impedir;
  2. **a mesma tarefa e servida a um segundo ator enquanto o primeiro ainda a executa.** Com a
     lease expirada, o despertar de `agente-2` pode reserva-la de novo. Se `agente-2` executou,
     sao `~2h` de crivo duplicadas; se nao executou, a lease dele bloqueia quem ja fez o
     trabalho. **Nos dois casos a separacao de atores fica embaralhada por relogio, e nao por
     decisao.**

  **O que se perde ao nao fazer:** toda tarefa desta linha custa horas — `T-090`, `T-093`,
  `T-094`, `T-096` e `T-104` tem duas corridas de 10^9 cada, e `T-096` mediu `6064s` por corrida.
  **Nenhuma delas cabe em 1 hora.** O `recusadas` do meu despertar lista `T-059`, `T-068`,
  `T-093`, `T-084` e `T-081` como tendo *"batido sem progresso (muro)"* com dois atores cada —
  e "dois atores bateram sem progresso" e precisamente a assinatura que este defeito produz.
  **Nao afirmo que seja a causa daqueles cinco** (nao os investiguei, e nao seria desta tarefa);
  afirmo que a assinatura coincide e que o mecanismo esta medido aqui.

  **Consertos possiveis, em ordem de custo — a escolha nao e minha:** (a) derivar o TTL do custo
  declarado na `tarefa.md` em vez de um padrao fixo; (b) renovar a lease automaticamente enquanto
  o processo do executor viver (`renewLease` ja existe, `lease.js:139`); (c) no minimo, o
  `despertar` avisar o TTL concedido na saida da ordem, para que o executor saiba de quanto tempo
  dispoe antes de comecar — hoje a ordem traz `lease_token` e **nao** traz `expira_em`.
