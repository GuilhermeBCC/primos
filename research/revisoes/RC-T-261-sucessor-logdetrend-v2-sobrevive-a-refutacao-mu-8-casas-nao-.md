---
id: RC-T-261
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-261
ator: critico-T261-s1
severidade: menor
estado: aberta
origem: revisao critica avulsa
criado_em: 2026-10-14T13:42:04-03:00
atualizado_em: 2026-10-14T13:42:04-03:00
---

# RC-T-261 — sucessor logdetrend v2 sobrevive a refutacao; mu 8 casas nao resolve efeito de v3

## Contrato e execução

Prometido: o sucessor (cornacchia_v2 + compute_ap_fast_v2 + v3 como desempate) acerta a_p da força bruta em todos os 16891 primos p≡1 mod 3, 13≤p≤4e5, e dá mu_linear a 1e8 igual ao v2 de T-245. Conferi eu mesmo, com comando:

- Oráculo independente: `teste-logd-v2.cpp` só chama `compute_ap_fast_sucessor` e `compute_ap_fast_v3`; o oráculo é soma de Legendre por tabela de quadrados (e Euler, p≤30000), sem tocar no código testado. Diff (`diff` com CR removido) contra `T-257/.../teste-sucessor.cpp`: só id, comentários e o `#include`.
- `compute_ap_fast_sucessor`: sha256 do corpo (da linha de definição ao primeiro `}` em coluna 0, CR removido) = `189323f0...` no sucessor e em `research/evidencias/m2_ec_fast_v2.cpp`. Idem `cornacchia_v2`, `compute_ap_fast_v2`, `compute_ap_fast_v3` (hashes parciais a13d17ec, 22c812cf, 65bbe6cf iguais nos dois arquivos).
- `main`: `diff` de `main` do sucessor contra a cópia de T-211 (`codigo-recuperado/m2_ec_logdetrend.cpp`) dá exatamente 3 trechos: `MAX_P=MAXP_VAL` e duas chamadas `compute_ap_fast_sucessor`. `MAXP_VAL` tem padrão 1e9 (`#ifndef`).
- Reexecução: `g++ -O2 -std=c++17 -I . teste-logd-v2.cpp` em tmpdir, `./teste 400000` (g++ 15.2, parede 63 s sob máquina cheia): GT pi(1e6)=78498 OK; N=16891, certos 16891, errados 0, abstenções 0, desempates v3 = 2, Euler 0 discordâncias em 1609, Hasse 0 violações. Reproduz a tabela de `teste_4e5_sucessor.txt`.
- O 1e8 (~10 min por corrida) NÃO foi reexecutado por mim; o julgamento de mu usa as saídas brutas entregues e a regra de resolução.

## Achados

1. [menor] A afirmação "v3 não desloca mu" é sustentada só como limite, não como medição: a diferença impressa é 0 nas 8 casas, mas o efeito previsto (~1,5e-9) está abaixo da resolução; o resultado.md §6 já diz isso e apoia-se em |dS2|<0.02 ⇒ |dmu|<3.5e-9<1e-8. O limite de 1e-8 do critério é respeitado, mas a frase "não desloca" deve ler "desloca menos que 3.5e-9". Menor conserto: ao integrar, o sidecar escreve a cota, não a igualdade.
2. [menor] O harness chama a função diretamente; que o `main` chame a mesma sai do diff (conferido acima, 3 trechos), não do teste. Já declarado em §3.
3. [menor] Tempo 1e8 [relato: resultado.md §5, 634.8 s contra 333.1 s de T-245] é atribuído à carga concorrente; CPU não medida. Não é critério; fica sem conclusão sobre desempenho.

## Explicação rival

Teste contaminado (oráculo compartilhando código com o testado): excluída pelo código acima. a_p certo mas main errado: excluída pelo diff de main. Igualdade de mu por insensibilidade da métrica: é a rival viva para o ponto de v3, e por isso o achado 1 — mas v3 age em só 2 primos de 5,76e6, então mu não poderia mesmo mudar, e a evidência de v3 é o teste primo a primo.

## O que não caiu

Os 16891 primos (reexecutado), identidade das quatro funções com `m2_ec_fast_v2.cpp`, escopo do diff de main, e o critério de morte não disparado. Gate de tautologia: não se aplica (não há fórmula fechada nova; a_p é contagem de pontos comparada a força bruta, e p não-primo não é objeto). Limites declarados e honestos: primo a primo só até 4e5; 1e9 não rodado; p≡2 mod 3 e p=7 fora de faixa. Perguntas 9 e 10: sem alegação de ausência/ineditismo; exclusões do bundle não mudariam a conclusão (conferi fontes por hash, não li prova-contexto linha a linha).

## Oportunidades

Aplicar o mesmo sucessor a `m2_ec_psiE` e `m2_ec_detrended` (já em §9 do resultado). Nada bloqueante.
