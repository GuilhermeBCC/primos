---
id: research.historico.linhagens-psq-psq-complexidade-np-bacias-crt-resumo
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/linhagens/psq/PSQ-complexidade-np-bacias-crt-resumo.md
criado_em: 2026-08-11
atualizado_em: 2026-08-11
---

# Histórico — PSQ-complexidade-np-bacias-crt-resumo.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-11 | arquiteto | preparacao da linhagem PSQ | criacao | migrado do legado na fase preparada; corpo verbatim, sem atribuir rigor nem estado epistemologico | 42037b324b4f |
| 2 | 2026-08-31 | arquiteto | ordem direta do dono, 2026-08-31: inserir o conhecimento de fontes-legadas em research/ com nivel de verificacao | extensao | classificacao proposta (tipo_enunciado, estado_epistemico, rigor, originalidade, modo_sustentacao) inserida por leitura do que o corpo transcrito ja declara, sem executar nada; ordem direta do dono. Bloco marcado como proposta pendente de confirmacao do revisor, nao atribuicao final (migracao-entidade.md reserva atribuicao ao revisor). | a4a3a351b6de |
| 3 | 2026-10-10 | revisor-integrador | T-227 (OP-877, RC-T-227, RC-T-227-r2); aplicado por integrador-T227-s2 | extensao | as linhas 22 e 37 do original apresentam K_crit ~ 0.43 pi(B)^2 como escala validada analiticamente (Iwaniec 1978) sem faixa; os dados foram coletados ate B=97 (LOG_PESQUISA l.5), os 10 pares do draft no bundle de T-227 dao razao nao constante (0,5833 a 0,4112, nenhum igual a 0,4300 com quatro casas, o mais proximo B=71 com 0,4325; origem do 0,43 nao reconstruida) e, segundo openai/math 021a (excerto; corpo de Iwaniec 1978 nao lido), Iwaniec 1978 da k^2 log^2 k; nota datada rebaixa a leitura a ajuste em dados com B <= 97, sem afirmar ausencia de cota quadratica anterior a 021 e registra as duas leituras de 021 (assintotica contradita, cota superior confirmada); corpo verbatim e classificacao proposta intocados | 3b88bf866181 |
| 4 | 2026-10-12 | revisor-integrador | T-232 (OP-886, RC-T-226, RC-T-232); aplicado por integrador-T232-s2 | extensao | l.23, 24, 45, 48, 53 do original tratam K_crit(97)=257 como relato do solver com prova de UNSAT para K=258 pendente; Ziller 2019 Tab. 2 e Ziller-Morack 2017 Tab. 1 (pre-prints arXiv, extratos) publicam j(P_25)=258, logo K_crit(97)=257 (ponte de Bacias §2; CP-SAT nao auditado); nota datada registra a perda de precedencia dos itens e do bloqueador da l.53 para o valor, sem retratar nada; Hagedorn 2009 (fonte periodica anterior) nao lido por T-232, sem afirmacao de prioridade | 657f120af658 |
| 5 | 2026-10-12 | revisor-integrador | T-241 (OP-904, OP-905, RC-T-236, RC-T-241) | extensao | TIMEOUT de K=258 tem dois limites no acervo (1200 s no draft da Frente C, constante timeout_sec=1200 do orquestrador; 4 h no lab, modelo de solver_bs_multi.py) e nenhum log de nenhuma corrida existe no git; qual corrida produziu o K=258 do draft nao esta registrado; Hagedorn 2009 lido no corpo por T-236 publica h(25)=258, fechando o vao de T-226 sem afirmar prioridade; nada retratado | e44a3e64376c |
| 6 | 2026-10-13 | revisor-integrador | T-244 (OP-903, RC-T-240, RC-T-244) | extensao | corpo de Iwaniec 1978 e 1971 lido por T-240: a cota provada e C(r) << r^2 log^2 r (primos arbitrarios, 1978) e C_0(r) << r^2 log^2 r (primeiros primos, 1971), nao O(n^2); a linha do original atribui ao artigo mais do que ele prova; a ressalva corpo-nao-lido da nota de T-227 esta obsoleta; OP-877/021a (k^2/(loglog 3k)^2) continua nao verificada; nada retratado | e3799a268a67 |
