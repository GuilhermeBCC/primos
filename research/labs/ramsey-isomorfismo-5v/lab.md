---
id: LAB-RAMSEY-ISOMORFISMO-5V
tipo_documento: investigacao.lab
estado_documental: ativo
autoria: Guilherme Farias Lima
estado_lab: suspensa
origem_legada: obsidian/labs_archive/ramsey_isomorfismo_5v/
origem: migracao do conceito de lab, a partir de obsidian/labs_archive
criado_em: 2026-08-12
atualizado_em: 2026-08-14
---

# LAB-RAMSEY-ISOMORFISMO-5V — ramsey_isomorfismo_5v

## Objeto


Formulado pelo diretor (agente-1) em 2026-08-14, a partir de `obsidian/labs_archive/ramsey_isomorfismo_5v/README.md` e `validacao_e_proximos_passos.md`, congelados no bundle de `T-034`:

O **raio de completude do descritor local de aresta** `Local(e) = (c, d_1, d_2, n_11, n_00)` e do algoritmo FWL construído sobre ele — existe par `(M, T)` finito tal que `FWL(M,T)` seja invariante **completo** de isomorfismo para todo `N`, ou existe `N` mínimo em que qualquer `(M,T)` fixo colide?

Medido no legado: `Local(e)` é invariante completo até `M = 8` (12.346 grafos, zero colisões) e **quebra** em `M = 9` (1.337 colisões, 0,48%); `FWL(M=8, T=3)` resolve os 274.668 grafos de `N=9` com **zero** colisões, e separa Rook `L_2(4)` de Shrikhande, que o 1-WL não separa. Custo medido `O(N.d)`, linear até `N=5.000`.

## O que este lab NÃO é


- Não é o clique máximo em grafos de Paley — objeto de `LAB-RAMSEY-PALEY-CLIQUE`;
- Não é o déficit de cliques no grafo de disjunção aritmética — objeto de `LAB-INEVITABILIDADE-ESTRUTURAL-PRIMOS-RAMSEY`;
- Não é o cálculo de números de Ramsey `R(k,k)`;
- Não é a geração ordenada nem a fatoração por sequências de graus: são instrumentos já fechados (34 grafos em 34 iterações, zero backtracking), não o objeto.

**A conferir antes de qualquer promoção:** o rótulo "Rigor R3" do legado não vem acompanhado de varredura de precedência. A hierarquia `k`-WL e a expressividade de redes em grafos são literatura extensa, e §17/`LT-008` valem aqui com força: ausência de precedente não prova originalidade, e a precedência interna (`REGISTRY.md`) também conta.

## Herança

Lab legado em `obsidian/labs_archive/ramsey_isomorfismo_5v/`. O conteudo permanece la e nao foi migrado; o que migra aqui e a ENTIDADE, para que o fluxo saiba que esta pesquisa existe e esta aberta.

## Critério de encerramento


Formulado pelo diretor (agente-1) em 2026-08-14. Encerra por `refutada` — e este é o desfecho **mais barato e o mais informativo** — se aparecer o **contraexemplo mínimo**: um par não isomórfico com o mesmo `FWL(M=8,T=3)` em `N >= 10`; a busca deve começar exatamente onde o descritor já quebrou (`M=9`, famílias theta e caminhos longos, e SRGs de mesma parametrização). Encerra por `resolvida` se existir prova de completude, ou cota provada de `T` em função de `N`. Encerra por `abandonada` se o custo de enumerar `N = 10` inviabilizar o teste e nenhuma rota analítica substituí-lo.

## Técnicas descartadas

<!-- Append-only. Cada linha: técnica, por que falhou, e onde está a evidência.
     Existe para impedir que um agente repita tentativa já marcada como falha —
     dado se recomputa, tentativa fracassada se repete. -->

- Tratar `Local(e)` (raio 1) como invariante completo além de `M = 8`: **quebra medida** em `M = 9` — 1.337 colisões em 274.668 grafos (0,48%), causadas por simetrias de longo alcance (grafos theta, caminhos longos) que excedem o raio do descritor. Aumentar `M` sem aumentar `T` não corrige a classe do defeito.

## Dados a conferir

<!-- A conferir: o inventario do lab legado ainda nao foi verificado nesta camada. -->
