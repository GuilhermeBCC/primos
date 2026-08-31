---
id: STV-auditoria-falha-p41-sem-baseline-grau7-v1
tipo_documento: avaliacao.relatorio_validacao
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-18
atualizado_em: 2026-08-18
---

> **Documento migrado — fase `preparada`.** O legado continua autoritativo até a fase
> `migrada`. O corpo abaixo é o original **verbatim**: nada foi reescrito ou
> reclassificado. Nenhum campo epistemológico foi atribuído — a preparação transcreve,
> não atribui (`research/governanca/protocolos/migracao-entidade.md`).
>
> - **`criado_em`/`atualizado_em` datam esta preparação, não a origem legada** — a datação original, se existir, está no corpo verbatim abaixo (ou no bloco `o original declara`, quando reconhecida).
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/auditoria_falha_p41_sem_baseline_grau7_v1.md`
> - **digest da origem:** `c2415927c81c1e8c…`
> - **o original declara:** *"Status: Resultado experimental local"* · *"Nivel de Rigor: R2 computacional local"* · *"Status: `PASSOU`."*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `veredito`
> - **estado_epistemico:** `apoiado`
> - **rigor:** `R2`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: auditoria_falha_p41_sem_baseline_grau7.py

---
# Auditoria da falha p=41 nos vetores sem baseline do grau 7

## Autor

Guilherme Farias Lima

## Status

Resultado experimental local

## Nivel de Rigor

R2 computacional local

## Resumo

A S1-294 mostrou que o agregado ponderado dos `5` vetores recorrentes
`SEM_AJUSTE_BASELINE` do grau `7` falha divisibilidade por `p-5` apenas em
`p=41`, com residuo `24 mod 36`. Esta nota testa se o complemento aparece nas
orbitas baseline ou por tamanho/familia.

## Hipotese

Se o fator `p-5` e propriedade do agregado setimo, entao o residuo
`24 mod 36` dos sem-baseline em `p=41` deve ser compensado por residuos
ponderados das orbitas baseline ou por algum agrupamento transversal.

## Predicao

Ao somar `tamanho * valor_p` por familia e tamanho, esperamos observar:

- total sem-baseline em `p=41` com residuo `24`;
- alguma contribuicao baseline com residuo complementar `12 mod 36`;
- total global setimo divisivel por `p-5`, caso o cancelamento ja esteja
  contido nas `108` orbitas classificadas.

## Criterio de Sucesso

A auditoria passa se localizar explicitamente o complemento ou mostrar que o
grau `7` total ainda falha no nivel do diagnostico atual.

## Criterio de Fracasso

Falhar se os totais de orbitas por tamanho nao reproduzirem `108`, se o
residuo sem-baseline `24 mod 36` nao for reproduzido ou se qualquer ajuste
interpolado for introduzido.

## Validacao Computacional

- Arquivo: `validacoes/auditoria_falha_p41_sem_baseline_grau7.py`
- Entrada: CSVs `diagnostico_setimas_tamanho{48,24,12,8}_c4_gamma.csv`
- Saida: `resultados/auditoria_falha_p41_sem_baseline_grau7.txt` e
  `resultados/falha_p41_por_familia_grau7.csv`
- Status: `PASSOU`.

## Resultado da Auditoria

A validacao reproduziu `108` orbitas, com tamanhos `{48:48,24:36,12:18,8:6}`,
`35` orbitas `SEM_AJUSTE_BASELINE` e `73` orbitas baseline.

Resultado principal:

- o agregado sem-baseline em `p=41` tem residuo `24 mod 36`;
- as familias baseline somadas tem residuo `0 mod 36` em `p=41`;
- nenhuma familia baseline apresenta o complemento `12 mod 36`;
- o total das `108` orbitas de grau `7` tambem falha em `p=41`, com residuo
  `24 mod 36`;
- nos demais primos auditados `13,17,29,37,53`, os agregados baseline,
  sem-baseline e total ficam divisiveis por `p-5`.

Interpretacao conservadora: a falha em `p=41` nao e compensada pelas familias
baseline do diagnostico atual. Portanto, o subtotal setimo permanece bloqueado
e a prioridade passa a ser red team do proprio dado em `p=41`: recomputar
classes/familias afetadas a partir da definicao antes de formular qualquer
explicacao estrutural.

## Red Team

- Contraexemplo simples: o complemento pode existir apenas em `p=41`, sem ser
  padrao geral.
- Risco de artefato: os CSVs sao diagnosticos locais com seis primos.
- Risco semantico: fechar residuo modulo `p-5` nao prova formula setima.
- Conclusao: complemento baseline nao localizado. `X_k`, `W_3` e subtotal
  setimo continuam bloqueados.
