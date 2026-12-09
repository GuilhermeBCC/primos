---
id: research.historico.evidencias-brain-c-114-evidencia
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/evidencias/brain/C-114/evidencia.md
criado_em: 2026-12-07
atualizado_em: 2026-12-07
---

# Histórico — evidencia.md

Append-only. Protocolo: `research/governanca/FLUXO.md` §9.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-12-07 | revisor-integrador | T-322 / FLUXO.md 12 | criacao | criacao do claim nativo C-114 por sub-integ-o. Passo 1: THETA=<bundle> node outbox/codigo/cota-refeita.js -> saida sha256 6e3c96b2...7b3 igual a declarada, diff vazio; codigo 0c2d8c0c...; rascunho b2edd57e...0e30. Passo 2: revisao-critica.js bloqueios no ato -> 26 linhas, grep -c T-320\|T-321\|T-322\|OP-1062 = 0, controle CCL-ONDE-ESTA-O-PADRAO = 1, 405 pareceres RC no denominador, motor node v26.7.0. Passo 3: tarefas.js verify T-322 -> status concluida, 9 eventos; atores sub-cient-m, sub-crit-n, sub-integ-o distintos; RC-T-322 menor aberta, nenhum maior/bloqueante. Passo 4: R3 afirmacao_condicional apoiado, ativo. Passo 5: max C-NNN = 113 em brain/ e 112 no REGISTRY, ID 114 por mkdir sem -p. Passo 6: grep -c C-114 em propriedade.md e REGISTRY = 0 e 0; controle C-112 = 1 e 1. Passo 7: so mecanico mais os cinco menor de RC-T-322. Preflight conforme saida registrada na entrega. | 136a79d17f3e |
| 2 | 2026-12-09 | revisor-integrador | T-325 / FLUXO.md 12 e 9 | correcao | emenda de C-114 por sub-integ-x: H1 (teorema de Higham, fonte nao lida) sai e entra H1-a (Proposicao propria) + H1-b (E, ECMA-262); estrutura de A e proveniencia do true viram reforco de H2 (109 nos reexecutados). Enunciado omega<=114, classificacao e numeros herdados inalterados; tipo_mudanca correcao aceito (conjunto de hipoteses muda, omega nao). Passo 1: 'tr -d CR \| sha256sum' de outbox/evidencia-emenda.md = 91061ab4...38df (igual a rascunho_sha256 e a resultado.md §7), 12 de 12 sha256 de T-325 batem; reexecutei REORT=1 ITMAX=3000 node arvore-c1000-reexecutar.js 189/848 -> certificado true, Cholesky true, lambda 108.0675 it 1 igual ao TSV; e 827/595 -> true/true, lambda 112.9359 it 537 igual ao TSV (maquina nao quiescente). Passo 2: revisao-critica.js bloqueios -> 0 linhas com T-325 (e nenhuma com C-114 ou T-320\|T-321\|T-322\|T-324 como alvo bloqueante nas linhas listadas). Passo 3: tarefas.js verify T-325 -> concluida, 15 eventos; atores distintos sub-cient-u, sub-crit-v, sub-integ-x; RC-T-325 resolvida, RC-T-325-r2 menor aberta, sem maior/bloqueante. Mudanca mecanica: cabecalho (tarefa_origem T-325, parecer RC-T-325-r2, conformidade_evento evento 15, atores, rascunho_sha256, atualizado_em), titulo e ancora ^A-BRAIN-C-114 mantidos, secao 'Proposta de historico' e banner de rascunho removidos, ultimo bullet de Proveniencia trocado por nota de emenda aplicada. Ressalvas que PERMANECEM no dossie como escritas pelo executor: tabela H1-a diz 'Merito pendente do revisor-critico de T-325' - superada por RC-T-325-r2 (nenhum passo da Proposicao caiu, nao e endosso); epoca do codigo de 106 linhas iniciais nao medida; H1-b nao conferida para a epoca; rigor R3 apoia-se nos 109 nos, nao em 1055 pares. Nao afirma originalidade. | a5bc46489748 |
