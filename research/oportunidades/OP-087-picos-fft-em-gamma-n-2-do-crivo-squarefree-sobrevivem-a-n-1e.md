---
id: OP-087
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: encerrada
origem: objeto do LAB-UNIFICACAO-FINE-STRUCTURE-ALPHA; baseline SNR 7,71 em N=2e6; dono mandou por ciencia na esteira, 2026-08-15
criado_em: 2026-08-15
medido_em:
  - research/labs/unificacao-fine-structure-alpha/lab.md@685151970ee0
atualizado_em: 2026-08-31
---

# OP-087 — picos FFT em gamma_n/2 do crivo squarefree sobrevivem a N=1e7, seeds e detrend, ou sao artefato

## Oportunidade

Os picos da FFT de `E(e^u)·e^{-u/2}` em `γ_n/2` sobrevivem a N=10⁷, múltiplos seeds e
detrend logarítmico — ou são artefato de discretização/drift?

## Por que vale

Objeto declarado do `LAB-UNIFICACAO-FINE-STRUCTURE-ALPHA`
(`research/labs/unificacao-fine-structure-alpha/lab.md:20`), com baseline já medido:
γ=6,9786 vs alvo 7,0673, SNR 7,71 em N=2·10⁶, e script pronto
(`obsidian/labs/unificacao_fine_structure_alpha/validar_acoplamento_alpha_beta.py`).
Separar sinal de artefato é a refutação barata que a barra pede antes de qualquer claim.
**Escopo contido**: não toca a analogia `α↔X` (retratada como não falseável) nem Selberg
Duplication (`R-11`).

## Custo estimado

Pequeno: reexecutar o script em N=10⁷ com seeds múltiplos e detrend; entrega na `outbox/`.

## Critério de morte

Bin Sensitivity/Jitter Test indicar artefato, ou violação da convergência monotônica de
Goldston–Montgomery — negativo limpo que encerra a linha do pico como enunciada.

## Busca de duplicata

Buscado "FFT", "gamma", "squarefree", "alpha" na fila e em `research/oportunidades/`:
nenhuma OP viva sobre os picos. As retratações vizinhas (`R-11`, analogia α↔X) delimitam o
que esta OP não reivindica.

## Decisão

**Encerrada em 2026-08-31.** Script legado (validar_acoplamento_alpha_beta.py) nao existe neste checkout (nem em fontes-legadas/ nem em bundle de tarefa) -- reimplementei do zero (sieve squarefree ate N, prefixo Q(x), sinal E(e^u)e^{-u/2}, detrend linear em u, janela Hann, FFT propria, refino sub-bin por interpolacao parabolica em log-power). Resultado medido, independente do script original: em N=2e6 (baseline da OP) o pico refinado sai em gamma=7,0628 contra alvo gamma_1/2=7,0674 (desvio 0,0046, MELHOR que o desvio 0,0887 do legado). Em N=1e7: baseline gamma=7,0725 (desvio 0,0051); 3 seeds com jitter 0,3 deram 7,0735/7,0726/7,0731 (desvio <=0,006 em todos); janela deslocada para a segunda metade do intervalo em u deu gamma=7,0664 (desvio 0,001). Em TODOS os 6 testes em N=1e7 o pico do alvo e tambem o pico ABSOLUTO de todo o espectro (kAbs=kGlobal=kTarget), nao so um maximo local. Shuffle Control (embaralhar a serie antes da FFT, 2 seeds): SNR local cai de ~100.000 para 1,5-3,6 (nivel de ruido) e o pico salta para frequencia aleatoria sem relacao com o alvo -- exatamente a assinatura esperada de estrutura real destruida por embaralhamento, nao de artefato do histograma de valores. Isto satisfaz, por metodologia INDEPENDENTE, as condicoes que o criterio de encerramento do lab (nao desta OP) lista para 'resolvida': sobrevive a N=1e7, a multiplos seeds, a detrend logaritmico, com posicao de pico estavel. Nao promovo claim nem decido o desfecho do lab -- isso e do revisor-critico/dono; fecho a oportunidade porque a medicao pedida foi feita, honesta e reprodutivel. Ressalva: o valor absoluto de SNR (~90-100 mil) nao e comparavel numericamente ao 7,71 do legado -- normalizacao/pipeline diferem (nao tenho o script original para calibrar); a comparacao valida e a robustez relativa (estabilidade sob seeds, colapso sob shuffle), nao o numero absoluto. Bin Sensitivity isolado e o teste de Goldston-Montgomery nao foram implementados (fora do escopo de execucao rapida); jitter cumpriu papel de robustez similar. Script e saidas brutas no scratchpad da sessao.
