---
id: RC-T-262
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-262
ator: critico-T262-s1
severidade: menor
estado: aberta
origem: revisao critica de T-262
criado_em: 2026-10-14T14:26:34-03:00
atualizado_em: 2026-10-14T14:26:34-03:00
---

# RC-T-262 — T-262 sobrevive a refutacao: absorcao algebrica confirmada, criterio de morte (ii) dispara; ressalvas de escopo


## Contrato e execução

Prometido (`tarefa.md`): medir a fração F de réplicas FIX em que `|theta_lin(com deriva) - theta_lin(sem deriva, mesma semente)|` supera o p95D de T-255, em 10^7 e 10^8, para deriva aditiva de tamanho `mu_inj` por primo; morte se (i) F > 5 por cento em `mu_inj = mu(original)` ou (ii) F dentro de 3 pontos de F(0) em toda a grade. Medido: F = 0 de 1000 em todos os `mu_inj > 0`, nas duas escalas (variante A); ramo (ii) dispara; controle positivo C (mu não recalculado) responde. Lacuna: nenhuma entre contrato e medição; as lacunas são de escopo da leitura (achados 1 a 3).

Conferido por mim (motor: node v26.7.0; denominador: 10000 pares com deriva por escala em `out_{7,8}_A.txt`):

- Prova da absorção, escrita a partir de `theta_de` e `amostras_deriva` (`outbox/codigo/nulo-t262.inc`, cabeça de `nulo-t255.inc`): a amostra no primo `p_i` é `s2r(x) = soma_{j<=i}(v_j + m) = S0(x) + m*pi_x`, onde `pi_x = total` conta primos processados até o ponto; `mu = S2/total = mu0 + m` com `total = pi(MAX_P)`. Em `theta_de`, `d = s2r - mu*pi_x = S0 + m*pi_x - (mu0 + m)*pi_x = S0 - mu0*pi_x`, igual ao caso sem deriva para todo `x`, todo `a` da grade e toda janela. Logo o custo e o argmin são iguais em aritmética exata. **Absorção confirmada**; vale para qualquer `m` constante por primo e não usa nenhuma propriedade dos `a_p`.
- Comando: `node` sobre `tabelas/out_{7,8}_A.txt` (script em tmpdir): 10000 de 10000 pares com `|theta_com - theta_sem|` exatamente 0 (comparação numérica sobre o texto de 6 casas) em cada escala.
- `node codigo/stats-t262.js tabelas <k> ../../T-255/outbox/tabelas/out_nulo_<k>.txt ../../T-255/outbox/tabelas/stats_<k>.txt x` reproduz `stats_7.txt` e `stats_8.txt` linha a linha; o único `diff` é o caminho de `stats_<k>.txt` de T-255 impresso na linha do p95D (bundle contra repositório).
- Pré-registro: `tr -d '\r' < tabelas/preregistro.txt | sha256sum` = `f7c0e7b108469aaf54db10656381b9bf452dbab71e88cc5fe719a9e61ade074e`, igual ao gravado em `preregistro.sha256.txt`.
- Teto (OP-933), recomputado do zero a partir das linhas `BASE`: a 10^7, mediana 0,9179295, p95D 0,2820705 e `1,2 - p95D = 0,9179295` iguais a 1e-16; 11 réplicas base no teto, e `D[947..951]` são todos 0,2820705 (o índice tipo 7 do p95 é 949,05, dentro do empate). C em `mu_orig`: 1000 de 1000 réplicas no teto, F = 0,500. A 10^8: nenhuma réplica base no teto, `1,2 - p95D = 1,01544`, F de C = 0,842 com 1000 de 1000 no teto. Confere com `resultado.md` §5.

## Achados

1. **menor — o texto diz "sugere que o teto participa" onde a medição mostra identidade; e o fato já estava em RC-T-255.** A 10^7, p95D não é "parcialmente determinado" pelo teto: ele é a distância mediana-teto, lido sobre um empate de 11 réplicas saturadas (RC-T-255 achado 1 registrou isto em 2026-10-14, e `resultado.md` §5 não o cita). Não altera a conclusão da variante A (`Delta = 0` independe do limiar). Menor conserto: trocar "sugere" por "coincide exatamente (1e-16; empate de 11 réplicas)" e citar RC-T-255.
2. **menor — "propriedade medida" é propriedade derivada com checagem numérica.** O ramo (ii) dispara por identidade algébrica (acima), não por amostragem; F = 0 exato em 10000 pares é a consequência esperada de uma identidade, e `resultado.md` já diz "por construção algébrica". A fórmula da tarefa ("passa de ausência de evidência a propriedade medida") fica melhor descrita como "propriedade provada, com verificação de implementação". Passou no gate de tautologia no sentido útil: o alvo (F) é de fato tautológico para A, e a entrega o declara, não o vende como achado estatístico. Menor conserto: uma frase no §4.
3. **menor — a consequência declarada precisa do escopo "deriva constante por primo" e não deve ser lida como lacuna nova de T-245/T-255.** "A igualdade de theta_lin entre original e v2 não é evidência de mesma deriva" é correta para deriva `m` constante por primo (a que a tarefa pediu). Mas `mu_linear` já é a estatística que enxerga esta deriva e T-245 a reporta (original 0,1257 contra v2 -0,00074; `resultado.md` §3 cita `mu_linear` de T-245), portanto a diferença de deriva entre original e v2 já era conhecida por outro canal. O que o resultado muda em T-245/T-255 é a leitura de "theta não discrimina" (ausência de poder passa a ser invariância exata a este tipo de deriva), não o conteúdo medido. A absorção não cobre deriva que dependa de `p` (por exemplo `~C/log p` ou viés por classe de resíduo): `resultado.md` §10 e §8 recuam corretamente. Menor conserto: escopar a frase do §4 com "constante por primo, `mu` reportado separadamente por T-245". Em `artigos/` e `research/claims`/`labs`: `grep -rl "theta_lin\|θ_lin"` não encontra a expressão (denominador: raízes `artigos`, `research/claims`, `research/estudos`, `research/labs`, `research/evidencias`; algumas podem não existir; controle positivo: o mesmo grep sobre `research/revisoes` encontra RC-T-255). A grafia pode variar (`theta`, `θ`), então não afirmo ausência: apenas aponto que não vi uso no artigo.

Nenhum bloqueante.

## Explicação rival

A mais barata: F = 0 é bug (deriva não entrou) ou o instrumento é surdo. Excluída por (d) `mu_inj = 0` com caminho idêntico, (e) deriva realizada em `mu` até 7e-13 do injetado, e C/W (mesmas amostras, `mu` da réplica sem deriva) respondendo até 50 por cento e 100 por cento. Segunda rival: a forma injetada é trivialmente absorvida e a tarefa não a pedia. Resposta: a tarefa pediu "deriva linear injetada de tamanho mu_inj por primo" e o `Instruções` já antecipa "theta_lin subtrai mu*pi, entao a deriva linear deve ser quase invisivel"; A injeta exatamente isso. O que a tarefa pode ter subespecificado é o tipo de deriva de interesse científico (a de `a_p` enviesados do original, possivelmente dependente de `p`), e a entrega o diz no §4, §8 e §10. Terceira: B (sinais) mistura ruído com deriva e não separa; a entrega declara.

## O que não caiu

A prova de absorção; F = 0 exato (10000 pares por escala); o critério lido como escrito (ramo (i) não dispara, (ii) dispara); controles (a) a (f) coerentes com as tabelas; reprodução integral de `stats-t262.js`; sha256 do pré-registro; o mecanismo do patamar de C (50,00 por cento e 84,20 por cento) recomputado; a curva de potência de W e a razão p95D_W/p95D = 1,0249 a 10^7.

Rito (pergunta 6): a corrida ter ocorrido com a tarefa em `reivindicada`/`bloqueada` (OP-935; eventos 000005 a 000008) é questão de **conformidade**, não de mérito: o que importa ao mérito é o pré-registro anterior às saídas (verificado) e o código/saídas regeneráveis. Registro, sem julgar, para o integrador. A data do pré-registro é autodeclarada pelo executor; não encontrei âncora externa e isso não muda o mérito, pois as predições P1 a P4 teriam sido confirmadas pela álgebra de qualquer modo.

## Oportunidades

Nenhuma nova: a saturação é OP-933; o defeito de lease é OP-935; a questão de deriva dependente de `p` (que seria o teste informativo para o original) não é exigida como condição deste parecer, e quem a propuser deve fazê-lo pelo protocolo.
