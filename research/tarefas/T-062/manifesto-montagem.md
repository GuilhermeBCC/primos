---
id: montagem:T-062:f22094d1-42bf-46f2-b213-0611981767ed
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-08-24
atualizado_em: 2026-08-24
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
tarefa_id: T-062
papel: agente-cientifico
tarefa_sha256: a0d83ed136d98aac795659d004cfd9f2eda3da7891634d5bae987094278a7b47
outbox: [resultado.md, verificacao-kummer.py]
outbox_opcional: [propostas.md]
---

# Plano de contexto — T-062

## Instrucoes

Execute somente os dois consertos prescritos em `RC-T-062`, sem refazer a medicao central,
sem pesquisa nova e sem promover, rebaixar ou reclassificar claim ou parecer.

A outbox existente foi deliberadamente preservada e e o alvo da rodada. Leia e edite apenas
`outbox/resultado.md` e `outbox/verificacao-kummer.py`; `outbox/propostas.md` permanece
permitida apenas para preservar a entrega anterior e nao deve ser ampliada nesta rodada.

1. Rode `grep -c perf_counter outbox/verificacao-kummer.py`. Se o resultado for maior que
   zero, registre que a medicao do integrador nao se reproduziu e nao refaca o item. Se for
   zero, escolha uma das duas saidas completas do parecer: (a) instrumentar de verdade
   `compara(val_p)` com `time.perf_counter()`, imprimir a etiqueta e republicar o valor medido;
   ou (b) remover a frase de tempo de `resultado.md` e a clausula derivada em
   `research/tarefas/T-064/tarefa.md`. Diga qual escolheu e por que. Nao deixe meia correcao.
2. Em `etapa_digests()`, extraia e normalize o bloco `val_p` do proprio `__file__`, compare
   seu digest com o do script 12 e aborte se diferirem. O valor esperado e
   `c57ae019a81ab0326bf8`. A entrega deve exibir o digest produzido.

Se escolher instrumentar, ha exatamente uma execucao autorizada de
`python outbox/verificacao-kummer.py`, apenas para obter o tempo real e o digest novo. Nenhuma
outra execucao cientifica esta autorizada. Os seis scripts congelados sao dependencias do
artefato existente, nao convite para pesquisa. A raiz autoritativa atual e `legacy/`; portanto
o localizador do artefato deve apontar para `bundle/arquivos/legacy/...` para essa unica
execucao, sem alterar o algoritmo.

Mostre no resultado o antes e depois da frase de tempo em `resultado.md`, o antes e depois da
clausula correspondente de `T-064/tarefa.md`, a escolha e o motivo, e o digest de `val_p`.
Mesmo na opcao de instrumentar, registre que `T-064` foi conferida e permaneceu coerente com
o novo numero. Nao altere a tese, os 60.903 pares, as 0 divergencias, a severidade ou o estado
de `RC-T-062`.

## Arquivos

| entidade | caminho | sha256 | finalidade |
|---|---|---|---|
| RC-T-062 | research/revisoes/RC-T-062-o-acordo-de-60-903-pares-reproduz-e-sobrevive-ao-gate-de-tau.md | 914bfd493125b4562393110f8f5d2dc20c421c53899a814082f4deaee402e1db | prescricao autoritativa dos dois consertos e limites da rodada |
| T-064 | research/tarefas/T-064/tarefa.md | 9bb924f8f5540baf746a62d0595696f226b1487207189661cb7105bfeb859981 | alvo textual derivado da frase de tempo; editar somente se necessario para manter coerencia |
| LEG-EXP-12-KUMMER-SINGLE-CARRY | legacy/labs_archive/relacao_primo_quadrado_avancado/experiments/12_kummer_single_carry.py | 89aef4d7998652f2667e1297468b322dab2b1846f5b9fc0d4ecd87ac62479dc9 | fonte do bloco val_p e digest de referencia |
| LEG-EXP-13-KUMMER-GENERAL-CARRY | legacy/labs_archive/relacao_primo_quadrado_avancado/experiments/13_kummer_general_carry.py | ec3afd1923df7ba16b5900d930e8a5ab036b330cd964781f44393124ea2fdb07 | dependencia lida por etapa_digests do artefato existente |
| LEG-EXP-14-KUMMER-ROW-CARRY | legacy/labs_archive/relacao_primo_quadrado_avancado/experiments/14_kummer_row_carry.py | d758f6cd591a8045886a98b6c443c648c7a292c9643e8436e4652002266ca160 | dependencia lida por etapa_digests do artefato existente |
| LEG-EXP-15-KUMMER-VALUATION-SUM | legacy/labs_archive/relacao_primo_quadrado_avancado/experiments/15_kummer_valuation_sum.py | b0fc5509b301fdba4b3314ec80692e9e975356e3e54d12b925cb654f46a39307 | dependencia lida por etapa_digests do artefato existente |
| LEG-EXP-16-KUMMER-CUMULATIVE-VALUATION | legacy/labs_archive/relacao_primo_quadrado_avancado/experiments/16_kummer_cumulative_valuation.py | 65574255062677798446531f2b30747fa6a0bfc7eafe2ce340feb041866e6481 | dependencia lida por etapa_digests do artefato existente |
| LEG-EXP-17-KUMMER-ASYMPTOTIC-VALUATION | legacy/labs_archive/relacao_primo_quadrado_avancado/experiments/17_kummer_asymptotic_valuation.py | 3ffa442a03b92358495ed06f04ade87d2f4ee7e6e2da03e7c26901aad1831a4f | dependencia lida por etapa_digests do artefato existente |

## Exclusoes

| caminho | motivo |
|---|---|

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
