---
id: RC-T-246
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-246
ator: critico-T246-s1
severidade: menor
estado: aberta
origem: revisao critica avulsa
criado_em: 2026-10-13T13:01:39-03:00
atualizado_em: 2026-10-13T13:01:39-03:00
---

# RC-T-246 — T-246: v3 sobrevive; escopo de D e nao-cubo sem cota sao ressalvas menores

## Contrato e execução

Prometido (`outbox/resultado.md`): v3 = `a_p` de `y^2=x^3+7` igual à força bruta em 1609 primos `p=1 mod 3`, `13<=p<30000`, sem contar pontos, e em 4783 até 10^5. Medido por mim em cópia no tmpdir do sistema (g++ -O2 -std=c++17, fontes copiadas da outbox sem alteração): `teste 100000` reproduz `total=4783 divergencias=0 oraculos_discordam=0`, `ALVO total=1609 divergencias=0`, `p=13: 7/7`, `p=181: -26/-26`. Lacuna: nenhuma entre contrato e medição. Rigor R2 declarado é adequado (sem prova formal; fórmula "de memória", declarada NÃO LIDA — a profundidade da leitura está nomeada, AGENTS.md §2.11 cumprido).

Ataques e respostas (comando: driver `crit.cpp` em tmpdir, inclui `compute-ap-v3.cpp` da outbox e força bruta por tabela de quadrados):
1. Fora da amostra de calibração: `crit 1001 100000 1` → `tot=4704 bad=0` (4704 = 4783 − 79, confere com o número do executor). A calibração escolheu entre 4 variantes (2 bits), então o sobreajuste possível é desprezível frente a 4704 acertos exatos.
2. Curva: `fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp` linha 95 `const i64 D=7;` e linhas 101–102 `rhs = x^3 + D`: é a mesma curva `y^2=x^3+7` (conferido por `grep -n` no fonte).
3. Faixa disjunta: `crit 100000 200000 4` → 1051 primos (1 em cada 4), 0 divergências, 0 violações de Hasse (`a_p^2 > 4p`). Extra: com `-DT246_D=5` e `-DT246_D=3`, mesma variante, faixa 1001..20000, 1044 primos cada, 0 divergências.
4. Laço do não-cubo: menor não-cubo `g` máximo observado = 17 (p=132541) em [100000,200000] e 17 (p=39199) em [1001,100000]; termina sempre para p primo (existe não-cubo). Sem cota provada, mas sublinear na prática.
5. Não é força bruta: li os 5 laços de `compute-ap-v3.cpp`; nenhum percorre `x` em `[0,p)`; reduzida de Gauss limitada a 200 iterações, laços de 6 unidades.

## Achados

1. **menor** — Escopo de `D` e aviso de §5/§4 subestimam o que se sabe: o texto diz "o sinal/conjugação depende de D" e "outros D não testados". Medi D=3 e D=5 (1001..20000) com a variante calibrada em D=7: 0 divergências. Conserto: registrar como observação datada que a variante 1 também vale para D=3,5 nessa faixa; manter a ressalva sobre outros D e sobre y^2=x^3+Dx.
2. **menor** — Laço do não-cubo sem cota (já admitido pelo executor). Observado ≤17 até 2·10^5. Conserto: nomear a cota como lacuna (sem citar teorema de memória) ou impor limite e devolver 0.
3. **menor** — Domínio numérico não declarado: `ez_norm(b)` com `b={p,0}` é `p^2` em `i64`; transborda para `p > ~3,0e9`. O alvo de `m2_ec_fast` chega a 10^9 (`MAX_P=1000000000LL`), onde ainda cabe (10^18 < 9,2e18), mas a v3 não foi testada acima de 10^5 nem a faixa de validade foi escrita. Conserto: declarar "validade de overflow até ~3e9; testada até 10^5 (e 2·10^5 amostrada pelo crítico)". Aritmética de limite: leitura do código, não medida.
4. **menor** — O "tempo por chamada" (2,295e-06 s) é informativo; minha reexecução deu 2,118e-06 s (`teste 100000`), mesma ordem. Sem consequência.

Nenhum achado bloqueante nem maior.

## Explicação rival

Rival mais barata: o teste passaria se a fórmula fosse uma identidade vazia que não depende de `p` primo. Gate de tautologia: a v3 depende de `chi=(4D)^((p-1)/6) mod p`, de `pi` de norma `p`, e devolve 0 fora do domínio; a concordância em 4704+1051 primos (e dois oráculos independentes entre si) em valores de `a_p` que variam em sinal e módulo não é compatível com polinômio de baixo grau em `p`. Não rodei `p` composto como gate formal (devolve 0 por falha de `v3_raiz_w`/`v3_pi` quando não há raiz). Rival "a variante foi escolhida para casar" excluída pelo ponto 1 acima. Rival "oráculo tem o mesmo erro": ambos oráculos usam a definição direta de contagem em `y^2=x^3+7` (tabela de quadrados e critério de Euler), e Hasse nunca violado.

## O que não caiu

Igualdade com força bruta exata em 4783 primos (reproduzida), fora da amostra de calibração em 4704 (reproduzida), em faixa disjunta 10^5..2·10^5 amostrada (1051), p=13 e p=181; a curva é a de `m2_ec_fast.cpp`; a v3 não usa [N]P=O nem candidatos. Estado `passou`/R2 sustentado; não promove teorema.

## Oportunidades

Teste da v3 em 10^9 contra a v2 e checagem do `a_p` em `y^2=x^3+Dx` (Z[i]) são pesquisa à frente; propostas abaixo se couberem (sem critério de morte do executor não crio tarefa).
