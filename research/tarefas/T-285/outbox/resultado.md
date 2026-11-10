---
id: RES-T-285
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-285
ator: cientifico-T285-s1
criado_em: 2026-11-10
atualizado_em: 2026-11-10
---

# RES-T-285 — Proposições V, V′, V″ (§6o) e refutação da (★) (fim do §6m): provas, comandos e saídas

**Estado de execução: `passou`.** O critério de morte (falha irreparável na prova de V, V′ ou V″, ou no contraexemplo da (★)) **não disparou nesta execução**. Rigor: R2 (provas elementares relidas à mão + conferência computacional). `passou` não significa teorema aceito: o mérito é do `revisor-critico`. Hipóteses e provas são de Guilherme Farias Lima. Não estendi a matemática.

## 1. Objeto e fonte congelada

Bundle: `research/tarefas/T-285/bundle/`; manifesto de montagem `research/tarefas/T-285/manifesto-montagem.md`. Comandos rodados a partir de `bundle/arquivos/research/labs/clique-maximo-espacos/`. Digests de bytes brutos (`sha256sum` sobre as cópias do bundle, iguais aos do manifesto):
- consolidado `polinomio-de-cliques-consolidado-2026-11-09.md`: `c82e6ad7454f956b2e5e65b38c8805338d794edbed2b71a132b06247215aa893`;
- `experimentos/omega-geral-uniao-cliques.js`: `31700fd328e245958abe62e05f060bff3e3149bf83146713ffde1cfeb3f173c9`;
- `experimentos/omega4-estrela-multipartido.js`: `1880025a733a84bf8a707654d6b25ecfbd9f319bf83f11350dfd34c8e3e6ee53`.

O consolidado vivo pode ter mudado depois deste congelamento (outras tarefas o editam); o que foi conferido é a cópia acima.

## 2. Provas (relidas à mão; texto em §6o do consolidado)

**Proposição V (união disjunta de N_s cópias de K_s).**
- Inteiros: M = 2^{4k+3}; para a = k−s ≤ k−2, o expoente do numerador é a(4k+3) e o do denominador 3a(a−1)/2 ≤ 3a(k−3)/2 ≤ a(4k+3); logo N_s é inteiro; N_k = 1. Confere.
- ε_j: com a+b−1 ≤ 2a−2 ≤ 2k−6, N_s/N_j ≤ (8^{k−3}/M)^t = 2^{−(k+12)t}; com C(s,j) ≤ 2^k, ε_j ≤ Σ 2^{k−(k+12)t} ≤ 2^{−11}. Confere.
- Razão pura N_j²/(N_{j−1}N_{j+1}) = 8 (M cancela; os expoentes de 8 dão 1). Para 3 ≤ j ≤ k−1, razão ≥ 8/(1+2^{−11})² > 4. Em j = 2: c_1 = 2N_2(1+ε′), razão perto de 2^{k+11}, muito acima de 4. Confere.
- V usa o Teorema Ck (T-284, concluída) só para "Ck ⇒ só raízes reais"; o enunciado "a hipótese tem grafo" é aritmética de c_j e não depende de GS.

**Proposição V′ (colagem em árvore / moinho).** Toda aresta está num só bloco; clique de ≥ 3 vértices é 2-conexa, logo dentro de uma componente 2-conexa maximal, que na colagem em árvore é um dos K_s (vértice de colagem é de corte); portanto c_j = Σ N_s C(s,j) para j ≥ 2; c_1 = 1 + Σ N_s(s−1) < Σ s N_s; só a condição j = 2 depende de c_1 e só melhora. Confere.

**Proposição V″ (anel, B ≥ 4).** 2-conexidade pelos dois casos (vértice de colagem / vértice interno de bloco); cliques: os vértices de colagem formam C_B sem triângulos para B ≥ 4 (com B = 3, v_0v_1v_2 é K_3 fora dos blocos: B ≥ 4 é necessário); c_1 = Σ N_s(s−1). Confere.

**Contraexemplo da (★).** À mão para K_{19,19,3,1}: n = 42; m = 361+57+19+57+19+3 = 516; t = e_3(19,19,3,1) = 1083+361+114 = 1558; q = 19·19·3·1 = 1083. A prova curta ((★) ⟺ z_B ≤ x·n ≤ z_A) depende do §6n (raízes reais sob C4, logo de GS, fato externo **não reconferido aqui**) e do Lema A. O contraexemplo numérico, em si, é aritmética exata e independe de GS.

## 3. Comandos e saídas

Saídas integrais em `outbox/tabelas/cmd01.txt` … `cmd10.txt` (cada uma termina em `EXIT=0`); índice com tempos em `outbox/tabelas/indice.txt`. Node do ambiente, execução serial, scripts determinísticos (sem semente).

| # | comando (a partir de `clique-maximo-espacos/`) | arquivo |
|---|---|---|
| 1 | `node experimentos/omega-geral-uniao-cliques.js 3 12 0 construcao` | cmd01.txt |
| 2 | `... 6 8 8` | cmd02.txt |
| 3 | `... 3 12 0 construcao moinho` | cmd03.txt |
| 4 | `... 6 8 8 moinho` | cmd04.txt |
| 5 | `... 6 6 20 moinho` | cmd05.txt |
| 6 | `... 3 2 0 forca` | cmd06.txt |
| 7 | `... 3 12 0 construcao anel` | cmd07.txt |
| 8 | `... 5 5 20 anel` | cmd08.txt |
| 9 | `... 6 6 20 anel` | cmd09.txt |
| 10 | `node experimentos/omega4-estrela-multipartido.js 150` | cmd10.txt |

## 4. Conferência número a número (consolidado × saída)

Todos **batem**; nenhum divergiu.

**Proposição V** (cmd01, cmd02):
- k = 3..12: Ck vale e Sturm acha k raízes distintas (10 linhas, mdc de grau 0): bate.
- razões j ≥ 3 impressas 7,999: bate.
- razão j = 2: 16386,250 (k=3) a 8388610,000 (k=12): bate; nos k intermediários vale 2^{k+11}+2 (32770, 65538, …), consistente com "perto de 2^{k+11}".
- n com 28 dígitos (k=6) e 114 (k=12): bate.
- por busca: k=6 n=28905647, N = 11459654, 1908583, 64506, 512, 1; k=7 n=57377040541; k=8 n=464559308643372; razões j ≥ 3 impressas 4,000; Sturm k reais distintas: bate.

**Proposição V′** (cmd03, cmd04, cmd05, cmd06):
- construção moinho k=3..12 com Ck e Sturm: bate. (n tem 95 dígitos em k=11 e 113 em k=12, um a menos que a união disjunta; o consolidado não cita, não é divergência.)
- k=6 n=480154, N = 1592, 214967, 15866, 256, 1; k=7 n=469957860; k=8 n=1889906319243: bate.
- grade fina k=6: n=478562, N_2=0, N_3..N_6 = 214967, 15866, 256, 1: bate (cmd05).
- razão j=2 do moinho k=6: 4,105: bate (cmd04). A razão 2.765 [relato: subagente revisor] da união disjunta com os mesmos N é relato do subagente revisor; **nenhum dos 10 comandos a reproduz e eu não a rodei**: não verificado.
- força bruta (cmd06): moinho 400 grafos, 0 divergências em c_0..c_7, 4 2-conexos; árvore 400, 0, 3; anel 400, 0, 400: bate com o consolidado.
- c_1 = 1 + Σ N_s(s−1) recomputado em `node` (scratchpad, `chk.js`) para os N de cmd04 k=6: c_1 = 480154 e c_2..c_6 = 744264, 281011, 17161, 262, 1, iguais aos impressos.

**Proposição V″** (cmd06, cmd07, cmd08, cmd09):
- anel k=3..12, Ck e Sturm: bate.
- k=5: n=1260, N_2..N_5 = 140, 462, 64, 1, c = 1, 1260, 1920, 728, 69, 1: bate (cmd08). À mão: 140+2·462+3·64+4·1 = 1260.
- k=6: n=478561, N = 0, 214967, 15866, 256, 1: bate (cmd09); 478561 = 478562 − 1 (moinho), como a fórmula diz.

**(★) falsa** (cmd10; conta própria em `node` double, `chk.js`):
- 24785 4-partidos completos com C4 na janela, 680 violam a (★), menor n = 42 (K_{19,19,3,1}: n=42 m=516 t=1558 q=1083); 0 com folga exatamente 0: bate (saída do script).
- C4: m² = 266256 ≥ 4nt = 261744; t² = 2427364 ≥ 4mq = 2235312: bate.
- janela: n²/4 = 441 < 516 ≤ 8n²/27 = 522,67: bate.
- double: D = 216, xn = 18,8990, T₋ = 1500,849, xn(t−T₋) = 1080.0958658697812 (saída literal de `node chk.js`) < q = 1083: bate com 18,8990 / 1500,849 / 1080,10.
- O sinal exato em BigInt é do script (saída "violam (sinal exato)"). O valor E do revisor subagente não foi reproduzido por técnica independente; a diferença 1080.0958658697812 − 1083 é −2.9041, consistente [relato: subagente revisor, E ≈ −2.904].

## 5. Tentativa de refutação e limites

- Refiz a aritmética de V, V′, V″ e do contraexemplo; não encontrei erro.
- O Teorema Ck e a refutação da (★) dependem do Fato GS (Csikvári, Cor. 3.4), externo e **não reconferido nesta tarefa**.
- Sturm é conferência computacional, não prova (o consolidado já diz).
- Não afirmo ausência de nada; nenhum `grep` com `-i` e `-F` foi usado.
- Relatos "[relato: subagente revisor]" (razão da união disjunta; 673830 verificações; E; scripts fora do repositório) não foram reproduzidos, salvo E (consistente).
- Não alarguei o bundle.

## 6. Anomalias

Nenhuma numérica. A saída de cmd06 imprime "0 divergências da fórmula (c_0..c_7)" nos três modos, coerente com a correção descrita no consolidado (laço de j ≥ 2 ativo).

## 7. Pergunta de transferência

**Sim.** Estrutura abstrata: construir grafo com perfil de cliques prescrito por união de blocos de cliques com multiplicidades super-exponenciais (c_j quase independente de c_{j+1}), e subir a conexidade colando blocos sem criar clique nova (árvore; anel com B ≥ 4). Frentes candidatas: polinômio de independência (no complemento), outros critérios tipo Kurtz sobre coeficientes, fecho de invariantes de contagem sob colagem. Custo de testar: baixo para critério explícito (minutos, BigInt). Risco de falsa analogia: alto quando o invariante conta subgrafos que não são cliques (colar cria ou destrói cópias do padrão).
