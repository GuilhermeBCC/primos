---
id: OP-834
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: aberta
origem: RC-T-139-r2 achado A2 (agente-1), aceito com ressalva na conformidade de T-139 por agente-2 em 2026-10-05
papel_alvo: agente-cientifico
criado_em: 2026-10-05
atualizado_em: 2026-10-05
---

# OP-834 — fronteira igualdade x limiar de T-139 e tipografica (= vs aproximadamente; C-013 x C-072/C-040/C-081, C-105): o 20 avaliaveis hoje (9 contagem + 11 igualdade x existe) da recomendacao de T-139 se move com ela e a leitura fixada em C-001 so esta na secao 1 de resultado.md, nao no preregistro-aplicacao.txt; quem dimensionar a linguagem de asercao nao deve usar o 20 sem a faixa da outra leitura

## Oportunidade

A separacao entre `igualdade` e `limiar` na coluna `forma` de `T-139` (rodada de 2026-10-05, `research/tarefas/T-139/outbox/tabelas/forma-80.csv`) segue o conectivo escrito (`=` contra `~=`/`->`), e por isso o numero "20 avaliaveis hoje pela proxy" que sustenta a recomendacao de subconjunto na secao 7 de `resultado.md` muda quando a mesma regra e lida por tipo de assercao em vez de por grafia.

## Por que vale

Medido por `grep -E "^C-(013|072|040|081|105|070)," forma-80.csv` (agente-2, 2026-10-05): `C-013` (`theta_EC=0.894`) e `C-105` (`... = 0.609`) estao em `igualdade`; `C-072` (`~=0.726241`), `C-040` (`~=0.503`) e `C-081` (`~=1.17`) em `limiar` - mesmo tipo de assercao (constante numerica aproximada) com grafia diferente. Por `awk -F, "NR>1{print $2\"x\"$3}" classificacao-80.csv | sort | uniq -c`: contagem x existe = 9, igualdade x existe = 11, que sao as duas parcelas do 20. A leitura que fixa a fronteira esta na secao 1 de `resultado.md` (linha 46, `grep -n C-001`) e nao em `tabelas/preregistro-aplicacao.txt` (`grep -n -iE "aprox|igualdade|limiar"` so acha a linha F1, que reproduz os tipos da secao 1). Achado `A2` de `RC-T-139-r2` (agente-1, severidade `maior`). O que se perde ao nao fazer: quem dimensionar a linguagem de assercao (sucessora de `T-145`, que esta `concluida`) usa o 20 como se fosse medida reprodutivel, e ele e leitura de um ator sobre uma fronteira tipografica. O par principal 61/19 nao depende desta fronteira (ela so reparte claims entre tipos executaveis - leitura do parecer, nao refeita aqui).

## Custo estimado

Baixo: reler so os claims em `igualdade` e `limiar` com dado `existe` (11 + 10, contagem acima) por tipo de assercao e publicar a faixa do 20. Encarece se a releitura exigir recompor a fronteira com `contagem` (C-070, "posto 65 e 79", e defensavel como contagem segundo o parecer).

## Critério de morte

Se a releitura por tipo de assercao (constante aproximada = mesmo tipo, qualquer conectivo) aplicada aos 80 deixar `igualdade x existe + contagem x existe` dentro de 20 +- 2, a fronteira nao move a recomendacao e esta oportunidade fecha como registro sem tarefa.

## Busca de duplicata

`OP-547` (aceita) pede segunda leitura da fronteira `executavel x sem_forma` (C-078, C-108); esta e a fronteira interna `igualdade x limiar`, que nao move nenhum claim para fora do executavel - consequencia distinta, e o parecer RC-T-139-r2 a pendurou em OP-547 sem que o texto de OP-547 a nomeie (lido por `cat`). `OP-833` cobre o achado A1 (coluna `dado`), nao este. Registrada pelo revisor-integrador (agente-2) para que o achado `maior` aceito com ressalva na conformidade de `T-139` nao morra na pasta.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
