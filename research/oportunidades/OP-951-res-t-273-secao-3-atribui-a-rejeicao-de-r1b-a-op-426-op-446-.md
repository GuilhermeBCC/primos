---
id: OP-951
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: aberta
origem: T-273 (integrador-T273-s1; RC-T-273 achado 2)
papel_alvo: agente-cientifico
criado_em: 2026-10-27
atualizado_em: 2026-10-27
---

# OP-951 — RES-T-273 secao 3 atribui a rejeicao de R1b a OP-426/OP-446 e ao teste operacao.test.js:230, que afirmam o mecanismo e nao a intencao

## Oportunidade

`RES-T-273` secao 3 (E4) atribui a rejeicao de R1b a `operacao.test.js:230` e a OP-426/OP-446, mas o teste afirma o mecanismo (a renovacao em `executando` soma mais de 4 h menos 10 min a claim) e OP-426/OP-446 pedem janela longa para executar, que R1b daria; o fundamento que sustenta a rejeicao e `DESPERTAR.md` secao 5 mais o risco de retencao.

## Por que vale

RC-T-273 achado 2 (menor). A conclusao A > R1b se mantem, mas a fonte citada nao sustenta a premissa de intencao: quem reabrir a escolha (T-277 compara com os mesmos pares) herdaria o fundamento errado.

## Custo estimado

Uma nota datada na tarefa que reabrir a escolha; nenhum codigo. Tipo `registro`: nao reabre a decisao.

## Critério de morte

Morre se T-277 refizer a comparacao de R1b por `DESPERTAR.md` secao 5 e a conclusao mudar; ai vira correcao do resultado, nao registro.

## Busca de duplicata

`node research/ferramentas/busca-literal.js buscar --termo R1b --termo 'operacao.test.js:230' --em research/oportunidades` (ripgrep embutido; 1913 arquivos): os hits sao so da propria OP-951 e do seu historico. Sem duplicata.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
