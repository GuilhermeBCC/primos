---
id: RC-T-267
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-267
ator: critico-T267-s1
severidade: menor
estado: resolvida
origem: revisao critica de T-267
criado_em: 2026-10-14T19:45:36-03:00
atualizado_em: 2026-10-26T12:23:36-03:00
---

# RC-T-267 — T-267 sobrevive a refutacao: criterio de morte dispara como escrito; poder de R e consequencia analitica de V<=1,857; ressalvas de escopo

## Contrato e execução

Prometido (`tarefa.md`): com o driver de T-264, medir a fração de réplicas (M=2000) em que R = S1_final/sqrt(Σa_p²) cai fora de [p2,5; p97,5] de R em U_0, em K1/K2; morte: a leitura "uma estatística de nível enxerga a cadeia que θ não enxerga" é abandonada se, em K1 ρ=0,30 a 10^8, a fração for < 0,20. Medido: 261 de 2000 = 0,1305 (Wilson 0,1164 a 0,1460). Lacuna entre contrato e medição: nenhuma na medição; o limite superior de Wilson fica abaixo de 0,20, então não é caso de `inconclusivo`. O disparo vale como escrito, na célula do critério.

Conferido por mim (motor: node + `sha256sum`; denominador: 5 arquivos `out_poder_1..5.txt`, 17 famílias, 2000 linhas `R` por família K e 20000 em U_0, nenhuma descartada):

- `node codigo/stats-t267.js <stats_t264.txt do bundle> out_poder_1..5.txt` regenera `tabelas/stats_t267.txt` byte a byte (`diff` vazio, exit 0). Linha `CRITERIO DE MORTE` idêntica.
- Contagem independente, com código meu (não o `stats-t267.js`), sobre as linhas `R K1_0.300000`: limiares de U_0 sementes 1..2000, tipo 7 = [-1,91997 ; 1,98083]; fora = 261.
- sha256 (LF) de `preregistro.txt` (37b775fd...), `nulo-t267.cpp`, `gera-copias-t267.js`, `roda-t267.sh`, `stats-t267.js` iguais ao `congelamento.txt`.
- Âncora git do pré-registro (ponto 2): `preregistro.txt` e `congelamento.txt` entram juntos no commit `eda38411` (2026-10-14 19:24:45 -03), com o hash acima; nenhum `out_poder_*` existe em git antes de `bd001383` (19:42:10 -03; mtime das saídas 19:39). O código entrou antes, em `fbe1d41d` (19:22:56 -03), 1 min 49 s antes do texto do pré-registro: código antes do texto, como `resultado.md` §1 declara; o texto (hipótese, predição, limiar, controles) precede dado e saídas. A âncora é de autocommit (granularidade de minutos); a ordem fina compilação × congelamento repousa em mtime e é autodeclarável. Aceito.

**Checagem teórica (ponto 1; é checagem, não prova).** Em K1, bit = anterior com prob. ρ, logo corr de sinais = ρ^k e Var(S1)/Σa² = (Σ_ij a_i a_j ρ^|i-j|)/Σa², que é ≤ (1+ρ)/(1-ρ) = 1,857 em ρ=0,30 (limite de norma de Toeplitz; igualdade só com pesos iguais). Com a_p de CM (θ uniforme), E|a|²/E a² = 8/π² = 0,8106 e V ≈ 1 + 0,8106·0,857 = 1,695; o driver devolve V_teo = 1,69481670445 (`TEO K1_0.300000`). R soma ~2,9·10^6 termos, logo ~N(0,V). Poder bilateral de N(0,V) contra os limiares [-1,92 ; 1,98] de N(0,1) (cálculo meu com Φ): V=1,6948 → 0,1342; V=1,857 (teto) → 0,1525; V=1,9 → 0,1572. Medido 0,1305: bate com 0,1342 (diferença 0,0037, ~0,5 SE com M=2000). Consequência: qualquer estatística de uma única soma ponderada em K1 ρ=0,30 tem poder ≤ 0,153 < 0,20; o critério dispara por álgebra. A variância amostral de R que recomputei (1,639) fica a 3,3% de V_teo.

## Achados

1. **menor — o critério de 0,20 não podia ser atingido por R em K1 ρ=0,30, e a entrega não diz isso.** Teto teórico do poder 0,153 (V ≤ 1,857). O disparo é correto e a aposta contra está registrada (§0, §6), mas a leitura estava condenada nessa célula antes de qualquer réplica; a corrida confirma aritmética. Não anula nada (o relato diz "abandonada na célula do critério"). Menor conserto: acrescentar a `resultado.md` §4 a linha do teto (V ≤ 1,857 ⇒ poder ≤ 0,153); sem reinterpretar o critério.
2. **menor — "R enxerga mais que θ de K1 ρ = 0,10 em diante" excede o medido.** Em K1 ρ=0,10: R 0,0670 [0,0569 ; 0,0788] contra θ 0,0590; diferença ≈0,008 (~1 SE), IC de R contém o valor de θ. O texto diz que não há teste de diferença, mas o corte "de 0,10 em diante" não tem suporte; o suporte é ρ ≥ 0,30 em K1 e K2 (0,1305 contra 0,0535; 0,0875 contra 0,0615). Menor conserto: "de ρ = 0,30 em diante, com ρ ≤ 0,10 dentro do ruído de M=2000".
3. **menor — a sentença causal de §7.4 está escrita como fato.** "O poder baixo é consequência de testar uma única variável gaussiana ... não de v2 nem do gerador" é juízo (no §8 está marcada, aqui não). A coluna Gauss (diferença máxima 0,0116) e G4/G7 a apoiam, mas "não de v2" é hipótese: V depende de E|a|²/E a² dos a_p de v2. Menor conserto: marcar [juízo] e dizer "dado V, o poder de R é o gaussiano".
4. **observação — lease (ponto 3): conformidade, não mérito.** A lease de `executando` (4 h) venceu em 21:37:54Z durante a interrupção; `lease.js acquire` readquiriu em 22:23:01Z, antes do congelamento (22:23:54Z) e da corrida. Nada medido depende disso; mesmo precedente de RC-T-265 achado 6. Deixo ao integrador.
5. **observação — var(soma)/W < 1 em K1 (ponto 5) não é defeito do gerador.** Recomputei (código meu, colunas `ts` das linhas `R`, sementes 1..2000): var(soma de sinais)/n em **U_0** é 0,9577 nas mesmas 2000 sementes (o 1,0168 do §7 é o de 20000), e a correlação amostral entre as somas de U_0 e de K1 ρ=0,05 nas mesmas sementes é 0,948. A razão < 1 é a flutuação da amostra de sementes 1..2000 transportada pelos números aleatórios comuns. O gerador está limpo por G4 (|z| ≤ 1,97; pares iguais 0,6499974 contra 0,6500001 em ρ=0,30) e por var(R)/V_teo entre 0,95 e 1,04. A hipótese de §7.1 estava certa e pode ganhar esta medição.

Nenhum achado bloqueante. As afirmações de ausência do relato são sobre arquivos do bundle (perguntas 9/10 do papel): conferi `bundle/prova-contexto.md` (exclusões) e nenhuma fonte excluída mediria o mesmo por outro caminho; a variância teórica recomputei acima.

## Explicação rival

A mais barata: o poder baixo de R é propriedade de gaussiana com V ≤ 1,857, não dos dados. A entrega diz isso (coluna Gauss, §7.4) e a medição concorda. Segunda: bug no simulador de cadeia; excluída por G4, G5 (9 de 9 famílias reproduzem T-264 em 7 algarismos) e G7. Terceira: limiares ruidosos de U_0 com 2000 réplicas; os secundários (20000 réplicas) dão 0,1280 e o teórico ±1,959964 dá 0,1290, nenhum chega a 0,20.

## O que não caiu

Regeneração de `stats_t267.txt` (diff vazio); contagem 261 de 2000 por código independente; disparo do critério como escrito (0,1305 < 0,20, Wilson inteiro abaixo); hashes de congelamento e âncora git do pré-registro antes de qualquer saída; V_teo = 1,6948 contra a teoria; ordem K2 < K1 nas células comuns; ausência de claim promovido e rótulo R2.

**Proposta 1 (estatística Q de variância de incrementos em blocos): recusada** (`propor.js confirmar --aceitar nenhuma`). Motivo: o critério (< 0,50 em K1 ρ=0,30, B entre 10^3 e 10^4) não pode disparar. Sob a cadeia, E[Q]/Σa² ≈ V = 1,69 (blocos muito mais longos que o comprimento de correlação), contra desvio relativo sqrt(2/B) = 4,5% (B=10^3) ou 1,4% (B=10^4) sob U: deslocamento de ~15 a ~50 desvios. Checagem minha, não prova (simulação de K1 ρ=0,30, pesos 2|cos θ|·sqrt(3000) com θ uniforme, 2 880 514 termos, 100 réplicas de K1 e 200 de U, limiares p2,5/p97,5 de U): B=1000: U em [0,922 ; 1,086], E[Q]=1,697, poder 1,00; B=10000: U em [0,971 ; 1,034], E[Q]=1,690, poder 1,00. Mesmo defeito de RC-T-265 achado 7: a morte praticamente não pode disparar. Além disso "B entre 10^3 e 10^4" não fixa o B de decisão. É desta pesquisa e nasce do resultado, mas o critério precisa poder falhar e ser fixado antes do dado; não proponho a substituta.

## Oportunidades

Nenhuma nova. Regra de dimensionamento que sai do resultado: o poder de qualquer estatística de nível sob cadeia simétrica é função só de V e dos limiares.
