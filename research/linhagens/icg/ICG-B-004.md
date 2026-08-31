---
id: ICG-B-004
tipo_documento: investigacao.pre_registro
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-14
atualizado_em: 2026-08-14
---

> **Documento migrado — fase `preparada`.** O legado continua autoritativo até a fase
> `migrada`. O corpo abaixo é o original **verbatim**: nada foi reescrito ou
> reclassificado. Nenhum campo epistemológico foi atribuído — a preparação transcreve,
> não atribui (`research/governanca/protocolos/migracao-entidade.md`).
>
> - **origem legada:** `obsidian/labs/informacao_crivo_gaps/pesquisa/lab/briefings/B-004-e7-primos-versus-p2.md`
> - **digest da origem:** `12b333c6bc6da6e8…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `hipotese_experimental`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: b004_e7_prime_vs_p2.js

---
# B-004. E7 — discriminação OOS entre primos e P2 `y`-rough

Emitido em: 2026-08-02
Executor: Sonnet
Entregável: `N-004-e7-primos-versus-p2.md` em `pesquisa/lab/notas/`

## Declaração de consulta ao brain

Consultados: `STATE.md`, `REGISTRY.md`, `RETRACTIONS.md`, `LOG_PESQUISA.md` do
ICG e `_governanca/LICOES-TRANSFERIVEIS.md`. IDs relevantes: `C-050`, `C-051`,
`C-109`; retratações relevantes: `R-05`, `R-06`, `R-07`. Não há claim do
`REGISTRY` para o resultado experimental `mask8/C50-C61`.

## Correção semântica anterior ao teste

A versão antiga de E7 comparava `I(mask8; primo)` com `I(mask8; P2)`. Quando os
rótulos são complementares, essas duas informações mútuas são idênticas por
definição. Essa formulação está descartada sem experimento.

O alvo não tautológico é um único rótulo binário `Y = primo versus P2` e o ganho
de log-loss fora da amostra ao acrescentar o arranjo dos bits de `mask8`.

## Hipótese testável

Depois de controlar posição, `spoke` e `dead_count`, o arranjo fino de `mask8`
não fornece ganho preditivo operacional relevante para separar primos de
semiprimos cujos dois fatores são maiores que `y`.

## Predição

Na configuração primária `y=11691`, `N∈[700M,1B)`, esperamos que

`Δ = L(position+spoke+dead_count) - L(position+spoke+mask8)`

fique dentro do range de 20 shuffles estratificados ou abaixo de `0,001`
bit/candidato, nos horizontes de treino 5 e 10.

## Critérios pré-registrados

- **Anomalia positiva R1:** em 20 bins de posição, `Δ>=0,001` bit/candidato,
  `Δ` acima do máximo dos 20 nulos nos horizontes 5 e 10, mesmo sinal nas 10
  janelas de teste, e sinal positivo nas cinco resoluções de bins.
- **Apoio exploratório à suficiência do baseline/barreira:** `|Δ_excesso|<0,001`
  e valor real dentro do range nulo nos dois horizontes, em todas as resoluções.
- **Artefato:** sinal cresce sem saturar com bins (cinco aumentos consecutivos e
  razão extremo/início >1,5) ou colapsa/muda de sinal fora de 20 bins.
- **Inconclusivo:** qualquer outro resultado.
- **Máximo de tentativas:** 2; segunda somente para bug revelado por ground truth
  ou invariantes, sem mudar faixa, `y`, limiar ou modelos.

Vencer 20 nulos não autoriza p99 nem promoção; a resolução empírica é apenas
exploratória. Resultado positivo permanece R1 até confirmação com 9.999
permutações, outra escala e outro holdout.

## Faixa e população

- intervalo `[700_000_000, 1_000_000_000)`;
- 30 janelas consecutivas de 10M;
- teste nas janelas relativas `20..29`, treino nas 5/10 anteriores;
- `y=11691` fixo, não recalculado por `alpha`;
- candidatos `n=30t+r` com bit próprio de `mask8(t)` igual a zero;
- `Y=1` se primo; `Y=0` se composto.

O programa deve provar e verificar `maxN < p_next(y)^3`. Sob essa condição, todo
composto `y`-rough no intervalo é exatamente `P2=qr`, contando `q=r`, com ambos
os fatores maiores que `y`. Validar amostra por fatoração direta.

## Features e modelos

Para cada resolução `b∈{5,10,20,50,100}` de posição dentro da janela:

1. `B0 = position_bin + spoke`;
2. `Bd = position_bin + spoke + dead_count`;
3. `Bm = position_bin + spoke + mask8`.

Usar contagens categóricas e a suavização original `lambda=20`; nenhuma
regressão, ajuste de `y` ou seleção de feature. Métrica primária: `L(Bd)-L(Bm)`.
Também reportar `L(B0)-L(Bd)`, prevalência natural, estados não vistos e fold a
fold. Não balancear as classes no resultado primário.

## Controles obrigatórios

1. **Shuffle:** 20 seeds. Embaralhar o rótulo dentro de
   `(window,position_bin,spoke,dead_count)`, preservando a distribuição de masks,
   prevalência, posição e massa local. Reportar média ± desvio, mínimo e máximo.
2. **Sensibilidade a bins:** repetir em `5,10,20,50,100` bins. Não aplicar jitter
   ao byte categórico; ele não tem geometria ordinal e os dois controles acima
   satisfazem o §27.

Split deve ocorrer por janelas/turnos, nunca por linhas. Todos os oito spokes de
um turno permanecem no mesmo bloco.

## Ground truth e invariantes

Antes de resultados:

- verificar `pi(10^6)`, `pi(10^7)`, `pi(10^8)`, `pi(10^9)`;
- comparar `mask8` segmentada com `C26.mark_q` em uma faixa pequena;
- confirmar bit próprio zero para 100% da população;
- verificar a rotulagem P2 por fatoração direta de pelo menos 100 compostos por
  janela;
- incluir quadrados `q^2` e reportá-los separadamente;
- confirmar que nenhuma feature inclui fator, cofactor, tempo de fatoração ou
  primalidade.

## Implementação e orçamento

Runner descartável Node/stdlb:
`pesquisa/lab/scratch/b004_e7_prime_vs_p2.js`.

Processar por blocos de 10M com `Uint8Array`; salvar checkpoint por janela e por
resolução. Teto: 30 minutos, 2 GiB, uma thread. Saída bruta:
`pesquisa/relatorios/e7_prime_vs_p2_2026-08-02.json`.

## Red Team e limite de interpretação

Um positivo só permite concluir associação preditiva finita de uma função
comprimida dos resíduos com primo versus P2. Não permite alegar superação da
barreira de paridade, teste de primalidade novo, informação além do vetor
completo de resíduos, persistência assintótica ou relação com RH.

Procurar: concentração em fatores `(y,2y]`, quadrados, estados raros, bordas de
janela, dependência de bins, erro de segmentação e diferença de prevalência.

## Achado não previsto

Registrar qualquer anomalia fora das bifurcações sem mudar o veredito deste
ciclo.
