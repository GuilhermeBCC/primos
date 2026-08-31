---
id: STV-metrica-mod7-t5-residual
tipo_documento: investigacao.pre_registro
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/red_team/metrica_mod7_t5_residual.md`
> - **digest da origem:** `3a83acb23b40d40c…`
> - **o original declara:** *"Status: metrica fixada para primeiro red team executavel."* · *"Nivel de rigor: R1."*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `hipotese_experimental`
> - **estado_epistemico:** `inconclusivo`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: red_team_mod7_t5_residual.py

---
# Metrica Mod 7 - Residuo de T5

Autor intelectual da frente: Guilherme Farias Lima.

Status: metrica fixada para primeiro red team executavel.

Nivel de rigor: R1.

## Objetivo

Testar a hipotese mod 7 sem usar `c_6/W_3`, ainda bloqueado, usando apenas a camada `c_5/T_5` ja validada em R1.

## Metrica escolhida

Para cada primo `p == 1 mod 4`, calcular:

```txt
T5(p) = sum_{v != 0,1} chi(v) a_v^2 + p - 3
a_v = -sum_x chi(x(x-1)(x-v))
```

Definir:

```txt
y(p) = T5(p)/p
```

Remover por regressao linear os controles:

```txt
1, 1/p, u/p
```

onde:

```txt
p = a^2 + b^2, a impar, b par
u = a^2 - b^2.
```

A metrica final e:

```txt
residuo_T5_mod7(p) = y(p) - y_hat(p).
```

## Por que esta metrica

- Usa uma camada ja validada (`T_5`).
- Evita usar `c_6/W_3`, que ainda esta bloqueado.
- Remove parte de escala e componente gaussiano simples antes de testar mod 7.
- Nao usa os quatro primos suspeitos como definicao da metrica.

## Predicao

Se houver anomalia mod 7 na camada `T_5`, a classe `p mod 7` deve explicar os residuos melhor que shuffles aleatorios e deve permanecer comparavel a congruencias alternativas.

## Criterio de morte nesta metrica

Refutar ou enfraquecer a hipotese mod 7 nesta camada se:

1. o efeito por `p mod 7` nao superar o envelope de shuffle;
2. congruencias alternativas (`mod 8`, `mod 20`, `mod 28`, `mod 56`) explicarem tanto ou mais;
3. os quatro primos citados nao forem outliers na metrica;
4. o sinal depender de apenas uma faixa de `p`.

## Validacao

- Script: `validacoes/red_team_mod7_t5_residual.py`
- Resultado: `resultados/red_team_mod7_t5_residual.txt`

## Limite

Mesmo se esta metrica falhar, isso nao refuta uma anomalia mod 7 em `c_6/W_3`; refuta apenas a formulacao testada na camada `T_5`.
