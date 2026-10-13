---
id: research.historico.linhagens-psq-psq-primos-gaps-resumo
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/linhagens/psq/PSQ-primos-gaps-resumo.md
criado_em: 2026-08-11
atualizado_em: 2026-08-11
---

# Histórico — PSQ-primos-gaps-resumo.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-11 | arquiteto | preparacao da linhagem PSQ | criacao | migrado do legado na fase preparada; corpo verbatim, sem atribuir rigor nem estado epistemologico | 3915f33c01eb |
| 2 | 2026-08-31 | arquiteto | ordem direta do dono, 2026-08-31: inserir o conhecimento de fontes-legadas em research/ com nivel de verificacao | extensao | classificacao proposta (tipo_enunciado, estado_epistemico, rigor, originalidade, modo_sustentacao) inserida por leitura do que o corpo transcrito ja declara, sem executar nada; ordem direta do dono. Bloco marcado como proposta pendente de confirmacao do revisor, nao atribuicao final (migracao-entidade.md reserva atribuicao ao revisor). | ed81e057a3ca |
| 3 | 2026-10-10 | revisor-integrador | T-227 (OP-877, RC-T-227, RC-T-227-r2); aplicado por integrador-T227-s2 | extensao | a linha 22 do original da K_crit ~ 0.43 pi(B)^2 como resultado analitico (Iwaniec 1978) sem faixa; segundo openai/math 021a (excerto; corpo de Iwaniec 1978 nao lido) Iwaniec 1978 da k^2 log^2 k, e os dados foram coletados ate B=97 (LOG_PESQUISA l.5) com origem do 0,43 nao reconstruida; nota datada rebaixa a leitura a ajuste em dados com B <= 97, remete a nota irma em PSQ-complexidade-np-bacias-crt-resumo e registra as duas leituras de 021; corpo verbatim e classificacao proposta intocados | 034701e06501 |
| 4 | 2026-10-12 | revisor-integrador | T-232 (OP-886, RC-T-226, RC-T-232); aplicado por integrador-T232-s2 | extensao | l.17, 52, 53, 59, 60 do original tratam K_crit(97)=257 como ja medido pelo solver com UNSAT de K=258 e comparacao com Jacobsthal exatos pendentes; Ziller 2019 Tab. 2 e Ziller-Morack 2017 Tab. 1 (pre-prints arXiv, extratos) publicam j(P_25)=258, logo K_crit(97)=257 (ponte de Bacias §2; CP-SAT nao auditado); nota datada registra a perda de precedencia dos itens e do bloqueador da l.59 para esse ponto, sem retratar nada; Hagedorn 2009 (fonte periodica anterior) nao lido por T-232, sem afirmacao de prioridade | 49e1aeb40c56 |
| 5 | 2026-10-12 | revisor-integrador | T-241 (OP-904, OP-905, RC-T-236, RC-T-241) | extensao | TIMEOUT de K=258 tem dois limites no acervo (1200 s no draft da Frente C, constante timeout_sec=1200 do orquestrador; 4 h no lab, modelo de solver_bs_multi.py) e nenhum log de nenhuma corrida existe no git; qual corrida produziu o K=258 do draft nao esta registrado; Hagedorn 2009 lido no corpo por T-236 publica h(25)=258, fechando o vao de T-226 sem afirmar prioridade; nada retratado | 3514ff18ce1a |
| 6 | 2026-10-13 | revisor-integrador | T-244 (OP-903, RC-T-240, RC-T-244) | extensao | corpo de Iwaniec 1978 e 1971 lido por T-240: a cota provada e C(r) << r^2 log^2 r (primos arbitrarios, 1978) e C_0(r) << r^2 log^2 r (primeiros primos, 1971), nao O(n^2); a linha do original atribui ao artigo mais do que ele prova; a ressalva corpo-nao-lido da nota de T-227 esta obsoleta; OP-877/021a (k^2/(loglog 3k)^2) continua nao verificada; nada retratado | 9a4998ff5e80 |
