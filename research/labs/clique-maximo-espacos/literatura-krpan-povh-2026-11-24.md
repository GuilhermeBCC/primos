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

# Krpan e Povh 2026: descascar por teto em vez de por contagem

> [!aviso] **O artigo não é deste projeto.** Pedido do Guilherme em chat (2026-11-24): *"Sim, ler Krpan-Povh"*,
> depois da varredura [[research/avaliacoes/arxiv-labs-2026-11-24/varredura.md]] e de `OP-996`. Lido pelo agente
> (arquiteto, em chat). Nada passou por `revisor-critico` nem `revisor-integrador`.

**Profundidade:** [LIDO — texto completo]. Das págs. 1 a 24 (§1 a §8.1), a leitura veio de um subagente, a partir do
HTML do arXiv. Ele parafraseou as definições e conferiu as cotas da Prop. 19 contra a prova da §6.2. Das págs. 25 a 40
(§8.1 até as referências), o agente leu o PDF direto. As tabelas 1 e 2 foram vistas como imagem e estão pequenas
demais para ler número por número. Por isso nenhum valor por grafo é citado aqui.

## 1. O que o artigo faz

- **Teto ω^u.** É qualquer função com ω(G) ≤ ω^u(G) ≤ |V|. Para a peça ficar única, o teto tem que ser
  **crescente**: subgrafo nunca tem teto maior (Def. 3). Cores do DSatur **não** são crescentes; theta de Lovász,
  coloração vetorial, grau e densidade são.
- **(k,ω^u)-core (Def. 9).** Tira o vértice v se o teto da vizinhança dele for menor que k, e repete. É o k-core com
  "grau" trocado por "teto da vizinhança".
- **(k,d,ω^u)-truss (Def. 16 e 17).** Uma aresta uv fica se ela está num clique K de d+2 vértices cuja **vizinhança
  comum** tem teto ≥ k − d. Com d = 0, é a vizinhança comum de uv. O d sobe o tamanho do clique testemunha. Custa mais
  e corta mais.
- **Correção.** Nenhum k-clique se perde (Props. 12, 20 e 25). Isso vale até para teto que não é crescente.
- **Tempo.** O core custa O(n + w·m), e o truss custa O(n + (√m + w)·m^{(d+4)/2}), onde w é o custo de um cálculo de
  teto (Props. 11 e 19).
- **Laço de melhora (Alg. 6 e 7).** Começa com k = ω^u(G). Aplica o truss_core com limiar k − 1. Se o teto do que
  sobrou ficar menor que k, então ω < k, e o laço baixa k e recomeça do grafo inteiro. Se não, sobe d. Para quando
  d + 2 > k: aí sobra um k-clique de verdade, e o teto é exato.
- **tc+rs (Alg. 8).** Alterna o truss_core com "structions", reduções que baixam ω em exatamente 1.

## 2. O que mediram

- **Grafos.** 73 grafos DIMACS, EVIL e Sloane, com menos de 45000 arestas `[relato: PDF pág. 29, lido como imagem]`,
  25 minutos cada. Não usaram G(n,p) sorteado
  nem família de pior caso.
- **Fig. 1.** Gap médio acima do ótimo ao longo do tempo. Com theta (sdp), o gap fica pequeno. Com DSatur e tc, fica
  perto de 10% nos pequenos e mais alto nos médios. Com teto trivial, tc+rs tira a maior parte do gap no primeiro
  minuto.
- **Fig. 3.** O DSatur com tc+rs chega ao teto do theta mais rápido que o próprio theta em toda faixa de densidade
  abaixo de 0,7. Acima de 0,8 ele perde `[relato: PDF pág. 33, Fig. 3, lido como imagem]`, e os autores dizem que a redução "is less effective on very dense graphs".
- **§9.2.** Melhoram o teto certificado de três grafos DIMACS com ω desconhecido: C500.9 de 83 para 73, C1000.9 de 122
  para 115 e C2000.9 de 177 para 168. Custou de 4 a 17 dias de máquina. Tentaram 72 em C500.9 e pararam depois de três
  dias.
- **Código.** É público: GitHub `Rudolfovoorg/Improving_Upper_Bounds_of_MCP_using_Reduction_Rules` e Zenodo
  10.5281/zenodo.21336337 `[relato: PDF pág. 38, "Data availability", lido como imagem]`. Não foi baixado aqui.

## 3. O que isso diz ao lab `[juízo]`

1. **A ideia nova para o lab é trocar contagem por teto ao descascar.** O NUCLEO5 e o ARESTA5 do lab
   (`algoritmo-em-construcao.md`, l. 125) descascam por **contagem** de 5-cliques vivos. O misto do lab usa **cores**
   como teto, mas dentro da ramificação. O artigo junta as duas coisas: descasca vértice ou aresta pelo **teto da
   vizinhança comum** e repete até não mudar. Lendo `estado-do-lab-2026-11-10.md` §6 e §7, o lab não tem essa
   combinação como peça própria. Mas `claims-certas` §6 já lista "cores, descascar, theta" como rotas medidas, cada uma
   com pior caso que cresce.
2. **A parede do lab aparece também lá.** O lab diz que a parede é o grafo aleatório sem forma, de densidade média a
   alta (estado do lab §7). O artigo diz que a redução perde força nos grafos mais densos (Fig. 3, §2 acima). Em C500.9 ficou
   parado em 73 depois de três dias tentando 72 (§9.2). Que a família C é sorteada com densidade 0,9 é `[relato: de
   memória sobre o DIMACS, não conferido]`. Se for, é a mesma parede, vista por outro método.
3. **O d do artigo é parente da escada do lab.** A testemunha da aresta é um clique de d+2 vértices, e a escada do lab
   sobe por nível de clique. A diferença é o teste: o lab conta cliques do nível, e o artigo cobra teto ≥ k − d na
   vizinhança comum.
4. **Não muda o critério "superada".** Esse critério fala da nucleus decomposition de Sariyüce 2015. O artigo cita essa
   decomposição ([45]) e diz que o truss dele "is different", porque usa teto. Então a escada do lab continua
   comparável a Sariyüce, não a este artigo.
5. **Modelo de custo diferente.** O artigo mede tempo de relógio e tamanho do teto. O lab mede consultas de aresta no
   pior caso. Nenhuma tabela do artigo diz algo sobre pior caso.

## 4. O que fica aberto

O teste de `OP-996` não foi feito. Ele é: rodar o (k,ω^u)-truss nos grafos do lab e ver se o teto cai abaixo do NUCLEO5
e do ARESTA5. O caminho barato é usar o código público. Usá-lo pede baixar o repositório, e isso precisa do sim do
Guilherme.
