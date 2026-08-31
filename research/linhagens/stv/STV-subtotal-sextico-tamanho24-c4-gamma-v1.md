---
id: STV-subtotal-sextico-tamanho24-c4-gamma-v1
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/subtotal_sextico_tamanho24_c4_gamma_v1.md`
> - **digest da origem:** `6fe9386b23fcade6…`
> - **o original declara:** *"Status: Resultado experimental."* · *"Nivel de Rigor: R2 computacional local."* · *"Status: `PASSOU`."*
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
> - **verificação pendente:** conferir a demonstração linha a linha; nenhum marcador de conclusão (∎/QED) foi encontrado no corpo; rodar/conferir o(s) artefato(s) citado(s) no corpo: auditoria_subtotal_sextico_tamanho24_c4_gamma.py

---
# Subtotal sextico das orbitas de tamanho 24

## Autor

Guilherme Farias Lima

## Status

Resultado experimental.

## Nivel de Rigor

R2 computacional local.

## Resumo

Esta nota consolida o subtotal das `38` orbitas sexticas de tamanho `24` de
`M4`, usando as familias baseline diagnosticadas em S1-278.

## Hipotese Central

As orbitas sexticas de tamanho `24` somam

```txt
S6_24 = 24(18p^2 - 10p u_p - 304p + 72u_p + 1136).
```

## Desenvolvimento

Pela classificacao S1-278, as orbitas de tamanho `24` se distribuem como:

- `12` orbitas `(p-5)(p-7)`;
- `12` orbitas `-6(p-5)`;
- `3` orbitas `2(p-4)(p-5)`;
- `1` orbita `2u_p-4p+26`;
- `5` orbitas `-2(p-5)(u_p+2)`;
- `5` orbitas `4u_p-2p+22`.

Multiplicando a soma dos representantes pela multiplicidade `24`, obtemos:

```txt
S6_24 = 24(18p^2 - 10p u_p - 304p + 72u_p + 1136).
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_subtotal_sextico_tamanho24_c4_gamma.py`
- Comando: `python validacoes/auditoria_subtotal_sextico_tamanho24_c4_gamma.py`
- Resultado: `resultados/auditoria_subtotal_sextico_tamanho24_c4_gamma.txt`
- CSV: `resultados/subtotal_sextico_tamanho24_c4_gamma.csv`
- Status: `PASSOU`.
- Resultado: o subtotal com multiplicidade `24` coincidiu com
  `24(18p^2 - 10p u_p - 304p + 72u_p + 1136)` em
  `p=13,17,29,37,41,53`. O residuo parcial acumulado
  `R_ge6-S6_48-S6_24` permaneceu nao trivial, com gcd `24` e sinais mistos.

## Red Team

- Contraexemplo simples: erro de multiplicidade orbital `24`.
- Risco de artefato: depender dos valores por representantes sem prova
  simbolica.
- Explicacao alternativa: o subtotal pode estar correto sem explicar orbitas
  menores nem validar `W_3`.
- Conclusao provisoria: auditar contra os valores por representantes e medir
  `R_ge6-S6_48-S6_24`.

## Evidencia Formal

- Demonstracao: nao.
- Contraexemplos conhecidos: nenhum nos primos auditados.
- Escopo onde a afirmacao vale: valores de representantes da S1-278 e
  comparacao agregada nos primos `13,17,29,37,41,53`.

## Limitacoes

Nao fecha o grau `6` total, nao prova formulas orbitais, nao valida `X_k` e nao
valida `W_3`.
