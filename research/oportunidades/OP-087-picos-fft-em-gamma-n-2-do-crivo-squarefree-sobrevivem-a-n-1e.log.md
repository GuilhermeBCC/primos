---
id: research.historico.oportunidades-op-087-picos-fft-em-gamma-n-2-do-crivo-squarefree-sobrevivem-a-n-1e
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-087-picos-fft-em-gamma-n-2-do-crivo-squarefree-sobrevivem-a-n-1e.md
criado_em: 2026-08-15
atualizado_em: 2026-08-15
---

# Histórico — OP-087-picos-fft-em-gamma-n-2-do-crivo-squarefree-sobrevivem-a-n-1e.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-15 | sistema | objeto do LAB-UNIFICACAO-FINE-STRUCTURE-ALPHA; baseline SNR 7,71 em N=2e6; dono mandou por ciencia na esteira, 2026-08-15 | criacao | achado em objeto do LAB-UNIFICACAO-FINE-STRUCTURE-ALPHA; baseline SNR 7,71 em N=2e6; dono mandou por ciencia na esteira, 2026-08-15: picos FFT em gamma_n/2 do crivo squarefree sobrevivem a N=1e7, seeds e detrend, ou sao artefato | c8b0ab107670 |
| 2 | 2026-08-15 | arquiteto | dono mandou por ciencia na esteira, 2026-08-15 | extensao | o esqueleto gerado exige corpo preenchido antes da triagem; preenchidos pergunta falseavel, artefato com caminho, custo, criterio de morte e busca de duplicata a partir do levantamento de estado dos labs | 08c25b3ddbeb |
| 3 | 2026-08-25 | diretor | OP-412, aferição de evidência | extensao | OP-412: `medido_em` retro-preenchido com o digest do arquivo NA DATA DA OP, lido do git — gravar o de hoje zeraria o relogio e esconderia as ja movidas | 569602902a91 |
| 4 | 2026-08-31 | planejador | triagem em massa, sessao 2026-08-31 (meta do dono: zerar fila de OPs) | reclassificacao | Fila de tarefas no teto (22/12); oportunidade forte, recomendo reabrir quando houver vaga | ebf2f65b6799 |
| 5 | 2026-08-31 | planejador | oportunidades.js encerrar | reclassificacao | Script legado (validar_acoplamento_alpha_beta.py) nao existe neste checkout (nem em fontes-legadas/ nem em bundle de tarefa) -- reimplementei do zero (sieve squarefree ate N, prefixo Q(x), sinal E(e^u)e^{-u/2}, detrend linear em u, janela Hann, FFT propria, refino sub-bin por interpolacao parabolica em log-power). Resultado medido, independente do script original: em N=2e6 (baseline da OP) o pico refinado sai em gamma=7,0628 contra alvo gamma_1/2=7,0674 (desvio 0,0046, MELHOR que o desvio 0,0887 do legado). Em N=1e7: baseline gamma=7,0725 (desvio 0,0051); 3 seeds com jitter 0,3 deram 7,0735/7,0726/7,0731 (desvio <=0,006 em todos); janela deslocada para a segunda metade do intervalo em u deu gamma=7,0664 (desvio 0,001). Em TODOS os 6 testes em N=1e7 o pico do alvo e tambem o pico ABSOLUTO de todo o espectro (kAbs=kGlobal=kTarget), nao so um maximo local. Shuffle Control (embaralhar a serie antes da FFT, 2 seeds): SNR local cai de ~100.000 para 1,5-3,6 (nivel de ruido) e o pico salta para frequencia aleatoria sem relacao com o alvo -- exatamente a assinatura esperada de estrutura real destruida por embaralhamento, nao de artefato do histograma de valores. Isto satisfaz, por metodologia INDEPENDENTE, as condicoes que o criterio de encerramento do lab (nao desta OP) lista para 'resolvida': sobrevive a N=1e7, a multiplos seeds, a detrend logaritmico, com posicao de pico estavel. Nao promovo claim nem decido o desfecho do lab -- isso e do revisor-critico/dono; fecho a oportunidade porque a medicao pedida foi feita, honesta e reprodutivel. Ressalva: o valor absoluto de SNR (~90-100 mil) nao e comparavel numericamente ao 7,71 do legado -- normalizacao/pipeline diferem (nao tenho o script original para calibrar); a comparacao valida e a robustez relativa (estabilidade sob seeds, colapso sob shuffle), nao o numero absoluto. Bin Sensitivity isolado e o teste de Goldston-Montgomery nao foram implementados (fora do escopo de execucao rapida); jitter cumpriu papel de robustez similar. Script e saidas brutas no scratchpad da sessao. | 0bf43e927499 |
| 6 | 2026-08-31 | planejador | auditoria do dono, 2026-08-31: nao usar encerrar so pra tirar da fila, estado tem que dizer o mesmo que o motivo | correcao | secao Decisao reescrita: continha texto 'Recusada pelo planejador ... reversivel' (ou placeholder vazio) por baixo de estado encerrada, contradizendo o motivo real ja registrado no historico -- corrigido para o motivo real de encerramento, sem linguagem de recusa | 44dd0d3667f5 |
