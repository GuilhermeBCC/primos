---
id: bundle:2130b332-ad11-4789-9ee1-c9cf4363b699:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:2130b332-ad11-4789-9ee1-c9cf4363b699
---

# Instrucoes

Ordem direta do dono (Guilherme) em 2026-10-11: 'pode seguir com as OPs abertas'; autoriza excecao a DEC-012 para esta tarefa de plataforma. Origens: OP-884, OP-889, OP-891, OP-898 (ler inteiras) e os casos concretos de T-228 (A1 sem superficie), T-227, T-231. Ler DEC-010, research/ferramentas/catraca-normativa.js e research/tarefas/T-176/outbox/resultado.md para saber o nivel e o rito de FONTES-E-ESCRITA.md. Texto da norma vai na outbox; quem aplica e o integrador. Nao mexer em AGENTS.md (nivel 3).

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

### Montagem de 2026-10-11 (cientifico-T237-s1, retomada apos limite de API; o plano automatico trouxe so as fontes padrao, sem nenhuma das que a tarefa nomeia)

1. **Nivel da norma (lido de `catraca-normativa.js` e `T-176/outbox/resultado.md` pergunta 2).** `FONTES-E-ESCRITA.md` esta em `research/governanca/`, fora de `ARQUIVOS_N3`; a etapa 1 confere por `node -e` sobre `require("./research/ferramentas/catraca-normativa.js")` (medido na montagem: `ARQUIVOS_N3.includes(FONTES-E-ESCRITA.md)` = false; `ARQUIVOS_ANCORADOS` idem; ancoras que citam o arquivo = 0). Nivel 2 = 3 rotulos distintos, rito de `tarefas.js`. Um patch em `validar.js`/`tarefas.js`/`catraca-normativa.js` seria nivel 3 (3 linhagens independentes) e aumentaria o quorum da entrega; a etapa 1 decide se algum patch e necessario e declara o custo.
2. **Fatos medidos na montagem (2026-10-11, GNU/Git Bash, Node v26.7.0, git 2.47.1.windows.2):**
   - `git ls-files artigos | wc -l` = 74 e `find artigos -type f | wc -l` = 74; `git ls-files artigos | grep -c '\.log\.md$'` = 0 (nenhum arquivo de `artigos/` tem historico companheiro).
   - `grep -n artigos research/ferramentas/validar.js` = 0 linhas: o portao nao varre `artigos/`.
   - `ls -d fontes-t*` na raiz = so `fontes-t225`. `ls -d research/tarefas/*/fontes-externas` = T-079, T-080, T-226, T-229; os `.md` de la carregam front matter proprio (`tipo_documento: evidencia.fonte_primaria`, ver `T-079.extrato` no bundle) e `.log.md`.
   - Os dois textos que so existem no git: `git show 329f324e^:legacy/brain/pesquisas/complexidade_np_bacias_crt/LOG_PESQUISA.md` = 3370 bytes, sha256 `5948495c2bdb9d95d6970d7b85d79726bc8316835567042419f5f7e8a85642d2`; `.../ROADMAP_PROXIMOS_PASSOS.md` = 4541 bytes, sha256 `a4d98e011f4f9713bf58aa233e1207f9219d9d8e51d21a5eeb8255cba5c26560` (`git cat-file -s` e `git show | sha256sum`; `329f324e^` = `4dcad5c430476578a5aa6779f8776a7ff8592e62`).
   - `node research/ferramentas/busca-literal.js buscar --termo "complexidade_np_bacias_crt/LOG_PESQUISA" --em research/migracao/propriedade.md` = 0 hits, 1 arquivo varrido, 0 ilegiveis (motor ripgrep 14.1.1 pela rota do harness; SEM controle positivo no mesmo comando: o zero vale como "zero hits para esta consulta neste arquivo", nao como ausencia de origem declarada).
3. **Escopo da etapa 1:** propor texto de norma + `.log.md` + instrucao de aplicacao com sha256 antes de cada escrita; testar a aplicacao numa COPIA da arvore no scratchpad (`npm run research:preflight` e a catraca). Nao tocar `AGENTS.md`, a norma viva nem ferramenta viva. Nao ha acesso a rede nem ao repositorio fora do bundle depois do congelamento.



Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
