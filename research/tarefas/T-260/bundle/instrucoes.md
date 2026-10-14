---
id: bundle:16bce9ce-2eed-454b-aa7e-142bad742fb9:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:16bce9ce-2eed-454b-aa7e-142bad742fb9
---

# Instrucoes

Proposta pelo executor de T-257, confirmada por critico-T257-s1. Motivo declarado: T-257 validou o sucessor por forca bruta so ate 4e5 (16891 primos; fonte: tabelas/teste_4e5_sucessor.txt l.5) e por mu a 1e8; o desempate por v3 so atua nas abstencoes de v2 (p=13 e p=181 ate 1e8), logo a faixa onde v3 e exercido e minuscula, e a confianca em v3 em escala vem de uma formula nao relida. CRITERIO DE MORTE: qualquer divergencia entre v3 e a forca bruta nos 2000 primos amostrados (tabelas da outbox); com isso o desempate de T-257 deixa de ter sustentacao fora de p<=4e5 e a clausula de aceitacao "valor de v3 deve estar entre os sobreviventes de v2" passa a ser a unica guarda. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).

### Montagem e PRE-REGISTRO por cientifico-T260-s1 (2026-10-14, etapa 0, ANTES de qualquer build ou comparacao com v3)

Natureza: verificacao computacional de codigo existente; sem afirmacao de novidade matematica (portao de precedencia nao se aplica). O mesmo ator monta e executa e nao julga a entrega. g++, sem python; binarios e scratch em tmpdir; scripts em arquivo. Unico dado visto antes deste registro: o custo da forca bruta (programa descartavel de scratch, so tempo e alguns a_p de ancoragem; nenhuma chamada a compute_ap_fast_v3): ~25 s para p ~ 1e9 por thread com tabela de quadrados em bitset (125 MB/thread), 12 nucleos logicos, carga inicial 38 %.

**Hipotese.** Se compute_ap_fast_v3 (research/evidencias/compute-ap-v3.cpp, sha256 e9426b30...) calcula a_p de y^2 = x^3 + 7, p = 1 mod 3, entao devolve exatamente o a_p da contagem de pontos O(p) em primos de [4e5, 1e9], porque a formula N_p = p+1+conj(u)pi+u conj(pi) (Ireland-Rosen cap. 18, relatada de memoria) vale para todo p e a unica parte dependente de escala e a aritmetica i64/i128. **Predicao.** 0 divergencias em 2000 primos principais (+100 de borda). **Rigor pretendido:** R2.

**Custo e plano.** Medido: ~25 s/primo em p ~ 1e9, linear em p. A amostra principal inteira cabe (estimativa ~1,4e4 s-CPU somados), portanto NAO se reduz a amostra: 2000 primos, estratificados por faixa, mais 100 de borda. Execucao: um unico processo com 8 threads (de 12 nucleos, para nao esgotar a maquina compartilhada, OP-440), fila decrescente em p, run_in_background, resultado por primo gravado em arquivo ao terminar. Publicar: cpu_somada/parede e carga da maquina no inicio.

**Amostra (fixada agora).** Primos p com p % 3 == 1; gerador std::mt19937_64 com seed 20261014; para cada estrato, sorteio r (64 bits) e p = lo + r % (hi-lo+1), aceita-se se p primo (crivo ate 1e9, ancorado em pi(1e9) = 50847534) e p % 3 == 1 e ainda nao sorteado; ate completar n. Estratos em ordem: A [400000, 10^7) n=500; B [10^7, 10^8) n=500; C [10^8, 5*10^8) n=500; D [5*10^8, 10^9] n=500 (total principal 2000). Estrato E (borda, adicional, determinista): os 100 maiores primos p = 1 mod 3 com p <= 10^9. Primo sorteado que ja esteja em E e redesenhado, de modo que principal e borda sao disjuntos.

**Oraculo (forca bruta).** a_p = -soma_{x=0}^{p-1} chi(x^3+7), chi = simbolo de Legendre por tabela de quadrados (bitset de y^2, y <= (p-1)/2; x^3 por diferencas finitas, sem multiplicacao). Nao toca em compute_ap_fast. **Ground truth no output (antes de qualquer contagem):** pi(10^6) = 78498, pi(10^7) = 664579, pi(10^8) = 5761455, pi(10^9) = 50847534 pelo crivo; a_13 = 7 e a_181 = -26 (valores da forca bruta de T-257/T-246). **Controles de validade do oraculo (qualquer falha => estado `erro`, nenhum resultado vale):** (G1) o oraculo reproduz o criterio de Euler em todo p = 1 mod 3, 13 <= p <= 30000, e nos 20 menores primos do estrato A; (G2) Hasse |a_p| <= 2 sqrt(p) em todos os primos testados; (G3) (4p - a_p^2)/3 e quadrado perfeito em todos os primos testados (4p = a^2 + 3b^2, condicao de CM independente de v3, checavel em p ~ 1e9 sem outra contagem); (G4) a_p do oraculo nunca e 0. O que o ancoramento exercita (OP-447): G3 confronta o a_p do oraculo com a teoria, nao com v3; a tabela de pi valida o crivo (que amostra), nao a contagem de pontos.

**Criterio de morte (texto da tarefa, NAO alterado):** qualquer divergencia entre v3 e a forca bruta nos 2000 primos amostrados. **Leitura fixada agora:** divergencia = v3(p) != a_p do oraculo; v3(p) = 0 (abstencao) conta como divergencia na leitura ESTRITA, e reporto separado "valor nao nulo errado" e "zero". Vale para os 2000 principais e tambem para os 100 de borda (um erro na borda tambem fecha a conclusao; so e reportado como tal). Estado: `passou` se 0 divergencias nos 2100 e G1-G4 ok; `falhou` se >= 1 divergencia com G1-G4 ok; `erro` se qualquer gate falha; `inconclusivo` se a corrida nao completa os 2000 principais (processo morto, tempo): nesse caso reporto so os completos e nao extrapolo; nao troco amostra nem criterio depois de ver resultado. Nao ha modelo nulo (nao e estatistica candidata; e igualdade exata por primo). Tempo/carga sao informativos (OP-440).

**Limite do que a corrida pode dizer.** 2100 primos de uma amostra com seed fixa nao demonstram a formula; p <= 1e9 < 3e9 (limiar de overflow de ez_norm em i64, RC-T-246 achado 3) so cobre abaixo desse limiar, e p^2 = 1e18 deixa margem de 9x ate 9,22e18; nada se diz acima de 1e9 nem para D != 7. Zero divergencias seria apoio computacional (R2), nao prova.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.



Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
