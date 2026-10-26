---
id: RC-T-268
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-268
ator: critico-T268-s1
severidade: menor
estado: resolvida
origem: revisao critica avulsa
criado_em: 2026-10-26T12:22:47-03:00
atualizado_em: 2026-10-26T12:28:16-03:00
---

# RC-T-268 — T-268 sobrevive a refutacao: criterio de morte nao dispara; oraculo 0/25 e por construcao e 486644 nao esta ligado ao sentinela de T-248/T-259

## Contrato e execução

Prometido (tarefa.md, pré-registro): medir f+ do psiE original e de v2 em x>=1/2 e x<1/2 a 10^8, classificar as discordâncias primo a primo e só atribuir causa se A1-A4 valerem. Medido (conferido por mim): `sha256sum` do pré-registro e dos 5 códigos congelados bate com `tabelas/congelamento.txt` (6 de 6, após `tr -d '\r'`); `node codigo/stats-t268.js agrega` e `... orac` rodados sobre cópia de `cmp_chunks.txt`, `ap_chunks.txt` e `orac.txt` em tmpdir reproduzem `stats_t268.txt`, `stats_orac_t268.txt` e `orac_lista.txt` byte a byte (diff vazio nos 3). Motor: node, o do ambiente; a recompilação do C++ não foi refeita por mim (a execução de 172 s a 10^8 não é pré-condição de parecer; o agregador sobre as saídas brutas é o que foi conferido). Aritmética própria sobre `stats_t268.txt`: v2 x>=1/2 neg 959592 - orig neg 472943 = 486649 = 486644 (zero no lugar) + 4 (sinal trocado) + 1 (valor diferente, p=19399069, que no original cai em x<1/2 com -4078 e em v2 em x>=1/2 com -4723; explica n 960528 contra 960527); pos 960401 - 4 = 960397. A diferença de f+ 0,67004 contra 0,50021 reconcilia exatamente. Matriz: os 486644 zeros têm v2 nas classes -c0 (416622) e -c1 (70022), ambas de a_p negativo; portanto 486644 de 486644 têm v2 negativo, e f+ orig = 960401/(960401+472943) = 0,67004 é censura de negativos. O critério de morte (a,b,c) foi aplicado como escrito e não dispara; A2 = 0,856 falha e o texto diz "compatível". Nenhuma afirmação de ausência ou ineditismo sobre fonte externa; as internas (T-249, T-266) são dado prévio declarado no pré-registro.

## Achados

1. **menor** — o oráculo "v2 25/25, original 0/25" é por construção: os 25 primos são os 5 não nulos e 20 zeros-no-lugar, todos escolhidos entre primos em que original e v2 DISCORDAM, e as duas versões não podem estar ambas certas ali; só "v2 certo" é informação, e "original errado" já se sabia pela definição da lista. O pré-registro declara a seleção (1 de cada 10 listados, teto de 300 por tipo por pedaço); o resultado.md §3.4 não diz que o 0/25 é tautológico. O oráculo também não toca nenhum primo concordante, então não mede v2 fora das discordâncias (resultado.md já recua para o relato de T-257/T-260). Menor conserto: acrescentar a §3.4 a frase "0/25 do original decorre de a seleção ser feita entre discordâncias; a informação é v2 25/25". Não altera a conclusão.
2. **menor** — o resultado.md não liga os 486644 zeros-no-lugar ao sentinela de falhas já registrado: T-248 resultado.md linha "Sentinela do programa (OP-152)" e T-259 ("Soma de `fail` ... = 486644") medem as mesmas 486644 falhas de a_p devolvidas como 0. Conferido por `grep -n 486644` em T-248/outbox/resultado.md e T-259/outbox/resultado.md (grep -E, sem -i, sem -F; denominador: dois arquivos nomeados; controle positivo: as próprias linhas encontradas). A medição nova está correta e a conclusão de T-268 sobrevive, mas não é ineditismo declarado, e a contagem "486644 com v2 negativo" é consequência de dado já visto. Menor conserto: citar T-248/T-259 em §3.2 e dizer que T-268 acrescenta a classificação por tipo e por classe de v2, não a contagem.
3. **menor** — resultado.md §4 diz que o viés vem de "remoção de a_p negativos" mas a contagem de negativos entre os 486644 (todos, por 416622+70022) não está escrita; deriva-se da matriz. Menor conserto: escrever a identidade 959592 - 472943 = 486644 + 4 + 1.
4. **observação para o integrador (não é achado de mérito)** — âncora de ordem pré-registro -> corrida: `congelamento.txt` mtime 2026-10-14 19:40:51, `carga.txt` "antes" 19:41:32, mas o commit git que contém o pré-registro é `bd001383` de 19:42:10 (autocommit), 38 s depois do início da corrida; o git sozinho não prova a ordem, quem a prova são os mtimes e o `gera-copias.log` (19:40:59) e o hash do congelamento. Lease de execução readquirida após 12 dias: a medição é de 2026-10-14 e as saídas estão completas (40 de 40 pedaços, 25 de 25 primos); conformidade da lease é do integrador.

## Explicação rival

Rival 1: o viés de f+ do original seria troca de sinal. Excluída: 4 sinais trocados contra 486644 zeros; a reconciliação aritmética acima fecha sem sinal. Rival 2: v2 teria viés simétrico que "colorisse" a comparação (v2 tendente a negativo). Pouco provável: f+ v2 em x>=1/2 = 0,50021, dentro do IC95, mu v2 = 0,00013127 (CTL3, bate com T-249) e o oráculo de 25 primos o confirma onde discordam; limitação: o oráculo só toca discordâncias (achado 1). Rival 3 (mecanismo): a classe zerada não é só -c0 com s<=t (A2 = 0,856; 70022 em -c1; o original acerta 63574 primos da classe -c0 de v2). O texto não afirma mecanismo e marca a hipótese de que a cornacchia original devolve s>t em parte dos primos como "[hipótese, nao medida]" (§3.3); conferido por leitura do texto. Não excluída, e foi declarada como não excluída.

## O que não caiu

- Critério de morte: f+ orig 0,67004 em [0,66;0,68]; f+ v2 0,50021 em IC95; zeros v2 em p=1 mod 3 = 1 (p=7). Não dispara.
- Controles CTL1-CTL6 e o agregador reproduzido por mim (diff vazio).
- A afirmação de que a regra pré-registrada não permite atribuição causal: A2 = 0,856112 contra limiar 0,98 fixado antes de rodar; o texto usa "compatível".
- O escopo de f+ por faixa: resultado.md §2 já diz que o original não é 2/3 plano (0,825-1,000 nas faixas 50-89, 0,4991 na faixa 90, 0,5613 na 95) e que só o agregado é ~2/3; a previsão "2/3 em x>=1/2" de RC-T-266 vale no agregado e a entrega o escopa.
- Limites declarados: sem 10^9, só D=7, IC normal, sem modelo nulo.

## Oportunidades

- A proposta do executor (extrair (s',t') da cornacchia original e testar se a classe zerada é -(2s'+t')) nasce direto de A2 e da matriz; ver decisão em `propor.js confirmar`.
- Os 63574 primos em que o original acerta na classe -c0 de v2 contradizem por si a leitura "o guarda nunca testa -c0" de RC-T-266 em sua forma literal; vai para a proposta, não para bloqueio.
