---
id: CCL-dominio-fatorial-2026-05-11
tipo_documento: estudo.registro_execucao
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-08-11
---

> **Documento migrado — fase `preparada`.** O legado continua autoritativo até a fase
> `migrada`. O corpo abaixo é o original **verbatim**: nada foi reescrito ou
> reclassificado. Nenhum campo epistemológico foi atribuído — a preparação transcreve,
> não atribui (`research/governanca/protocolos/migracao-entidade.md`).
>
> - **origem legada:** `obsidian/brain/concluidas/dominios_primoriais_amplos/resultados/dominio_fatorial_2026-05-11.md`
> - **digest da origem:** `d3bf8326d8913f25…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `resultado_computacional`
> - **estado_epistemico:** `nao_testado`
> - **rigor:** `R0`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: validar_dominio_fatorial.py

---
# Validacao do Dominio Fatorial

> Autoria da pesquisa: Guilherme Farias Lima, cientista da computacao formado pela Universidade Federal do Para.
> Assistencia tecnica: Codex, organizando validacao computacional e documentacao.
> Validacao: `../codigos/validar_dominio_fatorial.py`

---

## Definicoes testadas

```text
F_M(n)     = n! mod M
UFact_M(n) = produto dos k <= n com gcd(k,M)=1, mod M
```

## Resultados

| M | fatores | maior fator | primeiro n com n! = 0 mod M | cru colapsa? | cru zerado apos corte? | phi(M) | ciclo UFact | periodo | celulas UFact | UFact sempre unidade? |
|---:|---|---:|---:|---|---|---:|---:|---:|---:|---|
| 30 | `[2, 3, 5]` | 5 | 5 | sim | sim | 8 | 1 | 30 | 6 | sim |
| 210 | `[2, 3, 5, 7]` | 7 | 7 | sim | sim | 48 | 1 | 210 | 28 | sim |
| 2310 | `[2, 3, 5, 7, 11]` | 11 | 11 | sim | sim | 480 | 1 | 2310 | 296 | sim |
| 30030 | `[2, 3, 5, 7, 11, 13]` | 13 | 13 | sim | sim | 5760 | 1 | 30030 | 3620 | sim |

## Checks

| check | status |
|---|---|
| `fatorial_cru_colapsa_no_maior_fator` | OK |
| `fatorial_cru_inutil_apos_corte` | OK |
| `ufact_ciclo_fecha_em_1` | OK |
| `ufact_permanece_em_unidades` | OK |
| `ufact_tem_celulas_nao_degeneradas` | OK |

## Conclusao operacional

O dominio fatorial cru deve ser tratado como diagnostico degenerado em modulos primoriais. O dominio fatorial util e a fase fatorial restrita as unidades da roda.
