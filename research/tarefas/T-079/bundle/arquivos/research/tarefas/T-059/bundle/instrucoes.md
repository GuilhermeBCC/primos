---
id: bundle:dfd8aae3-f2c4-4d6e-9d44-5c7623fa0e63:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
bundle_id: bundle:dfd8aae3-f2c4-4d6e-9d44-5c7623fa0e63
---

# Instrucoes

Proposta pelo executor de T-054, confirmada por agente-3. Motivo declarado: `T-054` fechou o valor (`2ln2`, nao `3/2`) mas nao pode fechar a procedencia — literatura externa e limite 1 declarado da montagem, o papel `agente-cientifico` proibe sair do bundle, e o precedente `OP-106`/`C-081` so virou "teorema conhecido" por citacao nomeada. A identidade do item 7 ja e Legendre [conhecido] (resultado secao 6.1); so a assintotica resta. Termos sugeridos: `Omega(binomial(2n,n))`, `total number of prime factors of central binomial coefficient`, `2 log 2 pi(n)`, e a particao `p in (n/(k+1), 2n/(2k+1)]` como metodo. CRITERIO DE MORTE: a tarefa falha se a varredura terminar sem citacao nomeada E sem uma lista explicita das fontes consultadas com data e termo de busca — isto e, se produzir "nao achei" sem rastro do que foi procurado, que e o mesmo negativo mal fundado que fez nascer `OP-082`. NAO promover claim e nao escrever em obsidian/ nem em legacy/.

ESCOPO E PERMISSOES.

1. CONTEXTO: use somente o bundle. Nao pesquise o repositorio, nao abra caminho externo, **nao use rede**. Se faltar fonte, devolva com ponto-alvo — a falta e falha desta montagem, nao sua.
2. EDICAO AUTORIZADA: nenhuma. Esta tarefa nao altera arquivo nenhum do repositorio. Toda saida vai para a `outbox/` da tarefa (nao para `bundle/outbox/`, que so carrega a allowlist — `OP-186`).
3. VOCE NAO PROMOVE CLAIM. `C-093` esta amarelo e continua amarelo ao fim desta tarefa, qualquer que seja a sua leitura. Quem atravessa a barra e o `revisor-integrador`.

### 0. Por que a varredura externa ja esta congelada aqui, e o que isso muda para voce

O ponto 1 acima proibe rede, e a pergunta de T-059 e sobre publicacao **fora** deste repositorio.
As duas coisas so se conciliam de um jeito: **o montador fez a varredura externa e congelou o
material bruto nesta secao**, com data, ferramenta e string de busca. Esta secao e **fonte**, nao
conclusao. Ela foi lida e transcrita pelo montador em 2026-08-20; o montador **nao classificou** o
item 7 como publicado nem como inedito, e a secao 3 abaixo enumera exatamente o que ficou aberto.

Consequencia pratica: o seu criterio de morte pede citacao nomeada, ou negativo com lista de
fontes, data e termo. As duas metades estao materialmente disponiveis no bundle. Se voce concluir
que a varredura congelada e insuficiente, **diga qual busca faltou e por que** — isso e falha de
montagem e volta para mim, nao para voce.

### 1. Varredura externa congelada — 2026-08-20, por WebSearch, WebFetch e curl

#### 1.1 Lista completa de buscas executadas, com data e termo

Todas em 2026-08-20, horario local de America/Sao_Paulo, entre 05:50 e 06:00.

| # | ferramenta | termo de busca, verbatim | desfecho |
|--:|---|---|---|
| 1 | WebSearch | `total number of prime factors of central binomial coefficient Omega binomial(2n,n) asymptotic pi(n)` | 30 links; nenhum enunciava a assintotica com a constante |
| 2 | WebSearch | `"Omega" central binomial coefficient "2 log 2" pi(n) asymptotic prime factors multiplicity` | idem; apontou Du-Lagarias e Pomerance |
| 3 | WebSearch | `OEIS number of prime divisors of central binomial coefficient counted with multiplicity A001222 binomial(2n,n) asymptotic` | levou a A023816 |
| 4 | WebSearch | `Erdos Graham Ruzsa Straus "prime factors of the binomial coefficient" 2n choose n Omega asymptotic 2 log 2 n / log n` | levou a Sander (Monthly 102, 1995, 802-807) e a Erdos-Graham-Ruzsa-Straus (Math. Comp. 29, 1975, 83-92) |
| 5 | WebSearch | `"Omega(binomial(2n,n))" OR "big omega of the central binomial coefficient" asymptotic "2 log 2" pi(n) theorem` | levou a arXiv:0709.4676 |
| 6 | WebSearch | `math.stackexchange asymptotic number of prime factors with multiplicity of binomial(2n,n) "2 log 2" pi(n) Kummer carries` | nenhum resultado direto |
| 7 | WebSearch | `Erdos "Uber die Anzahl der Primfaktoren von" Archiv der Mathematik 1973 binomial coefficient omega Omega multiplicity difference` | confirmou a referencia [Erd73] |
| 8 | WebSearch | `"with multiplicity" prime factorization "central binomial coefficient" asymptotic "n/log n" Omega equals omega plus O(sqrt n)` | reapontou arXiv:0709.4676 |
| 9 | WebFetch | `https://math.dartmouth.edu/~carlp/catalan5.pdf` (Pomerance, *Divisors of the middle binomial coefficient*, Amer. Math. Monthly) | baixado, 231.581 B; `pdftotext -layout` mais `grep -n -i "log 2\|Omega\|multiplicity"` devolve 7 linhas, **nenhuma** com assintotica de Omega nem de omega do binomial central |
| 10 | WebFetch | `https://arxiv.org/pdf/2006.15439` (Du e Lagarias, *Partial Factorizations of Products of Binomial Coefficients*) | baixado, 604.820 B; trata de `log G(n,x)` e da funcao limite `f_BC(alpha)`, nao de Omega nem de omega |
| 11 | curl | `https://oeis.org/search?q=1,2,3,3,5,5,6,6,6,6,8,7,9,11,11,9&fmt=text` | 1 resultado: A023816 |
| 12 | curl | `https://oeis.org/search?q=id:A022559&fmt=text` | A022559, com a assintotica classica de Omega(n!) |
| 13 | curl | `https://arxiv.org/abs/0709.4676` e `https://arxiv.org/pdf/0709.4676` | baixado, 15 paginas; **e a fonte da secao 1.2** |
| 14 | curl | `https://www.cambridge.org/core/services/aop-cambridge-core/content/view/2971F0D118511902190BDED49B361FF6/S1446788700011770a.pdf/on_the_prime_factorization_of_binomial_coefficients.pdf` | **bloqueado**: o servidor devolveu HTML e nao PDF (`file` diz `HTML document`). Nao consultado. |

Os artigos citados abaixo por titulo e ano **nao** foram lidos integralmente: dois estao atras de
paywall (JSTOR e Cambridge) e um e periodico hungaro de 1979 sem copia aberta localizada. O que se
sabe deles vem da citacao de terceiro nomeada na secao 1.2. **Isso e limite desta montagem e voce
deve trata-lo como tal.**

#### 1.2 A citacao nomeada, verbatim

Fonte: Triantafyllos Xylouris, *Binomial Coefficients and the Distribution of the Primes*,
arXiv:0709.4676 [math.NT], submetido em 28/set/2007, 15 paginas, MSC 11A41;11B65. Texto extraido
com `pdftotext -raw -enc UTF-8`. A notacao do artigo e `omega(l) = soma sobre p|l de 1`, isto e
omega conta primos **distintos**.

Verbatim, paginas 5-6:

> Before we proceed with the proof, note the interesting fact that it is comparatively difficult
> to show that omega((2n)!) = 2n/log 2n + o(n/log n) (Prime Number Theorem), but much easier to
> show e.g. omega((2n)!/(n!n!)) = 2 log 2 n/log n + o(n/log n) (Theorem 2).

Verbatim, o enunciado geral:

> Theorem 2 (Erdos, [Erd79]) Let m, n em N, n >= m. We have:
> (10) omega(nk sobre mk) = log( n^n / (m^m (n-m)^(n-m)) ) k/log k + o(k/log k) for k -> infinito.

Com `n = 2` e `m = 1` o coeficiente e `log(2^2/(1 vezes 1)) = 2 log 2`.

Verbatim, sobre autoria e demonstracao:

> A proof for this fact can be easily obtained if one looks at Erdos proof for a weaker statement
> given in [Erd73, p. 53]. Since Erdos didn't explicitly write down a proof for (9), we do it (we
> formulate the Theorem just for the case in which we are interested).

Verbatim, a tabela de exemplos numericos do proprio artigo:

> omega(k sobre k/2) / (k/log k) -> 0.69 . . .

(`0.693... = log 2`; com `k = 2n` tem-se `k/log k ~ 2n/log n`, o que devolve `2 log 2 n/log n`.)

Verbatim, as duas referencias de Erdos na secao 5 do artigo:

> [Erd73] Erdos P., Uber die Anzahl der Primfaktoren von (n k), Arch. Math. 24, 1973, pp. 53-54
>
> [Erd79] Erdos P., Some unconventional problems in number theory, Acta Math. Acad. Sc. Hung.,
> t. 33, 1979, p. 71-80 (the theorem referred to in the text is on page 77 bottom)

#### 1.3 O registro do OEIS para a grandeza exata do item 7

Os 16 termos usados na busca foram gerados localmente, por fatoracao por divisao tentativa de
`binomial(2n,n)` para `n = 1..16`, com `node -e` na raiz do repositorio; a saida foi
`1,2,3,3,5,5,6,6,6,6,8,7,9,11,11,9`. O comando de consulta foi
`curl -sS -A "Mozilla/5.0" "https://oeis.org/search?q=1,2,3,3,5,5,6,6,6,6,8,7,9,11,11,9&fmt=text"`
em 2026-08-20, e ele devolve **um** resultado. Verbatim do registro:

> %I A023816 #21 Jun 12 2025 08:09:28
>
> %N A023816 Sum of exponents in prime-power factorization of C(2n,n).
>
> %F A023816 From Amiram Eldar, Jun 11 2025: (Start)
>
> %F A023816 a(n) = A001222(A000984(n)).
>
> %F A023816 a(n) = A022559(2*n) - 2*A022559(n). (End)
>
> %Y A023816 Cf. A000984, A001222, A022559.

**A entrada nao carrega formula assintotica nenhuma, nenhuma constante `2 log 2` e nenhuma
referencia bibliografica.** Medido por leitura integral das 20 linhas devolvidas.

O registro vizinho que ela cita, por
`curl -sS -A "Mozilla/5.0" "https://oeis.org/search?q=id:A022559&fmt=text"`, verbatim:

> %N A022559 Sum of exponents in prime-power factorization of n!.
>
> %F A022559 a(n) = n log log n + B_2 * n + o(n), with B_2 = A083342. - Charles R Greathouse IV, Jan 11 2012
>
> %H A022559 Mehdi Hassani, On the decomposition of n! into primes, arXiv:math/0606316 [math.NT], 2006-2007.

### 2. O portao de precedencia interno, com os comandos que o produziram

Regra `AGENTS.md` 2.10: cada numero abaixo nomeia o comando. Todos rodados em 2026-08-20 na raiz do
repositorio.

#### 2.1 A varredura por lista de grafias falhou, e o defeito e o de OP-074, OP-093 e OP-149 se repetindo

Primeiro rodei a varredura por lista literal de 17 grafias, uma por vez, na forma
`grep -o -i -F -- "<grafia>" <arquivo> | wc -l`, com as grafias `2ln2`, `2 ln 2`, `2\ln 2`,
`2\ln2`, `2 \ln 2`, `2\cdot\ln 2`, `2 log 2`, `2\log 2`, `1.386`, `1,386`, `central binomial`,
`binomial central`, `C(2n,n)`, `binom{2n}{n}`, `Omega`, `valoracao central` e
`Valoracoes Centrais`. Resultado: **zero em todos os 17 termos, nos tres livros-razao**.

**Esse zero era falso.** A grafia real em `legacy/brain/REGISTRY.md` linha 208 e `2·ln2·pi(n)`,
com ponto medio U+00B7 entre os fatores e sem espaco antes do `2` final. Nenhuma das 17 grafias a
alcanca. Uma segunda tentativa, agora com classe de caracteres cobrindo o ponto medio, tambem
falhou: classe de bytes nao casa caractere multibyte fora de locale UTF-8.

A varredura que funciona e por **regex de distancia**, nao por lista:

    grep -n -o -E '2.{0,4}(ln|log|Ln|Log).{0,4}2|1[.,]386[0-9]*' <arquivo>

Este e o mesmo defeito que `OP-074` (lista sem o simbolo da conclusao do documento migrado),
`OP-093` (lista sem as grafias LaTeX) e `OP-149` (a lista perdeu 2 de 5 ocorrencias de `3/2` dentro
do proprio arquivo alvo) ja nomearam. As tres propunham **corrigir a lista**; o que a medicao de
hoje mostra e que lista nenhuma resolve, porque a lista e enumeracao de um conjunto aberto.
Registrei isso como oportunidade nova nesta rodada.

#### 2.2 O que a varredura correta le

    grep -n -o -E '2.{0,4}(ln|log|Ln|Log).{0,4}2|1[.,]386[0-9]*' legacy/brain/REGISTRY.md legacy/brain/.research/RETRACTIONS.md legacy/brain/.research/STATE.md

| livro-razao | ocorrencias | onde |
|---|--:|---|
| `legacy/brain/REGISTRY.md` | **1** | linha 208, `2·ln2` |
| `legacy/brain/.research/RETRACTIONS.md` | **0** | — |
| `legacy/brain/.research/STATE.md` | **0** | — |

A linha 208 e a linha do claim `C-093`. Verbatim da copia congelada em
`arquivos/legacy/brain/REGISTRY.md`:

> | C-093 | Sete Teoremas Analíticos de Carries e Valorações de Kummer mod $p^2$ no Pascal | 🟡 | `16_kummer_cumulative_valuation.py`. **Auditoria P-012 (atribuição):** itens 1–2 = **Teorema de Kummer (1852)**, 3–4 = Legendre [conhecidos]; só 5–7 candidatos a originalidade real (ex.: 7 ~ 2·ln2·π(n)). Citar `[Teorema conhecido]` no preprint | 30/mai |

Leitura conservadora, que e a que o papel `montador-contexto` secao 2 manda em caso de divergencia:
o tema **nao** toca claim retratado (`RETRACTIONS` le 0 ocorrencias pela varredura por regex de
distancia) e **nao** toca claim confirmado (o `C-093` esta amarelo, e a propria auditoria P-012
chama o item 7 de candidato a originalidade real). Logo a pergunta de precedencia **nao esta
respondida por dentro**, e e a secao 1 que a decide.

#### 2.3 O limite conhecido desta varredura

`OP-179` e `OP-247` ja mediram que o portao de precedencia **mede simbolo, nao forma**: duas
grandezas com a mesma estrutura algebrica e simbolos diferentes atravessam o portao como se nao
tivessem relacao. A varredura da secao 2.2 herda esse limite integralmente. Ela **nao** prova que
nenhum documento do repositorio enuncia esta assintotica com outra notacao.

### 3. O que o montador NAO decidiu, e que e o objeto da sua tarefa

Tres lacunas, em ordem de peso. Elas sao o trabalho.

1. **omega contra Omega, e esta e a lacuna principal.** O que a secao 1.2 congela e enunciado para
   `omega`, primos **distintos**. O item 7 de `C-093`, o preprint da Rota 24 e a medicao
   `MED-C093` falam de `Omega`, primos **com multiplicidade**. Sao funcoes diferentes. Decidir se
   a citacao nomeada alcanca o item 7 exige decidir se `Omega(C(2n,n)) - omega(C(2n,n))` e
   `o(n/log n)`, e **isso voce decide e demonstra, nao eu**. O material do bundle basta: Kummer e
   Legendre estao congelados no preprint e no `.tex`, e a soma das valoracoes acima de 1 vive nos
   primos `p <= sqrt(2n)`.
2. **A cadeia de atribuicao tem tres elos e so o terceiro foi lido.** Xylouris (2007) atribui o
   Teorema 2 a Erdos [Erd79] (Acta Math. Acad. Sci. Hungar. 33, 1979, teorema na p. 77) e diz que
   Erdos nao escreveu a demonstracao, remetendo a [Erd73] (Arch. Math. 24, 1973, pp. 53-54) para
   um enunciado mais fraco. **Nenhum dos dois artigos de Erdos foi lido nesta montagem** — ver a
   ultima linha da secao 1.1. Decida explicitamente se citacao de terceiro nomeada satisfaz o
   padrao que `OP-106` e `C-081` fixaram, e diga por que.
3. **A via A022559 tem uma armadilha de ordem de grandeza.** Vale
   `A023816(n) = A022559(2n) - 2 A022559(n)`, e a assintotica congelada de A022559 e
   `n log log n + B_2 n + o(n)`. Note antes de usar: o termo de erro `o(n)` e **maior** que o
   termo principal `2 log 2 n/log n` que se quer extrair, e por isso a subtracao direta **nao**
   fecha nada. Seria preciso um termo de erro melhor que `o(n)`. O artigo de Hassani
   (arXiv:math/0606316) esta nomeado no registro congelado da secao 1.3, mas **nao esta no bundle
   e nao foi lido**.

### 4. Entradas do bundle e para que servem

- `arquivos/legacy/brain/REGISTRY.md` — linha 208: o claim `C-093`, o status amarelo e a atribuicao P-012;
- `arquivos/legacy/brain/.research/RETRACTIONS.md` e `arquivos/legacy/brain/.research/STATE.md` — os dois livros-razao onde a varredura leu zero;
- `arquivos/legacy/labs_archive/relacao_primo_quadrado_avancado/24_Rota_Fatoracao_Central_Kummer_Preprint.md` — o enunciado da assintotica e a **demonstracao pela particao de intervalos**, que e o metodo que a tarefa manda comparar com a literatura;
- `arquivos/legacy/labs_archive/relacao_primo_quadrado_avancado/paper_kummercarries.tex` — a superficie publicavel: o limite na linha 395, a soma telescopica na 412 e a tabela de rigor na 47;
- `arquivos/legacy/labs_archive/relacao_primo_quadrado_avancado/22_Rota_Teorema_Soma_Valoracoes_Central_Kummer.md` — o documento superado que enuncia `3/2`, incluido para que os dois objetos nao se confundam;
- `arquivos/legacy/brain/propostas_arquivadas/P-012_kummer_carries_fatoracao_bipartida/PROPOSTA.md` — linha 62, o item 7 como escrito;
- `arquivos/research/evidencias/externas/MED-C093-omega-central-2ln2.md` — a medicao ate `n = 10^8` e a derivacao de `2ln2 - 1`;
- `arquivos/research/tarefas/T-054/outbox/resultado.md` — a tarefa-mae. Secao 6.1 (a identidade ja e Legendre), **secao 6.2 (o que ela nao pode decidir, e por que)**, secao 6.3 (o que faltava, que e o que a secao 1 aqui traz) e secao 6.4 (a acao de auditoria nunca aplicada);
- `arquivos/research/tarefas/T-054/outbox/propostas.md` e `arquivos/research/tarefas/T-054/tarefa.md` — a proposta que criou T-059 e o contrato da mae;
- `arquivos/research/oportunidades/OP-119-rota-22-prova-lim-omega-c-2n-n-pi-n-3-2-mas-o-item-7-do-prop.md` — a oportunidade de origem, com criterio de morte e busca de duplicata.

### 5. Saidas e criterios de aceitacao

Saida obrigatoria: `resultado.md`. Saida opcional: `propostas.md`. As duas na `outbox/` da tarefa.

Uma entrega e aceita se, e somente se:

1. **decide o item 7** em uma de tres leituras, escolhida explicitamente e justificada:
   (a) coberto por teorema publicado, com a citacao nomeada **e** o argumento de que a citacao
   alcanca `Omega` e nao apenas `omega`; (b) **nao** coberto, com o motivo tecnico exato da
   lacuna; (c) indecidivel com o material congelado, **nomeando a busca ou o artigo que falta**;
2. **reproduz a lista de fontes** da secao 1.1 no resultado, com data e termo, marcando quais
   foram lidas integralmente e quais chegaram por citacao de terceiro. Esta e a metade do
   criterio de morte que `OP-082` existe para proteger: negativo sem rastro nao vale;
3. **trata a lacuna omega contra Omega da secao 3 item 1 de frente.** Uma entrega que cite
   Xylouris e Erdos e nao diga uma palavra sobre a diferenca entre as duas funcoes esta
   incompleta por construcao;
4. **nao promove `C-093`** e nao propoe promocao. Se a sua leitura for a (a), a consequencia
   correta e proposta de anotacao ou rebaixamento no preprint, nao de promocao;
5. **cita verbatim, com caminho e linha das copias congeladas em `arquivos/`**, toda afirmacao
   sobre o que uma fonte do repositorio diz;
6. **declara limitacoes**, incluindo as tres da secao 3 e o limite simbolo-contra-forma da 2.3.

Nao ha modelo nulo exigido: esta tarefa nao propoe estatistica candidata, ela decide procedencia de
um enunciado ja medido. O criterio de morte pre-registrado e o do front matter de `tarefa.md` e
vale exatamente como escrito la.

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.
