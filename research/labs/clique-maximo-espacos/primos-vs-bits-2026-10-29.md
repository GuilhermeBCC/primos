---
id: research.labs.clique-maximo-espacos.primos-vs-bits-2026-10-29
tipo_documento: estudo.relatorio
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-10-29
atualizado_em: 2026-10-29
tipo_enunciado: resultado_computacional
estado_epistemico: em_teste
rigor: R1
fase_estudo: exploratorio
---

# Os primos sabem algo que os bits não sabem? (resultado negativo)

**Autor intelectual:** Guilherme Farias Lima, que escolheu seguir este caminho ("caminho 1")
para decidir se a rotulação por primos dá algum poder sobre o clique máximo além de ser uma
linguagem para conjuntos. O agente (arquiteto, em chat) escreveu o script, rodou e registrou.

**Estado:** exploratório, sem parecer de `revisor-critico` nem de `revisor-integrador`
(`AGENTS.md` §2.5).

**Precedência interna (nota de 2026-10-29, depois de escrito):** este negativo **já tinha sido
medido** em `LAB-INEVITABILIDADE-ESTRUTURAL-PRIMOS-RAMSEY`. No `LOG_PESQUISA.md` legado: o
`TCG_n` "é um grafo de disjunção (`gcd(i,j)=1` ⟺ conjuntos de primos disjuntos)" (l. 459-460), e
`delta_k` "não discrimina o `TCG_n` de um sistema de conjuntos com a mesma incidência" (`N-008`,
l. 555). Aqui o mesmo fato é reproduzido por outro caminho, sem novidade de conteúdo. Ver
[[research/labs/clique-maximo-espacos/lab.md]], seção "Precedência interna".

## Como reproduzir

Em `experimentos/`, com Node (`v26.7.0` na medição):

```
node primos-vs-bits.js
```

## Parte 1 — divisibilidade é operação de conjunto

**Dedução.** Os ids são produtos de primos distintos. Então "p divide id(S)" ⟺ "p ∈ S",
mdc ⟺ interseção e mmc ⟺ união. É uma correspondência exata entre divisores do produto de
todos os primos e subconjuntos dos vértices. Todo algoritmo que só usa dividir, mdc e mmc tem
um gêmeo em bits que faz os mesmos passos.

**Execução.** A mesma busca de clique foi escrita nas duas línguas e rodada em 200 grafos
aleatórios (6 a 18 vértices). Saída:
`mesma_resposta_e_mesmos_passos=200/200`. Em tempo, a versão em primos foi mais lenta em todas
as execuções: 21.2 ms contra 0.7 ms no scratchpad, e 8.9 ms contra 1.0 ms na pasta do lab. O
tempo varia de uma execução para outra; a razão ficou entre 8.9 e 30.3.

## Parte 2 — aritmética que não é divisibilidade

Para isso ajudar, ela teria de usar uma conta que conjuntos não têm. Testei somas de produtos
em todos os 32768 grafos rotulados de 6 vértices (156 classes de isomorfismo). Para cada número
de resumo, a tabela mostra:

- em quantas classes ele muda só por renomear os vértices (ω não muda);
- quantos valores distintos ele assume;
- quantos grafos dividem o valor com outro grafo de ω diferente ("ambíguos").

Nos resumos com "g", os primos menores vão para os vértices de maior grau.

| resumo | muda com rótulo | valores | ambíguos |
|---|--:|--:|--:|
| graus (referência, sem primos) | 0/156 | 102 | 17765 |
| Σ p_u·p_v nas arestas | 154/156 | 619 | 32451 |
| Σ p_u·p_v, primos por grau | 112/156 | 377 | 21144 |
| análogo em bits: Σ 2^(r_u+r_v) | 112/156 | 339 | 24083 |
| Σ L_x, primos por grau | 105/156 | 772 | **759** |
| lista dos conjuntos N[x] (só conjuntos, sem soma) | 105/156 | 818 | **70** |
| Σ de um número **aleatório** por N[x] (3 sementes) | 105/156 | 818 | **70** |
| análogo em bits: Σ 2^(Σ r de N[x]) | 104/156 | 519 | 9368 |

Leitura:

1. **A melhor soma com primos (Σ L_x) é uma versão com perda da lista de conjuntos.** A lista
   dos N[x] deixa 70 grafos ambíguos, e somar os produtos de primos sobe esse número para 759.
2. **Um número aleatório por conjunto faz melhor que o primo.** Com as três sementes, a soma
   aleatória reproduz a lista inteira (818 valores, 70 ambíguos). O produto de primos colide
   mais que um sorteio, porque somas de produtos de primos pequenos coincidem.
3. **Nenhum resumo ficou fixo ao renomear vértices**, exceto os graus. O que a soma de primos
   carrega a mais é, em boa parte, o rótulo, e não o grafo.

## Conclusão (juízo, sobre estes testes)

Neste lab, a rotulação por primos é **tradução**: divisibilidade é teoria dos conjuntos (Parte
1, dedução + 200/200), e as somas testadas funcionam como um "resumo misturado" pior que um
sorteio (Parte 2). Nada aqui indica poder novo sobre o clique máximo vindo dos primos. Os
ganhos reais do lab (filtros por nível, ramificação nas ausentes, binômio corrigido) não
dependem dos primos e funcionam igual com bits.

O que esse negativo **não** fecha: somas, restos e ordens diferentes dos testados, e grafos
cuja estrutura **vem** dos primos (Paley, resíduos quadráticos). Neles a aritmética define as
arestas, em vez de só rotular vértices. Esse é o "caminho 2", que pertence ao lab de Paley.

## Limites

- A Parte 2 é exaustiva só em n=6, com seis resumos aritméticos e um controle.
- A ambiguidade mede informação, não custo. Um resumo injetivo deixaria 0 ambíguos e ainda
  assim não ajudaria a calcular ω.
- O tempo da Parte 1 vem de duas execuções numa máquina.
