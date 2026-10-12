---
id: bundle:fff138ec-c465-4c81-a556-d8f10b5e1d9e:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:fff138ec-c465-4c81-a556-d8f10b5e1d9e
---

# Instrucoes

Ordem direta do dono (Guilherme): seguir com as OPs abertas ('pode seguir', 'CONTINUE', 2026-10-11/12). Autoriza excecao a DEC-012 para esta tarefa de plataforma. Codigo e testes na outbox; instalacao pelo integrador com sha256 antes de cada escrita (modelo: T-230/T-238 resultado.md secao 1). Scratchpad so na pasta temporaria do sistema, nunca dentro do repositorio. Origens: OP-907, OP-909 (ler inteiras) e a norma aplicada em research/governanca/FONTES-E-ESCRITA.md. Se alguma guarda exigir mudar norma de nivel 3, declarar e nao fazer.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

### Montagem por cientifico-T242-s1 (etapa 0, 2026-10-12)

OBJETIVO UNICO: ferramenta NOVA e vizinha (nome proposto: guardas-superficie.js, export conferirSuperficies(projectRoot, issues) e CLI), na outbox, que
faz o preflight falhar quando: (a) o bloco do dono de research/objetivos/OBJETIVOS.md muda sem entrada de historico com papel dono;
(b) copia em fontes-tNNN/ nao e verbatim do sidecar ou foi criada por ator diferente da tarefa NNN (fontes-t225 e excecao historica nomeada, FONTES-E-ESCRITA secao 8.1);
(c) nota datada em artigos/ sem historico. Escrever so em research/tarefas/T-242/outbox/ (codigo/*.js, tabelas/*.txt, resultado.md com instrucao de aplicacao com sha256 LF antes de cada escrita, modelo RES-T-238 secao 1).
NAO alterar ferramenta viva. validar.js e catraca-normativa.js estao em ARQUIVOS_N3: NAO editar; se a ligacao ao preflight exigir isso, declarar e propor rota fora do N3 (package.json).
CRITERIO DE MORTE (da tarefa): falha se algum controle plantado (bloco do dono alterado sem historico, copia fontes-tNNN divergente, nota em artigos/ sem historico) nao fizer o preflight falhar, ou se algum teste existente passar a falhar (npm test antes/depois).
MEDIR, nao concordar: controles plantados em copia (falham no candidato, passam no atual); arvore real continua passando com o candidato; tentar refutar com mutacoes do candidato.
INTERACAO: T-243 mexe em montar-contexto.js (nao tocar); T-237 ja aplicou a norma.



Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
