---
id: LAB-RAMSEY-ISOMORFISMO-5V
tipo_documento: investigacao.lab
estado_documental: ativo
autoria: Guilherme Farias Lima
estado_lab: suspensa
origem_legada: legacy/labs_archive/ramsey_isomorfismo_5v/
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

Lab legado em `legacy/labs_archive/ramsey_isomorfismo_5v/`. O conteudo permanece la e nao foi migrado; o que migra aqui e a ENTIDADE, para que o fluxo saiba que esta pesquisa existe e esta aberta.

## Critério de encerramento


Formulado pelo diretor (agente-1) em 2026-08-14. Encerra por `refutada` — e este é o desfecho **mais barato e o mais informativo** — se aparecer o **contraexemplo mínimo**: um par não isomórfico com o mesmo `FWL(M=8,T=3)` em `N >= 10`; a busca deve começar exatamente onde o descritor já quebrou (`M=9`, famílias theta e caminhos longos, e SRGs de mesma parametrização). Encerra por `resolvida` se existir prova de completude, ou cota provada de `T` em função de `N`. Encerra por `abandonada` se o custo de enumerar `N = 10` inviabilizar o teste e nenhuma rota analítica substituí-lo.

## Técnicas descartadas

<!-- Append-only. Cada linha: técnica, por que falhou, e onde está a evidência.
     Existe para impedir que um agente repita tentativa já marcada como falha —
     dado se recomputa, tentativa fracassada se repete. -->

- Tratar `Local(e)` (raio 1) como invariante completo além de `M = 8`: **quebra medida** em `M = 9` — 1.337 colisões em 274.668 grafos (0,48%), causadas por simetrias de longo alcance (grafos theta, caminhos longos) que excedem o raio do descritor. Aumentar `M` sem aumentar `T` não corrige a classe do defeito.
- Tratar `FWL(M=8,T=3)` de `research/tarefas/T-144/outbox/codigo/fractal_wl_m8.py` (C-089) como teste de isomorfismo (2026-11-08, em chat, pedido do Guilherme; fora do rito de três atores). Fonte: `py -3.11 -I research/labs/ramsey-isomorfismo-5v/experimentos/testar-fwl.py research/tarefas/T-144/outbox/codigo`, semente 20261108 [relato: fixada em `random.Random(...)` dentro de `testar-fwl.py`]. Dois defeitos medidos:
  1. **Não é invariante** — a egonet de 8 vértices desempata vizinhos de mesmo grau pelo índice do vértice, então renomear os vértices muda a assinatura. Contagem de grafos aleatórios `G(n,1/2)` (200 por `n`) cuja assinatura mudou com UMA renomeação aleatória: `n=8: 0`, `n=9: 98`, `n=10: 141`, `n=12: 179`, `n=16: 185`, `n=20: 199`. Shrikhande: mudou em 100 de 100 renomeações. Logo a separação Rook `L_2(4)` × Shrikhande do legado é artefato da rotulagem, não do método.
  2. **Não é completo** — pares CFI (Cai–Fürer–Immerman) sobre `K_{3,3}`, prisma (60 vértices) e Petersen (100 vértices): o par recebe a MESMA assinatura, e ela não mudou em 50 renomeações de cada lado (1 assinatura por grafo, 1 em comum). A não-isomorfia dos pares é o teorema CFI, não reconferida aqui por algoritmo exato (sem `networkx` no ambiente).
  Polinomial ele é: tempo medido `n=200: 0,067 s`, `n=400: 0,405 s` (×6 ao dobrar `n`, entre `n²` e `n³` com matriz de adjacência; não `O(N·d)`). Mas um teste polinomial que erra nos dois sentidos não resolve isomorfismo. O critério de encerramento `refutada` deste lab pede par em `N >= 10` com mesma `FWL(M=8,T=3)`: CFI(`K_{3,3}`) é um, com `N = 60`.

## Correção do FWL em duas camadas (2026-11-09)

Pedido do Guilherme em chat, fora do rito de três atores; rascunho, não promove nada. Fonte: `py -3.11 -I research/labs/ramsey-isomorfismo-5v/experimentos/fwl-exato.py` (semente fixada no script).

- **Camada 1 — FWL invariante (polinomial):** rótulo inicial = descritores `Local(e)` sobre a bola fechada `N[v]` **inteira**, centro marcado; depois 1-WL até estabilizar. Renomear não muda a resposta: 0 erros em 100 pares por `n ∈ {9,12,16,20,30}` e em 50 renomeações de Rook e de Shrikhande. Separa Rook × Shrikhande de verdade agora (vizinhança `2K_3` × `C_6`). Continua **incompleta**: diz "podem ser iguais" nos quatro pares CFI testados (`K_{3,3}`, prisma, Petersen, cubo).
- **Camada 2 — busca exata (individualização-refinamento com retrocesso):** 0 discordâncias contra força bruta em 300 pares com `n = 7` (164 isomorfos); separa os quatro pares CFI e acha o isomorfismo de cada `G0` renomeado. Isso também confere por algoritmo a não-isomorfia dos pares CFI que ficou em aberto na entrada anterior.
- **Custo da camada 2:** nós da busca para pares CFI não isomorfos sobre o prisma `C_k × K_2`: `n=60: 397`, `80: 3057`, `100: 2581`, `120: 6169`, `140: 21533`, `160: 32801` (160 vértices: 140,70 s). Seis pontos não decidem entre polinômio e exponencial, e a busca não poda por automorfismos. [hipotese] o pior caso é exponencial — a literatura de individualização-refinamento tem cotas inferiores exponenciais (Neuen–Schweitzer, NÃO LIDO).

Em resumo: as duas camadas juntas sempre acertam, mas não são polinomiais garantidas. Polinomial **e** sempre certo é o problema de isomorfismo de grafos em P, em aberto (o melhor conhecido é quase-polinomial, Babai 2016, citado no preprint deste lab, NÃO LIDO aqui).

## Dados a conferir

<!-- A conferir: o inventario do lab legado ainda nao foi verificado nesta camada. -->
