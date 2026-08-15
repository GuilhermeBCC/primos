---
id: STV-contra-auditoria-p61-e7-e8-v1
tipo_documento: avaliacao.veredito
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/contra_auditoria_p61_e7_e8_v1.md`
> - **digest da origem:** `abe70bc17a042168…`
> - **o original declara:** *"Status: Resultado experimental local."* · *"Nivel de Rigor: R2 computacional local."*

---
# Contra-Auditoria de `p=61` para `e7+e8`

## Autor

Guilherme Farias Lima

## Status

Resultado experimental local.

## Nivel de Rigor

R2 computacional local.

## Hipotese

Se o contraexemplo `p=61` observado em S1-302 e real, entao uma recomputacao direta dos coeficientes elementares dos 14 sinais deve confirmar `e7+e8_res=40 mod 56`, independentemente da agregacao por padroes.

## Predicao

Ao enumerar diretamente `D4` para `p=61` e acumular os coeficientes do polinomio

```txt
prod_i (1 + s_i t)
```

devemos obter:

```txt
grau7_res + grau8_res = 40 mod 56.
```

## Criterio de Sucesso

A contra-auditoria passa se:

- `|D4|=(p-2)(p-3)(p-4)(p-5)`;
- a soma direta por coeficientes coincide com a soma reconstruida por padroes;
- o resultado anterior `e7+e8_res=40 mod 56` e reproduzido.

## Criterio de Fracasso

A anomalia deve ser tratada como artefato se a soma direta divergir da soma por padroes, se `D4` falhar, ou se `e7+e8_res` nao for `40 mod 56`.

## Validacao Computacional

- Arquivo: `validacoes/contra_auditoria_p61_e7_e8.py`
- Saida: `resultados/contra_auditoria_p61_e7_e8.txt`
- CSV auxiliar: `resultados/contra_auditoria_p61_e7_e8_padroes.csv`

## Resultado

```txt
p=61
mod=56
d4_count=10923024
expected_d4=10923024
d4_ok=True
direct_pattern_match=True
previous_csv_mismatches=[]
grau7_res=40
grau8_res=0
grau7_plus_8_res=40
cauda8_14_res=40
grau7_plus_cauda8_14_res=24
todos_graus_positivos_res=0
resultado_obtido=contraexemplo_confirmado
```

Conclusao: o contraexemplo `p=61` foi confirmado por soma direta dos coeficientes elementares. A falha nao vem da agregacao por padroes nem de erro de cardinalidade do dominio `D4`.

Anomalia adicional: a soma de todos os graus positivos fecha modulo `p-5`, mas os recortes `e7+e8` e `e7+cauda8_14` nao fecham. Logo a quantidade correta, se existir, nao e simplesmente o pareamento `7+8`.

## Red Team

**Risco de artefato:** a auditoria ainda usa os mesmos 14 fatores estruturais de `c4(Gamma_e)`, mas nao usa o CSV anterior como fonte de verdade.

**Risco semantico:** mesmo confirmada, a falha pode significar apenas que o recorte `e7+e8` era artificial; nao implica objeto modular novo.

**Conclusao permitida:** confirmar ou refutar o contraexemplo `p=61`.

**Conclusao proibida:** promover formula geral, `X_k`, `W_3` ou originalidade.

## Proximo Passo

Pivotar de prova de fechamento uniforme para classificacao de excecoes e testar quais agregados ainda fecham em primos maiores: `e7+e8`, `e7+cauda8_14`, caudas alternativas e soma positiva total.
