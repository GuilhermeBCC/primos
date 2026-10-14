---
id: RC-T-254
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-254
ator: critico-T254-s1
severidade: menor
estado: aberta
origem: T-254
criado_em: 2026-10-14T04:01:03-03:00
atualizado_em: 2026-10-14T04:01:03-03:00
---

# RC-T-254 — T-254: mérito sustentado; reprodução independente de ranks, p95 e z; sem achado bloqueante

## Contrato e execução

Prometido: situar o mu das 5 variantes de T-249 no nulo FIX (M=1000; secundária 10000) a 10^7 e 10^8 e dizer se alguma conclusão de T-249 muda. Medido: tabela de posição, critério de morte (i)-(iii) não disparou. Lacuna: nenhuma entre contrato e medição; escopo declarado (um nulo, só m2_ec_fast, sem 10^9).

Reprodução independente (script próprio `crit254/r.js` em tmpdir, lendo `out_nulo_k.txt` e `out_comp_k.txt` brutos; comando `node r.js`): p95 tipo 7 FIX M=1000 = 2.06718e-3 (10^7) e 6.66908e-4 (10^8); M=10000 = 2.04320e-3 e 6.99617e-4; médias, sd e z idênticos a analise.txt (z guarda -0.643/+0.321, v2 -0.655/+0.317, orig 103.478/308.282, corn 95.267/284.248). Ranks: guarda e guarda+corn 732/1000 e 390/1000; v2 734 e 392; orig e corn 0; secundária 7294, 7334, 3671, 3686 de 10000. Todos iguais ao resultado.md. Pré-registro sha256(LF) `tr -d '\r' < preregistro.txt | sha256sum` = fa03050e…b2f, confere.

Rodada descartada: o log de carga e o diretório de scratch (`t254/descartado/`) mostram out_nulo_7 com 400 LEG, 1000 FIX, 400 MT (`grep -E '^(LEG|FIX|MT) ' | cut -d' ' -f1 | uniq -c`) e out_nulo_8 vazio, interrompido a 102.7 s: argumentos padrão, inválida por construção, não por resultado. A rodada válida tem 40/10000/1000 nas duas escalas. Teste de seleção: as 1000 linhas FIX seeds 1..1000 de 10^7 da rodada descartada e da válida são byte a byte iguais (`paste ... | awk`, 0 diferenças); logo escolher uma ou outra não mudaria nenhum número. Só houve uma rodada válida completa por escala.

T-253 como leitura: os valores usados (p95 FIX 2.06718e-3 e 6.66908e-4; ranks 734/392; z -0.655/0.317) conferem com o resultado.md de T-253 (concluída) e foram, de toda forma, re-medidos aqui; nenhuma afirmação depende da leitura, só a predição P3 a usa como alvo, e esta foi confirmada por medição própria. A pergunta 10 (exclusão): o build recusou as linhas de T-253; reexecutar o nulo é o caminho mais forte, não o mais fraco, e T-253 não mediria nada diferente (mesmo código, mesmas sementes). Não derruba nada.

Linguagem: "dentro do nulo" é declarado como mu indistinguível do nulo, sem reabilitar a_p; §4 ressalva que a guarda difere de v2 em 6 primos (T-249 §4). Sem "trivial/óbvio". Critério de morte aplicado como escrito (unilateral, p95 FIX, primário M=1000); bilateral e IC reportados à parte, sem substituir.

## Achados

1. [menor] Nulo condicionado em |a_p| de v2 comparado com variantes cujo |a_p| difere (orig, corn): o "fora do nulo" de orig/corn mede, em parte, erro de a_p e não só posição no nulo. O resultado.md declara o limite em §7 e herdado de T-249; z de 56 a 175 vezes o p95 torna a conclusão insensível. Menor conserto: nenhum necessário; manter a nota de §7.
2. [menor] `analise.txt` imprime `APV2 nulo: undefined` a 10^7 (formatação; o cache foi lido). Declarado em resultado.md §1. Menor conserto: nenhum.
3. [menor] `tempos_nulo_8.txt` mantém duas linhas, a primeira da rodada interrompida; declarado em §5. cpu_s final gravado 0 (defeito conhecido do Refresh), razão cpu/parede é limite inferior, declarado. Sem efeito na conclusão.
4. [menor] Afirmação em §1 "zeros de v2 em p=1 mod 3 igual a 3 nas duas escalas": conferida em `out_comp_7/8.txt` (campo v2, 3) por `grep '^VAR'`; ok, mas a 10^7 vem do comp, não do nulo. Declarado.

Nenhum achado bloqueante ou maior.

## Explicação rival

Que a coincidência de classificação decorra de o p95 FIX ser simplesmente mais folgado que o correlacionado: falso, pois é menor (razões 1.10 e 1.25) e as três variantes "dentro" ficam a 0.20-0.35 do p95, longe de qualquer fronteira; orig e corn ficam a 56-175 p95. Que seja artefato do gerador de sinais: o nulo é o mesmo de T-253 com ranks idênticos e a secundária M=10000 dá a mesma classificação; o robustez MT (T-253) não foi reexecutado como critério. Que a decomposição de T-249 mude: declarada não reavaliada, depende só dos mu, reproduzidos em 8 decimais (10 de 10).

## O que não caiu

Reprodução de ranks, p95, z e z secundário; unicidade da rodada válida; invalidade objetiva da descartada e igualdade byte a byte dos FIX 1..1000 entre as duas; hash do pré-registro; aplicação literal do critério de morte; linguagem sem reabilitação de a_p; conclusão "nenhuma conclusão de T-249 muda de sentido" no escopo dito (10^7, 10^8, m2_ec_fast, nulo condicionado em v2).

## Oportunidades

Nenhuma nova além das já sugeridas pelo executor (coluna theta sem réplica FIX; 10^9). O lançador `roda-t254.ps1` v1 ligava só o primeiro argumento; defeito de ferramenta já corrigido e declarado, sem OP necessária.
