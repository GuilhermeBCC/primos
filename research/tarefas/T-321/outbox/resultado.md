---
id: RES-T-321
tipo_documento: operacao.resultado
estado_documental: rascunho
autoria: Guilherme Farias Lima
tarefa_id: T-321
criado_em: 2026-12-07
atualizado_em: 2026-12-07
---

# RES-T-321 — Busca externa por teto publicado de ω(C1000.9) ≤ 114 anterior a 2026-12-05

**Autoria.** O delta alvo (ω(C1000.9) ≤ 114) e a árvore são de **Guilherme Farias Lima**. O agente `sub-cient-i` só buscou e
registrou. Nada aqui promove claim nem declara originalidade (`AGENTS.md` §2.1, §2.5, §2.12).

**Estado de execução: `passou`** para o critério pré-registrado, e só nesta forma: **nenhuma fonte com teto ≤ 114 para C1000.9
foi encontrada pelas consultas e raízes abaixo, e o controle positivo foi reencontrado.** Isto é "zero hits para estas
consultas", **não** "zero precedentes" (`agente-cientifico.md` §0.2 item 4). Ausência de teto publicado ≤ 114 **não fica
estabelecida**. Rigor: R1 (busca registrada, sem corpo lido de nenhum candidato novo). Ordem de execução: a pré-registrada
na seção 1, rodada nesta sessão em 2026-12-07.

## 1. Consultas efetivamente executadas (motor: WebSearch do harness, US-only; WebFetch)

Motor de busca web: `WebSearch` (modos `extended` e `standard`; o harness não publica versão). Fetch: `WebFetch`
(resposta resumida por modelo pequeno, **não** é o texto bruto). Lista na ordem em que rodou:

| # | motor | consulta (literal) | resultado |
|---|---|---|---|
| Q1 | WebSearch extended | `C1000.9 DIMACS maximum clique upper bound certified` | 9 links; 1 relevante: arXiv:2607.11726 (teto 115) |
| Q2 | WebSearch standard | `Krpan Povh improving upper bounds maximum clique problem reduction rules arXiv 2607.11726` | 10 links; reencontra o artigo (só fragmentos) |
| Q3 | WebSearch standard | `"C1000.9" omega upper bound 114 clique` | 10 links; **nenhum** com 114; reencontra 2607.11726 e página DIMACS (Mascia) |
| Q4 | WebFetch | `https://arxiv.org/abs/2607.11726` | histórico: **só v1, 2026-07-13**; C1000.9 122 → 115 |
| Q5 | WebFetch | `https://iridia.ulb.ac.be/~fmascia/maximum_clique/` | **falhou: ECONNREFUSED** (não lida) |
| Q6 | WebSearch extended | `maximum clique DIMACS C2000.9 C1000.9 C500.9 new upper bound theta Lovász 2026` | 9 links; só 2607.11726 traz teto novo |
| Q7 | WebFetch | `https://api.semanticscholar.org/graph/v1/paper/arXiv:2607.11726/citations?...` | **falhou: HTTP 429** (citantes por Semantic Scholar não obtidos) |
| Q8 | WebFetch | `https://export.arxiv.org/api/query?search_query=all:"C1000.9"&max_results=50&sortBy=submittedDate...` | total 1: 2607.11726v1 |
| Q9 | WebFetch | `https://arxiv.org/html/2607.11726` (offsets 0 e 100000) | texto cortado em §7 e depois em §9.1; **§9.2 não chegou** |
| Q10 | WebFetch | OpenAlex `works?search=maximum clique upper bound C1000.9&filter=from_publication_date:2026-07-01` | 6 obras (lista na seção 3) |
| Q11 | WebFetch | arXiv API `abs:"maximum clique" AND abs:DIMACS AND abs:"upper bound"`, ordem por data | total 2: 2607.11726v1 e 2507.06898v3 (ponderado, sem C-família) |
| Q12 | WebFetch | OpenAlex `filter=cites:W7168269983` | **0** citantes (meta.count = 0) |
| Q13 | WebFetch | OpenAlex `works?search=C1000.9&per-page=50` | 91 obras, **só as 50 primeiras lidas** (títulos) |
| Q14 | WebSearch extended | `"C1000.9" clique number upper bound semidefinite OR "Lovász theta" OR "branch and bound" proved optimal` | 9 links; nenhum com teto ≤ 114 |
| Q15 | WebFetch | arXiv API: títulos "Second-Order Local Statistics", "Motzkin-Straus Optimization", "Spectral Bounds" + `abs:clique` | 7 entradas, nenhuma com teto para C-família |
| Q16 | WebFetch | arXiv API `abs:"maximum clique" AND (abs:theta OR abs:semidefinite OR abs:"upper bound") AND submittedDate:[202607140000 TO 202612070000]` | total 5 [relato: saida do WebFetch Q16: 2612.01591, 2611.12747, 2611.08534, 2609.18545, 2609.20871]; nenhuma fala de DIMACS |

Serialização: as consultas acima foram passadas como parâmetro de ferramenta, sem shell; não houve escape que pudesse
perder barra. Grafias cobertas: `C1000.9` literal; **não** cobri `C1000-9` (Network Repository), `C1000_9`, `C-1000.9`,
`omega(C1000.9)` nem LaTeX (`\omega`): lacuna declarada na seção 6.

## 2. Controle positivo

**Krpan & Povh, arXiv:2607.11726, teto 115 para C1000.9, reencontrado.** Por quatro rotas independentes: Q1, Q2, Q3, Q6
(WebSearch) e por Q4, Q8, Q11 (API/abs do arXiv). Q4 `[LIDO — abstract/página de resumo do arXiv]` traz "C1000.9: 122 → 115".
A mesma receita (busca por `C1000.9` + `upper bound`) que reencontrou o controle não achou nenhum teto ≤ 114. Controle
adicional de grafia/identificador: a consulta Q3 com o literal `114` devolveu o artigo de teto 115, o que mostra que o motor
casa a instância pelo nome, não que ele indexe um `114`.

## 3. Denominador

- Web: 5 buscas WebSearch (Q1, Q2, Q3, Q6, Q14) com 9 a 10 links cada. Só 1 fonte (2607.11726) traz teto
  certificado novo para a C-família; as demais são revisões/ponderados/heurísticos sem C1000.9 como alvo de teto.
- arXiv API: Q8 (1 resultado, `all:"C1000.9"`), Q11 (2), Q15 (7), Q16 (5; janela 2026-07-14 a 2026-12-07). Janela que inclui
  2026-12-05 e vai além. `[hipótese]` O parser do arXiv pode quebrar `C1000.9` em tokens e perder correspondência: o
  zero de Q8 além do controle **não** vale como ausência no corpo.
- OpenAlex: Q10, 6 obras desde 2026-07-01: 2607.11726; 2507.06898 (ponderado, 2026-09-24 na data do OpenAlex);
  `A short review...` (2026-07-16, revisão 2403.09742); `Branch-and-Cut for Maximum k-Independent Sets with Spectral Bounds`
  (2026-11-16, arXiv 2611.20957 [relato: saida do WebFetch Q15], resumo não menciona C-família); `Can Computational Reducibility Lead to Transferable
  Models...` (2026-09-29); `A Reduction-Driven Local Search for the Generalized Independent Set Problem` (2026-07-01).
  Q13: 91 hits em `C1000.9`, 50 vistos por título (heurísticas, em sua maioria; 2607.11726 em 1.º lugar; `Maximum Clique Detection via
  Second-Order Local Statistics...` 2026-02-24 e `Motzkin-Straus... Entropy-Computing` 2026-09-30 são heurísticas
  segundo o resumo de Q15 para a segunda; a primeira não foi aberta). **41 de 91 não vistos.**
- Citantes de 2607.11726: OpenAlex **0** (Q12); Semantic Scholar **não obtido** (429). Um índice só, com cobertura de 4 meses,
  não sustenta "ninguém cita". `OP-1015` do repositório já exige a união de dois índices.
- Corpos lidos de candidatos novos: **nenhum**. Todo o que se afirma sobre os 2026 candidatos é `[LIDO — abstract]` ou `[NÃO LIDO — só
  resultados de busca]`.

## 4. Veredito por critério de morte

1. **"Aparecer fonte publicada, lida além do abstract, com teto ≤ 114 para C1000.9 anterior a 2026-12-05."** Não apareceu,
   para estas 16 consultas. Nenhum candidato foi lido além do abstract, e nenhum abstract declara teto ≤ 114. **O critério
   não dispara; o zero vale só com as lacunas da seção 6.** O ponto mais fraco: **a rota que mais provavelmente esconderia um
   teto ≤ 114 é artigo ou tese que cite 2607.11726, e ela foi coberta por um índice (OpenAlex, 0) e não por dois.**
2. **"A busca não reencontrar o controle positivo."** Reencontrou (seção 2). O zero **vale** como zero de lista.

## 5. Afirmações sobre fonte externa, com profundidade

- Krpan & Povh, arXiv:2607.11726: título, autores, só v1 (2026-07-13), 122 → 115 (C1000.9), 83 → 73 (C500.9), 177 → 168
  (C2000.9): `[LIDO — abstract]` pela página `arxiv.org/abs` e pela API (Q4, Q8). A leitura do corpo que sustenta "só o core
  em C1000.9", "4d 14h" e "§9.2" é da nota do lab (`literatura-krpan-povh-2026-11-24.md`, `[LIDO — texto completo]`, feita
  por outro ator); eu **não** reli §9.2 (Q9 foi cortado antes) `[NÃO LIDO — §9.2 por este ator]`.
- Teto "chão" 68 de C1000.9 (DIMACS): `[NÃO LIDO — só resultados de busca]` (snippet da busca Q3/Q14, página Mascia
  inalcançável).
- `2403.09742` (revisão): só como resultado de busca `[NÃO LIDO — só resultados de busca]`.

## 6. O que não foi coberto, e por quê

- Semantic Scholar (429) e página Mascia (ECONNREFUSED): sem retentativa em laço; rota perdida, não prova de ausência.
- Google Scholar, Scopus, Web of Science, IEEE/ACM/Springer, teses, anais de conferência fora do arXiv/OpenAlex: sem acesso.
- Repositório/Zenodo do código de K–P e atualizações da tabela DIMACS: não consultados.
- Grafias `C1000-9`, `C1000_9`, `C-1000.9`, LaTeX, e idiomas fora do inglês: não consultados.
- 41 das 91 obras de Q13 e todo o corpo de qualquer candidato 2026: não lidos.
- Janela 2026-12-02 a 2026-12-05: a última busca registrada é de 2026-12-02 (`fronteira.md`); Q16 cobre arXiv até 12-07;
  OpenAlex por data de indexação, que pode atrasar dias. Zero hits na janela é "para estas consultas".
- Ordem de ritos: o `build` do bundle rodou antes da transição `montando_contexto` (a norma manda depois); o bundle é o mesmo
  e a transição seguiu; registrado para o revisor.

## 7. A estrutura abstrata se aplica a outra frente?

`sim`, de forma leve. Estrutura: "precedência de um teto numérico = busca por instância + controle positivo + índice de
citantes em ≥2 bases". Frentes candidatas: C500.9 ≤ 72 e C2000.9 ≤ 167 (alvos secundários da `fronteira.md`). Custo: uma
sessão como esta por instância. Risco: a mesma lacuna de citantes (um índice). É hipótese de método, não resultado.
