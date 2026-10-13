---
id: bundle:e73cf760-4b34-447c-b8e2-45847d4e3bef:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:e73cf760-4b34-447c-b8e2-45847d4e3bef
---

# Instrucoes

Proposta pelo executor de T-239, confirmada por critico-T239-s1. Motivo declarado: T-239 mediu `mu_orig/mu_suc = 53,2598` ate 10^6 (outbox/tabelas/medicao-ap-30000.txt, linha EFEITO), e o `mu_linear = 0.12652340` [relato: resultados_m2_ec_logdetrend_2026-05-17.md, tambem T-087/saida_m2_ec_fast.txt] publicado em `resultados_m2_ec_logdetrend_2026-05-17.md` e da mesma ordem que `mu_orig = 0.12853071`; a leitura de que o drift e artefato da guarda e HIPOTESE, nao medida a 10^8 CRITERIO DE MORTE: a hipotese 'o drift publicado e efeito da guarda -c[0]' e abandonada se, a 10^7 E a 10^8, mu(v2) ficar acima do percentil 95 de mu em >=20 replicas de um modelo nulo na mesma faixa (sinais de a_p sorteados com |a_p| preservado, seeds declaradas) E |theta_lin(v2) - theta_lin(original)| < 0,05; reportar <mu>+-sigma, min e max do nulo; fonte: tabelas da outbox NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).

### Montagem por cientifico-T245-s1 (2026-10-13, etapa 0)

Natureza: re-medicao computacional (programa original x programa com compute_ap_fast_v2, mesmo hardware) mais modelo nulo; nao afirma novidade matematica, portao de precedencia nao se aplica. O mesmo ator monta e executa e nao julga a entrega. O criterio de morte vigente e o do front matter de tarefa.md (reescopo por OP-919), transcrito no bundle em tarefa.md.
Fatos conferidos na montagem: m2_ec_fast.cpp tem 2 chamadas a compute_ap_fast (l.163, l.194) e m2_ec_logdetrend.cpp 2 (l.169, l.197) (grep -n). Fontes legadas nao se editam: copias em tmpdir do sistema (/t245), derivadas por script da outbox (substituicao unica das chamadas, MAX_P e inclusao de cornacchia_v2 + compute_ap_fast_v2 antes de main, mais diff publicado). Outbox: resultado.md obrigatorio; codigo/*.js|cpp|sh, tabelas/*.txt|csv opcionais. Aceite exige: ground truth no output (pi(10^7)=664579, pi(10^8)=5761455), controle positivo do driver do nulo (assinaturas identicas ao programa v2), >=20 seeds, carga da maquina (OP-440).

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.



Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
