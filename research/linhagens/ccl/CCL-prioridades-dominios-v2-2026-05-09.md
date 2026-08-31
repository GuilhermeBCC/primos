---
id: CCL-prioridades-dominios-v2-2026-05-09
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
> - **origem legada:** `obsidian/brain/concluidas/dominios_primoriais_amplos/resultados/prioridades_dominios_v2_2026-05-09.md`
> - **digest da origem:** `dd0489d5f885c39c…`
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
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: definir_prioridades_dominios_v2.py

---
# Prioridades dos Dominios v2

> Autoria da pesquisa: Guilherme Farias Lima.
> Validacao: `../codigos/definir_prioridades_dominios_v2.py`

---

## Mudanca em relacao a v1

A versao `v1` colocava `M2310 quadratico_spf` como centro operacional geral.
A versao `v2` separa dois eixos:

```text
eixo natural dos primos:
  medir fundo sem SPF/cofactor

eixo composicional zeta(3):
  medir fronteira apos SPF/cofactor
```

## Validacoes usadas

| criterio | valor | decisao |
|---|---:|---|
| score natural `Q2310` | 0.836092 | base natural |
| retencao `Q30030 -> Q2310` | 0.249684 | lupa local |
| retencao `Q30030 -> Q30` | 0.036577 | detalhe fino cancela |
| `M2310 quadratico_spf` primo vs sq comp | 0.968510 | composicional |
| `M2310 q2 cofactor` primo vs sq comp | 0.966445 | fronteira cofactor |
| `zeta(3)` q2 herdado vs proprio | 0.965911 | fronteira principal |
| `zeta(3)` q2 sq vs nao-sq | 0.062020 | fundo secundario |
| `zeta(3)` quadratico_spf sq vs nao-sq | 0.967014 | controle de contaminacao |
| `Omega=1` na classe 1 | 1.000000 | ancora herdada |
| `Omega=2` fora classe 1 | 0.965911 | camada propria |

## Eixo A - Natureza dos primos

| prioridade | dominio | papel | regra de uso |
|---|---|---|---|
| P1 | `Q2310 + squarefree/nao-squarefree` | dominio-base natural | sempre medir antes de dominios com fatoracao |
| P2 | `Q30030` | lupa local | usar apenas onde `Q2310` apontar residual candidato |
| P3 | `Q30`, `Q210` | controles compactos | verificar projecao e cancelamento |
| P4 | `U30030`, rodas muito finas | fragmentacao | evitar como base nesta escala |

## Eixo B - zeta(3) e composicao

| prioridade | dominio | papel | regra de uso |
|---|---|---|---|
| P1 | `M2310 q2 cofactor` | fronteira explicativa | explicar `Omega=1` contra `Omega=2` |
| P1 | `M2310 quadratico_spf` | controle operacional | comparar qualquer novo dominio de `zeta(3)` |
| P2 | `M30030 q2 cofactor` | lupa de fronteira | refinar classe `1` quando houver suporte |
| P2 | `M210 cubico_spf` | controle compacto | manter alinhamento com a camada Cubica |
| P3 | `M2310 cubico_spf` | fragmentado | usar apenas com suporte adaptativo |
| P4 | `produto/cofactor` direto | limite diagnostico | nao tratar como controle final |

## Protocolo padrao a partir da v2

Toda nova analise de dominio deve responder nesta ordem:

```text
1. O que aparece em Q2310 sem SPF/cofactor?
2. O efeito sobrevive ao separar squarefree e nao-squarefree?
3. Se for zeta(3), q2 cofactor explica a fronteira?
4. quadratico_spf melhora o controle operacional?
5. Q30030/M30030 adiciona detalhe com suporte suficiente?
```

## Conclusao

A prioridade v2 nao descarta `M2310 quadratico_spf`; ela reposiciona o dominio.

```text
Q2310:
  melhor base natural dos primos.

M2310 q2 cofactor:
  melhor explicacao da fronteira zeta(3).

M2310 quadratico_spf:
  melhor controle operacional quando SPF ja esta disponivel.

Q30030/M30030:
  lupa local, nao base principal.
```
