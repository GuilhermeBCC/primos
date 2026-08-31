---
id: STV-auditoria-congruencia-contagens-padroes-e7-e8-v1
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/auditoria_congruencia_contagens_padroes_e7_e8_v1.md`
> - **digest da origem:** `42014d1872edf6b9…`
> - **o original declara:** *"Status: Resultado experimental local"* · *"Nivel de Rigor: R2 computacional local"* · *"Status: `PASSOU`."*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `veredito`
> - **estado_epistemico:** `apoiado`
> - **rigor:** `R2`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: auditoria_congruencia_contagens_padroes_e7_e8.py

---
# Auditoria da congruencia das contagens de padroes em e7+e8

## Autor

Guilherme Farias Lima

## Status

Resultado experimental local

## Nivel de Rigor

R2 computacional local

## Resumo

A S1-300 reduziu o fechamento de `e_7+e_8` modulo `p-5` a padroes
elementares `(zeros, negativos)`. Em `p=13,17,29` cada padrao fecha
individualmente; em `p=37,41,53` ha cancelamento entre padroes. Esta nota testa
se esses cancelamentos seguem involucoes simples nos valores de `n` (numero de
fatores negativos) ou se permanecem como congruencia global de contagens ainda
sem prova.

## Hipotese

Se o cancelamento entre padroes tem explicacao elementar simples, entao os
residuos nao nulos devem se organizar por uma involucao em `n`, como
`n -> 14-n`, `n -> 15-n` ou pareamento adjacente, com soma zero modulo `p-5`.

## Predicao

O teste deve:

- ler `resultados/e7_e8_por_padroes.csv`;
- isolar os padroes com residuo nao nulo;
- testar involucoes candidatas em `n`;
- buscar particoes pequenas de soma zero modulo `p-5`;
- classificar o mecanismo como pareamento simples, agrupamento pequeno ou
  cancelamento global sem explicacao local.

## Criterio de Sucesso

A auditoria passa se reproduzir que a soma total dos residuos nao nulos e zero
em cada primo problemático e se classificar as involucoes testadas.

## Criterio de Fracasso

Falhar se algum primo problemático nao tiver soma residual total zero ou se os
dados de entrada divergirem da S1-300.

## Validacao Computacional

- Arquivo: `validacoes/auditoria_congruencia_contagens_padroes_e7_e8.py`
- Entrada: `resultados/e7_e8_por_padroes.csv`
- Saida: `resultados/auditoria_congruencia_contagens_padroes_e7_e8.txt` e
  `resultados/congruencia_contagens_padroes_e7_e8.csv`
- Status: `PASSOU`.

## Resultado da Auditoria

A auditoria reproduziu soma residual zero nos seis primos, mas refutou uma
explicacao por involucao simples global:

- `all_total_residue_zero=True`;
- `simple_all=False`;
- resultado: `involucoes_simples_insuficientes`.

Classificacao por primo:

```txt
p=13,17,29: padrao_a_padrao
p=37: agrupamentos_pequenos
p=41: involucao_simples via n -> 15-n
p=53: agrupamentos_pequenos
```

Em `p=37`, as particoes encontradas foram:

```txt
[(2,24),(4,8)], [(6,24),(8,8)], [(9,16),(10,16)], [(12,16),(13,16)]
mod 32
```

Em `p=53`:

```txt
[(2,24),(4,24)], [(8,24),(14,24)]
mod 48
```

Conclusao conservadora: o cancelamento dos residuos de padroes e real na
amostra, mas nao segue uma involucao simples uniforme em `n`. O proximo passo
nao deve promover formula; deve tentar provar congruencias das contagens por
formulas em `p` ou ampliar a amostra de primos.

## Red Team

- Encontrar uma particao de soma zero nao e prova de involucao canonica.
- As involucoes simples falharam globalmente; isso nao refuta a existencia de
  prova mais sofisticada.
- `X_k` e `W_3` continuam bloqueados.
