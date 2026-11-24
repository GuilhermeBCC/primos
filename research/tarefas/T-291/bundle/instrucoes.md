---
id: bundle:ec76506d-d9b2-468e-a1b9-d9d186b4234d:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:ec76506d-d9b2-468e-a1b9-d9d186b4234d
---

# Instrucoes

Ordem direta do dono (Guilherme) em chat em 2026-11-23: 'Sim, rodar T-291'. Origem: proposta de T-288 (RES-T-288 nao rodou o Portao local e leu o corpo de uma so fonte). Objetivo da tarefa: precedencia local e externa da constante C_inf(theta_1..theta_k) = (k-1)/2 - zeta(1/2)(soma_j sqrt(theta_j) - 1), limite de (1/sqrt N) soma_{p<=sqrt N} v_p(N!/prod (theta_j N)!) ln p; em theta=1/2 vale 1/2 + eta(1/2) (C-091). Em palavras: log da parte sqrt(N)-lisa de um coeficiente binomial ou multinomial, normalizado por sqrt(N).

CRITERIO DE MORTE, a letra: encerra com o zero registrado (consultas, raizes, controles) se nenhuma fonte tiver a constante; muda de rumo para citacao se alguma tiver. Se alguma fonte trouxer a constante OU A FORMA GERAL, dizer exatamente onde (teorema, pagina) e com que profundidade de leitura; se nenhuma, escrever 'nao achada', nunca 'inedita'. Se so um CASO PARTICULAR (por exemplo theta=1/2) ou so uma PARCELA (por exemplo a parcela i>=2) aparecer, dizer exatamente isso, sem inflar para a forma geral.

Entradas: a nota de entrada, o lab alvo, o dossie C-091, OP-981, RES-T-288 e as propostas de T-288, e a ferramenta portao-precedencia.js. O Portao local foi rodado na etapa 0 (duas rodadas, dois arquivos de termos, controles positivos nomeados) e a literatura externa foi lida na etapa 0; os brutos estao em Exclusoes com sha256. Na etapa 1: (a) escrever em outbox/tabelas a lista de consultas locais com motor, denominador e controles, e a lista de consultas externas com a resposta; (b) conferir por codigo proprio o que for numerico (por exemplo se a constante atribuida por fonte secundaria coincide com a forma, e a decomposicao em parcelas); (c) resultado.md (RES-T-291), propostas.md com notas prontas e o lugar exato para research/labs/p007-lei-parabolica-r3/lab.md (depois de 'Atualizacao T-296'), research/labs/p007-lei-parabolica-r3/forma-fechada-ruido-2026-11-23.md (no fim; nao mexer na OP-986), research/evidencias/brain/C-091/evidencia.md (arquivo CRLF) e research/oportunidades/OP-981-*.md (Andamento antes de '## Decisao').

Regras: AGENTS.md 2.4, 2.10 (afirmacao de AUSENCIA exige motor, denominador e controle positivo) e 2.11 (profundidade de leitura de fonte externa em cada afirmacao; ausencia exige o corpo). Nunca grep com -i e -F juntos. Autoria: Guilherme Farias Lima; credito externo aos autores. Fonte externa que nao abriu (paywall, bloqueio) e declarada NAO LIDA; nao se contorna paywall. NAO escrever em dossie, fontes-externas/, fontes-legadas/, README nem OBJETIVOS. NAO promover claim. Sem git commit. Autor de execucao: cientista-t291.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.



Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
