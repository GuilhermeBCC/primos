---
id: bundle:47528c28-ad8b-453c-9d3b-d0d432ad73fc:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:47528c28-ad8b-453c-9d3b-d0d432ad73fc
---

# Instrucoes

Proposta pelo executor de T-257, confirmada por critico-T257-s1. Motivo declarado: T-239 §6 classificou m2_ec_logdetrend.cpp como produtor afetado pela mesma guarda; T-257 resolveu so m2_ec_fast.cpp (OP-899), e o resultado de logdetrend publicado (mu_linear=0.12652340) segue sem sucessor. CRITERIO DE MORTE: qualquer a_p divergente em p<=4e5 ou |mu_linear(sucessor) - mu_linear(v2 de T-245)| > 1e-8 a 1e8. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).

### Montagem e PRE-REGISTRO por cientifico-T261-s1 (2026-10-14, etapa 0, ANTES de qualquer build ou medicao)

Natureza: engenharia de sucessor + verificacao computacional; sem afirmacao de novidade matematica (portao de precedencia nao se aplica). O mesmo ator monta e executa e nao julga a entrega. g++, sem python; binarios e scratch em tmpdir; scripts em arquivo. Ordem direta: sucessor de m2_ec_logdetrend.cpp (copia recuperada por T-211), com os sucessores de T-257 (cornacchia_v2 de T-235, compute_ap_fast_v2 de T-239, v3 de T-246 SO como desempate restrito aos sobreviventes de v2), copiando a logica de research/evidencias/m2_ec_fast_v2.cpp. Entrega: outbox/codigo/m2_ec_logdetrend_v2.cpp + instrucao ao integrador para coloca-lo em research/evidencias/ com sidecar .meta.md e .log.md.

**Hipotese.** Se m2_ec_logdetrend_v2.cpp = logdetrend com (cornacchia -> cornacchia_v2) e (compute_ap_fast -> compute_ap_fast_sucessor = v2 + desempate v3 restrito), e main inalterado salvo MAX_P=MAXP_VAL e as duas chamadas, entao reproduz a_p da forca bruta em todo p=1 mod 3, 13<=p<=4e5, e seu mu_linear a 1e8 coincide com o de out_logd_v2_8.txt de T-245 a 1e-8, porque so as abstencoes de v2 (p=13, 181) mudam, e a teoria de T-257 preve delta(mu) ~ 1,5e-9. **Predicao.** a_p: 0 erros e 0 abstencoes em 16891 primos (v2 puro: 2 abstencoes, p=13 e p=181); mu_linear(1e8) = 0.00013127 +- 1e-8 (impresso com 8 casas). **Rigor pretendido:** R2.

**Criterio de morte (texto da tarefa, NAO alterado):** qualquer a_p divergente em p<=4e5, ou |mu_linear(sucessor) - mu_linear(v2 de T-245)| > 1e-8 a 1e8. **Leituras fixadas agora:** (i) a_p "divergente" = valor diferente da forca bruta (oraculo: -soma_x chi(x^3+7) por tabela de quadrados, todo p; Euler para p<=30000); abstencao (0) conta como divergencia porque o a_p verdadeiro de p=1 mod 3, p>=13, nunca e 0 (4p=a^2+3b^2 com a=0 daria 4p=3b^2) - leitura ESTRITA, como em T-257; reporto separado valor-nao-nulo-errado e abstencao. Faixa: p primo, p=1 mod 3, 13<=p<=4e5 (p=7 singular, fora da faixa, reportado a parte). (ii) mu: o campo impresso "mu_linear = " (8 casas) do sucessor compilado com -DMAXP_VAL=100000000LL, contra "mu_linear = 0.00013127" de out_logd_v2_8.txt; como so ha 8 casas, diferenca de 1 no ultimo digito (=1e-8) e o limite e nao dispara (criterio e >); 2 no ultimo digito dispara. Controle na mesma maquina: o mesmo codigo com -DT257_SEM_V3 (v2 puro) deve reproduzir out_logd_v2_8.txt inteiro (exceto tempo). Tempo e carga sao informativos (OP-440), nao criterio; publico %CPU e memoria livre antes da corrida e cpu_somada/parede.

**Ground truth no output.** O harness de validacao (reuso de T-257/teste-sucessor.cpp, que inclui o .cpp do sucessor) imprime pi(10^6)=78498 antes de qualquer contagem; o sucessor imprime "Total: ... primos" (5761455 a 10^8) e "Small primes: 1229". OP-447: o oraculo valida contagem de pontos, nao toca em compute_ap; a funcao e o que a matriz mede.

**Declaracao de TODOS os .cpp (OP-921), antes do primeiro build:** (1) m2_ec_logdetrend.cpp de T-211 (concluida); (2) cornacchia-sucessor.cpp de T-235 (concluida); (3) compute-ap-sucessor.cpp de T-239 (falhou, estado terminal declarado); (4) compute-ap-v3.cpp de T-246 (concluida); (5) m2_ec_fast_v2.cpp de T-257 (concluida; bytes iguais a research/evidencias/m2_ec_fast_v2.cpp, sha256sum conferido); (6) teste-sucessor.cpp de T-257 (concluida). Mais gera-sucessor.js de T-257 (modelo do gerador). Cada um tem origem_estado na tabela abaixo.

**Como o sucessor sera montado (gerador novo, outbox/codigo/gera-logd-v2.js):** do logdetrend congelado: cabecalho, includes e mulmod/powmod/modinv; blocos verbatim de cornacchia_v2 (T-235); eisenstein_bf..D do logdetrend; blocos v2 e v3 e a funcao de desempate IDENTICA a de m2_ec_fast_v2.cpp; depois o resto do logdetrend (lsq_fit..main) com substituicoes de contagem exata. Diff contra o logdetrend original sera publicado.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.



Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
