---
id: T-240.resultado
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-240
ator: cientifico-T240-s1
bundle_id: bundle:c2c5b02b-6936-4935-a4ac-85b6eebedf87
criado_em: 2026-10-12
atualizado_em: 2026-10-12
---

# T-240 — o que o corpo de Iwaniec 1971 e 1978 prova sobre a funcao de Jacobsthal

**Estado de execucao: `passou`** (criterio de morte de `tarefa.md`: os dois artigos foram lidos no corpo por rota legitima,
`tentativas.md` linhas 10 e 12). **Rigor: R1** (leitura de fonte primaria; nenhuma hipotese numerica testada). `passou` mede a
OBTENCAO e a leitura; nao diz que alguma hipotese do projeto foi provada. O criterio de morte de OP-903 (o corpo de 1978 provar
`h(k) << k^2` sem fator log) **nao disparou**, ver secao 2.

Todo trecho entre aspas abaixo foi conferido verbatim contra os arquivos congelados do bundle por
`research/tarefas/T-240/outbox/codigo/verifica-t240.js` (saida em `tabelas/verifica-t240.txt`: 24 trechos presentes,
6 controles negativos ausentes, 0 falhas). Os identificadores `T1`..`T24` e `N1`..`N6` abaixo sao os dessa saida.

## 1. Os dois artigos: lidos? cota provada

Notacao dos artigos: `C_0(r)` = comprimento maximo de uma sequencia de inteiros consecutivos, cada um divisivel por um dos
`r` **primeiros** primos; `C(r)` = o mesmo para `r` primos **escolhidos de qualquer modo**. Em termos de `h`/`j` do projeto,
`j(P_r#) = C_0(r) + 1` (leitura minha da definicao; o artigo nao usa `h`).

| artigo | lido no corpo? (2.11) | cota provada, forma exata | familia de primos | constante | onde |
|---|---|---|---|---|---|
| Iwaniec, *On the error term in the linear sieve*, Acta Arith. 19 (1971) 1-30 | `[LIDO — imagens, revista pp. 1-3 e 28-30]`; digitalizacao sem camada de texto; **pp. 4-27 nao lidas** | Teorema 2: `C_0(r) << r^2 log^2 r`. Teorema 2 e deduzido do Corolario do Teorema 1 (crivo linear) com `y = e^{c_1} P_r^2`, `s = 2 + c_1/log P_r`. O artigo diz: "The results of [4] imply only `C_0(r) < r^2 exp(log r)^{13/14}`" | **so os r primeiros primos** (`C_0`); nas paginas lidas nao ha resultado para `C(r)`, so a citacao da pergunta de Jacobsthal | `c_0, c_1, ...` "absolute constants", sem valor | extrato IWA-1971 §3 (T1-T5): enunciado na p. 2, fecho da prova na p. 29 |
| Iwaniec, *On the problem of Jacobsthal*, Demonstratio Math. 11 (1978) 225-231 | `[LIDO — texto completo, 290 linhas OCR]`; paginas 225, 226, 230, 231 conferidas tambem como imagem; pp. 227-229 (Lemas 1 e 2) so pela camada OCR | Teorema: todo intervalo de comprimento `c (1-1/q_1)^{-1} ... (1-1/q_r)^{-1} r^2 log r` contem pelo menos `r^2` inteiros primos com `q_1...q_r` (T12). Corolario: `C(r) << r^2 log^2 r` (T6) | **primos arbitrarios** (`C(r)`); o artigo diz que o resultado (1) de 1971, `C_0(r) << r^2 log^2 r` (T7), e estendido a `C(r)` (T9) | `c` "absolute constant > 0", sem valor numerico | extrato IWA-1978 §4 e §5: enunciado na p. 226, fecho da prova na p. 230 (T11) |

Leituras acrescentadas pelos artigos (todas por T-numero):

- Introducao de 1978: pelo crivo linear (Jurkat-Richert) "easily follows `C(r) < c(epsilon) r^{2+epsilon}`" e "by the sieve method the
  exponent 2 cannot be reduced" (T10); o artigo diz, portanto, que `C(r) << r^2`, a pergunta de Jacobsthal, **nao** e o que ele prova.
- Nota "Added in the proofs" de 1978: Vaughan (Proc. Edinburgh Math. Soc. 20, 1976-77) obteve, a partir do artigo de 1971,
  `C(r) << r^2 log^4 r` (T8; o expoente 4 foi lido na imagem da p. 230). A melhora de `log^4` para `log^2` para primos arbitrarios e
  portanto o que 1978 acrescenta; para os primeiros `r` primos o `log^2` ja era de 1971.
- Derivacao minha, **nao esta escrita nos artigos**: o produto `prod (1-1/q_i)^{-1}` e da ordem de `log r` quando os `q_i` sao os `r` primeiros
  primos (Mertens), o que reconduz o Teorema de 1978 a `r^2 log^2 r`; e a passagem de "comprimento `y = e^{c_1} P_r^2`" a `r^2 log^2 r`
  em 1971 usa `P_r` da ordem de `r log r`.

## 2. Criterio de morte de OP-903

OP-903 morre "se o corpo de Iwaniec 1978 provar `h(k) << k^2` sem fator log". **Nao morreu:** o corpo (T6, T12) prova
`k^2 log^2 k` para primos arbitrarios e diz que o expoente 2 nao se reduz pelo crivo (T10). Tambem **nao** ha uma cota `r^2` sem log `[LIDO — 1971: revista pp. 1-3 e 28-30, por imagem; 1978: texto completo OCR, pp. 227-229 so por OCR]` nas paginas lidas e na descricao que 1978 faz de 1971 (pp. 4-27 de 1971 nao lidas): o `r^2` puro aparece nos dois artigos so como a pergunta de Jacobsthal (extrato 1978, bloco das
linhas 44-58, linha 56; extrato 1971, §3, texto da p. 2).

## 3. Confronto com o que o projeto atribui a Iwaniec

Linhas do projeto lidas no bundle (`verifica-t240.txt`, T18-T24; varredura de presenca em `montagem/busca-atribuicoes.md`:
motor ripgrep 14.1.1, 3703 arquivos varridos, 82 ilegiveis, 67 ocorrencias da palavra, controle positivo reencontrado pela
receita do verificador na nota de T-227).

| o projeto diz | onde | o corpo de Iwaniec |
|---|---|---|
| "The quadratic upper bound `j(P_n#) = O(n^2)` was proved by Iwaniec `\cite{Iwaniec78}`" | draft da Frente C, l.190 (T19) (era a l.178 quando T-232 leu; o arquivo tem hoje 247 linhas, `verifica-t240.txt`; T-232 contou 211 [relato: nota de T-232 §1]) | **Nao sustenta.** O que 1978 prova para primos arbitrarios, e 1971 para os primeiros, e `r^2 log^2 r`. O `O(n^2)` e a pergunta de Jacobsthal que Iwaniec cita e diz nao ser o que o crivo da. Nas paginas lidas `[LIDO — 1971: pp. 1-3 e 28-30; 1978: texto completo, pp. 227-229 so por OCR]` e na descricao que 1978 faz de 1971, nao ha cota sem log (pp. 4-27 de 1971 nao lidas). O projeto tem outra linha de apoio, nao conferida aqui: OP-877 / openai-math 021a registra `h(k) <= C k^2/(loglog 3k)^2`, nao verificada pelo projeto; corrigir a l.190 nao significa que `O(n^2)` ficou sem apoio algum. Se `j(P_n#) = O(n^2)` e verdade e outra questao: este resultado nao a decide |
| "confirming the quadratic upper bound ... consistent with Iwaniec's theorem" | draft l.76 (T18), resumo l.23 (janela de +-150 caracteres sem 'log', `verifica-t240.txt`) | Uma razao `K_crit/n^2` limitada em `n <= 25` nao confirma cota assintotica nenhuma; e uma cota `r^2 log^2 r` e mais fraca que `r^2`, logo "consistente" vale no sentido trivial (qualquer dado compativel com `n^2` e compativel com `n^2 log^2 n`), mas o teorema citado nao e quadratico puro. As tres linhas do draft que atribuem cota a Iwaniec (23, 76, 190) citam a atribuicao sem fator de log (janelas sem 'log'); a l.29 so cita `Erdos50,Iwaniec78` como tema classico e nao atribui cota |
| "K_crit ≈ 0.43 × π(B)² (Iwaniec 1978) \| Analítico ✅" | `primos_gaps/RESUMO.md` l.22 (T20) | **Nao sustenta.** O artigo de 1978 e uma cota superior com constante absoluta nao nomeada e fator `log^2`; nao ha igualdade assintotica nem constante `0,43`. "Analitico" nao se apoia no corpo lido |
| "K_crit empiricamente alinhado com Iwaniec (1978)" | `complexidade_np_bacias_crt/RESUMO.md` l.37 (T21) | Sem conteudo verificavel: uma cota superior com `log^2` nao e alinhada nem desalinhada a dados finitos; a relacao so e "compativel", e nao existe `K_crit` no artigo |
| "Iwaniec 1978 estabeleceu `h(k) << k^2 log^2 k`" (via openai/math 021a, `[LIDO — excerto]`) | nota de T-227, l.57-60 (T22); nota de T-232 §1 | **Confirmado pelo corpo** (T6). A frase "o corpo de Iwaniec 1978 nao foi lido" nessas notas fica obsoleta |
| 021a: "o trabalho de Iwaniec sobre o crivo (1971) deu `k^2 log^2 k` quando os primos sao os primeiros k" | nota de T-232 §1 | **Confirmado** (T1, T2): Teorema 2 de 1971 |
| 021a: "o argumento do crivo deslocado removeu dois fatores logaritmicos" | nota de T-232 §1 | Compativel, por inferencia minha: de `log^4` (Vaughan, T8) para `log^2` (1978, T6) sao dois fatores; o artigo de 1978 nao usa a expressao |
| Costello-Watts 2015: "Iwaniec's proof [5] that `h(k) <= C (k log k)^2`", [5] = Demonstratio 1978 | nota de T-232 (T23); extrato terceiros (T14, T15) | **Confirmado**: `(k log k)^2 = k^2 log^2 k`; constante "unknown" como no artigo de 1978 |
| Hajdu-Saradha 2012: "Iwaniec [5] showed that `h(r) << r^2 log r`", [5] = Acta Arith. 19 (1971) | nota de T-232 (T24); extrato terceiros (T13, T16) | **Diverge do corpo.** O Teorema 2 de 1971 diz `log^2 r`, nao `log r`, e as paginas lidas de 1971 nao escrevem `r^2 log r` (T5). A forma `r^2 log r` aparece no Teorema de 1978, mas multiplicada por `prod (1-1/q_i)^{-1}`. Hipotese minha para a origem do erro (nao testada): citar o Teorema de 1978 sem o produto, sob a referencia de 1971 |

**Resolucao da divergencia de expoentes de T-232 / OP-903.** Dos tres terceiros, 021a e Costello-Watts reproduzem o corpo (`log^2`);
Hajdu-Saradha (`log`, atribuido ao artigo de 1971) nao. O corpo e a fonte primaria; os outros dois nao a substituem, mas aqui a
concordancia nao esconde discordancia: o expoente do log e **2**.

O bibitem do projeto (`Iwaniec78`: Demonstratio Math. 11, 225-231, 1978; e `Iwaniec1978` em `bacias_compostas_crt.tex` l.403-406,
e o comando `grep -n -E "cite\{[^}]*Iwaniec1978|Iwaniec1978"` sobre esse arquivo (GNU grep 3.0) devolveu so a l.403, isto e, **nao citado** por chave no texto do arquivo) confere com a referencia do artigo
(volume, paginas 225-231; o Crossref grafa 225-232). O titulo, autor e ano conferem (T15 e extrato IWA-1978 §1).

## 4. Anomalias e limites

1. **Hajdu-Saradha 2012 diverge do artigo que cita** (secao 3, ultima linha da tabela). Registrado como proposta de oportunidade.
2. **A camada OCR do PDF de 1978 perde simbolos** (o sinal `<<` nao aparece; `r2 log2 r` e `r^2 log^2 r` com sobrescrito achatado). A leitura
   das formulas vem da imagem das paginas 225, 226 e 230; o verificador confere o texto OCR e o transcrito, nao a imagem. Quem quiser reconferir
   o `log^2` precisa abrir a pagina (sha256 em `tentativas.md` linha 10).
3. **O artigo de 1971 foi lido so em 6 das ~30 paginas** (pp. 1-3 e 28-30 da revista). Isto sustenta o enunciado e o fecho da prova do Teorema 2, e a
   afirmacao "as paginas lidas nao escrevem `r^2 log r`"; nao sustenta nada sobre a validade do Teorema 1 nem sobre o que as pp. 4-27 dizem.
4. **Errata de `montagem/busca-atribuicoes.md`** (arquivo do bundle, nao editavel depois do congelamento): diz que o draft "tem hoje 12 linhas a mais que quando T-232 o leu".
   `verifica-t240.txt` mostra 247 linhas hoje contra 211 em T-232 [relato: nota de T-232 §1] (+36); o deslocamento de 12 e o da l.178 para a l.190. O resto da secao nao depende disso.
5. **Constante absoluta, nunca numerica:** nenhum dos dois artigos da valor de `c`; qualquer numero que o projeto associe a Iwaniec (por exemplo `0,43`) nao vem dele.
6. **Fonte de 1978 e copia do Internet Archive de 2024-11-10 do PDF da editora**; a de 1971, copia de 2025-06-25 da biblioteca digital do ICM. Nenhuma foi conferida contra a
   fonte direta (desafio de bot, nao contornado).
7. **Cobertura da varredura:** a busca de presenca nao classifica 13 arquivos com a palavra Iwaniec, fora do filtro de Jacobsthal (15 ocorrencias); ver `montagem/busca-atribuicoes.md`.

## 5. O que esta tarefa NAO faz

Nao edita draft, RESUMO, notas de T-227/T-232 nem `fontes-legadas/`; nao retrata claim; nao decide se `j(P_n#) = O(n^2)` e verdadeiro; nao le Vaughan (1976-77) nem
Jurkat-Richert; nao confere a validade do Teorema 1 de 1971. Propostas em `propostas.md`.

## 6. A estrutura abstrata deste resultado se aplica a outra frente?

**Sim.** Estrutura: uma atribuicao de cota a uma fonte, repetida por varios terceiros que divergem em um parametro (aqui o expoente do log), so se resolve lendo o corpo da fonte,
e o corpo mostra que a divergencia vem de um terceiro e nao da fonte. Frentes candidatas: as demais atribuicoes a literatura nas bibliografias do draft da Frente C e
dos RESUMO (por exemplo Maier, Pintz, Ford-Green-Konyagin, que o projeto cita como "comparar com literatura"); o custo e baixo por referencia quando ha copia aberta
(aqui: Internet Archive e biblioteca do ICM), mas cada leitura e uma tarefa propria. Risco de falsa analogia: aqui o corpo estava acessivel e o enunciado era curto; para
resultados cuja prova e a unica fonte do enunciado, a leitura de resumo nao resolve e a leitura do corpo pode nao caber numa tarefa. Transferencia gera hipotese, nao prova.
