---
id: research.labs.clique-maximo-espacos.matriz-arvore-2026-11-30
tipo_documento: estudo.relatorio
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-11-30
atualizado_em: 2026-11-30
tipo_enunciado: resultado_computacional
estado_epistemico: em_teste
rigor: R1
fase_estudo: exploratorio
---

# Teorema Matriz-Árvore: onde a inclusão-exclusão colapsa

**Autor intelectual:** Guilherme Farias Lima. Pedido dele em chat (2026-11-30): *"teste o Teorema Matriz-Árvore"*,
depois de [[research/labs/clique-maximo-espacos/cromatico-whitney-2026-11-30.md]] apontar esse teorema como o caso
em que uma soma exponencial vira polinomial. O agente (arquiteto, em chat) escreveu o script, rodou e registrou.

**Estado:** exploratório, sem parecer de `revisor-critico` nem de `revisor-integrador` (`AGENTS.md` §2.5). O teorema
é clássico (Kirchhoff; fórmula de Cayley n^(n−2)) `[relato: de memória, NÃO LIDO]`. Nada aqui é resultado novo; a
nota mede onde está o colapso e o compara com os cliques do lab. A precedência interna foi conferida com
`grep -l -i -E "kirchhoff|matriz.?[aá]rvore" *.md` na pasta do lab, tirando os `.log.md` e as três notas de
2026-11-30: nenhum arquivo. Controle positivo da mesma varredura: `grep -l -E "G\(n, ?p\)" *.md` sem os `.log.md`
acha 10 arquivos.

## 1. Fonte

`node experimentos/matriz-arvore.js 6 320`, saída em `experimentos/matriz-arvore.saida.txt` (12 s). τ(G) é o número
de árvores geradoras; L0 é o Laplaciano sem a linha e a coluna do vértice 0; det por Bareiss com BigInt (exato).

> **Nota (2026-12-08, OP-1063).** O gerador do script tem ciclo de período 10466. Por isso P G(160, 1/2) e
> P G(320, 1/2) repetem o próprio padrão de arestas: G(320, 1/2) saiu com m = 26129, contra 25520 esperadas.
> Com mulberry32 em três sementes, m fica entre 25404 e 25540. A conclusão (o determinante é barato perto da
> contagem direta) não muda. Detalhe em [[research/labs/clique-maximo-espacos/triagem-gerador-op1063-2026-12-07.md]].

## 2. O que foi medido

| teste | resultado |
|---|---|
| **T.** det(L0) contra a contagem direta (subconjuntos de n−1 arestas que conectam) | igual em todos os grafos, n = 2..6 (32 768/32 768 em n = 6) |
| **B.** τ(G) = Π_blocos τ(B) | 26 704/26 704 conexos em n = 6 |
| **C.** τ(K_n) = n^(n−2) | n = 3..7 |
| **C.** ciclos de K_n, as proibições de uma inclusão-exclusão direta ("n−1 arestas sem ciclo") | 1, 7, 37, 197, 1172 (n = 3..7): a IE direta teria 2^1172 termos em K_7 |
| **S.** expansão de Leibniz de det(L0), conexos de n = 6 | 120 termos; não nulos em média 17,93; Σ\|termo\|/τ em média 9,43, no máximo 41 [relato: saída "max 41.000"] |
| **S.** permanente de L0 (a mesma soma sem os sinais) = τ | 1 grafo por n (o L0 identidade, estrela no vértice 0): 1/26 704 em n = 6 |
| **P.** det exato em G(n, 1/2) | n = 20, 40, 80, 160, 320: 0,1; 2,4; 29,1; 470; 9 052 ms. Em n = 320, τ tem 704 dígitos |

## 3. Leitura `[juizo]`

1. **O colapso é real e mora nos sinais.** A mesma soma sem sinais (permanente) erra em todos os grafos menos um por
   n, e a soma dos módulos fica até 41 vezes acima de τ [relato: `matriz-arvore.saida.txt`, linha S de n=6, "max 41.000"]. Os termos positivos e negativos se cancelam aos pares:
   cada vértice escolhe uma aresta "para o pai", configurações com ciclo aparecem com sinais opostos e somem, e só
   sobram as árvores.
2. **É o par exato do produto de Euler.** Uma IE direta sobre os ciclos (as proibições) tem 2^#ciclos termos, e os
   ciclos dependem uns dos outros, como as não-arestas nos cliques. O determinante faz essa IE inteira em O(n³)
   operações (P: o tempo multiplica por cerca de 16 a 20 a cada vez que n dobra, por causa dos números de centenas
   de dígitos; é polinomial).
3. **Os blocos continuam sendo os "primos"** (B), como no cromático e nos componentes do complemento.
4. **O que falta para os cliques é um sinal que cancele.** O lab já viu que a IE dos cliques tem coeficientes
   que carregam o grafo (`quadrados-vs-grafos`, `cromatico-whitney` §4). Para ter o colapso daqui seria preciso
   escrever a contagem de cliques como um determinante de tamanho polinomial. O polinômio de cliques é
   VNP-completo (Valiant), então isso exigiria VP = VNP `[NÃO LIDO — de memória]`. A memória do projeto registra o
   anúncio de uma prova de VP ≠ VNP em 2026-11-23, **não verificada**; se ela se confirmar, esse caminho fica
   fechado para os cliques.

## 4. Os três testes do dia lado a lado `[juizo]`

| | cliques | cromático | árvores geradoras |
|---|---|---|---|
| proibição | não-aresta dentro de S | aresta monocromática | ciclo dentro de F |
| termo de cada F | local, C(n−t,k−t) | local, x^c(F) | local |
| "primo" | componente do complemento | bloco | bloco |
| colapso | nenhum conhecido | nenhum (#P-difícil) | **determinante, O(n³)** |

## 5. Limites

- T e S só até n = 6; P é um grafo por n, uma semente.
- A explicação do cancelamento no §3.1 é a prova conhecida do teorema contada em palavras, não foi verificada aqui
  além da medição S.
- Sem revisor.
