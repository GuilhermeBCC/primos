---
id: bundle:d5be1b47-29fd-46ac-b1d2-f3b9c8ff3e4e:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:d5be1b47-29fd-46ac-b1d2-f3b9c8ff3e4e
---

# Instrucoes

Origem: proposta de T-268 (confirmada por critico-T268-s1). Extrair (s',t') que cornacchia/eisenstein_bf do m2_ec_psiE.cpp VERBATIM devolve a cada primo p=1 mod 3 em [5,10^8] (modo gravador sobre o original, mesma ordem de primos), recalcular a_p de v2 (compute_ap_fast_sucessor) e (s,t) de cornacchia_v2, e contar: dos zeros-no-lugar (original=0, v2!=0), quantos tem v2 == -(2s'+t'); e quantos primos tem v2 == -(2s'+t') com original!=0. Tabela cruzada s'>t' x classe de v2. Pre-registro com sha256 (LF) ANTES de qualquer compilacao e corrida. Controles positivos: contagens de T-268 (stats_t268.txt: SIDE ORIG/V2, MAT, DISC) reproduzidas pelo mesmo executavel. CRITERIO DE MORTE (front matter da tarefa, aplicado como escrito). Atribuicao causal so se a regra pre-registrada passar; caso contrario, compatibilidade. Todos os .cpp (m2_ec_psiE.cpp, m2_ec_fast_v2.cpp, cmp-t268.cpp, nulo-t263.cpp, e os drivers novos) declarados antes do primeiro build (OP-921). Declarar carga e tempo (OP-440). Afirmacao sobre repositorio nomeia o comando (AGENTS.md 2.10); grep -i -F proibido. Nao afirma novidade matematica; portao de precedencia nao se aplica (verificacao de hipotese de T-268). Nao promover claim. Na entrega, responder se a estrutura abstrata se aplica a outra frente (sim/nao).

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.



Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
