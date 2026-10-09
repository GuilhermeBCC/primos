---
id: LAB-RAMSEY-PALEY-CLIQUE
tipo_documento: investigacao.lab
estado_documental: ativo
autoria: Guilherme Farias Lima
estado_lab: encerrada
desfecho: refutada
origem_legada: legacy/labs_archive/ramsey_paley_clique/
origem: migracao do conceito de lab, a partir de obsidian/labs_archive
criado_em: 2026-08-12
atualizado_em: 2026-08-31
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

Lab legado em `legacy/labs_archive/ramsey_paley_clique/`. O conteudo permanece la e nao foi migrado; o que migra aqui e a ENTIDADE, para que o fluxo saiba que esta pesquisa existe e esta aberta.

## Critério de encerramento

Formulado pelo diretor (agente-1) em 2026-08-14: encerra por 'refutada' ao primeiro primo em
faixa fresca (fora de p<=1201) em que omega exceda a faixa O(log p) assumida -- o algoritmo
perde a garantia condicional e o O(p^1,88) cai junto. Resolvido em 2026-08-31 (OP-106): a
hipotese omega(P_p) = O(log p) e FALSA POR CITACAO, nao so por medicao. {0,...,n(p)-1} e clique
de P_p (n(p) = menor nao-residuo), logo omega(P_p) >= n(p); Graham-Ringrose (1990) prova
n(p) = Omega(log p . log log log p) para infinitos p, logo omega/log p e ilimitado. A faixa
fresca medida (MED-C081-omega-exato-ate-1493.md) confirma o padrao: razao omega/ln p sobe de
1,4123 na primeira metade da amostra fresca para 1,6872 na segunda, passando de 2 duas vezes
(p=1289 e p=1481, omega=15 nos dois). O criterio de encerramento esta satisfeito pela citacao
formal, independente de qualquer debate sobre limiar numerico. O que sobra de pe: a conjectura
mais fraca omega(P_p) = O(polylog p) continua INTOCADA (estado da arte provado e
sqrt(p/2)(1+o(1)), Hanson-Petridis 2021) -- este lab nunca pretendeu prova-la. F-03 lista
"provar bound formal omega(P_p) = O(log p)" como proximo passo; isso esta invalidado e precisa
de correcao a parte (fora do escopo desta oportunidade). Reabrir o O(p^1,88) sob a hipotese
sobrevivente (polylog) e tarefa nova, nao encerramento deste lab.

## Técnicas descartadas

<!-- Append-only. Cada linha: técnica, por que falhou, e onde está a evidência.
     Existe para impedir que um agente repita tentativa já marcada como falha —
     dado se recomputa, tentativa fracassada se repete. -->

- Enunciar `O(p^{1,88})` como complexidade do algoritmo sem os dois condicionais: o próprio `RESUMO.md` marca a barra como **condicional a `omega = O(log p)` e `sigma* <= 0,7 omega`**, e nenhuma das duas está provada. Verificação exata (Bron-Kerbosch) só existe para 49 primos (`p <= 569`); os outros 46 são saída do heurístico contra si mesmo.

## Dados a conferir

<!-- A conferir: o inventario do lab legado ainda nao foi verificado nesta camada. -->
