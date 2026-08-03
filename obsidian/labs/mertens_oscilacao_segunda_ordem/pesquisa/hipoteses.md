# Hipoteses de trabalho

## Hipoteses-base

Estas hipoteses sao o ponto de partida do laboratorio. Algumas sao identidades
exatas e outras sao conjecturas empiricas para investigar.

### H0. Recorrencia exata da sequencia

Definindo `R(p) = 1 - total_inf(p)`, temos

`R(p_k) = R(p_{k-1}) * (1 - 1 / p_k)`.

Status: confirmada por construcao.
Uso: serve como teste de consistencia numerica para todo experimento futuro.

### H1. Escala principal de Mertens

`R(p) * ln(p)` converge para `e^-gamma`.

Status: plausivel e sustentada por teoria classica; manter como baseline.
Uso: medir velocidade de convergencia e tamanho das oscilacoes.

### H2. Escala do incremento

`inf(p) * p * ln(p)` converge para `e^-gamma`.

Justificativa: como `inf(p) = R(p^-) / p`, a mesma constante de primeira ordem
deve reaparecer.

Status: plausivel; precisa de medicao sistematica em janelas crescentes.

### H3. Correcao de segunda ordem

O residual

`total_inf(p) - (1 - e^-gamma / ln(p))`

pode ser melhor explicado por um termo adicional do tipo

`c / ln(p)^2`.

Status: aberta quanto ao termo em si; a linha especifica "o expoente do residual
absoluto e 3 (`c3/ln^3`), nao 2 (`c2/ln^2`)" foi ENCERRADA em 2026-07-20 sem
promocao. Duas propostas (P-001, P-002) foram formalizadas e ambas DEVOLVIDAS na
revisao adversarial (T-002, T-003) antes de qualquer execucao, esgotando as 2
tentativas do Artigo 6.3; a ideia esta arquivada em definitivo. Motivo tecnico
recorrente: na faixa limpa disponivel (10^6..10^7, teto do orcamento padrao) a
alavanca de `ln(p)` e pequena demais (fator ~1.17) para discriminar expoente 3
de 2 fora da amostra. Alem disso, pela literatura (Rosser-Schoenfeld/Dusart, ver
L-001 em `direcoes.md`), o expoente 3+ do residual absoluto ja e CONHECIDO — logo
mesmo uma confirmacao seria "validacao numerica da literatura" (Artigo 5), nao
descoberta. N-001 mediu, na faixa contaminada 10^2..10^6, que `c/ln^2 + d/ln^3`
ajusta melhor que `c/ln^2` sozinho, mas os coeficientes nao estabilizam (serie
assintotica truncada cedo). Reabrir esta linha exigiria decisao do usuario sobre
`orcamento.md` (teto > 10^7) — ver "Pendencias/notas ao usuario" em `estado.md`.
Teste (historico): ajustar `c` em janelas sucessivas e observar estabilidade.

### H4. Influencia das lacunas entre primos

As lacunas locais entre primos influenciam mais a oscilacao de segunda ordem do
que a tendencia principal.

Status: **ABERTA** — e assim permanece apos a primeira confirmacao do
laboratorio (P-004, veredito REFUTADO em 2026-07-26).

Historico da tentativa (2026-07-25/26): a exploracao B-002/N-002 mediu, em faixa
contaminada, que a oscilacao `O(p) = restante(p)*ln(p) - e^-gamma` e carregada
pelo erro de contagem `E* = (pi(p)-li(p))*ln(p)/sqrt(p)` (R^2 ~0.98) e nao por
lacunas locais (R^2 ~0.00). A proposta P-004 pre-registrou esse contraste e a
confirmacao rodou na faixa limpa `10^6..10^7`. Resultado:

- as regras de R^2 passaram FORA DA AMOSTRA na faixa limpa
  (`r2CandidatoT1/T2 = 0.965/0.967` contra `r2LacunaT1/T2 = 0.00044/0.00015`);
- **mas** a vantagem preditiva do candidato nao sobreviveu a distribuicao nula
  (Artigo 3.2): percentil 65.3 contra nulas de Cramer e 45.9 contra nulas de
  paridade, ambos muito abaixo do p99 exigido. Ou seja, sequencias
  pseudo-primas de mesma densidade produzem a mesma vantagem — o efeito **nao e
  especifico dos primos**, e sim consequencia de uma quase-identidade analitica
  que liga `O` a funcao de contagem em qualquer sequencia;
- veredito **REFUTADO** (Artigo 2.2, inapelavel).

Consequencia para H4: a hipotese NAO pode ser declarada refutada — o que foi
refutado e a proposta P-004, nao H4. Tambem NAO pode ser declarada sustentada.
Ela volta ao estado aberto, agora com uma informacao util: o preditor rival mais
obvio (erro de contagem) tambem nao serve como mecanismo especifico, porque nao
passa no teste contra as nulas. Qualquer retomada de H4 precisa de uma
estatistica que **discrimine primos de sequencias aleatorias de mesma
densidade** — foi exatamente isso que faltou aqui.

Sob o Artigo 6.3, as 2 tentativas da linha "erro de contagem carrega a
oscilacao" estao esgotadas (P-003 devolvida, P-004 refutada) e essa linha
especifica esta arquivada em definitivo. O teste antigo abaixo permanece
registrado apenas como historico.

Teste (historico): correlacionar `gap / ln(p)` com o residual normalizado.

## Regra de promocao de um achado

Uma observacao so deve ser tratada como avancos quando:

1. aparecer de forma estavel em varias janelas;
2. resistir a mudancas de limite;
3. puder ser descrita por formula clara ou criterio objetivo;
4. estiver documentada com script reproduzivel.
