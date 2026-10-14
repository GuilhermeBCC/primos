---
id: RC-T-264
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-264
ator: critico-T264-s1
severidade: maior
estado: resolvida
origem: revisao critica avulsa
criado_em: 2026-10-14T14:28:44-03:00
atualizado_em: 2026-10-14T14:33:00-03:00
---

# RC-T-264 — T-264 sobrevive com escopo reduzido: K1 rho=0,60 e erro por G3, e a generalizacao de cegueira do secao 8 nao foi medida

## Contrato e execução

Prometido (`tarefa.md`): f mínimo para 80% de detecção de theta_psiE a 10^8 sob viés concentrado em p > 10^7 (M ≥ 1000), morte se f_min > 0,05; e poder contra cadeia de Markov simétrica (rho 0,01; 0,05; 0,10). Medido: f_min = 0,01 (frações 0,7015 em f=0,005 e 0,9425 em f=0,01; Wilson inferior de f=0,01 = 0,9314); critério de morte não dispara; K1/K2 detectam entre 4,6% e 7,05% em toda a grade. Lacuna: entre contrato e medição, nenhuma; as lacunas estão no escopo da leitura (achados 1 e 2).

Conferido por mim (motor: node v26.7.0; denominador: 5 arquivos `out_poder_1..5.txt`, 20 famílias × M=2000):

- `node codigo/stats-t264.js ../../T-256/outbox/tabelas/stats_t256.txt tabelas/out_poder_{1..5}.txt` reproduz `stats_t264.txt`: `diff` (após `tr -d '\r'`) vazio.
- sha256 (LF) de `preregistro.txt`, `nulo-t264.cpp`, `gera-copias-t264.js`, `roda-t264.sh`, `stats-t264.js` recomputados: os cinco iguais a `congelamento.txt`. A data do congelamento é autodeclarada; não vi âncora externa, e não altera o mérito porque as predições P1–P3 não dependem dela para o f_min.
- Ponto (1): G6 em `stats_t264.txt` (linhas `G6 C_*`): 0 de 2000 réplicas diferentes de U_0 a 10^7 nas 9 famílias C; logo 0,0500 a 10^7 é identidade por construção, não resultado. Ok.
- Ponto (4): tabela §4 e máximo 0,0705 (K2, S1, 10^8, rho=0,30, 141/2000) conferidos nos blocos `PODER C` / `PODER K2`.

## Achados

1. **maior — G3 de `K1_0.600000` falhou pelo critério pré-registrado, e as linhas K1 rho=0,60 devem ser `erro`, não `passou` com ressalva.** `preregistro.txt` linha 35 diz que controles que falham levam ao estado `erro`, e a linha 38 fixa G3 como |z| < 4; medido z = 4,151 (`stats_t264.txt`, linha `G3 K1_0.600000`). A reinterpretação do SE por correlação (z corrigido ≈ 2,08) é posterior ao resultado e o próprio `resultado.md` §3 a marca como leitura; o papel (§10) proíbe reinterpretar critério depois de ver o resultado. Efeito sobre a conclusão (b): a linha K1 rho=0,60 sai do suporte (era 0,0590 em psi_E 10^8 e máximo 0,067 de K1); o máximo 0,0705 vem de K2 rho=0,30, que passa em G3 (|z| ≤ 2,061), e K1 rho ≤ 0,30 passa. Portanto (b) sobrevive, mas como "até rho=0,30 em K1 e rho=0,60 em K2", e o "até rho=0,60" da manchete e de §5 não vale para K1. A fração de K1 0,60 pode ficar publicada como informação rotulada `erro`. Menor conserto: no título, §0, §3 e §5, escopar (b) assim e rotular K1 rho=0,60 como `erro` (G3 pré-registrado), mantendo a nota de que a correção por cadeia sugere artefato do SE.
2. **maior — a frase "o expoente log-log é cego à mudança de variância" está corretamente marcada como juízo em §5, mas §8 a promove a "o resultado K mostra" e a estende a theta_lin, aos theta de `m2_ec_fast` e ao nulo de mu.** Não há medição disso: não foi medida a variância das somas nem a razão de variâncias sob K (só o fator teórico (1+rho)/(1−rho)), e nada foi rodado sobre os outros theta. O mecanismo é plausível (cadeia simétrica com P(+)=1/2 marginal, confirmada em G3, reescala S em todas as escalas e a inclinação log-log mede forma), mas isto torna a cegueira de K quase esperada de antemão (P3 já a previa): K é uma alternativa fraca para o theta, e "o critério é praticamente cego à dependência entre primos vizinhos" só vale para dependência estacionária de curto alcance e sinal simétrico, como o §8 admite no último período. Menor conserto: em §8, trocar "mostra" por "sugere [juízo]" e retirar ou marcar como hipótese a extensão a theta_lin / `m2_ec_fast` / mu; manter §5 como está.
3. **menor — comparação C × uniforme e explicação do degrau.** §4 atribui a diferença de poder entre C e o viés uniforme a "o viés agir só nos ~9 snapshots acima de 10^7"; isso não foi medido (e §7.3 admite que f=0,001 tem C < uniforme dentro do ruído). Menor conserto: marcar como juízo.

Nenhum bloqueante. Perguntas 9 e 10: as afirmações de ausência (K "não enxerga") são sobre o próprio artefato medido, com denominador (20×2000), e não sobre fonte externa; as exclusões em `bundle/prova-contexto.md` não incluem fonte que mediria a mesma coisa por outro caminho (a estatística de nível é a proposta 1, e vira tarefa, não bloqueio). Linguagem: "teria detectado" é usada consistentemente, "não é exclusão" presente; sem "trivial/óbvio".

## Explicação rival

Para (a): "f_min do degrau ≈ f_min do uniforme" porque 96,37% do peso de |a_p| está acima de 10^7 (0,9637, razão citada em §4): o degrau quase coincide com o uniforme; é a explicação barata, e a entrega a dá. Não há rival que derrube f_min = 0,01 (G2, G5 e G6 passam, sementes comuns). Para (b): rival mais barata é que a cadeia só reescala a variância e theta é invariante à escala (juízo, achado 2); ela é compatível com o resultado e não o enfraquece, mas o torna pouco informativo sobre dependência em geral, e a entrega já diz que não é evidência de ausência em a_p. Segunda rival: a pequena elevação de 4,6–7% sobre 5% é ruído com números aleatórios comuns (a entrega diz não ter medido; intervalos de Wilson incluem 0,05 em quase todas as células, exceto K2 S1 rho=0,30 cujo limite inferior é 0,0601).

## O que não caiu

O critério de morte (f_min = 0,01 ≤ 0,05), com Wilson inferior em f=0,01 de 0,9314 e M=2000; a identidade a 10^7 (G6); a reprodução do nulo de T-256 (G5, 6 células) e do controle positivo (G2); a reprodução integral de `stats-t264.js` e dos sha256; o teto "no máximo 7,05%" sobre as 12 células × rho; a linguagem de poder ("teria detectado") em vez de exclusão.

## Oportunidades

- Proposta 1 do executor (estatística de nível contra K1/K2): confirmar. Tem critério de morte, nasce do resultado (achado 2 e §5) e é da mesma pesquisa; é a medição que decide se a cegueira é do theta ou do alternativo.
- Proposta 2 (gancho pessoal `~/.claude/hooks/primos/numeros-sem-fonte.js`): recusar. O gancho é configuração pessoal do dono, fora do repositório; não cabe OP aqui.
