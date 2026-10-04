---
id: T-214
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-214
estado_operacional: resultado_entregue
papel: zelador
classe: plataforma
prioridade: 3
criterio_de_morte: a tarefa falha se, com a comparacao por fronteira de token (termo normalizado cercado por inicio, fim ou espaco) nas duas comparacoes de research/ferramentas/portao-precedencia.js (hoje linhas 69 e 74), (1) o controle `C-013::research/tarefas/T-092/bundle/arquivos/fontes-legadas/brain/REGISTRY.md` deixar de passar; (2) algum hit que a montagem de T-092 registrou para as suas consultas de precedencia, alem do hit de MAX_P em REGISTRY.md:157, desaparecer; (3) algum teste de research/testes/operacao.test.js que passava antes deixar de passar; (4) `buscar --termo MAX_P` sobre aquele REGISTRY congelado continuar devolvendo a linha 157. Em qualquer dos tres primeiros casos a substring e necessaria para alguma grafia coberta: NAO instale, restaure o arquivo vivo ao sha256 inicial e entregue a medicao
criado_em: 2026-10-02T22:36:39.874Z
atualizado_em: 2026-10-04T21:16:55.703Z
---

# T-214 — OP-804: fronteira de token nas duas comparacoes de portao-precedencia.js, com instalacao no vivo e teste

## Objetivo

Trocar a comparacao por substring de portao-precedencia.js por comparacao com fronteira de token elimina o hit falso de MAX_P em REGISTRY.md:157 sem perder nenhum hit nem controle que a montagem de T-092 registrou; falso se algum hit legitimo ou o controle C-013 desaparecer.

## Instrucoes

Tarefa de CONSERTO COM INSTALACAO NO VIVO, no molde de T-209 e T-210 (papel zelador, `concluida`). Origem: research/oportunidades/OP-804-*.md (defeito; proposta nº 7 do executor de T-092, confirmada por agente-1 como revisor-critico em 2026-10-02). Triada e aceita por planejador-g1 em 2026-10-02.

DEFEITO, reproduzido pelo planejador em 2026-10-02: `node research/ferramentas/portao-precedencia.js buscar --termo MAX_P --em research/tarefas/T-092/bundle/arquivos/fontes-legadas/brain/REGISTRY.md --controle "C-013::research/tarefas/T-092/bundle/arquivos/fontes-legadas/brain/REGISTRY.md"` -> `"efetiva": "max p"`, `total_hits: 1`, `"linha": 157`, controle `passou: true`. `sed -n 60,82p research/ferramentas/portao-precedencia.js`: a comparacao e `efetiva.includes(consulta.efetiva)` (hits) e `normalizar(linha).includes(efetiva)` (controle), sem fronteira de token. O que esta medido e UM falso positivo, numa consulta, num arquivo; a generalizacao para outros identificadores curtos e hipotese do executor de T-092.

ESTADO MEDIDO (reconferir na etapa 0): `sha256sum research/ferramentas/portao-precedencia.js` -> 2d5804c6c8dbe32aa1df0c0fa9d85d71999d5124aecd27644a865b408bf57e2c. Se diferir, outro ator mexeu: trabalhe como delta sobre o vivo e registre. QUORUM DE NIVEL 3: pela contagem do planejador NAO se aplica — `grep -a -o 'arquivo: "[^"]*"' research/ferramentas/catraca-normativa.js | sort | uniq -c | grep -c precedencia` -> 0 ancoras; reconfira com `node research/ferramentas/catraca-normativa.js` antes e depois.

AUTORIZACAO DE ESCRITA (e o objeto da tarefa). Voce esta autorizado a escrever nos arquivos vivos abaixo, e SOMENTE neles: (a) research/ferramentas/portao-precedencia.js; (b) research/testes/operacao.test.js (o teste de precedencia ja existe la: `grep -n buscarPrecedencia research/testes/operacao.test.js` -> linhas 29, 86 e 94); (c) os .log.md companheiros que existirem, com motivo real. A linha generica do bundle que proibe escrever fora da outbox nao se aplica a esses caminhos nesta tarefa. Qualquer outro arquivo vivo: nao.

PROCEDIMENTO. (1) ANTES de tocar: rode a suite (`node --test research/testes/operacao.test.js`) e guarde o resultado; recupere de research/tarefas/T-092/manifesto-montagem.md e de research/tarefas/T-092/bundle/ (contexto.md, instrucoes.md) as consultas de precedencia que aquela montagem fez e os hits que registrou (OP-804 fala em `outros 10 hits`; o planejador NAO os recontou) e reexecute cada consulta sobre as copias congeladas, guardando a saida. (2) Teste novo em operacao.test.js que falha contra o vivo de hoje: termo `MAX_P` contra linha contendo `max|psi|` nao pode casar; termo que e token inteiro continua casando no inicio, no meio e no fim da linha. (3) Conserto como delta minimo nas duas comparacoes. (4) Reexecute tudo de (1) e compare hit a hit. (5) Meca tambem, e so reporte: termos com pontuacao colada depois da normalizacao (por exemplo um ID de claim seguido de virgula ou entre crases) — se `normalizar` nao separar pontuacao, a fronteira por espaco PERDE esses hits, e isso e o criterio de morte (2) disparando, nao detalhe. (6) `npm test`, `node research/ferramentas/catraca-normativa.js` e `npm run research:preflight`, antes e depois.

SAIDAS na outbox: resultado.md com sha256 do vivo antes e depois de cada arquivo tocado, as saidas de (1) a (6), o que NAO foi medido e o limite do que afirma; outbox/tabelas/instalacao-diff.txt com o diff efetivamente aplicado; a tabela antes/depois dos hits.

NAO FACA. Nao mude `normalizar`, o teto `maxHits`, a mensagem de conclusao nem a regra de controle positivo: so as duas comparacoes. Nao troque fronteira de token por expressao regular montada com o termo sem escapar. Nao instale se o criterio de morte disparar. Nao remonte nem reentregue T-092 ou qualquer tarefa cuja prova de precedencia mude de contagem: registre oportunidade. Nao trate OP-611 nem OP-662 (outros defeitos do mesmo portao, `aceita`). Nao execute git que altere arvore ou historico. Nao promova claim, nao classifique, nao escreva em fontes-legadas/. Nao use `grep -i -F` juntos.

Criterio de aceitacao: o teste novo falha contra o sha256 2d5804c6... e passa depois; `buscar --termo MAX_P` sobre o REGISTRY congelado de T-092 nao devolve mais a linha 157 e o controle C-013 passa; todos os outros hits da montagem de T-092 reaparecem, hit a hit; a suite nao perde teste; catraca e preflight PASSOU; o diff do vivo so toca os dois arquivos autorizados.
