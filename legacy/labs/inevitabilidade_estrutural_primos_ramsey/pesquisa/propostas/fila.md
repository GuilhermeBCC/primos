# Fila de propostas — IPR

Prioridade pela **regua de refutacao** (`_governanca/protocolo.md`):

- **D3**: pode refutar hipotese ativa ou decidir entre modelos rivais;
- **D2**: aperta a estimativa de um parametro de hipotese ativa;
- **D1**: apenas adiciona confirmacao na mesma escala.

Ordem: D3 > D2 > D1; empate decidido pelo menor custo estimado.

> **Numeracao.** Toda proposta deste lab usa o prefixo do lab:
> `IPR-P-NNN`. `P-NNN` sem prefixo pertence ao `brain` (AGENTS.md §41) e
> nao pode ser usado aqui.
>
> **D1/D2/D3 e regua de REFUTACAO**, nao os niveis de rigor R0–R4 do
> `AGENTS.md` §2 (onde R3 = validado/promovivel, sentido quase oposto).

## Pendentes

| id | titulo | classe | custo estimado | status | parecer do revisor |
| --- | --- | --- | --- | --- | --- |

## Concluidas

| id | titulo | veredito | data | observacao |
| --- | --- | --- | --- | --- |

## Retiradas

| id | titulo | data | motivo |
| --- | --- | --- | --- |
| `IPR-P-001` | `\|δ₄(P_q)−1\|` decai a 0 ou satura em `c>0`? (ramo Paley) | 2026-07-28 | **Retirada antes de ser escrita.** Rascunhada na `N-001` (secao "Pergunta exata"), **adiada** pelo diretor em 28/jul atras de dois pre-requisitos baratos (`B-003`), e agora retirada porque o pre-requisito respondeu contra ela. O item 2 da `N-002` (levantamento `L-001`, fonte primaria em PDF) estabeleceu que **`δ_k(P_q) → 1` para todo `k` fixo e corolario conhecido** de quasialeatoriedade: Chung–Graham–Wilson, *Quasi-random graphs*, Combinatorica 9 (1989) 345–362, propriedade `P1(l)`, reproduzida como Teorema 2.6 do survey Krivelevich–Sudakov (`arXiv:math/0503745`), mais o Teorema 4.10 (Alon) para `(n,d,λ)`-grafos, que em `P_q` com `H=K_k` da o limiar `q ≫ 4^{k−2}`. O **denominador** tambem tem assintotica conhecida na faixa em que `P_q` cai (`d_j = λn + O(n^{1/2+ε})`, `λ=1/2`): Greenhill–Isaev–McKay, CPC 30 (2021) 460–497. Logo a resposta e "decai", **por teorema**, e uma confirmacao seria **validacao numerica da literatura (Artigo 5.3)**, nunca descoberta — teto de recompensa que nao paga a **unica tentativa restante** do Artigo 6.3 da linha `δ_k`. Artigo 1.3: o diretor so pode aceitar ou retirar; retirada e a acao correta. **O numero `001` fica queimado de proposito** — a proxima proposta deste lab e a `IPR-P-002`, para que a linha nao seja ressuscitada por engano num ciclo futuro. **O que NAO morre com ela:** o ramo TCG, que a literatura nao alcanca (graus do grafo de coprimalidade se afastam de `λn` por `Θ(n)`, fora da faixa de Greenhill–Isaev–McKay) — redespachado como `B-004`. |
| `IPR-P-002` | Resíduo de `δ_k` do `TCG_n` contra o componente `F` | 2026-08-03 | **Não aberta.** O `B-009` pré-registrou que somente o desfecho B autorizaria escrever esta proposta. A `N-008` documentou o desfecho C: no alvo de mistura convergido, `tcgDentroDaFaixa_k(F) = true` para `k=3,4,5`. A linha foi arquivada por medida como negativo limpo; o número fica registrado para impedir ressurreição por mudança *post hoc* do alvo. |
