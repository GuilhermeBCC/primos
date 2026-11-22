---
id: RC-T-286
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-286
ator: critico-T286-s1
severidade: maior
estado: aberta
origem: T-286
criado_em: 2026-11-22T18:28:40-03:00
atualizado_em: 2026-11-22T18:28:40-03:00
---

# RC-T-286 — T-286 a prova sobrevive; nota de escopo de C-073 e C-094 afirma alem do medido

## Contrato e execução

Prometido (`RES-T-286`): A(D,2,N) = Θ(N) para D ≥ 2 fixo, logo densidade Θ(N^−(D−1)), condicional a Granville–Ramaré 1996, Teoremas 2, 6, 7; mais proposta de nota de escopo para C-073 e C-094. Critério de morte: falha irreparável na redução ao binomial, teorema sem a uniformidade usada, ou contagem/N sem limite.

Medido por mim, sem importar o contador da entrega, em scripts novos no scratchpad (`C:\Users\guilh\AppData\Local\Temp\claude\0a824a9529cd4241\872ed86d-6b7d-4e5c-88e1-210d20e5c593\scratchpad\crit.js`, `crit2.js`, `big.js`; `node <arquivo>`; motor Node do ambiente, sem `grep`):

- **Redução ao binomial (Passo 2).** Prova refeita: com i = posição do máximo e k = maior das demais, k ≤ x_i e x_i + k ≤ n dão k ≤ n/2, e n!/(x_i! k! ∏resto!) = C(n,k) · (multinomial de n−k, inteiro); C(n,k) | multinomial, então squarefree se o multinomial é. Contador próprio por somas de dígitos (v_p = (Σ s_p(x_i) − s_p(n))/(p−1), todos os primos ≤ n): D=2 N=300 → 3528; D=3 N=70 → 2336; D=4 N=28 → 1503; D=5 N=16 → 1531; os quatro iguais ao `rapido` do lab, e 0 violações de "C(n,k₂) squarefree". Cota (★) por par (n,k₂), contada vetor a vetor em D=3 N=80, D=4 N=30, D=5 N=14: 0 pares excedem D·r·(k+1)^(r−1); pior razão 0,833 / 0,583 / 0,438. Sem contraexemplo.
- **Teoremas e uniformidade.** Reli pp. 2–4 do PDF `[LIDO — enunciados, pp. 2–4; provas não lidas]`, sha256 `2fc57e71…ad63`, igual ao citado na entrega. T2 e T7 estão como transcritos. T6 diz literalmente "if N > exp(500α√k) then the number of integers n ≤ N … is, uniformly, c_k N(1+O(1/(k log N)))": a uniformidade em k, na faixa N > exp(500α√k), é a do próprio enunciado, e o Passo 3a só usa essa faixa (k ≤ τ₅ log²M com τ₅ < (500α)⁻² dá exp(500α√k) ≤ M^{500α√τ₅} < M) e a cota superior C₀ c_k M. Conferi também 3b (k ≤ n/2 ≤ n − τ₅log²N; T2 dá k < L(n) ≤ L(M); (r−1)·log L(M) = o(log M/log log M)) e a convergência de Σ c_k (k+1)^(r−1) com c_k = exp(−(α+o(1))√k/log k). Não achei erro. Fora do que li: as provas dos três teoremas.
- **Anomalias A1 e D=5.** Contagem/N, K=2, com `rapido` do lab em escalas além das da entrega: D=2 N=5000/10000/20000 → 11,04 / 10,93 / 10,77; D=3 N=4000/8000/16000 → 41,35 / 40,91 / 40,15; D=4 N=4000/8000/16000 → 106,85 / 105,64 / 103,57; D=5 N=500/1000/2000/4000/8000 → 252,78 / 237,33 / 219,11 / 226,90 / 224,36; D=6 N=500/1000/2000 → 471,9 / 444,3 / 408,5. D=2..5 ficam limitados e sem tendência de crescimento até onde corri (o `rapido` é o do lab, validado contra meu contador nos N pequenos acima; o TETO de primos do lab é 20000). D=6 cai, sem decidir. O beta_local acima de D−1 é compatível com contagem/N oscilando em torno de constante e com a convergência vindo de cima; a cláusula 3 do critério não dispara.
- **Contexto (pergunta 10).** `prova-contexto.md` só lista fontes incluídas e exclusões do bundle; a entrega declara fora o PDF e os dois scripts legados (`25_densidade_nula_3d.py`, `19_squarefree_binomial_density.py`). Os scripts legados medem a mesma coisa por outro caminho para C-073/C-094, e a ausência deles é o que sustenta o achado 1 e 2 abaixo.

## Achados

Nenhum bloqueante. Dois maiores e três menores. Os dois maiores atingem só a §6 (proposta de nota de escopo), não a Proposição.

1. **maior — a nota de C-073 afirma como fato que o 1,44 "é inclinação de ajuste em escala pré-assintótica (N ≤ 120)".** A própria entrega (A3, `inclinacao-pre-assintotica.saida.txt`) obteve 1,3591 na janela N = 10..120, e não 1,44; o script que gerou 1,44 não está no bundle (B5). O que existe é a leitura "provavelmente pré-assintótico", não o fato. Menor conserto: na nota, trocar "é" por "pode ser" e citar 1,3591 ≠ 1,44 como não reproduzido; manter só o que é provado (densidade Θ(N^−2) condicional, logo 1,44 vale no máximo como cota superior assintótica).
2. **maior — a nota de C-094 afirma que "o expoente assintótico da densidade … é 1, e não 0,415" sem a ressalva dentro do texto proposto.** A definição de "densidade" em `19_squarefree_binomial_density.py` não está no bundle; a ressalva está na entrega, fora do bloco de nota. Se a densidade do legado não for contagem no triângulo n ≤ N, a nota é falsa. Menor conserto: pôr a ressalva dentro da nota ("sob a leitura densidade = contagem/(N²/2)"). Observação adicional: o D=2 vem do Corolário 1 publicado (p. 4), não da Proposição de T-286; a frase "sob a condição de que a Proposição da §1 passe" não se aplica a C-094, e o Corolário 1 cobre D=2 desde 1996, então D=2 não é novo.
3. **menor — §4, relação 10,806 × 10,6647.** O texto atribui a diferença a "o corolário conta com k < n e a contagem do lab inclui k = n". Isso daria diferença de ≈ N (cerca de 9 %), e o dado mostra 1,3 % (N=16000) e 1,0 % (N=20000, 10,77, medido acima): os dados apoiam que 2Σ_{k≥0}c_k conta 0 ≤ k ≤ n, ou seja, o "k < n" do enunciado é o deslize, como a §2 já suspeita. Conserto: dizer isso na §4 em vez de "relação aproximada".
4. **menor — "provas não lidas" fica de pé, mas o executor relata a leitura de pp. 15–21 e 23–25 por um revisor exploratório como `[relato]`.** Está marcado e não sustenta nada; só confirmo que a Proposição repousa em enunciados publicados lidos por dois atores (executor e eu), não nas provas. Conserto: nenhum além de manter o rótulo R2 condicional.
5. **menor — D=5 "não estabilizou" subestima o que a série mostra.** Com N até 8000, 219–227 sem tendência (acima). Conserto: atualizar a frase com a extensão, ou deixar como está, porque não altera a conclusão.

## Explicação rival

Rival barata: "o Θ(N) é só o ruído de pequenos casos e a contagem cresce devagar, p. ex. N·log log N". Excluída em duas frentes: a cota superior segue de T6/T7/T2 com a série convergente (passos 3a e 3b refeitos), e as contagens/N medidas até D=5, N=8000 não têm tendência. Rival para a redução: "o maior não-máximo não divide o multinomial": excluída por divisibilidade exata e 0 violações nos quatro contadores. A parte que o rival não alcança é a dependência de T2, T6 e T7 como teoremas publicados; essa permanece não verificada por mim além dos enunciados.

## O que não caiu

- Passos 1, 2, 4 e 5 (elementares) e a cota (★) por par (n,k).
- Passo 3a e 3b, dado que T2, T6, T7 valem como enunciados nas pp. 2–4; a uniformidade em k usada é a literal de T6.
- Contagem/N limitada em D=2..5 em escalas até 4× além da entrega; critério de morte não disparou.
- Marcadores de profundidade de leitura e de ausência de originalidade; nenhuma frase de autoria indevida; PDF com sha256 conferido.

## Oportunidades

- Registro: a Proposição de T-286 vale como cota superior com constantes ineficazes (B2); um limite efetivo a partir do artigo (provas, pp. 15–25) tornaria o resultado testável contra N ≤ 8000.
- Registro: precedência do caso multinomial (B4) segue por buscar; o D=2 já é o Corolário 1.
