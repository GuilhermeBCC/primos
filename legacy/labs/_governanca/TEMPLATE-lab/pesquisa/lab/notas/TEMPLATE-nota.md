# N-NNN. <Título da nota>

Briefing de origem: B-NNN
Linhagem: L-NNN
Executada em: <AAAA-MM-DDTHH:MM:SS-03:00>
Validade: 3 ciclos (Artigo 6.4 — depois disso, virar proposta ou arquivar)

## Portão do brain conferido

- declaração do briefing verificada: sim | não
- IDs confirmados/retratados/contestados relevantes:
- conflito encontrado durante a execução: nenhum | <descrever e parar>

## Ambiente e comando reproduzível

- runtime/compilador e versão:
- flags/threads:
- comando:
- seed(s):
- entrada/parâmetros:

## Faixas de dados tocadas (contaminadas)

Liste todos os limites/janelas usados em qualquer cálculo, inclusive calibração.

## Ground truth

| quantidade | esperado | obtido | tolerância | status |
|---|---:|---:|---:|:---:|

Se qualquer linha falhou, nenhum resultado novo abaixo é válido.

## Checkpoints e manifest de artefatos

| célula/família | status | checkpoint | custo observado | última mensagem |
|---|---|---|---:|---|

- células concluídas:
- células parciais:
- células não iniciadas:
- JSON final/log/manifest:

## Output de validação

```txt
[VALIDACAO]
hipotese: <enunciado testado>
arquivo_teorico: <hipoteses.md, briefing ou proposta>
arquivo_teste: <script>
entrada: <faixa, parametros, seeds>
resultado_esperado: <predicao e limiar>
resultado_obtido: <medida exata>
status: PASSOU | FALHOU | INCONCLUSIVO
nivel_rigor: R0 | R1 | R2 | R3 | R4
observacoes: <limites e controles>
```

## Resultados: esperado × obtido

| item | esperado | obtido | diferença/margem | status | fonte regenerável |
|---|---|---|---|:---:|---|

## Controles e red team

- modelos nulos e invariantes preservadas:
- seeds/realizações (`media ± sigma`, mínimo, máximo):
- shuffle/jitter/binning ou justificativa de N/A:
- média/mediana/assimetria:
- null-como-real e calibração do neutro:
- gate de tautologia/semântica:

## Anomalias detectadas

- esperado:
- observado:
- possível bug:
- possível artefato numérico:
- possível fenômeno:
- teste que distingue:

## Achado não previsto

nenhum | <observação, evidência e por que não altera post hoc o teste corrente>

## O que parece estrutura

## O que parece ruído, transiente ou limitação

## Recomendação

descartar | explorar mais (novo briefing) | propor (<PREFIXO>-P-NNN)

## Desfecho

(preenchido depois pelo diretor com exatamente uma forma:
`virou <PREFIXO>-P-NNN em <AAAA-MM-DD>` ou
`arquivada em <AAAA-MM-DD> por <motivo>`)
