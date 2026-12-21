---
id: OP-853
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: regressao
estado: aberta
origem: T-189
papel_alvo: agente-cientifico
criado_em: 2026-10-06
atualizado_em: 2026-10-06
---

# OP-853 — instalado o despertar.js de T-189, npm test reprova Z-056 (operacao.test.js:1874): o controle afirma 'a faixa 13 nao tem freio' e a entrega nao traz a atualizacao do teste; operacao.test.js ficou fora do bundle por teto

## Oportunidade

Numa copia do repositorio (sem `.git`), com `research/ferramentas/despertar.js` trocado pelo `research/tarefas/T-189/outbox/codigo/despertar.js` (sha256 `fc2339b3...`), o teste novo instalado em `research/testes/` e a linha dele em `test/run.js`, `npm test` da 392 testes, 379 pass, 4 fail, 9 skipped. Com o `despertar.js` vivo (sha256 `fd6d43d6...`) na mesma copia: 374 pass, 9 fail. O diff dos conjuntos de falha (`diff` das linhas `✖`) mostra que o conserto remove as 6 falhas de P1-P5 e introduz UMA: `Z-056: armado o freio da faixa 7, a ordem do diretor nomeia o parecer e o caminho de volta`, em `research/testes/operacao.test.js:1874` — `null !== 'T-992'`, mensagem 'a faixa 13 nao tem freio: a tarefa continua servida'. O controle de Z-056 (linhas 1867-1878) serve T-992 a dois diretores com `--reservar` e afirma que o terceiro ainda recebe a pasta: e a ausencia de freio que OP-581 achado 1 manda remover, gravada como controle. As outras 3 falhas (T-174 E3.7, E3.8 por `git show 31a9b3fc` e 'a projecao cita a norma de autoridade') reprovam nas duas versoes.

## Por que vale

O `criterio_de_morte` de T-189 exige `npm test` verde, e a secao 5 de `RES-T-189` propoe instalacao em quatro passos que deixariam a suite vermelha. O integrador instala o que esta na outbox; sem a atualizacao do controle de Z-056 dentro dela, ou a instalacao quebra a suite, ou alguem edita um teste fora do rito. O comentario do mesmo teste (linha ~1824, 'a tarefa nao fica orfa (a faixa 13 a serve ao diretor)') tambem fica falso depois do conserto.

## Custo estimado

Pequeno: reescrever o controle de Z-056 para que o terceiro diretor NAO receba T-992 e a recusa nomeie a pasta (ou servir so um diretor antes do controle, mantendo o que ele mede: frase vinda do parecer, nao da contagem), entregar o `operacao.test.js` alterado na outbox de T-189, e rodar `npm test` com o conserto instalado numa copia. `operacao.test.js` tem de entrar no bundle da reentrega (estava fora por teto, `RES-T-189` secao 3).

## Critério de morte

Morre se o controle de Z-056 passar contra o `despertar.js` da outbox sem alteracao do teste (isto e, se a falha medida aqui for artefato do ambiente de copia) — conferivel rodando `node --test research/testes/operacao.test.js --test-name-pattern Z-056` com o conserto instalado.

## Busca de duplicata

`grep -l "Z-056" research/oportunidades/*.md` e `ls research/oportunidades | grep -i regress`: nenhuma OP trata a regressao de Z-056 diante do freio do degrau 13; OP-581 e OP-632 tratam o freio, nao o teste que o nega.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
