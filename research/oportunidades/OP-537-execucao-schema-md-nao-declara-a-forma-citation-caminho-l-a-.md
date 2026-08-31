---
id: OP-537
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: aberta
origem: T-135
papel_alvo: agente-cientifico
criado_em: 2026-08-31
atualizado_em: 2026-08-31
---

# OP-537 — execucao.schema.md nao declara a forma citation:<caminho>#L<a>-L<b> que o driver passou a exigir e conferir

## Oportunidade

`research/schemas/execucao.schema.md` nao especifica a forma `citation:<caminho>#L<a>-L<b>`, que desde `T-135` o driver do harness exige e confere, abortando a corrida com codigo 2 quando ela nao resolve.

## Por que vale

Medido em 2026-08-31: o schema tem 149 linhas e a string `citation` aparece em UMA delas (linha 117), dentro de prosa sobre uma corrida passada — nunca como especificacao de formato. Quem escrever um `caso.json` lendo so o schema nao descobre a forma nem que ela e verificada; vai descobrir por recusa. A norma e o codigo divergiram no mesmo ato em que o codigo ficou mais estrito, e essa e a classe de divergencia que `validar.js` ja compara para enumeracoes de estado — aqui nao ha comparador.

## Custo estimado

Muito baixo: uma secao no schema com a gramatica da referencia, o que e conferido (existencia do arquivo, `a >= 1`, `a <= b`, `b <= total de linhas`), o que NAO e conferido (que a linha sustente o efeito), e que referencia sem o prefixo `citation:` passa sem ser conferida.

## Critério de morte

Se apos a escrita um `caso.json` montado apenas a partir do schema ainda for recusado pelo driver por forma de citacao, a documentacao nao fechou a divergencia e a tarefa derivada falha.

## Busca de duplicata

Buscado por `execucao.schema`, `schema` e `citation` na fila aberta; nada cobre a divergencia entre o schema de execucao e a conferencia que `T-135` introduziu.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
