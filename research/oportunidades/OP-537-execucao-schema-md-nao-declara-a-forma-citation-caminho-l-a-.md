---
id: OP-537
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: encerrada
origem: T-135
papel_alvo: agente-cientifico
criado_em: 2026-08-31
atualizado_em: 2026-09-01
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

**Encerrada em 2026-09-01.** Conserto real: `research/schemas/execucao.schema.md` ganhou seção
com a gramática `citation:<caminho>[#L<a>[-L<b>]]`, o que `conferir_citacoes` (`motor.py:440`)
confere — arquivo existe, intervalo cabe, recusa com código de saída `2` — e o que a Camada 1
(`conferir_numeros`, `motor.py:371`, introduzida depois de `T-135`) acrescenta — todo número de
2+ dígitos do efeito precisa aparecer em alguma citação do método, com escape auditável via
`numeros_nao_conferiveis`. A seção também substitui a frase desatualizada "a `citation:` não é
conferida" (verdadeira antes de `T-135`, falsa hoje) pelo estado real, e mantém explícito o
limite que segue de pé: nenhuma das duas camadas confere que a linha citada **sustenta** o
efeito, só presença. `node -e "validateResearch(...)"` — 0 issues após a edição.

Encerrada por cima do parecer bloqueante `RC-T-135` (`--mesmo-com-parecer true`): a severidade
bloqueante vem dos achados 1-5 desse parecer (bugs de contagem de citação no driver de `T-135`),
não relacionados à documentação do schema; `OP-537` é uma das duas oportunidades de registro que
o próprio `RC-T-135` aceitou sem classificar como achado bloqueante.
