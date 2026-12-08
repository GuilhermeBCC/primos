---
id: bundle:8cdecbdf-d0c2-47eb-a62a-0b639cdce54a:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:8cdecbdf-d0c2-47eb-a62a-0b639cdce54a
---

# Instrucoes

ORIGEM: OP-1076 (origem T-324 concluida, RC-T-324 achado 1 maior, e pedido do Guilherme em chat 2026-12-07). Delta servido: research/labs/clique-maximo-espacos/fronteira.md secao 4, marco 2 (omega(C1000.9) <= 114 certificado, prazo 2027-01-31); a tarefa nao move numero, so troca a condicao H1 por condicoes conferiveis. ENTRADAS (referencie no bundle): research/evidencias/brain/C-114/evidencia.md; research/labs/clique-maximo-espacos/cholesky-ieee-sem-higham-2026-12-07.md; research/tarefas/T-324/outbox/resultado.md e outbox/codigo/; research/revisoes/RC-T-324-a-prova-resiste-e-a-cota-folga-1e4-mas-a-ponte-entre-os-nos-.md; research/labs/clique-maximo-espacos/experimentos/arvore-c1000-reexecutar.js, theta-escala.js, arvore-c1000/rodada-alvo115.tsv e seu .meta.md; research/tarefas/T-322/outbox/ (molde de rascunho); research/schemas/evidencia.schema.md; FLUXO.md secao 12. PASSOS: (1) ANTES de rodar, declarar no outbox a semente e o script que sorteia a amostra; amostra de no minimo 40 nos theta reais, estratificada: pelo menos 15 do nivel a=113, pelo menos 5 das 96 primeiras linhas do TSV (epoca do codigo denso, ambiente DENSO=1 REORT=2 JACOBI=1 ITMAX=1500 conforme o cabecalho de arvore-c1000-reexecutar.js), os 2 nos de maior m de cada nivel, e o restante sorteado; declarar quantos coincidem com os 72 nos ja reexecutados em C-114 (nao exigir disjuncao, so declarar). (2) Para cada no: node arvore-c1000-reexecutar.js <chave> no ambiente da epoca; registrar certificado, Cholesky refeita, lambda e iteracoes contra o TSV, versao do Node, CPU e sha256 do script e do TSV. Declarar o numero de nos cuja epoca de codigo nao esta no git (RC-T-324 achado 1(i)) e nao afirmar identidade de codigo para eles. (3) Refazer a conta de B sobre o m e o a reais do TSV (nao o sintetico) e citar o comando; folga/B ja foi medida por RC-T-324 e nao e gatilho de morte. (4) Redigir outbox/evidencia-emenda.md: dossie completo de C-114 com <N> = 114, H1 substituida por (E) e pela condicao de proveniencia do true, com a Proposicao escrita com a hipotese A-til finita explicita (RC-T-324 achado 2: choleskyOk([+Inf]) devolve true), H2/H3 inalteradas, e o campo tipo_mudanca proposto. Classificacao (tipo_enunciado, estado_epistemico, rigor) e proposta com justificativa, nao decidida; a emenda declara o que a amostra nao cobre (a amostra nao e taxa). (5) Registrar em outbox/resultado.md o que foi medido, o que nao foi e o limite do que se afirma. Todo numero cita o comando que o produziu (AGENTS.md 2.4). NAO FACA: nao escrever em research/evidencias/ nem editar C-114 (a emenda e do integrador pelo rito da FLUXO secao 12, apos parecer); nao criar C-NNN; nao editar o rascunho do lab; nao rodar a arvore inteira nem alterar numero, escopo ou o enunciado 114; nao afirmar que a Proposicao e teorema nem que a prova esta correta (merito e do revisor-critico); nao afirmar originalidade (AGENTS.md 2.12); nao escolher a amostra depois de ver resultado; nao concluir H1 lido nem ausente de fonte nao aberta (AGENTS.md 2.11); nao escrever em fontes-legadas/ nem legacy/. Criterio de aceitacao: outbox com a amostra declarada antes, uma linha por no reexecutado com comando e saida, a emenda redigida com H1 substituida e cada condicao restante nomeada e classificada como conferida por reexecucao, por leitura ou nao conferida.

### Dados transcritos 1 — as 72 chaves ja reexecutadas em C-114 (gerado na montagem)

Comando: `node` sobre `reexecutar-denso.saida.txt` + `reexecutar-novo.saida.txt` (41 chaves, linhas `REEXEC <chave> |`) e `research/tarefas/T-320/outbox/tabelas/amostra.tsv` (31 chaves, 1a coluna); uniao = 72 (41 + 31, sem repeticao). Chaves: ["360","227","489","705","839","259","328","619","294/894","185/323","334/948","121/805","2/784","557/499","30/684","322/361","404/516","18/800","124/25","230/770","366/545","588/175","180/222","446/696","217/522","322/670","521/479","47/922","154/858","519/984","564/896","334/752","835/828","964/112","340/535","910/329","898/281","782/898","846/54","563/62","421","82","732/641","588/839","564/164","789/65","564/922","366/234","230/564","916","131","876","620/616","371/41","807/397","334/960","217/435","823/361","472/967","185/901","636/407","620/696","912/278","371/871","970/399","782/809","47/527","137/105","782/806","153/691","2/14","185/692"].

### Dados transcritos 2 — sha256 conferidos na montagem (sha256sum, bytes do disco)

- rodada-alvo115.tsv: d3437aac5d34eb03d3f394c9634fe94efd3a54f37fc3bedef7f2c8ae7141fc29 (igual ao alvo_sha256 do sidecar)
- theta-escala.js: 44d70087d4dada1c6758dbaa28cdcf26e2399800b14fddba0f3c62625e781cac
- arvore-c1000-reexecutar.js: a0386979c652aff9d0d66e20ef331c5dfbace67b97c9b6f35386247563b66de7
- C1000.9.clq: 3c63c9b0f172788a96f0940cf165a6b4ff9464e9cd261ea24c1c5724d0402129

### Dados transcritos 3 — fatos de montagem, com o comando

- Node v26.7.0 (`node --version`), 12 processadores logicos (`echo $NUMBER_OF_PROCESSORS`).
- TSV: 75314 linhas de dados, 48438 theta (619 com a=113, 47819 com a=112); so 8 theta entre as 96 primeiras linhas, todas a=113, tempos originais 943 s a 1272 s (script de leitura sobre o TSV; colunas m, a, status, ms). Nos a=112 com ms original > 4 h: 37 (cauda longa; tempo original pode incluir pausa da maquina).
- Execucao: o script de reexecucao e o instrumento; o executor o roda por processo-filho apontando a pasta do lab (como T-320, `LAB=<lab>`), sem escrever nela e sem lê-la por outro meio.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

## Equivalencias de caminhos legados

- `obsidian/brain/ROADMAP.md` -> `fontes-legadas/brain/ROADMAP.md` (sha256 `bd7f1a0a6b8a38e0fd5e0fa797930a054febcb3cfee695a7c3edd0987cb8aa52`)
- `obsidian/brain/shared/teorias/organizacao_teorias_v2.md` -> `fontes-legadas/brain/shared/teorias/organizacao_teorias_v2.md` (sha256 `ecbe84677406e64b4d5d59c2648aa484eab16b24a422b108f4050cd2f9c34c34`)

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
