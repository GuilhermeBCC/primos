---
id: STV-diagnostico-sexticas-pequenas-c4-gamma-v1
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/diagnostico_sexticas_pequenas_c4_gamma_v1.md`
> - **digest da origem:** `2e4ed76e1b5fc239…`
> - **o original declara:** *"Status: Diagnostico computacional."* · *"Nivel de Rigor: R1/R2 computacional local."* · *"Status: `PASSOU`."*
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
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: diagnostico_sexticas_pequenas_c4_gamma.py

---
# Diagnostico das orbitas sexticas pequenas

## Autor

Guilherme Farias Lima

## Status

Diagnostico computacional.

## Nivel de Rigor

R1/R2 computacional local.

## Resumo

Esta nota diagnostica as 7 orbitas sexticas restantes, de tamanhos `8`, `6`,
`4` e `1`. Elas totalizam `39/3003` termos e decidem se o bloco sextico total
`B6` fecha nas familias baseline ou exige novo ajuste.

## Hipotese

Se a camada sextica bruta ainda e controlada por borda e `u_p`, entao as orbitas
pequenas tambem devem encaixar em familias baseline com holdout em `p=53`.

## Predicao

Qualquer formula baseline que encaixar em `p=13,17,29,37,41` deve tambem
passar em `p=53`. Se alguma orbita ficar `SEM_AJUSTE_BASELINE`, `B6` nao deve
ser consolidado sem nova rodada de ajuste.

## Validacao Computacional

- Arquivo: `validacoes/diagnostico_sexticas_pequenas_c4_gamma.py`
- Comando: `python validacoes/diagnostico_sexticas_pequenas_c4_gamma.py`
- Resultado: `resultados/auditoria_diagnostico_sexticas_pequenas_c4_gamma.txt`
- CSV: `resultados/diagnostico_sexticas_pequenas_c4_gamma.csv`
- Status: `PASSOU`.
- Resultado: as `7` orbitas pequenas, totalizando `39` termos, fecharam em
  familias baseline com holdout `p=53`: `1` orbita `-6(p-5)`, `1` orbita
  `2(p-4)(p-5)`, `2` orbitas `2u_p(p-4)(p-5)`, `2` orbitas
  `3(p-3)(p-5)` e `1` orbita `4u_p-2p+22`. Nao houve orbitas
  `SEM_AJUSTE_BASELINE`.

## Red Team

- Contraexemplo simples: uma orbita pequena encaixa no treino mas falha no
  holdout.
- Risco de artefato: orbita de tamanho `1` pode ser termo polinomial puro e
  nao deve ser confundida com `c_6` ou `W_3`.
- Explicacao alternativa: a novidade, se existir, pode estar concentrada nos
  estabilizadores grandes.
- Conclusao: preparar consolidacao total `B6`.

## Evidencia Formal

- Demonstracao: nao.
- Contraexemplos conhecidos: nenhum no holdout `p=53`.
- Escopo onde a afirmacao vale: 7 representantes pequenos em
  `p=13,17,29,37,41,53`.

## Limitacoes

Nao deriva formulas, nao consolida `B6`, nao valida `X_k` e nao valida `W_3`.
