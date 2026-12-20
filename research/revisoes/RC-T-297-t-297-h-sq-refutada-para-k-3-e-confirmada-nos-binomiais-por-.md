---
id: RC-T-297
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-297
ator: sub-wf1210-3
severidade: maior
estado: aberta
origem: revisao critica de T-297 (resultado_entregue -> em_revisao)
criado_em: 2026-12-10T22:07:43-03:00
atualizado_em: 2026-12-10T22:07:43-03:00
---

# RC-T-297 — T-297: H_sq refutada para k>=3 e confirmada nos binomiais por medicao reproduzida; escopo de H_fase e leitura do criterio de morte acima do que a entrega sustenta

Revisor: `sub-wf1210-3`, papel `revisor-critico`, ator distinto dos executores (`sub-orq1210-i`, `sub-wf1210-2`). Postura: refutar. Veredito: **nenhum achado bloqueante; severidade maxima `maior`** (escopo de uma afirmação e leitura do critério de morte). A conclusão central (H_sq da tarefa não vale para k >= 3 e vale nos binomiais) sobreviveu a reprodução independente.

## Contrato e execução

Prometido (`tarefa.md`): medir `S_sq/√N` e `S_sf/√N` para binomiais com θ ≠ 1/2 e multinomiais, em >= 5 escalas e >= 20 amostras, e testar `S_sf → (k−1)/2`-análogo e `S_sq → −ζ(1/2)(Σ√θ_j − 1)`; morte em N >= 1e13 se `S_sq` ficar a > 3 % com "erro não decrescente em log-log", ou `S_sf` não convergir. Medido (`RES-T-297`): 9 casos, 5 escalas, 20 amostras, semente 297, real e nulo.

Conferido por mim:

- `sha256sum outbox/codigo/*.js` devolve `868051f7…` e `ad7087fa…`, iguais aos do evento 000006 (a saída regenerável é a registrada).
- Linhas N₀ = 1e14 de `outbox/tabelas/decomposicao-sq-sf.saida.txt` (comando `grep -n "central k=3"` e leitura das demais): a tabela da §3 do resultado confere nos casos que li (k=3: `S_sq` 1,58010, `S_sf` 0,49346; erro 47,804 %). Comparação linha a linha do nulo com o real: lida por mim só em k=3 (47,906 vs 47,942 % em 1e13).
- **Reprodução independente, código meu** (`scratchpad/ind.js`, não é o código da entrega): `v_p` multinomial pela identidade de soma de dígitos `v_p = (Σ_j s_p(x_j) − s_p(N))/(p−1)`, em vez de Legendre; k central, N ≈ 1,25e11·k, 6 amostras, crivo até 4e6. Saída: k=2 `S_sf/√N` 0,49984; **k=3 0,49372 (entrega: 0,49346 em 1e14)**; k=4 0,49815; k=5 0,50949; k=7 0,50873; `S_sq/√N` k=3 1,58431 (entrega 1,58010). Isto fecha a lacuna declarada em §5 item 1 (o contador `v_p` de k=3 sem controle independente): um segundo contador, por outro caminho, reproduz o patamar de k=3. O contador não é o artefato.
- `node -e` sobre `fase-com-i2.js` exportado (`F([1,1,1,1,1])`, `F([1,1,1,1,1,1,1])`): `F` = 0,50936 (k=5, P1 = 0,40000) e 0,50996 (k=7, P1 = 0,42857), contra medido por mim 0,50949 e 0,50873 (6 amostras, só 1e11; sem desvio padrão calculado por mim, então a diferença de 0,0012 em k=7 não é julgada).

## Achados

1. **maior — a "predição que acertou" de H_fase (§1 item 3) é quase toda o valor padrão 1/2 e não discrimina.** Nos casos em que H_fase "acerta" (k = 2, 4, 6 e 1:2:4) `P_sf = 1/2` (`PREVISOES` da saída: 0,50000 nos quatro). Qualquer hipótese de moeda justa para a paridade acerta os mesmos oito casos; o único caso em que H_fase se separa do valor 1/2 (k=3, `P_sf = 1/3`) é o que **falha** (erro 48 %). Portanto o placar "H_fase acerta 4 de 5 multinomiais" não é evidência a favor de H_fase; a evidência é só o k=3, contra. Pior: no meu cálculo `P1` de k=5 é 0,40000 e de k=7 é 0,42857, e `S_sf/√N` medido é 0,509 e 0,509, a 27 % e 19 % de `P1` (razão medido/P1 menos 1, calculada por `node -e`: 0,27373 e 0,18704); H_fase falha também aí. Menor conserto: reescrever §1 item 3 dizendo que H_fase acerta onde `P_sf = 1/2`, coincidindo com o valor trivial, e falha em todo caso com `P_sf ≠ 1/2` (k=3, e, por minha medição, k=5 e 7).
2. **maior — a frase "S_sf/√N converge para 1/2 para k >= 3" (§1 item 2, título dos casos) está escopada a quatro casos e não deve ser lida como lei.** Os casos medidos com k >= 3 são central k=3, 4, 6 e 1:2:4. Na minha reprodução, central k=5 e 7 dão 0,5095 e 0,5087, **fora de 1/2** (a 1,9 % e 1,7 %, bem acima do desvio padrão da própria entrega, 0,0004 a 0,0007 por escala). A entrega lista os casos e não generaliza expressamente, mas "converge para 1/2, não para (k−1)/2" lido sozinho é falso em k=5, 7. Menor conserto: acrescentar "nos quatro casos medidos; o valor `F` da §5 item 2 diz que não é 1/2 em geral" e não repetir "1/2" como constante.
3. **maior — a leitura do critério de morte decide o desfecho e a operacionalização é insensível.** A letra da tarefa diz "erro não decrescente em log-log"; o executor implementou "inclinação do ajuste de mínimos quadrados de ln|erro| contra ln N ≥ 0". Nos quatro casos k >= 3 a inclinação é −0,003 a −0,001: o sinal é decidido por ruído sobre um patamar (k=3: 49,28; 48,62; 48,11; 47,91; 47,80 %), então a cláusula "não decrescente" com limiar 0 é satisfeita ou não pela segunda casa decimal da inclinação. À letra do pré-registro o critério não disparou; pelo que ele quer capturar (erro que não vai a < 3 %), disparou, e o executor diz as duas coisas e não altera o pré-registro depois do dado — isso é correto e conta a favor da entrega. O defeito é de desenho do critério, não de desonestidade. Não rebaixo nem agravo: o desfecho terminal (`falhou` por critério de morte, ou `concluida` com H_sq refutada declarada como resultado) é do integrador, e eu não o decido. Menor conserto: nenhum na entrega; o limiar de inclinação para "não decrescente" precisa de um valor com margem (por exemplo, inclinação < −0,05) ao pré-registrar; vira oportunidade (abaixo).
4. **menor — o controle nulo não é independente de H1 e a §1 item 5 já o diz.** Confirmo a declaração. O nulo sorteia a fase da parcela i=1 e reproduz o real em k=3 dentro de 0,04 pp (47,906 vs 47,942 % em 1e13), o que mostra que o patamar vem da fase e não de estrutura fina de N; não mostra que H1 vale. Aceito como declarado.
5. **menor — `A1 = H_sq` nos binomiais (§5 item 3) está registrado como coincidência numérica não verificada analiticamente.** A saída de `fase-com-i2.js` confere os cinco valores contra a coluna H_sq a 5 casas (0,60490; 0,59444; 0,59960; 0,57516; 0,38686). Para binomiais a igualdade é plausível, mas a entrega a trata como coincidência e não promove: correto, deixar assim.
6. **menor — a explicação post hoc de k=3 (`F = 0,49362`) é consistente com o meu dado fora da amostra para k=5 e 7, mas só dois pontos, 6 amostras, uma escala.** A entrega diz que um teste verdadeiro exigiria prever outro caso antes de medir; aqui a fórmula, congelada no arquivo antes das minhas medições de k=5,7, previu 0,50936 e 0,50996 contra 0,50949 e 0,50873 medidos depois. Isso é indício a favor de `F`, não confirmação: R1, minha amostra é pequena, e eu li o `F` antes de medir. Não é condição de parecer.

Gate de tautologia (papel §3): não se aplica como escrito. Nada na entrega promove fórmula fechada a R2+; `F` e H_fase são heurísticas declaradas.

## Explicação rival

Rival mais barata para "S_sq de k >= 3 não segue H_sq": o contador `v_p` multinomial estaria errado só para k >= 3. **Excluído** pela minha reprodução com contador por soma de dígitos (k=3: 0,49372 vs 0,49346) e pelo fato de `S_smooth` bater C-113 em 0,2 % nos nove casos.

Rival para "o patamar é efeito de escala finita que o ajuste log-log mascara": o erro de k=3 vai de 49,28 a 47,80 % em quatro décadas e as diferenças consecutivas caem (0,66; 0,51; 0,20; 0,11 pp, diferenças calculadas por `node -e`), ou seja, aproxima um patamar [hipotese: perto de 47,7 %, extrapolação a olho], não zero. Nada nos dados sustenta convergência a 3 %. **Excluído** como explicação do patamar; não excluído como incerteza sobre o valor limite exato.

Rival para a constante 1/2: coincidência de moeda justa (achado 1). **Não excluído** para os casos com `P1 = 1/2`; excluído em k=3, 5, 7, onde o valor medido difere de 1/2 e coincide com `F`.

## O que não caiu

- H_sq da tarefa falha em k >= 3 e vale nos cinco binomiais (erro 0,38 a 0,45 % e decrescente), por medição do executor conferida por mim em k=3 e por reprodução independente do contador.
- A conta `S_smooth = S_sq + S_sf` (identidade exata) e a concordância com C-113 em 0,2 % a 0,3 %.
- O ground truth antes do resultado (π(10⁶), π(10⁷), ζ(2), ζ(1/2), Legendre contra Kummer em k=2) e a honestidade sobre o que a validação cobre (só k=2).
- A declaração de fronteira (§6): afirma ausência só como "não estabelece ausência", marca o que foi lido (`[LIDO — só títulos e resumos]`), registra o vão de literatura e não reivindica ineditismo. Pergunta 9: nenhuma afirmação de ausência ou ineditismo ficou sem profundidade declarada. Pergunta 10: `prova-contexto.md` não exclui fonte que medisse a mesma coisa; a lista inclui RES-T-291, RC-T-291, C-113 e o lab; a literatura externa não entra no bundle e está tratada como vão (OP-1080, OP-1009).
- A recusa de promover claim e a classificação como instrumento (§6, "delta alvo honesto: instrumento").

## Oportunidades

- **Defeito de desenho de critério de morte** (achado 3): pré-registros que usam "não decrescente em log-log" operacionalizado como inclinação >= 0 deixam o sinal ao ruído quando o erro é um patamar. Encaminhado como acréscimo de evidência a uma OP existente se houver; se o planejador não achar duplicata, nova OP tipo `defeito`. Quem detecta não decide se vale.
- **Pesquisa** (achado 6): `F` previu k=5 e 7 numa amostra pequena; testar `F` contra mais casos com `P1 ≠ 1/2` (1:1:3, k=5, 7, 9) com 20 amostras e 5 escalas é o teste que a entrega disse faltar. Vira oportunidade, não condição.
