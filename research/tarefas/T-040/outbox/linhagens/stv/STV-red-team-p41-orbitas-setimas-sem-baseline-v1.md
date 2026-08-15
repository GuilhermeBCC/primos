---
id: STV-red-team-p41-orbitas-setimas-sem-baseline-v1
tipo_documento: avaliacao.red_team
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/red_team_p41_orbitas_setimas_sem_baseline_v1.md`
> - **digest da origem:** `76e5202ad8f4163a…`
> - **o original declara:** *"Status: Resultado experimental local"* · *"Nivel de Rigor: R2 computacional local"* · *"Status: `PASSOU`."*

---
# Red team p=41 das orbitas setimas sem baseline

## Autor

Guilherme Farias Lima

## Status

Resultado experimental local

## Nivel de Rigor

R2 computacional local

## Resumo

A S1-295 isolou uma falha residual em `p=41`: as `35` orbitas
`SEM_AJUSTE_BASELINE` do grau `7` somam residuo ponderado `24 mod 36`, enquanto
as orbitas baseline somam residuo `0 mod 36`. Esta nota faz red team do dado:
recalcula diretamente os valores `p=41` dos representantes sem-baseline e
compara contra os CSVs de diagnostico.

## Hipotese

Se a falha `p=41` for artefato de geracao dos CSVs ou de agrupamento orbital,
entao a recomputacao direta dos representantes sem-baseline deve divergir dos
valores salvos ou dos tamanhos orbitais esperados.

## Predicao

O teste deve:

- reconstruir as `35` classes sem-baseline a partir dos CSVs;
- recalcular `valor_p41` diretamente por produto dos sete fatores em `D_4`;
- comparar cada valor recalculado com o CSV;
- verificar se o residuo ponderado `24 mod 36` e reproduzido;
- listar as classes que contribuem para o residuo.

## Criterio de Sucesso

A auditoria passa se reproduzir `35` classes, todos os valores `p=41` do CSV e
o residuo ponderado `24 mod 36`.

## Criterio de Fracasso

Falhar se qualquer classe divergir do CSV, se o total sem-baseline nao for
`35`, ou se a tabela de caracteres quadráticos em `p=41` nao passar sanity
check.

## Validacao Computacional

- Arquivo: `validacoes/red_team_p41_orbitas_setimas_sem_baseline.py`
- Entrada: CSVs `diagnostico_setimas_tamanho{48,24,12,8}_c4_gamma.csv`
- Saida: `resultados/red_team_p41_orbitas_setimas_sem_baseline.txt` e
  `resultados/red_team_p41_orbitas_setimas_sem_baseline.csv`
- Status: `PASSOU`.

## Resultado da Auditoria

A recomputacao direta em `p=41` passou nos controles locais:

- sanity check de caracteres quadraticos: `1` zero, `20` residuos, `20`
  nao-residuos e soma `0`;
- `35` classes `SEM_AJUSTE_BASELINE` reconstruidas;
- `mismatches_csv=[]`;
- `orbit_size_mismatches=[]`;
- total ponderado recomputado: `8448`;
- residuo ponderado: `8448 mod 36 = 24`.

Conclusao conservadora: a falha `p=41` nao e erro simples de CSV, nem erro de
tamanho orbital dos representantes. Ela foi reproduzida por recomputacao direta
dos representantes sem-baseline. Ainda falta auditar constancia por todos os
membros orbitais ou testar se a cauda de grau `8+` cancela esse residuo.

## Red Team

- Risco remanescente: recomputa representantes, nao todos os membros orbitais.
- Risco metodologico: ainda depende das mesmas definicoes locais de fatores.
- Conclusao: a falha `p=41` deve ser tratada como dado reproduzido no nivel
  dos representantes, nao como erro simples de CSV. `X_k`, `W_3` e subtotal
  setimo continuam bloqueados.
