---
id: OP-993
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: encerrada
origem: T-291
papel_alvo: agente-cientifico
criado_em: 2026-11-24
atualizado_em: 2026-12-10
---

# OP-993 — Ler Sander 1992 (Mathematika 39 Teorema 1; J. reine angew. Math. 430 Teorema 3) como fonte do caso theta=1/2 de C_inf e de H1; copia aberta no repositorio de Hannover

## Oportunidade

Se o Teorema 3 de Sander, J. reine angew. Math. 430 (1992) 1–20, p. 14 (`D(σ; P, x) = σ₁…σ_J π(P) + O(P^(1−cA(P,x)) + P^((J+2)/2+ε) x^(−1/2) (log x)^(4J))`, para `2 ≤ P ≤ x^(1/J)`), vale para `x` inteiro com `J = 1` e `P = √N`, então `Σ_{p≤√N} ln p · ψ(x/p) = o(√N)` sai dele por soma parcial e H1\* (a forma pontual que o lab chama de H1) fica incondicional para cada `x = ⌊θ_j N⌋`; e o Teorema 1 de Sander, Mathematika 39 (1992) 25–36, p. 25, dá a parcela `η(1/2)` de `C_inf(1/2)` como o `C` de Sárközy (1985) restrito ao maior quadrado que divide `C(2n,n)`.

## Por que vale

`RES-T-291` deixou Sárközy 1985 como "o original é o próximo item de leitura" e H1 como condicional à Proposição 4.1 de LWY (preprint v1). As duas pistas têm texto aberto: [LIDO — §1 e Teorema 1, pp. 25–26, e Lema 1 (§2, p. 26) de Sander, Mathematika 39; cópia do repositório da Universidade de Hannover, PDF de 12 páginas, sha256 `c76ca473947522e16524f5647e55bb1a2362a86130f4dcdb39c789e7fb5b0df8`; fórmulas lidas na imagem das páginas] e [LIDO — Teorema 3, p. 14, de Sander, J. reine angew. Math. 430; PDF de 20 páginas, sha256 `d50c8b7111b31fd064931e2dc9db1f15b3686fd2395a1e8259a1d86c4fe079e6`; só o enunciado e o cabeçalho de §§1–2 foram lidos, a prova não]. Nenhum dos dois foi checado contra o uso que o lab faria. Se H1 já é teorema publicado, o passo 1 de `OP-981` deixa de depender de um preprint, e `T-289` (média quadrática) perde a razão de ser. Se não vale, o ganho é saber por quê (o enunciado exige `P ≤ x^(1/J)` e o erro `P^(3/2+ε) x^(−1/2)` para `J = 1`).

## Custo estimado

Médio: ler a prova do Teorema 3 (paper de 20 páginas, o grosso é a estimativa de soma exponencial de Sander [12]) e conferir (i) se `x` pode ser inteiro qualquer, (ii) o que é `A(P,x)` (a definição está na §3 do mesmo paper), (iii) se a soma parcial de `D(σ)` para `ψ` não perde o `o(P)`. Obter o texto não custou nada além de uma requisição pública ao repositório.

## Critério de morte

Abandona se o enunciado do Teorema 3 exigir `x` em uma classe que exclui `⌊θ_j N⌋`, ou se o termo de erro com `P = √N` e `J = 1` não for `o(P)` uma vez lida a definição de `A(P,x)`; vira citação se a soma parcial fechar.

## Busca de duplicata

`OP-978` (K-free com K ≥ 3) nomeia o mesmo paper de Sander, J. reine angew. Math. 430, como fonte a ler, mas para outra pergunta (expoente `β = D−1` no lab de Kummer), e o chama de vão de literatura; esta OP não a substitui, e a cópia aberta serve às duas. `OP-985` (Ma–Wu, LWY publicado) trata de outro vão. Busca: ferramenta `Grep` (ripgrep) por `Sander` em `research/` devolveu 10 ocorrências em 7 arquivos antes de estourar o tempo e em `fontes-legadas/` 3 em 2; nenhuma é uma OP sobre Sander e H1 ou `S_sq`. Controle positivo: `OP-978` reencontrada. A varredura de `research/` foi incompleta (a própria ferramenta avisou do limite de tempo): não é prova de ausência.

## Andamento 2026-11-24 — T-298

`T-298` (`RES-T-298`) executou o critério de morte à letra: nenhuma das duas cláusulas disparou (o Teorema 3 não exige classe sobre `x`; o erro é `o(π(P))` com `J = 1`, `P = ⌊√N⌋`). A soma parcial fechou e o parecer `RC-T-298` (maior, sem bloqueante) sustenta no mérito a dedução de H1\* a partir do Teorema 3, com a uniformidade em `σ` lida da prova: **vira citação (H1\* por Sander 1992, `δ` não efetivo, cota qualitativa)**; H1\* segue hipótese até a barra de `AGENTS.md` §2.5. **Correção ao texto desta OP:** `A(X,Y) = (log X / log Y)²` está na §2 (p. 2), não na §3 (a §3 é Vaughan). O Teorema 1 de Mathematika 39 `[LIDO — pp. 1–4]` confere com a parcela `η(1/2)` de C-091 (0.6048986434); o `1/2` não consta nos Teoremas 1 e 2 nem em busca no texto extraído das pp. 5–12 (não lidas linha a linha). Lemas 1–8 e Teorema 2 de Sander tomados como publicados (Karatsuba [8] não lido). Cópias abertas obtidas em `repo.uni-hannover.de` (handles `123456789/3179` e `123456789/2684`); `core.ac.uk` devolveu desafio Cloudflare e não foi contornado.

## Decisão

**Aceita pelo planejador em 2026-11-27.** Pronta para o `revisor-integrador` fazer `aceita → encerrada`.

- **Critério:** pergunta 4 e pergunta 1: o critério de morte da OP ("vira citação se a soma parcial fechar") foi exercido por `T-298` e a pergunta está respondida; nada a executar.
- **Artefato:** `research/tarefas/T-298/outbox/resultado.md` (`RES-T-298` §5, parecer `RC-T-298`), consumido por `research/evidencias/brain/C-113/evidencia.md` (linhas 51 e 60, "Sander, Crelle 430, Teorema 3").
- **Fato e comando:** `grep -m1 -n -E "^estado_operacional" research/tarefas/T-298/tarefa.md` devolveu `7:estado_operacional: concluida`; `grep -n -E "Sander" research/evidencias/brain/C-113/evidencia.md` acha as linhas 33, 51, 60. O desfecho (citação, `δ` não efetivo, correção `A(X,Y)` na §2 e não na §3) está no "Andamento 2026-11-24 — T-298" desta OP, que li inteiro.
- **Nota para o integrador:** a OP-993 foi uma **leitura**; verificar se o critério "vira citação" se satisfaz por leitura reconferida e não só por transcrição (§5 do protocolo: não vale se o critério só foi satisfeito por leitura).
