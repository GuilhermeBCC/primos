---
id: research.historico.linhagens-psq-psq-bacias-compostas-induzidas-por-crt
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/linhagens/psq/PSQ-bacias-compostas-induzidas-por-crt.md
criado_em: 2026-08-11
atualizado_em: 2026-08-11
---

# Histórico — PSQ-bacias-compostas-induzidas-por-crt.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-11 | arquiteto | preparacao da linhagem PSQ | criacao | migrado do legado na fase preparada; corpo verbatim, sem atribuir rigor nem estado epistemologico | af6f3af6c1b5 |
| 2 | 2026-08-12 | arquiteto | OP-026 | correcao | renormalizacao de fim de linha em 12/ago: o digest anterior foi gravado quando o arquivo carregava CRLF herdado da origem legada, e o repositorio passou a guardar LF por .gitattributes; conteudo inalterado, so os bytes de quebra de linha | 1ef64f485251 |
| 3 | 2026-08-31 | arquiteto | ordem direta do dono, 2026-08-31: inserir o conhecimento de fontes-legadas em research/ com nivel de verificacao | extensao | classificacao proposta (tipo_enunciado, estado_epistemico, rigor, originalidade, modo_sustentacao) inserida por leitura do que o corpo transcrito ja declara, sem executar nada; ordem direta do dono. Bloco marcado como proposta pendente de confirmacao do revisor, nao atribuicao final (migracao-entidade.md reserva atribuicao ao revisor). | eb94e4e7493f |
| 4 | 2026-10-12 | revisor-integrador | T-232 (OP-886, RC-T-226, RC-T-232); aplicado por integrador-T232-s2 | extensao | l.604-613, 653, 669, 687 do original tratam K_crit(97)=257 como hipotese plausivel com prova de UNSAT para K=258 pendente; Ziller 2019 Tab. 2 (l.544 do integral) e Ziller-Morack 2017 Tab. 1 (l.1323), pre-prints arXiv lidos por extrato, publicam j(P_25)=258, logo K_crit(97)=257 pela ponte K_crit(B)=j(P_pi(B))-1 (definicao de Bacias §2; codigo do CP-SAT nao auditado); nota datada registra a perda de precedencia da hipotese e dos itens de trabalho futuro, sem retratar K_crit(97)>=257 nem afirmar certificado de UNSAT do lab; Hagedorn 2009 (fonte periodica anterior) nao lido por T-232, sem afirmacao de prioridade | ea5cd7a112a1 |
| 5 | 2026-10-12 | revisor-integrador | T-241 (OP-904, OP-905, RC-T-236, RC-T-241) | extensao | TIMEOUT de K=258 tem dois limites no acervo (1200 s no draft da Frente C, constante timeout_sec=1200 do orquestrador; 4 h no lab, modelo de solver_bs_multi.py) e nenhum log de nenhuma corrida existe no git; qual corrida produziu o K=258 do draft nao esta registrado; Hagedorn 2009 lido no corpo por T-236 publica h(25)=258, fechando o vao de T-226 sem afirmar prioridade; nada retratado | e89a498fb590 |
