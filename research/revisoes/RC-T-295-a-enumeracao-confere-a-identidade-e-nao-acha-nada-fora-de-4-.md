---
id: RC-T-295
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-295
ator: critico-t295
severidade: maior
estado: aberta
origem: T-295
criado_em: 2026-11-23T22:29:31-03:00
atualizado_em: 2026-11-23T22:29:31-03:00
---

# RC-T-295 — a enumeracao confere a identidade e nao acha nada fora de 4.1, mas o disparo depende do dominio de n e a causa D=c^3-1 e artefato da grade

## Contrato e execução

**Prometido** (`tarefa.md`, `RES-T-295`). Enumerar `A₁`, `A₂`, `A₃` (`U = V = D^(1/3)`) e conferir que cada par cai em tipo I (`m ≤ D^(1/3)`) ou tipo II (`m, n ∈ [D^(1/3)/2, 2D^(2/3)]`) como `RES-T-292` §4.1 afirma. Critério de morte literal: algum termo fora das duas faixas, ou a identidade não reproduzir a de `vaughan-identidade.js` com erro `≤ 1e-12`.

**Medido por mim** (Node v26.7.0, Windows; nenhum `grep` com `-i` e `-F` juntos; `ind.js`, `big.js`, `act.js` no scratchpad do crítico, escritos por mim com enumeração por pares inteiros em `BigInt`, sem reaproveitar código do executor).

- **§4.1 lido por mim** `[LIDO — RES-T-292 §4.1 inteira e §4.6, sha256 80e6a433… conferido com sha256sum]`. A descrição de `RES-T-295` §1.1 é **fiel**: `A₂` com `r ≤ D^(2/3)` dividido em tipo I (`r ≤ D^(1/3)`) e tipo II (`D^(1/3) < r ≤ D^(2/3)`, `k ∼ N = D/M`); `A₃` com `b, e ∈ (D^(1/3), 2,001·D^(2/3)]`; soma em `(A,B]` com `A ≥ D`, `B ≤ 2,001D`; e o texto fecha com "leitura minha, sem comando". A faixa `[D^(1/3)/2, 2D^(2/3)]` é de §4.3 (`D^(1/3)/2 ≤ M ≤ N ≤ 2D^(2/3)`), onde `M`, `N` rotulam blocos `m ∼ M`.
- **Reexecução.** `expoentes-cadeia.js`: `TODAS AS CONFERENCIAS OK`, saída idêntica (`diff` após `tr -d '\r'`). `vaughan-faixas.js completo`: exit `3` (critério disparou), 43 s, saída idêntica à de `tabelas/`.
- **Enumeração independente, pares `(m,k)` sem exigir coeficiente, `D` contíguo.** `D ∈ [27, 300000]`: **zero** `D` com par fora da faixa de §4.1 (`2,001`) (`ind.js`, todos os `D` consecutivos). Fora da faixa da tarefa: `7` `D` em `[27, 5000]` e `5797` em `[5001, 300000]`. Com coeficiente (`act.js`: `A₂` ativo = `r = bc`, `b ≤ U`, `c` potência de primo `≤ V`, `μ(b) ≠ 0`; `A₃` ativo = `μ(b) ≠ 0` e `β(e) ≠ 0`; crivo até `10⁶`): **`5688` `D` em `[2000, 300000]` têm par ativo fora da faixa da tarefa**. Em todo par achado `mk > 2D` (consequência de `m³ > D` e `k > 2D^(2/3)`, aritmética de uma linha), e com `n ≤ 2D` não há par, porque `m³ > D` e `n ≤ 2D` dão `k < 2D^(2/3)`.
- **`D` grandes, sem grade de cubos** (`big.js`, `BigInt`): `D = 10⁹−1`, `10⁹−2`, `10⁹−500000`: um `m` fora da tarefa e **zero** em §4.1; `D = 10¹²−1`: `5` valores de `m`; `D = 123456789012345678` (longe de cubo): `249` valores de `m` com par fora da tarefa, **zero** em §4.1; `D = 10¹⁸−1`: `500`. Sempre `mk > 2D`.

**Resultado da tentativa de refutar o que o executor afirma.**

1. *"0 fora de §4.1"*: **sobrevive** a `D ∈ [27, 300000]` inteiro e a `10⁹…10¹⁸`. Mas é **consequência das definições**, não achado da enumeração: `m³ > D` (por `A₃`: `b > U`) e `mk ≤ ⌊2001D/1000⌋` dão `k < 2,001D^(2/3)` em uma linha; `A₂` tem `r ≤ ⌊D^(1/3)⌋² ≤ D^(2/3)` por construção (o executor o diz: "por construção").
2. *"n > 2D"* como causa: **correta e demonstrável** em uma linha (acima). O executor a escreve como "leitura, não medição … não demonstrado como equivalência" (§3.3); ela é um argumento completo.
3. *"todos os 106 em `D = c³−1`"*: **verdade da grade, falsa como caracterização.** O mesmo critério com `D` contíguo acha `5635` `D` ativos fora de `c³−1` em `[2000, 300000]` (de `5688`; primeiros: `4094, 4911, 5830, 6856, 6857, 7997…`) e, sem coeficiente, `5748` de `5797`. Mecanismo: `m = c` com `c³` logo acima de `D`, `k = 2c²`, `n = 2c³ = 2D + 2j ≤ 2,001D` para `D = c³ − j`, `j ≤ c³/2000`. A grade do executor (todo `D ≤ 1200`; `t³+δ`, `8t³+δ`, `δ ∈ {−1,0,1}`; 30 aleatórios `≤ 10⁵`) só testa `D > 2000` na fronteira de cubo, que é onde `j = 1` aparece; `D ≤ 1200` não pode ter par (`2D+2 ≤ 2,001D` exige `D ≥ 2000`, e o executor também o escreve).

## Achados

1. **maior — a afirmação "todos em `D = c³−1` … nenhum outro `D` aparece" (`RES-T-295` §1.4 e §3.3, nota A1 e oportunidade C1) descreve a grade, não o fenômeno, e vai para lab e dossiê como se fosse o fenômeno.** Medição independente acima: `5635` de `5688` `D` ativos fora da tarefa **não** são `c³−1`; em `D ≈ 10¹⁷` há `249` valores de `m` num único `D`. A **causa** que o executor dá (`n ∈ (2D, 2,001D]`, constante `2` contra `2,001`) está certa; o que está errado é "causa única e medida: `D = c³−1`" como padrão do fenômeno. **Menor conserto:** em `RES-T-295` §1.4, §3.3 e nas notas, trocar por "na grade testada todos os `106` estão em `D = c³−1`; com `D` contíguo o fenômeno é genérico e cresce com `D`; a causa é `n > 2D`".
2. **maior — "a enumeração confirma por comando a classificação de §4.1" (§4, A1–A4) está acima do que mede.** Confirma que (i) o código implementa os cortes escritos, (ii) a identidade `A₁+A₂+A₃ = Λ` vale exatamente por componente (`0` falhas; este é o conteúdo genuíno, e é o que `vaughan-identidade.js` já fazia até `n ≤ 40000`) e (iii) `r ≤ D^(2/3)`, `b, e ≤ 2,001D^(2/3)` seguem das definições. Não testa o que de §4.1 carrega peso para as cotas: `|c(r)| ≤ log r`, o coeficiente `1` em `k` no tipo II de `A₂`, `|β(e)| ≤ log e`; nenhum desses foi contado. **Menor conserto:** onde está "confirma a classificação", escrever "confirma que os limites de soma de §4.1 decorrem das definições e que a identidade vale; não confere `|c(r)|` nem `|β(e)|`".
3. **menor — o disparo literal está certo pelo domínio declarado, e o domínio é escolha do executor.** `tarefa.md` não fixa `n`; o executor adotou `(D, ⌊2,001D⌋]` (o de §4.1, que a tarefa manda conferir) e declarou isso no manifesto **antes** de rodar (`manifesto-montagem.md` com mtime 22:12; `vaughan-faixas.js` 22:15; saída 22:16: ordem só por data de arquivo, o crítico não tem outro registro). A leitura alternativa, `n ∈ (D, 2D]` (`d ∼ D` de §4 abre com `D < d ≤ 2D`), dá **zero** fora, e o executor a reporta como informativa (`n_le_2D_*`). Julgo pela letra: com o domínio de §4.1, que é o objeto nomeado pela tarefa, o critério dispara; **não é artefato de implementação** (reproduzi em outro código e com `D` grande). Mas a causa é dupla, constante `2` na faixa **e** `n` não fixado, e `RES-T-295` §1.2 e §4 dizem só "redação da tarefa (constante)". **Menor conserto:** acrescentar "e domínio de `n` não fixado pela tarefa; com `n ≤ 2D` o critério não dispara".
4. **menor — "o deslocamento é necessário" (§1.5, §4(b), A1) vale só relativo ao tipo I clássico com `U = V = D^(1/3)`.** O controle (`expoentes-cadeia.js`: `H ≥ 1` só para `d ≥ 3/5`; em `d = 1/2` usa `H = 1`, `min(1/2, 7/12) = 1/2`; refeito por mim em papel) está certo e dá `1/2 > 11/24`. O próprio executor lista a divisão `U = V = D^(1/6)` como candidata não refeita, o que torna "necessário" mais forte do que o resultado: é "necessário dado `U = V = D^(1/3)`". **Menor conserto:** adicionar "dado `U = V = D^(1/3)`".
5. **menor — `expoentes-cadeia.js` transcreve as fórmulas de §4.2 (iv) e §4.3 (g); não refaz as cotas.** `11/24` e `3/7` saem de `(3+2d)/9`, `(2+7d)/12`, `5d/6`, `3d/4`, `3/7`, e o executor declara isso no cabeçalho ("NAO refaz as cotas"). Conferi por mim: em `d = 1/2`, `4/9 < 11/24`; em `d = 3/7`, `3/7 > 5/12`; máximo `11/24` em `d = 1/2`. A frase "a cadeia fecha" só vale **dadas** as cotas de `RES-T-292`, que `RC-T-292`, `RC-T-293` e `RC-T-294` já trataram. Sem conserto; o executor não superdeclara.
6. **menor — notas A1–A4 dizem mais do que o resultado, além dos achados 1, 2 e 4.** (a) A1 e A2: "foi **conferida por enumeração exata**" a classificação, com a ressalva do achado 2. (b) A3 e A4: "por redação da tarefa" omite o domínio de `n` (achado 3). (c) A1: "erro `3,553e−14 ≤ 1e−12`" vem de `171228` valores amostrados (um em cada 50); a conferência exata cobre todos. Está em §3.2 e não na nota. **Menor conserto:** os três incisos.

**Pergunta 9 (ausência/ineditismo).** `RES-T-295` não reivindica ineditismo; afirma ausência de pares fora de §4.1, que conferi (item 1 acima). Não há afirmação sobre fonte externa. **Pergunta 10 (exclusões do bundle).** `bundle/prova-contexto.md` lista as fontes incorporadas, entre elas `RES-T-292`, `vaughan-identidade.js` e a saída; nenhuma exclusão mede a mesma coisa por outro caminho ou torna o resultado não-inédito.

## Explicação rival

Para "o critério disparou por causa da tarefa e não da cadeia": a rival é que o código do executor erre o corte `x³ ≤ 8D²`. Excluída: reproduzi o resultado em outra implementação (`BigInt`, pares), em `D` contíguo e em `D ≈ 10¹⁸`, e o contraste `n ≤ 2D` (zero) com `n ≤ 2,001D` (não zero) é o que a aritmética de uma linha prevê. Para "a enumeração valida §4.1": a rival é que o resultado seja consequência das definições; **não excluída** (achado 2), e é a explicação mais barata do "0 fora".

## O que não caiu

A descrição de §4.1 feita pelo executor (fiel); a reprodução da identidade (exata, `0` falhas, `3,553e−14`); `0` pares fora de §4.1 em `D` contíguo até `300000` e em `10⁹…10¹⁸`; a causa `n > 2D`; o fato de o disparo literal ser reproduzível e **não** ser artefato de código; `11/24` e `3/7` dadas as cotas; o controle `1/2 > 11/24`; a recusa explícita de reinterpretar o critério depois de ver o resultado e a declaração prévia da leitura. Nenhum achado invalida a entrega inteira: afetam a **caracterização** (`D = c³−1`) e a **força** de "confirma a classificação".

## Oportunidades

`PROP-T-295`, proposta 2 (divisão `U = V = D^(1/6)`): **confirmada** e criada como `OP-992` (pesquisa; critério de morte e busca de duplicata no corpo; `OP-985` cita `(1/6, 4/6)` para outro objeto, os pares `(κ, λ)`). Proposta 1 (errata de `tarefa.md` por constante `2` contra `2,001`): **recusada**: já consta em `RES-T-295` §1.2 e §4 e neste parecer, e o texto proposto repete o padrão `D = c³−1` do achado 1.

[relato: os números do crítico vêm de `ind.js` (`faixa D 27..5000: D com par fora(tarefa)=7 … D com fora(4.1)=0`; `faixa D 5001..300000: … =5797, … D com fora(4.1)=0, D fora de c^3-1=5748`), de `big.js` (`task: 1 p41: 0` em `10⁹−1`; `task: 249 p41: 0` em `123456789012345678`; `task: 500 p41: 0` em `10¹⁸−1`) e de `act.js` (`5688 … dos quais nao c^3-1: 5635`). `big.js` e `act.js` rodaram sobre `ind.js` editado por mim para registrar só o primeiro `k` violador por `m`, então `249` e `500` são número de `m`, não de pares (os `5797` e `7` de `ind.js` foram obtidos antes dessa edição, como contagem de pares por `D` com existência). Os demais números são das saídas do executor, reexecutadas por mim (`diff` sem diferença).]
