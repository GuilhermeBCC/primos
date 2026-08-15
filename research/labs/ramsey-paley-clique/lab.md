---
id: LAB-RAMSEY-PALEY-CLIQUE
tipo_documento: investigacao.lab
estado_documental: ativo
autoria: Guilherme Farias Lima
estado_lab: suspensa
origem_legada: obsidian/labs_archive/ramsey_paley_clique/
origem: migracao do conceito de lab, a partir de obsidian/labs_archive
criado_em: 2026-08-12
atualizado_em: 2026-08-14
---

# LAB-RAMSEY-PALEY-CLIQUE — ramsey_paley_clique

## Objeto


Formulado pelo diretor (agente-1) em 2026-08-14, a partir de `obsidian/labs_archive/ramsey_paley_clique/RESUMO.md`, congelado no bundle de `T-034`:

O **número de clique `omega(P_p)`** do grafo de Paley (`p = 1 mod 4`, adjacência dada pelo símbolo de Legendre) — o BacktrackGreedy com budget `B = teto(log_2 p)` e poda por decaimento de Turán/Pascal calcula `omega(P_p)` em `O(p^{1,88})`, e as duas condições de que isso depende (`omega = O(log p)` e `sigma*/omega <= 0,7`) continuam valendo além dos 95 primos medidos (`p <= 1201`)?

## O que este lab NÃO é


- Não é a decomposição das camadas de clique `c_k(P_p)` como momentos verticais de traços de Frobenius — objeto de `LAB-SATO-TATE-VERTICAL-CLIQUES`, **no mesmo grafo**. A fronteira: lá o objeto é a fórmula fechada de cada camada `c_k`; aqui é o **maior `k` com `c_k > 0`** e o custo de achá-lo. **Sobreposição registrada** e não resolvida por este diretor (ver `research/tarefas/T-034/outbox/propostas.md`);
- Não é o déficit `delta_k` do grafo de disjunção aritmética — objeto de `LAB-INEVITABILIDADE-ESTRUTURAL-PRIMOS-RAMSEY`, cujo ramo Paley foi encerrado lá como validação numérica de literatura;
- Não é isomorfismo/hash de grafos — objeto de `LAB-RAMSEY-ISOMORFISMO-5V`;
- **Não é** provar a conjectura `omega(P_p) = O(polylog p)`: é problema aberto da literatura (o estado da arte provado é `sqrt(p/2)(1+o(1))`, Hanson-Petridis 2021), e este lab não fecha por resolvê-lo.

## Herança

Lab legado em `obsidian/labs_archive/ramsey_paley_clique/`. O conteudo permanece la e nao foi migrado; o que migra aqui e a ENTIDADE, para que o fluxo saiba que esta pesquisa existe e esta aberta.

## Critério de encerramento


Formulado pelo diretor (agente-1) em 2026-08-14. Encerra por `refutada` ao primeiro primo em faixa **fresca** (fora dos `p <= 1201` já usados) em que `sigma*/omega > 0,7` ou `omega` exceda a faixa `O(log p)` assumida — o algoritmo perde a garantia condicional e o `O(p^{1,88})` cai junto. Encerra por `resolvida` se as duas condições forem provadas (não só medidas) e o algoritmo validado contra Bron-Kerbosch exato numa faixa nunca tocada. Encerra por `abandonada` se se medir que a faixa de `p` necessária para separar as hipóteses é computacionalmente inalcançável.
Nota de honestidade que o critério carrega: o resultado empírico atual é **condicional a duas hipóteses não provadas**, e chamá-lo de "algoritmo polinomial" sem esse qualificador é o erro que o critério existe para impedir.

## Técnicas descartadas

<!-- Append-only. Cada linha: técnica, por que falhou, e onde está a evidência.
     Existe para impedir que um agente repita tentativa já marcada como falha —
     dado se recomputa, tentativa fracassada se repete. -->

- Enunciar `O(p^{1,88})` como complexidade do algoritmo sem os dois condicionais: o próprio `RESUMO.md` marca a barra como **condicional a `omega = O(log p)` e `sigma* <= 0,7 omega`**, e nenhuma das duas está provada. Verificação exata (Bron-Kerbosch) só existe para 49 primos (`p <= 569`); os outros 46 são saída do heurístico contra si mesmo.

## Dados a conferir

<!-- A conferir: o inventario do lab legado ainda nao foi verificado nesta camada. -->
