---
id: STV-red-team-e7-e8-padroes-primos-maiores-v1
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/red_team_e7_e8_padroes_primos_maiores_v1.md`
> - **digest da origem:** `176053acd0b1eec8…`
> - **o original declara:** *"Status: Resultado experimental local."* · *"Nivel de Rigor: R2 computacional local."*

---
# Red Team de `e7+e8` por Padroes em Primos Maiores

## Autor

Guilherme Farias Lima

## Status

Resultado experimental local.

## Nivel de Rigor

R2 computacional local.

## Hipotese

Se o fechamento modular de `e7+e8` por padroes `(zeros, negativos)` nao e artefato dos seis primos iniciais, entao ele deve persistir em primos maiores `p == 1 mod 4`.

## Predicao

Ao recomputar diretamente o dominio `D4` para `p=61,73,89`, a soma `e7+e8` deve ter residuo zero modulo `p-5`. O fechamento pode ocorrer padrao a padrao, por involucao simples, por agrupamentos pequenos ou apenas por cancelamento global.

## Criterio de Sucesso

A validacao passa se:

- o sanity check `|D4|=(p-2)(p-3)(p-4)(p-5)` passar em todos os primos;
- `e7+e8_residue=0` modulo `p-5` em todos os primos;
- os residuos nao nulos forem registrados sem suavizar anomalias.

## Criterio de Fracasso

A hipotese e enfraquecida se algum primo maior apresentar `e7+e8_residue != 0` modulo `p-5` ou se o sanity check do dominio falhar.

## Validacao Computacional

- Arquivo: `validacoes/red_team_e7_e8_padroes_primos_maiores.py`
- Saida: `resultados/red_team_e7_e8_padroes_primos_maiores.txt`
- CSV completo: `resultados/red_team_e7_e8_padroes_primos_maiores.csv`
- CSV resumido: `resultados/red_team_e7_e8_padroes_primos_maiores_resumo.csv`

## Resultado da Primeira Execucao

Comando:

```txt
python validacoes/red_team_e7_e8_padroes_primos_maiores.py --primes 61
```

Resultado:

```txt
p=61
mod=56
d4_ok=True
e7_residue=40
e8_residue=0
e7e8_residue=40
status_global=FALHOU
```

Conclusao local: `p=61` e um contraexemplo experimental para a hipotese de que `e7+e8` sempre fecha modulo `p-5` por padroes elementares. Como o resultado contradiz S1-299/S1-300 extrapolados dos seis primos iniciais, ele deve passar por contra-auditoria independente antes de qualquer interpretacao teorica.

## Red Team

**Contraexemplo simples:** encontrado experimentalmente em `p=61`, com `e7+e8_residue=40 mod 56` e sanity `D4` aprovado.

**Risco de artefato:** custo combinatorio alto e dependencia de enumeração direta de `D4`; mitigado pelo sanity check de cardinalidade.

**Explicacao alternativa:** o fechamento pode ser uma identidade elementar de sinais, nao uma estrutura modular nova.

**Conclusao permitida:** dizer que a hipotese forte de fechamento uniforme foi refutada experimentalmente pela execucao atual, pendente de contra-auditoria.

**Conclusao proibida:** promover formula geral, originalidade, `X_k` ou `W_3`.

## Limitacoes

Tres primos maiores nao provam congruencia geral. Agrupamentos pequenos de residuos nao sao prova canonica.

## Proximo Passo

Contra-auditar `p=61` por caminho independente: recomputar graus `7` e `8` diretamente, comparar com os totais por padroes, testar se `grau7+cauda8_14` tambem falha e verificar se a diferenca vem da definicao `e7+e8` ou do recorte por padroes.
