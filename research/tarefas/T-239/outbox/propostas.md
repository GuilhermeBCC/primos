---
id: PROP-T-239
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-10-12
atualizado_em: 2026-10-12
decidido_por: critico-T239-s1
decididas: 5
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

### tarefa: re-medir theta_EC e mu de m2_ec_fast e m2_ec_logdetrend com compute_ap_fast_v2 ate 10^8
- decidido_por: critico-T239-s1
- objetivo: compilar copias de `m2_ec_fast.cpp` e de `m2_ec_logdetrend.cpp` com `compute_ap_fast` trocada por `compute_ap_fast_v2` (T-239/outbox/codigo/compute-ap-sucessor.cpp), rodar a 10^8 e medir se `mu` cai por fator maior que 10 e se `theta_lin` muda mais que o limiar 0,05 [juizo: limiar escolhido pelo executor] em relacao ao programa original rodado a 10^8 na mesma maquina
- morte: a tarefa falha se `|theta_lin(v2) - theta_lin(original)| < 0,01` E `mu(v2)/mu(original) > 0,5` a 10^8 (o defeito da guarda nao move o drift que os documentos chamam de secular); duas escalas (10^7 e 10^8) antes de pivotar
- classe: pesquisa
- papel: agente-cientifico
- porque: T-239 mediu `mu_orig/mu_suc = 53,2598` ate 10^6 (outbox/tabelas/medicao-ap-30000.txt, linha EFEITO), e o `mu_linear = 0.12652340` [relato: resultados_m2_ec_logdetrend_2026-05-17.md, tambem T-087/saida_m2_ec_fast.txt] publicado em `resultados_m2_ec_logdetrend_2026-05-17.md` e da mesma ordem que `mu_orig = 0.12853071`; a leitura de que o drift e artefato da guarda e HIPOTESE, nao medida a 10^8

### tarefa: terceira tentativa de compute_ap sem ambiguidade de candidato (p=13 e p=181)
- decidido_por: critico-T239-s1
- objetivo: uma funcao `compute_ap_fast_v3` que devolva o `a_p` da curva `y^2=x^3+7` igual a forca bruta nos 1609 primos `p = 1 mod 3`, `13 <= p < 30000`, sem contar pontos por forca bruta, resolvendo os dois casos em que a ordem do grupo dos candidatos compartilha divisor com a do grupo verdadeiro (p=13: N=7 contra 21; p=181: N=208 contra 156, mdc 52)
- morte: qualquer divergencia contra a forca bruta nos 1609 primos, ou chamada de forca bruta por `p` dentro da funcao; duas tentativas (teste na torcao quadratica; teste do grupo pelo intervalo de Hasse e o expoente) antes de pivotar
- classe: pesquisa
- papel: agente-cientifico
- porque: a tentativa 2 de T-239 (guarda corrigida, cornacchia_v2, desambiguacao por ate 24 pontos) deixou 2 de 1609 devolvendo 0, e o criterio de morte pre-registrado dispara

### tarefa: medir a_p de m2_ec_psiE.cpp e de m2_ec_logdetrend_v2.cpp contra a forca bruta em p = 1 mod 3, 13 <= p < 30000
- decidido_por: critico-T239-s1
- objetivo: trazer ao bundle os fontes `m2_ec_psiE.cpp` e `m2_ec_logdetrend_v2.cpp`, extrair a `compute_ap*` de cada um verbatim e contar acertos contra a contagem de pontos por forca bruta, para decidir se as linhas S1/psi_E/S3 (5,76M primos, 10^8) de `resultados_m2_ec_2026-05-16.md` e o `resultados_m2_ec_logdetrend_v2_2026-05-17.md` sao afetados
- morte: a tarefa falha se ambas as funcoes acertarem 1609 de 1609 (os dois indeterminados viram nao-afetados e a proposta de nota de errata a eles cai); uma tentativa
- classe: pesquisa
- papel: agente-cientifico
- porque: T-239 classificou `m2_ec_psiE.cpp` e `m2_ec_logdetrend_v2` como indeterminados porque os fontes nao estavam no bundle (`outbox/tabelas/classificacao-consumidores.csv`, grupos outro-programa e doc-resultado)

### oportunidade: nota datada de errata nos documentos cujo a_p vem de compute_ap_fast com a guarda
- decidido_por: critico-T239-s1
- tipo: registro
- porque: 74 dos 183 candidatos classificados (`outbox/tabelas/classificacao-consumidores.csv`; scripts em `outbox/codigo/classifica-consumidores.js`) publicam numero derivado de `a_p` calculado com a guarda defeituosa, entre eles `resultados_m2_ec_2026-05-14.md`, `resultados_m2_ec_2026-05-16.md`, `resultados_m2_ec_logdetrend_2026-05-17.md` e as saidas de T-087, T-089, T-090, T-093, T-094, T-096, T-097 e T-104. Registro historico datado nao se reescreve (AGENTS.md §2.4); clarifica-se com nota. Quem leia `theta_EC = 0.894` ou `mu = 0.12652340` sem a nota toma por medida do problema o que esta em medida da guarda. A linha `C-013` de `REGISTRY.md` (l.101, `0.894`) ja consta retratada/incoerente por outro motivo (l.22): a nota nao a altera. Nenhuma retratacao e proposta aqui

### oportunidade: o defeito da guarda foi sinalizado em T-091/T-092 antes de OP-899 e nao encadeou conserto
- decidido_por: critico-T239-s1
- tipo: registro
- porque: `T-091/outbox/propostas.md` L22 (relato de varredura, `outbox/tabelas/varredura-consumidores.txt`) ja dizia que a regra de pulo de `m2_ec_fast.cpp:122` nunca testa `c[1]` e devolve 0 em 6589 dos 78498 primos [relato: T-091/outbox/propostas.md L22] `p <= 10^6`, e `T-092/resultado.md` §1 repete o mecanismo; T-087..T-104 (afetados) foram feitos depois sem consumir essa informacao. A medicao de T-239 reproduz a ordem de grandeza (`a_p` original difere do sucessor em 6593 primos ate 10^6, linha EFEITO) mas nao e a mesma contagem (T-091 compara com `compute_ap` de `m2_ec_detrended.cpp`)

## Decisão de critico-T239-s1 em 2026-10-13

- **criada** `T-245` — re-medir theta_EC e mu de m2_ec_fast e m2_ec_logdetrend com compute_ap_fast_v2 ate 10^8
- **criada** `T-246` — terceira tentativa de compute_ap sem ambiguidade de candidato (p=13 e p=181)
- **criada** `T-247` — medir a_p de m2_ec_psiE.cpp e de m2_ec_logdetrend_v2.cpp contra a forca bruta em p = 1 mod 3, 13 <= p < 30000
- **encaminhada** 4 (nota datada de errata nos documentos cujo a_p vem de compute_ap_fast com a guarda): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo registro'
- **encaminhada** 5 (o defeito da guarda foi sinalizado em T-091/T-092 antes de OP-899 e nao encadeou conserto): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo registro'
