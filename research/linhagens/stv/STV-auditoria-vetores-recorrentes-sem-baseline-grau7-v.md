---
id: STV-auditoria-vetores-recorrentes-sem-baseline-grau7-v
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/auditoria_vetores_recorrentes_sem_baseline_grau7_v1.md`
> - **digest da origem:** `368da3176830abb7…`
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
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: auditoria_vetores_recorrentes_sem_baseline_grau7.py

---
# Auditoria dos vetores recorrentes sem baseline no grau 7

## Autor

Guilherme Farias Lima

## Status

Resultado experimental local

## Nivel de Rigor

R2 computacional local

## Resumo

Esta nota audita os `5` vetores recorrentes `SEM_AJUSTE_BASELINE` encontrados
na consolidacao do grau `7`. A S1-293 mostrou que o vetor dominante
`(-48,312,-912,2112,-600)` falha individualmente o fator `p-5` em `p=41`, mas
recupera divisibilidade apos ponderacao por tamanho orbital. A S1-294 testa
se esse comportamento e geral ou excepcional.

## Hipotese

Se a divisibilidade por `p-5` e restaurada por cancelamento/multiplicidade
orbital, entao os vetores recorrentes sem baseline devem apresentar
contribuicoes ponderadas divisiveis por `p-5` em mais casos do que os valores
individuais.

## Predicao

O teste deve:

- localizar os `5` vetores recorrentes sem baseline;
- medir numero de classes, distribuicao por tamanho e peso orbital total;
- calcular residuos individuais modulo `p-5`;
- calcular residuos ponderados por tamanho orbital modulo `p-5`;
- classificar quais vetores restauram `p-5` apos ponderacao.

## Criterio de Sucesso

A auditoria passa se reproduzir os `35` registros `SEM_AJUSTE_BASELINE`,
identificar os `5` vetores recorrentes e separar restauração ponderada de
falha persistente.

## Criterio de Fracasso

Falhar se o total de linhas sem baseline discordar da consolidacao, se algum
vetor recorrente nao for reconstruido ou se um ajuste interpolado for usado
como formula.

## Validacao Computacional

- Arquivo: `validacoes/auditoria_vetores_recorrentes_sem_baseline_grau7.py`
- Entrada: CSVs `diagnostico_setimas_tamanho{48,24,12,8}_c4_gamma.csv`
- Saida: `resultados/auditoria_vetores_recorrentes_sem_baseline_grau7.txt` e
  `resultados/vetores_recorrentes_sem_baseline_grau7.csv`
- Status: `PASSOU`.

## Resultado da Auditoria

A validacao reconstruiu `35` linhas `SEM_AJUSTE_BASELINE` e `5` vetores
recorrentes. O peso orbital total recorrente foi `1056`.

Resultado principal:

- a restauracao ponderada de `p-5` nao e geral;
- `2/5` vetores ficaram divisiveis por `p-5` apos ponderacao em todos os seis
  primos;
- `3/5` vetores mantiveram falha ponderada em `p=41`;
- o agregado ponderado dos `5` vetores tambem falha em `p=41`, com residuo
  `24 mod 36`;
- para `p=13,17,29,37,53`, o agregado ponderado dos sem-baseline e divisivel
  por `p-5`.

Interpretacao conservadora: a ponderacao orbital explica parte do cancelamento
observado, mas nao fecha sozinha a camada sem-baseline. Qualquer subtotal do
grau `7` deve primeiro isolar o residuo de `p=41` e verificar se ele cancela
com orbitas baseline ou com pareamento transversal ainda nao identificado.

## Red Team

- Contraexemplo simples: um vetor pode restaurar `p-5` por divisibilidade do
  peso total, nao por estrutura aritmetica.
- Risco de artefato: apenas seis primos e vetores extraidos de diagnostico
  local.
- Risco semantico: residuo ponderado zero nao prova formula fechada.
- Conclusao: manter subtotal setimo, `X_k` e `W_3` bloqueados. A falha
  ponderada em `p=41` precisa de auditoria especifica antes de qualquer
  formula.
