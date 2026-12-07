---
id: research.labs.curvas-elipticas-schoof.fronteira
tipo_documento: sintese.nota_tecnica
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-12-03
atualizado_em: 2026-12-03
---

# Fronteira do lab de curvas elípticas: ponte curva → primo → grafo de isogenias

Arquivo exigido por `AGENTS.md` §2.13 (`DEC-015`). Linha nova aberta a pedido do Guilherme em chat, 2026-12-03:
"uma relação ponte curvas elípticas → primos → grafos", com o grafo de isogenias escolhido por ele. **Leia isto
antes de ler os resultados.** O que não move um número desta página é **instrumento**, não avanço (§2.13).

## 1. O melhor resultado publicado

Todas as leituras abaixo são `[LIDO — resultado de busca web, só o trecho devolvido; nenhum artigo foi aberto]`.
Em nenhuma delas se pode afirmar o que o corpo do artigo contém ou deixa de conter (§2.11).

- **Estrutura de vulcão.** Kohel (tese) provou, e Fouquet–Morain usaram no algoritmo SEA, que uma componente ordinária
  do grafo de ℓ-isogenias sobre F_q, fora de j = 0 e 1728, é um ℓ-vulcão, de profundidade `v_ℓ(f)` com
  `t² − 4q = f²·d_K`. Fontes: [arXiv:1208.5370](https://arxiv.org/abs/1208.5370) (Isogeny volcanoes) e
  [Morain, Isogeny volcanoes and the SEA algorithm](https://www.lix.polytechnique.fr/~morain/Articles/Volcano.short.pdf).
- **Caso supersingular.** O grafo é ℓ+1 regular e Ramanujan (Pizer, 1990, via Deligne); a matriz de adjacência é a
  matriz de Brandt `B(ℓ)`. Fonte: artigo de enciclopédia
  [Supersingular isogeny graph](https://en.wikipedia.org/wiki/Supersingular_isogeny_graph) e as teses de Leiden que
  a busca devolveu. Fonte secundária; o artigo de Pizer não foi encontrado nem aberto.
- **Fronteira recente achada, não lida:** [arXiv:2512.14469](https://arxiv.org/abs/2512.14469) (Distribution questions
  for isogeny graphs over finite fields), [arXiv:2210.01086](https://arxiv.org/abs/2210.01086) (inverse volcano
  problem), [arXiv:2604.11330](https://arxiv.org/abs/2604.11330). Só os títulos foram vistos.

## 2. O problema aberto

Nenhuma fonte desta busca enuncia um problema aberto **sobre a ressonância** `rho(q,d)`. O que a busca não devolveu:
a análise espectral do vulcão ordinário. A frase de uma fonte, "não devolveu fonte que analise o vão espectral de
vulcões ordinários", é um resultado da **minha busca**, não uma afirmação sobre a literatura (§2.11).

## 3. Delta alvo

A ponte **como construída reproduz** o teorema de Kohel (instrumento). O enunciado do lab que ela põe em teste é
outro: **"`rho(q,d) > 1 ⇔ (d/q) = +1`"** (`lab.md`, Objeto). Sob a hipótese de que o Frobenius equidistribui em
`(O_K/q)^*`, a contagem dá `rho = q(2q−3)/(q−1)²` (q decomposto), `q/(q²−1)` (inerte) e `q/(q−1)` (**ramificado**).
O ramificado fica **acima de 1** com `(d/q) = 0`. O delta alvo é, portanto:

> Enunciado do lab muda de "⇔ `(d/q)=+1`" para a trinca acima, **com prova**, ou o enunciado do lab sobrevive a
> `q | d` por razão que esta contagem não vê.

Isto move um **enunciado do lab**, não um número do estado da arte publicado. É provável que a trinca seja
conhecida na literatura da conjectura de Koblitz (imagem de Galois mod q de curvas CM). Isto é **lembrança, não
leitura**: nenhuma fonte foi aberta. Até a precedência ser conferida, o resultado é **instrumento**.

## 4. Prazo de delta

2026-12-17. Se até lá a precedência estiver achada e a trinca for resultado conhecido, a linha fecha como
instrumento, com registro no histórico. A busca de precedência é a primeira tarefa e vem antes de qualquer extensão do
experimento (§2.13: precedente achado depois é defeito de processo).

## 5. Precedência conferida (2026-12-03, subagente `explorador`, 3 consultas de busca)

**Conclusão: forma próxima conhecida.** Para `q` decomposto e `q` inerte, a trinca já está implícita em Zywina,
[arXiv:0909.5280](https://arxiv.org/abs/0909.5280) (cabeçalho e Prop. 2.8 conferidos por `grep` no texto extraído do PDF), fator local da Prop. 2.8 (caso CM, contagem em `(O_F/ℓ)^×`).
`[LIDO — §2.3 (Prop. 2.7 e 2.8), §7 e §9.2; o resto do corpo não foi lido]`. A extração do PDF saiu parcialmente
ilegível: o subagente refez a conta dos dois casos e ela coincide com a trinca (`(2ℓ−3)/(ℓ−1)²` e `1/(ℓ²−1)`, antes de
multiplicar por `q`). Isso é conferência do subagente, não leitura da fórmula impressa.

- **Diferença nomeada.** Zywina dá a proporção do evento complementar (`N(1−a)` unidade), sem multiplicar por `q`, e
  vale sob a hipótese de imagem de Galois cheia. Para `ℓ` que divide o discriminante ou o condutor ele exclui o primo da
  Prop. 2.8 e calcula curva a curva (faz `ℓ=2` em `y²=x³−x`).
- **Ramificado.** `q/(q−1)` não foi achado impresso nas seções lidas. É a conta do subagente em `F_ℓ[ε]/ε²`, igual à
  minha. Afirmação de ausência: **não sustentada** (corpo de Zywina fora das seções citadas, Cojocaru 2003 e Koblitz 1988
  não lidos).
- **Aviso para o meu resultado.** Para `q | d` a equidistribuição pode falhar, e `rho` passa a depender da curva
  `Q`-racional (a medida usa uma gêmea por `j`). O acordo de até 1,20 desvio com `p ≤ 3000` não cobre a imagem exata.
- **Vãos de literatura (§2.11):** Cojocaru, Trans. AMS 2003 (o AMS não abriu [relato: subagente explorador]; só trecho de busca), Gupta–Murty,
  Lang–Trotter CM, Koblitz 1988, Kohel (vulcão e `v_2(f)`). Nenhum aberto.

**Efeito no delta (§3).** O enunciado do lab só muda de forma nova para o caso **ramificado**, e ali o resultado depende
da imagem de Galois exata de cada curva. As frações decomposto e inerte ficam como **instrumento** (reprodução de
literatura). A OP-1055 continua aberta, com a pergunta reduzida: o lab restringe `q ∤ d`, e o que a imagem exata dá
em `q | d`, curva a curva.

## 6. Sublinha (2026-12-07): `p → X_p` e `X_p → p`, grafo supersingular de 2-isogenias

Foco pedido pelo Guilherme em chat, 2026-12-07. Escrito **antes** do experimento desta sublinha.

**Melhor resultado publicado.**
- Número de vértices `n(p) = ⌊p/12⌋ + {0,1,1,2}` para `p ≡ 1,5,7,11 (mod 12)` e fórmula de massa de Eichler
  `Σ_j 1/|Aut(E_j)| = (p−1)/24`. `[LIDO — trechos de busca: Wikipedia "Supersingular isogeny graph" e
  arXiv:2608.14145; nenhum artigo aberto]`. Com a massa, o **grafo com pesos** devolve `p`: o inverso exato já é
  publicado, e o que esta sublinha fizer nessa forma é **instrumento**.
- Laços e arestas múltiplas de `X_p(ℓ)`: Arpin et al., [arXiv:2101.08761](https://arxiv.org/abs/2101.08761)
  `[NÃO LIDO — só título]`. Provável precedente para a contagem de laços (traço da matriz).
- Espectro de grafos de isogenias: Codogni–Lido, [arXiv:2308.13913](https://arxiv.org/abs/2308.13913)
  `[NÃO LIDO — só trecho de busca]`.

**Problema aberto.** Nenhuma fonte da busca enuncia se o **polinômio característico** (só o espectro, sem pesos nem
rótulos) de `X_p(2)` determina `p`. Isso é o que a busca não devolveu (duas consultas, uma `extended`), não ausência na
literatura (§2.11).

**Delta alvo.** Enunciado: *"para todo primo `p ≥ 17`, o polinômio característico de `X_p(2)` determina `p`"*, com
prova (via fórmula de traço de Eichler–Selberg para matrizes de Brandt) ou contraexemplo. Muda um enunciado não
achado publicado; se Codogni–Lido ou Arpin et al. o tiverem, a sublinha vira instrumento.

**Prazo.** 2026-12-21. A primeira pendência é ler Arpin et al. e Codogni–Lido no corpo.

## 7. Precedência da sublinha §6 conferida (2026-12-07)

Subagente de leitura (`model: sonnet`). Os PDFs foram baixados e extraídos com `pdftotext`. As contagens abaixo saem de
`grep -c -i -E` (GNU grep 3.0) sobre os textos extraídos, cada um com controle positivo.

**Correção de autoria.** O §6 atribuiu [arXiv:2101.08761](https://arxiv.org/abs/2101.08761) a "Arpin et al.". O autor é
**Wissam Ghantous** (cabeçalho do PDF, conferido por `head`). Arpin et al. é *Adventures in Supersingularland*,
[arXiv:1909.07779](https://arxiv.org/abs/1909.07779).

**O que está publicado:**
- **Fórmula de traço.** Ghantous, Teorema 2.4, cita Gross Prop. 1.9. `[LIDO — Ghantous §2.3, Teorema 2.4]`.
- **Laços.** Número de laços de `X_p(ℓ)` = `tr B(ℓ)`; Teorema 3.1 ("No-Loop"). Exemplo 3: `X_p(2)` sem laços sse
  `p ≡ 1, 9, 25 (mod 56)`. Isso é o caso `t_1 = 0` da fórmula de `t_1`. `[LIDO — Ghantous §3.1, eq. (3), Teorema 3.1,
  Exemplo 3; conferido nesta sessão por grep nas linhas 426, 581, 592–603]`.
- **Número de vértices.** Ghantous §2.3, como `Tr B(1)`. `[LIDO — por subagente; relato]`.
- **Laços na equação.** Arpin et al. §2.2.1 localiza os laços de `G_2` por `Φ_2(X,X)` em `j = −3375, 1728, 8000`.
  `[LIDO — §2.2.1, por subagente; relato]`.

**O que não foi achado nas partes lidas:** o decodificador `(n, t_1, t_2) → p` e o enunciado de que o espectro de `X_p`
determina `p`.
- Ghantous (1346 linhas, controle `Brandt` = 14): `isospectral|cospectral` = 0; `determine(s) p|recover p` = 0;
  `characteristic polynomial` = 0.
- Arpin et al. (2556 linhas, controle `supersingular` = 99): os mesmos três termos = 0.
- Codogni–Lido (2990 linhas, controle `Brandt` = 2): `cospectral` = 1, na introdução, sobre "cospectral mates" em geral;
  `determine p|recover p` = 0; `characteristic polynomial` = 3, sobre autovalores de Frobenius e um lema interno.

**Ressalvas (§2.11).**
- Nenhum dos três foi lido de ponta a ponta: grep dirigido mais as seções citadas.
- Zero no grep não é ausência no texto (outra redação escaparia).
- Não lidos: Gross 1987, a tese de Leiden, arXiv:2410.06123, arXiv:1905.04297, arXiv:1912.06911 e os ~28 mil caracteres [relato: subagente de leitura]
  finais de [arXiv:2502.00638](https://arxiv.org/abs/2502.00638). [relato: subagente de leitura]

**Efeito no delta (§6).**
- As fórmulas de `n` e `t_1`, e o uso de `t_2` via `B(2)² = B(4) + 2`, são **instrumento** (publicado).
- O decodificador e o corolário de injetividade continuam candidatos a delta: não achados, sem prova de ausência.
- Originalidade é decisão do dono (`AGENTS.md` §2.12).
