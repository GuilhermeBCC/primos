---
id: CCL-validacao-rotacao-complemento-cascata-2026-05-10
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
> - **origem legada:** `obsidian/brain/concluidas/coordenadas_primoriais/resultados/validacao_rotacao_complemento_cascata_2026-05-10.md`
> - **digest da origem:** `cf587eb060d9d95a…`
> - **o original declara:** *"Status:"*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `veredito`
> - **estado_epistemico:** `nao_testado`
> - **rigor:** `R0`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: validar_rotacao_hiperplanos.py, validar_complemento_cascata.py

---
# Validacao Rotacao, Complemento e Cascata -- 2026-05-10

> Pesquisa: Contadores Primoriais

---

## 1. Rotacao dos Hiperplanos

Comando:

```bash
python3 obsidian/brain/pesquisas/contadores_primoriais/codigos/validar_rotacao_hiperplanos.py
```

Status:

```text
VALIDACAO_ROTACAO_HIPERPLANOS_OK
```

Escopo:

| k | W | q | W^-1 mod q | Falhas divisibilidade | Falhas rotacao |
|---:|---:|---:|---:|---:|---:|
| 3 | 30 | 7 | 4 | 0 | 0 |
| 3 | 30 | 11 | 7 | 0 | 0 |
| 3 | 30 | 13 | 10 | 0 | 0 |
| 4 | 210 | 11 | 1 | 0 | 0 |
| 4 | 210 | 13 | 7 | 0 | 0 |
| 5 | 2310 | 13 | 3 | 0 | 0 |

---

## 2. Complemento da Uniao de Hiperplanos e Cascata Exata

Comando:

```bash
python3 obsidian/brain/pesquisas/contadores_primoriais/codigos/validar_complemento_cascata.py
```

Status:

```text
VALIDACAO_COMPLEMENTO_CASCATA_OK
```

Escopo:

| k | W | limite | candidatos coprimos checados | primos no complemento | falhas |
|---:|---:|---:|---:|---:|---:|
| 1 | 2 | 5.000 | 2.499 | 668 | 0 |
| 2 | 6 | 20.000 | 6.666 | 2.260 | 0 |
| 3 | 30 | 100.000 | 26.665 | 9.589 | 0 |
| 4 | 210 | 100.000 | 22.856 | 9.588 | 0 |
| 5 | 2310 | 100.000 | 20.778 | 9.587 | 0 |

---

## 3. Interpretacao

As validacoes confirmam computacionalmente:

1. cada hiperplano vira uma classe periodica no odometro;
2. primos sao o complemento da uniao dos hiperplanos relevantes;
3. a formula da cascata exata coincide com primalidade nos limites testados.
