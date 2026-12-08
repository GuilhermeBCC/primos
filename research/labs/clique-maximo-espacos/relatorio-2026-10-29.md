---
id: research.labs.clique-maximo-espacos.relatorio-2026-10-29
tipo_documento: estudo.relatorio
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-10-29
atualizado_em: 2026-11-02
tipo_enunciado: resultado_computacional
estado_epistemico: em_teste
rigor: R1
fase_estudo: exploratorio
---

# Clique máximo visto por espaços — relatório exploratório de 2026-10-29

**Autor intelectual:** Guilherme Farias Lima. Ideias, perguntas e hipóteses são do Guilherme;
o agente (arquiteto, em chat) escreveu os scripts, rodou e registrou.

**Estado:** exploratório. Nada aqui passou por `revisor-critico` nem por `revisor-integrador`
(`AGENTS.md` §2.5). Nenhum item é claim, teorema do projeto ou descoberta. Os resultados
computacionais são `PASSOU` de execução, não validação. Varredura de precedência **não** feita;
as referências de literatura abaixo estão marcadas `[NÃO LIDO]` (§2.11).

## Como reproduzir

Todos os scripts estão em `experimentos/` (esta pasta). Rodar de dentro dela, com Node
(medido aqui: `v26.7.0`). Toda saída citada abaixo foi reproduzida nesta pasta em 2026-10-29, e
reproduzida de novo pelo revisor da sessão. (A execução original, no scratchpad da sessão, não
fica no repositório.)

```bash
cd research/labs/clique-maximo-espacos/experimentos
node teste-delta.js
node teste-goodman.js
node exemplo-binomial.js
node indice-arestas.js
node varredura-arestas.js
node experimento-visao-local.js 1 300
node experimento-id-clique.js 1
node exemplo-5-vertices.js
node exemplo-arestas.js
node regras-arestas.js 1 200
node grafo-por-arestas.js
node convergencia.js
node espaco-arestas.js
node estrutura-triangulos.js 1 4
node teste-otimizar.js cliques-duas-cores.html
```

> **Nota (2026-12-08, OP-1063).** Os scripts das §§10, 17–19, 24, 26 e 28–35 sorteiam grafos com
> `(s*1103515245+12345) % 2147483648` em Number. Esse gerador tem ciclo de período 10466, e quase toda semente cai nele.
> Por isso os "G(n, p)" de n ≥ 146 daqui repetem o próprio padrão de arestas e têm densidade fora do nominal: em
> G(200, 0.5), a média é 0.5083. Regenerados com mulberry32 em três sementes:
> - todas as conferências contra força bruta passam;
> - em G(n, p) com n ≥ 146 e p ≤ 0.7, os números registrados aqui tendem a ser maiores que com o gerador corrigido,
>   porque o grafo antigo tem mais arestas que o nominal; em p ≥ 0.9 não há diferença sistemática;
> - nenhuma conclusão das seções citadas em regras-de-exclusao se inverte, exceto o adversarial de n = 40 da §33;
> - as leituras 1 e 2 da §26 dependem de relógio em diferenças abaixo de 2 ms e não se reproduziram nesta máquina,
>   com nenhum gerador.
>
> Detalhe em [[research/labs/clique-maximo-espacos/triagem-gerador-op1063-2026-12-07.md]]. O texto abaixo fica como
> registro datado.

## 0. Ferramenta: página de cliques em duas cores

`experimentos/cliques-duas-cores.html` (publicada como artifact privado em
`https://claude.ai/artifact/UkvVYnKLgSBN9JPzE4CafY`). Grafo completo com arestas azuis e
vermelhas; painel esquerdo mostra os cliques azuis, o direito os vermelhos; clicar numa aresta
mostra quantos cliques de cada tamanho cada cor perde e ganha se ela trocar de cor. Botões
"Melhor troca" e "Otimizar" (busca tabu que minimiza o maior clique monocromático).

`teste-otimizar.js` roda o script da página com DOM falso e confere o resultado por força bruta:
com n=16, o maior clique monocromático caiu para 3 nas três sementes
(`forca_bruta_maior_clique=3`). Com n=5 chegou a 2.

## 1. Regra local da troca de cor (k-cliques)

**Enunciado.** Trocar a aresta `uv` de azul para vermelho. Sejam `A` os vizinhos comuns azuis
de `u` e `v`, e `V` os vizinhos comuns vermelhos. Para todo `k`:

- azul perde exatamente o número de cliques azuis de tamanho `k-2` dentro de `A`;
- vermelho ganha exatamente o número de cliques vermelhos de tamanho `k-2` dentro de `V`;
- todo clique que não contém `{u,v}` fica igual.

**Argumento (4 linhas).** Um conjunto que não contém `u` e `v` não usa a aresta. Um `k`-clique
azul que contém `u,v` é `{u,v} ∪ T` com `|T| = k-2`, cada vértice de `T` azul com `u` e com `v`
(logo `T ⊆ A`) e `T` clique azul; a correspondência é bijetiva. O mesmo vale para vermelho com `V`.

**Evidência.** `teste-delta.js`: `casos=1993 erros=0` (previsto pela regra vs. recontagem
completa). Caso `k=3`: `teste-goodman.js` confere a fórmula de Goodman e a variação
`|V| − |A|` dos triângulos monocromáticos: `casos=300 erros_goodman=0 erros_delta_triangulos=0`.
Goodman (1959) `[NÃO LIDO — citado de memória]`.

**Com combinações.** `perda azul ≤ C(|A|, k-2)`, com igualdade quando `A` é todo azul por dentro;
somando em `k`, a perda total é `≤ 2^|A|`, com igualdade só nesse caso. `exemplo-binomial.js`: `soma_perda_azul=16 2^4=16`.

## 2. Custo e o limite do índice "aresta → cliques"

Indexar, para cada aresta, todos os cliques que a contêm explode no grafo de Moon-Moser
(multipartido completo, partes de 3). `indice-arestas.js`: cliques por aresta `16384` em n=27,
contra `324` arestas. O índice deixa cada troca barata, mas montá-lo pode ser exponencial.

**Argumento de dificuldade (sem prova nova).** Dado `H` qualquer, junte `u,v` ligados a tudo:
os vizinhos comuns de `uv` são `H`, e medir o efeito de trocar `uv` exige `ω(H)`. Então não há
atualização exata polinomial geral, **sem pré-processamento**, salvo P=NP (clique é NP-completo,
Karp 1972 `[NÃO LIDO]`). Com pré-processamento, o custo vai para montar o índice (acima).

## 3. Varredura de arestas (algoritmo proposto pelo Guilherme)

Adicionar arestas uma a uma e guardar `m(e)` = maior clique que contém `e`.
`varredura-arestas.js` mostra que a atualização exata (`2 + ω(vizinhos comuns)`) acerta
(`omega=4 forca_bruta=4`), mas a regra só com valores guardados erra (`+uv exato=4 regra_local=6
ERRADA`), porque `m(e)` de uma aresta dentro de `A` pode vir de vértices fora de `A`; e arestas
antigas também mudam (`ux:3->4 uw:3->4 vx:3->4 vw:3->4`).

## 4. Visão local + rótulos numéricos

`experimento-visao-local.js 1 300`: olhando só as arestas que tocam `u` ou `v`, um "gêmeo" com
mesma visão local e `m(uv)` diferente existe em `99.3%` das amostras de `G(30,0.5)`. A conclusão
"nenhuma regra só local acerta" é **dedutiva** (basta `|A| ≥ 2`: esvaziar ou completar o interior
de `A` não muda a visão local e muda `m(uv)`); o percentual só mede com que frequência `|A| ≥ 2`.
Com rótulo `L_x` = produto dos primos de `N[x]`, o teste `L_x mod p_y == 0` recupera as arestas
dentro de `A` (`erros_mod` = `0` em todas as linhas, o que confere a decodificação, não acrescenta
evidência), mas a busca dentro de `A` continua: em `G(30,0.8)`, `media_nos_busca` `509.11` e máximo `2696`.

## 5. Número único por clique, por aresta, por grafo

- `experimento-id-clique.js 1`: produto de primos e soma de `2^x` têm `0` colisões (esperado: decorre
  da fatoração única e da escrita em base 2; o teste confere a implementação); soma de primos
  e soma de índices colidem (ex.: n=20, `1953` e `2130` colisões em `2210` cliques). Teste de
  clique por divisibilidade (`id(S) | L_x` para todo `x ∈ S`): `0` erros em `16383` subconjuntos.
- `exemplo-5-vertices.js`: com primos `2,3,5,7,11`, o grafo é `2310`; os subconjuntos de 4 vértices
  são `2310/p`; produto deles `= 2310^4`.
- `exemplo-arestas.js`: aresta `= p_u p_v`; produto de todas as arestas colide entre `C6` e dois
  triângulos (`901800900` nos dois), porque guarda só graus.
- `grafo-por-arestas.js`: teste de clique só com arestas — `S` é clique ⟺ produto das arestas em
  `S` `= id(S)^(|S|-1)`: `testes=6300 falhas=0`.

## 6. Regras de aresta com `E_uv = mdc(L_u, L_v)`

`regras-arestas.js 1 200`, todas com `falhas=0`:

| regra | enunciado | testes |
|---|---|---|
| R1 | `E_uv = p_u p_v · ∏(vizinhos comuns)`; `Ω(E_uv) − 2` = triângulos por `uv` | 3519 |
| R2 | `Σ_arestas (Ω(E_uv) − 2) = 3 · triângulos` | 200 |
| R3 | `m(uv) = 2 +` maior clique entre os primos de `E_uv / (p_u p_v)` | 3519 |
| R4 | `Ω(L_u) + Ω(L_v) = Ω(mmc) + Ω(E_uv)` | 3519 |
| R5 | duas cores: `L^B_x · L^R_x = p_x · G` | 1559 |
| R6 | duas cores, `uv` azul: `E^B · E^R · Mist = G` | 3008 |
| R7 | troca de `uv`: Δ triângulos monocromáticos `= Ω(E^R) − Ω(E^B) + 2` | 3008 |

`Ω(x)` = número de primos distintos de `x`. Cada regra tem argumento curto (o mdc guarda os
primos comuns aos dois rótulos); são reescritas numéricas de fatos combinatórios, não resultados
novos.

## 7. Hipótese da convergência (do Guilherme)

> Vértices, arestas e cliques são a mesma informação vista de perspectivas diferentes; tudo
> precisa convergir para o mesmo número.

`convergencia.js`: o número canônico `N` (um bit por par) calculado por 5 caminhos (adjacência,
rótulos `L_x`, números de aresta, todos os cliques, só cliques maximais) deu o mesmo valor:
`grafos=300 caminhos_que_divergiram=0`. Em todos os grafos rotulados de n=6 (`32768`), as listas
separam todos (`32768`) — o que só confere que as codificações são injetivas, já que a lista de
arestas **é** o grafo —, e os resumos de um número só não separam: `produto_arestas=6944`,
`mmc_arestas=58`. **Leitura:** a convergência das visões sem perda é esperada por construção e
não é evidência nova; o conteúdo informativo do experimento é medir quanto cada resumo por
produto ou mmc perde (são "sombras" de `N`). Informação igual não é custo igual: ler `ω` é fácil na lista de
cliques maximais e difícil na de arestas; o custo mora na conversão.

`espaco-arestas.js`: no espaço das arestas, `S` é clique ⟺ a máscara de pares `M(S)` cabe em `N`.
Exemplo B (K5 sem 7–11): `N = 511`, `maior S que cabe: {2,3,5,7} tamanho=4`.

## 8. Escada de filtros por espaço (amostra pequena: 4 grafos por família, 1 semente)

Filtro de nível `L`: apaga `L`-cliques sem extensões suficientes para um `k`-clique, até parar.
Nível 2 (arestas) = `k`-truss (Cohen 2008 `[NÃO LIDO]`); nível 3 (triângulos) é caso de nucleus
decomposition (Sariyüce et al. 2015 `[NÃO LIDO]`). "Provou" = clique guloso de tamanho `lb` e
filtro em `lb+1` vazio, o que certifica `ω = lb`.

`estrutura-triangulos.js 1 4` (24 grafos; `acertou` = `true` em todos):

```
provados so pelo filtro: arestas=13/24 triangulos=21/24
```

| família | arestas provou | triângulos provou |
|---|---|---|
| G(30,0.5) | 3/4 | 4/4 |
| G(45,0.5) | 2/4 | 4/4 |
| G(60,0.5) | 0/4 | 4/4 |
| G(30,0.9) | 0/4 | 1/4 |
| G(60,0.5)+K12 | 4/4 | 4/4 |
| G(60,0.5)+K16 | 4/4 | 4/4 |

(contagens por família: `node estrutura-triangulos.js 1 4 | awk -F' [|] ' 'NR>1 && NF>10 {t[$1]++; a[$1]+=($12=="true"); b[$1]+=($13=="true")} END {for (k in t) print k, a[k]"/"t[k], b[k]"/"t[k]}'`.) Ex.: `G(60,0.5)` com
`ω=7`, limite do nível 2 `11`, do nível 3 `7`; busca `3799` passos sem filtro, `1` com triângulos.
Nos densos `G(30,0.9)` o nível 3 ainda deixa diferença em 3 dos 4 grafos (limites `19`, `18`, `18`
para `ω=16`; o quarto fechou em `17`).

## 9. Hipóteses em aberto

- **H1.** Para cada família, existe um nível mínimo `L*` da escada que certifica `ω` sozinho; em
  `G(n,1/2)` medido aqui (4 grafos por n), `L* ≤ 3` até n=60. Não medido para n maior; pode crescer com n.
- **H2.** Em grafos densos (`p=0.9`), `L*` é maior que 3. Próximo teste: nível 4 (`K₄`).
- **H3 (não é hipótese de complexidade).** A escada vai de polinomial (nível fixo, custo ~`n^(L+1)`
  por rodada — estimativa, não medida) a força bruta (nível `k-1`); ela não contorna a
  NP-completude, só mede onde cada família fecha.

## 10. Padrões que poupam conferência de aresta (acréscimo de 2026-11-01)

Pedido do Guilherme: buscar padrões gerais que diminuam a conferência de arestas na busca do clique máximo.
"Conferência" = uma consulta "u e v são vizinhos?". Script: `node busca-padroes-conferencia.js` (nesta pasta,
`experimentos/`); números abaixo copiados da saída de 2026-11-01, que terminou em `PASSOU`.

**Busca de padrões** (30000 grafos, n = 8 a 12, p = 0,3 a 0,9; força bruta dá todos os cliques máximos). Os
nomes P1–P7 são desta seção; não confundir com as regras R1–R7 da seção 6.

| padrão | aplicou | falhou | prova curta |
|---|---|---|---|
| P1 vizinho de todos está em todo clique máximo | 32058 | 0 | se K não tem u, K+u é clique maior |
| P2 falta só a aresta {u,w}: algum clique máximo tem u | 42173 | 0 | K sem u tem w; K−w+u serve |
| P3 dominado (u,w sem aresta, N(u) ⊆ N(w)): algum clique máximo evita u | 94815 | 0 | K−u+w serve |
| P4 amarrado (u~w, N(u)−w ⊆ N(w)): clique máximo com u tem w | 162348 | 0 | senão K+w é maior |
| P5 controle: maior grau está em algum clique máximo | 30000 | 736 | refutado |
| P6 controle: mais triângulos está em algum clique máximo | 30000 | 173 | refutado |
| P7 controle: menor grau fica fora de todo clique máximo | 30000 | 7342 | refutado |

P1–P4 têm prova de poucas linhas (acima); a amostra só confere que o código as implementa certo. Os controles
mostram que o teste pega regra falsa.

**Economia** (média de 3 sementes; Moon–Moser, 1 grafo). C = sem v / com v com corte por contagem; D = C com corte
por cores; "+red" = antes da busca, núcleo (grau + fixos < clique guloso L sai), P1 (entra fixo) e P3 (sai), com
as conferências da redução somadas.

| família | C conf. | C+red conf. | D conf. | D+red conf. |
|---|---|---|---|---|
| G(30,0.3) | 761 | 6981 | 1950 | 8146 |
| G(30,0.5) | 1977 | 5810 | 3793 | 7519 |
| G(30,0.7) | 6500 | 11544 | 4959 | 9667 |
| G(30,0.9) | 41629 | 4042 | 8195 | 4445 |
| G(30,0.5) + K12 plantado | 1556 | 7640 | 866 | 6994 |
| Moon–Moser n=27 | 332235 | 1176 | 1098 | 1176 |
| G(20,0.95) | 2133 | 541 | 1369 | 541 |

Leitura: a redução vale em grafo **denso** e no Moon–Moser (nesse, P3 apaga dois vértices de cada trio e P1 fecha
o resto, com 1 nó de busca), e **piora** em grafo esparso ou médio, porque conferir dominância uma aresta por vez
custa mais que a busca que ela evita. Com bits (uma operação confere N(u) ⊆ N(w) inteiro) o custo da redução seria
outro; não medido. Amostra pequena, n ≤ 30.

Precedência: de memória, núcleo por grau e dominância são regras conhecidas de busca de clique e de redução de
cobertura de vértices (no complemento) `[NÃO LIDO]` — não reivindicar como novas.

## 11. Conferência instantânea por camada (acréscimo de 2026-11-01)

Pedido do Guilherme: em cada camada K_m, conferir "existe clique aqui?" de forma instantânea, como um mod ou uma
divisão. Script: `node teste-camada-instantanea.js` (em `experimentos/`); saída de 2026-11-01 terminou em `PASSOU`.

**Um conjunto, uma operação — funciona.** Cada aresta ganha um primo; o grafo vira N = produto dos primos das
arestas presentes. Um conjunto S é clique exatamente quando N mod P_S = 0, com P_S = produto dos primos das arestas
de S. A versão em bits é igual: (G & M_S) = M_S. Nos 4 grafos testados (n = 8 a 12), mod, bits e força bruta deram a
mesma resposta em todo conjunto de toda camada.

Exemplo do Guilherme no K4, por `node exemplo-k4-mod.js`: arestas {1,2}=2, {1,3}=3, {1,4}=5, {2,3}=7, {2,4}=11,
{3,4}=13; sem a aresta {3,4}, N = 2310; 2310 mod 42 = 0 ({1,2,3} existe), 2310 mod 110 = 0 ({1,2,4} existe),
2310 mod 195 = 165 e 2310 mod 1001 = 308 (não existem). Nos 64 grafos de 4 vértices, camadas K3 e K4: 0 erros. Pergunta seguinte do Guilherme, "vale para 5
vértices?": `node exemplo-k4-mod.js 5` confere os 1024 grafos de 5 vértices × 16 conjuntos (K3, K4, K5), 0 erros;
`node exemplo-k4-mod.js 6`, 32768 grafos × 42 conjuntos, 0 erros. Vale para todo n, sem precisar de teste: os primos
são distintos, então o produto das arestas de S divide N exatamente quando todas as arestas de S estão em N.

**A camada inteira, uma operação — funciona, mas depois de montar.** O número da camada L_m (bit ligado na posição
de cada S que é clique) responde "existe?" com L_m ≠ 0. Montar L_m não precisa conferir aresta: para m ≥ 3, S é
clique quando os m filhos estão em L_{m−1}, porque todo par de S cabe num filho. O custo vira olhar filhos.

| grafo | ω | olhadas de filho p/ montar tudo | cliques guardados |
|---|---|---|---|
| K8 duas cores, azul | 3 | 35 | 11 |
| K10 duas cores, azul | 4 | 111 | 39 |
| G(12, 0.9) | 9 | 5084 | 1203 |
| Moon–Moser n=12 | 4 | 702 | 243 |

**Onde o custo fica.** De cima para baixo, a camada sem clique só diz "não" depois de testar todos os conjuntos dela
(no Moon–Moser n=12: K5 testou 792 de 792, K6 924 de 924). De baixo para cima, o custo é guardar todos os cliques
das camadas de baixo, e a quantidade de cliques pode crescer exponencialmente (Moon–Moser). O "instantâneo" não some
com o trabalho: ele passa o trabalho para a montagem do número.

**Barreira.** Decidir "existe clique de m vértices?" com m dado na entrada é NP-completo (Karp, de memória
`[NÃO LIDO]`). Um número de camada montado em tempo polinomial, para todo grafo e todo m, decidiria isso em tempo
polinomial — resolveria P vs NP. Isto não prova que é impossível; diz que é a pergunta aberta inteira, não um
ajuste. Exceção conhecida: a camada dos triângulos tem fórmula, traço(A³)/6, e ela bateu com a contagem nos 4 grafos.

**Uma operação só, com primos, no grafo de 5 vértices?** Pergunta do Guilherme; `node uma-operacao-primos-5v.js`
testa os 1024 grafos de 5 vértices (636 têm 3-clique, 66 têm 4-clique):

| forma de uma operação | K3 | K4 |
|---|---|---|
| (a) N mod K = 0, todos os 1024 K | 0 acertam | 0 acertam |
| (b) mdc(N, K) > 1, todos os 1024 K | 0 acertam | 0 acertam |
| (c) N mod M ≥ t ou ≤ t, M de 2 a 200000 | 0 separam | 0 separam |
| (d) N mod M + tabela: menor M que separa | 4154 | 3007 |
| um mod por candidato | 10 mods, 0 erros | 5 mods, 0 erros |

Por que (a) não pode dar certo, para qualquer n: se K dividisse N exatamente quando existe clique, o grafo que só
tem um clique C também teria K | N, então todo primo de K é aresta de C — de todo C. Mas nenhuma aresta está em
todos os candidatos (no K3, {1,2,3} e {3,4,5} não dividem aresta; no K4 de 5 vértices, a aresta {a,b} falta no
4-clique sem a). Logo K = 1, e o grafo vazio diria "existe". Contradição. Por que (b) não pode: mdc(N, K) > 1 diz
"pelo menos uma aresta de K está lá", e uma aresta sozinha não faz clique. "Divide" é um E de arestas; "existe
clique" é um OU de vários E — um mod só não faz o OU. O (d) faz, mas a tabela é que guarda a resposta.

**Ajuste: primo por vértice em vez de primo por aresta.** Pedido do Guilherme, depois do resultado acima, com
busca no projeto por pesquisas grafo-primo. O que o projeto já tinha:

- este lab, §6, regra R1: com L_x = p_x · Π primos dos vizinhos, mdc(L_u, L_v) = p_u p_v · Π vizinhos comuns;
- `primos-vs-bits-2026-10-29.md` e `N-008` (lab `inevitabilidade-estrutural-primos-ramsey`, arquivado): mdc, mmc e
  divisão são operações de conjunto, e todo algoritmo só com elas tem um gêmeo em bits com os mesmos passos;
- `sato-tate-vertical-cliques`: no grafo de Paley, que é feito de primos (símbolo de Legendre), a camada dos
  triângulos tem fórmula fechada, c_3 = p(p−1)(p−5)/48 (`fontes-legadas/labs/sato_tate_vertical_cliques/referencias/FICHAMENTO_ESTADO_DA_ARTE.md`, l. 106);
  fórmula numa operação existe quando o grafo tem estrutura aritmética, não para grafo qualquer;
- `ramsey-isomorfismo-5v`: descritor local de aresta (c, d_1, d_2, n_11, n_00), invariante completo até M = 8.

`node vertice-primo-mdc.js` (resposta = força bruta em todos os casos, `PASSOU`), operações até achar:

| caso | k | primo por aresta: mods (média / pior) | primo por vértice: mdcs (média / pior) |
|---|---|---|---|
| 1024 grafos de 5 vértices | 3 | 6.4 / 10 | 2.2 / 6 |
| 1024 grafos de 5 vértices | 4 | 4.9 / 5 | 7.5 / 20 |
| G(8, 0.5), 300 grafos | 4 | 48.4 / 70 | 15.3 / 55 |
| G(12, 0.5), 300 grafos | 3 | 11.8 / 121 | 1.2 / 5 |
| G(12, 0.5), 300 grafos | 4 | 148.7 / 495 | 11.8 / 102 |

**A conta por camada** (pergunta do Guilherme: "como o cálculo por camada está sendo feito?"), passo a passo em
`node exemplo-vertice-camadas.js` (grafo de 5 vértices sem {4,5}; outras arestas ausentes por argumento, ex.
`node exemplo-vertice-camadas.js 15,45`). Para cada clique S guarda-se o candidato C_S = produto dos vértices ligados
a todos de S. Começa em C_{x} = L_x / p_x (os vizinhos de x). Cada primo p_w que divide C_S dá o clique S ∪ {w}, da
camada de cima, com C_{S∪{w}} = mdc(C_S, L_w) / p_w — um mdc por passo. Existe clique de k+1 vértices ⟺ algum clique
de k vértices tem C_S > 1. No exemplo: K2 9, K3 7, K4 2, K5 0 cliques, iguais à força bruta; com 3 outros grafos,
`PASSOU` também.

O mdc de dois rótulos faz sozinho o "OU" sobre o terceiro vértice, que o mod por aresta não fazia; continua sendo
uma operação por aresta, não uma por grafo. No K4 de 5 vértices fica pior (5 candidatos só). Ressalva de
`primos-vs-bits`: o ganho vem de trocar "aresta" por "vizinhança", e o gêmeo em bits (adj[u] & adj[v]) faz o mesmo.

## 12. Triângulo com uma única operação (acréscimo de 2026-11-01)

Pergunta do Guilherme: dá para saber se existe um 3-clique com uma única operação? Script:
`node triangulo-uma-multiplicacao.js` (em `experimentos/`); saída de 2026-11-01 terminou em `PASSOU`.

**Sim, com uma multiplicação de dois inteiros grandes e um E bit a bit.** A matriz de adjacência é guardada em dois
números U e V, cada entrada numa gaveta de b bits; no produto U·V, a gaveta (i, j) recebe o número de vizinhos
comuns de i e j, (A²)[i][j]. Uma máscara com as gavetas das arestas separa o que interessa: existe triângulo ⟺
(U·V) & máscara ≠ 0, e somar essas gavetas dá traço(A³) = 6 × triângulos. Em 543 grafos (n = 4 a 30, aleatórios e
bipartidos sem triângulo), "existe" e "quantos" bateram com a força bruta.

**O preço fica no tamanho do número**, que cresce como n³:

| n | bits de U | bits do produto |
|---|---|---|
| 4 | 341 | 437 |
| 10 | 8591 | 9481 |
| 30 | 308149 | 318577 |
| 60 | 2949220 | 2998780 |

Multiplicar dois números de n³ bits custa mais que uma conta de máquina; com multiplicação rápida, perto de n³
operações de bit (estimativa, não medida). É "uma operação" no sentido de uma fórmula, não de tempo constante.

**Precedência.** Triângulo por multiplicação de matrizes é de Itai e Rodeh (1978), segundo o abstract de
arXiv:2403.01085 `[LIDO — abstract; artigo RETIRADO pelo autor, citado só pela atribuição]`. O artigo de Itai e
Rodeh, "Finding a Minimum Circuit in a Graph", não foi lido: o PDF do site do autor é imagem escaneada, sem texto
extraível `[NÃO LIDO — vão de literatura]`. Uma busca (2026-11-01) não achou fonte que use exatamente uma
multiplicação de inteiros grandes para triângulo; isso NÃO é afirmação de ausência (§2.11: só resultados de busca,
nenhum corpo lido). Guardar matriz dentro de inteiro é a substituição de Kronecker, técnica clássica `[NÃO LIDO]`.

## 13. Peneira de bits: um bit por clique (acréscimo de 2026-11-01)

**A ideia do Guilherme.** Um bit para cada subconjunto de vértices, todos ligados no começo. Cada aresta ausente
{u,v} desliga os subconjuntos que contêm u e v. O que sobra ligado é exatamente o conjunto de cliques, e o maior
popcount é o clique máximo.

**Por que funciona (prova curta).** Um subconjunto S é clique ⟺ nenhuma aresta ausente tem as duas pontas em S. A
peneira desliga S ⟺ alguma aresta ausente tem as duas pontas em S. As duas frases são negação uma da outra.

**Custo.** Cada aresta ausente desliga 2^(n−2) bits, sempre, não importa o grafo. Feito em palavras de 32 bits, é
um AND com máscara fixa em 2^(n−5) palavras divididas por 2 elevado ao número de pontas da aresta acima do vértice 5.
A memória é 2^n bits.

`node experimentos/peneira-bits-cliques.js` (PASSOU; peneira e subida batem com a força bruta, camada por camada,
nos 1024 grafos de 5 vértices e em 300 grafos G(10, 0.5)):

| grafo | n | arestas ausentes | palavras tocadas pela peneira | cliques (passos da subida) |
|---|---|---|---|---|
| completo | 24 | 0 | 0 | 16777215 |
| Moon–Moser | 27 | 27 | 42991616 | 262143 |
| G(24, 0.5) | 24 | 129 | 23724032 | 742 |
| G(24, 0.9) | 24 | 28 | 5111808 | 150495 |
| G(27, 0.5) | 27 | 167 | 247463936 | 1097 |
| G(27, 0.9) | 27 | 38 | 50331648 | 317499 |

**Leitura.** A peneira só ganha no grafo completo, onde não há nada para apagar mas a varredura final ainda lê
todas as palavras. Em todos os outros casos medidos a subida por candidatos faz menos trabalho, porque o custo dela é
o número de cliques que existem, e o da peneira é o número de subconjuntos que NÃO são clique. Como 2^n cresce sem
olhar o grafo, a peneira é força bruta feita em lote: cada subconjunto é visitado `[juizo]`.

**Precedência.** Marcar subconjuntos num vetor de 2^n bits é a forma direta de enumerar todos os subconjuntos; não
foi feita busca de literatura para esta variante `[NÃO LIDO]`.

## 14. Benchmark: força bruta, primos-mod, peneira-bits e ramificação (acréscimo de 2026-11-01)

**Pergunta do Guilherme.** A peneira olha todos os 2^n conjuntos, mas o custo por operação dela pode compensar?

`node experimentos/benchmark-quatro-metodos.js` (teto de 10000 ms por método; PASSOU: os quatro dão o mesmo
clique máximo nos 1024 grafos de 5 vértices, em 300 grafos G(10, 0.5) e em todos os casos medidos que não estouraram).
Força bruta e primos-mod vão de cima para baixo por tamanho e param no primeiro clique. "Ramificação" é ramificar e
podar com limite por coloração gulosa (família MCQ de Tomita); não é um resolvedor de ponta.

| grafo | força bruta ms | primos-mod ms | peneira-bits ms | ramificação nós | ns/op bruta | ns/op primos | ns/op peneira |
|---|---|---|---|---|---|---|---|
| G(20, 0.5) | 54.0 | 1327.8 | 1.0 | 10 | 52.6 | 1292.9 | 0.8 |
| G(24, 0.9) | 84.5 | estourou | 9.3 | 14 | 17.3 | 3288.6 | 1.7 |
| G(27, 0.5) | 1878.8 | estourou | 275.5 | 18 | 14.0 | 5699.9 | 1.1 |
| G(27, 0.9) | 968.0 | estourou | 59.4 | 41 | 14.4 | 6526.1 | 1.1 |
| Moon–Moser 27 | 1940.9 | estourou | 55.5 | 10 | 15.2 | 6500.4 | 1.2 |

A ramificação mediu 0.0 ms (abaixo da resolução impressa) em todos os casos.

**Leitura.**
- Contra a força bruta, a peneira compensa: a operação dela (um AND em 32 subconjuntos de uma vez) custa perto de
  1 ns, contra perto de 14 ns por subconjunto da força bruta, e ela ganhou em todos os grafos de 20 vértices ou mais,
  menos G(24, 0.5) (399.5 ms contra 239.0 ms; uma rodada só, sem repetição, ponto a reconferir).
- Primos-mod tem o mesmo número de operações da força bruta e cada uma custa centenas de vezes mais (BigInt).
- A ramificação vence as três por ordens de grandeza: ela não visita os 2^n conjuntos.
- A peneira para em n = 30 neste script (2^n bits de memória).

**Limites.** Uma semente por família, uma rodada por método, tempo de relógio em JavaScript. Nada sobre n grande.

## 15. Peneira sem repetição: construir em vez de apagar (acréscimo de 2026-11-01)

**Pedido do Guilherme.** Melhorar a peneira da §13 diminuindo ou zerando as repetições. Na peneira antiga, um
subconjunto com várias arestas ausentes é apagado uma vez por aresta ausente.

**Peneira por dobra.** O vetor de bits é construído um vértice por vez, em vez de começar cheio e ser apagado:
B_0 = {vazio}; ao chegar o vértice k, B_{k+1} = B_k ∪ { T ∪ {k} : T em B_k e T ⊆ N(k) }.
Prova curta: T ∪ {k} é clique ⟺ T é clique e todos os vértices de T são vizinhos de k. Cada palavra de 32 bits é
escrita no máximo uma vez (o destino w + 2^(k−5) é único para cada par k, w), e só se leem as palavras cujo número
é subconjunto dos vizinhos anteriores de k. Repetição zero, e o trabalho deixa de ser (arestas ausentes) × 2^(n−2).
Com a ordem por degenerescência (tirar sempre o vértice de menor grau), cada vértice tende a ter poucos vizinhos
anteriores.

`node experimentos/peneira-sem-repeticao.js` (PASSOU; a dobra dá o vetor de cliques exato nos 1024 grafos de 5
vértices, e todos os métodos dão o clique máximo da força bruta em 900 grafos de 8, 10 e 12 vértices):

| grafo | repetição na antiga | ops antiga | ms antiga | ops dobra | ops dobra + degenerescência | ms dobra + degen. | nós ramificação |
|---|---|---|---|---|---|---|---|
| G(27, 0.5) | 41.75 | 251658240 | 244.5 | 7838 | 1824 | 0.2 | 18 |
| G(30, 0.3) | 73.75 | 3321888768 | 3624.6 | 1466 | 544 | 1.0 | 13 |
| G(30, 0.5) | 52.50 | 2390753280 | 3176.1 | 156593 | 5370 | 1.6 | 32 |
| G(30, 0.9) | 9.27 | 461373440 | 711.7 | 7544416 | 3554308 | 11.9 | 25 |
| Moon–Moser 30 | 7.51 | 402653184 | 479.0 | 14380476 | 8651268 | 24.6 | 11 |

"Repetição" = bits apagados ÷ bits distintos apagados na peneira antiga.

**Leitura.**
- A dobra derruba o trabalho da peneira por ordens de grandeza em todos os casos medidos; a maior queda é no grafo
  ralo, onde a antiga mais repetia.
- A degenerescência diminuiu as operações em todos os casos menos G(27, 0.9) (480260 contra 338404 na ordem natural).
- O trabalho da dobra é proporcional ao número de cliques (cada palavra escrita guarda pelo menos um), então ela vira
  uma listagem de todos os cliques em lotes de 32. A ramificação continua visitando menos nós, porque poda pelo
  limite de cores e não lista os cliques pequenos.
- O vetor ainda ocupa 2^n bits de memória (n ≤ 30 neste script), mas só uma parte pequena é tocada.

**Precedência.** Construir os cliques vértice por vértice, com T ∪ {k} quando T ⊆ N(k), é a programação dinâmica
sobre subconjuntos; listar todos os cliques na ordem por degenerescência aparece na literatura de listagem de
cliques (Chiba–Nishizeki; Eppstein–Löffler–Strash) `[NÃO LIDO — atribuição de memória, nenhum texto aberto]`.
A forma em palavras de 32 bits com o vetor de 2^n bits não foi procurada.

## 16. Peneira por dobra com corte por cores (acréscimo de 2026-11-01)

**Ideia.** Na dobra da §15, uma palavra criada no passo k guarda cliques cujo maior vértice é k, e eles só podem
crescer com N⁺(k), os vizinhos de k que vêm depois. Um clique precisa de uma cor por vértice, então
tamanho final ≤ tamanho atual + χ⁺(k), onde χ⁺(k) é o número de cores de uma coloração gulosa de G[N⁺(k)]. Quando
pop(número da palavra) + maior popcount dentro dela + χ⁺(k) ≤ recorde, a palavra não é escrita. O recorde começa com
um clique guloso a partir de cada vértice.

**Segundo ajuste, necessário.** A primeira versão podava, mas ainda varria todas as palavras possíveis, inclusive
as vazias, e o trabalho não caía. A versão final guarda a lista das palavras não vazias e, a cada vértice, percorre a
lista ou enumera os subconjuntos de vizinhos, o que for menor.

`node experimentos/peneira-com-poda.js` (PASSOU; dobra com e sem poda = força bruta em 2000 grafos de 5 a 14 vértices
com densidades 0.3 a 0.95, e = ramificação nos casos de 30 vértices):

| grafo | ω | dobra sem poda (ops) | dobra + poda, ordem natural (ops) | palavras guardadas sem / com poda | nós da ramificação |
|---|---|---|---|---|---|
| G(30, 0.3) | 4 | 544 | 155 | 186 / 5 | 13 |
| G(30, 0.5) | 6 | 3909 | 473 | 644 / 169 | 32 |
| G(30, 0.7) | 9 | 52684 | 4303 | 9436 / 1969 | 38 |
| G(30, 0.9) | 16 | 994948 | 12947 | 278080 / 15665 | 25 |
| G(30, 0.95) | 20 | 5820420 | 30 | 2949120 / 1 | 21 |
| Moon–Moser 30 | 10 | 685147 | 30 | 248832 / 1 | 11 |

"ops" = palavras de 32 bits lidas. "Palavras guardadas com poda" é da ordem por degenerescência.

**Leitura.**
- O corte reduz o trabalho da dobra em todos os casos medidos; nos grafos muito densos e no Moon–Moser, o clique
  guloso já acha o máximo e o corte apaga quase tudo (30 leituras).
- Com poda, a ordem natural fez menos leituras que a degenerescência em todos os casos menos G(30, 0.3) e os dois
  em que ambas leem 30.
- A ramificação ainda visita menos nós que a dobra lê palavras em G(30, 0.5), 0.7 e 0.9. Cada nó custa mais (uma
  coloração inteira), então o que vale é o tempo; no relógio a ramificação ficou entre 0.0 e 0.1 ms e a dobra com poda
  na ordem por degenerescência entre 0.0 e 2.8 ms.
- O clique guloso inicial (perto de n³ passos) não entra em "ops".
- Continua limitada a n ≤ 30 (inteiros de 32 bits, vetor de 2^n bits).

**Precedência.** Corte por coloração é o de Tomita (MCQ/MCS) e limite por vértice tirado em ordem lembra o algoritmo
de Östergård (Cliquer) `[NÃO LIDO — atribuição de memória]`. A combinação com o vetor de bits da dobra não foi procurada.

## 17. Dobra local: sem o vetor de 2^n bits (acréscimo de 2026-11-01)

**Ideia.** Todo clique tem um vértice "último" k na ordem por degenerescência, e o resto dele está em N⁻(k), os
vizinhos de k que vêm antes. Então ω(G[C]) = max_k 1 + ω(G[N⁻(k) ∩ C]). Quando N⁻(k) tem até L vértices, ele é
resolvido pela dobra com poda da §16 num vetor local de 2^L bits, reaproveitado. Quando é maior, ele é dividido de
novo do mesmo jeito. O vértice k é pulado quando 1 + (cores de uma coloração gulosa de N⁻(k)) não passa o recorde.

`node experimentos/dobra-local.js 20 30000` (PASSOU; = força bruta em 600 grafos de 8 a 14 vértices, = ramificação em
60 grafos de 40 vértices e em todos os casos abaixo que não estouraram):

| grafo | ω | dobra local ms | divisões | folhas | ramificação ms | nós da ramificação |
|---|---|---|---|---|---|---|
| G(100, 0.5) | 10 | 5.4 | 77 | 15 | 1.7 | 505 |
| G(100, 0.7) | 15 | 55.3 | 642 | 51 | 10.8 | 5716 |
| G(100, 0.9) | 30 | 1022.0 | 2321 | 30 | 58.8 | 25740 |
| G(200, 0.5) | 11 | 146.3 | 2118 | 187 | 13.6 | 10973 |
| G(200, 0.7) | 19 | 5848.9 | 30396 | 22 | 556.7 | 317515 |
| G(200, 0.9) | ? | estourou | 37888 | 40 | estourou | 10070016 |

Com L = 28 (`node experimentos/dobra-local.js 28 10000`) o tempo quase não muda: G(200, 0.7) 5716.5 ms, G(100, 0.9)
916.8 ms.

**Leitura.**
- O limite de 30 vértices caiu: a dobra local resolve grafos de 200 vértices, com a mesma resposta da ramificação.
- Ela perdeu no relógio em todos os grafos de 50 vértices ou mais, por 2 a 27 vezes.
- Quase todo o trabalho fica nas divisões, não nas folhas: nos grafos densos, N⁻(k) raramente cai abaixo de L, então
  a peneira quase não é usada. Folha maior (L = 28) não mudou isso.
- Ela faz menos divisões do que a ramificação faz nós, mas cada divisão custa mais aqui: ordem e coloração usam
  testes de aresta um a um, O(m²), sem bitsets. Parte da diferença é implementação, não algoritmo `[juizo]`; não medido.

**Precedência.** Dividir pelo último vértice com limite por subproblema é a estrutura do algoritmo de Östergård
(Cliquer) e da "Russian doll search" `[NÃO LIDO — atribuição de memória]`.

## 18. Dobra local com bits: a perda era da ideia ou da implementação? (acréscimo de 2026-11-01)

**O que mudou em relação à §17.** Os vértices são renumerados uma vez pela ordem de degenerescência, então "vem
antes" vira "índice menor" e N⁻(k) ∩ C sai de um AND por palavra, em vez de reordenar cada subproblema (O(m²)). A
coloração do corte passa a ser feita em bitsets e para assim que as cores bastam para não pular. A folha é a mesma.

`node experimentos/dobra-local-bits.js 20 30000` (PASSOU; = força bruta em 600 grafos de 8 a 14 vértices, = ramificação
em 60 grafos de 40 e 30 de 70 vértices; mesmos grafos, mesmas sementes de dobra-local.js):

| grafo | dobra local ms (§17) | dobra local com bits ms | ramificação ms | razão (bits ÷ ramificação) |
|---|---|---|---|---|
| G(100, 0.7) | 55.3 | 9.9 | 6.3 | 1.59 |
| G(100, 0.9) | 1022.0 | 74.4 | 54.7 | 1.36 |
| G(200, 0.5) | 146.3 | 23.8 | 12.3 | 1.94 |
| G(200, 0.7) | 5848.9 | 871.5 | 562.1 | 1.55 |
| G(200, 0.9) | estourou | estourou | estourou | - |

**Leitura.**
- A maior parte da perda da §17 era implementação: com bits, a dobra local ficou de 5 a 14 vezes mais rápida nos
  quatro casos da tabela.
- Ela ainda perde para a ramificação, agora por um fator entre 1.31 e 1.94 nos grafos de 100 e 200 vértices com
  densidade 0.5 ou mais (e empata em G(100, 0.1), razão 0.99).
- Nos grafos de 50 vértices as razões são maiores (2.46 a 17.28), mas os tempos ficam em 0.2 ms ou menos, perto da
  resolução do relógio.
- O resto da diferença vem de a dobra fazer mais divisões com limite mais fraco: a ramificação recolore em cada nó,
  e a dobra usa uma ordem global fixa `[juizo]`.

## 19. Ordem pelas cores dentro de cada pedaço: o que a peneira acrescenta (acréscimo de 2026-11-01)

**Ideia.** Em cada pedaço C, colorir G[C] de forma gulosa e pôr os vértices na ordem das cores. Se k está na posição
i com cor c_i, os vizinhos de k que vêm antes só têm cores menores que c_i, então um clique com k e esses vizinhos tem
no máximo c_i vértices. Isso dá um corte de graça: pula k quando c_i ≤ recorde. Pedaço com até L vértices vai para a
peneira da §16. Foram medidas duas direções. A **crescente** vai da cor 1 para a última, que é a direção da dobra. A
**decrescente** vai da última cor para a 1 e tira cada vértice depois de usado: é a ramificação MCQ, e com L = 0 deve
reproduzi-la. Com L > 0, ela isola o que a peneira nas folhas acrescenta.

`node experimentos/dobra-cores.js 30000` (PASSOU; as 4 variantes = força bruta em 600 grafos de 8 a 14 vértices e =
ramificação em 40 grafos de 70 vértices; mesmos grafos de dobra-local.js). Cada célula: ms (nós).

| grafo | ramificação MCQ | decrescente, L=0 | decrescente, L=20 | crescente, L=20 |
|---|---|---|---|---|
| G(100, 0.9) | 50.7 (25740) | 39.9 (25740) | 39.4 (25673) | 122.6 (79188) |
| G(200, 0.5) | 14.1 (10973) | 10.7 (10973) | 29.2 (10792) | 33.0 (14410) |
| G(200, 0.7) | 537.2 (317515) | 406.8 (317515) | 426.8 (317112) | 557.6 (404217) |
| G(300, 0.5) | 135.3 (92148) | 97.4 (92148) | 193.3 (91554) | 241.4 (108389) |
| G(300, 0.7) | 20595.1 (9664433) | 14767.1 (9664433) | 14905.8 (9664144) | 17990.9 (11662385) |

**Leitura.**
- "Decrescente, L=0" fez exatamente o mesmo número de nós da ramificação MCQ em todos os casos: é a mesma busca. Ela
  foi mais rápida no relógio só porque o laço de coloração começa na palavra do vértice; é implementação.
- A peneira nas folhas quase não tira nós: em G(300, 0.7), de 9664433 para 9664144 (289 a menos). No relógio ela
  empatou ou piorou; em G(200, 0.5) e G(300, 0.5), L = 20 levou perto do dobro do tempo de L = 0.
- A direção crescente (a da dobra) fez mais nós que a decrescente em todos os casos medidos, por exemplo
  11662385 contra 9664433 em G(300, 0.7). Achar cliques grandes cedo (começando pela última cor) poda mais.
- Conclusão desta linha `[juizo]`: o ganho veio todo da ordem pelas cores, que é a ideia da ramificação. Com ela no
  lugar, a peneira não acrescenta nada medível em grafos de 100 a 300 vértices. Ela fica útil sozinha em grafos de até
  perto de 30 vértices (§15–§16).

**Precedência.** Ordem pelas cores com corte c_i ≤ recorde é a MCQ de Tomita e Seki (2003) `[NÃO LIDO — atribuição de
memória]`.

## 20. Regras de exclusão para uma abordagem nova (acréscimo de 2026-11-01)

**Pedido do Guilherme.** Ele quer voltar ao conceito inicial: usar os índices para achar os cliques, porque no papel
o problema está todo escrito, e primos-mod faz uma relação direta entre cliques e arestas. Na visão dele, para bater
todos os algoritmos que existem é preciso uma abordagem nova, e essa abordagem tem regras de exclusão (o que não
fazer). Esta seção levanta essas regras a partir do que este lab mediu ou provou. Cada regra diz o que exclui, a
evidência e onde ela está.

### A. Regras sobre a representação

**X1. Não trocar só a codificação.** Primo por aresta, bits e mdc guardam a mesma informação: um conjunto. Mudar de
um para o outro não muda quantos candidatos são conferidos, só o preço de cada conferência. Evidência: na §14,
primos-mod conferiu o mesmo número de subconjuntos que a força bruta, com custo entre 1292.9 e 6526.1 ns por conferência,
contra 14.0 a 52.6 ns da força bruta. O lab legado já tinha medido o mesmo (N-008; `primos-vs-bits-2026-10-29.md`).

**X2. Não contar como "uma operação" algo cujo número cresce com o grafo.** A multiplicação única do triângulo
(§12) funciona, mas o produto tem 2998780 bits para n = 60. Uma operação sobre um número de tamanho n³ não é uma
operação de tempo constante.

**X3. Não pré-calcular a resposta e chamar isso de consulta.** O número da camada L_m e a tabela do mod (§11) dão
a resposta numa conta só, mas montar o número ou a tabela já é resolver o problema. O custo só muda de lugar.

### B. Regras sobre a lógica

**X4. Um teste "E" não responde um "OU".** Um mod confere se UM clique candidato está inteiro (todas as arestas
dele, um E). "Existe clique de tamanho k" é um OU sobre todos os candidatos. Prova na §11: um único N mod K = 0 que
servisse para todo grafo exigiria K dividindo o conjunto de arestas de cada candidato. A interseção desses conjuntos
é vazia, então K = 1. Qualquer abordagem nova precisa de um mecanismo para o OU que não seja passar candidato por
candidato.

**X5. Não somar remoções por aresta sem tratar a sobreposição.** Tirar uma aresta do K5 remove 1 3 3 1 cliques
(quem contém as duas pontas). Tirar duas remove 2 5 4 1, não 2 6 6 2, porque os cliques com as duas arestas
cairiam duas vezes (`removidos.js 45,15`, scratchpad da sessão de 2026-11-01). Contar pelas arestas exige
inclusão–exclusão, que tem um termo por grupo de arestas ausentes.

**X6. Não confiar em regra de escolha sem prova.** Na §10, "o vértice de maior grau está num clique máximo" falhou
736 vezes, "mais triângulos" falhou 173 e "menor grau fica fora" falhou 7342. Só sobreviveram as regras com prova
curta (P1–P4).

### C. Regras sobre o trabalho

**X7. Não visitar todos os 2^n subconjuntos, nem em lote.** A peneira das §13–§14 custa perto de 1 ns por palavra,
o mais barato de todos os métodos, e mesmo assim perdeu: em G(27, 0.5) ela leu 251658240 palavras, e a ramificação
visitou 18 nós.

**X8. Não fazer o mesmo trabalho duas vezes.** A peneira antiga apagava cada bit entre 9.27 e 73.75 vezes nos grafos
aleatórios de 30 vértices (§15). Construir em vez de apagar zerou a repetição e cortou o trabalho por ordens de grandeza.

**X9. Não listar todos os cliques para achar o maior.** A subida por candidatos e a dobra custam um passo por clique
que existe, e o grafo completo de 24 vértices tem 16777215 cliques (§13). Clique pequeno que não pode bater o
recorde não deve ser construído.

**X10. Não crescer de baixo para cima sem um limite.** Na §19, a direção crescente fez mais nós que a decrescente
em todos os grafos, por exemplo 11662385 contra 9664433 em G(300, 0.7). Achar cedo um clique grande é o que deixa o
corte trabalhar.

**X11. Não gastar mais conferindo do que a busca economiza.** A redução P1 + P3 da §10 piorou nos grafos ralos:
em G(30, 0.3), de 761 para 6981 conferências. No Moon–Moser ela ajudou, de 332235 para 1176.

### D. Regras sobre a medição

**X12. Não julgar pelo relógio sem contar operações.** Na §18 a dobra ficou de 5 a 14 vezes mais rápida só por
implementação. Na §19, "decrescente, L=0" fez o mesmo número de nós da ramificação e ainda assim foi mais rápida no
relógio. Tempo sozinho mistura ideia com código.

**X13. Não declarar vitória em grafos fáceis.** Grafos aleatórios ralos são resolvidos em microssegundos por
qualquer método decente. Os casos que separam métodos são os densos e os de muitos cliques máximos (G(200, 0.9) estourou
o teto de 30 s em todos os métodos da §17 à §19; Moon–Moser tem 3^(n/3) cliques maximais).

**X14. Não comparar só com o algoritmo que nós escrevemos.** A ramificação deste lab é a MCQ, de 2003. "Bater todos os
algoritmos" exige comparar com os resolvedores de ponta (família MCS, BBMC, MoMC, LMC) nos grafos de teste públicos
(DIMACS, BHOSLIB) `[NÃO LIDO — nomes de memória; nenhum foi rodado]`.

### E. Regras vindas da teoria (não medidas aqui)

**X15. Não esperar um algoritmo subexponencial no pior caso.** Sob a Hipótese do Tempo Exponencial (ETH), clique
máximo não tem algoritmo 2^{o(n)} `[NÃO LIDO — resultado conhecido, citado de memória]`. Então "bater todos" quer
dizer uma de duas coisas: uma base exponencial menor no pior caso, ou ganhar de verdade numa família grande e bem
definida de grafos. Prometer as duas ao mesmo tempo sem prova cai em §2.2 do AGENTS.md.

**X16. Não reinventar a visão pelas arestas ausentes sem comparar.** "Cada aresta ausente proíbe pegar as duas
pontas" é exatamente cobertura de vértices no grafo complemento: o clique máximo é o complemento da menor cobertura
das arestas ausentes. Essa visão tem algoritmos parametrizados conhecidos `[NÃO LIDO]`, e uma abordagem nova pelos
índices das arestas precisa se medir contra eles.

### O que sobra permitido

O que as regras deixam aberto `[juizo]`: um mecanismo para o OU que não passe candidato por candidato (X4); um limite
superior mais forte que as cores e barato de calcular (X10, X11); e estrutura aritmética do próprio grafo, como nos
grafos de Paley, onde a contagem por camada tem fórmula fechada (lab `sato-tate-vertical-cliques`). Isso é lista de
direções, não hipótese testada.

**Nota de 2026-11-01:** a versão viva destas regras, atualizada à medida que a pesquisa avança, está em
[[research/labs/clique-maximo-espacos/regras-de-exclusao.md]]. Esta seção fica como registro datado da primeira versão.

## 21. Repetição de arestas por camada (acréscimo de 2026-11-02)

**Pergunta do Guilherme.** Na camada K3 do grafo de 5 vértices da página, cada aresta aparece 3 vezes. Como fica a
tabela de repetições em 6 vértices?

**Regra.** No grafo completo K_n, uma aresta aparece em C(n−2, k−2) cliques da camada K_k. Prova curta: as duas
pontas estão fixas, e os outros k−2 vértices do clique são escolhidos entre os n−2 que sobram.

`node experimentos/repeticoes-arestas.js 6 3` (PASSOU; contagem direta = fórmula em todas as camadas; com `5 3` dá
3 vezes em K3, como na página):

| camada | cliques | arestas por clique | aparições de aresta | vezes que cada aresta aparece |
|---|---|---|---|---|
| K2 | 15 | 1 | 15 | 1 |
| K3 | 20 | 3 | 60 | 4 |
| K4 | 15 | 6 | 90 | 6 |
| K5 | 6 | 10 | 60 | 4 |
| K6 | 1 | 15 | 15 | 1 |

A coluna das repetições (1 4 6 4 1) é a linha 4 do triângulo de Pascal. É a mesma conta do §20 X5: tirar uma aresta
remove exatamente essas aparições, uma por camada. O script também lista, para a camada pedida, em quais cliques cada
índice de aresta aparece.

## 22. Onde a dobra gasta: o gargalo (acréscimo de 2026-11-02)

**Pergunta do Guilherme.** A dobra (§15–§16) acha os cliques sem repetição. Onde fica o gargalo?

`node experimentos/gargalo-dobra.js` (a mesma dobra de peneira-com-poda.js, com lista de palavras vivas e ordem natural,
instrumentada; grafos de 30 vértices):

| grafo | ω | leituras | vazias | cliques guardados | tamanho com mais cliques | cliques menores que ω | vértice mais caro |
|---|---|---|---|---|---|---|---|
| G(30, 0.5) | 6 | 2911 | 2206 (75.8%) | 1367 | 3 (549) | 1363 (99.7%) | v29: 20.6% |
| G(30, 0.7) | 9 | 26789 | 19013 (71.0%) | 21189 | 5 (6614) | 21161 (99.9%) | v29: 22.1% |
| G(30, 0.9) | 16 | 759084 | 404312 (53.3%) | 1755761 | 9 (376865) | 1755747 (100.0%) | v29: 28.3% |
| Moon–Moser 30 | 10 | 262132 | 131056 (50.0%) | 1048575 | 8 (295245) | 989526 (94.4%) | v29: 37.5% |

Cliques guardados por tamanho, de 1 até ω, em G(30, 0.9):
30 398 3098 15824 56184 143281 267416 368796 376865 284415 156947 62115 17028 3037 313 14.

Com o corte por cores (mesmo script), as leituras caem para 473, 4303, 12947 e 30. Mesmo assim, de 34.1% a 66.2% delas
ainda acham palavra vazia nos três aleatórios, e de 98.5% a 100.0% dos cliques guardados são menores que ω.

**Leitura.**
1. **O gargalo principal são os degraus do meio.** Quase todos os cliques guardados (de 94.4% a 100.0%) são menores
   que o clique máximo. Eles só servem de degrau para construir os maiores. A contagem por tamanho tem a forma de
   uma linha do triângulo de Pascal: sobe, faz pico no meio e desce. Em G(30, 0.9) o pico é o tamanho 9, com 376865
   cliques, contra 14 cliques do tamanho máximo, 16. É a mesma forma da §21 (1 4 6 4 1): o meio é a parte grossa.
2. **O segundo gargalo é ler palavra vazia.** De 50.0% a 75.8% das leituras sem corte não acham nada. A dobra
   pergunta "tem clique aqui que pode ganhar o vértice k?" em lugares onde a resposta é não.
3. **O último vértice é o mais caro.** Na ordem natural, o vértice 29 tem mais vizinhos antes dele, então concentra
   de 20.6% a 37.5% das leituras.

A repetição foi zerada (§15), mas a dobra continua obrigada a construir cada degrau antes de subir (regra X9 em
[[research/labs/clique-maximo-espacos/regras-de-exclusao.md]]).

## 23. Dá para pular o meio? (acréscimo de 2026-11-02)

**Pergunta do Guilherme.** A §22 mostrou que a dobra gasta quase tudo nos degraus do meio. Dá para chegar a um
clique grande sem construir todos os degraus menores? Esta é a direção 1 de
[[research/labs/clique-maximo-espacos/regras-de-exclusao.md]]: um mecanismo para o OU.

`node experimentos/pular-o-meio.js` (PASSOU; as três buscas = ramificação MCQ em 600 grafos de 10, 16 e 20
vértices e em todos os casos abaixo). Quatro formas, cada uma contando o que constrói:

- **(0) Subida:** linha de base, um objeto por clique.
- **(1) Limites que se encontram:** o clique guloso (de baixo) é igual ao número de cores gulosas (de cima)? Se for,
  ω está provado sem nenhum degrau.
- **(2) Descida pelas ausentes:** começa com todos os vértices. Enquanto houver aresta ausente {u,v}, ramifica em
  "tira u" ou "tira v". Nunca constrói clique pequeno. Limite: |S| − (emparelhamento guloso de ausentes) ≥ ω(S).
- **(3) Meio-a-meio com tabela do OU:** divide em A e B, monta f[S] = ω(G[S]) para todo S ⊆ B com
  f[S] = max(f[S − v], 1 + f[S ∩ N(v)]), e para cada clique T de A faz uma consulta: |T| + f[B ∩ N(T)]. Uma consulta
  responde "qual o maior clique que completa T dentro de B", um OU sobre todos os candidatos de B sem listá-los.

| grafo | ω | guloso / cores | (0) cliques | (2) conjuntos | (3) cliques de A + tabela | nós da ramificação |
|---|---|---|---|---|---|---|
| G(30, 0.3) | 4 | 4 / 6 | 306 | 8442135 | 69 + 32768 | 13 |
| G(30, 0.5) | 6 | 6 / 10 | 1367 | 620633 | 128 + 32768 | 32 |
| G(30, 0.7) | 9 | 9 / 12 | 21189 | 19233 | 689 + 32768 | 38 |
| G(30, 0.9) | 16 | 16 / 18 | 1755761 | 209 | 4079 + 32768 | 25 |
| G(30, 0.95) | 20 | 20 / 20 (fecha) | 23721983 | 51 | 16383 + 32768 | 21 |
| G(30, 0.5) + K12 plantado | 12 | 12 / 13 | 10928 | 6811 | 416 + 32768 | 23 |
| Moon–Moser 30 | 10 | 10 / 10 (fecha) | 1048575 | 1048577 | 1023 + 32768 | 11 |

Nos 600 grafos pequenos, os limites se encontraram em 226.

**Leitura.**
1. **Sim, dá para pular o meio, de três jeitos, cada um com um preço.**
   - (1) Quando os limites se encontram, nada é construído. Aconteceu em 226 de 600 grafos pequenos, em G(30, 0.95) e
     no Moon–Moser. Quando não se encontram, não diz nada.
   - (2) A descida pula o meio por cima. Em G(30, 0.95) visitou 51 conjuntos, contra 23721983 cliques da subida. Mas
     ela é o espelho da subida: explode no grafo ralo (8442135 em G(30, 0.3)) e não ganha no Moon–Moser (1048577). O
     custo dela cresce com quantos vértices ficam fora do clique máximo; o da subida, com quantos cliques existem.
   - (3) O meio-a-meio é o único que ficou estável em todas as famílias: 0.1 a 0.2 ms. A tabela f é um mecanismo para
     o OU que funciona: uma consulta troca uma lista inteira de candidatos.
2. **O preço do OU é a tabela.** Ela tem 2^|B| entradas (32768 aqui), não importa o grafo. É a regra X3 pela metade:
   o custo muda de lugar, mas para um expoente de n/2 em vez de n.
3. **A ramificação ainda visitou menos objetos** em todos os casos (11 a 38 nós). Nenhuma das três formas bate a
   ramificação aqui.
4. Medido só até 30 vértices (inteiros de 32 bits). Nada sobre n grande.

**Precedência.** Meio-a-meio com tabela sobre subconjuntos é a ideia dos algoritmos exatos de 2^(n/2) para conjunto
independente máximo (Tarjan–Trojanowski, 1977; Robson) `[NÃO LIDO — atribuição de memória]`. A descida pelas ausentes
é ramificação de cobertura de vértices no complemento (regra X16) `[NÃO LIDO]`.

## 24. Arestas ordenadas por conectividade (acréscimo de 2026-11-02)

**Proposta do Guilherme.** Ordenar as arestas da maior conectividade para a menor. Ao encontrar um clique, excluir da
lista de verificação todos os candidatos de mesmo tamanho e menores.

**Como foi implementada.** Conectividade da aresta uv = |N(u) ∩ N(v)|, os vizinhos comuns (triângulos que passam por
ela). Um clique com uv tem no máximo 2 + |N(u) ∩ N(v)| vértices. As arestas vão para uma fila, da maior para a menor.
Para cada aresta, a busca com cores acha o maior clique que a contém, aceitando só cliques maiores que o recorde.
Depois a aresta sai do grafo, e nenhum clique é visto duas vezes. A busca para quando 2 + conectividade da próxima ≤
recorde. Na variante "atualizada", a conectividade é recalculada no grafo que sobrou antes de buscar.

`node experimentos/arestas-ordenadas.js 30000` (PASSOU; = força bruta em 1200 grafos de 6 a 14 vértices, = ramificação
em 40 grafos de 70 vértices e em todos os casos abaixo que terminaram):

| grafo | ω | arestas | olhadas (fixa) | ms (fixa) | buscas (atualizada) | ms (atualizada) | ms ramificação |
|---|---|---|---|---|---|---|---|
| G(100, 0.9) | 30 | 4448 | 4448 | 105.6 | 2000 | 105.6 | 38.0 |
| G(200, 0.7) | 19 | 14024 | 14024 | 404.7 | 7823 | 468.0 | 375.4 |
| G(300, 0.7) | 20 | 31560 | 31560 | 18119.3 | 18017 | 19246.4 | 14804.9 |
| G(300, 0.7) + K40 | 40 | 31783 | 31783 | 99.2 | 16247 | 197.8 | 83.8 |
| Moon–Moser 60 | 20 | 1710 | 1710 | 0.9 | 853 | 1.5 | 0.0 |

**Por que a parada não disparou.** `node experimentos/limite-vizinhos-comuns.js`, nos mesmos grafos:

| grafo | ω | menor limite 2 + comuns | mediana | arestas com limite ≤ ω |
|---|---|---|---|---|
| G(100, 0.5) | 10 | 13 | 28 | 0 de 2531 |
| G(100, 0.9) | 30 | 68 | 81 | 0 de 4448 |
| G(200, 0.7) | 19 | 73 | 100 | 0 de 14024 |
| G(300, 0.7) | 20 | 115 | 149 | 0 de 31560 |

**Leitura.**
- A regra "achou um clique de tamanho s, tira da lista quem não pode passar de s" está certa, e é a mesma poda que a
  ramificação já faz.
- O que falhou foi o número usado para ordenar e cortar. Vizinhos comuns é um limite fraco: ficou acima de ω em todas
  as arestas medidas, então nenhuma aresta saiu da lista pela regra. A versão fixa olhou todas as arestas.
- A versão atualizada abriu busca em perto de metade das arestas (2000 de 4448; 18017 de 31560), mas gastou mais
  tempo recalculando.
- A ramificação ganhou em todos os casos. Ela usa as cores como limite, e as cores chegam perto de ω.
- Virou a regra X17 em [[research/labs/clique-maximo-espacos/regras-de-exclusao.md]].

**Precedência.** Busca de clique por aresta, com limite por triângulos ou por k-truss, aparece na literatura
`[NÃO LIDO — atribuição de memória]`.

## 25. Descida pelas ausentes: qual aresta escolher, e os dois lados (acréscimo de 2026-11-02)

**Pedido do Guilherme.** Desenvolver o jeito 2 da §23: dividir o grafo em dois a partir da falta de uma aresta e
seguir até achar o primeiro clique. A pergunta é qual aresta escolher para achar o maior clique. E fazer o mesmo no
grafo contrário, atacando dos dois lados ao mesmo tempo.

**Como o lado contrário entra.** No complemento, cada aresta de G vira uma ausente. A mesma descida no complemento
acha conjuntos independentes de G, e um clique de G usa no máximo um vértice de cada conjunto independente. Então
partir S em conjuntos independentes dá um limite de cima: ω(S) ≤ número de partes. A coloração gulosa é essa partição.
O lado de G sobe o recorde (cliques achados), o lado contrário desce o limite, e a busca para quando os dois se
encontram.

**Regras de escolha medidas** (busca em profundidade; a primeira folha é o "primeiro clique"):
- R0: primeira ausente pela ordem dos índices; ramos "tira u" / "tira v" (a da §23).
- R1: u = vértice com mais ausentes, v = o vizinho ausente dele com mais ausentes; "tira u" primeiro.
- R2: ramifica no vértice u de R1: "tira u" ou "fica u", e "fica u" tira todos os vizinhos ausentes de u de uma vez.
- R3: R2 + reduções com prova curta da §10: vértice sem ausente fica (P1); se u tem uma só ausente {u,w}, algum
  clique máximo tem u, então w sai (P2).
- R4: R3, mas escolhe u com menos ausentes (> 0) e tenta "fica u" primeiro.

`node experimentos/descida-dois-lados.js` (PASSOU; todas as variantes = ramificação MCQ em 600 grafos de 12, 16 e 20
vértices e nos grafos de 30):

| variante | primeiro clique = ω (de 600) | média de nós até provar |
|---|---|---|
| R0 + emparelhamento | 22 | 2294.0 |
| R1 + emparelhamento | 472 | 2425.0 |
| R2 + emparelhamento | 472 | 22.1 |
| R3 + emparelhamento | 549 | 11.6 |
| R4 + emparelhamento | 544 | 24.1 |
| R3 + cores | 549 | 11.4 |
| R4 + cores | 544 | 8.3 |

Grafos de 30 vértices (primeiro clique / nós até ele / nós até achar ω / nós até provar):

| grafo | ω | nós da ramificação | R0 + emparelhamento | R4 + cores |
|---|---|---|---|---|
| G(30, 0.5) | 6 | 32 | 2/29/74407/620633 | 6/6/6/59 |
| G(30, 0.7) | 9 | 38 | 2/29/490/19233 | 9/9/9/139 |
| G(30, 0.9) | 16 | 25 | 10/21/109/209 | 16/1/1/1 |
| G(30, 0.95) | 20 | 21 | 17/14/45/51 | 20/1/1/1 |
| G(30, 0.5) + K12 | 12 | 23 | 3/28/6810/6811 | 12/6/6/11 |
| Moon–Moser 30 | 10 | 11 | 10/21/21/1048577 | 10/11/11/21 |

**Leitura.**
1. **Qual aresta escolher.** A aresta da ordem dos índices (R0) é a pior: o primeiro clique só foi o maior em 22 de
   600 grafos. Escolher pelo vértice com mais ausentes (R1) sobe para 472. As reduções P1/P2 (R3) sobem para 549.
2. **O que mais pesou não foi a aresta, foi ramificar no vértice.** De R1 para R2 a média de nós caiu de 2425.0 para
   22.1. "Fica u" tira todos os vizinhos ausentes de u de uma vez, em vez de um por vez.
3. **O lado contrário ajuda a provar.** No Moon–Moser, com R3 e R4, o limite pelas cores levou a prova de 2047 nós
   para 21 (na saída completa).
4. **Contra a ramificação:** R4 + cores visitou menos nós em G(30, 0.9) (1 contra 25), G(30, 0.95) (1 contra 21) e no
   clique plantado (11 contra 23). Visitou mais em G(30, 0.5) (59 contra 32), G(30, 0.7) (139 contra 38) e no
   Moon–Moser (21 contra 11). Um nó aqui custa as reduções P1/P2 além da coloração, então nó não é tempo. Tempo não
   foi medido, e tudo isto é até 30 vértices.
5. Em G(30, 0.9) e G(30, 0.95) as reduções P2 em cadeia sozinhas levaram ao clique máximo no primeiro nó.

**Precedência.** Ramificar no vértice com "fica u ⇒ tira os vizinhos ausentes" é a ramificação clássica de cobertura
de vértices no complemento, e P1/P2 são reduções de grau 0 e 1 dessa linha `[NÃO LIDO — atribuição de memória]`.
Coloração como limite é a da MCQ (Tomita) `[NÃO LIDO]`.

## 26. Descida pelas ausentes no relógio, de 50 a 200 vértices (acréscimo de 2026-11-02)

**Pedido do Guilherme.** Medir tempo, não só nós, e em grafos maiores que 30 vértices, para saber se a vitória da
descida nos densos da §25 é de verdade.

`node experimentos/descida-tempo.js 30000` (PASSOU; R3 e R4 = ramificação em 90 grafos de 40 e 45 de 70 vértices e
em todos os casos abaixo que não estouraram). Mesmas regras R3 e R4 da §25, com limite pelas cores e bitsets de
qualquer tamanho; a ramificação é a MCQ de dobra-local.js. Cada célula: ms (nós).

| grafo | ω | ramificação MCQ | descida R3 + cores | descida R4 + cores |
|---|---|---|---|---|
| G(50, 0.9) | 22 | 0.2 (95) | 0.1 (23) | 0.9 (265) |
| G(100, 0.5) | 10 | 0.8 (505) | 2.5 (1723) | 2.6 (1563) |
| G(100, 0.7) | 15 | 5.7 (5716) | 15.3 (7947) | 60.9 (31013) |
| G(100, 0.9) | 30 | 50.9 (25740) | 80.2 (11935) | 22361.3 (5811617) |
| G(100, 0.95) | 45 | 46.2 (9795) | 1.2 (175) | 5630.0 (721247) |
| G(200, 0.5) | 11 | 21.7 (10973) | 95.3 (35459) | 127.4 (47535) |
| G(200, 0.7) | 19 | 603.7 (317515) | 1926.3 (513801) | 8339.3 (1747589) |
| G(200, 0.9) | ? | estourou (9466880) | estourou (4351744) | estourou (5613056) |
| G(100, 0.5) + K20 | 20 | 0.1 (140) | 0.3 (147) | 0.1 (29) |
| G(200, 0.5) + K30 | 30 | 1.4 (883) | 1.6 (323) | 0.4 (65) |
| Moon–Moser 90 | 30 | 0.0 (31) | 0.2 (61) | 0.2 (61) |

**Leitura.**
1. **A vitória nos densos é de verdade, mas estreita.** A descida R3 ganhou no relógio em G(100, 0.95): 1.2 ms
   contra 46.2 ms. Ganhou também em G(50, 0.9), por pouco. Em G(100, 0.9) já perdeu: 80.2 ms contra 50.9 ms, mesmo
   visitando menos nós (11935 contra 25740), porque cada nó faz as reduções P2 além da coloração.
2. **A R4 ganhou nos cliques plantados:** em G(200, 0.5) + K30, 0.4 ms contra 1.4 ms. Ir direto em direção a um
   clique ("fica u" primeiro) acha o clique escondido cedo. Mas nos densos aleatórios ela explode: 22361.3 ms em
   G(100, 0.9).
3. **Nos grafos médios a ramificação ganhou sempre:** G(100, 0.5), G(100, 0.7), G(200, 0.5), G(200, 0.7) e o
   Moon–Moser.
4. G(200, 0.9) e G(200, 0.95) estouraram o teto de 30 s nos três métodos.
5. Os nós da descida custam mais que os da ramificação. Comparar só nós (§25) exagerou a vantagem, como a regra
   X12 previa.

**O que isto sugere** `[hipotese]`: R3 e R4 ganham em regiões diferentes (denso aleatório × clique escondido), e a
ramificação no meio. Uma escolha de regra por nó, conforme a densidade do pedaço, poderia juntar as três. Não testado.

## 27. Do centro para o topo e a base (acréscimo de 2026-11-02)

**Ideia do Guilherme.** Não sair do topo nem da base, mas do centro em direção aos dois. E, como a linha de Pascal
não tem um centro só em certa paridade, dividir esses grafos em dois menores por uma aresta ausente.

**Paridade, conferida.** Com a camada K0, a linha de n vértices tem n + 1 números. O grafo **ímpar** tem dois centros
(5v: 1 5 10 10 5 1; 7v: 1 7 21 35 35 21 7 1), e o **par** tem um (4v: 1 4 6 4 1; 6v: 1 6 15 20 15 6 1). O Guilherme
escreveu "par"; a divisão foi aplicada ao ímpar. Tirar u ou tirar v de uma aresta ausente {u,v} deixa dois grafos de
n − 1 vértices, que é par, com um centro só. (Comando: `node -e` com C(n,k) para n = 4..7, saída na sessão de
2026-11-02.)

**Como foi lido.** Fazer primeiro, na camada do centro k = ⌈n/2⌉, a pergunta D(k): "existe clique com pelo menos k
vértices?". Se sim, a resposta está acima; se não, abaixo; e segue em busca binária. D(k) é a ramificação MCQ com
recorde inicial k − 1, parando no primeiro clique de k vértices.

`node experimentos/centro-para-fora.js 20000` (PASSOU; as quatro estratégias dão o mesmo ω em 160 grafos de 15, 16,
25 e 26 vértices e em todos os casos abaixo).

**(1) Onde está o difícil.** Nós para responder D(k) em cada camada:

| grafo | ω | k = ω − 1 | k = ω | k = ω + 1 | k = ω + 2 | k = centro |
|---|---|---|---|---|---|---|
| G(51, 0.5) | 7 | sim, 7 | sim, 24 | não, 28 | não, 14 | K26: não, 1 |
| G(51, 0.9) | 22 | sim, 39 | sim, 30 | não, 109 | não, 40 | K26: não, 1 |
| G(100, 0.7) | 14 | sim, 128 | sim, 1301 | não, 2678 | não, 1319 | K50: não, 1 |

**(2) Total de nós** (ms entre parênteses):

| grafo | ω | MCQ | centro | centro do intervalo [guloso, cores] | ímpar dividido por aresta |
|---|---|---|---|---|---|
| G(100, 0.7) | 15 | 3365 (6.7) | 4068 (9.1) | 5784 (18.0) | 4068 (22.2) |
| G(100, 0.9) | 31 | 70887 (264.5) | 70781 (213.2) | 80042 (176.1) | 70781 (140.5) |
| G(101, 0.7) | 15 | 2460 (3.2) | 3914 (5.5) | 3440 (5.2) | 6449 (8.4) |
| G(101, 0.9) | 31 | 44136 (148.9) | 58887 (116.9) | 48757 (109.5) | 101724 (231.5) |
| Moon–Moser 63 | 21 | 22 (0.0) | 69 (0.1) | 0 (0.2) | 74 (0.1) |

(Em grafo par, "ímpar dividido" é igual a "centro".)

**Leitura.**
1. **O centro de Pascal não é onde o problema é difícil.** A pergunta no centro (K26, K50) foi respondida com 1 nó,
   porque as cores já mostram que não cabe. O difícil fica logo acima de ω: provar que não existe clique de
   ω + 1 vértices custou mais que qualquer outra camada nos três grafos (28, 109 e 2678 nós). O "centro" do
   problema é ω, não n/2. O centro de Pascal é a camada com mais subconjuntos, mas num grafo quase nenhum deles é
   clique.
2. **Partir do centro não bateu a ramificação em nós.** A busca binária empatou ou fez mais nós que a MCQ, porque
   ela também precisa responder a pergunta difícil em ω + 1, e às vezes repete trabalho em perguntas vizinhas.
3. **Dividir o ímpar por uma aresta ausente dobrou o trabalho** nos grafos de 51 e 101 vértices. Em G(101, 0.9):
   101724 nós contra 58887 sem dividir. Os dois grafos menores repetem quase toda a busca.
4. Em G(100, 0.9) e G(101, 0.9) algumas estratégias fizeram quase os mesmos nós que a MCQ em menos ms. Com o mesmo
   número de nós, a diferença de relógio é ruído de medição ou de compilação do JavaScript (regra X12), não ganho
   da ideia.
5. "Centro do intervalo [guloso, cores]" acertou de primeira no Moon–Moser (0 nós: os limites se encontram).

**Precedência.** Busca binária em k sobre a decisão "existe k-clique" é a redução padrão de otimização para decisão
`[NÃO LIDO]`. A dificuldade concentrada perto do limiar é o fenômeno de transição de fase em problemas
NP-completos `[NÃO LIDO — atribuição de memória]`.

## 28. Busca por metades nas camadas, pergunta a pergunta (acréscimo de 2026-11-02)

**Desenho do Guilherme.** Sem dividir o grafo (§27, X20). Perguntar na camada central se existe clique daquele
tamanho. Se existe, procurar acima, na camada 3/4; se não, abaixo, na camada 1/4; sempre dividindo por dois.

`node experimentos/busca-por-metades.js` (PASSOU; = ramificação em 180 grafos de 12, 20 e 30 vértices). Cada
pergunta: camada, resposta, nós gastos.

| grafo | ω | perguntas | total | K_ω + K_{ω+1} | MCQ de uma vez |
|---|---|---|---|---|---|
| G(51, 0.5) | 7 | K26 não 1, K13 não 1, K7 sim 24, K10 não 8, K8 não 28 | 62 | 24 + 28 = 52 | 48 |
| G(51, 0.9) | 22 | K26 não 1, K13 sim 20, K19 sim 20, K22 sim 30, K24 não 40, K23 não 109 | 220 | 30 + 109 = 139 | 183 |
| G(100, 0.7) | 14 | K51 não 1, K26 não 9, K13 sim 128, K19 não 218, K16 não 1319, K14 sim 1301, K15 não 2678 | 5654 | 1301 + 2678 = 3979 | 3482 |
| G(100, 0.9) | 31 | K51 não 1, K26 sim 28, K38 não 181, K32 não 56257, K29 sim 2053, K30 sim 6578, K31 sim 12261 | 77359 | 12261 + 56257 = 68518 | 70887 |
| Moon–Moser 60 | 20 | K31 não 1, K16 sim 21, K23 não 1, K19 sim 21, K21 não 1, K20 sim 21 | 66 | 21 + 1 = 22 | 21 |

**Leitura.**
1. **A divisão por dois acha ω em poucas perguntas:** de 5 a 7 nestes grafos.
2. **Perguntas longe de ω são quase de graça.** O centro (K26, K51) e o 1/4 ou 3/4 longe do limiar custaram de 1 a
   28 nós, com uma exceção: K38 em G(100, 0.9), 181 nós.
3. **Duas perguntas são obrigatórias e caras:** "existe K_ω?" (sim) e "existe K_{ω+1}?" (não). A busca por metades
   sempre termina fazendo as duas, porque é assim que ela confirma a resposta. Em G(100, 0.9) só elas somaram 68518
   dos 77359 nós.
4. **A MCQ de uma vez custa perto da soma dessas duas** (70887 contra 68518 em G(100, 0.9); 3482 contra 3979 em
   G(100, 0.7)). Ela também acha um K_ω e prova que não há K_{ω+1}, só que numa passada. A busca por metades acrescenta
   as perguntas de fora, então fica igual ou um pouco acima. No Moon–Moser, 66 contra 21.
5. **Conclusão** `[juizo]`: o caminho por metades está certo e é o mais curto em número de perguntas, mas o custo
   não está no caminho, está nas duas perguntas do limiar. Para bater a ramificação, o que precisa ficar mais barato
   é responder "existe K_{ω+1}?" com "não". Isso confirma a regra X19.

**Precedência.** Busca binária sobre a versão de decisão `[NÃO LIDO]`, como na §27.

## 29. Tetos mais fortes para a pergunta cara, "existe K_{ω+1}?" (acréscimo de 2026-11-02)

**Continuação da §28.** Quase todo o custo está em provar que não existe clique de ω + 1 vértices. Aqui se testam
tetos mais fortes que as cores gulosas nessa pergunta. Como na decisão o alvo k é conhecido, dá para usar o núcleo:
com tam vértices escolhidos, faltam r = k − tam, e um candidato com menos de r − 1 vizinhos entre os candidatos nunca
entra.

- T0: cores gulosas (MCQ), a linha de base.
- T1: T0 + núcleo com alvo.
- T2: cores DSATUR (pinta primeiro o vértice que já vê mais cores) + núcleo.
- T3: cores gulosas com recoloração (MCS: o vértice que passaria do limite tenta trocar de classe) + núcleo.

`node experimentos/teto-limiar.js 60000` (PASSOU; D(ω) = sim e D(ω+1) = não com os quatro tetos em 160 grafos de 12
a 45 vértices e em todos os casos abaixo). Cada célula: nós (ms).

| grafo | pergunta | T0 cores | T1 + núcleo | T2 DSATUR | T3 recolore |
|---|---|---|---|---|---|
| G(100, 0.7) | K15 não | 2678 (5.4) | 2664 (5.1) | 684 (124.2) | 1491 (9.6) |
| G(100, 0.9) | K32 não | 56257 (86.6) | 56211 (132.2) | 423 (97.4) | 15938 (293.2) |
| G(200, 0.5) | K12 não | 10472 (9.4) | 10362 (15.4) | 3816 (208.6) | 6831 (39.3) |
| G(200, 0.7) | K20 não | 216041 (317.3) | 216015 (485.2) | 39074 (4833.3) | 117338 (1709.9) |
| G(150, 0.9) | K37 não | 3540871 (7737.7) | 3540870 (10519.4) | 101797 (27699.1) | 1298400 (40563.7) |
| G(200, 0.5) + K30 | K31 não | 21 (0.1) | 21 (0.1) | 15 (11.7) | 15 (0.8) |
| Moon–Moser 90 | K31 não | 1 (0.0) | 1 (0.0) | 1 (0.3) | 1 (0.0) |

**Leitura.**
1. **O núcleo com alvo quase não corta** nos grafos aleatórios: em G(150, 0.9), de 3540871 para 3540870 nós. Neles
   os graus são parecidos e todos ficam acima do mínimo, então ninguém sai.
2. **A coloração melhor corta muito.** Com DSATUR, a pergunta K32 em G(100, 0.9) caiu de 56257 para 423 nós, e K37
   em G(150, 0.9) de 3540871 para 101797. A prova do "não" depende de quão justa é a coloração.
3. **Mas DSATUR, do jeito que está escrito aqui, é lento:** usa listas e mapas, não bits, e o relógio piorou em quase
   todos os casos (G(150, 0.9): 27699.1 ms contra 7737.7). Só em G(100, 0.9) ficou perto (97.4 contra 86.6). Pela
   regra X12, isso mistura ideia com código: o corte é real, o preço por nó é da implementação.
4. A recoloração fica no meio: de 2 a 4 vezes menos nós, e mais lenta no relógio.
5. Clique plantado e Moon–Moser já eram fáceis (1 a 21 nós) com qualquer teto.

**O que isto sugere** `[hipotese]`: uma DSATUR em bitsets, ou DSATUR só nos nós de cima da árvore (onde cada corte
poupa uma subárvore inteira) e cores gulosas embaixo, pode transformar o corte em ganho de relógio.

**Precedência.** Recoloração (Re-NUMBER) é da MCS de Tomita et al.; DSATUR é de Brélaz (1979); tetos por coloração
mais fortes, com raciocínio de MaxSAT, aparecem em MaxCLQ, LMC e MoMC `[NÃO LIDO — atribuição de memória]`.

## 30. Placar novo: passos no pior caso (acréscimo de 2026-11-02)

**Critério do Guilherme** (registrado em [[research/labs/clique-maximo-espacos/regras-de-exclusao.md]]): solução
elegante e geral, com o menor número de passos no **pior** caso; tempo é só pista. Esta seção troca o placar: em vez
de média ou famílias escolhidas, mede o máximo de passos de cada método sobre os grafos de cada tamanho.

`node experimentos/pior-caso.js` (PASSOU; os seis métodos deram o mesmo ω em todos os grafos rotulados de 3 a 7
vértices).

**(1) Pior caso exato** (todos os grafos rotulados; 2097152 grafos em n = 7). Célula: maior número de passos.

| n | força bruta | subida | MCQ | MCQ-DSATUR | descida R3 | metades |
|---|---|---|---|---|---|---|
| 3 | 5 | 7 | 4 | 4 | 3 | 8 |
| 4 | 12 | 15 | 5 | 5 | 5 | 10 |
| 5 | 27 | 31 | 6 | 6 | 7 | 18 |
| 6 | 58 | 63 | 8 | 7 | 9 | 21 |
| 7 | 121 | 127 | 10 | 8 | 11 | 24 |

Razão pior(7)/pior(6): força bruta 2.09, subida 2.02, MCQ 1.25, MCQ-DSATUR 1.14, descida R3 1.22, metades 1.14.

**(2) Busca adversarial** (troca uma aresta por vez e fica com a troca se os passos não caem; dá só um limite de
BAIXO para o pior caso). Célula: passos do pior grafo achado.

| n | força bruta | subida | MCQ | MCQ-DSATUR | descida R3 | metades |
|---|---|---|---|---|---|---|
| 10 | 1014 | 1023 | 18 | 13 | 13 | 33 |
| 14 | 16354 | 16383 | 92 | 20 | 25 | 80 |
| 18 | 261992 | 262143 | 157 | 29 | 49 | 141 |

**Leitura.**
1. **Força bruta e subida dobram a cada vértice** (razões perto de 2): o pior caso delas é 2^n. O pior da subida é
   sempre o grafo completo, e o da força bruta o grafo sem arestas.
2. **Pelo novo placar, a melhor peça medida é a ramificação com coloração DSATUR**: o menor pior caso em n = 6, 7, 10,
   14 e 18 (8 passos em n = 7; 29 no pior grafo achado com n = 18). Em seguida vem a descida R3 (49 em n = 18).
3. **A busca por metades perde para a MCQ simples nos tamanhos pequenos** (24 contra 10 em n = 7) e empata perto
   de n = 18 (141 contra 157).
4. **Ressalva central: o que é um passo.** Aqui um passo é um nó, uma pergunta ou um clique listado. Um nó da
   MCQ-DSATUR faz uma coloração inteira, mais cara que a gulosa, e um nó da descida faz as reduções P2. Para o pior caso
   valer como placar entre métodos diferentes, o passo precisa ser uma operação elementar igual para todos (por
   exemplo, operações sobre uma palavra de bits ou consultas de aresta). Ainda não medido. *(Nota de 2026-11-02:
   medido na §31, e o placar muda.)*
5. O lado (2) é só limite de baixo: a busca adversarial pode não ter achado o grafo mais difícil.

## 31. Placar refeito com passo elementar igual para todos (acréscimo de 2026-11-02)

Ordem do Guilherme ("Sim, refaça") para fechar a ressalva 4 da §30.

**O passo.** Uma consulta "o vértice x está no conjunto A?", onde A é um conjunto de vértices ou a vizinhança de um
vértice. Toda operação sobre um conjunto X custa |X| passos: X ∩ N(v), X − N(v), X ∩ Y, X − Y e contar |X|. Tirar o
menor elemento, pôr ou tirar um vértice custa 1. Assim a palavra de 32 bits (32 consultas de uma vez) não dá vantagem
a nenhum método: o passo é da ideia, não da máquina. Contar só consultas de aresta não serviria — ler as n(n−1)/2
arestas uma vez e calcular de graça depois daria n² para qualquer método. Por isso o cálculo sobre conjuntos também é
cobrado, inclusive dentro das colorações, das reduções P2 e das perguntas da busca por metades.

`node experimentos/pior-caso-passos.js` (PASSOU; os seis métodos deram o mesmo ω em todos os grafos rotulados de 3 a
7 vértices). Métodos iguais aos da §30; a DSATUR foi reescrita para calcular os graus uma vez por nó.

**(1) Pior caso exato** (todos os grafos rotulados). Célula: maior número de passos (ω do pior grafo).

| n | força bruta | subida | MCQ | MCQ-DSATUR | descida R3 | metades |
|---|---|---|---|---|---|---|
| 3 | 19 (ω=1) | 11 (ω=3) | 31 (ω=3) | 83 (ω=3) | 57 (ω=1) | 62 (ω=3) |
| 4 | 57 (ω=1) | 26 (ω=4) | 54 (ω=4) | 174 (ω=4) | 140 (ω=1) | 108 (ω=4) |
| 5 | 151 (ω=1) | 57 (ω=5) | 85 (ω=5) | 315 (ω=5) | 266 (ω=1) | 255 (ω=5) |
| 6 | 391 (ω=2) | 120 (ω=6) | 125 (ω=6) | 517 (ω=6) | 444 (ω=1) | 375 (ω=6) |
| 7 | 988 (ω=2) | 247 (ω=7) | 175 (ω=7) | 791 (ω=7) | 683 (ω=1) | 525 (ω=7) |

Razão pior(n)/pior(n−1), n = 4..7: força bruta 3.00 2.65 2.59 2.53; subida 2.36 2.19 2.11 2.06; MCQ 1.74 1.57 1.47
1.40; MCQ-DSATUR 2.10 1.81 1.64 1.53; descida R3 2.46 1.90 1.67 1.54; metades 1.74 2.36 1.47 1.40.

**(2) Busca adversarial** (mesma subida de morro da §30, agora maximizando passos; só limite de BAIXO).

| n | força bruta | subida | MCQ | MCQ-DSATUR | descida R3 | metades |
|---|---|---|---|---|---|---|
| 10 | 10221 (ω=1) | 2036 (ω=10) | 469 (ω=6) | 2155 (ω=10) | 1575 (ω=3) | 1015 (ω=5) |
| 14 | 242395 (ω=6) | 32752 (ω=14) | 926 (ω=4) | 5649 (ω=14) | 4820 (ω=1) | 3556 (ω=14) |
| 18 | 5994740 (ω=7) | 524268 (ω=18) | 11560 (ω=8) | 11703 (ω=18) | 10130 (ω=5) | 17791 (ω=8) |

**Leitura.**
1. **O placar virou.** Por nós (§30) a MCQ-DSATUR ganhava; por passos ela é a segunda pior no exato de n = 7 (791,
   contra 175 da MCQ simples). O nó dela é barato em número e caro em trabalho: o pior grafo dela é o **completo**
   (ω = n em todas as linhas), justamente o grafo mais fácil, onde ela gasta uma coloração inteira por nó.
2. **No exato, a MCQ simples tem o menor pior caso em n = 7** (175) e a menor razão de crescimento, junto com a busca
   por metades (1.40 nas duas em n = 7). Até n = 6 a subida (listar cliques) ainda ganha, porque o custo dela por
   clique é 1 passo; a partir de n = 7 o 2^n dela passa na frente.
3. **A descida R3 paga caro no grafo sem arestas** (ω = 1 é o pior dela de 3 a 7 vértices): cada vértice tem todas
   as ausentes, e as reduções P2 e a escolha do vértice com mais ausentes varrem tudo em cada nó.
4. **No adversarial de n = 18, descida R3, MCQ e MCQ-DSATUR ficam na mesma faixa** (10130, 11560, 11703). A busca é
   fraca: a MCQ em n = 14 parou em 926, menos que o dobro do valor de n = 10, o que indica morro raso e não pior
   caso. Esta linha não ordena os três.
5. **Força bruta e subida seguem exponenciais** (razões perto de 2.5 e 2).

**Consequência para o critério do Guilherme.** Contado com passo justo, nenhuma peça nova bate a MCQ simples no pior
caso exato medido. O que custa caro em cada método é o trabalho dentro do nó (coloração, reduções), não o número de
nós. Regra registrada como X23 em [[research/labs/clique-maximo-espacos/regras-de-exclusao.md]].

## 32. Cores herdadas: colorir só na raiz (acréscimo de 2026-11-02)

Ordem do Guilherme ("pode seguir") depois da §31, que mostrou que o caro é o trabalho dentro do nó.

**Hipótese testada.** A MCQ recolore do zero em todo nó, e isso custa por volta de |P| por cor. Ao ramificar no
vértice v da cor c, o filho pode **herdar** as classes de cor 1..c−1 do pai, cortadas por N(v). Cada classe cortada
continua sem arestas por dentro, então segue sendo uma coloração válida do filho, e o número de classes não vazias
segue sendo um teto para o clique. O corte custa a soma dos tamanhos das classes, que é o mesmo P ∩ N(v) que a MCQ já
paga. Três variantes: **MCQ** (recolore sempre), **herda** (colore só na raiz) e **herda+rec** (herda e recolore só
quando a herdada não poda).

Precedência: cota superior herdada ou incremental provavelmente já existe na literatura de clique máximo
`[NÃO LIDO — não procurado]`. Nada aqui é reivindicado como novo.

`node experimentos/cores-herdadas.js` (PASSOU; os três deram o ω da força bruta em todos os grafos rotulados de 3 a 7
vértices e nos grafos finais do adversarial). Passo elementar igual ao da §31.

**(1) Pior caso exato.** Célula: passos (ω do pior grafo, nós).

| n | MCQ | herda | herda+rec |
|---|---|---|---|
| 3 | 31 (ω=3, 4) | 21 (ω=3, 4) | 49 (ω=3, 4) |
| 4 | 54 (ω=4, 5) | 32 (ω=4, 5) | 82 (ω=4, 5) |
| 5 | 85 (ω=5, 6) | 45 (ω=5, 6) | 125 (ω=5, 6) |
| 6 | 125 (ω=6, 7) | 60 (ω=4, 8) | 179 (ω=6, 7) |
| 7 | 175 (ω=7, 8) | 84 (ω=4, 12) | 245 (ω=7, 8) |

Razão pior(n)/pior(n−1), n = 4..7: MCQ 1.74 1.57 1.47 1.40; herda 1.52 1.41 1.33 1.40; herda+rec 1.67 1.52 1.43 1.37.

**(2) Busca adversarial** (limite de BAIXO).

| n | MCQ | herda | herda+rec |
|---|---|---|---|
| 10 | 544 (ω=6, 17) | 158 (ω=4, 19) | 595 (ω=6, 15) |
| 14 | 1789 (ω=7, 37) | 1157 (ω=6, 181) | 1127 (ω=14, 15) |
| 18 | 10004 (ω=8, 209) | 2880 (ω=7, 439) | 5933 (ω=8, 130) |

**(3) Pista, não placar:** média em G(n, p), 20 grafos por célula. Em G(30, 0.9): MCQ 4278 passos e 32 nós; herda
2006 passos e 115 nós; herda+rec 4618 passos e 34 nós. Nas seis células medidas (n = 24 e 30; p = 0.5, 0.7, 0.9) a
herda tem menos passos e mais nós que a MCQ.

**Leitura.**
1. **Colorir só na raiz gasta cerca de metade dos passos no pior caso exato** (84 contra 175 em n = 7) e menos em
   todas as linhas do adversarial (2880 contra 10004 em n = 18). Ela abre mais nós (12 contra 8 em n = 7), mas cada
   nó é muito mais barato.
2. **Até aqui o ganho é um fator constante, não um crescimento menor**: em n = 7 a razão é 1.40 nas duas. Um fator
   de 2 não muda a classe do pior caso.
3. **Recolorir "só quando precisa" piora o pior caso exato** (245 contra 175): quando a herdada não poda, a
   recoloração custa o mesmo que na MCQ, e o teste da herdada vem por cima.
4. **O risco da herda está em n grande**: o teto herdado só cai quando uma classe esvazia, então nós fundos ficam com
   teto frouxo. Em G(30, 0.9) a herda já abre 115 nós contra 32 da MCQ. Não medido acima de 31 vértices (as máscaras
   deste script têm 32 bits).
5. A MCQ desta seção dá 175 em n = 7, igual à §31, mas no adversarial de n = 18 deu 10004 contra 11560 na §31: aqui
   o filho é montado só com as classes anteriores, e a subida de morro achou outro grafo.

**Próximo teste** `[juizo]`: medir a herda acima de 31 vértices, com vetor de palavras, para ver se a explosão de nós
come o ganho por nó. *(Nota de 2026-11-02: medido na §33; come.)*

## 33. Cores herdadas acima de 31 vértices (acréscimo de 2026-11-02)

Ordem do Guilherme ("Sim, mede"). Mesmos MCQ e herda da §32, agora com conjuntos em vetor de palavras e o mesmo passo
elementar (operação sobre X custa |X| elementos, não palavras).

`node experimentos/cores-herdadas-grande.js` (PASSOU: 2000 grafos aleatórios de 7 vértices conferidos contra força
bruta; MCQ e herda deram o mesmo ω em todo grafo onde as duas terminaram; teto de 3000000 nós por execução).

**(1) G(n, p)**, 5 grafos por célula. Razão = passos somados da herda ÷ passos somados da MCQ.

| | p = 0.5 | p = 0.7 | p = 0.9 |
|---|---|---|---|
| n = 40 | 0.71 | 0.89 | 0.68 |
| n = 60 | 0.88 | 1.02 | 1.48 |
| n = 80 | 1.00 | 1.31 | 3.34 |
| n = 100 | 1.12 | 1.69 | herda estourou o teto nos 5 grafos |

Em G(100, 0.9) a MCQ terminou com média de 51494558 passos e 79284 nós; a herda passou de 3000000 nós nos 5. Em
G(80, 0.9) a herda abriu em média 749407 nós contra 12187 da MCQ.

**(2) Moon–Moser** (complemento de n/3 triângulos): a herda ganha e o ganho cresce. Em MM(75), 4050 contra 35550
passos, com 76 nós nas duas. Aqui a coloração gulosa da raiz já é exata (cada triângulo vira uma cor), então herdar
não perde nada.

**(3) Adversarial curto** (2 partidas × 300 trocas; limite de BAIXO): n = 24 e 32 a herda ganha (8610 contra 13578;
60117 contra 95985); em n = 40 perde por quase 5 vezes (1299976 contra 267890 passos, 98353 contra 2050 nós).

**Leitura.**
1. **A hipótese da §32 cai no critério do Guilherme.** O ganho por nó vale até uns 40 vértices; daí para cima, nos
   grafos densos, os nós explodem mais rápido que o ganho. O pior caso, que é o que conta, é justamente onde ela perde
   (n = 40 adversarial; p = 0.9 em n ≥ 60).
2. **Por quê** `[juizo]`: o teto herdado só cai quando uma classe esvazia por inteiro. A MCQ recolore e reagrupa os
   vértices que sobraram em menos cores. Em grafo denso as classes são pequenas e quase nunca esvaziam, então o teto
   herdado fica preso perto do teto da raiz.
3. **Moon–Moser não salva a hipótese**: é uma família onde a gulosa da raiz já é exata, e ganhar numa família é o que a
   X22 proíbe usar como argumento.
4. Fica de pé o que a §31 mostrou: o custo está dentro do nó. Mas economizar a coloração sem perder a poda não saiu
   de graça aqui. Regra registrada como X24 em [[research/labs/clique-maximo-espacos/regras-de-exclusao.md]].

## 34. Cruzar matrizes para validar cliques, em 5 vértices (acréscimo de 2026-11-02)

Pergunta do Guilherme: "precisamos usar matrizes, existe alguma forma de cruzar as matrizes para validar cliques?
comece por um grafo pequeno como 4 ou 5v". A é a matriz de adjacência, I a identidade, ∘ o produto elemento a
elemento, x o vetor indicador do conjunto S.

`node experimentos/matrizes-pequeno.js` (grafo sem {0,1} e {2,3}) e `node experimentos/matrizes-pequeno.js 01`
(grafo sem {0,1}): PASSOU nos dois, com cada cruzamento conferido contra a força bruta.

| cruzamento | o que responde | no grafo sem {0,1} |
|---|---|---|
| (a) xᵀ(A+I)x = \|S\|² | S é clique? | contou 1 5 9 7 2 0 cliques de K0 a K5, igual à força bruta; {0,2,3,4} dá 16 = 4², clique |
| (b) (A+I)x | quem pode entrar em S (posição = \|S\|) | S = {0,2,4} dá [3 2 3 3 3]: só o 3 entra |
| (c) A² ∘ A e traço(A³)/6 | triângulos por aresta e no total | 7 triângulos; a aresta 23 está em 3 |
| (d) linha_i ∘ linha_j, depois cᵀAc/2 | K4 que contêm a aresta ij | 23, 24 e 34 estão em 2 K4; soma/6 = 2 |
| (e) matriz B de arestas × arestas, B[e][f] = 1 se e ∪ f é K4 | K4 no total | matriz 9×9, soma 12, 12/6 = 2 K4 |

No grafo sem {0,1} e {2,3} as mesmas contas deram 1 5 8 4 0 0, e (b) marcou {0,2,4} como maximal (vetor [3 2 3 2 3]).

**Leitura** `[juizo]`.
1. **Sim, dá para validar clique só com matriz**, e de dois jeitos: (a) testa um conjunto, e (b) testa todos os
   candidatos a entrar de uma vez só.
2. **(b) e (d) são a mesma conta que a ramificação já faz.** O produto elemento a elemento de duas linhas é o
   P ∩ N(v) das máscaras de bits; aqui só está escrito como matriz.
3. **O que a matriz traz de novo é (c) e (e): responder para todos os pares de uma vez.** Um produto A·A conta os
   vizinhos comuns de todas as arestas juntas. (e) é a ideia de Nešetřil–Poljak (1985) `[NÃO LIDO — de memória]`:
   para achar K_k, monta a matriz das cliques de tamanho k/3 e procura triângulo nela. Para k fixo é o melhor
   método conhecido `[NÃO LIDO — de memória]`; para o clique máximo, onde k cresce com n, a matriz tem tamanho da
   ordem de C(n, k/3) e o custo continua exponencial.
4. Motzkin–Straus (1965) `[NÃO LIDO — de memória]` é a versão contínua de (a): o máximo de xᵀAx com x ≥ 0 e soma 1
   vale 1 − 1/ω.

## 35. Cruzamentos de matriz no placar de passos (acréscimo de 2026-11-02)

Ordem do Guilherme ("Sim, conta"). Passo elementar igual ao da §31; ler uma entrada de matriz custa 1. Produto de
matrizes ingênuo: conta as entradas que de fato lê. Os cruzamentos (b) e (d) da §34 são a mesma conta da MCQ, então
entram como a própria MCQ. Medidos: **forma (a)** (de cima para baixo, valida cada S por xᵀ(A+I)x = |S|²) e
**triângulo (e)** (para k = 1, 2, …, decide K_k pelo triângulo na matriz de cliques de tamanho perto de k/3, no estilo
de Nešetřil–Poljak `[NÃO LIDO — de memória]`; para no primeiro k sem triângulo).

`node experimentos/matrizes-passos.js` (PASSOU; os três deram o mesmo ω em todos os grafos de 3 a 7 vértices, nos
completos e nos do adversarial).

**(1) Pior caso exato.**

| n | MCQ | forma (a) | triângulo (e) |
|---|---|---|---|
| 3 | 31 | 36 | 86 |
| 4 | 54 | 117 | 262 |
| 5 | 85 | 338 | 889 |
| 6 | 125 | 911 | 3519 |
| 7 | 175 | 2348 | 11317 |

Razão pior(n)/pior(n−1), n = 4..7: MCQ 1.74 1.57 1.47 1.40; forma (a) 3.25 2.89 2.70 2.58; triângulo (e) 3.05 3.39
3.96 3.22.

**(2) Grafo completo.** Em K14: MCQ 889, forma (a) 210, triângulo (e) 78946392 passos (maior matriz com 4008004
entradas).

**(3) Adversarial** (limite de BAIXO): n = 12, MCQ 604, forma (a) 188042, triângulo (e) 15316285.

**Leitura.**
1. **Os cruzamentos de matriz perdem para a MCQ em todo pior caso medido.** Em n = 7, a forma (a) gasta 13 vezes e o
   triângulo (e) 65 vezes os passos da MCQ (2348 e 11317 contra 175). E crescem mais rápido: perto de 2.6 e de 3.2
   por vértice, contra 1.40.
2. **A forma (a) é a força bruta escrita em matriz**: o pior dela é o grafo sem arestas (ω = 1), onde testa todos os
   conjuntos. Só ganha no grafo completo, onde o primeiro conjunto já é clique.
3. **O triângulo (e) paga o tamanho das matrizes.** As linhas são todas as cliques de tamanho k/3, e no grafo cheio
   isso é C(n, k/3), que explode (4008004 entradas em K14). O produto rápido de matrizes, que é o que torna esse
   método o melhor conhecido para k fixo `[NÃO LIDO — de memória]`, troca leituras por contas algébricas e não cabe
   neste modelo de passo. Mesmo com ele, a matriz continua com C(n, k/3) linhas.
4. Matriz é boa para responder **muitas perguntas de uma vez** (todas as arestas, todos os pares). Para o clique
   máximo, a pergunta é uma só, e responder todas junto paga por todas. Regra registrada como X25 em
   [[research/labs/clique-maximo-espacos/regras-de-exclusao.md]].

## Limites declarados

- Amostras pequenas (4 grafos por família na seção 8; uma semente). Nada sobre n assintótico.
- Custos por nível são estimativa de análise, não tempo medido.
- Precedência não varrida; regras R1–R7 e a escada provavelmente estão na literatura.
