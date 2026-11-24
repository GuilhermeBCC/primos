---
id: RC-T-288
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-288
ator: critico-t288
severidade: maior
estado: aberta
origem: T-288
criado_em: 2026-11-23T16:47:10-03:00
atualizado_em: 2026-11-23T16:47:10-03:00
---

# RC-T-288 — Teorema A e Proposicao B sustentam-se; pre-registro nao verificavel e cinco ressalvas

## Contrato e execução

Prometido (`RES-T-288`): (i) Teorema A, parcelas i≥2 fixas, provado só com TNP e Mellin; (ii) passo 1 condicional a H1, com a média sobre n provada (Prop. B); (iii) precedência não achada, declarada rasa; (iv) critério numérico "pré-registrado" cumprido (rel ≤ 0,29 % em N ≥ 1e13); (v) dois achados laterais. Critério de morte da tarefa: medição se afastar sistematicamente da previsão corrigida, passo 1 falso, ou constante já publicada.

Medido por mim (Node v26.7.0, Windows; nenhum `grep` com `-i` e `-F` juntos):

- **Teorema A, linha a linha (leitura, sem comando; escrito como leitura).** Lema M: a troca `v = θu` e `∫_θ^1 v^(−s)dv` conferem; `J_s = 1/(s−1) − ζ(s)/s` segue de `ζ(s) = s/(s−1) − s∫{v}v^(−s−1)`. Lema G: `g = Σ{θ_j u} − {u}` (usa Σθ=1) e a álgebra dá `−(ζ(s)/s)(Σθ^s −1)`. Teorema A: `dt = −T s u^(−s−1)du`, `T s I_s = c_i T`, cauda `(k−1)t_0`; o número de patamares `≤ 2U+k+1` e o erro `2E(T)` por patamar estão certos (intervalos `(a,b]`; g é contínua à direita em u, logo à esquerda em t); a cota final fecha, e "U fixo, depois N grande" dá `o(N^(1/i))`. A cota sob RH vem do balanço `U^(−1/2) ≍ U N^(−1/4) ln²N`, que refiz à mão e dá `N^(1/2−1/12)`; o texto já a marca como não conferida por comando. Cor. A1 vale (cota fraca, mas válida) e A2 também (o corte `p ≤ √N` é comum às parcelas i≥2).
- **H1\* ⇒ H1.** `g(N/p) = (k−1)/2 + Σ_jψ(x_j/p) − ψ(N/p)` confere (`{t}=ψ+1/2`); H1\* com a∈{θ_j,1} mais PNT dá `S_1/√N → (k−1)/2`. O texto diz "suficiente, não equivalência": correto.
- **Proposição B.** `g(mn/p) = G({n/p})` por periodicidade m; `μ=(k−1)/2` confere (a média de `{θ_j u}` num período é 1/2); blocos de p inteiros consecutivos, Koksma, resto com menos de p termos: a prova está completa.
- **Reprodução.** `node research/tarefas/T-288/outbox/codigo/ruido-kummer-componentes.js` (uma execução, cerca de 21 s de parede aqui contra 59,2 s no resultado): saída **idêntica byte a byte** (`diff` após `tr -d '\r'`) a `tabelas/ruido-kummer-componentes.saida.txt`; `sha256sum` de código e saídas coincide com os do evento 6. `telescopagem.js` e `tendencia-e-nulo.js` reproduzem as tabelas guardadas. Recalculei os rms de r1, r2, r3 por escala (script meu sobre a tabela B) e a coluna "média abs(relLim)" que o resultado declara vir de `node -e` ad hoc: conferem (1,96; 1,24; 0,56; 0,34; 0,18; 0,16; 0,10 %).
- **Contador independente meu** (`crit.js` no scratchpad; método diferente: soma de dígitos de Kummer no lugar de Legendre-por-g; ζ por Borwein no lugar de Euler–Maclaurin; crivo próprio; controles `π(1e7)=664579` e `ζ(1/2)=−1,4603545088095864`), 6 casos que o executor não usou (`4:5`, `1:3`, central k=5, `3:3:4`, `1:1:3:5`, `1:15`) em N ≈ 1e11, 1e13, 1e14, 9e15. `rel = C/pred − 1`: em 1e13 `+0,026; +0,042; −0,136; +0,016; −0,145; +0,014 %`; em 1e14 máx |rel| 0,098 %; em 9e15 `−0,031; +0,022; −0,000; −0,025; +0,009; −0,009 %`. Concorda com o executor e fica dentro do critério. (Uma primeira rodada minha em 9e15 com crivo curto demais deu −4 a −7 %: erro meu de truncagem, corrigido e descartado; registro para que ninguém leia a saída intermediária como achado.)
- **Achados laterais.** (3) `research/evidencias/brain/C-091/evidencia.md` linha 29: `node -e` dá `(1−√2)ζ(1/2) = 0,6048986` e `0,5 +` isso `= 1,1048986`: o defeito do `½` existe. (4) A soma telescópica está em `research/labs/generalizacao-ruido-central/lab.md` (Critério de encerramento: "C_k = soma_{i=1}^{k-1} C(1/(i+1)) * sqrt((i+1)/k)"); à mão, k=3: `C(1/2)√(2/3) + C(1/3) = 0,9021 + 1,0751 = 1,9772`, igual ao 1,97730 do script, contra a forma 2,06905 e o medido 2,07148. Os dois confirmados. A causa dada (primos em `(√(jn), √(kn)]`) continua leitura do executor, não medida.
- **Precedência (§2.11), minhas buscas.** Duas WebSearch (valuações p-ádicas de binomiais com ζ(1/2); `Σ_{p≤√x} log p {x/p}` com Mellin) e **[LIDO — abstract]** de arXiv 1005.4708 (oscilações em Mertens; o abstract não menciona p ≤ √x nem ζ(1/2); corpo não lido). Nenhuma devolveu a constante. É tão raso quanto o do executor e a conclusão é a mesma: "não achada", não "ausente". Não derruba a novidade nem a estabelece.
- **Perguntas 9 e 10.** O resultado nunca afirma ausência sem profundidade: usa `[LIDO — Apêndice A integral …]`, `[VARRIDO por palavra-chave]`, snippet, e recua para "precedência NÃO estabelecida". A exclusão que mudaria ineditismo (Portão local não rodado) está declarada e virou T-291; o resultado não reivindica ineditismo.

[relato: saídas dos comandos citados, lidas nesta sessão] Nota de fonte: os números acima vêm das saídas dos comandos citados, que usam ponto decimal (1.97730, 2.06905, 2.07148 em `telescopagem.saida.txt`; 0.34, 0.56 em minha varredura de relLim; 0.098 = |−0.098 %| do caso `1:1:3:5` em 1e14 em `crit.out`; −0.238 em `tendencia-e-nulo.saida.txt`); aqui estão com vírgula. 1005.4708 é o identificador arXiv devolvido pela WebSearch.

## Achados

Nenhum bloqueante. Um maior, cinco menores.

1. **maior, "pré-registro escrito antes das medições" não é verificável por comando.** O pré-registro vive só no cabeçalho de `ruido-kummer-componentes.js`, arquivo **não rastreado** no git. `ls -l --time-style=full-iso`: o código foi modificado às 16:37:23, a saída `ruido-kummer-componentes.saida.txt` gerada às 16:28:40, e o evento "executando" é de 16:25: o código foi **reescrito depois** da primeira saída, e nada mostra o cabeçalho como era antes dela. O limiar 0,3 % cai a 0,01 ponto do máximo observado (0,29 % em 1e13), padrão de limiar posto depois do número; o executor mesmo diz "justo". O cabeçalho também não traz o critério (d), que o resultado §2 lhe atribui. Isso não derruba nada: o teorema não depende dele e meu contador dá ≤ 0,15 % em 1e13. Menor conserto: trocar "escritos antes das medições" por "gravados no cabeçalho do código; o arquivo foi modificado depois da primeira saída (mtime) e a ordem não é verificável", e tratar o 0,3 % como descritivo, não como teste que a hipótese poderia reprovar.
2. **menor, a previsão testada é limite + cauda heurística.** O limite sozinho erra 0,10–0,34 % em N ≥ 1e13; a concordância fina vem de somar `c_i N^(1/i−1/2)`, i≥3, que o resultado declara heurística (§3). Está dito; só convém que a manchete "|rel| ≤ 0,05 % em 7,9e15" (§1 item 4) não seja lida como apoio ao limite isolado. Meu contador dá relLim 0,09–0,14 % em 9e15: sustenta o limite à escala de 0,1 %, não além.
3. **menor, critério (c) "decresce" avaliado com rms não monótono.** O rms de r1 vai de 4,23e−4 (1e15) a 6,37e−4 (7,9e15). O resultado reporta o número, mas diz que (c) "não disparou" comparando com 1e8. Conserto: "decresce em tendência (expoente −0,238, 7 escalas), não ponto a ponto".
4. **menor, §4.1: "as partes lineares se cancelam" é supérflua.** Com `{t}=ψ+1/2` não há parte linear; o cancelamento real (Σx_j=N) já foi usado em `g = Σ{}−{}`. Conserto: apagar a frase.
5. **menor, Prop. B: constante `O(k·m·X)` escondida em `≪ (V+k)X ln X`** (de `Σ p ln p ≤ yϑ(y)`, `y²=2mX`). Conclusão intacta (m fixo). Conserto: escrever `m` na cota.
6. **menor, tempo de parede.** 59,2 s no texto, cerca de 21 s aqui. Não afeta números. Conserto: "dezenas de segundos, varia com a carga".

## Explicação rival

Para "a forma `(k−1)/2 − ζ(1/2)(Σ√θ−1)` descreve C(N)": rival, "o resíduo pequeno é ajuste de 18 casos com cauda livre". Excluída: não há parâmetro livre (os `c_i` são derivados, e a prova do Teorema A os fixa para cada i), o resíduo cai com N, e 6 casos meus, com contador e ζ distintos, ficam dentro. Para H1: "N/p mod m equidistribui sobre primos"; o controle nulo do executor (TV dos primos a |z| ≤ 1,8 do sorteio) é compatível e **não** prova nada; permanece hipótese, como o resultado diz.

## O que não caiu

- Teorema A, Lemas M e G, Cor. A1 e A2, e H1\* ⇒ H1: corretos como escritos.
- Proposição B: provada.
- A condicionalidade a H1 está declarada onde importa (§1, §3, §8, A1); o resultado não promove a forma a teorema.
- Reprodução bit a bit; contador independente; os dois achados laterais.
- Critério de morte da tarefa: não disparou (a "constante publicada" só nesta profundidade).
- Gate de tautologia: a forma depende de θ por `Σ√θ_j` (não é polinômio na escala) e foi medida em N finitos distintos.

## Oportunidades

- Propostas 1–5 do executor **confirmadas** (T-289, T-290, T-291 criadas; 4 e 5 abertas por mim como OP-982 e OP-983); a 6 **recusada**: já registrada como defeito de T-287 e não nasce do mérito deste resultado.
- Registro: a precedência continua rasa, a minha também; T-291 é a tarefa certa.
