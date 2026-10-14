---
id: bundle:a126d118-0e87-4006-9988-33fa86aba90e:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:a126d118-0e87-4006-9988-33fa86aba90e
---

# Instrucoes

Ordem direta do dono (Guilherme): 'continue' com as OPs de pesquisa 925, 926, 927 (2026-10-13). Origem: OP-925 (ler inteira). Base: T-245 (concluida; resultado.md, preregistro, codigo/), RC-T-245 (o crítico fez ablação exploratória a 10^7: só guarda mu -0,00072766; só cornacchia_v2 0,11572808 — não promovida), T-239 (compute-ap-sucessor.cpp), T-235 (cornacchia-sucessor.cpp). Pré-registrar antes de rodar; declarar no manifesto de montagem todos os .cpp com origem_estado antes do primeiro build (OP-921). g++; sem python; scratch em tmpdir.

### Montagem por cientifico-T249-s1 (2026-10-13, etapa 0)

Natureza: ablacao computacional de compute_ap de m2_ec_fast.cpp (cinco variantes: original; so guarda corrigida; so cornacchia_v2; guarda+cornacchia_v2; v2 completo = guarda+cornacchia_v2+desambiguacao multiponto) a 10^7 e 10^8, mais re-execucao do nulo de 40 replicas de T-245 (mesmo driver, mesmas seeds). Nao afirma novidade matematica; portao de precedencia nao se aplica (tarefa de ablacao de ferramenta ja medida em T-239 a 10^6 e em RC-T-245 a 10^7, exploratoria). Todos os .cpp declarados abaixo com origem_estado antes do primeiro build (OP-921): T-239 compute-ap-sucessor.cpp = falhou; T-235 cornacchia-sucessor.cpp = concluida (vazio); m2_ec_fast.cpp = legado. Fontes legadas nao se editam: copias em tmpdir do sistema geradas por script da outbox, com substituicao de contagem exata e diff publicado.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.



Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
