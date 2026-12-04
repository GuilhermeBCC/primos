---
id: research.labs.clique-maximo-espacos.literatura-monotono-fatias-2026-12-03
tipo_documento: sintese.nota_tecnica
estado_documental: rascunho
autoria: Guilherme Farias Lima
fonte_autoria: N. Alon e R. B. Boppana (Combinatorica 7(1), 1987); I. Wegener (The Complexity of Boolean Functions, Wiley-Teubner, 1987)
fonte_url: https://eccc.weizmann.ac.il/static/books/The_Complexity_of_Boolean_Functions/
fonte_data: 1987
criado_em: 2026-12-03
atualizado_em: 2026-12-03
---

# Leitura da OP-1056: cota monótona do clique e funções-fatia

> [!aviso] **Os resultados lidos não são deste projeto.** Pedido do Guilherme em chat (2026-12-03): *"pode fazer a
> leitura da OP-1056"*. Lido pelo agente (arquiteto, em chat). Nada passou por `revisor-critico` nem
> `revisor-integrador`.

**Para que serve.** A nota [[research/labs/clique-maximo-espacos/kfloor-parte2-2026-12-03.md]] usava de memória dois
enunciados: (a) a cota monótona do clique, de Razborov e Alon–Boppana; (b) a equivalência entre circuito monótono e
geral nas funções-fatia, de Berkowitz. A [[research/oportunidades/OP-1056-ler-razborov-1985-alon-boppana-1987-e-berkowitz-1982-antes-d.md]]
pediu ler as fontes antes de usar a regra de triagem que sai deles.

## 0. Fontes e profundidade

| fonte | onde | profundidade |
|---|---|---|
| Alon e Boppana, *The monotone circuit complexity of Boolean functions*, Combinatorica 7(1) (1987) 1–22 | PDF na página de N. Alon em Princeton (`web.math.princeton.edu/~nalon/PDFS/Publications/`) | `[LIDO — resumo, §1 (p. 1–2), Teorema 3.9 (p. 12), §5 final (p. 21)]`. Págs. 1–2 lidas como imagem; o resto, pelo texto do OCR do PDF, que é ruidoso |
| Wegener, *The Complexity of Boolean Functions* (1987), cap. 6 | PDF do ECCC (link acima) | `[LIDO — §6.1, §6.10 (p. 180 e 183), §6.11 (Teorema 11.1, p. 189), §6.12 (p. 192), §6.13 (p. 195–200), §6.14 (p. 203–205)]`. Págs. 197–200 e 203–205 lidas como imagem; o resto, pelo texto extraído com `pdftotext -layout` |
| Razborov 1985 (o original) | — | `[NÃO LIDO]`. Lido só como Alon–Boppana (p. 2) e Wegener (§6.10) o resumem |
| Berkowitz 1982 (o original) | — | `[NÃO LIDO]`. Wegener (p. 195) atribui a ele o conceito de pseudocomplemento. Uma busca em 2026-12-03 não achou texto publicado com esse título; um artigo de Wegener de 1984 o cita como comunicação pessoal `[NÃO LIDO — só resultado de busca]` |

Os PDFs ficaram fora do repositório. As páginas citadas acima são as do livro e as da revista, não as do arquivo.

**Limite de data.** As duas fontes são de 1987. O que elas dizem que "não se sabe" vale para 1987. Não foi conferido
se alguém provou depois uma cota monótona não linear para uma fatia explícita.

## 1. (a) A cota monótona do clique

**Modelo.** Circuitos monótonos: portas AND e OR, sem NOT. Em Wegener, C_m(f) é o tamanho sobre a base monótona
{∧, ∨} (§6.1). Alon e Boppana escrevem L⁺(f) (p. 1–2).

**Razborov, como Alon e Boppana o resumem** (p. 2). Para CLIQUE(m, s), com m vértices e cliques de tamanho s:
- L⁺(CLIQUE(m, s)) ≥ m^s (s³ e^s ln m)^(−2s);
- para s fixo, isso dá Ω(m^s / (log m)^(2s));
- para s = ⌊(1/4) ln m⌋, dá m^Ω(log m).

**Alon e Boppana, Teorema 3.9** (p. 12). Se 3 ≤ s ≤ (1/4)(m/log m)^(2/3), então L⁺(CLIQUE(m, s)) é pelo menos uma
expressão da forma (1/8)·(m / (4 s^(3/2) log m))^((√s+1)/2) (o OCR desta linha é ruidoso; a forma está legível na
p. 2). Em particular, para s = ⌊(1/4)(m/log m)^(2/3)⌋, a complexidade monótona é exp(Ω((m/log m)^(1/3))).

**Wegener, Teorema 11.1** (p. 189) traz a mesma cota pelo mesmo método, para 4 ≤ m ≤ (1/4)(n/log n)^(2/3), e diz que
Alon e Boppana melhoraram a análise de Razborov de n^Ω(log n) para exponencial (p. 183).

**Também em Alon e Boppana:**
- aproximar ω é difícil para circuito monótono: distinguir "sem clique de tamanho cerca de (log m)⁴" de "com clique de
  tamanho cerca de m/(8 (log m)³)" custa m^Ω(log m) (p. 2);
- negação pode ajudar muito: Razborov deu cota m^Ω(log m) para o emparelhamento perfeito, que tem circuito polinomial
  com NOT (Hopcroft–Karp) (p. 21).

**Conferência com a nota kfloor-parte2.** O enunciado (a), na forma em que a §3.2 de lá o usa, **está nas fontes**.
Uma precisão: a cota exponencial está provada para s até (1/4)(m/log m)^(2/3), não para s perto de m/2.

## 2. (b) Funções-fatia: a negação quase não ajuda

**Definição** (Wegener, Def. 13.2 e 13.3, p. 195–196). f é uma k-fatia se f(x) = 0 quando x tem menos de k uns, e
f(x) = 1 quando x tem mais de k uns. A k-ésima fatia de f é f^k = (f ∧ T_k) ∨ T_{k+1}, com T_k a função de limiar
"pelo menos k uns".

**O resultado** (Wegener, Teorema 13.1 e Corolário 13.1, p. 196–197; Teorema 13.3, p. 198):
- Em qualquer circuito padrão para uma k-fatia, x̄_i pode ser trocado pela função monótona T_k^(n−1)(X − {x_i}) (o
  "pseudocomplemento", conceito atribuído a Berkowitz (82)).
- Daí: C_m(f^k) ≤ O(C(f^k)) + C_m(k), com C_m(k) o custo monótono de todos esses pseudocomplementos.
- C_m(k) = O(n · min{k, n − k, log² n}).
- Então C_m(f^k) = O(C(f^k) + n log² n), com n o número de variáveis (§6.13, p. 195).

**A consequência, nas palavras do livro** (p. 197): cotas inferiores para a complexidade **monótona** da k-ésima fatia
de alguma f explícita, de tamanho ω(C_m(k)), implicam cota do mesmo tamanho para a complexidade de circuito de f. E
(§6.1, p. 146): como há fatias NP-completas, P ≠ NP poderia ser provado por cotas inferiores monótonas.

**Conferência com a nota kfloor-parte2.** O enunciado (b), na forma em que as §2 e §3.4 de lá o usam, **está na fonte**.
A precisão: o custo extra é **aditivo**, O(N log² N) com N = C(v, 2) variáveis de aresta, não só "um fator polinomial".

## 3. O que a nota kfloor-parte2 não tinha: nem toda fatia do clique é difícil

**A fatia canônica é fácil** (Wegener, Def. 14.1 e Teorema 14.1, p. 203–204). Num grafo com exatamente M = C(m, 2)
arestas, há m-clique se, e só se, essas M arestas formam o m-clique. Isso acontece se, e só se, pelo menos m vértices
têm grau ≥ m − 1. São funções de limiar, ou seja, contagens. Então essa fatia de cl_{n,m} tem circuito de tamanho
O(N), e circuito monótono O(N log N).

**Fatias com poucas arestas são triviais** (Teorema 14.2, p. 204). Se l < C(n/2, 2), a fatia de cl_{n,n/2} com l
arestas é só T_{l+1}^N: um grafo com l arestas não tem n/2-clique.

**A fatia central é tão difícil quanto o clique** (Teorema 14.2, p. 204, devido a Dunne (84)). Para n par e
l ≥ C(n/2, 2), C_m(cl^l_{n,n/2}) ≤ C_m(cl*_{5n,5n/2}), com f* a fatia central. O livro conclui: a fatia central de
cl_{n,n/2} tem circuitos (monótonos) polinomiais se, e só se, cl_{n,n/2} tem circuitos polinomiais, e cl*_{n,n/2} é
NP-completo (p. 204).

**O estado em 1987** (p. 199): *"We do not know of a nonlinear lower bound on the monotone complexity of some
explicitly defined slice function"*, e o método de Razborov não se aplica diretamente a funções-fatia. Para a fatia
central, só uma cota acima de n log² n diria algo sobre circuitos gerais. É o mesmo muro que o pequalnp.com descreve
para o K-FLOOR.

## 4. O que muda na nota kfloor-parte2

1. **§2 e §3.4 ficam de pé**, com a forma exata da §2 acima.
2. **§3.2 fica de pé**, com a faixa de s da §1 acima.
3. **§4 precisa de ressalva.** "Contar não basta para achar ω" é falso na fatia canônica: lá, contar graus acha ω
   exatamente. O que o lab mediu (RAZAO, NUCLEO5, ARESTA5 em G(n,p); Shrikhande contra a torre 4×4) vale para aquelas
   famílias, não para toda fatia. A dificuldade mora em fatias como a central, e o K-FLOOR, ao dizer "para alguma
   l(v)", deixa espaço para escolhê-la.
4. **A regra de triagem da §5 fica de pé.** Ela usa só (a): um método que só combina "este conjunto é clique" com AND
   e OR é um circuito monótono para CLIQUE, e a cota de Alon–Boppana vale para ele.

## 5. O que fica aberto

- O original de Razborov 1985 e o de Berkowitz 1982 não foram lidos. As duas fontes lidas os citam de forma
  coerente entre si.
- A literatura depois de 1987 sobre cotas monótonas em fatias não foi buscada.
