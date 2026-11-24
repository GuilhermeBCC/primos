---
id: bundle:4968b8be-6556-4c41-91ac-6ebcef76e128:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:4968b8be-6556-4c41-91ac-6ebcef76e128
---

# Instrucoes

Ordem direta do dono (Guilherme) em chat em 2026-11-23: 'Sim, abrir'. Origem: RC-T-295 achado 2 e nota 'Atualizacao T-295' do lab P-007. DOMINIO FIXADO (licao de T-292 e T-295): U = V = D^(1/3) real, com b <= U testado como b^3 <= D e c <= V como c^3 <= D, em inteiros; A = D e B = floor(2001*D/1000), isto e n em (D, floor(2,001 D)], que e o caso extremo permitido por 4.1 ('A >= D, B <= 2,001D'); D percorre TODOS os inteiros de 27 a 3000 e mais D em {10^4, 10^5, 10^6, 123456, 999999, 1000000} se couber em tempo; tolerancia de ponto flutuante 1e-12 nas desigualdades com log; o rearranjo (c) se confere em aritmetica exata de coeficientes (vetor indexado por n, soma de inteiros vezes log p agrupados por primo, como em T-295 vaughan-faixas.js). Copiar estas definicoes no manifesto antes de medir. Nao escrever em dossie, fontes-externas/, fontes-legadas/, README, OBJETIVOS; quem aplica e o revisor-integrador.

DEFINICOES COPIADAS ANTES DE MEDIR (RES-T-292 4.1, letra da tarefa; nada muda depois do resultado). U = V = D^(1/3) real; b <= U testado como b^3 <= D, c <= V como c^3 <= D (inteiros/BigInt). A = D, B = floor(2001 D / 1000); n em (D, B]. c(r) = soma_{bc=r, b<=U, c<=V} mu(b) Lambda(c); beta(e) = soma_{c|e, c>V} Lambda(c). A1: b<=U, k com bk em (A,B], peso log k; A2: r<=floor(D^(2/3)) (r^3 <= D^2), k com rk em (A,B], peso -c(r); A3: b>U, e>V, be em (A,B], peso mu(b) beta(e). Lado esquerdo: coeficiente de psi(x/n) = Lambda(n). D em TODOS os inteiros de 27 a 3000 mais {10^4, 10^5, 123456, 999999, 10^6}. (a) r em 1..floor(D^(2/3)), todos; (b) e em 1..B, todos; (c) todo n em (D,B], vetor inteiro de coeficientes de log p (log p linearmente independentes sobre Q), LE = LD; (d) par ativo = coeficiente nao nulo: A3 (mu(b)beta(e) != 0) com b em (U, B/V] (b>U <=> b^3>D; b<=B/V <=> D b^3 <= B^3) e e em (V, B/U] (idem); A2 (c(r) != 0) com r^3 <= D^2. Tolerancia 1e-12 so nas desigualdades com log. CRITERIO DE MORTE (literal de tarefa.md): dispara se (a), (b), (c) ou (d) falhar em qualquer D do dominio. CONTROLES POSITIVOS declarados (devem FALHAR): sinal de A2 trocado; limite de A2 r < D^(2/3)/2; limite (a) trocado por 0,5 log r; limite (b) por 0,5 log e; faixa de b em A3 reduzida a (U, B/(2V)]. Zero de controle falho invalida o verificador. O dominio nao e alargado nem reduzido apos o resultado. A decisao de n em (D, 2,001 D] e a da tarefa; n em (D, 2D] seria mera informacao complementar.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.



Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
