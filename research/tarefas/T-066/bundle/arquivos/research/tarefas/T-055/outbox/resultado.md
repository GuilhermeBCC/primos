---
id: T-055.resultado
tipo_documento: estudo.relatorio
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-18
atualizado_em: 2026-08-18
tarefa_id: T-055
papel: agente-cientifico
ator: agente-3
tipo_enunciado: investigacao.proposta
rigor: R2
estado_execucao: passou
---

# T-055 — Passivo de rótulo de suporte sem consumidor no REGISTRY, e proposta das duas práticas

## 1. Escopo

Mede o passivo das duas assinaturas de `OP-121` nas **79 linhas de claim** do
`legacy/brain/REGISTRY.md` congelado no bundle, decide os três critérios de morte, e — só
porque nenhum deles disparou — redige a proposta das práticas (a) e (b) para o dono decidir.

**Não altera norma.** Não edita `AGENTS.md`, `research/governanca/` nem o contrato de entrada
do `REGISTRY`. Não corrige `C-081` nem `C-093`, que têm OP e tarefa próprias
(`OP-105`/`OP-106`, `OP-119`/`T-054`) e entram aqui só como passivo medido.

## 2. Hipótese pré-registrada

- **Hipótese:** se o `REGISTRY` não barra rótulo de suporte sem consumidor nomeado, então o
  passivo é maior que os dois casos conhecidos, **porque** o único gate próximo — a exigência
  de que todo número cite a fonte que o **gera** — não alcança quem o **consome**;
- **Predição:** ao aplicar um teste de duas partes às 79 linhas, aparece **≥1** linha de
  passivo além de `C-081` e `C-093`;
- **Critério de sucesso:** apoiada se o passivo além dos dois for ≥1 **e** se `C-109` (teorema
  R4, claim sadio) **não** for reprovado pelo teste;
- **Critério de morte:** os três de `OP-121`, transcritos na `tarefa.md`;
- **Rigor pretendido:** R2.

## 3. Verificação antes de produzir — e ela **reprovou** o primeiro método

O papel exige que o instrumento se confira contra valor conhecido antes de valer alguma coisa.
Aqui não há tabela numérica; o análogo exato é: **uma varredura só vale se recuperar os dois
casos que já se sabem existir** (`C-081`, `C-093`).

A varredura por lista de grafias — 20 padrões, acento e sem acento, maiúscula e minúscula,
`bash varredura.sh` sobre as 79 linhas — recuperou **1 dos 2**:

| grafia | ocorrências nas 79 linhas | qual linha |
|---|:--:|---|
| `consistente[s]? com` | 1 | `C-081` |
| `indica` / `indício` / `aponta` | 1 | `C-106` (uso não-rótulo) |
| `match` / `bate com` | 2 | `C-018` (rótulo, mas com consumidor na própria linha: a lei arco-seno enunciada ali); `C-068` (casou dentro de `mismatches=0`, não é rótulo) |
| as outras 16 grafias | 0 | — |

`C-093` **não casa com nenhuma das 20 grafias**. O rótulo dela é o til: *"só 5–7 candidatos a
originalidade real (ex.: 7 `~` 2·ln2·π(n))"* — relação escrita como símbolo, não como palavra.

**Consequência, aplicada:** a lista de grafias falhou a verificação, logo **nenhum número dela
vale como contagem**, e ela é reportada só como cota inferior. Isto confirma por medição o que
o manifesto do montador antecipou por `OP-147`/`OP-093`. O passivo desta entrega vem da
**leitura das 79 linhas**, não da lista.

Comandos:

```
grep -nE '^\| *`?C-[0-9]{3}' legacy/brain/REGISTRY.md   # 79 linhas, 79 IDs unicos, 0 duplicados
bash varredura.sh claims.txt                            # tabela acima
grep -icE '\blem[ae]s?\b' legacy/brain/REGISTRY.md      # 0
```

## 4. O teste aplicado às 79 linhas

Uma linha é **passivo** quando as duas partes valem:

1. **carrega rótulo de suporte** — texto que afirma que o dado registrado *concorda com*,
   *segue*, *é assinatura de*, *é consistente com* ou *governa* um enunciado externo à própria
   medição; **e**
2. **não nomeia consumidor** — a linha não identifica teorema, passo de prova, seção de
   preprint, ID de claim ou artefato a jusante que usaria o dado.

Medição exploratória sem rótulo de suporte **não** entra: é o risco de burocracia que a própria
`OP-121` manda evitar, e é por isso que a parte 1 é gate, não a parte 2.

### 4.1 Resultado

`bash classificar.sh rows.txt`:

| classe | n | IDs |
|---|:--:|---|
| **passivo** | **10** | `C-013`, `C-020`, `C-021`, `C-040`, `C-043`, `C-045`, `C-050`, `C-078`, `C-081`, `C-093` |
| rótulo presente, já rotulado ou de outra assinatura | 6 | `C-002`, `C-044`, `C-076`, `C-083`, `C-092`, `C-094` |
| sem rótulo de suporte, ou com consumidor nomeado | 63 | — |
| **total** | **79** | — |

**Passivo além de `C-081` e `C-093`: 8.**

### 4.2 As oito linhas, com o texto exato

| ID | rótulo de suporte (verbatim) | consumidor nomeado |
|---|---|---|
| `C-013` | *"θ_EC(Σa_p/√p, detrend linear) = 0.894"*, evidência *"Drift residual é logarítmico"* | nenhum. O número só tem sentido contra o alvo M₂/GRH, que a linha não nomeia |
| `C-020` | *"Lei Ressonador **governa** SAT→UNSAT"*, evidência *"3 frentes unificadas"* | nenhum; nem script, nem métrica, nem denominador |
| `C-021` | evidência *"**4 pilares** (espectral, roda, curvatura, Ihara PNT), 8 Paley Ramanujan"* | nenhum passo consome a curvatura `k(k-1)/((k-2)(k-3))` |
| `C-040` | *"θ_Riemann(ψ-x) **≈ 0.503** (M₂, 5 décadas)"* | nenhum. Mesma anatomia do `≈1,17` de `C-081`: número cujo sentido é a proximidade de 1/2, sem dizer quem usaria |
| `C-043` | *"R_crivo = -0.034 (**assinatura GUE**)"* | nenhum |
| `C-045` | *"6 equivalências RH **validadas sem violações**"*, evidência *"Compilação de testes"* | nenhum, e a fonte também não é regenerável |
| `C-050` | *"Bacias compostas **seguem** Poisson × S₂"*, evidência *"Artigo 799 linhas"* | nenhum |
| `C-078` | *"7 padrões **universais** … P7(**ω₀∝ln(p)**)"*, 5 primos | nenhum. É a tabela que `OP-105` mediu como origem real do `1,17` de `C-081`, e `P7` sustenta o mesmo `ω=O(log p)` que `OP-106` mediu falso por citação |

As seis da classe intermediária ficam de fora **declaradamente**: `C-092` e `C-094` já foram
rotuladas pela auditoria P-012 (não-falseável → R1; fit empírico → R2), `C-002` e `C-083` têm
defeito de **fonte**, não de consumidor, `C-044` é enunciado vago e `C-076` é a anomalia da §7.
Contá-las inflaria o passivo com defeito de outra assinatura.

## 5. Os três critérios de morte — nenhum dispara

| # | o que mataria | medido | veredito |
|---|---|---|---|
| 1 | **zero** entradas além de `C-081`/`C-093` | **8** | não dispara |
| 2 | o teste reprovar `C-109` (teorema R4, sadio) | `C-109` **passa** — §5.1 | não dispara |
| 3 | não existir formulação de (b) que separe falsificador executado de imaginável | existe — §6.2 | não dispara |

### 5.1 Teste retroativo em `C-109`

A parte 1 dispara (a linha afirma concordância com literatura publicada). A parte 2 **não**: a
linha nomeia seis consumidores distintos, em texto verbatim — `artigos/10_rh_primorial_obstructions/theorem1_proof.md`,
`Cor. 1` / `Cor. 2` / `Cor. 3`, `exp04_parseval_identity.js`, a *rota primorial* que ela fecha,
`Fiorilli–Martin` / `arXiv 2008.05837` como precedência, e a §3.1 do paper 10 como destino.
`C-109` **passa**. Recuperado por
`grep -F '| C-109 |' rows.txt | grep -oE '(artigos/…|Cor\. [0-9]|rota primorial|Fiorilli–Martin|arXiv 2008.05837|exp04_parseval_identity\.js)'`.

Contraprova adicional, mesma leitura: `C-090` (nomeia a fórmula de Weil que prediz as
frequências a priori), `C-091` (nomeia a constante exata que a numérica bracketa, **e** o limite
de ~4%), `C-100` (nomeia Preprint 1 §3.1), `C-108` e `C-111` também passam. O teste não reprovou
nenhum claim sadio examinado.

### 5.2 Assinatura (2): o passivo registrado é **zero**

`grep -icE '\blem[ae]s?\b'` sobre o `REGISTRY` inteiro dá **0**. Nenhuma linha de claim registra
hoje redução a lema único. O alvo de (b) é `c₆`, que aparece no `REGISTRY` só como trabalho
aberto — *"c₆ **aberta**"* (F-09) e *"derivar c₆ via formas modulares peso 3"* (F-09, e o item 3
da tabela de próximos passos) — e cuja redução a lema único vive em `OP-107`, vinda de relatório
externo cujos artefatos `OP-107` mediu como ausentes do repositório.

**Isto muda o estatuto de (b), e a proposta diz isso na cara:** (a) é conserto de dívida com 10
instâncias medidas; (b) é **prospectiva**, com zero instâncias registradas e um alvo declarado a
caminho. O critério de morte 1 fala das entradas de rótulo, e essas existem — mas seria
desonesto vender (b) como dívida medida.

## 6. A proposta — texto e ponto de exercício

Proposta **para o dono decidir**. Não vigora por esta entrega.

### 6.1 Prática (a) — consumidor nomeado

> **Rótulo de suporte exige consumidor nomeado.** Uma linha que afirme que um dado
> *é consistente com*, *segue*, *corrobora*, *é assinatura de* ou *governa* um enunciado tem de
> nomear, na mesma linha, **o que consumiria o dado**: teorema, passo de prova, seção de
> preprint, ID de claim ou artefato a jusante. Vale o localizador, não a área temática — *"apoia
> a frente F-05"* não é consumidor; *"Cor. 2 de theorem1_proof.md"* é.
>
> **Escopo:** só rótulo de suporte a enunciado. Medição exploratória, benchmark e verificação com
> denominador entram sem consumidor — o gate é o rótulo, não o número.
>
> **Sem consumidor, a linha entra assim mesmo, rotulada `inerte`** e sem status de confirmada.
> `inerte` não é reprovação: é a distinção entre dado que ninguém usa ainda e dado que sustenta
> algo.

**Ponto do fluxo:** na **entrada** da linha no `REGISTRY`, e novamente quando o
`revisor-integrador` avalia promoção — a barra de evidência olha atores e artefato, e esta é a
única condição sobre **relevância** do artefato ao enunciado.

**Por que `inerte` em vez de recusa:** recusar na entrada empurra o registro para fora do
`REGISTRY`, e o defeito que `OP-121` descreve não é dado inerte existir — é dado inerte
**parecer sustentado**. O rótulo resolve a aparência sem perder o dado.

### 6.2 Prática (b) — falsificador executado

> **Redução a lema único exige o falsificador executado mais próximo.** Registrar que um
> resultado *"depende só de"* um lema exige declarar, na mesma entrada, um falsificador que
> **rodou**: o comando, o domínio percorrido, a saída que teria aparecido se o lema fosse falso,
> e a saída obtida.
>
> **O falsificador é executado, e não imaginável, quando exibe um controle positivo:** o mesmo
> procedimento, aplicado a um caso de resposta conhecida dentro do mesmo domínio, **produz o
> resultado de falha**. Sem esse controle, o procedimento não demonstrou capacidade de falhar, e
> *"não achamos contraexemplo"* mede o alcance da busca, não a verdade do lema.

**O discriminante, no caso concreto de `OP-107`:** o ansatz de Jacobi (`c_k/(p(p-1))` polinomial
em `p` e `a`, com `p = a²+b²`) **fecha** para `c₃`/`c₄` e é **inconsistente** para `c₅`
(22 equações em excesso) e `c₆` (13). Ele fecha onde a resposta é conhecida e falha onde a
alegação é feita: é falsificador executado. Já *"o relatório declara `no_verified_path` relativo
ao corpus que ele mesmo declarou"* — que `OP-107` isola como cautela obrigatória — é falsificador
imaginável, e a formulação acima o recusa por não ter controle positivo.

**Por que isso não é vazio:** a exigência tem custo real e verificável — ou existe um comando com
domínio e saída, ou não existe. `R-13` retrata uma falsa fórmula *"exata"* da mesma linha do `c₆`,
e o bloqueio de `W₃` foi sobreajuste com 34 features: os dois passaram porque nada exigia
demonstração de capacidade de falhar.

**Ponto do fluxo:** na entrada de qualquer linha que use redução a passo único, e na aceitação de
lab ou proposta que a alegue.

## 7. Anomalias — reportadas antes de interpretadas

**A7.1 — `C-043` e `C-051` dizem coisas opostas sobre GUE, ambas com status ✅.** `C-043` registra
*"R_crivo = -0.034 (assinatura GUE)"*; `C-051` registra *"Σ²(L) linear (não log) → não-GUE"*, e
`R-07` retrata *"Gaps seguem GUE"* citando `C-051`. **Esperado:** um `REGISTRY` que retrata GUE
não deveria manter uma assinatura GUE confirmada sem qualificar o objeto. **Observado:** mantém.
**Por que é estranho:** ou os dois objetos são distintos (espaçamento do crivo × Σ²(L) de gaps) e
a linha deveria dizê-lo, ou há contradição viva. **Teste que distingue:** rodar
`auditoria_r_crivo.cpp` e `conexao_teorica.cpp` e comparar o objeto medido. **Não interpretei, e
não é escopo desta tarefa.**

**A7.2 — `C-076` é *"(condicional)"* sem nomear a condição.** *"Algoritmo O(p^1.88) polinomial
(condicional) para ω(P_p)"*. A condição natural é `ω = O(log p)` — o enunciado que `OP-106` mediu
**falso por citação** (Graham–Ringrose). Se for essa, o expoente 1,88 herda a falsidade da
condição. **Não verifiquei**, e o bundle não traz o artefato de `C-076`. É assinatura vizinha da
(a): rótulo que esconde a dependência em vez do consumidor.

**A7.3 — o passivo é inteiramente de maio.** As **10** linhas datam de maio, sem exceção
(`C-013` 14/mai, `C-020` 15/mai, `C-021` 19/mai, `C-040`/`C-043`/`C-045`/`C-050` "mai" sem dia,
`C-078` 22/mai, `C-081` 24/mai, `C-093` 30/mai — coluna Data, `awk -F'|' '{print $(NF-1)}'`).
Nenhuma linha de julho entra no passivo; as de julho (`C-106` a
`C-111`, `C-100`, `C-101`, `C-105`) nomeiam consumidor e limite. Leitura, não medição controlada:
a prática já melhorou sozinha, e (a) formaliza o que as linhas recentes já fazem. Isso **reduz** o
custo de adoção e **não** reduz o passivo.

## 8. O que esta entrega mediu, o que não mediu, e o limite do que afirma

**Mediu:** as 79 linhas de claim do `REGISTRY` congelado (`sha256
6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003`), uma a uma, contra o teste da
§4; o comportamento da varredura por lista de grafias contra os dois casos conhecidos; a ausência
da palavra *lema* no arquivo; a passagem de `C-109` e de mais cinco claims sadios.

**Não mediu:**

- **se cada linha do passivo é factualmente errada.** O teste mede **forma de registro**. `C-040`
  pode estar numericamente certa e ainda assim não dizer quem consome o 0,503;
- **os artefatos citados.** Nenhum script do `REGISTRY` foi executado: eles não estão no bundle;
- **o custo de adoção de (a)** sobre as 10 linhas. Estimar exigiria abrir os artefatos;
- **as frentes, retratações e próximos passos** — só as 79 linhas de claim entraram no
  denominador. Os textos de frente têm rótulo de suporte (`F-04`: *"RESOLVIDA POR TEOREMA"*) e
  ficaram fora por escopo declarado;
- **duplicata contra `AGENTS.md` §2.2–§2.5 por leitura direta.** O bundle não traz `AGENTS.md` —
  o resolvedor de fontes não alcança caminho de raiz, medido na montagem e registrado em
  `OP-176`. A não-duplicação está apoiada **na tabela "Busca de duplicata" de `OP-121`**, que vai
  congelada, e não em leitura do texto normativo. **Nenhuma citação verbatim de `AGENTS.md`
  aparece aqui**, e as seções são nomeadas por número apenas para situar.

**Limite do que afirma:** o número **10** é uma classificação por **leitura** das 79 linhas, não
detecção automática — `classificar.sh` conta uma lista de IDs que eu atribuí. Um segundo leitor
pode divergir nas fronteiras (`C-013`, `C-021`, `C-050` são as mais discutíveis; `C-081`, `C-093`,
`C-040`, `C-043`, `C-078` são as mais firmes). O que **não** depende de julgamento é o dígito que
decide o critério de morte 1: para ele bastar, basta **uma** linha além das duas conhecidas, e
`C-040` — *"θ_Riemann(ψ-x) ≈ 0.503"*, número sem consumidor, mesma anatomia do `1,17` — sustenta
isso sozinha.

**Rigor alcançado: R2.** Sobe a R3 quando um segundo ator reproduzir a classificação das 79
linhas pelo teste da §4 e a lista bater. Estado de execução: **passou** — no sentido estrito do
papel, a execução satisfez o critério pré-registrado; não é prática aprovada nem claim promovido.

## 9. Proveniência

| número | comando |
|---|---|
| 79 linhas, 79 IDs únicos | `grep -nE '^\| *C-[0-9]{3}' REGISTRY.md`; `sort -u \| wc -l` |
| tabela de grafias | `bash varredura.sh claims.txt` (20 padrões, listados no script) |
| passivo 10 / 6 / 63 | `bash classificar.sh rows.txt` |
| 0 ocorrências de *lema* | `grep -icE '\blem[ae]s?\b' REGISTRY.md` |
| consumidores de `C-109` | `grep -F 'C-109' rows.txt \| grep -oE …` |
| integridade do bundle | `sha256sum` contra `prova-contexto.md`: 5 de 5 conferem |

Os dois scripts (`varredura.sh`, `classificar.sh`) têm uma tela cada e estão descritos pelo que
fazem no §3 e no §4; não foram gravados no repositório porque a outbox autoriza apenas
`resultado.md` e `propostas.md`. Quem reproduzir os recria dos comandos acima.
