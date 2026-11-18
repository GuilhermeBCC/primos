---
id: research.labs.clique-maximo-espacos.misto-precedencia-e-pior-caso-2026-11-13
tipo_documento: estudo.relatorio
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-11-13
atualizado_em: 2026-11-13
tipo_enunciado: resultado_computacional
estado_epistemico: em_teste
rigor: R1
fase_estudo: exploratorio
---

# O misto: o que já existe na literatura, as leituras fechadas e o pior caso contra o MCQ

**Autor intelectual:** Guilherme Farias Lima. Pedido dele, em chat, em 2026-11-13: prosseguir a pesquisa de
[[research/labs/clique-maximo-espacos/aresta-pascal-vizinhanca-2026-11-08.md]] com o arquiteto como coordenador e
subagentes para o trabalho pesado.

**Estado:** exploratório, sem parecer de `revisor-critico` nem de `revisor-integrador` (`AGENTS.md` §2.5).

**Como ler.** Esta nota guarda três relatórios de subagentes, na íntegra, como anexos A, B e C. O coordenador
conferiu os números principais rodando de novo os comandos; o que foi conferido está dito no resumo. Os scripts e
os textos extraídos das fontes ficaram no scratchpad da sessão (pasta `coord`), que não é durável: o que importa
deles está transcrito aqui, e os scripts se refazem a partir das descrições dos anexos.

## Resumo do coordenador

**1. Precedência do misto (anexo A).**
- Cada peça do misto já está publicada, uma a uma: resolver clique pelo complemento (Walteros e Buchanan; Akiba e
  Iwata), ramificar até o subproblema ficar fino e trocar para programação dinâmica (Fomin, Gaspers, Saurabh e
  Stepanov, que chamam isso de abordagem natural), fechar o nó quando o complemento dos candidatos tem forma
  simples (Wang, Yu e Long, para enumeração), e portfólio entre resolvedores (WeGotYouCovered; Gomes e Selman).
- A combinação inteira não apareceu em nenhuma fonte lida. Isso vale pouco: Kneis e outros e Fomin e Høie não
  abriram.
- **Antes de qualquer afirmação de novidade ou de eficiência, o misto precisa ser comparado com MoMC e CliSAT**, e
  com um resolvedor de conjunto independente rodando no complemento. Hoje ele só foi comparado com o MCQ do
  próprio lab.

**2. Leituras fechadas (anexo B).**
- A fórmula do §5d da nota-mãe é a inclusão-exclusão exata. O Teorema 3.4 de Hoede e Li só acerta quando M é uma
  aresta ou todas as arestas de uma clique, e o Corolário 3.6 deles (emparelhamento) falha no K4. O coordenador
  rodou de novo `ibrahim-conferir.js`: as seis classes da tabela do anexo B se repetiram.
- O teorema de Rose e Tarjan foi lido no relatório técnico de Berkeley (Teoremas 1 e 2, com prova). O Teorema 1
  dá direto o passo-chave do §5z6 da nota-mãe.
- A desigualdade "todo C4 induzido pede uma das duas diagonais" está publicada como desigualdade cordal em Bergman
  e outros (arXiv:1612.01966). A leitura dela como cobertura por vértices de Γ é do subagente, não do artigo.
- Continuam sem leitura: Kaplan, Shamir e Tarjan; Kneis e outros; Arnborg e Proskurowski; a versão de periódico de
  Rose, Tarjan e Lueker. Todos atrás de acesso pago.

**3. Pior caso do misto (anexo C).** Ver a seção "Pior caso: estado depois da revisão", no fim desta nota.

## Anexo A. Relatório de precedência do misto (subagente, na íntegra)


Autor intelectual do projeto: Guilherme Farias Lima. Levantamento feito em 2026-11-13. Nenhum arquivo do repositório foi editado.

### Método e instrumento (AGENTS.md §2.10, §2.11)

- Os PDFs foram baixados com `curl` para `.../scratchpad/coord/pdf/` e convertidos com `pdftotext -layout`. Os textos são `*.txt` na mesma pasta.
- Motor das contagens de ausência: GNU grep 3.0, sempre `grep -c -E` (nunca `-i` com `-F`).
- Denominador: 6 textos completos varridos para "treewidth / tree-width / pathwidth / treedepth" (padrão `tree.?width|tree.?depth|path.?width`) e para "tree decomposition", "dynamic program", "doubl": Walteros-Buchanan (wb.txt, 21829 palavras), Akiba-Iwata (ai.txt, 9150), CliSAT preprint (clisat.txt, 18389), WeGotYouCovered (wgyc.txt, 9140), Wang-Yu-Long MCE (mce.txt, 16951) e Gomes-Selman (gs.txt, 7720). Nenhum ficou ignorado por não decodificar.
- Resultado dessa varredura: ZERO ocorrências de treewidth, tree decomposition, dynamic program em wb, ai, clisat, wgyc, mce. Controle positivo pelo mesmo caminho: "clique" ocorre 152 (wb), 23 (ai), 101 (clisat), 40 (wgyc), 206 (mce) vezes; no fgs.txt (Fomin-Gaspers-Saurabh-Stepanov) o mesmo padrão acha 56. Em wb, "doubl" tem 6 hits, todos "doubly linked list" (não é orçamento dobrado). Em gs, "interleav" e "restart" aparecem; "doubl" dá zero.
- Aviso: o texto do PDF de wb tem colunas intercaladas e símbolos perdidos; o zero de "treewidth" foi checado também com o padrão `tree.?width`, e os trechos de §2.4 e §3 do artigo foram lidos a olho.

### Fontes abertas e fontes que não abri

Lidas a fundo (corpo): ver lista na seção "Lista de fontes" no fim.

Vãos (fonte não aberta):
- Fomin e Høie, "Pathwidth of cubic graphs and exact algorithms", IPL 97 (2006): WebFetch em `folk.uib.no/nmiff/articles/2006/2006b.pdf` devolveu HTTP 403; `curl` na mesma URL devolveu HTML, não PDF. Uma segunda tentativa (com cabeçalho de navegador) foi barrada pelo sistema de permissões e NÃO foi repetida. O que sei vem só de snippet de busca (limite de pathwidth (1/6+ε)n para grafos cúbicos, usado em conjunto independente máximo): NÃO LIDO.
- Kneis, Mölle, Richter, Rossmanith (WG 2005; SIAM J. Discrete Math. 23, 2009): Springer redirecionou para login; RWTH devolveu página vazia; `core.ac.uk` devolveu HTML. Só snippet de busca (limite de pathwidth m/5,769 + O(log n); aplicações citadas: Max-2SAT e Max-Cut): NÃO LIDO. Importante: o snippet que vi NÃO cita conjunto independente nem clique como aplicação; a nota §5z7 do projeto cita Kneis para "ramificar até a largura cair" sem tê-lo lido além do abstract, e eu também não consegui confirmar isso.
- Luby, Sinclair e Zuckerman (1993): NÃO LIDO (não tentei abrir; só conheço de memória/snippet).
- Alsahafy e Chang (WISE 2019/2020), "Computing maximum independent sets over large sparse graphs": o texto original NÃO LIDO. O que digo vem do survey de Abu-Khzam et al. (rapd.txt, §2.1.1), que o descreve.
- Arnborg e Proskurowski (1989), Kaplan-Shamir-Tarjan: NÃO LIDO.
- "Instance-Aware Algorithm Selection for Maximum Clique" (arXiv 2508.08005): só abstract/snippet de busca.
- CliSAT: li o preprint do Optimization Online (a versão do EJOR em iris.uniroma1.it devolveu HTML, não PDF).

### Tabela de precedência

Legenda de leitura: [corpo] = trechos do corpo lidos no texto extraído; [abstract] = só abstract ou snippet.

| peça do misto | fonte mais próxima | o que a fonte faz | diferença para o misto | leitura |
|---|---|---|---|---|
| Resolver clique máximo via complemento (clique = conjunto independente no complemento, cobertura por vértices) | Walteros e Buchanan, Oper. Res. 68(6), 2020 [LIDO — §1, §2.4, §3 (algoritmo `main`, Teoremas 1 e 2), §6; texto completo extraído, tabelas só em parte] | Ordena por degenerescência; para cada vértice, monta o subgrafo da vizinhança à direita e testa por cobertura por vértices (FPT, ramificação, kernel de Buss) no COMPLEMENTO desse subgrafo se existe clique de tamanho d+1-p. Tempo O((n-d)(1,28^p + d^2)). Parâmetro: folga p = (d+1) − ω. Usa o complemento por pedaço, não globalmente (diz que o complemento global é inviável em grafo esparso grande) | Escopo oposto: grafos esparsos grandes, decomposição fixa na raiz por degenerescência. Não usa cotas de cor, não mede largura de árvore, não faz DP, não tem corrida. O parâmetro é a folga, e a escala é de milhões de vértices; o misto vive em grafos densos de centenas de vértices | Mesma família de ideia (complemento + cobertura por vértices), mas outro regime e outro critério. Não é "a mesma ideia" do misto; é a precedência de "olhar o complemento do subproblema" |
| Resolvedor de cobertura por vértices/conjunto independente em ramifica-e-reduz, comparado com clique no complemento | Akiba e Iwata, TCS 609 (2016), arXiv 1411.2680 [LIDO — §6, §7.1, §7.2, Tabela 1; texto completo extraído] | Ramifica-e-reduz para VC (ramifica no vértice de maior grau, regras de redução, cotas por cobertura em cliques/ciclos/LP). Compara com MCS (clique máximo de Tomita) rodando no complemento, e com CPLEX, em redes esparsas e nas instâncias DIMACS (usando o complemento delas como instâncias de VC) | Sem decomposição em árvore, sem DP, sem troca por nó, sem corrida. Resultado relevante: o próprio artigo diz que no DIMACS o MCS "geralmente funciona melhor" que o B&R e CPLEX [LIDO — §7.2]; em rede esparsa o B&R ganha | É a baseline publicada do outro lado do misto: resolvedor de MIS/VC sobre o complemento. Mostra que, em grafos DIMACS densos, o ramifica-e-corta com cores (MCS) já ganha do ramifica-e-reduz no complemento. O misto precisa dessa comparação |
| Portfólio sequencial de resolvedores, com um de clique no complemento | Hespe, Lamm, Schorr (Schulz), Strash, "WeGotYouCovered" (PACE 2019, arXiv 1908.06795) [LIDO — §4 e §5 (fases 1 a 5), §6 (resultados); texto completo extraído] | Cinco fases em sequência: redução, busca local, ramifica-e-reduz com limite curto, MoMC (clique máximo com cotas MaxSAT) rodando no COMPLEMENTO do kernel com limite curto, depois ramifica-e-reduz longo, depois MoMC no grafo original. Limite medido em número de ramos, para não pagar relógio. Em 30 min, FullA resolveu 82 de 100 públicas contra 55 do LSBnR e 68 do RMoMC [LIDO — §6.2] | Portfólio global, na raiz, com limites fixos (curto, longo), não por nó, e não dobra o orçamento. Troca entre solvers inteiros, não entre ramificar e fazer DP dentro de um nó. Não usa largura de árvore | Precedência direta para "alternar dois algoritmos com orçamento e para resolver MIS/VC rodando clique no complemento". Não é a mesma corrida do misto (por nó, orçamento que dobra), mas é o vizinho publicado mais próximo de "portfólio dentro de um resolvedor" que achei |
| Ramifica até a largura cair, depois DP em decomposição em árvore | Fomin, Gaspers, Saurabh e Stepanov, "On Two Techniques of Combining Branching and Treewidth", Algorithmica 54 (2009) [LIDO — §1, trechos de §6 (Teorema 5, VC ponderado parametrizado); texto completo extraído, §2 a §5 só passados de olho; versão curta ISAAC 2006 aberta e conferida no §1] | Duas técnicas: (i) ramificar globalmente e, se há obstáculo à ramificação rápida, construir decomposição em caminho do grafo original; (ii) ramificar até o subproblema ter poucas arestas e aplicar DP em decomposição em árvore/caminho nesses subproblemas ("local application of width"). Diz explicitamente que para conjunto independente "uma abordagem natural é ramificar nos vértices de grau alto e, quando todos os graus são pequenos, usar programação dinâmica". Para VC ponderado parametrizado: ramifica enquanto o grau máximo é ≥ 4 e então usa DP na decomposição (limite 1,3803^k) | Teórico (análise de pior caso, medida e conquista), sem implementação nem experimentos que eu tenha visto. O critério de troca é o grau máximo ou número de arestas do subproblema (garantindo largura ≤ função disso), não uma medição da largura por ordem de eliminação gulosa. Os problemas tratados são Minimum Maximal Matching, #3-coloração, #MWDS contagem e VC ponderado, não clique máximo com cotas de cor | A IDEIA "ramifica até a largura ficar pequena e então DP" é publicada e descrita como natural pelos próprios autores. O misto NÃO pode reivindicá-la. O que difere é o critério (largura gulosa medida no nó) e o contexto (clique com cotas de cor) |
| Mesma ideia, versões de Kneis e de Fomin-Høie | Kneis, Mölle, Richter e Rossmanith (2005, 2009); Fomin e Høie (2006) [NÃO LIDO — só snippets de busca] | Pelo snippet: limites de pathwidth para grafos esparsos (m/5,769) e para cúbicos (n/6 aprox), usados para dar algoritmos exatos exponenciais via DP em decomposição. Fomin-Høie cita conjunto independente em grafos de grau máximo 3 | Não sei; não abri | Vão. Não é seguro dizer o que fazem além do snippet, e não consegui confirmar que Kneis trate conjunto independente |
| Atalho no nó quando o complemento dos candidatos é simples (caminhos/ciclos) | Wang, Yu, Long, "Maximal Clique Enumeration with Hybrid Branching and Early Termination" (arXiv 2412.08218, 2024) [LIDO — §1, Seção de early termination e Algoritmos 5 a 8, Teorema 4; texto completo extraído] | Em cada ramo do Bron-Kerbosch, se o grafo candidato é t-plex com t = 2 ou 3 (complemento com grau máximo ≤ 2: vértices isolados, caminhos, ciclos), enumera as cliques maximais diretamente pelo formato do complemento, em tempo quase proporcional ao número de cliques, sem ramificar. Diz que vale para qualquer arcabouço de ramificação | É ENUMERAÇÃO de cliques maximais, não clique máximo; não usa cota de cor; o critério é grau máximo do complemento ≤ 2 (ou 3), não largura de árvore; sem DP geral, sem corrida | É o parente mais próximo que achei de "olhar o complemento dos candidatos em cada nó e resolver direto quando ele tem forma simples". O misto generaliza o critério (largura ≤ τ em vez de grau ≤ 2) e o problema (máximo, não enumeração). A estrutura "teste no nó, depois fecha o ramo" não é nova |
| Co-treewidth (largura de árvore do complemento) como parâmetro de "quase-clique" | Behera, Husić, Jain, Roughgarden, Seshadhri, "FPT algorithms for finding near-cliques in c-closed graphs" (arXiv 2007.09768) [LIDO — resumo, §1.1 e §1.2, enunciado do Teorema 4; só introdução e enunciados, provas não lidas] | Define co-treewidth ≤ t (o complemento tem largura de árvore ≤ t) e enumera subgrafos induzidos maximais com co-treewidth ≤ t em grafos c-closed, tempo O(n^(t+4) · 2^(2c)). Define co-degeneração e t-plex como "complemento de grafo esparso" | Contexto: enumeração de subestruturas maximais em grafos c-closed, não um resolvedor de clique máximo com ramificação. Não usa cotas de cor nem corrida | A noção de co-treewidth como parâmetro está na literatura. Não é resolvedor; não tira o contexto "usar largura do complemento como critério de troca num B&B de clique" |
| Cota de coloração gulosa / MaxSAT por fora | Tomita e colegas (MCQ/MCS), MoMC (Li e outros), CliSAT: San Segundo, Furini, Álvarez, Pardalos, EJOR 307 (2023) [CliSAT: LIDO — §1 e §1.1, parte do COLOR-SORT; MCQ, MCS e MoMC: só como descritos em wb, ai, wgyc, clisat, de segunda mão] | Ramifica-e-corta com cotas de coloração e raciocínio MaxSAT parcial; CliSAT roda a si mesmo no complemento, com limite de tempo, para achar partições em conjuntos independentes (ordenação COLOR-SORT) | Sem treewidth/DP/portfólio por nó (varredura: zero ocorrências em clisat.txt) | O MCQ de fora do misto é o núcleo clássico; CliSAT e MoMC são o estado da prática em grafos densos e são as baselines que faltam |
| Corrida com orçamento que dobra | Luby, Sinclair, Zuckerman (1993) [NÃO LIDO]; Gomes e Selman, "Algorithm portfolios", Artif. Intell. 126 (2001) [LIDO — §1, §4, §5 (portfólios paralelos, intercalados em um processador, e reinícios); texto completo extraído, §3 e §6 só passados de olho] | Gomes-Selman: portfólios de algoritmos randomizados (coloração de grafos, QCP), executados em paralelo, intercalados em um processador ou por reinício; mostram que intercalar ajuda e depois piora quando há processos demais. Não achei no texto "doubl" nem qualquer cronograma de duplicação | Sem cotas de cor, sem largura, sem decisão por nó; o que alterna são instâncias randomizadas do mesmo problema | Precedência de "alternar algoritmos em um processador" (Gomes-Selman, lido) e do orçamento que dobra (Luby et al., de memória e snippet, NÃO LIDO). A nota §5t já diz isso e está certa |
| Seleção de algoritmo para clique máximo por instância | Li, Wang, Xiao, "Learning to Select MCP Algorithms" (arXiv 2508.08005) [abstract/snippet] | Escolhe, por instância, o melhor resolvedor entre vários (acurácia 90,43% segundo o snippet) | Por instância, não por nó; aprendizado de máquina | Só mostra que "nenhum resolvedor vence em todas" é consenso; não é o mesmo mecanismo |
| DP de conjunto independente em decomposição em árvore | Arnborg e Proskurowski (1989); Hoede-Li citam o mesmo | [NÃO LIDO por mim; a nota §5z7 do projeto trata como "tema tratado (só resumo)"] | — | Fica como a nota diz; o corpo continua não lido |
| Redução + "se o componente é pequeno, vira o complemento e passa para clique" | Alsahafy e Chang (2019/20) via survey de Abu-Khzam e outros (arXiv 2012.12594) [LIDO — §2.1.1 e §2.4 do survey, em segunda mão; original NÃO LIDO] | Para MIS em grafo esparso grande: reduz, mantém componentes conexas, e se uma componente reduzida é pequena o bastante a transforma no complemento e a entrega ao MoMC (resolvedor de clique) | Troca por critério de TAMANHO do componente, sem largura de árvore, uma vez por componente (não por nó); direção oposta (MIS vira clique) | Precedência de "trocar de resolvedor por um critério medido no subgrafo", só em segunda mão |

### Veredito (parágrafo honesto)

O que do misto já existe, pelo que li no corpo: (a) resolver clique máximo olhando o complemento e usando cobertura por vértices ou conjunto independente (Walteros e Buchanan, 2020; Akiba e Iwata, 2016, que inclusive rodam o MCS no complemento como baseline); (b) a ideia de "ramificar até o subproblema ficar fino e então DP em decomposição em árvore", que Fomin, Gaspers, Saurabh e Stepanov descrevem como a abordagem natural para conjunto independente e aplicam a outros problemas; (c) o atalho "no nó, se o complemento dos candidatos tem forma simples, resolva direto e feche o ramo", feito para enumeração de cliques maximais com complemento de grau máximo ≤ 2 ou 3 por Wang, Yu e Long (2024); (d) o portfólio com limite de tempo/ramos entre ramifica-e-reduz e um resolvedor de clique no complemento, na raiz, por WeGotYouCovered (vencedor do PACE 2019), e a noção geral de portfólio intercalado (Gomes e Selman 2001); (e) co-treewidth como parâmetro (Behera e outros). O que parece ser só combinação, e que NÃO achei em nenhuma fonte lida: um ramifica-e-corta de clique máximo com cota de coloração gulosa por fora, que em cada nó mede a largura gulosa do complemento dos candidatos e troca para DP de conjunto independente máximo por eliminação, com a decisão por corrida de orçamento que dobra e um banco que limita o gasto dos testes. Essa combinação específica não apareceu, mas "não achei" vale pouco: foram cerca de 12 buscas, os artigos de Kneis e de Fomin-Høie (os mais prováveis de serem o antecedente teórico direto) NÃO foram abertos, e o papel de Luby e o de Alsahafy-Chang não foram lidos no original. O misto tampouco tem prova de pior caso para o critério de largura gulosa; a nota §5u a §5z4 mede razões contra o MCQ do próprio script, e o teto de 8x é uma conta em unidades do script, não um limite em tempo. Antes de qualquer afirmação de novidade ou de eficiência, o misto teria de ser comparado, nos mesmos grafos DIMACS e nas famílias estruturadas (junção de C5, união), com: MoMC e CliSAT (estado da arte em clique denso; o próprio CliSAT diz que é para grafos densos duros), MCS e o MCQ puro, o ramifica-e-reduz de Akiba e Iwata aplicado ao complemento (ou o kernel, KaMIS/WeGotYouCovered, que combinam B&R e MoMC no complemento), o algoritmo `main` de Walteros e Buchanan nas instâncias esparsas e nos casos de folga pequena, e uma DP em decomposição em árvore do complemento global (sem ramificação) como controle do ganho da troca. Nota adicional: Akiba e Iwata dizem no §7.2 que nos DIMACS o MCS em geral vence o ramifica-e-reduz no complemento; isso é compatível com o resultado do projeto (misto ≈ 2x o MCQ em grafos sem forma) e sugere que o ganho do misto, se existir, está nas famílias em que o complemento tem largura pequena em pedaços (como a junção e a união), e não nos DIMACS.

### Lista de fontes

Lidas a fundo (corpo, texto extraído por pdftotext):
1. Walteros e Buchanan (2020), PDF em par.nsf.gov/servlets/purl/10250666.
2. Akiba e Iwata (2016), arXiv 1411.2680.
3. Hespe, Lamm, Schorr/Schulz, Strash, WeGotYouCovered, arXiv 1908.06795.
4. Fomin, Gaspers, Saurabh, Stepanov (2009), `cgi.cse.unsw.edu.au/~sergeg/papers/Combine_Branching_Treewidth.pdf`, e a versão ISAAC 2006 (Isaac2006.pdf, introdução e conclusão).
5. Wang, Yu, Long (2024), arXiv 2412.08218.
6. San Segundo, Furini, Álvarez, Pardalos, CliSAT (preprint do Optimization Online, §1, §1.1 e COLOR-SORT).
7. Gomes e Selman (2001), PDF em cs.cornell.edu (§1, §4, §5).

Lidas só em trechos (introdução e enunciados):
8. Behera e outros, arXiv 2007.09768.
9. Abu-Khzam e outros, "Recent advances in practical data reduction", arXiv 2012.12594 (§2.1.1, §2.4), usada para Alsahafy-Chang em segunda mão.

NÃO LIDAS (só snippet ou nada): Kneis e outros (WG 2005 e SIDMA 2009), Fomin e Høie (2006), Luby-Sinclair-Zuckerman (1993), Alsahafy-Chang (original), Arnborg-Proskurowski (1989), Li-Wang-Xiao (arXiv 2508.08005, só abstract), MoMC (Li e outros), MCS (Tomita e outros).

Arquivos de apoio: `.../scratchpad/coord/pdf/*.txt`.

## Anexo B. Relatório das leituras (subagente, na íntegra)

### Relatório de leituras — fechamento dos vãos do §5z7 (2026-11-13)

Pasta: C:\Users\guilh\AppData\Local\Temp\claude\0a824a9529cd4241\4554c4d9-2fe6-495d-b5a2-ea1f64827407\scratchpad\coord\
Texto extraído com `pdftotext -layout` (poppler, /mingw64/bin) para `.txt` na mesma pasta: ibrahim.txt, hoede.txt,
rtl74.txt, chung.txt, mccp.txt, uu2008.txt, luby.txt, gomes.txt. Busca em texto: GNU grep 3.0, sempre `-i -E`, nunca `-F`.
Script numérico: ibrahim-conferir.js (`node ibrahim-conferir.js`).

Resumo de estado: 1 Ibrahim FECHADO; 2 Rose-Tarjan-Lueker FECHADO só na versão 1974 (relatório de Berkeley), periódico
continua NÃO LIDO; 3 Kaplan-Shamir-Tarjan CONTINUA VÃO; 4 Chung-Mumford FECHADO (o trecho que interessa); 5 MCCP FECHADO;
6 Kneis CONTINUA VÃO, Arnborg-Proskurowski CONTINUA VÃO, Luby-Sinclair-Zuckerman FECHADO, Gomes-Selman FECHADO.

---

### 1. Ibrahim, arXiv:1910.11196, contra Hoede & Li, Teorema 3.4

URL: https://arxiv.org/pdf/1910.11196 (PDF de 4 páginas, camada de texto boa). Hoede & Li: o PDF já no repositório de
ferramentas (webfetch-1794607117867-ucalfc.pdf), texto em hoede.txt.
Leitura: Ibrahim [LIDO — texto completo, 4 páginas]. Hoede & Li, Teorema 3.4, prova, Corolários 3.5 e 3.6 [LIDO — o
trecho das pp. 224–226 em hoede.txt, linhas 278–358; o resto do artigo foi lido antes pelo coordenador].

**O que Ibrahim diz.** Copia o Teorema 3.4 e a prova de Hoede & Li. Enunciado (parafraseado): para M conjunto não vazio
de arestas, C(G) = C(G−M) + Σ_{r=2}^{|M|} (−1)^r (r−1) x^r Σ_{S⊆M, |S|=r(r−1)/2} C(G_S), com C(G_S) = polinômio do
subgrafo induzido pela vizinhança comum de V(S), e termo nulo se V(S) não é clique de G. Contraexemplo (§ "The counterexample"):
G = triângulo abc, M = {ab, ac}. Fórmula dá 1+3x+3x²+2x³; o correto é 1+3x+3x²+x³ (os dois números estão no texto dele).
Com M = {ab, ac, bc}, a fórmula acerta. Conclusão dele: o teorema só vale quando "M induz um clique". Explicação dele: a
passagem da equação (2) à (5) supõe termos suficientes para reagrupar, e isso só vale se M induz clique.
A leitura é curta: ele não demonstra o "só vale"; dá um contraexemplo e uma condição suficiente sem prova.

**Onde a fórmula de Hoede & Li quebra** (por que o Teorema 3.4 falha) [juizo, a partir do texto de Hoede & Li lido]: a
soma sobre S só contém conjuntos de arestas com |S| = C(r,2) e V(S) clique. A inclusão-exclusão exata soma sobre TODO
S ⊆ M não vazio com V(S) clique de G, com sinal (−1)^(|S|+1) e potência x^|V(S)|. Em M = {ab, ac}, o par S = {ab, ac} tem
V(S) = {a,b,c} clique, mas só 2 arestas; o reagrupamento de Hoede & Li o perde.

**Comparação com o §5d (conferida por comando).** A fórmula do §5d
Σ_{∅≠F′⊆F} (−1)^(|F′|+1) · x^|V(F′)| · C(N(V(F′))) é exatamente a inclusão-exclusão exata acima (F = M, C(N(·)) = polinômio
da vizinhança comum no grafo antes do passo). Não é o Teorema 3.4: é o passo anterior à regrupagem, o que o Teorema 3.4
tenta resumir. Não é "a versão corrigida" de Ibrahim (ele não dá versão corrigida, só restringe o domínio).

Comando: `node ibrahim-conferir.js` (semente fixa 12345; 5866 pares (G, M) com G aleatório de n = 3..7 vértices;
M uma aresta, K_p inteiro dentro de G, ou subconjunto aleatório ≤ 10 arestas). Três cálculos por caso: (a) força bruta (polinômio de
cliques de G e de G−M, contando cliques); (b) Hoede & Li lida de duas maneiras — A: S = todas as arestas de um K_r
(|V(S)| = r, |S| = C(r,2)), coeficiente (−1)^r (r−1) x^r C(N(V(S))); B: |S| = C(r,2), V(S) clique de G, potência x^r;
(c) fórmula do §5d. Saída:

| classe de M | casos | HL-A ok | HL-B ok | §5d ok |
|---|--:|--:|--:|--:|
| uma aresta | 1863 | 1863 | 1863 | 1863 |
| todas as arestas de um K_p, p ≥ 3 | 487 | 487 | 341 | 487 |
| emparelhamento, extremos não formam clique | 313 | 313 | 313 | 313 |
| emparelhamento, extremos formam clique em G | 15 | 0 | 0 | 15 |
| outro, V(M) clique em G | 669 | 0 | 0 | 669 |
| outro, V(M) não é clique em G | 2519 | 675 | 675 | 2519 |

Exemplos explícitos na mesma saída: triângulo com M = {ab, ac}: força bruta [1,3,3,1], HL falha, §5d acerta; triângulo com
M = 3 arestas: tudo acerta; K4 com M = {01, 23}: HL falha, §5d acerta; K4 com M = K4 inteiro: HL-A e §5d acertam, HL-B erra.

Leitura do resultado:
- A fórmula do §5d bate com a força bruta em 100% dos casos rodados (5866 de 5866, soma da coluna).
- Hoede & Li (leitura A) acerta com M uma aresta e com M = K_p inteiro (487 de 487), o que confirma o diagnóstico de Ibrahim
  ("só se M induz clique", lido como "M é o conjunto de todas as arestas de um K_p"). Ela erra sempre que algum S ⊊ M tem
  V(S) clique e S não é K_r completo (669 de 669 nessa classe e 15 de 15 nos emparelhamentos em clique).
- O Corolário 3.6 de Hoede & Li (M sem triângulo, termo só em r = 2, "particularmente, M pode ser um emparelhamento") também
  falha, e Ibrahim não diz isso: K4 com M = {01, 23} dá erro (comando acima, exemplo K4). A diferença é x⁴. Sobre isso, o texto lido
  de Hoede & Li é a afirmação; a falha é medida por `ibrahim-conferir.js`.
- A condição de Ibrahim é suficiente mas não necessária: HL-A também acerta 675 de 2519 casos de "V(M) não clique" e
  313 de 313 emparelhamentos sem clique. O que decide é se algum subconjunto S ⊆ M, com V(S) clique de G, deixa de ser o
  conjunto de todas as arestas de seu K_r.

**O que muda na linha do §5z7 (§5d passo com várias arestas):**
- "Ibrahim: [LIDO — abstract]" vira "[LIDO — texto completo, 4 pp.]".
- Estado: o §5d NÃO é o Teorema 3.4; é a inclusão-exclusão exata sobre os subconjuntos, da qual o Teorema 3.4 é uma regrupagem
  que só vale para M de uma aresta ou M = arestas de um K_p. Conferido em 5866 casos por `ibrahim-conferir.js`.
  Essa inclusão-exclusão exata é o passo que a prova de Hoede & Li usa antes de regrupar [LIDO — hoede.txt, linhas 300–315]; o §5d
  é então parente próximo e correto, e não é versão do teorema defeituoso.
- Acrescentar: o Corolário 3.6 de Hoede & Li (emparelhamento) falha em K4 com M = {01, 23}; Ibrahim não menciona.
- A nota do §5d diz que o termo é nulo se V(F′) não é clique; está de acordo com a exatidão acima.

---

### 2. Rose, Tarjan e Lueker, "Algorithmic aspects of vertex elimination on graphs"

Via que funcionou: relatório técnico de Berkeley UCB/ERL M483, nov. 1974, autores Rose e Tarjan (sem Lueker), página
https://www2.eecs.berkeley.edu/Pubs/TechRpts/1974/29029.html, PDF http://www2.eecs.berkeley.edu/Pubs/TechRpts/1974/Archive/ERL-m-483.pdf
(1,4 MB, camada de texto OCR razoável, rtl74.txt).
Leitura: [LIDO — §1 (definições), Lemas 1–2, Teoremas 1 e 2 com prova; o resto (Lema 3 em diante, algoritmo LEX M, Teoremas 3 e 4) só
conferido por grep dos enunciados]. A versão de periódico (SIAM J. Comput. 5 (1976) 266–283) continua NÃO LIDA: página
https://epubs.siam.org/doi/10.1137/0205021 só pago (a busca não achou PDF livre). A numeração do periódico pode diferir da do relatório.

**Enunciados (relatório de 1974, parafraseados):**
- Definição: F é triangulação de G se G+F é cordal; F é triangulação **mínima** se nenhum subconjunto próprio de F é triangulação.
- **Teorema 1.** Seja G+F cordal. F é triangulação mínima se e somente se, para cada f ∈ F, (G+F) − f não é cordal. (Prova: uma
  direção é a definição; o Lema 2 dá a outra.)
- **Teorema 2.** Seja G+F cordal. F é triangulação mínima se e somente se cada f ∈ F é o único atalho de algum ciclo de 4
  vértices em G+F. (Prova: se F mínima e f ∈ F, (G+F) − f tem ciclo sem atalho; se o comprimento ≥ 5 um subciclo de
  4 vértices sem atalho aparece, e f é o único atalho; a volta usa o Teorema 1.)

**O que muda na linha do §5z7:**
- A linha "§5l e §5z6 ... Rose, Tarjan & Lueker" passa de "[enunciado citado como Teorema 2 em Eschen & Wang; original NÃO LIDO]" para
  "[LIDO — relatório UCB/ERL M483 (1974), Teoremas 1 e 2 com prova; periódico NÃO LIDO]". O número "Teorema 2" é confirmado
  no relatório de 1974.
- O **Teorema 1** é ainda mais direto para o §5z6 do que o Teorema 2: dados cordais G ⊊ H, F = H − G é triangulação não mínima de G
  (∅ é triangulação própria), e pelo Teorema 1 há f ∈ F com H − f cordal. Isso é exatamente o "passo-chave" do §5z6 [juizo].
  O §5z6 continua sendo prova independente (por vértice simplicial), mas a precedência é fonte lida, não corolário "citado".
- O fraseado do §5z7 ("toda aresta de preenchimento é o único atalho de um C4") confere com o Teorema 2.

---

### 3. Kaplan, Shamir e Tarjan (SIAM J. Comput. 28(5), 1999, 1906–1922; FOCS 1994, 780–791)

CONTINUA VÃO. Vias tentadas e resultado:
- https://epubs.siam.org/doi/pdf/10.1137/S0097539796303044 — 403.
- https://www.cs.tau.ac.il/~rshamir/papers/KST_SICOMP99.pdf (URL palpite) e .../publications.html — 404.
- https://cris.tau.ac.il/en/publications/tractability-of-parameterized-completion-problems-on-chordal-and-/ — 404.
- https://hal-lirmm.ccsd.cnrs.fr/lirmm-00115278/document — "Access Denied" (Anubis).
- Semantic Scholar API (DOI 10.1137/S0097539796303044): openAccessPdf status CLOSED, sem URL.
- Três buscas na web (título do periódico, título do FOCS, "chordless cycle k-3"): só registros bibliográficos, resumos e artigos
  que citam; nenhum PDF.

O que se obteve é **fonte secundária**, não a KST:
- Bodlaender, Heggernes e Villanger, "Faster parameterized algorithms for Minimum Fill-In", relatório UU-CS-2008-042,
  https://ics-archive.science.uu.nl/research/techreps/repo/CS-2008/2008-042.pdf [LIDO — §1, a Proposição 5 (folclore) e a
  descrição do passo "4-Cycles" do algoritmo, uu2008.txt linhas 85–95, 238–252, 364–392; resto não lido]. Dizem: os primeiros
  algoritmos parametrizados são de Kaplan e outros, em O(m·16^k) e O(k²nm + k⁶16^k); Cai refinou para O((n+m)4^k). O passo
  "4-Cycles": num C4 sem atalho v,w,x,y, "em qualquer triangulação {v,x} é aresta ou {w,y} é aresta", e o algoritmo ramifica
  nos dois casos. Isso é o mecanismo do §5c/§5k mais uma vez, citado como evidente, sem cota de cobertura.
  Em uu2008.txt, "vertex cover", "packing" e "matching" têm 0 ocorrências (`grep -c -i -E`; controle positivo: "chordless"
  aparece em 17 linhas); logo, a cota por cobertura/empacotamento de Γ não está nesse relatório (extração do PDF inteiro; só li partes).
- Bergman e outros (item 5) provam por indução que um ciclo sem atalho de |C| vértices pede ≥ |C| − 3 arestas de preenchimento
  (Lema 1, texto lido), sem atribuir a KST no trecho lido. Isso substitui, como fonte lida, a citação de segunda mão de Fomin & Villanger.
  [LIDO — mccp.txt linhas 290–316]

O lema "ciclo sem atalho de comprimento ℓ pede ℓ − 3 arestas" fica, então, **lido em Bergman e outros (Lema 1)**, e a atribuição
a KST segue só pelo relato de Fomin & Villanger (lido antes pelo coordenador). Qualquer cota inferior por cobertura do grafo de
conflito em KST: **não verificável sem o corpo**. Não afirmo ausência.

---

### 4. Chung e Mumford, "Chordal completions of planar graphs"

URL: https://fanchung.ucsd.edu/wp/chord.pdf (camada de texto boa; chung.txt, 566 linhas).
Leitura: [LIDO — introdução, enunciados dos Teoremas 1–3, §3 prova do Teorema 2 (chung.txt linhas 1–52 e 258–295); o resto
(planar separador, grau máximo, §6) NÃO LIDO].

O que diz sobre a grade: no Teorema 2, "em L_n há n² ciclos de 4 vértices, e cada um tem de ter um atalho em qualquer completação
cordal, de modo que há uma cota inferior trivial n² para o número de arestas da completação" (frase da p. 6, parafraseada;
n² quadrados unitários da grade (n+1)×(n+1)). O teorema em si: completação cordal da grade n×n tem pelo menos c·n² log n
arestas, e há uma com no máximo 7,75·n² log n; o argumento (*): o bordo de um k-quadrado tem um atalho "k-longo",
e cada aresta k-longa é atalho de no máximo k+1 k-quadrados; somando k = 1..n dá a cota n² log n. O Teorema 2 é creditado
a Paul Seymour (texto, linha 44).

Consequências para a linha do §5z7:
- A linha "Chung e Mumford [relato: revisor, só trecho de busca]" passa a "[LIDO — §3, prova do Teorema 2]". O fato "cada face de 4 vértices
  da grade pede uma diagonal" é confirmado, como a cota trivial n².
- Na grade, os quadrados unitários têm diagonais distintas (cada diagonal pertence a um só quadrado unitário), então o grafo Γ do §5d
  restrito às faces é um emparelhamento perfeito de n² arestas, e cobertura = emparelhamento = n². A cota trivial deles é
  portanto a cota ν(Γ) = τ(Γ) nesse caso especial [juizo, derivado do enunciado; não conferido por comando]. A parte
  não trivial deles (n² log n) usa quadrados maiores, que o §5c/§5k não usam.

---

### 5. "On the Minimum Chordal Completion Polytope" (Bergman, Cardonha, Cire, Raghunathan), arXiv:1612.01966

URL: https://arxiv.org/pdf/1612.01966 (mccp.txt, 2831 linhas, texto principal + e-companion).
Leitura: [LIDO — resumo, §1, §2 (formulação IPC), Lema 1 e sua prova, Proposições 1 e 2, Exemplo 3, início da §7 (Prop. 6); o
restante (provas de faceta, experimentos, e-companion) NÃO LIDO, só varrido por grep].

Sim, a desigualdade existe. A formulação (IPC) tem, para cada sequência C de vértices, a "desigualdade cordal" (I1):
Σ_{f ∈ int(C)} x_f − (|C| − 3) ≥ Σ_{f ∈ F(C)} x_f − |F(C)| + 1 (parafraseando as colunas do PDF; int(C) são as cordas possíveis do ciclo
C, F(C) as arestas do ciclo que faltam em G). Para um ciclo C sem atalho em G, ela vira Σ_{f ∈ int(C)} x_f ≥ |C| − 3
(texto, linhas 281–288). Para |C| = 4 isso é x_ac + x_bd ≥ 1: **é exatamente a nossa cota por C4** (cada C4 induzido pede uma das duas
diagonais). Prop. 2: ela define faceta do politopo do grafo-ciclo. Lema 1: toda completação cordal de um ciclo sem atalho C, |C| ≥ 4,
contém ≥ |C| − 3 arestas de int(C) (prova por indução, no texto, mccp.txt 296–316). Prop. 1: (IPC) é formulação válida do problema
de completação cordal mínima.

Então o programa inteiro (IPC) restrito às desigualdades de C4 é um problema de cobertura por vértices em Γ (x_f ∈ {0,1}, uma
desigualdade x_u + x_v ≥ 1 por aresta uv de Γ) [juizo, minha leitura: não está dito assim no artigo]. A menos
desse remapeamento, o artigo não enuncia a cota τ(Γ) com esse nome: em mccp.txt (extração completa do PDF, 2831 linhas), "vertex cover" tem
0 ocorrências e "packing" 0 (`grep -c -i -E`; controle positivo: "chordal inequality" tem 4 ocorrências no mesmo arquivo). As 11 ocorrências de
"matching" são "matching cycles" de uma redução de dureza, sem relação. Como não li o corpo inteiro, isto vale como "não aparece no texto por busca",
não como ausência provada.

O artigo também cita (I2)–(I4) para ciclos maiores e prova que separar (I1) é NP-completo (Prop. 6 e o item a. da seção seguinte, linha 674).

**O que muda na linha "§5c piso por pares de C4 em conflito, §5k piso M − α(Γ)":** acrescentar "o programa linear/inteiro com
as desigualdades de C4, x_ac + x_bd ≥ 1, é o (IPC)/(I1) de Bergman e outros (2016), Lema 1, Prop. 1 e 2 [LIDO — trechos
acima]; a cota τ(Γ) é o valor ótimo da cobertura por vértices que ele induz nas arestas de Γ, e não aparece nomeada assim no artigo".

---

### 6. Os quatro artigos do mecanismo do misto

#### 6.1 Kneis, Mölle, Richter e Rossmanith — CONTINUA VÃO
O título do periódico é "A bound on the pathwidth of sparse graphs with applications to exact algorithms", SIAM J. Discrete Math 23(1)
(2009) 407–427; o de WG 2005 é "Algorithms based on the treewidth of sparse graphs", LNCS 3787, 385–396, DOI 10.1007/11604686_34.
Vias tentadas: busca na web (PDF de nenhum dos dois); ETH research collection (HTTP 500); dspace.library.uu.nl (403);
Semantic Scholar API (openAccessPdf CLOSED); páginas de Springer/SIAM não tentadas por serem pagas. Nada do corpo foi lido.
Só se obteve, em busca (secundário), que o artigo prova uma cota de largura de caminho em função de m
(citação de terceiros: treewidth ≤ m/5,217 e tempo O*(2^{m/5.217}); não verificado por mim). A linha "§5s ramificar até a largura
cair" fica "tema tratado (só resumo de busca)", NÃO LIDO.

#### 6.2 Arnborg e Proskurowski, Discrete Appl. Math. 23 (1989) 11–24 — CONTINUA VÃO
Vias: doi.org → linkinghub.elsevier.com (devolveu só "Redirecting"); sciencedirect.com (403); Semantic Scholar (status
BRONZE, link apenas o DOI do editor, sem texto acessível); core.ac.uk (403); busca na web (só registros). Os dois PDFs que apareceram
(MIT-LCS-TR-0394 e Aspvall–Proskurowski–Telle, uo98.txt) não são o artigo (o segundo é lido no resumo e na introdução
e só confirma que programação dinâmica em partial k-trees é padrão, citando o conjunto independente máximo em largura 10,
mil vértices, menos de 10 s, num Alpha de 150 MHz; texto: "[LIDO — resumo e §1 de Aspvall, Proskurowski e Telle (UO TR-1998-005)]",
fonte secundária). Nada do corpo de Arnborg–Proskurowski foi lido.

#### 6.3 Luby, Sinclair e Zuckerman, "Optimal speedup of Las Vegas algorithms", Inf. Process. Lett. 47 (1993) 173–180 — FECHADO
URL: https://cs.utexas.edu/~diz/Sub Websites/Research/optimal_speedup_of_las_vegas_algorithms.pdf (versão de fev. 1993, rev. jun. 1993;
luby.txt, 28 KB). Leitura: [LIDO — resumo, §1 e enunciados dos Teoremas 3, 5 e 7 (luby.txt linhas 1–60, 395–450, 536–550); provas e §4 NÃO LIDAS].
O que diz: **um** algoritmo Las Vegas A, tratado como caixa-preta; estratégia S = (t1, t2, …): rode A por t1 passos,
reinicie com bits independentes por t2, etc. Com a distribuição conhecida, a estratégia ótima é de corte fixo S_t = (t,t,t,…)
(Teorema 3). Sem saber a distribuição, a estratégia universal S_univ = (1,1,2,1,1,2,4,1,1,2,1,1,2,4,8,…) — todos os
comprimentos são potências de 2 e, a cada par de rodadas de um comprimento, executa-se uma de comprimento dobrado — tem
T(S_univ) ≤ 192·ℓ_p·(log ℓ_p + 5) (Teorema 5, ℓ_p = o ótimo de corte fixo; o símbolo ℓ_p aparece corrompido na extração, o resto
confere com o resumo do artigo, "O(ℓ log ℓ)"), e nenhuma estratégia universal faz melhor que ~(1/8)·ℓ·log ℓ no pior caso (Teorema 7).
**O que isso NÃO é:** não trata de uma corrida entre dois algoritmos diferentes (MCQ contra andador); trata de reinícios de um algoritmo aleatório.
O "orçamento que dobra" do §5t é parente (potências de 2), mas aqui a ideia é reiniciar do zero com sementes novas, e não
alternar dois algoritmos determinísticos. Em luby.txt, "portfolio" e "several algorithms" têm 0 ocorrências no arquivo inteiro e `grep -c -i
"doubl"` dá 0 (controle positivo: "Theorem" aparece em 17 linhas); a ideia de dobrar está descrita como "potências de dois" e não como "orçamento".
Mudança na linha: de "[LIDO — resumo de busca]" para "[LIDO — resumo, §1, Teoremas 3, 5 e 7]"; e a nota "o artigo trata de reiniciar um
algoritmo aleatório, não de correr dois algoritmos".

#### 6.4 Gomes e Selman, "Algorithm portfolios", Artif. Intell. 126 (2001) 43–62 — FECHADO
URL: https://www.cs.cornell.edu/gomes/pdf/2001_gomes_ai_portfolios.pdf (20 páginas; gomes.txt, 50 KB).
Leitura: [LIDO — resumo, §1, §4 (modelo de dois algoritmos, linhas 405–440) e §5 (interleaving, linhas 540–680) em gomes.txt; §2 e §3
só por títulos]. O que diz: combinar vários algoritmos **estocásticos** em carteira, rodando em paralelo ou
intercalados num processador; avaliação empírica em coloração de grafos, completação de quadrado latino, planejamento logístico e
programação inteira mista, com perfis de custo; mostra que estratégias de variância alta ("risco") podem valer a pena em carteira; compara intercalação
com reinício (a reinício num processador supera a intercalação nas distribuições da Fig. 7, e a intercalação dá flexibilidade para combinar
distribuições muito diferentes, linhas 611–614). Não há orçamento que dobra: `grep -c -i -E "doubl"` = 0 em gomes.txt, e as linhas
de "intercalar" são divisão fixa de tempo. Controle positivo: "interleav" tem 16 linhas no mesmo arquivo.
Mudança: de "[LIDO — resumo de busca]" para "[LIDO — resumo, §1, §4, §5]"; a carteira intercalada é a ideia próxima do §5t,
sem o dobrar do orçamento.

---

### Mudanças recomendadas ao §5z7 (resumo)

1. §5d vs Hoede & Li: trocar "não foi comparada termo a termo" por: o §5d é a inclusão-exclusão exata (soma sobre todo F′ ⊆ F); o Teorema 3.4
   é a regrupagem dela, que só vale para M de uma aresta ou M = todas as arestas de um K_p (487 de 487 e 1863 de 1863); falha em 669 de 669
   nas classes de "V(S) clique sem K_r completo"; o §5d acerta em todos os 5866 casos (`ibrahim-conferir.js`). Ibrahim lido por inteiro.
   Acrescentar que o Corolário 3.6 de Hoede & Li (emparelhamento) falha em K4 com M = {01,23}.
2. Rose–Tarjan–Lueker: leitura "[LIDO — relatório de 1974, Teoremas 1 e 2 com prova]"; periódico NÃO LIDO. O Teorema 1 (F mínima sse nenhuma
   aresta sai) é o passo-chave do §5z6.
3. Kaplan–Shamir–Tarjan: continua NÃO LIDO. O lema ℓ−3 está provado em Bergman e outros, Lema 1 (lido); a cobertura τ(Γ) não aparece nesse artigo.
4. Chung–Mumford: "[LIDO — §3, prova do Teorema 2]"; a cota n² das faces da grade é o caso Γ = emparelhamento perfeito.
5. Bergman e outros: a desigualdade x_ac + x_bd ≥ 1 é o caso |C| = 4 de (I1) (Prop. 1, 2, Lema 1). O problema inteiro com elas é a cobertura por vértices
   de Γ [juizo]; sem "vertex cover" nomeado no artigo (grep 0).
6. Luby e outros e Gomes e Selman lidos nos corpos: o primeiro é reinício de um algoritmo aleatório; o segundo é carteira intercalada empírica;
   nenhum trata de corrida com orçamento que dobra entre dois algoritmos determinísticos.
7. Kneis e outros, Arnborg e Proskurowski: continuam NÃO LIDOS; vias listadas acima.
8. Item 20 da §6: reescrever o que sobra: KST (1999 ou 1994), Kneis (2009 ou WG 2005), Arnborg–Proskurowski (1989), e a versão do periódico de Rose–Tarjan–Lueker
   (a dos três acima são só paywall).

## Anexo C. Relatório do pior caso (subagente, na íntegra)


Pedido do arquiteto, 2026-11-13. Objeto: `research/labs/clique-maximo-espacos/experimentos/misto-andador-cores.js`
(padrão = C27) e `andador-clique-maximo.js`. Nenhum arquivo do repositório foi editado. Ideia e algoritmo:
Guilherme Farias Lima. Aqui só se organiza, testa e critica.

Pasta de trabalho (todos os scripts citados estão nela):
`C:\Users\guilh\AppData\Local\Temp\claude\0a824a9529cd4241\4554c4d9-2fe6-495d-b5a2-ea1f64827407\scratchpad\coord\`.
Os comandos abaixo rodam dessa pasta. As cópias instrumentadas do misto se regeneram com `sh gera-copias.sh`.
O `sha256` do script do repositório que foi copiado é `253ccac0…9e2ed3` (`sha256sum`, nesta sessão).

Nenhum número abaixo usa tempo de relógio. O único prazo é o padrão `TEMPO_MS=20000` do script, e só serve para
cortar execuções do MCQ. Nas linhas em que ele cortou, isso está dito.

---

### 1. O que está provado

#### Enunciado

Hipóteses sobre o código: C27 exato (`COTA_DENTRO=0 TAUS=c40 ORD_A=mg CONTA_MF=1 KAPPA=1 BANCO0=1 RAMO=1 RETOMA=1
RAIZ_TETO=1 TETO=1 TAU_PEQ=4`, `ORDEM=AM`, `FRAC_A=1`, sem `ORC0`), sem prazo de relógio, n ≤ 512. Supõe-se também
que o andador devolve α(A[P]) exato. Isso é a correção do andador, que tem a prova da DOM no cabeçalho de
`andador-clique-maximo.js` e o `conferir` do repositório. Não foi refeita aqui.

**Teorema.** Com essas hipóteses, para todo grafo G de n vértices:

  custo(misto) ≤ 501 · custo(MCQ) + n² + 1600·n.

A constante 501 é grosseira. A forma útil é a decomposta, que mostra de onde vem cada termo:

  custo(misto) ≤ 5·custo(MCQ) + B0 + Σ_{testes} od(x) + Σ_{corridas u} [ b1(u) + R_u·ovA(u) ]

- B0 = n² + 1600·n é o saldo inicial do banco.
- od(x) ≤ m + τ² é o passo que um teste dá além do orçamento.
- b1(u) = max(256, m_u²) é o orçamento da 1ª rodada.
- R_u é o número de rodadas.
- ovA ≤ 4m(τ+1) + τ² + 1 é o passo que o andador dá além do orçamento.

Com `ORDEM=MA`, o termo b1(u) some da corrida, e a mesma conta dá custo(misto) ≤ 22·custo(MCQ) + n² + 1600·n
(Lema 3', abaixo).

#### Notação

T é a árvore do MCQ puro (`W.rodaM(g,false)`). Para um nó x, c(x) é o custo gasto no quadro de x (pintura mais o laço
de ramificação), e custo(MCQ) = Σ_x c(x). pinta(x) é o custo de `gulosaCores(P_x)`, e pinta(x) ≤ c(x). C_M(u) é o
custo da subárvore do MCQ em u. O é o conjunto dos nós externos visitados pelo misto, e Cr ⊆ O são os nós em que houve
corrida.

#### Lema 1 (mesma árvore e mesmo recorde)

O é um subconjunto de T fechado para prefixos. A ordem de visita é a mesma, e o recorde `best` em cada ponto é o
mesmo do MCQ.

*Prova.* Indução na ordem de execução. Num nó x ∉ Cr, o misto pinta P com a mesma `gulosaCores` e o mesmo g, e
percorre os filhos com a mesma regra de corte `tam + cor[i] ≤ best`. O teste de largura e o `RAMO` mexem só em
`banco`, nunca em `best` nem em P.

Num nó u ∈ Cr, a corrida termina com best = max(best_entrada, tam + ω(G[P_u])), por um dos dois caminhos:

- o andador vence e faz `best = max(best, tam + α(A[P]))`, com α(A[P]) = ω(G[P]);
- `puroG` termina. Ele é o MCQ com a mesma regra e o mesmo `best` compartilhado, porque um ensaio do andador que
  estoura não escreve `best`.

A subárvore do MCQ em u termina com o mesmo valor (correção do ramifica-e-corta com cota de cores). ∎

O lema derruba dois mecanismos sugeridos no pedido:

- O MCQ da corrida herda o recorde e a ordem: é a mesma variável `best`, e a mesma pintura.
- A árvore não muda depois de um fechamento pelo andador, porque o valor de `best` que sai é o mesmo.

*Medido* (`node checa-arvore.js 20000 5000000`): em 20000 grafos (n de 8 a 50, p uniforme em [0,05; 0,95]) valem duas
coisas:

- custo externo + custo do MCQ das corridas ≤ custo(MCQ) + pinturas repetidas, sem nenhuma violação;
- nos 2409 grafos em que o andador não venceu nenhuma corrida, vale a **igualdade** exata nos 2409.

#### Lema 2 (banco)

  Σ testes ≤ B0 + Σ_{x∈O, m_x≥2} pinta(x) + Σ_x od(x),  com od(x) ≤ m_x + τ_x²

Aqui τ = 4 quando m ≤ 41 (`TAU_PEQ`) e τ = 40 quando m ≥ 42.

*Prova.* O dinheiro só entra por crédito (κ = 1 vezes a pintura externa, nos nós com m ≥ 2) e só sai por teste. O
`RAMO` só reparte e devolve, então vale B0 + créditos − Σ testes = banco final. Resta mostrar que o banco final é
≥ −Σ od.

Cada teste começa com orçamento L = min(saldo, m²):

- se L < 0, `largAte1` aborta antes de qualquer trabalho;
- se L ≥ 0, ele gasta no máximo L mais um passo. O passo custa m no atalho `CEDO`, ou resta + s² no laço, com
  s = bd ≤ τ, porque o preenchimento só roda se bd ≤ τ. Então o saldo local fica ≥ −od.

A "massa negativa" (soma das partes negativas dos saldos guardados ao longo do caminho) só cresce num teste, e cresce
no máximo od. A repartição não cria massa negativa:

- se tot ≥ 0, ⌊tot/(i+1)⌋ ≥ 0 e o resto também é ≥ 0;
- se tot < 0, as duas partes ficam ≤ 0, porque ⌊tot/(i+1)⌋ ≥ tot.

A fusão não aumenta a massa negativa. ∎

*Medido* (`node confere-banco.js 3000 6200000`, cópia `misto-instr3.js`): a conservação vale em todos os 3000 grafos,
sem violação do lema e sem banco final abaixo de −Σ od.

#### Lema 3 (corrida com RETOMA, ordem AM)

  gasto(u) ≤ 3·C_M(u) + b1(u) + R_u·ovA(u)

*Prova.*

- `puroG` é um prefixo da execução da subárvore do MCQ em u (Lema 1), então gasta ≤ C_M(u).
- O andador gasta ≤ Σ_{r≤R}(b_r + ovA) = (2^R − 1)·b1 + R·ovA.
  - Se R ≥ 2, o MCQ pausou nas rodadas 1..R−1. Logo C_M(u) > Σ_{r<R} b_r = b1(2^{R−1} − 1), e
    (2^R − 1)·b1 = 2·b1(2^{R−1} − 1) + b1 < 2·C_M(u) + b1.
  - Se R = 1, o gasto é ≤ b1 + ovA.

ovA é o maior bloco de custo entre duas chamadas de `confere()` dentro de `andar`:

- no `gera`, as chaves custam ≤ 4·|usa|·τ;
- no `minGrau`, o preenchimento custa s² ≤ τ².

Isso usa que a ordem do andador (`minGrau` em `induz(A,P)`) é a mesma do teste: varredura por índice crescente,
menor estrito, mesmo preenchimento. Logo toda fronteira tem ≤ τ vértices. ∎

*Medido* (`node confere-corrida.js 3000 6000000`, cópia `misto-instr2.js`, com C_M(u) recalculado à parte com o
recorde de entrada): 13984 corridas, nenhuma violação, menor folga 289, maior R = 7.

**Lema 3' (variante `ORDEM=MA`).** Se o andador tentou R_A vezes, o MCQ já tinha pausado R_A vezes. Então
C_M(u) > b1(2^{R_A} − 1) ≥ R_A·b1. O andador gasta < C_M + R_A·ovA. Daí gasto(u) ≤ 2·C_M(u) + R_A·ovA ≤ 6,82·C_M(u),
**sem o termo b1**.

#### Lema 4 (pintura de um pedaço que passou no teste)

Se o teste de largura de u aprovou com limiar τ, toda classe de cor de G[P_u] tem ≤ τ+1 vértices. Uma classe é um
clique de A, e o primeiro vértice dela a ser eliminado tem grau ≥ |classe| − 1, que o teste exigiu ser ≤ τ. Como
Σ_c |U_c| = Σ_v cor(v), e cada classe custa pelo menos o primeiro `pc(Q)` mais 2 por vértice:

  pinta(u) ≥ Σ_v cor(v) + 2m ≥ m²/(2(τ+1)) + m/2 + 2m

O mínimo de Σ_v cor(v), com classes de tamanho ≤ q, vem de encher as primeiras classes (troca de duas classes). Daí:

- m² ≤ 82·pinta(u) com τ = 40;
- m² ≤ 10·pinta(u) com τ = 4;
- o piso 256 (m ≤ 16, τ = 4) fica ≤ 47,4·pinta(u).

Então b1(u) ≤ 82·pinta(u) ≤ 82·C_M(u).

#### Montagem

ovA/b1 ≤ 4,82 para todo m (máximo em m = 42: (164·42 + 1601)/42²). Com R ≤ 1 + (R−1) e (R−1)·b1 ≤ C_M(u), sai
R·ovA ≤ 4,82·b1 + 4,82·C_M. Então gasto(u) ≤ 7,82·C_M(u) + 5,82·b1(u) ≤ 485,1·C_M(u).

od(x) ≤ m + τ² ≤ 13,1·pinta(x), porque pinta ≥ 3m (cada escolha custa ≥ 3) e m ≥ 42 quando τ = 40.

Somando, com O∖Cr e as subárvores de Cr disjuntas dentro de T:

  custo(misto) ≤ 15,1·Σ_{O∖Cr} c(x) + 500,2·Σ_{Cr} C_M(u) + B0 ≤ 501·custo(MCQ) + n² + 1600n.  ∎

Com `ORDEM=MA`, a parcela de Cr cai para 1 + 14,1 + 6,82 = 21,92 (a mesma soma com o Lema 3' no lugar do Lema 3),
e sai a cota de 22.

---

### 2. O que caiu, e o mecanismo

1. **"O misto fica abaixo de 2× o MCQ" (§5z4) não vale fora daquelas famílias.** O mecanismo é o termo aditivo da
   corrida: **b1 = max(256, |P|²), gasto pelo andador na 1ª rodada mesmo quando a subárvore do MCQ custa muito
   menos.** Com `ORDEM=AM` o andador sempre corre primeiro. Se ele custa mais que b1 e o MCQ custa menos, a corrida
   paga b1 + C_M. A conta "≈ 8·min" do comentário da linha 99 do script vale só sem esse piso. A nota §5t inclui o
   piso ("mais o piso |P|²"); o comentário não. E o "andador gasta até o dobro do MCQ" do §5y só vale quando
   C_M(u) ≥ b1.
2. **Na raiz entram dois n².** O teste da raiz pode gastar até n² (`TETO=1`), e a corrida da raiz paga b1 = n². Num
   grafo em que o MCQ custa Θ(n^{1,5}), a razão cresce como √n (família MV, §3). Isso fica dentro do termo
   b·poly = n² + 1600n da cota, mas é passo de verdade no pior caso.
3. **Pedaços pequenos (m de 6 a 10).** O piso 256 é maior que a subárvore do MCQ (30 a 50 unidades), e o andador
   nesses pedaços custa 260 a 450. Por corrida, mediu-se até 6,375 vezes C_M(u), com uma previsão de 9,8 para um
   pedaço de 6 vértices.
4. **Não é a causa:** nenhum dos três mecanismos sugeridos no pedido vale.
   - O MCQ de dentro herda recorde e ordem (Lema 1).
   - A árvore não muda depois de um fechamento pelo andador (Lema 1).
   - O banco só recebe crédito de pinturas externas, que são exatamente pinturas do MCQ. A pintura repetida na raiz de
     `puroG` não dá crédito, e o crédito fica limitado a 1 vez a pintura (Lema 2).
5. **O "≈ 2" das medições é o próprio banco.** Com κ = 1, os testes gastam até a soma das pinturas externas, que é
   quase todo o custo do MCQ. Com o MCQ bem acima de B0, o teste gasta ≈ 0,8 a 1,0 vez o MCQ (§3, tabela B), e a
   razão fica perto de 2 mais o que as corridas perdem.
6. **Resposta errada: nenhuma.** O misto foi conferido em mais de 2,1 milhões de grafos (soma das fontes abaixo), com
   respostas iguais à força bruta ou ao MCQ em todas:
   - exaustivo, todos os grafos rotulados com n ≤ 7, contra `omegaBruta`;
   - 20000 + 3000 + 3000 + 3000 aleatórios;
   - todas as famílias.

   As linhas em que o MCQ estourou o prazo (`ckt(300,…)`, `G(140; 0,9)`) não foram conferidas.

---

### 3. Busca adversarial

Razão = custo(misto C27) ÷ custo(MCQ) (`W.rodaM(g,false)`), na unidade do script. "liq" = (misto − n² − 1600n) ÷ MCQ,
isto é, a razão depois de tirar o termo aditivo da cota.

#### A. Exaustiva e subida de encosta em n pequeno (regime em que B0 ≫ MCQ)

| busca | maior razão | onde | comando |
|---|--:|---|---|
| todos os rotulados, n = 3/4/5/6 | 2,200 / 3,269 / 3,879 / 4,205 | arestas no comando | `node exaustivo.js 6` |
| todos os 2.097.152 rotulados, n = 7 | **4,655** | E = 665549, arestas `[[0,1],[0,3],[0,4],[1,2],[1,3],[1,4],[1,5],[1,6],[2,5],[3,6],[4,6]]` | `node exaustivo.js 7` (0 erradas) |
| subida, n = 8 | **4,794** | semente 41 | `node subida.js 8 0.5 41 5000 bruta` |
| subida, n = 10 / 12 / 16 / 20 / 24 | 3,678 / 4,099 / 3,963 / 4,394 / 4,522 | sementes 42 / 43 / 7 / 44 / 2 | `node subida.js 24 0.5 2 3000 bruta` (análogos) |
| subida, n = 32 / 40 | 3,653 / 3,511 | semente 7 | `node subida.js 40 0.5 7 3000 bruta` |

O grafo final da subida é impresso pelo próprio comando (campo `ausentes`). As sementes são deterministas.

#### B. Subida no regime custo(MCQ) ≳ B0 (penalidade suave abaixo do piso `minMCQ`)

| n, p inicial, semente, passos, piso | razão | MCQ | teste de largura | andador |
|---|--:|--:|--:|--:|
| 60, 0,9, 31, 800, 300000 | **2,353** | 302224 | 283631 | 87160 |
| 60, 0,9, 33, 800, 300000 (alvo liq) | 2,229 (liq 2,079) | 665690 | 572070 | 200931 |
| 30, 0,9, 13, 2000, 5000 | 3,474 | 5059 | 5318 | 5927 |
| 40, 0,8, 11, 1500, 20000 | 2,423 | 20114 | 18706 | 9036 |
| 40, 0,65, 21, 2500, 30000 | 2,207 | 30162 | 26117 | 9612 |
| 50, 0,7, 12, 1000, 50000 | 2,035 | 50045 | 45188 | 7161 |
| 70, 0,8, 32, 600, 300000 | 2,000 | 300165 | 299809 | 1220 |

Comando: `node subida.js <n> <p> <sem> <passos> bruta|liq <minMCQ>`. Saídas em `sub-*.txt` (as linhas truncadas na
lista de ausentes).

[medido] Quando o MCQ passa de B0, o teste gasta quase exatamente o crédito das pinturas, e a razão fica entre 2,0 e
2,35. Neste regime nenhuma subida passou de 2,35.

#### C. Por corrida (gasto da corrida ÷ C_M da mesma subárvore)

- `node por-corrida.js 3000 6000000` mediu 13984 corridas:
  - m ≤ 41: máximo **6,375** (m = 9, C_M = 48, gasto 306; G(20; 0,648), semente 6001075);
  - m ≥ 42: máximo 4,237.
- `node pedaco.js <m> 30000 <m>` procurou pedaços de largura ≤ 4 em que o andador passa de 256. A tabela dá a razão
  prevista (256 + pintura)/pintura:

| m | razão prevista | andador | pintura |
|--:|--:|--:|--:|
| 6 | 9,83 | 264 | 29 |
| 7 | 9,00 | 257 | 32 |
| 8 | 7,74 | 319 | 38 |
| 10 | 6,12 | — | — |
| 12 | 5,00 | — | — |

  As arestas ausentes dos pedaços saem na saída do comando. [palpite] Não foi montado um grafo em que muitos desses
  pedaços sejam folhas podadas do MCQ: a árvore teria de ser superpolinomial, e os ancestrais teriam de reprovar no
  teste.

#### D. Famílias estruturadas

| família (construção em `fam.js` / `fam-mv.js`) | n | razão | mecanismo | comando |
|---|--:|--:|---|---|
| MV(q,k): K_{q×k} mais um vértice espia ligado só a um transversal | | | teste da raiz ≈ n², andador da raiz perde b1 = n², MCQ = Θ(n^{1,5}) | `node fam-mv.js q,k` |
| MV(10,10) | 101 | 13,40 | | |
| MV(15,15) | 226 | 20,86 | | |
| MV(20,20) | 401 | 28,49 | | |
| MV(22,22) | 485 | 31,57 | | |
| **MV(26,19)** | 495 | **35,70** | máximo da grade q = 14..32, n de 400 a 511 | saída `mv-grade.txt` |
| multipartido K_{20×12} | 240 | 5,45 | corrida na raiz, andador perde n² | `node fam.js multi 20,12` |
| multipartido K_{41×k} | 82 a 492 | 3,56 a 4,66 | teste da raiz aborta em n², sem corrida | `node fam.js multi 41,8` |
| complemento de grade 8×8 / 14×14 | 64 / 196 | 3,41 / 2,88 | corrida da raiz; o MCQ vence com R = 3 ou 4 | `node fam.js cgrade 8,8` |
| complemento de k-árvore parcial | até 200 | 0,000 a 3,70 | o misto ganha quando n cresce | `node fam.js ckt 60,8,0.7,100` |
| junção t C5 + s cópias do pedaço de 6 | até 54 | 0,000 a 1,65 | corrida da raiz, o andador vence | `node fam-mix.js 4,2` |

- **A razão cresce com n na família MV:** razão ÷ √n = 1,33 (n = 101), 1,39 (226), 1,42 (401), 1,43 (485), por conta
  sobre as linhas acima.
  - [provado, Lema 4] O crescimento para quando a parte chega a q = 41. Isso exige n ≳ 1700, fora do limite n ≤ 512 do
    script (`BIT`, `LOC`).
  - Em liq, MV é sempre negativo (−36 a −135). É termo aditivo, não multiplicativo.
- A subida partindo de MV (`node subida-mv.js 15 15 2 300`) só leva o teste da raiz até n²: de 20,86 para 22,31.

#### E. `ORDEM=MA` (o MCQ corre primeiro), medido

- `ORDEM=MA node fam-mv.js 26,19`: 18,59. A parcela do andador da raiz some, e sobra o teste da raiz.
- `ORDEM=MA node fam.js multi 20,12`: 3,30.
- Famílias do script (`ORDEM=MA TEMPO_MS=10000 SEM=0 node <repo>/misto-andador-cores.js familias "..."`; saídas
  `fam-C27MA.txt` contra `fam-C27.txt`), custo C27 → C27+MA:

| família | C27 | C27+MA | efeito |
|---|--:|--:|---|
| Paley P_137 | 1647106 | 1589319 | melhora 3,5% |
| G(140; 0,5) | 644438 | 644411 | igual |
| junção 30 C5 | 30570 | 58553 | piora 1,9× |
| união t = 14 | 126707 | 203106 | piora 1,6× |
| JA t = 10 | 26964 | 38605 | piora |
| JB t = 8 | 354795 | 491086 | piora |

  Nos aleatórios densos o efeito é desprezível. Onde piora, continua muito abaixo do MCQ (que estoura ali), menos no
  JA, em que os dois são baratos.

---

### 4. O que testar a seguir

1. **Ligar b1 à pintura em vez de |P|².** Por exemplo b1 = max(c·pinta(u), …): a pintura já é calculada para o
   crédito do banco. [hipótese] Isso tira o termo b1 da cota sem trocar a ordem para MA, que perde na junção e na
   união (§3E), e baixaria a constante provada de 501 para algo da ordem de 15 a 20. Medir no MV, no pedaço de m = 6 e
   nas 89 linhas do §5z4.
2. **Medir C27 + `ORDEM=MA` nas 89 linhas do §5z4, com três sementes.** É a única variante já com cota provada pequena
   (22·MCQ + n² + 1600n). O preço medido aqui é de até 1,9× na junção de C5.
3. **O teste da raiz (n²) é o último termo aditivo grande** (MV com MA: 18,6). Limitar o teste da raiz por uma fração
   de B0 ou pela pintura da raiz custa a junção de C5 (§5u, §5y). Registrar como troca, sem decidir aqui.
4. **Constante do od.** O passo de τ² = 1600 por teste com m ≥ 42 dá a maior parcela da cota com MA (13,1). Ele é
   pessimista: um teste só passa do orçamento uma vez, e o passo real é menor. Uma conta mais fina (s² só no passo
   que estoura) deve baixar a constante. Isso é só conta, não muda o código.
5. **Achar um caso multiplicativo acima de 2,4 com o MCQ ≫ B0.** Seriam exponencialmente muitas folhas-corrida do tipo
   "pedaço de 6 a 10 vértices em que o andador perde", com ancestrais que reprovam no teste. Não foi achado. A
   construção de §3C sugere o alvo.
6. Nada disto tem parecer de `revisor-critico`. As provas são leitura do código, com conferência numérica das
   desigualdades: os lemas 1 a 3 têm medições, e o Lema 4 não tem.

#### Arquivos

Scripts:

- `h.js` (harness);
- `gera-copias.sh`, `faz-instr2.js` (cópias instrumentadas `misto-mod.js`, `misto-instr*.js`);
- `checa-arvore.js`, `confere-banco.js`, `confere-corrida.js` (lemas);
- `exaustivo.js`, `subida.js`, `subida-mv.js`, `por-corrida.js`, `pedaco.js`, `sonda-andador.js`, `fam.js`,
  `fam-mv.js`, `fam-mix.js`, `um.js`.

Saídas: `mv-grade.txt`, `sub-*.txt`, `fam-C27.txt`, `fam-C27MA.txt`.

## Pior caso: estado depois da revisão

> **Nota de 2026-11-17:** o padrão de `misto-andador-cores.js` passou a ser o C31, com cota provada de 22,8145·MCQ
> sem termo aditivo (§5z9 e §5z10 de [[research/labs/clique-maximo-espacos/aresta-pascal-vizinhanca-2026-11-08.md]]).
> Os comandos deste relatório que chamam o script precisam agora de `PERFIL=C27` para reproduzir os números do C27.

O anexo C é o relatório do subagente (opus). Um segundo subagente (opus), instruído a refutar, releu o código linha
a linha e procurou violações. Não derrubou nenhum lema. O que fica, com as ressalvas dele:

**Cota** [relato: anexo C, e revisor]. Para o C27 com as demais variáveis no padrão, `ORDEM=AM`, sem prazo de
relógio, n ≤ 512, e supondo o andador exato:

  custo(misto) ≤ 501 · custo(MCQ) + n² + 1600·n.

- A constante 501 é grosseira. A forma decomposta do anexo C mostra as parcelas.
- É prova por leitura do código, feita por um subagente e relida por outro. Não houve conferência formal
  independente, nem parecer de `revisor-critico`.
- O revisor testou a desigualdade em milhares de grafos aleatórios e não achou violação [relato: revisor,
  `rev/cota.js`].

**O "abaixo de 2 vezes" do §5z4 da nota-mãe não é geral.** Na família MV(q, k) — multipartido completo com q partes
de k vértices, mais um vértice ligado a um só vértice de cada parte — a razão custo(misto) ÷ custo(MCQ) é grande.
O coordenador rodou de novo `node fam-mv.js 26,19` e `node fam-mv.js 10,10`:

| grafo | n | custo MCQ | custo misto | razão |
|---|--:|--:|--:|--:|
| MV(10,10) | 101 | 1633 | 21887 | 13.403 |
| MV(26,19) | 495 | 14317 | 511157 | 35.703 |

- **Mecanismo:** nesses grafos o MCQ custa pouco (perto de n elevado a 1,5), e o misto paga dois termos de ordem
  n² na raiz: o teste de largura e a primeira rodada da corrida. É o termo aditivo da cota, não o multiplicativo.
- A razão cresce com n nessa família, perto de c·√n com c entre 1,3 e 1,6 conforme a forma [relato: revisor]. Para
  q de 29 para cima, o andador vence a corrida e só o teste da raiz pesa [relato: revisor].
- No regime em que o MCQ custa mais que o saldo inicial do banco, a maior razão achada foi 2,35 [relato: anexo C].

**Resposta errada: nenhuma achada**, incluindo todos os grafos rotulados com até 7 vértices contra força bruta
[relato: anexo C]. Ressalva: isso vale sem prazo. Com o prazo padrão, o misto pode não terminar onde o MCQ termina
[relato: revisor, um caso com n = 116].

**O que fazer com isso** [juizo]:
- pelo critério do Guilherme (pior caso), o misto C27 hoje **perde** para o MCQ puro por um fator que cresce com
  √n em grafos fáceis para o MCQ. O ganho dele está nas famílias em que o MCQ não termina;
- a recomendação do anexo C é ligar o orçamento da primeira rodada à pintura do nó, em vez de |P|². É hipótese, não
  medida;
- trocar para `ORDEM=MA` baixa o MV(26,19), mas piora a junção e a união [relato: anexo C]. É troca, não ganho.

