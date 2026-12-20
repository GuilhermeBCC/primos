---
id: RES-T-297
tipo_documento: operacao.entrega
estado_documental: rascunho
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-297
ator: sub-orq1210-i
criado_em: 2026-12-10
atualizado_em: 2026-12-10
---

# RES-T-297 — decomposição S_sq e S_sf em C(n,k) e multinomiais com k fixo

**Estado de execução: `falhou` para a hipótese H_sq da tarefa nos casos k ≥ 3 e `passou` nos cinco binomiais (k = 2). O critério de morte da tarefa, à letra do pré-registro, NÃO disparou; mas a leitura pelo espírito dispara em quatro casos (§3). A decisão é do `revisor-critico`. Rigor: R1.** `passou`/`falhou` descrevem só o critério pré-registrado; nada aqui é hipótese provada nem claim.

## 1. Veredito

1. **Binomiais (θ = 1/2, 2/5, 3/7, 1/3, 1/10):** `S_sq/√N` fica a 0,38 %–0,45 % de `−ζ(1/2)(√θ+√(1−θ)−1)` em N ≈ 1,2e14 e o erro cai nas cinco escalas (inclinação log-log de −0,15 a −0,19). `S_sf/√N` mede 0,49974 a 0,50000 em N ≈ 1e14 (desvio padrão entre amostras 0,00044 a 0,00070), erro ≤ 0,052 % contra 1/2.
2. **k ≥ 3 (central k = 3, 4, 6 e 1:2:4):** `S_sf/√N` **converge para 1/2, não para (k−1)/2** (medido 0,49346 a 0,49996 em N ≈ 1e14), e por isso `S_sq/√N` fica a **47,8 %, 68,9 %, 94,9 % e 51,6 %** de `−ζ(1/2)(Σ√θ_j−1)`, estável entre as escalas (inclinação ≈ −0,003 a −0,001). A leitura "S_sf → (k−1)/2" da tarefa está **refutada** nesses quatro casos, e H_sq com ela. A soma `S_smooth = S_sq + S_sf` segue o limite de C-113 (erro ≤ 0,333 % em N ≥ 1e13, em todos os nove casos), então a decomposição é que muda, não o limite total.
3. **Hipótese derivada H_fase** (pré-registrada, heurística minha: `S_sf → P_sf`, a probabilidade de paridade ímpar da parcela i = 1 com fase uniforme): acerta k = 2, 4, 6 e 1:2:4 (erros de `S_sf` contra `P_sf` ≤ 0,161 % nos binomiais e ≤ 0,140 % nos três multinomiais, `S_sq` contra `C_inf − P_sf` ≤ 0,49 % em N ≥ 1e13) e **falha em central k = 3** (`P_sf = 1/3`, medido 0,4935, erro 48 %; `S_sq` a 8,9 % de `C_inf − P_sf`).
4. **Explicação post hoc do k = 3** (§5, `fase-com-i2.js`, escrita depois de ver o dado, não é teste): incluir a parcela i = 2 (`g(w²)`, w = √N/p) na paridade dá `F = 0,49362` para k = 3 e 1/2 para os outros oito casos; medido 0,49346 em N ≈ 1,2e14.
5. **O controle nulo** (fase da parcela i = 1 sorteada por primo) reproduz `S_sf/√N` e `S_sq/√N` em todos os casos dentro do ruído (§4): o 1/2 e o valor de `S_sq` vêm da equidistribuição da fase, não de estrutura aritmética fina do `N` real. **Não** é independente de H1 de C-113 (é a mesma hipótese de fase uniforme, executada).

## 2. Pré-registro (no cabeçalho de `codigo/decomposicao-sq-sf.js`, escrito antes de rodar)

Hipóteses H_sq e H_sf da tarefa; H_fase (`S_sf → P_sf`, `S_sq → C_inf − P_sf`); sucesso por caso em N ≥ 1e13: erro < 3 % e inclinação log-log do erro < 0; morte (letra de `tarefa.md`): N ≥ 1e13, `S_sq` a mais de 3 % de H_sq **com erro não decrescente em log-log** (implementado como inclinação ≥ 0 no ajuste de mínimos quadrados de ln|erro| contra ln N, cinco escalas), ou `S_sf` não convergir (desvio padrão não cai da penúltima à última escala, ou deriva da média > 1 %). Predição registrada: k = 2 passa; k ≥ 3 contraria H_sf literal e segue H_fase. **A predição acertou a primeira metade e errou no k = 3** (H_fase), o que se reporta.

Dados: 9 casos, escalas N₀ = 1e10, 1e11, 1e12, 1e13, 1e14 (N sorteado em [N₀, 1,5 N₀) e em múltiplo de m), 20 amostras por escala, semente 297 (mulberry32), real e nulo. Comando: `node codigo/decomposicao-sq-sf.js` (saída em `tabelas/decomposicao-sq-sf.saida.txt`, 192,7 s de parede).

Ground truth no output: `π(10⁶) = 78498`, `π(10⁷) = 664579` OK; `ζ(2)` contra `π²/6` (dif 1,78e-15); `ζ(1/2)` calculada contra tabelado (dif 5,0e-14); Legendre contra carries de Kummer, n = 1..3000, 0 discordâncias (exercita só o caso binomial central; o nome do ancoramento é "contador de `v_p`", não "contador multinomial": a validação cobre `x₁ = x₂`, não `k ≥ 3`). Identidade `S_smooth = S_sq + S_sf`: erro relativo máximo 8,39e-14 sobre todas as amostras.

## 3. Medidas (N₀ = 1e14, N médio 1,2e14; valores de `S/√N`, média de 20)

| caso | S_sq | H_sq (tarefa) | erro % | S_sf | (k−1)/2 | erro % | C_inf − S_sf prev. por H_fase | erro de S_sq vs H_fase % |
|---|---|---|---|---|---|---|---|---|
| binom 1:1 | 0,60743 | 0,60490 | 0,418 | 0,49993 | 0,5 | −0,014 | 0,60490 | 0,418 |
| binom 2:3 | 0,59673 | 0,59444 | 0,386 | 0,49996 | 0,5 | −0,009 | 0,59444 | 0,386 |
| binom 3:4 | 0,60202 | 0,59960 | 0,404 | 0,49974 | 0,5 | −0,052 | 0,59960 | 0,404 |
| binom 1:2 | 0,57735 | 0,57516 | 0,382 | 0,50000 | 0,5 | 0,001 | 0,57516 | 0,382 |
| binom 1:9 | 0,38861 | 0,38686 | 0,452 | 0,49994 | 0,5 | −0,011 | 0,38686 | 0,452 |
| central k=3 | 1,58010 | 1,06905 | 47,804 | 0,49346 | 1,0 | −50,654 | 1,73572 | −8,966 |
| central k=4 | 2,46693 | 1,46035 | 68,927 | 0,49966 | 1,5 | −66,690 | 2,46035 | 0,267 |
| central k=6 | 4,12632 | 2,11677 | 94,935 | 0,49975 | 2,5 | −80,010 | 4,11677 | 0,232 |
| multin. 1:2:4 | 1,48020 | 0,97612 | 51,640 | 0,49996 | 1,0 | −50,004 | 1,47612 | 0,276 |

Fonte: `tabelas/decomposicao-sq-sf.saida.txt`, bloco REAL, linhas N₀ = 1e14; as demais escalas e o desvio padrão por escala estão lá. Erro % = `média/previsão − 1`, em percentagem (razão relativa). Erro de `S_smooth` contra `C_inf` (C-113): 0,191 %–0,223 % em N₀ = 1e14 e 0,264 %–0,333 % em 1e13, nos nove casos; decresce com N em todos.

**Aplicação do critério de morte.** (a) À letra do pré-registro (erro > 3 % **e** inclinação ≥ 0): `false` nos nove casos. As inclinações dos quatro casos k ≥ 3 são −0,003, −0,002, −0,001 e −0,003, isto é, negativas por ruído sobre um erro que **não decai** (k = 3: 49,28 % → 48,62 → 48,11 → 47,91 → 47,80 % de 1e10 a 1e14). (b) Pelo espírito do critério ("erro não decrescente"), o erro é um patamar e não decresce de forma que o leve abaixo de 3 %: **disparou em quatro casos**. O pré-registro dizia inclinação ≥ 0 e eu não o altero depois do resultado; declaro as duas leituras e deixo a transição terminal ao `revisor-critico`. A parte 2 do critério (`S_sf` não converge): `false` nos nove casos (deriva da média entre as duas últimas escalas ≤ 0,161 %; desvio padrão cai).

## 4. Controle nulo

Bloco NULO da mesma saída. `S_sf/√N` e `S_sq/√N` do nulo diferem dos valores reais em no máximo 0,156 % e 0,157 % nas escalas 1e13 e 1e14, nos nove casos (comando: comparação linha a linha dos blocos REAL e NULO), e reproduzem os patamares de k ≥ 3 (central k = 3: erro de `S_sq` contra H_sq 47,94 %, contra o real 47,91 %; resumo da saída). Leitura: o patamar de k ≥ 3 não é artefato de um `N` particular. Limite: o nulo só sorteia a fase da parcela i = 1 e conserva as parcelas i ≥ 2; ele testa H1 como fase uniforme, e não separa H1 do próprio programa que a assume.

## 5. Anomalias (reportadas antes de interpretar)

1. **Central k = 3 não segue P_sf = 1/3.** Esperado (H_fase, pré-registrada): `S_sf → 1/3`. Observado: 0,4935, estável e quase constante (0,4911, 0,4955, 0,4944, 0,4938, 0,4935). Por que é estranho: os outros oito casos acertam. Teste que distingue erro de fenômeno: `v_p` por Legendre contra Kummer é validado só para k = 2; para k = 3 o contador não tem controle independente neste relatório (lacuna). Mas `S_smooth` de k = 3 bate com C-113 em 0,22 %, o que torna erro do contador improvável (inferência, não prova).
2. **Explicação post hoc** (`codigo/fase-com-i2.js`, `tabelas/fase-com-i2.saida.txt`): para `p = √N/w`, `v_p = g(N/p) + g(w²) + …`, `g(w²)` não é desprezível porque a massa de `ln p` está perto de `√N` (w de ordem 1). Com fase uniforme e independente de `w`, `F = P1 + A1(1 − 2 P1)`; dá `F = 0,49362` (k = 3) e 0,50000 nos outros oito. Medido k = 3: 0,49346 em N₀ = 1e14. É consistência após ver o dado, não teste; um teste de verdade seria prever outro caso com `P1 ≠ 1/2` (k = 5, 7 centrais, ou 1:1:3) antes de medir, e **não foi feito**.
3. **`A1` = H_sq nos binomiais.** `A1 = ∫₁^∞ [g(w²) ímpar] w^{−2} dw` sai 0,60490, 0,59444, 0,59960, 0,57516 e 0,38686 nos cinco binomiais, igual a `H_sq` a cinco casas (`fase-com-i2.saida.txt` contra a coluna H_sq acima). Coincidência numérica registrada antes de julgar; é natural para k = 2 (a paridade de `g(w²)` é a da parte inteira), e não verifiquei analiticamente. Para `1:2:4` `A1 = 0,64186`, que não é H_sq (0,97612); a coincidência é só binomial.

## 6. Fronteira (`AGENTS.md` §2.13, §2.11)

O arquivo de fronteira do lab não existe no disco (`ls` da pasta do lab na etapa 0). Estado publicado conhecido: (a) Sárközy 1985, `ln(maior quadrado) ~ η(1/2)√N` para `C(2n,n)`, enunciado lido no Teorema 1 de Sander (Mathematika 39) `[LIDO pelo crítico — RC-T-291]`, original não lido; (b) Sander, Crelle 430, Teorema 3 `[LIDO — T-298]`; (c) WebSearch de 2026-12-10 na etapa 0 `[LIDO — só títulos e resumos do buscador]`: nenhum resultado traz S_sq ou S_sf para θ ≠ 1/2 ou k ≥ 3; um título de Sander ("Prime power divisors of multinomial coefficients and Artin's conjecture") aparece só como referência de Broughan, **não aberto**: vão de literatura. Isso não estabelece ausência. **Delta alvo honesto: esta tarefa é instrumento** (mede o objeto do lab). O que ela produz de possivelmente publicável é o fato `S_sf/√N → 1/2` nos nove casos com a constante `F` para k = 3, que só seria progresso se o caso multinomial não estiver em Sander. Prazo de delta proposto: uma tarefa de leitura de Sander multinomial (proposta abaixo) antes de qualquer outro experimento nesta linha. Esta leitura já tem portador na fila: OP-1080 (precedência do caso multinomial) e OP-1009 (ler citantes de Sander); não proponho item novo.

## 7. Limites

Cinco escalas, 20 amostras, N até 1,5e14 (crivo até 1,5e7); erro de ponto flutuante só em `ln p` (acumulado em `double`; o erro relativo da identidade é 8,4e-14); `ζ(1/2)` calculado, não tabelado, com controle. Tempo: 192,7 s de parede numa máquina com carga de CPU de 56 % de outras sessões no momento da leitura (12 lógicos, 7725 MB livres de 24280 MB); tempo de CPU somado não medido (o `time` do shell devolveu 0,046 s de usuário, sem uso para o processo filho). Os erros de H_sq nos binomiais incluem o termo `N^{-1/6}` das parcelas i ≥ 3 e não foram corrigidos aqui. H_fase e `F` são heurísticas minhas, sem prova; H1 de C-113 continua hipótese condicional. Nada do bundle foi alterado, nada foi promovido.

## 8. Transferência

**Sim, parcialmente.** Estrutura abstrata: soma pesada por `ln p` de função periódica da fase `N/p` mais função de `w = √N/p`; o limite é uma integral em `w` ponderada por `w⁻²` e pela distribuição de paridade do passo 1. Frentes candidatas: `C-094` (binomiais livres de quadrados) e `C-073` (Kummer, expoente D−1), onde a parte quadrada e a livre de quadrados também decompõem `v_p`. Custo real de testar: baixo (a mesma varredura trocando `g`). Risco de falsa analogia: `C-094` conta densidade de `n` e não a constante de `√N`.

## 9. Arquivos

`outbox/codigo/decomposicao-sq-sf.js`, `outbox/codigo/fase-com-i2.js`, `outbox/tabelas/decomposicao-sq-sf.saida.txt`, `outbox/tabelas/fase-com-i2.saida.txt`, `outbox/tabelas/decomposicao-sq-sf.tempo.txt` (tempo do shell, sem valor). Não há `outbox/propostas.md`: a proposta de leitura de Sander multinomial citada na §6 foi substituída pelas OP-1080 e OP-1009, já abertas.

## 10. Origem dos números (`AGENTS.md` §2.4)

Todo número das §1 a §5 vem de `decomposicao-sq-sf.js` (saída em `tabelas/decomposicao-sq-sf.saida.txt`) ou de `fase-com-i2.js` (`tabelas/fase-com-i2.saida.txt`); a quantidade é `média de 20 amostras de S/√N` (razão) e o erro é razão relativa `média/previsão − 1`. Os números A1 = 0,48087 e F = 0,49362 (k = 3) vêm das colunas A1 e F da saída de `fase-com-i2.js`. Leituras da §6 vêm do bundle (`manifesto.md`, `RES-T-291`, `RC-T-291`) e da busca web da etapa 0.

## 11. Nota de continuidade (2026-12-11)

A execução (código, saídas e §1 a §8) foi feita por sub-orq1210-i, cuja lease expirou em 2026-12-11T00:39Z. O ator sub-wf1210-2 readquiriu a lease, conferiu por leitura que as linhas N₀ = 1e14 de `tabelas/decomposicao-sq-sf.saida.txt` casam com a tabela da §3 (conferência por leitura, sem reexecutar a varredura), removeu a referência a `propostas.md` inexistente e entregou. Nenhum número foi recalculado por mim.

Errata de forma: `codigo/fase-com-i2.js` foi reembalado por sub-wf1210-2 (main sob `require.main === module` e `module.exports`, exigência de `CODIGO_SEM_INTERFACE`); a lógica não mudou, e `node fase-com-i2.js` reproduziu `tabelas/fase-com-i2.saida.txt` byte a byte (comando `diff` após remover CR, saiu IDENTICA).
