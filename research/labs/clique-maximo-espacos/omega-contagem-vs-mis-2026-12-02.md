---
id: research.labs.clique-maximo-espacos.omega-contagem-vs-mis-2026-12-02
tipo_documento: estudo.relatorio
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-12-02
atualizado_em: 2026-12-03
tipo_enunciado: resultado_computacional
estado_epistemico: em_teste
rigor: R1
fase_estudo: exploratorio
---

# ω pela contagem em aglomerados contra conjunto independente máximo em H

**Autor intelectual:** Guilherme Farias Lima. Pedido dele em chat (2026-12-02, *"Faça"*): o passo 2 proposto ao fim
de [[research/labs/clique-maximo-espacos/contador-aglomerados-escala-2026-12-01.md]]. A pergunta: o contador por
aglomerados chega ao clique máximo? O agente (arquiteto, em chat) escreveu o script, rodou e registrou.

**Estado:** exploratório, sem parecer de `revisor-critico` nem de `revisor-integrador` (`AGENTS.md` §2.5). Que
ω(G) = α(H) (H = complemento de G) é a definição lida dos dois lados. Que existem solvers de conjunto independente
máximo muito melhores que o daqui `[relato: de memória, NÃO LIDO]`. O solver desta nota é deliberadamente simples.

**Posição na fronteira (2026-12-03):** instrumento (`AGENTS.md` §2.13). Não move o delta de [[research/labs/clique-maximo-espacos/fronteira.md]] §3; registrado na §5 dela. A linha rodou sem fronteira própria e sem comparação com contadores publicados: OP-1060.

## 1. Fonte e métodos

`node experimentos/omega-contagem-vs-mis.js`, saída em `experimentos/omega-contagem-vs-mis.saida.txt`. Cinco
famílias G(n, p), cinco sementes cada (2026 a 2030), gerador mulberry32 de `contador-aglomerados-escala.js`.

- **contagem:** a_K pelos aglomerados com K = 1, 2, … até a_K = 0, o que daria ω = K − 1. Para quando um K passa de
  1500 ms ou em K = 8 (limite da máscara do contador). Se parar antes do zero, só dá ω ≥ K.
- **mis:** branch-and-reduce simples em H. Vértice de grau 0 ou 1 entra; ramifica no de maior grau; poda por
  cobertura gulosa de H[R] por cliques. Orçamento de 30 s. O conjunto achado é conferido como independente.
- **mcq:** clique máximo em G por branch-and-bound com cota de coloração gulosa, código separado, para conferir o
  mis. Orçamento de 30 s.

## 2. Resultado

Faixas sobre as cinco sementes, da saída:

| grafo | ω (mis) | contagem chegou a | tempo da contagem | mis | mcq |
|---|---|---|---|---|---|
| G(60, 0.5) | 8 nas 5 | K = 5 nas 5 | 1949–2337 ms | 0–2 ms | 0 ms, igual ao mis |
| G(100, 0.7) | 14 a 16 | K = 5 nas 5 | 9258–12134 ms | 7–15 ms | 2–5 ms, igual |
| G(80, 0.9) | 26 a 28 | K = 7 nas 5 | 18971–31229 ms | 2–11 ms | 13–22 ms, igual |
| G(160, 0.95) | 53 a 57 | K = 6 nas 5 | 2230–3459 ms | 1389–4597 ms, completo | não terminou em 30 s; melhor achado 52–55, abaixo do mis |
| G(320, 0.98) | ≥ 116 a ≥ 125 (cota inferior) | K = 6 em 4, K = 7 em 1 | 1862–19299 ms | não terminou em 30 s | não terminou em 30 s |

Nas 15 linhas das três primeiras famílias, mis e mcq terminaram e deram o mesmo ω. Na quarta, o mis terminou e o
mcq ficou abaixo dele, como deve ficar uma cota inferior. Todos os 25 conjuntos achados pelo mis são independentes
em H (saída: "conjunto independente: sim" nas 25 linhas).

Na contagem, o último K custou de 4040364 a 33895873 conjuntos conexos de H. Em G(80, 0.9) foram de 13746866 a
29227687 para K = 7, com ω entre 26 e 28.

## 3. Leitura `[juizo]`

1. **A contagem não chega ao ω em nenhum dos 25 grafos.** Na melhor razão, G(60, 0.5), ela para em K = 5 com
   ω = 8. No denso, ela para em K = 6 ou 7 com ω na casa das dezenas ou centenas. O obstáculo é o mesmo da nota de
   escala: o custo é o número de conexos de H de tamanho K, que cresce por um fator grande a cada K.
2. **O grafo bom para contar é o grafo ruim para o ω.** No denso, H é esparso e a contagem de K fixo é barata. Mas o
   ω é grande, então K teria de ser grande. No médio, ω é pequeno, mas H é denso e os conexos explodem já em K = 5. Os
   dois regimes não se encontram em G(n, p).
3. **O solver simples resolve o que a contagem não alcança.** Até n = 160 ele acha ω exato em no máximo 4597 ms, e na
   maioria dos casos em milissegundos. Em n = 320 o solver simples também para, mas já tem cota inferior ≥ 116.
4. **O que fica para o lab.** O contador é instrumento de a_K para K pequeno, não rota para ω. A rota "contar até
   zerar" está fechada por medição nestas famílias.

## 4. Limites

- Só G(n, p), cinco famílias, cinco sementes.
- O mis e o mcq são simples; em n = 320 nenhum dos dois termina em 30 s, então ali ω só tem cota inferior.
- O mcq não conferiu o mis em n = 160 (não terminou); a conferência independente do ω vale para n ≤ 100.
- O limite de K = 8 do contador não chegou a pesar: a parada por tempo veio antes, em K ≤ 7.
- Sem revisor.
