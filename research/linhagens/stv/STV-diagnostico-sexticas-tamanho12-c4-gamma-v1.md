---
id: STV-diagnostico-sexticas-tamanho12-c4-gamma-v1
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/diagnostico_sexticas_tamanho12_c4_gamma_v1.md`
> - **digest da origem:** `c13dd52d6116d1f5…`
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
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: diagnostico_sexticas_tamanho12_c4_gamma.py

---
# Diagnostico das orbitas sexticas de tamanho 12

## Autor

Guilherme Farias Lima

## Status

Diagnostico computacional.

## Nivel de Rigor

R1/R2 computacional local.

## Resumo

Esta nota diagnostica as `11` orbitas sexticas de tamanho `12` obtidas na
classificacao S1-275. O teste usa as mesmas familias baseline de borda e `u_p`
ja aplicadas aos blocos de tamanho `48` e `24`.

## Hipotese

Se a camada sextica ainda esta controlada por familias baseline, entao as
orbitas de tamanho `12` devem encaixar nas formulas conhecidas com holdout em
`p=53`.

## Predicao

Qualquer formula baseline que encaixar em `p=13,17,29,37,41` deve tambem
passar em `p=53`. Orbitas sem baseline devem ser preservadas como
`SEM_AJUSTE_BASELINE`, sem interpretacao como `X_k` ou `W_3`.

## Validacao Computacional

- Arquivo: `validacoes/diagnostico_sexticas_tamanho12_c4_gamma.py`
- Comando: `python validacoes/diagnostico_sexticas_tamanho12_c4_gamma.py`
- Resultado: `resultados/auditoria_diagnostico_sexticas_tamanho12_c4_gamma.txt`
- CSV: `resultados/diagnostico_sexticas_tamanho12_c4_gamma.csv`
- Status: `PASSOU`.
- Resultado: as `11` orbitas de tamanho `12` foram agrupadas em `5` vetores
  de treino e todas encaixaram em familias baseline com holdout `p=53`:
  `3` orbitas `(p-5)(p-7)`, `4` orbitas `-6(p-5)`, `1` orbita
  `2(p-4)(p-5)`, `2` orbitas `3(p-3)(p-5)` e `1` orbita `4u_p-2p+22`.
  Nao houve orbitas `SEM_AJUSTE_BASELINE`.

## Red Team

- Contraexemplo simples: baseline que passa no treino e falha no holdout.
- Risco de artefato: forcar formula nova com poucos pontos.
- Explicacao alternativa: orbitas pequenas podem exigir familias diferentes.
- Conclusao: consolidar o subtotal acumulado `48+24+12`.

## Evidencia Formal

- Demonstracao: nao.
- Contraexemplos conhecidos: nenhum no holdout `p=53`.
- Escopo onde a afirmacao vale: 11 representantes de tamanho `12`, treino
  `p=13,17,29,37,41` e holdout `p=53`.

## Limitacoes

Nao deriva formulas, nao consolida subtotal, nao valida `X_k` e nao valida
`W_3`.
