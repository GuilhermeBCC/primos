---
id: CCL-validacao-teoremas-2-3-2026-05-10
tipo_documento: avaliacao.relatorio_validacao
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
> - **origem legada:** `obsidian/brain/concluidas/coordenadas_primoriais/resultados/validacao_teoremas_2_3_2026-05-10.md`
> - **digest da origem:** `d2f892f9df204a6c…`
> - **o original declara:** *"Status: `VALIDACAO_TEOREMAS_2_3_OK`"*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `veredito`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: validar_teoremas_2_3.py

---
# Validacao dos Teoremas 2 e 3 -- 2026-05-10

> Pesquisa: Contadores Primoriais  
> Script: `../codigos/validar_teoremas_2_3.py`

---

## Comando

```bash
python3 obsidian/brain/pesquisas/contadores_primoriais/codigos/validar_teoremas_2_3.py
```

## Resultado

Status: `VALIDACAO_TEOREMAS_2_3_OK`

## Escopo Validado

### Teorema 2 -- Hiperplano de Divisibilidade

Casos no dominio de digitos:

| m | Periodo | q | Acertos da equacao | Multiplos esperados | Falhas |
|---:|---:|---:|---:|---:|---:|
| 2 | 30 | 2 | 15 | 15 | 0 |
| 2 | 30 | 3 | 10 | 10 | 0 |
| 3 | 210 | 7 | 30 | 30 | 0 |
| 3 | 210 | 11 | 20 | 20 | 0 |
| 4 | 2310 | 11 | 210 | 210 | 0 |
| 4 | 2310 | 13 | 178 | 178 | 0 |

Casos no espaco ambiente `F_q^{m+1}` para `q > p_m`:

| m | q | Coeficientes nao nulos? | Pontos do hiperplano | Esperado `q^m` |
|---:|---:|:---:|---:|---:|
| 3 | 7 | sim | 343 | 343 |
| 3 | 11 | sim | 1331 | 1331 |
| 4 | 11 | sim | 14641 | 14641 |
| 4 | 13 | sim | 28561 | 28561 |

### Teorema 3 -- Fatoracao Endereco/Odometro

Foram validados `N=0..30029` com coordenadas ate nivel 5.

| k | W=P_k# | phi(W) | Falhas reconstrucao | Falhas coprimalidade | Falhas coordenadas |
|---:|---:|---:|---:|---:|---:|
| 1 | 2 | 1 | 0 | 0 | 0 |
| 2 | 6 | 2 | 0 | 0 | 0 |
| 3 | 30 | 8 | 0 | 0 | 0 |
| 4 | 210 | 48 | 0 | 0 | 0 |
| 5 | 2310 | 480 | 0 | 0 | 0 |

## Leitura

O teste computacional confirma que a formula linear modular e equivalente a divisibilidade por `q` nos exemplos enumerados, e que a decomposicao `N=r+Wt` coincide com a divisao entre endereco primorial e odometro.
