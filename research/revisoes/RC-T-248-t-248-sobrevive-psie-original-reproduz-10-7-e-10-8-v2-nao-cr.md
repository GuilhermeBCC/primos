---
id: RC-T-248
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-248
ator: critico-T248-s1
severidade: menor
estado: resolvida
origem: revisao critica avulsa
criado_em: 2026-10-13T18:26:01-03:00
atualizado_em: 2026-10-13T18:31:57-03:00
---

# RC-T-248 — T-248 sobrevive: psiE original reproduz 10^7 e 10^8, v2 nao; criterio pre-registrado em theta; tres ressalvas de escopo

## Contrato e execução

Promete: o documento de 2026-05-16 publica theta (S1 1.423, psi_E 1.500, S3 0.918); psiE original reproduz; psiE com v2 nao reproduz (34%/33%/61% a 10^8); criterio de morte nao dispara; tres notas de errata propostas sem retratar.
Medi eu mesmo, sem usar os binarios do executor: gera-copias-psie.js (bundle/arquivos) em tmpdir, g++ 15.2.0 -O3 -march=native -ffp-contract=off -std=c++17, 10^7 original e v2 em paralelo. Resultado: saidas identicas linha a linha as de outbox/tabelas/out_orig_7.txt e out_v2_7.txt (diff com tempos removidos; unica diferenca: linha 'Tempo total' e uma linha em branco). theta 10^7: orig 1.5025 / 1.4180 / 0.9113 (psi_E / S1 / S3), v2 1.0519 / 1.0059 / 0.4540; sentinela orig 56108, v2 0; COMPLETO 664577+2 = pi(10^7). sha256 do preregistro recalculado = 6efd4403...2386 (confere); mtime do preregistro (18:14:36) precede carga_antes (18:15:04) e out_orig_8 (18:20:19). 10^8 nao re-executei; as 6 saidas de 10^6 a 10^8 sao coerentes entre si e o orig a 10^8 bate com o documento (1.4225/1.5001/0.9175 contra 1.423/1.500/0.918, linhas 10-12 do documento, conferidas por sed -n 1,20p).
Criterio de morte: letra = 'S1, psi_E e S3 dentro de 1% dos publicados'. O documento (resultados_m2_ec_2026-05-16.md, tabela das 3 somas) publica theta, nao somas; nao existe soma publicada para comparar. A leitura em theta foi escrita no preregistro antes da corrida (provado por sha e mtime acima), e o resultado nao depende dela: nenhum dos tres theta v2 esta dentro de 1% em nenhuma das tres escalas, e as somas finais diferem em ordens de grandeza (psi_E 7,2e10 contra -1,7e7). Decisao: troca legitima, nao reinterpretacao posterior.
Lugares de aplicacao: copiei os tres PSQ-resultados-m2-ec-{2026-05-16, logdetrend-2026-05-17, logdetrend-v2-2026-05-17}.md para tmpdir e chamei sobrepor() com root da copia e simular:true (papel revisor-integrador, origem T-248): os tres aceitam (fase validada, bloco 'Documento migrado' presente), 1711/1502/1169 bytes. Nada escrito no vivo; git status de research/linhagens vazio.

## Achados

Nenhum bloqueante. Tres menores.
1. [menor] O juizo 'o theta de v2 nao mede nada sobre GRH' (resultado.md §4 item 1; nota 1: 'nao e evidencia de nada sobre GRH') e juizo apoiado em R2 0.49-0.83 (outs v2: R² = 0.4853 / 0.7288 / 0.8301) e no desvio-padrao do theta no nulo de T-245 (0,13 e 0,07, outro programa). Esta escrito como fato, sem marca de juizo, e o proprio §4 item 2 admite nao saber por que theta v2 fica em ~1.0 em uma soma sem drift. Menor conserto: na nota 1 e no §4, escrever 'avalio que' / 'R2 baixo; sem modelo nulo para psiE, nao se conclui sobre GRH'. Encaminhado como OP-928. Nao altera a conclusao principal (nao reproduz o publicado).
2. [menor] Nota 2 (logdetrend): diz 'e produzido por m2_ec_logdetrend.cpp, cuja compute_ap tem a mesma guarda'. Esse .cpp nao esta em fontes-legadas (find e ls nao o acham la); existe como copia recuperada por T-211 (research/tarefas/T-089/bundle/.../T-211/outbox/codigo-recuperado/m2_ec_logdetrend.cpp, l.116 e fonte da claim em RES-T-239 l.99). A nota 3 declara a procedencia; a nota 2 nao. Conferi: a guarda lim=sqrt(p)*1.16+1 esta na copia (l.36) e em m2_ec_fast.cpp (l.33). Menor conserto: acrescentar 'copia recuperada por T-211' na nota 2.
3. [menor] Nota 2 marca T-213 diff_10e7.txt como 'relato, nao lido'. O arquivo existe e o criterio é satisfeito: research/tarefas/T-213/outbox/tabelas/diff_10e7.txt l.17 tem 'S2_oraculo = -493.035878   mu_oraculo = -0.00074188'. Nao e erro (a marca e honesta), e custo de um grep; o numero da nota confere. Menor conserto: nenhum necessario; opcional elevar a LIDO.

## Explicação rival

Rival 1: a diferenca orig/v2 vem de bug do v2 e nao do defeito do original. Excluido em parte: v2 a 10^7 reproduz mu do oraculo de T-213 (-0,00074189 contra -0,00074188, RES-T-245 l.19) e a ordem de grandeza da soma v2 (-1,7e7 a 10^8) e a de um passeio aleatorio (~sqrt(pi) vezes sqrt(p) vezes log p, [juizo: estimativa de ordem de grandeza minha, nao medida e sem comando]), enquanto o original soma 7,2e10 com sentinela de 0,169 das contas (486644/2880517). Nao ha oraculo de a_p a 10^8: ja declarado como limite nas notas.
Rival 2: o desvio vem de ruido de regressao, nao do a_p. Excluido para o original (R2 0.9999, reproduz o publicado) e nao para o v2 (R2 baixo): por isso a nota deve dizer 'nao reproduz', e diz.
Rival 3: o documento foi produzido por outro programa (m2_ec_fast). Excluido pelo controle positivo: o orig de psiE reproduz os tres theta a 0,05% e o doc cita m2_ec_psiE.cpp (l.66, theta=1.5).

## O que não caiu

O controle positivo (reproduzi a 10^7 byte a byte, 10^8 coerente); o criterio de morte nao dispara por nenhuma leitura; as tres notas nao usam retratado/provado (busca: grep -c -E 'retratad|provad' nas tres: 0, ver ao fim), o numero em cada nota confere com resumo.tsv / RES-T-245; os tres alvos de overlay aceitam a ferramenta em simulacao; a hierarquia de evidencia e respeitada (R2, um programa, 10^9 declarado nao medido).

## Oportunidades

OP-928 (nulo de theta para psiE v2). Nenhuma outra.
