---
id: research.labs.clique-maximo-espacos.contador-aglomerados-2026-12-01
tipo_documento: estudo.relatorio
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-12-01
atualizado_em: 2026-12-03
tipo_enunciado: resultado_computacional
estado_epistemico: em_teste
rigor: R1
fase_estudo: exploratorio
---

# Contador de k-cliques pela expansão em aglomerados

**Autor intelectual:** Guilherme Farias Lima. Pedido dele em chat (2026-11-30, "Sim, escreva"): escrever o contador
de a_k pela expansão em aglomerados de log C(G,x) e medir contra a peneira. Continua
[[research/labs/clique-maximo-espacos/aglomerados-log-2026-11-30.md]] §4, item 2. O agente (arquiteto, em chat)
escreveu o script, rodou e registrou.

**Estado:** exploratório, sem parecer de `revisor-critico` nem de `revisor-integrador` (`AGENTS.md` §2.5). Contar
conjuntos independentes de tamanho fixo em grafos de grau limitado por somas sobre pedaços conexos é técnica
conhecida `[relato: de memória, NÃO LIDO]`. A nota mede a implementação do lab contra duas referências do próprio lab.

**Posição na fronteira (2026-12-03):** instrumento (`AGENTS.md` §2.13). Não move o delta de [[research/labs/clique-maximo-espacos/fronteira.md]] §3; registrado na §5 dela. A linha rodou sem fronteira própria e sem comparação com contadores publicados: OP-1060.

## 1. O método

- H = complemento de G. O script percorre os conjuntos conexos S de H com |S| ≤ K (enumeração ESU, cada um uma
  vez).
- Para cada S soma β_k(H[S]), a contribuição local de `aglomerados-log` §3 (teste L). β só depende do grafo
  rotulado H[S], então fica num memo por (|S|, máscara das arestas).
- No fim, c_k = k·b_k, e a_k sai de k·a_k = Σ_{j=1..k} c_j·a_{k−j} (BigInt).

Referências:
- **listagem:** busca recursiva que visita cada clique de G uma vez;
- **peneira:** bitset de C(n,K) IDs pelo combToIndex; cada não-aresta apaga os C(n−2,K−2) IDs que a contêm (a
  peneira das conversas de 2026-11-30).

## 2. Fonte

`node experimentos/contador-aglomerados.js`, saída em `experimentos/contador-aglomerados.saida.txt`. Um grafo por
linha, semente fixa 2026. Os tempos abaixo são dessa rodada; uma rodada anterior com o mesmo código deu tempos da
mesma ordem.

> **Nota (2026-12-08, OP-1063).** O gerador deste script tem ciclo de período 10466. As linhas G(160, ·) e G(320, ·)
> repetem o próprio padrão de arestas, e não são amostras de G(n, p). Com mulberry32 em três sementes, as conferências
> passam em todas as linhas (aglomerados = listagem, vivos = a_K). Detalhe em
> [[research/labs/clique-maximo-espacos/triagem-gerador-op1063-2026-12-07.md]] e, para n ≥ 640, em
> contador-aglomerados-escala §3a.

## 3. Resultado

| grafo | K | aglomerados | listagem | peneira | conferência |
|---|---|---|---|---|---|
| G(40, 0.7) | 5 | 336 ms, 236424 conjuntos | 11 ms | 250 ms | a_1..a_5 iguais nos três |
| G(40, 0.9) | 6 | 165 ms, 20661 conjuntos | 34 ms | 625 ms | iguais nos três |
| G(80, 0.9) | 5 | 219 ms, 191304 conjuntos | 242 ms | 2486 ms | iguais nos três |
| G(80, 0.95) | 6 | 397 ms, 117496 conjuntos | 3465 ms | 33720 ms | iguais nos três; a_6 = 133099862 |
| G(160, 0.95) | 5 | 653 ms, 578721 conjuntos | 484 ms só até k = 4 | não rodada | a_1..a_5 iguais (§3a); a_5 = 489145335 |
| G(320, 0.98) | 5 | 580 ms, 527866 conjuntos | 8266 ms só até k = 4 | não rodada | a_1..a_5 iguais (§3a); a_5 = 22221196852 |

O memo guardou de 513 a 5304 tipos de pedaço por grafo.

### 3a. Conferência do a_5 dos dois grafos maiores (acréscimo de 2026-12-01)

Pedido do Guilherme em chat: *"confira o a_5 dos grafos maiores"*. Método independente:
`node experimentos/conferir-a5-bitset.js`, saída em `experimentos/conferir-a5-bitset.saida.txt`. Ele regera os
mesmos grafos (mesmo gerador, semente 2026, mesma ordem dos casos; as não-arestas batem, 641 e 1003) e lista os
cliques com bitsets: visita cada clique de tamanho ≤ 4 e, no último nível, soma o popcount dos candidatos em vez de
visitar os 5-cliques.

| grafo | listagem com bitsets | a_1..a_5 |
|---|---|---|
| G(160, 0.95) | 418 ms | 160 12079 573660 19280683 489145335, **igual** aos aglomerados |
| G(320, 0.98) | 19442 ms | 320 50037 5097549 380637241 22221196852, **igual** aos aglomerados |

Esta listagem com bitsets é uma referência mais forte que a do §3: em G(160, 0.95) ela levou 418 ms, menos que os
653 ms dos aglomerados. Em G(320, 0.98) os aglomerados continuam na frente (580 ms contra 19442 ms).

## 4. Leitura `[juizo]`

1. **O contador está certo onde foi conferido:** nas quatro primeiras linhas, todos os a_k bateram com a listagem e
   o a_K bateu com a peneira.
2. **O custo dos aglomerados segue o número de pedaços conexos de H, não o número de cliques.** Em G(80, 0.95),
   K = 6, há 133099862 cliques de tamanho 6 e 117496 pedaços. A listagem paga cada clique e levou 3465 ms; os
   aglomerados levaram 397 ms. Em G(320, 0.98) a listagem só até k = 4 já levou 8266 ms, e os aglomerados deram
   a_5 em 580 ms. Contra a listagem com bitsets do §3a a vantagem é menor: ela venceu em G(160, 0.95) e perdeu em
   G(320, 0.98).
3. **A peneira perde em todas as linhas medidas.** Ela paga o bitset de C(n,K) e as C(n−2,K−2) remoções por
   não-aresta: 33720 ms em G(80, 0.95).
4. **No grafo de densidade média, os aglomerados perdem.** Em G(40, 0.7) eles levaram 336 ms contra 11 ms da
   listagem, porque lá há mais pedaços conexos em H (236424) do que cliques em G. É o mesmo corte de
   `aglomerados-log` §4, item 3.
5. **Nada disso muda o clique máximo.** O contador serve para K fixo e pequeno. Para chegar a ω seria preciso
   K ≈ ω, e o número de pedaços cresce exponencialmente em K.

## 5. Limites

- Um grafo por linha, uma semente; só G(n,p).
- a_5 de G(160, 0.95) e de G(320, 0.98) foi conferido por listagem com bitsets (§3a), uma rodada.
- Tempos de uma máquina e uma rodada; a listagem e a peneira são implementações simples do lab, não o estado da arte.
- Sem revisor.
