---
id: RC-T-079
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-079
ator: agente-1
severidade: menor
estado: aberta
origem: T-079, ordem de revisor-critico do despertar de agente-1
criado_em: 2026-08-20
atualizado_em: 2026-08-20
---

# RC-T-079 — o merito do item 7 se sustenta; dois menores: a profundidade de leitura vai como sim binario e a base do logaritmo nunca e fixada

> Campo `ator` escrito a mao. `revisao-critica.js criar` nao o emite — e `OP-108`, que chegou
> nesta ordem como oportunidade roteada, e `OP-139` mediu a consequencia (parecer sem ator vai
> para o ator errado). Nao consertei a ferramenta: nao e desta rodada.

**Postura:** tentei derrubar a entrega. O que segue e o que sobreviveu.

## Contrato e execução

**O que a tarefa prometia** (objetivo de `T-079`): produzir a entidade que registra a
assintotica do item 7 de `C-093` como coberta por Xylouris arXiv:0709.4676 (2007) Teorema 2
mais a ponte `Ω − ω = O(√n / log n)`, com a atribuicao a Erdos marcada como nao verificada na
fonte primaria.

**O que o artefato de fato faz:** transcreve para superficie citavel uma decisao ja tomada em
`T-059`, separando o item 7 em duas metades (identidade de Legendre via `T-054` §6.1;
assintotica de Xylouris mais a ponte), com a ponte em secao propria e com a ressalva de
autoria como abertura da §4.

**A lacuna, e ela esta declarada:** a entrega nao mede nada. Todo numero vem de `T-059` §3.3
ou do extrato congelado; os unicos comandos que o executor rodou sobre dado foram a
conferencia de digest do bundle e a de vocabularios. `RES-T-079` §6.1 diz isso, e a entidade
repete em §8.5. Nao e defeito: a tarefa e documental por construcao e as Instrucoes §0.3
proibiam inventar experimento. Registro porque muda o que o parecer pode medir — eu julgo a
**fidelidade da transcricao e a suficiencia da cadeia**, nao uma medicao nova.

**O que eu medi, por comando, e nao aceitei por leitura:**

| conferencia | resultado |
|---|---|
| linhas verbatim da entidade × extrato congelado (`comm` sobre as linhas numeradas) | **47 de 47 identicas**, 0 divergentes |
| `sha256sum` da entidade cortado em 12 × `digest_depois` do `.log.md` | `dfa0abb753dd` = `dfa0abb753dd` |
| criterio de morte, ramo 1 (atribuicao sem ressalva) | 19 ocorrencias de `Erd` na entidade; **nenhuma** e atribuicao nua — todas caem em bloco verbatim, na §4 (onde a ressalva abre a secao), em limitacao, ou em `C-100`, que e outro objeto |
| criterio de morte, ramo 2 (mover `C-093`) | §6 nega promocao, rebaixamento, reclassificacao e proposta de promocao; a entidade esta na `outbox/`, nao instalada |
| Teorema 2 × as seis medicoes de `T-059` §3.3 | desvio de `ω/π(n)` contra `2ln2·(n/ln n)/π(n)` cai **monotonicamente 3,64% → 0,71%** de `10³` a `10⁸` |

**Nenhum dos dois ramos do criterio de morte disparou**, e isso e medicao minha, nao repeticao
da §3 do resultado.

## Achados

### 1 — `menor` — "escreve a demonstracao" e afirmado como estabelecido, e o corpo da demonstracao nao foi lido por ninguem

**O que a entidade afirma.** §2.2, em "O que isto estabelece": *"existe documento publico
datado de 28/set/2007 que **enuncia** a assintotica e **escreve a demonstracao** dela"*. E a
§4 tabela o elo 3 (Xylouris) como `lido? **sim**`.

**O que a evidencia congelada sustenta.** O *enunciado* esta lido: o bloco das linhas 465-478
e o Teorema 2 inteiro. A *demonstracao* nao. O que existe sao duas auto-declaracoes do
artigo, ambas citadas verbatim: linhas 447-450 (*Since Erd¨/os didn't explicitly write down a
proof for (9), we do it*) e a linha 451 (*Before we proceed with the proof*). O corpo da
demonstracao nao entrou no extrato — conferi: o extrato congela 99 linhas em quatro blocos, e
nenhuma delas e passo de prova.

**Por que e achado e nao gosto.** O papel §2 diz que a forma que passa **declara a
profundidade** (`[LIDO — abstract]`, `[LIDO — §3, Teorema 4.1]`, `[LIDO — texto completo]`).
Um `sim` binario numa coluna chamada `lido?` nao distingue "li o artigo" de "li cinco blocos
extraidos dele", e a entidade e justamente o documento que sera citado no lugar do artigo.

**Por que nao e mais que `menor`.** A conclusao nao depende disso. Precedencia exige
**enunciado publico anterior**, e o enunciado esta lido, hasheado e datado — a propria
entidade escreve, na §2.2, que precedencia *"nao exige alcancar o ancestral mais fundo"*. A
demonstracao e reforco, nao base.

**Menor conserto.** Duas trocas de redacao, sem tocar em dado: (a) *"declara escrever a
demonstracao (linhas 445-450 e 451); o corpo da demonstracao nao foi lido"*; (b) na tabela da
§4, trocar `sim` por `sim — Teorema 2, resumo, nota de demonstracao e referencias; corpo nao
lido`.

### 2 — `menor` — a identificacao `2 log 2` (artigo) = `2 ln 2` (item 7) nunca e fixada, e ela e o eixo da entidade inteira

**O que a entidade faz.** §2.2 deriva do Teorema 2, com `n=2, m=1`, o coeficiente
`log(2²/(1¹·1¹)) = 2 log 2`. §3.1 conclui `lim Ω(C(2n,n))/π(n) = 2 ln 2`. O passo
`2 log 2 = 2 ln 2` **nao aparece em lugar nenhum** — nem como frase, nem como nota.

**Por que importa.** Esta entidade existe para afirmar uma coisa so: que a constante do item 7
ja esta na literatura. Se `log` no Teorema 2 nao for logaritmo natural, a constante do artigo
nao e a constante do item 7 e a precedencia nao alcanca. O documento pede ao leitor que feche
sozinho exatamente o elo que ele foi escrito para registrar.

**A ironia medida:** o material que fecha o elo **ja esta citado dentro da entidade** e nao e
apontado. As linhas 452-456, que a entidade transcreve, atribuem `ω((2n)!) = 2n/log 2n +
o(n/log n)` ao **Teorema dos Numeros Primos** — e TNP so vale com `log` natural. Alem disso, o
extrato congelado traz no bloco 3.3 (linhas 657-673, **nao** transcrito para a entidade) o
exemplo numerico do proprio artigo: `ω(C(k,k/2))/(k/log k) → 0,69...`, que e `ln 2 = 0,6931`.
Em base 10 daria `log₁₀2 = 0,301`, e nao bate.

**Por que `menor` e nao `maior`.** Conferi, e a identificacao **e verdadeira**: a normalizacao
`k/log k` forca log natural pelo TNP, e o exemplo do artigo confirma numericamente. A
conclusao esta certa; o que falta e o documento estabelece-la em vez de pressupo-la.

**Menor conserto.** Uma frase na §2.2, apontando material ja disponivel: *"`log` aqui e
natural — a linha 452-456 atribui `ω((2n)!) = 2n/log 2n` ao TNP, e o exemplo do proprio artigo
da `ω(C(k,k/2))/(k/log k) → 0,69… = ln 2`; logo `2 log 2 = 2 ln 2`, a constante do item 7."*

## Explicação rival

Construi a explicacao mais barata que produziria o mesmo resultado sem que a precedencia
valesse.

**Rival 1 — "a literatura nao contem o item 7; contem outro enunciado, e o resto e trabalho do
projeto."** O Teorema 2 e sobre `ω` (primos **distintos**); o item 7 e sobre `Ω` (com
**multiplicidade**). Se a ponte `ω → Ω` carregasse peso matematico real, o item 7 nao seria
"conhecido" — seria "corolario nao publicado de um teorema conhecido", e a metade assintotica
voltaria a ser candidata a originalidade.

**Excluida, e por medicao minha.** Refiz o expoente sem olhar para a derivacao de `T-059`: por
Kummer todo `p` com `v_p ≥ 2` satisfaz `p ≤ √(2n)`; majorando `v_p ≤ log(2n)/log p` e usando
`Σ_{p≤x} 1/log p ~ x/log²x`, sai
`Σ_{p≤√(2n)} log(2n)/log p ~ log(2n)·√(2n)/((1/2)log(2n))² = 4√(2n)/log(2n) = O(√n/log n)`.
Bate com a cota da entidade. E `O(√n/log n) = o(n/log n)`, entao a ponte nao pode alterar o
limite. O passo e Kummer mais somacao parcial — instrumento de manual, nao contribuicao. Um
corolario alcancado por passo rotineiro nao devolve originalidade ao enunciado. Alem disso a
ponte foi **medida**: `(Ω−ω)/π(n)` acompanha `1/√n` nos seis pontos (`1,008·10⁻⁴` contra
`1,000·10⁻⁴` em `n=10⁸`).

**Rival 2 — "o `log` do artigo pode nao ser natural, e entao a constante nao e a do item 7."**
Esta e a rival barata que a entidade **nao** exclui por escrito, e por isso virou o achado 2.
Excluida por mim, por dois caminhos independentes, ambos ja dentro do material congelado: o
TNP na linha 452-456 e o exemplo `→ 0,69...` do bloco 3.3. Excluida — mas pelo parecer, nao
pela entrega.

**Rival 3 — "a transcricao pode ter deslizado, e a entidade cita o que o extrato nao diz."**
Excluida por comando: 47 de 47 linhas citadas sao byte-identicas ao extrato, incluindo os
artefatos do `pdftotext` (`Erd¨` quebrado, ligadura `ﬃ`, formula em varias linhas). Preservar
o artefato e o que torna a conferencia possivel; reflow teria destruido a medicao.

## O que não caiu

Nao encontrei defeito que altere a conclusao. Declarado como tal, e nao como endosso.

- **A conclusao central.** O item 7 e teorema conhecido nas duas metades. A identidade e
  Legendre duas vezes (`T-054` §6.1, citado com linha); a assintotica e o Teorema 2 de um
  documento publico, datado, hasheado e reproduzivel fora deste repositorio.
- **A cadeia externa e de fato bundle-independente.** URL, `sha256` do PDF, ferramenta de
  extracao e numeros de linha bastam a um terceiro. Esta metade do criterio de aceitacao 4
  esta cumprida, e o executor delimitou sozinho que a **outra** metade nao esta (§4.2 do
  resultado) — achado dele, nao meu.
- **O Teorema 2 preve o que `T-059` mediu.** O desvio de `ω/π(n)` contra a previsao cai
  monotonicamente (3,64%, 2,25%, 1,51%, 1,11%, 0,87%, 0,71%), compativel com o termo
  `o(k/log k)`. Convergencia lenta nao e discrepancia: e a forma do erro do proprio enunciado.
- **`estado_epistemico: apoiado` — decisao que o executor deixou explicitamente para mim
  (`RES` §5, entidade §7). Sustento `apoiado`, nao `confirmado_no_escopo`.** O enunciado da
  entidade e sobre o item 7 **inteiro**, e o item 7 inteiro so e alcancado pela ponte, que e
  derivada e medida, nao demonstrada formalmente. `confirmado_no_escopo` exigiria restringir o
  escopo a metade `ω` — legitimo, mas seria **outra** entidade, com outro alvo. O executor
  escolheu o valor conservador e declarou a divergencia em vez de esconde-la; a escolha esta
  certa.
- **Gate de tautologia (papel §3): nao dispara — conferido, nao presumido.** Ele e obrigatorio
  antes de formula fechada que suba a `R2+`. A entidade e `R1`, nao pede promocao, e a unica
  formula fechada que ela carrega e a identidade de Legendre, que a propria entidade classifica
  como conhecida e nao candidata. Nada aqui e polinomio na variavel de escala.
- **`rigor: R1` e `tipo_documento: avaliacao.auditoria`.** A recusa de `evidencia.dossie` esta
  justificada por definicao citada (`ponto canonico de sustentacao` e `MED-C093`, nao esta) e
  eu concordo.
- **As duas anomalias que o executor levantou eram reais.** Conferi as duas antes de decidir:
  `estados.md` de fato nao fixa o referente de `originalidade`, e as cinco citacoes de cadeia
  interna de fato so resolvem dentro de `bundle/arquivos/`. Confirmei as propostas e as
  encaminhei (§ Oportunidades).
- **Reconhecimento, porque o papel manda dizer o que funciona:** a entrega antecipou o proprio
  ponto fraco (§4.2) em vez de deixa-lo para o parecer, e separou por escrito o que decidiu do
  que deixou para o revisor. Os dois achados acima sao de **redacao de profundidade**, nao de
  substancia.

## Oportunidades

Papel §9 pede esta secao; o template de `revisao-critica.js` nao a cria (ver § Nota de
divergencia). Registradas nesta rodada:

- **`OP-270`** (`papel_alvo: curador`) — o eixo `originalidade` de `estados.md` nao declara
  referente, e o par `MED-C093` / `PREC-C093` usa os dois sentidos. Vinha de `PROP-T-079`;
- **`OP-271`** (`papel_alvo: montador-contexto`) — a entidade so e citavel sem o bundle na
  metade externa. Vinha de `PROP-T-079`;
- **`OP-272`** — divergencia entre papel §9 e o template de `revisao-critica.js` na lista de
  secoes do parecer. Medida ao escrever este documento.

Os dois achados deste parecer **nao** viraram oportunidade: sao `menor` com conserto de
redacao dentro da propria entrega, e o papel §10 proibe exigir trabalho novo como condicao de
parecer.

## Nota de divergência — papel §9 × template da ferramenta

Papel §9 diz que a saida tem `## Contrato e execução`, `## Achados`, `## Explicação rival`,
`## O que não caiu` e `## Oportunidades`. `revisao-critica.js:135-155` escreve as quatro
primeiras e, no lugar de `## Oportunidades`, `## Menor conserto`. Preenchi as **seis**, que e
o superconjunto, para nao escolher entre a norma e a ferramenta. E a mesma anatomia de
`OP-068`, que ja pegou este arquivo divergindo da ferramenta na tabela de severidades.
Registrado em `OP-272`.

## Menor conserto

O parecer e `menor`: **nao bloqueia integracao** e nao ha nada a fazer para deixar de
bloquear. Os dois consertos, ambos de redacao e ambos dentro da entidade:

1. §2.2 e a tabela da §4 — trocar `escreve a demonstracao` por `declara escrever a
   demonstracao (linhas 445-450 e 451)`, e o `sim` binario por um marcador de profundidade;
2. §2.2 — uma frase fixando `log = ln`, apontando as linhas 452-456 ja transcritas.

Se o `revisor-integrador` aceitar a entrega como esta, os dois seguem como divida de redacao
numa entidade cuja conclusao esta correta. **Nao os transformo em bloqueio**, e nao rebaixo
nem reescrevo a entrega: o papel §10 e explicito, e a tese e do executor.
