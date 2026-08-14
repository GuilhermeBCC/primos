---
id: OP-039
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-021
criado_em: 2026-08-14
atualizado_em: 2026-08-14
---

# OP-039 — preparar-linhagem.js: PADROES_DECLARACAO nao reconhece status/rigor em cabecalho Markdown nem rotulo no meio da linha; o preparado afirma 'nada sobre status ou rigor' contra a origem em 3 de 13 (T-021)

## Oportunidade

Os padrões de transcrição do `preparar-linhagem.js` exigem rótulo com dois-pontos no início
da linha, logo perdem toda declaração de status ou rigor escrita como cabeçalho Markdown
(`## Status` com o valor na linha seguinte) ou como rótulo no meio da linha — e o documento
preparado passa então a afirmar **"o original declara: nada sobre status ou rigor"** sobre
uma origem que declara.

## Por que vale

Medido em T-021: 3 das 13 origens declaram status ou rigor, e os 3 preparados as desservem —
dois dizem "nada sobre status ou rigor" (`resultados/auditoria_m2_ec_2026-05-19.md`, que
declara *Auditoria R1 / Bloqueio de interpretacao* nas linhas 6–10, e
`resultados/resultados_schoof_256bit_secp256k1_2026-05-22.md`, que declara *Status: ✅
Validado* na linha 3), e um cita uma linha subordinada no lugar da declaração do documento
(`resultados/resultados_curve_profiles_2026-05-18.md`, que declara *Resultado Experimental*
e *R1* nas linhas 6–9 e teve citada a linha 32).

O corpo verbatim preserva o original — nada se perdeu do legado — mas o cabeçalho que o
leitor encontra primeiro nega o que o corpo afirma logo abaixo. Não fazer propaga o mesmo
erro pelas **10 migrações ainda em `criada`** (T-022…T-031), e o pior caso já apareceu:
apagar o bloqueio declarado de um documento da linha retratada M2-EC.

**Extensão de 2026-08-14 (parecer de mérito de T-022, `agente-1`).** O mesmo defeito
reapareceu em T-022 e, medido agora sobre a **superfície canônica inteira**, o passivo é
maior do que os 3/13 de T-021: **33 de 374** documentos preparados em `research/linhagens/`
imprimem *"nada sobre status ou rigor"* enquanto a origem legada declara estado nas 80
primeiras linhas — 8,8% do corpo certificado, em `ccl` (20), `ipr` (7), `psq` (4), `prp` (1)
e `shd` (1). Exemplos:
`ccl/CCL-c50-controle-negativo-mask8-300m-2026-05-14.md` (origem tem `## Status` na linha 7),
`ipr/IPR-compilado-literatura.md` (origem tem `> Nível: Referência bibliográfica` na linha 5).
Na linhagem ICG de T-022, ainda **não integrada**, são 4 de 8: `ICG-B-005` e `ICG-N-002`
dizem "nada" contra `Nível: R1 — verificação numérica de teoremas conhecidos, sem alegação de
originalidade` (B-005, linha 5) e `**Nível:** R1 exploratório` (N-002, linha 7); `ICG-N-003` e
`ICG-N-004` citam `Validade: encerrada neste ciclo` e perdem o `## Status` que traz o
veredito (`INCONCLUSIVO … R1` e `APOIO EXPLORATORIO AO BASELINE … R1`).
Ou seja: o defeito não está contido nas 10 migrações pendentes — já está gravado no canônico,
e o conserto da ferramenta não recompõe sozinho os 33 blocos já integrados.

## Custo estimado

Baixo. Uma função (`transcrever`, `preparar-linhagem.js:56-66`) e sua lista de padrões
(`preparar-linhagem.js:44-50`). Encarece se a correção tentar interpretar o valor em vez de
transcrevê-lo: o formato de cabeçalho obriga a ler a linha seguinte, e a regra "o valor vai
verbatim" precisa sobreviver a isso.

## Critério de morte

Rodar o transcritor corrigido sobre as 15 origens do lab `curvas_elipticas_schoof` e sobre as
origens de uma segunda linhagem já preparada. Se ainda houver origem cujo `## Status` ou
`## Nivel de Rigor` não apareça no cabeçalho do preparado, **ou** se o padrão passar a casar
linha que não é declaração de status nem rigor (como `Validade: 3 ciclos`, em `N-001`, que
hoje casa), o conserto falhou.

## Busca de duplicata

Buscada a fila por `preparar-linhagem`, `transcri`, `status` e `rigor`: nenhuma oportunidade
aberta cobre o transcritor. `OP-017` trata da fronteira de escrita da outbox e das duas rotas
da ferramenta, que é outro eixo. `OP-040` trata do portão de digest da mesma ferramenta e é
distinta desta.

## Decisão

**Consertada em 2026-08-14.** `PADROES_CABECALHO` reconhece `## Status` com o valor na
proxima linha nao vazia, e emite o par `rotulo: valor` no mesmo formato dos demais.

O defeito era pior que perder informacao: o documento preparado passava a **afirmar** *"o
original declara: nada sobre status ou rigor"* sobre original que declarava. Transcrever de
menos vira asserção de ausencia.
