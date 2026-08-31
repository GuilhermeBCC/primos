---
id: STV-subtotal-sextico-48-24-12-c4-gamma-v1
tipo_documento: formal.derivacao
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-15
atualizado_em: 2026-08-15
---

> **Documento migrado — fase `preparada`.** O legado continua autoritativo até a fase
> `migrada`. O corpo abaixo é o original **verbatim**: nada foi reescrito ou
> reclassificado. Nenhum campo epistemológico foi atribuído — a preparação transcreve,
> não atribui (`research/governanca/protocolos/migracao-entidade.md`).
>
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/subtotal_sextico_48_24_12_c4_gamma_v1.md`
> - **digest da origem:** `4d63bd4bb2dc7104…`
> - **o original declara:** *"Status: Resultado experimental."* · *"Nivel de Rigor: R2 computacional local composicional."* · *"Status: `PASSOU`."*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `identidade`
> - **estado_epistemico:** `apoiado`
> - **rigor:** `R2`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`, `demonstracao_formal`
> - **verificação pendente:** conferir a demonstração linha a linha; nenhum marcador de conclusão (∎/QED) foi encontrado no corpo; rodar/conferir o(s) artefato(s) citado(s) no corpo: auditoria_subtotal_sextico_48_24_12_c4_gamma.py

---
# Subtotal sextico acumulado `48+24+12`

## Autor

Guilherme Farias Lima

## Status

Resultado experimental.

## Nivel de Rigor

R2 computacional local composicional.

## Resumo

Esta nota consolida os tres maiores blocos sexticos ja auditados: tamanhos
`48`, `24` e `12`. Juntos eles cobrem `2964/3003` termos sexticos de `M4`.

## Hipotese Central

O subtotal acumulado dos blocos de tamanho `48`, `24` e `12` e:

```txt
S6_48_24_12 = 12(83p^2 - 36p u_p - 1760p + 364u_p + 7277).
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_subtotal_sextico_48_24_12_c4_gamma.py`
- Comando: `python validacoes/auditoria_subtotal_sextico_48_24_12_c4_gamma.py`
- Resultado: `resultados/auditoria_subtotal_sextico_48_24_12_c4_gamma.txt`
- CSV: `resultados/subtotal_sextico_48_24_12_c4_gamma.csv`
- Status: `PASSOU`.
- Resultado: a composicao coincidiu com
  `12(83p^2 - 36p u_p - 1760p + 364u_p + 7277)` em
  `p=13,17,29,37,41,53`. O residuo parcial acumulado
  `R_ge6-S6_48-S6_24-S6_12` permaneceu nao trivial, com gcd `24` e sinais
  mistos.

## Red Team

- Contraexemplo simples: erro algebrico ao somar o bloco de tamanho `12` ao
  acumulado `48+24`.
- Risco de artefato: a validacao e composicional; depende dos subtotais e
  diagnosticos anteriores.
- Explicacao alternativa: o acumulado pode estar correto sem explicar as orbitas
  pequenas.
- Conclusao provisoria: usar como controle antes do diagnostico conjunto das
  orbitas `8/6/4/1`.

## Evidencia Formal

- Demonstracao: nao.
- Contraexemplos conhecidos: nenhum nos primos auditados.
- Escopo onde a afirmacao vale: composicao dos resultados S1-277, S1-279 e
  S1-281 em `p=13,17,29,37,41,53`.

## Limitacoes

Nao fecha o grau `6` total, nao prova formulas orbitais, nao valida `X_k` e nao
valida `W_3`.
