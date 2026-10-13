---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-10-13T21:08:18.424Z
atualizado_em: 2026-10-13T21:08:18.424Z
id: fcba15db-90f8-4ba0-aac1-5215a20550b0
evento_id: fcba15db-90f8-4ba0-aac1-5215a20550b0
tarefa_id: T-245
sequencia: 19
tipo_evento: tarefa.transicao
ocorrido_em: 2026-10-13T21:08:18.424Z
hash_anterior: 66433bec3df1c2622fac6c715d0d3dff5478a4b845e2353c84f04c334ac29e75
hash: c6d0323044dbaafd40ff58f11695da1db7b5e8b797d6e59ccf192ecc545ce7d7
estado_anterior: em_conformidade
estado_destino: devolvida
motivo: return_for_formal_fix (itens 3 e 7 da ordem; RC-T-245 A1,A2,A3,A5 aceitos como defeitos de texto; o pre-registro e as tabelas ficam congelados, so outbox/resultado.md muda; leitura do vivo: outbox/resultado.md em 2026-10-13). (1) A1: o resultado.md nao cita T-213 nem a ablacao de T-239 (grep -c -E 'T-213|so-guarda' resultado.md -> 0); T-213/outbox/tabelas/diff_10e7.txt l.17-18 traz mu_oraculo=-0.00074188 e mu_fast-mu_oraculo=+0.12644050 a 10^7, e T-239/outbox/tabelas/medicao-ap-rodada1-so-guarda.txt existe (ablacao so-da-guarda a 10^6). Linhas 12, 16, 41-47 e 60 apresentam o 10^7 como medida nova. Deve entrar: citar os dois artefatos como precedentes internos e reescopar a contribuicao nova para 10^8, nulo com sigma e comparacao de theta. (2) A2: titulo/linha 16 e 60 falam em 'efeito da guarda'; a comparacao e v2 inteiro (guarda + cornacchia_v2 + multiponto, compute-ap-sucessor.cpp). Deve entrar: 'efeito de v2' ate existir a ablacao formal como artefato (OP-925); a ablacao do critico no RC-T-245 e exploratoria e nao se promove por parecer. (3) A3: preregistro.txt l.4 prediz theta_lin(v2) diferindo de theta_lin(orig) por mais de 0.05; resultado.md l.59 mede 0,0498/0,0310 (theta_lin) e 0,0485/0,0336 (theta_det), falsa nas quatro, e l.61 diz so 'theta NAO discrimina'. Deve entrar: dizer que a predicao pre-registrada sobre theta falhou. (4) A5: o mu publicado 0.12652340 e a 10^9 (resultados_m2_ec_logdetrend_2026-05-17.md l.53); resultado.md mede 10^7 e 10^8. Deve entrar: dizer que v2 nao foi medido a 10^9 (OP-927) e que a comparacao com o publicado e por coerencia de ordem de grandeza. Sugestao nao vinculante para A4: reportar tambem z contra o nulo teorico (-0.61 e +0.32), a medir de novo pelo executor. Ao reentregar, atualizar o motivo da reentrega com os comandos.
ator: integrador-T245-s1
outbox_sha256: 9d5c02a08d90b0f7d857857f75a137251bd5ff6437bdbcc97fabf95b655bb429
outbox_markdown_sha256: resultado.md=cf34517076f92a54ec33782754ad4414130c4b67f78c2e7ccbffd66effbe4b50
outbox_codigo_sha256: gera-copias.js=05b9e806425ccef954e0b01de08fa640569ae822db239c24369461c72283929f;stats.js=fbfef8ccd0457299205e7b0c2e34085ed33e14f8828c6fbaa11d865acc73b42c
---

# Evento 000019 — tarefa.transicao

## Motivo

return_for_formal_fix (itens 3 e 7 da ordem; RC-T-245 A1,A2,A3,A5 aceitos como defeitos de texto; o pre-registro e as tabelas ficam congelados, so outbox/resultado.md muda; leitura do vivo: outbox/resultado.md em 2026-10-13). (1) A1: o resultado.md nao cita T-213 nem a ablacao de T-239 (grep -c -E 'T-213|so-guarda' resultado.md -> 0); T-213/outbox/tabelas/diff_10e7.txt l.17-18 traz mu_oraculo=-0.00074188 e mu_fast-mu_oraculo=+0.12644050 a 10^7, e T-239/outbox/tabelas/medicao-ap-rodada1-so-guarda.txt existe (ablacao so-da-guarda a 10^6). Linhas 12, 16, 41-47 e 60 apresentam o 10^7 como medida nova. Deve entrar: citar os dois artefatos como precedentes internos e reescopar a contribuicao nova para 10^8, nulo com sigma e comparacao de theta. (2) A2: titulo/linha 16 e 60 falam em 'efeito da guarda'; a comparacao e v2 inteiro (guarda + cornacchia_v2 + multiponto, compute-ap-sucessor.cpp). Deve entrar: 'efeito de v2' ate existir a ablacao formal como artefato (OP-925); a ablacao do critico no RC-T-245 e exploratoria e nao se promove por parecer. (3) A3: preregistro.txt l.4 prediz theta_lin(v2) diferindo de theta_lin(orig) por mais de 0.05; resultado.md l.59 mede 0,0498/0,0310 (theta_lin) e 0,0485/0,0336 (theta_det), falsa nas quatro, e l.61 diz so 'theta NAO discrimina'. Deve entrar: dizer que a predicao pre-registrada sobre theta falhou. (4) A5: o mu publicado 0.12652340 e a 10^9 (resultados_m2_ec_logdetrend_2026-05-17.md l.53); resultado.md mede 10^7 e 10^8. Deve entrar: dizer que v2 nao foi medido a 10^9 (OP-927) e que a comparacao com o publicado e por coerencia de ordem de grandeza. Sugestao nao vinculante para A4: reportar tambem z contra o nulo teorico (-0.61 e +0.32), a medir de novo pelo executor. Ao reentregar, atualizar o motivo da reentrega com os comandos.
