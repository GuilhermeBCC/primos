---
id: bundle:a74084f0-927e-449d-92f1-bb0ef1b69bb6:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:a74084f0-927e-449d-92f1-bb0ef1b69bb6
---

# Instrucoes

Ordem direta do dono (Guilherme): 'continue' com OP-932, OP-928, OP-899 (2026-10-14). Origem: OP-899 (ler inteira). Base: T-239 (compute-ap-sucessor.cpp), T-235 (cornacchia-sucessor.cpp), T-246 (compute-ap-v3: resolve p=13 e 181 — avalie incluir e declare), T-245, T-249, T-254. Entregar o .cpp na outbox com instrução para o integrador colocá-lo em research/evidencias/ com sidecar e .log.md. Manifesto com origem_estado de todos os .cpp antes do primeiro build (OP-921). Scratch em tmpdir; g++; sem python.


### Montagem e PRE-REGISTRO por cientifico-T257-s1 (2026-10-14, etapa 0, ANTES de qualquer build ou medicao)

Natureza: engenharia de sucessor + verificacao computacional; sem afirmacao de novidade matematica (portao de precedencia nao se aplica). O mesmo ator monta e executa e nao julga a entrega. g++, sem python; scratch e binarios em tmpdir do sistema; scripts em arquivo.

**Entrega.** Um arquivo novo `outbox/codigo/m2_ec_fast_v2.cpp`: copia de m2_ec_fast.cpp com (1) `cornacchia` substituida por `cornacchia_v2` (T-235, verbatim), (2) `compute_ap_fast` substituida por `compute_ap_fast_v2` (T-239, verbatim, mais o desempate v3 abaixo), (3) `MAX_P` configuravel por `-DMAXP_VAL` (padrao 10^9 como no original), nada mais em main. Mais `outbox/codigo/teste-sucessor.cpp` (oraculo e harness: `#define main` para incluir o sucessor) e scripts de build/execucao; instrucao de aplicacao ao integrador em resultado.md.

**Decisao sobre v3 (T-246), tomada ANTES de rodar.** Incluir `compute_ap_fast_v3` APENAS como desempate: a funcao do sucessor e `compute_ap_fast_v2`; quando v2 devolve 0 por ambiguidade (2 ou mais candidatos sobreviventes, p>=13, p%3==1), consulta v3 e aceita o valor SOMENTE se estiver entre os sobreviventes de v2; senao devolve 0 (nunca palpite). Razoes: (a) v3 e a unica fonte que resolve p=13 e p=181 (T-246: 0 divergencias ate 10^5, 4783 primos) e v2 nao; (b) a formula de v3 e relatada de memoria e calibrada em p<=1000, sem prova, e so foi testada ate 10^5: por isso NAO substitui v2 como caminho principal e so atua onde v2 se abstem, restrita aos sobreviventes de v2; (c) v2 puro e preservado por `-DT257_SEM_V3` e serve de controle na mesma maquina. Efeito esperado em mu: v3 muda apenas p=13 e p=181 a 10^8 (T-245: os zeros de v2 em p=1 mod 3 ate 10^8 sao 7, 13, 181; p=7 divide 27*D^2 e fica 0 nos dois), logo delta(S2) = 7/sqrt(13) + (-26)/sqrt(181) e delta(mu) = delta(S2)/5761455, ordem 1e-9, abaixo do limiar 1e-8 do criterio. O criterio NAO e alterado. Se a corrida mostrar delta(mu) > 1e-8 o criterio dispara e o resultado se declara assim.

**Hipotese.** Se o sucessor (v2 + desempate v3 restrito) reproduz a_p da forca bruta em todo p=1 mod 3 em [13, 4e5] e o mu(10^8) do v2 de T-245, entao e substituto drop-in de m2_ec_fast.cpp, porque cornacchia_v2 e compute_ap_fast_v2 mantem a assinatura e o desempate so atua nas abstencoes. **Predicao.** Forca bruta: 0 divergencias (v2 puro: ate 2 abstencoes, p=13 e 181). mu(10^8) = 0.00013127 +- 1e-8. **Rigor pretendido:** R2.

**Criterio de morte (texto da tarefa, NAO alterado):** falha se o sucessor errar a_p nao nulo em qualquer primo p=1 mod 3 ate 4e5, ou se mu a 10^8 diferir do v2 de T-245 em mais de 1e-8. **Leituras fixadas agora:** (i) "errar a_p nao nulo" = devolver valor diferente da forca bruta; como o a_p verdadeiro de p=1 mod 3, p>=13, nunca e 0 (4p=a^2+3b^2 com a=0 daria 4p=3b^2), uma abstencao (0) conta como erro na leitura ESTRITA, que e a adotada; reporto separado "valor nao nulo errado" e "abstencao". Faixa: p primo, p=1 mod 3, 13<=p<=4e5 (p=7 divide o discriminante, curva singular, fora da faixa; reportado a parte). (ii) mu: |mu_sucessor(10^8) - 0.00013127| <= 1e-8, com mu = campo "Drift μ" impresso (8 casas) do sucessor compilado com -DMAXP_VAL=100000000LL; referencia: out_fast_v2_8.txt de T-245 (S2=756.28 sobre 5761455 primos). Controle adicional: o mesmo codigo com -DT257_SEM_V3 na mesma maquina. Tempo e carga sao informativos (OP-440), nao criterio.

**Ground truth no output.** O harness imprime pi(10^6)=78498 (crivo proprio) antes de qualquer contagem; o sucessor imprime o total de primos (5761455 a 10^8). Oraculo: a_p = -soma_x chi(x^3+7) por tabela de quadrados (todo p da faixa) e por criterio de Euler (todo p<=30000, como T-239 G2), com Hasse conferido. Estas grandezas nao tocam em compute_ap_fast: o oraculo valida a contagem de pontos; a funcao e o que a matriz mede (OP-447).

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.



Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
