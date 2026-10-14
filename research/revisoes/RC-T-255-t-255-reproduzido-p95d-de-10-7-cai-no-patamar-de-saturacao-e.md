---
id: RC-T-255
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-255
ator: critico-T255-s1
severidade: menor
estado: aberta
origem: revisao critica avulsa
criado_em: 2026-10-14T09:08:03-03:00
atualizado_em: 2026-10-14T09:08:03-03:00
---

# RC-T-255 — T-255 reproduzido; p95D de 10^7 cai no patamar de saturacao e o criterio e fraco por construcao

## Contrato e execução

Prometido: com theta_lin por réplica no nulo FIX (M>=1000), `delta = |theta_lin(orig)-theta_lin(v2)|` vs p95D de `|theta-mediana|`; morte se delta > p95D em 10^7 ou 10^8. Medido, e recomputado por mim com script próprio no scratchpad (`node scratchpad/r.js` sobre as linhas `^FIX ` de `outbox/tabelas/out_nulo_{7,8}.txt`, coluna theta, p95 tipo 7): p95D = 0,28207 / 0,28782 (10^7, M=1000/2000) e 0,18456 / 0,18907 (10^8); réplicas com D>=delta 657/1000 e 718/1000; sd 0,13676 (10^7) e 0,09276 (10^8); todos idênticos a `stats_{7,8}.txt`. Pré-registro: `preregistro.txt` tem sha256 5dc212cd... (`tr -d '\r' < preregistro.txt | sha256sum`), mtime 08:49:13 anterior a `nulo.cpp` 08:49:21 e aos exe 08:49:32 (`ls -l --time-style=full-iso` no tmpdir da tarefa). Repetição: `diff` das saídas `out_nulo_k` vs `_rep` filtradas devolve só a linha "Tempo total". Critério de morte, como escrito, não dispara.

## Achados

1. **menor — p95D de 10^7 coincide exatamente com o patamar de saturação.** `1,2000 - mediana = 0,28207` (M=1000) e `0,28782` (M=2000), idênticos ao p95D reportado; D>=patamar em 55/1000 réplicas (11 saturadas no teto, resto cauda esquerda). O p95 é, portanto, lido sobre um platô, e o limite superior do IC de M=2000 (0,28782) é o próprio p95D. Sensibilidade (meu script): tratar as 11 (M=1000) saturadas como censuradas acima (qualquer valor 1,3 a 3,2) leva p95D a 0,30195 (+7 por cento); descartá-las leva a 0,27112 (-4 por cento); a 10^8 (0 saturadas em 1000) o efeito é <=0,0003. O viés é para baixo e, como a morte dispara com delta > p95D, **favorece disparar a morte**, ou seja, é conservador para a conclusão da entrega; e delta/p95D é 0,18, folga de ~5,7 vezes. **Não muda o veredito.** O resultado já declara a saturação (§5) mas diz "nao ha razao para o p95D mudar o sinal"; o número acima é a medida que faltava. Menor conserto: citar p95D = 0,28207 como piso (censurado) e o intervalo [0,271; 0,302].
2. **menor — o critério tem pouca potência por construção, e a linguagem já recua corretamente.** delta compara duas realizações que compartilham quase todos os sinais, contra a dispersão de realizações independentes (e de |a_p| de v2, não do original); passar é quase garantido mesmo se theta discriminasse. O resultado.md §0, §6 e a proposta 1 dizem exatamente isso ("ausência de evidência de discriminação", "não é potência nem equivalência"). Sem excesso de linguagem; o título diz só que o critério de morte não dispara. Delta com 4 casas (erro <=1e-4) é desprezível frente a 0,03 a 0,05. Ressalva: a frase "compatível com theta não discrimina ... medido com sementes independentes" está no limite; fica de pé como compatibilidade. Menor conserto: nenhum além do já escrito.
3. **menor — errata de roda-t255.js não altera resultado.** A vírgula decimal afetou só `cpu_s_ultima_leitura_em_execucao` da 1a corrida (`tempos_7.txt`: NaN, informativo, OP-440); as saídas `out_nulo_*` vêm do executável, e a repetição (2a corrida, com CPU medido) reproduz a 1a salvo o tempo (item de repetição acima). A errata está declarada no cabeçalho.

## Explicação rival

A mais barata: o criterio passa porque original e v2 quase não diferem em sinais, não porque theta seja cego ao que difere. Isso não foi excluído e a entrega não afirma excluí-lo (limite i-iii e proposta 1, que traz critério de morte). Outra rival, artefato da grade com platô: testada no achado 1, não inverte o veredito. Pergunta 9: nenhuma afirmação de ausência/ineditismo sobre fonte externa; a comparação com T-245/T-253 é por comandos nomeados (`CONTROLE LEG`, `CONTROLE FIX mu`), conferi stats_7.txt. Pergunta 10: exclusão de `T-253/out_nulo_{7,8}.txt` por teto de bytes; o controle usa `stats_prim` e não mede nada diferente.

## O que não caiu

Reprodução numérica integral de p95D, frações, sd e contagem de saturadas (23/2000 a 10^7, 2/2000 a 10^8 batem com meu script); pré-registro anterior às corridas e ao compilado; controles (GT, SEED0, LEG 40/40, mu FIX = T-253, repetição); veredito "morte não dispara" robusto à censura da grade. Estado `passou` = execução, e a entrega diz isso.

## Oportunidades

A saturação já está em `propostas.md` como oportunidade (item 2); a potência de theta com deriva injetada é a proposta 1. Nada a acrescentar.
