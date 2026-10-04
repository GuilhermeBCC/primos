---
id: bundle:81c12d6b-4288-4d95-976c-5c5a66ca8c73:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: zelador
bundle_id: bundle:81c12d6b-4288-4d95-976c-5c5a66ca8c73
---

# Instrucoes

Tarefa de CONSERTO COM INSTALACAO NO VIVO, no molde de T-209 e T-210 (papel zelador, `concluida`). Origem: research/oportunidades/OP-804-*.md (defeito; proposta nº 7 do executor de T-092, confirmada por agente-1 como revisor-critico em 2026-10-02). Triada e aceita por planejador-g1 em 2026-10-02.

DEFEITO, reproduzido pelo planejador em 2026-10-02: `node research/ferramentas/portao-precedencia.js buscar --termo MAX_P --em research/tarefas/T-092/bundle/arquivos/fontes-legadas/brain/REGISTRY.md --controle "C-013::research/tarefas/T-092/bundle/arquivos/fontes-legadas/brain/REGISTRY.md"` -> `"efetiva": "max p"`, `total_hits: 1`, `"linha": 157`, controle `passou: true`. `sed -n 60,82p research/ferramentas/portao-precedencia.js`: a comparacao e `efetiva.includes(consulta.efetiva)` (hits) e `normalizar(linha).includes(efetiva)` (controle), sem fronteira de token. O que esta medido e UM falso positivo, numa consulta, num arquivo; a generalizacao para outros identificadores curtos e hipotese do executor de T-092.

ESTADO MEDIDO (reconferir na etapa 0): `sha256sum research/ferramentas/portao-precedencia.js` -> 2d5804c6c8dbe32aa1df0c0fa9d85d71999d5124aecd27644a865b408bf57e2c. Se diferir, outro ator mexeu: trabalhe como delta sobre o vivo e registre. QUORUM DE NIVEL 3: pela contagem do planejador NAO se aplica — `grep -a -o 'arquivo: "[^"]*"' research/ferramentas/catraca-normativa.js | sort | uniq -c | grep -c precedencia` -> 0 ancoras; reconfira com `node research/ferramentas/catraca-normativa.js` antes e depois.

AUTORIZACAO DE ESCRITA (e o objeto da tarefa). Voce esta autorizado a escrever nos arquivos vivos abaixo, e SOMENTE neles: (a) research/ferramentas/portao-precedencia.js; (b) research/testes/operacao.test.js (o teste de precedencia ja existe la: `grep -n buscarPrecedencia research/testes/operacao.test.js` -> linhas 29, 86 e 94); (c) os .log.md companheiros que existirem, com motivo real. A linha generica do bundle que proibe escrever fora da outbox nao se aplica a esses caminhos nesta tarefa. Qualquer outro arquivo vivo: nao.

PROCEDIMENTO. (1) ANTES de tocar: rode a suite (`node --test research/testes/operacao.test.js`) e guarde o resultado; recupere de research/tarefas/T-092/manifesto-montagem.md e de research/tarefas/T-092/bundle/ (contexto.md, instrucoes.md) as consultas de precedencia que aquela montagem fez e os hits que registrou (OP-804 fala em `outros 10 hits`; o planejador NAO os recontou) e reexecute cada consulta sobre as copias congeladas, guardando a saida. (2) Teste novo em operacao.test.js que falha contra o vivo de hoje: termo `MAX_P` contra linha contendo `max|psi|` nao pode casar; termo que e token inteiro continua casando no inicio, no meio e no fim da linha. (3) Conserto como delta minimo nas duas comparacoes. (4) Reexecute tudo de (1) e compare hit a hit. (5) Meca tambem, e so reporte: termos com pontuacao colada depois da normalizacao (por exemplo um ID de claim seguido de virgula ou entre crases) — se `normalizar` nao separar pontuacao, a fronteira por espaco PERDE esses hits, e isso e o criterio de morte (2) disparando, nao detalhe. (6) `npm test`, `node research/ferramentas/catraca-normativa.js` e `npm run research:preflight`, antes e depois.

SAIDAS na outbox: resultado.md com sha256 do vivo antes e depois de cada arquivo tocado, as saidas de (1) a (6), o que NAO foi medido e o limite do que afirma; outbox/tabelas/instalacao-diff.txt com o diff efetivamente aplicado; a tabela antes/depois dos hits.

NAO FACA. Nao mude `normalizar`, o teto `maxHits`, a mensagem de conclusao nem a regra de controle positivo: so as duas comparacoes. Nao troque fronteira de token por expressao regular montada com o termo sem escapar. Nao instale se o criterio de morte disparar. Nao remonte nem reentregue T-092 ou qualquer tarefa cuja prova de precedencia mude de contagem: registre oportunidade. Nao trate OP-611 nem OP-662 (outros defeitos do mesmo portao, `aceita`). Nao execute git que altere arvore ou historico. Nao promova claim, nao classifique, nao escreva em fontes-legadas/. Nao use `grep -i -F` juntos.

Criterio de aceitacao: o teste novo falha contra o sha256 2d5804c6... e passa depois; `buscar --termo MAX_P` sobre o REGISTRY congelado de T-092 nao devolve mais a linha 157 e o controle C-013 passa; todos os outros hits da montagem de T-092 reaparecem, hit a hit; a suite nao perde teste; catraca e preflight PASSOU; o diff do vivo so toca os dois arquivos autorizados.

Notas da montagem (agente-2, 2026-10-04T21:05Z, etapa 0; fatos com o comando):
- `sha256sum research/ferramentas/portao-precedencia.js` = 2d5804c6c8dbe32aa1df0c0fa9d85d71999d5124aecd27644a865b408bf57e2c, igual ao medido pelo planejador-g1; `sha256sum research/testes/operacao.test.js` = 64616b31a7c89343665ce5f8de621d8c73bf172ffce477cb3c8473fa15988110; `git status --short` vazio nos dois; `ls research/ferramentas/portao-precedencia* research/testes/operacao.test*` nao lista .log.md companheiro para nenhum dos dois.
- As consultas de precedencia de T-092 estao em research/tarefas/T-092/manifesto-montagem.md secao 4 (sed -n 186,200p): 20 consultas, 3 arquivos (REGISTRY.md, .research/RETRACTIONS.md, .research/STATE.md), controles C-013::REGISTRY.md e 0.894::REGISTRY.md, total_hits 11. O bundle de T-092 congelou so REGISTRY.md (ls -R research/tarefas/T-092/bundle/arquivos/fontes-legadas); STATE.md e RETRACTIONS.md entram aqui pelas linhas SRC-BRAIN-*, e `sha256sum` das tres fontes vivas e da copia de T-092 da os mesmos hashes que o manifesto de T-092 registrou (c11f467a..., 1abcb23d..., 662e222b...).
- Nesta tarefa a linha generica abaixo ("Nao leia o repositorio nem escreva fora da outbox") NAO vale para research/ferramentas/portao-precedencia.js e research/testes/operacao.test.js (autorizacao expressa em tarefa.md). Ler e rodar o vivo, npm test, catraca e preflight faz parte do objeto.
- Transcrito de research/tarefas/T-092/manifesto-montagem.md (sha256 24d873bbd6d54bf9cee20aff1112e3146def95cc1f1cbbda901a19b729291e3f, T-092 concluida; sed -n 189,200p), porque o arquivo nao resolve pelo manifesto de propriedade e nao pode entrar em Arquivos: consultas = 0.083951, 0,083951, 0.084428, 0,084428, 6590, 56109, 664579, 78498, compute_ap_fast, compute_ap, divergencia_ap, divap, m2_ec_detrended, MAX_P, cornacchia, eisenstein, C-013, theta_EC, 0.894, 0,894; raizes = fontes-legadas/brain/REGISTRY.md, fontes-legadas/brain/.research/RETRACTIONS.md, fontes-legadas/brain/.research/STATE.md; controles = C-013::REGISTRY.md e 0.894::REGISTRY.md; hits registrados (total_hits 11) = C-013 em REGISTRY.md:21, :22, :101; eisenstein em :21, :23, :108; theta_EC em :101; 0.894 em :101; 0,894 em :101; cornacchia em :104; MAX_P em :157.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

## Equivalencias de caminhos legados

- `obsidian/brain/REGISTRY.md` -> `fontes-legadas/brain/REGISTRY.md` (sha256 `c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26`)

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
