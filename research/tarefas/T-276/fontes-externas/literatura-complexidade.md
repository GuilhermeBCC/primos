---
id: research.tarefas.t-276.fontes-externas.literatura-complexidade
tipo_documento: evidencia.workflow
estado_documental: final
autoria: Guilherme Farias Lima
criado_em: 2026-10-27
atualizado_em: 2026-10-27
---

# T-276 — literatura de complexidade consultada na etapa 0 (profundidade declarada)

Registro do que foi efetivamente consultado em 2026-10-27 (ator `cientifico-T276-s1`), por AGENTS.md 2.11. **Nada aqui e leitura de corpo de artigo.** Fonte que nao foi aberta aparece como `NAO LIDO`.

| fonte publicada | como foi consultada | profundidade | o que o registro permite afirmar |
|---|---|---|---|
| Chen, Huang, Kanj, Xia. *Strong Computational Lower Bounds via Parameterized Complexity*. J. Comput. Syst. Sci. 72(8), 2006, 1346-1367. DOI 10.1016/j.jcss.2006.04.007 | (1) referencia completa e a frase "ETH-based reductions yielded lower bounds for the dependence on solution size in Clique [CHKX06]" no corpo da 378 (excerto congelado, §1.1.3); (2) resumo devolvido por WebSearch (modo standard) em 2026-10-27; acesso direto ao ScienceDirect devolveu HTTP 403 | `[LIDO - abstract, via buscador]` para (2); `[LIDO - 378 §1.1.3, uma frase]` para (1); corpo do artigo NAO LIDO | o resumo (como devolvido pelo buscador) diz que Clique nao e resolvivel em f(k) n^{o(k)} para nenhuma f "a menos que ocorra um colapso" em complexidade parametrizada; o buscador descreveu-o como colapso na hierarquia W, **atribuicao NAO CONFIRMADA e divergente**: a 378 e fontes secundarias (Wikipedia ETH; abstract arXiv 2404.08870, segundo RC-T-276 achado 1) atribuem a cota a ETH (M[1] != FPT). Corpo de CHKX06 NAO LIDO A ligacao exata entre a hipotese do resumo e ETH NAO foi lida no corpo |
| Impagliazzo, Paturi, Zane. *Which Problems Have Strongly Exponential Complexity?* J. Comput. Syst. Sci. 63(4), 2001, 512-530 (FOCS 1998) | resumo devolvido por WebSearch (modo standard), 2026-10-27; fetch do PDF em cseweb.ucsd.edu devolveu ECONNREFUSED; PDF em khoury.northeastern.edu listado pela busca, nao aberto | `[LIDO - abstract, via buscador]`; corpo NAO LIDO | o resumo diz que Clique, Independent Set, Vertex Cover (e k-SAT, k-Colorability, k-Set Cover) sao SERF-completos para a classe SNP; define reducao que preserva complexidade subexponencial. A definicao de ETH e o lema de esparsificacao: a 378 os cita (referencias [IP01], [IPZ01]), o corpo de IPZ01 NAO foi lido |
| Karp, R. M. *Reducibility among Combinatorial Problems*. In Complexity of Computer Computations (Miller, Thatcher, eds.), Plenum, 1972, pp. 85-103 | **NAO LIDO.** Citada de memoria como referencia bibliografica; nao aberta nesta sessao; a 378 nao a cita | NAO LIDO | nada alem da referencia. Para a NP-dificuldade do problema de decisao CLIQUE usa-se esta citacao como ponteiro, nao como afirmacao verificada |
| Cook, S. A. *The Complexity of Theorem-Proving Procedures*. STOC 1971, 151-158 | citada na 378 (§1, excerto) | `[LIDO - 378 §1, referencia]`; corpo NAO LIDO | so que a 378 a cita para k-SAT NP-completo (k >= 3) |
| Chalermsook et al. *From Gap-ETH to FPT-Inapproximability: Clique, Dominating Set, and More*. SIAM J. Comput. 49(4), 2020 (FOCS 2017) | citada na 378 (§1.1.1 e referencias) | `[LIDO - 378 §1.1.1, uma frase]`; corpo NAO LIDO | a 378 diz que Gap-ETH exclui razoes de aproximacao parametrizada nao triviais para Clique (razoes o(OPT)) |

Comandos: `curl` + `pdftotext -layout -enc UTF-8` sobre o PDF da 378 (ver sidecar do excerto); WebSearch standard para os dois resumos. Estes resumos passaram por um resumidor automatico (WebSearch), nao sao transcricao verbatim; por isso a coluna de profundidade diz "via buscador".

Errata de 2026-10-27 (devolucao evento 000009): a descricao 'colapso na hierarquia W' acima veio de resumo de buscador e nao esta confirmada. Fonte secundaria da NP-completude de CLIQUE: Wikipedia, verbete 'Clique problem' (consultado pelo revisor critico, RC-T-276 achado 4).
