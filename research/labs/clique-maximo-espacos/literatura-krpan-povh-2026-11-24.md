---
id: research.labs.clique-maximo-espacos.literatura-krpan-povh-2026-11-24
tipo_documento: sintese.nota_tecnica
estado_documental: rascunho
autoria: Guilherme Farias Lima
fonte_autoria: Aljaž Krpan e Janez Povh (arXiv:2607.11726v1)
fonte_url: https://arxiv.org/abs/2607.11726
fonte_data: 2026-07-13
criado_em: 2026-11-24
atualizado_em: 2026-11-24
---

# Krpan e Povh 2026: precedência externa do descascar por teto e da escada que desce

> [!aviso] **O artigo não é deste projeto.** Pedido do Guilherme em chat (2026-11-24): *"Sim, ler Krpan-Povh"*,
> depois da varredura [[research/avaliacoes/arxiv-labs-2026-11-24/varredura.md]] e de `OP-996`. Lido pelo agente
> (arquiteto, em chat). Revisado por um subagente revisor contra o PDF e contra o lab. Nada passou por
> `revisor-critico` nem `revisor-integrador`.

**Profundidade:** [LIDO — texto completo].
- Págs. 1 a 24 (§1 a §8.1): um subagente leu o HTML do arXiv e parafraseou.
- Págs. 25 a 40 (§8.1 até as referências): o agente leu o PDF direto.
- O revisor leu as 40 páginas como imagem e conferiu cada afirmação. As tabelas 1 e 2 estão pequenas demais para ler
  número por número; nenhum valor por grafo é citado aqui.

## 0. Correção desta nota no mesmo dia

A primeira versão dizia que o lab **não** tinha "descascar pelo teto da vizinhança" como peça própria. **Errado.**

- Eu tinha lido só `estado-do-lab-2026-11-10.md`, que cobre `claims-certas` até a §25.
- A escada do lab está da §26 à §80, consolidada em `estado-do-lab-2026-11-24.md`, linha 29: "teto por peças,
  descascar, descida".
- O lab já tem o corte exato do artigo (`claims-certas-2026-11-03.md`, l. 1269): "o vértice morre se teto(N) <= m-2, a
  aresta se teto(W) <= m-3", com W a vizinhança comum da aresta.
- Achado do revisor, conferido com `sed -n` nessas linhas.

## 1. O que o artigo faz

- **Teto ω^u.** É qualquer função com ω(G) ≤ ω^u(G) ≤ |V|.
  - Para a peça descascada ser única, o teto tem que ser **crescente**: subgrafo não tem teto maior (Def. 3).
  - Theta de Lovász, coloração vetorial, grau e densidade são crescentes.
  - O DSatur "is not guaranteed to be increasing".
- **(k,ω^u)-core (Def. 9).** Tira o vértice v se o teto da vizinhança dele for menor que k, e repete.
- **(k,d,ω^u)-truss (Def. 16 e 17).** Uma aresta uv fica se está num clique K de d+2 vértices cuja **vizinhança comum**
  tem teto ≥ k − d. Com d = 0, é a vizinhança comum de uv. Os autores dizem que d maior "may give stronger reductions"
  e custa mais.
- **Correção.** Nenhum k-clique se perde (Props. 12, 20 e 25). Vale até para teto que não é crescente (Remark 13).
- **Tempo (Prop. 19).** O truss custa O(n + (√m + w)·m^{(d+4)/2}) quando d > 0 ou o teto é sensível a aresta.
  - Com d = 0 e teto insensível, o expoente cai para 3/2.
  - Há uma versão com mais memória.
  - O core custa O(n + w·m) (Prop. 11).
  - Aqui w é o custo de um cálculo de teto.
- **Laço de melhora (Alg. 6 e 7).**
  - Começa com k = ω^u(G) e aplica o truss_core com limiar k − 1.
  - Se o teto do que sobrou ficar menor que k, então ω < k: o laço baixa k e recomeça do grafo inteiro.
  - Se não, sobe d. Para quando d + 2 > k: aí sobra um k-clique de verdade.
- **Remark 29.** Dá para testar direto um k que não se sabe se é teto; se o teste passar, ω < k fica certificado.
- **tc+rs (Alg. 8).** Alterna o truss_core com "structions", que baixam ω em exatamente 1.

## 2. O que mediram

- **Grafos.** O artigo não gera grafos. Usa 73 do acervo DIMACS, EVIL e Sloane, e dá 25 minutos a cada um.
  Corte de tamanho: menos de 45000 arestas `[relato: PDF pág. 29]`. O acervo inclui C125.9, C250.9, p_hat, brock e san.
- **"sdp".** É um teto híbrido: theta de Lovász se a densidade passa de 0,5, coloração vetorial se não (pág. 28).
- **Fig. 1.** Gap médio acima do ótimo:
  - DSatur com tc fica perto de 10% nos pequenos e de 20 a 25% nos médios;
  - com teto trivial, tc+rs derruba o gap no primeiro minuto nos pequenos, mas nos médios ainda fica perto de 130% aos
    25 minutos.
- **Fig. 3.** Compara o DSatur com tc+rs contra o cálculo direto do sdp:
  - abaixo de densidade 0,7, o DSatur com tc+rs chega lá mais rápido em todos os grafos;
  - de 0,8 para cima, ganha só em 14 de 44 `[relato: PDF pág. 33, contado pelo revisor no mapa de calor]`;
  - os autores dizem que a redução "is less effective on very dense graphs".
- **§9.2: tetos certificados novos.** C500.9 foi de 83 para 73, C1000.9 de 122 para 115 e C2000.9 de 177 para 168.
  - Só C500.9 usou core e truss com d = 0. Os outros dois usaram **só o core**, porque o truss "was too expensive".
  - O teto da vizinhança era o theta de Lovász.
  - Em C2000.9 testaram direto k = 169 (Remark 29), escolhido por tentativa.
  - Levou 4d 9h, 4d 14h e 17d 18h de relógio, em nós de 24 a 192 threads.
  - Tentaram 72 em C500.9 e pararam depois de três dias.
- **Código.** É público, no GitHub `Rudolfovoorg/Improving_Upper_Bounds_of_MCP_using_Reduction_Rules` e no Zenodo
  10.5281/zenodo.21336337 `[relato: PDF pág. 38]`. Não foi baixado aqui.

## 3. O que isso diz ao lab `[juízo]`

1. **Precedência externa da escada.** O lab construiu, da §26 à §80 de `claims-certas` (novembro de 2026):
   - o descascar por teto da vizinhança, de vértice e de aresta (l. 1269);
   - a escada que desce do teto, um m por vez (l. 1640–1644).
   O artigo, submetido em 2026-07-13, tem as duas peças: o (k,ω^u)-core, o (k,0,ω^u)-truss e o Alg. 7. Ele vem
   **antes**. O que o lab fez foi chegar ao mesmo desenho por outro caminho e medir outra coisa (consultas de aresta no
   pior caso). Daqui em diante, essa parte da escada não é peça própria do lab.
2. **O que o artigo tem e o lab não achou.**
   - **Clique testemunha com d > 0:** a aresta precisa estar num clique de d+2 vértices cuja vizinhança comum tenha
     teto ≥ k − d. O revisor não achou isso no lab, mas avisa que não procurou a fundo.
   - **Structions,** reduções que baixam ω em 1 e se alternam com o descascar.
   - **Theta de Lovász como teto dentro do descascar,** em grafos do tamanho de C500.9 a C2000.9.
   - Ressalva: o lab já mediu "theta + descascar" (M4 de `claims-certas`, l. 77). O excesso do teto ainda cresce.
3. **A parede é a mesma.** O lab diz que a parede é o grafo aleatório sem forma, de densidade média a alta (estado do
   lab 11-10 §7; `claims-certas` §6). O artigo:
   - perde força nos mais densos (Fig. 3);
   - não passou de 73 em C500.9 em três dias.
   Que a família C é sorteada com densidade 0,9 é `[relato: de memória sobre o DIMACS, não conferido]`.
4. **Não muda o critério "superada" do lab.** Esse critério fala da nucleus decomposition, que o lab atribui a
   Sariyüce 2015 `[NÃO LIDO]`. O artigo cita Sariyüce et al. como [45], na ACM TWEB 2017. Ele diz que suas peças "are
   different from nucleus decompositions", porque usam teto.
5. **Outra régua.** O artigo mede tempo de relógio e tamanho do teto. O lab mede consultas de aresta no pior caso.
   Nada no artigo fala de pior caso.

## 4. O que fica aberto

- `OP-996` muda de pergunta. Já não é "testar descascar por teto", que o lab já faz. Passa a ser:
  - (a) o truss com clique testemunha d > 0 baixa o pior caso de consultas da descida do lab nos 70 grafos da §79?
  - (b) as structions ajudam ali?
- O caminho barato é o código público. Usá-lo pede baixar o repositório, e isso precisa do sim do Guilherme.
- Qualquer texto do lab que apresente a escada que desce, ou o descascar por teto, como contribuição própria precisa
  citar este artigo.

## 5. O código deles, compilado aqui (2026-11-24)

Pedido do Guilherme em chat: *"Sim, baixar"*.

- **Download.** Clone raso do GitHub, commit `79d3fe7dcfb09237042ad5059a4f1352838e3ba2`, numa pasta temporária fora do
  repositório. O repositório deles **não tem licença** (API do GitHub: `license null`), então o código deles não entra
  aqui. Fica só a receita: [[research/labs/clique-maximo-espacos/experimentos/krpan-povh/compilar.sh]].
- **O que faltava nesta máquina.** Boost e MOSEK. O código usa só o `boost::dynamic_bitset`, trocado por um substituto
  escrito aqui (`experimentos/krpan-povh/shim/`). Sem MOSEK, o teto **sdp** (theta e coloração vetorial) não roda. Os
  tetos trivial, degree_density e dsatur rodam.
- **Controle.** Rodamos C125-9 com `greedy dsatur tc` e comparamos com o registro salvo por eles
  (`paper_results/DSatur/tc/C125-9.out`). A sequência de tetos bate linha por linha: de 52 até 38, e depois d sobe até
  3. Foram 21 linhas em 120 s e 19 linhas em 60 s, refeito com o binário da receita. Só o piso difere (31 aqui, 34 lá),
  porque o programa em lote deles lê o piso de um arquivo `lower_bounds.lbs`.
- **Controle completo (mesmo dia).** O agente fez, porque o subagente revisor parou no limite de uso antes de
  terminar. Então **não houve revisão independente** desta seção.
  - Os grafos foram rodados com o mesmo piso que o registro deles usa (`lower_bounds.lbs`: MANN-a9 16, brock200-2 12,
    1dc.128 16) e com o teto DSatur.
  - `tc_struc`: nos três grafos, a sequência de `lb/ub` e o `Clique number` final são **iguais** linha por linha (6, 22
    e 8 linhas).
  - `tc`: nos três grafos, a sequência de tetos e o ω final são iguais. O nosso imprime uma linha a mais no fim
    ("teto = ω" antes de "Clique number"). `[juízo]` Isso é diferença de impressão: os registros deles vieram do
    programa em lote, não do `ub_improve`.
  - Leitura do código: nenhum `dbs_t` é usado como chave de mapa nem com hash. O construtor `dbs_t(n, true)`
    (`reductions.cpp` l. 435) liga só o bit 0, tanto no Boost quanto no substituto.
- **O que ainda não foi feito.** Rodar nos grafos do lab. Para responder `OP-996` na régua do lab, falta:
  - converter os 70 grafos da §79 para o formato deles (`n m` e as arestas numeradas a partir de 1);
  - contar consultas de aresta na régua da §74. O código deles trabalha com palavras de bits, não com consulta a
    consulta, então essa contagem pede instrumentar `reductions.cpp` ou reimplementar o truss com d > 0 no lab.
