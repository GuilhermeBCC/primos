---
id: STV-classificacao-cubica-c4-gamma-v1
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/classificacao_cubica_c4_gamma_v1.md`
> - **digest da origem:** `bc53914597575cd6…`
> - **o original declara:** *"Status: Classificacao combinatoria local."* · *"Nivel de Rigor: R1/R2 computacional."*

---
# Classificacao Cubica de `c_4(Gamma_e)`

## Autor

Guilherme Farias Lima

## Status

Classificacao combinatoria local.

## Nivel de Rigor

R1/R2 computacional.

## Objetivo

Classificar os `binom(14,3)=364` termos cubicos da expansao:

```txt
M4(p)=24*2^14*c_4(Gamma_e)
     = sum_{D4} prod_f (1+chi(f)).
```

A classificacao usa a acao de:

1. permutacoes dos quatro vertices `S4`;
2. troca global dos pontos ancorados `0 <-> 1`.

Nao usa `W_3`, `3F2`, newforms, regressao, LLL ou orbitas `X_k`.

## Fatores

No dominio ordenado:

```txt
D4 = {(x1,x2,x3,x4) : xi notin {0,1}, xi != xj}.
```

ha 14 fatores:

```txt
A_i^0 = x_i,
A_i^1 = x_i - 1,
E_ij  = x_i - x_j, 1 <= i < j <= 4.
```

## Hipotese

Se a classificacao cubica por simetria esta correta, entao os 364 triplos de
fatores se particionam em orbitas sob `S4 x C2`, e os valores por orbita devem
ser constantes em primos pequenos `p == 1 mod 4`.

## Predicao

A auditoria deve:

1. gerar todos os 364 triplos;
2. calcular o representante canonico de cada orbita;
3. reportar multiplicidades;
4. confirmar que cada orbita tem valor constante em primos pequenos.

## Validacao Computacional

- Arquivo: `validacoes/auditoria_classificacao_cubica_c4_gamma.py`
- Resultado: `resultados/auditoria_classificacao_cubica_c4_gamma.txt`
- CSV: `resultados/classificacao_cubica_c4_gamma.csv`
- Status esperado: `PASSOU`

## Red Team

**Possivel contraexemplo:** duas classes com mesma descricao verbal podem ser
orbitas distintas; por isso a classificacao usa representante canonico, nao
rotulo manual.

**Risco de artefato:** medio se a constancia por orbita for confundida com
formula fechada. Esta etapa nao deriva formulas.

**Metrica mede o avanco real?** Sim para reduzir os 364 termos a classes
auditaveis; nao para `W_3`.

**Explicacao alternativa:** orbitas diferentes podem ter os mesmos valores em
primos pequenos. Isso nao autoriza fusao sem prova adicional.

**Conclusao:** usar a tabela de orbitas cubicas como roteiro para escolher as
primeiras formulas cubicas a derivar.

## Limitacoes

1. Nao deriva formulas fechadas para classes cubicas.
2. Nao consolida o bloco cubico total.
3. Nao valida `W_3`.
4. Nao mapeia para `X_k`.

## Proximo Passo

Escolher as maiores orbitas cubicas com valores polinomiais aparentes e tentar
derivar as primeiras formulas por fibra.
