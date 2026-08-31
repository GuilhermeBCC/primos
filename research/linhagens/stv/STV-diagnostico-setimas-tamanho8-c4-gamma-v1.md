---
id: STV-diagnostico-setimas-tamanho8-c4-gamma-v1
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/diagnostico_setimas_tamanho8_c4_gamma_v1.md`
> - **digest da origem:** `705ca4186e5705a0…`
> - **o original declara:** *"Status: Resultado experimental local"* · *"Nivel de Rigor: R1/R2 computacional local"* · *"Status: `PASSOU`."*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `veredito`
> - **estado_epistemico:** `apoiado`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: diagnostico_setimas_tamanho8_c4_gamma.py

---
# Diagnostico das orbitas setimas de tamanho 8

## Autor

Guilherme Farias Lima

## Status

Resultado experimental local

## Nivel de Rigor

R1/R2 computacional local

## Resumo

Esta nota diagnostica as `6` orbitas de tamanho `8` da classificacao de grau
`7`. Ela fecha a varredura por tamanhos `48/24/12/8` antes de qualquer
subtotal setimo.

## Resultado da Auditoria

A auditoria passou como diagnostico local:

- `orbitas_tamanho8=6`;
- `familias_por_vetor_treino=3`;
- `3/6` orbitas encaixaram em familias baseline conservadoras com holdout
  `p=53`;
- `3/6` orbitas ficaram `SEM_AJUSTE_BASELINE`;
- `holdout_failures=[]`;
- `3/6` orbitas falharam divisibilidade por `p-5` em todos os seis primos.

O tamanho `8` nao fecha totalmente em baseline e nao restaura a hipotese de
fator orbital geral `p-5`.

## Hipotese

Se os tamanhos pequenos concentram o cancelamento que preserva `p-5` no
agregado `R_ge7`, entao as orbitas de tamanho `8` devem ter perfil mais
regular de baseline e divisibilidade por `p-5` do que os tamanhos grandes.

## Predicao

A auditoria deve avaliar os seis representantes em `p=13,17,29,37,41,53`,
testar familias baseline conservadoras, registrar `SEM_AJUSTE_BASELINE` e
medir falhas de `p-5`.

## Criterio de Sucesso

O teste passa se as `6` orbitas forem avaliadas, se todo ajuste baseline
passar no holdout `p=53`, e se qualquer orbita sem baseline for preservada
sem interpolacao.

## Criterio de Fracasso

Falhar se a contagem de orbitas tamanho `8` discordar da classificacao
S1-287, se houver falha de holdout, ou se uma familia nova for promovida sem
red team.

## Validacao Computacional

- Arquivo: `validacoes/diagnostico_setimas_tamanho8_c4_gamma.py`
- Entrada: `resultados/classificacao_setima_c4_gamma.csv`
- Saida: `resultados/auditoria_diagnostico_setimas_tamanho8_c4_gamma.txt` e
  `resultados/diagnostico_setimas_tamanho8_c4_gamma.csv`
- Status: `PASSOU`.
- Resultado: baseline parcial; sem `X_k` ou `W_3`.

## Red Team

- Contraexemplo simples: uma das seis orbitas falhar no holdout `p=53`.
- Risco de artefato: amostra pequena por tamanho.
- Risco semantico: mesmo fechamento total em baseline nao validaria `W_3`.
- Conclusao: manter `X_k` e `W_3` bloqueados.

## Proximo Passo

Consolidar os diagnosticos setimos por tamanhos `48/24/12/8`, somando
contagens de baseline, orbitas sem ajuste e falhas de `p-5`, antes de qualquer
subtotal de grau `7`.
