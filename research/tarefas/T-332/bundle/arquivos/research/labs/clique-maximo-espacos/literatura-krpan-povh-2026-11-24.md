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
- **O que ainda não foi feito.** A corrida nos 70 grafos foi feita (§6). Falta contar consultas de aresta na régua da
  §74. O código deles trabalha com palavras de bits, não consulta a consulta. Então essa contagem pede instrumentar o
  código deles ou reimplementar as structions no lab.

## 6. O código deles nos 70 grafos da §79 (2026-11-24)

Pedido do Guilherme em chat: *"Sim, rodar nos 70"*. Um subagente revisor (2026-11-24) conferiu de novo, por conta
própria, os 65 cliques impressos e as contagens. Não achou nada bloqueante, e as três correções dele estão aplicadas.
Nada passou por `revisor-critico` nem `revisor-integrador`.

**Como.**
- Os grafos saíram do próprio lab: `DUMP=<pasta> node experimentos/corrida-final.js <itens>`. Os itens são `todos`,
  os 22 J:/P: tirados dos nomes da tabela da §79 e os 32 Z: da §77.
- [[research/labs/clique-maximo-espacos/experimentos/krpan-povh/rodar-70.js]] converte cada grafo e roda
  `greedy dsatur tc` e `greedy dsatur tc_struc`, 300 s cada, 8 corridas ao mesmo tempo.
- O script confere, contra a matriz do lab, o clique que o programa imprime.
- [[research/labs/clique-maximo-espacos/experimentos/krpan-povh/comparar-70.js]] junta tudo com a tabela da §79.
- Saídas: `rodar-70.saida.txt` e `comparar-70.saida.txt` (sidecars com sha256).

**O que deu** (`comparar-70.saida.txt`, última linha e contagens por `grep`/`awk` na mesma saída):
- `tc_struc` certificou ω em **56 de 70**. `tc` certificou em **9 de 70**.
- Em todos os certificados o ω é igual ao do lab, e o clique impresso é um clique de verdade. Zero falsos.
- **Junções de Grötzsch:** as 32 `Z:` e as 8 junções sem semente (8 a 16 peças, mais a pura) saíram todas com
  `tc_struc`. A mais lenta das `Z:` levou 0,5 s.
  - Isso inclui as duas que o lab nunca terminou: `Z:12:16:5` (ω = 24, primeiro número para esse grafo) e
    `Z:11:10:5` (ω = 22, que só o `hibrido` tinha dado).
  - Inclui também o pior caso da descida, `Z:11:22:5` (60702859607 consultas no lab), em 0,2 s.
  - No registro dela, a struction encolhe o grafo de 121 vértices para 10 e põe 21 no clique
    (`[struction:end] n=10 m=0 clique_reduced=21`).
- **Falharam 14** em 300 s, todos junções de grafos sorteados: 6 junções de plantados e 8 junções de G(n,p). Nessas, o
  teto parou de 3 a 29 acima do piso (`awk` sobre a coluna `tc_struc` de `comparar-70.saida.txt`). A tabela da §79 traz
  ω para as 14, então o lab terminou nelas dentro do limite de uma hora. A §79 não dá o tempo de cada uma.
- **Identidade dos grafos.** Nos 56 certificados, o ω igual ao do lab confirma que o grafo é o mesmo. Os 14 que falharam
  casam **só pelo nome**: mesmo item, mesmo gerador (`DUMP` de `corrida-final.js`). Não há conferência de ω, n ou m
  neles.
- **G(n,p) soltos e o plantado n=120:** saíram todos. O mais lento foi G(120, 0.8), com 116,9 s.

**O que isso diz** `[juízo]`:
1. As structions vencem justo onde a descida do lab perde, que são as junções de Grötzsch. Nas junções de sorteados, o
   lab terminou em até uma hora e as structions não terminaram em 300 s, com 8 processos juntos. Isso **não** mostra
   que elas perdem com o mesmo tempo. Com essa ressalva, nenhum dos dois manda no conjunto todo.
2. O pior caso medido do lab (§79, M212 e M214) sai inteiro de junções de Grötzsch. Contra structions, essa família
   não é difícil. Então o pior caso **medido** nos 70 grafos é fraco contra um adversário com structions. Fora dessa
   família, o pior caso pode estar nos sorteados, onde as structions falharam.
3. `[hipotese]` As structions vencem nas junções porque o complemento de uma junção é a união disjunta dos
   complementos das peças. Aí reduzir conjunto independente funciona peça por peça. Não conferido no código deles.
4. **Isto não mede a régua do lab.** O tempo é de relógio, com 8 processos juntos, e não conta consultas. O critério de
   morte de `OP-996` continua sem medir.

**Próximo passo para responder `OP-996`:** contar as consultas de aresta das structions. Ou se instrumenta o código
deles, ou se escreve no lab uma struction que conte cada consulta.

## 7. Structions contadas na régua do lab (2026-11-24)

Pedido do Guilherme em chat: *"Sim, contar"*.

**Como.**
- [[research/labs/clique-maximo-espacos/experimentos/krpan-povh/struction-contada.js]] é uma reescrita própria, em JS,
  da fase inicial de structions do `tc_struc`. O código deles foi só lido, não copiado.
- Cada leitura de par conta 1, presente ou ausente, como na §74. Isso vale também nos grafos reduzidos.
- Achar os vizinhos do pivô custa n − 1. Achar as arestas entre os não vizinhos custa |B|(|B| − 1)/2.
- A ordem é a deles, inclusive a parada antecipada. A única diferença declarada é a ordem dos grupos C-C. Essa ordem
  muda onde a contagem para, mas não muda qual pivô ganha.
- **Controle.** Nos 70 grafos, o n final, o m final e o número de structions batem com a primeira linha
  `[struction:end]` do registro deles. `comparar-struction.saida.txt`, primeira linha: `bate 70, difere 0`.
- A struction sozinha certifica ω quando termina com m = 0. Aí ω = structions + 1, porque cada struction baixa ω em
  exatamente 1. O código deles testa isso em `tests.cpp` l. 150. O revisor (2026-11-24) comparou ω(G) com ω(G') + 1
  por força bruta em 3000 G(n,p) com n ≤ 12, em todos os pivôs: 19482 pares, nenhum contraexemplo `[relato: revisor subagente, script dele no scratchpad, não guardado aqui]`.
- A leitura inicial do grafo, n(n − 1)/2, é cobrada: o limite m0 pede saber o m do grafo inteiro. A primeira versão
  esquecia essa parcela (achado do revisor); com ela, o pior caso subiu menos de 0,001%.

**O que deu** (`comparar-struction.saida.txt`):
- A struction sozinha certifica ω em **43 dos 70**: as 40 junções de Grötzsch e mais 3 (junções de 4 G(20, 0.7),
  6 G(20, 0.7) e 8 G(15, 0.6)). O ω é igual ao do lab nos 42 que têm ω no lab; `Z:12:16:5` não tem com o que comparar.
- **Nos 42 certificados que têm número no lab, a struction custa menos consultas que a descida em todos.** A razão
  struction ÷ descida vai de `4.49e-5` (`Z:11:10:5`) a `3.30e-1` (junção de 4 G(20, 0.7)), na coluna
  `struction/desce` da saída.
- O pior caso congelado do lab é `Z:11:10:5`: 127719858276 consultas descendo (§80, M216). A struction certifica esse
  grafo com 5734582 consultas.
- `Z:12:16:5`, sem número no lab (M215): ω = 24, com 8167204 consultas.
- O mais caro dos 43 é a junção de 16 Grötzsch, com 24621840 consultas.
- Nos outros 27, a struction não certifica. Em 23 deles ela não aplica nenhuma: o grafo fica igual. Nos 4 restantes,
  junções de G(30, 0.7), ela aplica de 10 a 18 structions, mas sobram arestas.

**Algoritmo junto.** `[juízo]` A forma mais simples de usar isso: rodar as structions; se não certificarem, rodar a
descida da §75 no grafo **original**. O custo é struction + descida.
- Pior caso nos 70: **9457280031** consultas, na junção de 6 plantado(40, 0.7, 11). São **0,0740** do pior caso
  congelado da descida. Esse pior caso é o máximo dos 69 da §80: o custo da descida em `Z:12:16:5` não é conhecido e
  pode ser maior.
- Cobre os 70, inclusive os dois que a descida não tinha fechado em uma hora.
- Trocar a descida pela menor de descida e `hibrido`, quando a struction falha, dá o mesmo pior caso.

**O que isso diz** `[juízo]`:
1. O critério de morte de `OP-996` era "nenhum dos dois baixa o pior caso, na régua de consultas da §74". As
   structions baixam. A parte (b) da OP fica **viva**. A parte (a), o truss com clique testemunha d > 0, não foi medida.
2. O pior caso do lab passa das junções de Grötzsch para as junções de plantados. Isso vale só para este conjunto de 70
   e para o algoritmo junto. É o máximo sobre 70 grafos fixos, não um pior caso contra um adversário.
3. As structions são peça **de Krpan-Povh** e da literatura que eles citam, não do lab. Se o lab adotar, tem de citar.
4. **Limites:**
   - a reescrita é minha; o controle compara só o estado final, não pivô a pivô;
   - nos 4 grafos em que sobram arestas, a descida rodaria no grafo reduzido, que é menor; usar o original superestima o
     custo, e o número real não foi medido;
   - a descida não foi rodada de novo aqui; os números dela são os da §79 e da §80.

## 8. O truss com d = 0 e d = 1 na descida (2026-11-26)

Medido em `claims-certas-2026-11-03.md` §85. Pedido do Guilherme em chat: *"finalize o que ficou em aberto"*.

- A descida congelada do lab só descasca vértices, que é o (k, ω^u)-core do artigo.
- Ligar a regra de aresta (o truss com d = 0) piora o pior caso de "struction, senão descida" para 4.517 vezes, nos 27
  grafos que a struction não fecha.
- A regra de triângulo (d = 1) nunca recebe uma aresta viva ali (contador 0). O teste é vazio para ela: não mostra que
  ajuda nem que não ajuda.
- `[juízo]` Das peças novas do artigo, só as structions ajudam na régua do lab, nestes 70 grafos. Não foi medido o truss
  usado como o artigo usa: certificando ω < k sozinho, sem a busca da descida.
