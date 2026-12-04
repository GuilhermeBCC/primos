---
id: LAB-CLIQUE-MAXIMO-ESPACOS
tipo_documento: investigacao.lab
estado_documental: ativo
autoria: Guilherme Farias Lima
estado_lab: aberta
origem: ordem do dono em chat, 2026-10-29: salvar documentacao do experimento e do que foi descoberto
criado_em: 2026-10-29
atualizado_em: 2026-12-02
---

# LAB-CLIQUE-MAXIMO-ESPACOS — clique-maximo-espacos

> **Fronteira (AGENTS.md §2.13, ler antes de tudo):** [[research/labs/clique-maximo-espacos/fronteira.md]]. O delta
> alvo é certificar ω(C1000.9) ≤ 114, um abaixo do teto publicado; o que não move um número de lá é instrumento.
>
> **Estado consolidado em 2026-11-30, com todas as conversas e as lições (ler primeiro):**
> [[research/labs/clique-maximo-espacos/estado-do-lab-2026-11-30.md]]. Antes dele:
> [[research/labs/clique-maximo-espacos/estado-do-lab-2026-11-10.md]] e
> [[research/labs/clique-maximo-espacos/estado-do-lab-2026-11-24.md]].
>
> **Algoritmo em construção do Guilherme (continuar daqui):**
> [[research/labs/clique-maximo-espacos/algoritmo-em-construcao.md]]. A parte 1 (passada pelas
> arestas) é polinomial. A parte 2 (relacionar as ligações que sobraram) está aberta.

## Objeto

Em que nível L da escada de filtros (vértices L=1, arestas L=2, triângulos L=3, ...) o filtro de L-cliques, combinado com um clique guloso, já prova o clique máximo omega de cada família de grafos — e quanto custa cada nível. Pergunta de partida do Guilherme: vértices, arestas e cliques são a mesma informação (o mesmo número N, um bit por par) vista em espaços diferentes.

## O que este lab NÃO é

Não é o clique máximo em grafos de Paley (LAB-RAMSEY-PALEY-CLIQUE); não é o déficit de cliques no TCG (linha H5/delta_k arquivada); não é o invariante de isomorfismo por descritor local (LAB-RAMSEY-ISOMORFISMO-5V); não é tentativa de provar P=NP: o problema de decisão do clique é NP-completo e a escada termina em força bruta no nível k-1.

## Herança

Sessão de chat com o dono em 2026-10-29 (página de cliques em duas cores e oito experimentos exploratórios). Os scripts e o relatório estão em experimentos/ e relatorio-2026-10-29.md, nesta pasta. Nada aqui passou por crítico nem integrador.

## Critério de encerramento

Encerra por resolvida se, para cada família testada (G(n,p) esparso e denso, clique plantado), houver nível mínimo L medido em n crescente com controle de força bruta, ou prova de que nenhum nível fixo basta. Encerra por superada se a escada coincidir integralmente com nucleus decomposition (Sariyüce et al., 2015) depois de leitura do texto completo e sem nada a acrescentar. Encerra por abandonada se o custo do nível 4 inviabilizar n>=30 denso e nenhuma rota analítica o substituir.

## Técnicas descartadas

<!-- Append-only. Cada linha: técnica, por que falhou, e onde está a evidência.
     Existe para impedir que um agente repita tentativa já marcada como falha —
     dado se recomputa, tentativa fracassada se repete. -->

- Primos-mod como acelerador da busca: confere os mesmos candidatos que a força bruta, a um custo por conferência centenas de vezes maior (relatório §14; regra X1 em [[research/labs/clique-maximo-espacos/regras-de-exclusao.md]]).
- Peneira de bits (um bit por subconjunto) acima de perto de 30 vértices: visita 2^n subconjuntos e, com a ordem pelas cores, a peneira nas folhas não tira nós medíveis (relatório §13–§19; regras X7 e X9).
- Meio a meio (tabela de B por subconjunto) para achar só ω: tabela inteira, preguiçosa, nos dois lados e híbrido com cores perdem para ramifica-e-limita com coloração em bits na mesma unidade de operação (até `48.60`× em G(56, 0.9)); a memória de B quase não reaproveita numa busca com poda. Vale só para a lista inteira por tamanho ([[research/labs/clique-maximo-espacos/meio-a-meio-2026-11-08.md]], últimas duas seções).
- Blocos de 2 ou 3 bits (identidade dos oito quadrados do artigo da ETH): ganha só 2 ou 4 vezes por retângulo ([[research/labs/clique-maximo-espacos/eth-tensores-2026-11-08.md]] §3b), e juntar estados com sinal num corte fixo não muda o expoente ([[research/labs/clique-maximo-espacos/forma-das-ausentes/forma-das-ausentes-2026-11-10.md]] §5). O ganho do artigo é assintótico; pelo critério do pior caso, não serve aqui.

## Dados a conferir

<!-- artefatos que este lab produziu e que ainda não foram verificados. -->

## Precedência interna (conferida em 2026-10-29, depois dos experimentos)

O dono apontou que parte desta pesquisa já tinha sido feita em outro lab. Uma busca em
`research/labs/*/lab.md`, `fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/` e
`fontes-legadas/brain/REGISTRY.md` (`grep -E`, comandos no histórico deste arquivo) encontrou
três sobreposições:

| experimento deste lab | já feito em | o que lá já estava |
|---|---|---|
| `primos-vs-bits-2026-10-29.md`: divisibilidade de primos = operação de conjunto | `LAB-INEVITABILIDADE-ESTRUTURAL-PRIMOS-RAMSEY` (`LOG_PESQUISA.md` l. 459-460 e 555) | "o `TCG_n` **é** um grafo de disjunção (`gcd(i,j)=1` ⟺ conjuntos de primos disjuntos)"; `delta_k` "não discrimina o `TCG_n` de um sistema de conjuntos com a mesma incidência" (`N-008`, 2026-08-03) |
| número único por clique (relatório principal, seção 5) | mesmo lab, hipótese H5 (`hipoteses/H5_indexacao_combinadic_cliques.md`) | endereço inteiro único por clique, via sistema combinatório (Lehmer 1964); a linha H5 foi arquivada por medida |
| torre 4×4 contra Shrikhande, mesma assinatura de arestas (`hipoteses-niveis-2026-10-29.md`) | `LAB-RAMSEY-ISOMORFISMO-5V` e `C-096`/`C-112` no REGISTRY legado | o descritor local de aresta quebra em M=9, e o FWL com egonets separa Rook L₂(4) de Shrikhande |

Consequência: o negativo "primos aqui são tradução de conjuntos" **não é achado novo** deste
lab. Ele reproduz, por outro caminho (passos idênticos de busca; somas de primos contra hash
aleatório), o que a `N-008` já tinha medido no `TCG_n`. O que fica como próprio deste lab, até
nova varredura: a escada de filtros por nível com a armadilha K₂,…,₂, a ramificação nas
ausentes e o binômio corrigido. Todos três são rotas conhecidas da literatura (`[NÃO LIDO]`), e
sua precedência externa não foi verificada.

## Precedência externa: pequalnp.com (conferida em 2026-11-24)

Pedido do Guilherme: *"procurar se alguém já tentou igual"*. Busca nos 3930 lemas do site, todos os status, com
controle positivo: [[research/avaliacoes/pequalnp-lemas-2026-11-23/impacto.md]] §3.6. **Nada lá tenta a rota deste
lab.** Zero lemas sobre achar ω, complemento ou largura de árvore; nenhuma consulta de aresta. O programa de busca de
P = NP do site tem 6 lemas, todos por SAT e sistemas de prova. Isso vale só para o pequalnp.com; a comparação com a
literatura (etapa 3 de [[research/labs/clique-maximo-espacos/roteiro-2026-11-23.md]]) continua aberta.

**Precedência externa da escada (2026-11-24).** Krpan e Povh, arXiv:2607.11726, submetido em 2026-07-13, já têm o
descascar por teto da vizinhança (vértice e aresta) e a escada que desce do teto. O lab construiu as mesmas peças em
novembro (`claims-certas` §26–§80). Leitura completa e o que sobra de próprio:
[[research/labs/clique-maximo-espacos/literatura-krpan-povh-2026-11-24.md]].
