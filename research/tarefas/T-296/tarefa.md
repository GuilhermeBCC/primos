---
id: T-296
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-296
estado_operacional: resultado_entregue
papel: agente-cientifico
lab: research/labs/p007-lei-parabolica-r3
classe: pesquisa
prioridade: 3
criterio_de_morte: Morre se, no dominio fixado nas instrucoes, (a) existir r <= floor(D^(2/3)) com |c(r)| > log r + 1e-12; ou (b) existir e com |beta(e)| > log e + 1e-12; ou (c) algum n em (D, floor(2,001 D)] tiver coeficiente de psi(x/n) diferente entre o lado esquerdo e a soma dos tres lados direitos; ou (d) existir par ativo (coeficiente nao nulo) de A3 com b fora de (U, B/V] ou e fora de (V, B/U], ou de A2 com r > D^(2/3).
criado_em: 2026-11-24T01:38:55.195Z
atualizado_em: 2026-11-24T01:48:46.863Z
---

# T-296 — Conferir por comando as cotas de coeficiente e o rearranjo da decomposicao de Vaughan de RES-T-292 secao 4.1

## Objetivo

Conferir por enumeracao exata, com as definicoes copiadas de RES-T-292 secao 4.1, quatro afirmacoes que seguem sem comando (RC-T-295 achado 2): (a) |c(r)| <= log r para c(r) = soma_{bc=r, b<=U, c<=V} mu(b)Lambda(c); (b) |beta(e)| <= log e para beta(e) = soma_{c|e, c>V} Lambda(c); (c) o rearranjo soma_{n em (A,B]} Lambda(n)psi(x/n) = [soma A1] + [soma A2] + [soma A3], com os conjuntos de indices escritos em 4.1 (A1: b<=U, k com bk em (A,B]; A2: r<=D^(2/3), k com rk em (A,B]; A3: b>U, e>V, be em (A,B]), vale coeficiente a coeficiente em cada n; (d) os pares ativos de A3 caem em b em (U, B/V] e e em (V, B/U], e os de A2 em r <= D^(2/3). Dar tambem a prova escrita curta de (a) e (b) (desigualdade triangular contra soma_{c|r} Lambda(c) = log r).

## Instrucoes

Ordem direta do dono (Guilherme) em chat em 2026-11-23: 'Sim, abrir'. Origem: RC-T-295 achado 2 e nota 'Atualizacao T-295' do lab P-007. DOMINIO FIXADO (licao de T-292 e T-295): U = V = D^(1/3) real, com b <= U testado como b^3 <= D e c <= V como c^3 <= D, em inteiros; A = D e B = floor(2001*D/1000), isto e n em (D, floor(2,001 D)], que e o caso extremo permitido por 4.1 ('A >= D, B <= 2,001D'); D percorre TODOS os inteiros de 27 a 3000 e mais D em {10^4, 10^5, 10^6, 123456, 999999, 1000000} se couber em tempo; tolerancia de ponto flutuante 1e-12 nas desigualdades com log; o rearranjo (c) se confere em aritmetica exata de coeficientes (vetor indexado por n, soma de inteiros vezes log p agrupados por primo, como em T-295 vaughan-faixas.js). Copiar estas definicoes no manifesto antes de medir. Nao escrever em dossie, fontes-externas/, fontes-legadas/, README, OBJETIVOS; quem aplica e o revisor-integrador.
