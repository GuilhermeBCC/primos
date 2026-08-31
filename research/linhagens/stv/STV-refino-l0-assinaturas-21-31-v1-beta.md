---
id: STV-refino-l0-assinaturas-21-31-v1-beta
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/refino_l0_assinaturas_21_31_v1_beta.md`
> - **digest da origem:** `9b3ee804b6d778e8…`
> - **o original declara:** *"Status: Diagnostico orbital R1. Nao e prova."* · *"Nivel de Rigor: R1."* · *"Status: `PASSOU`"*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `observacao`
> - **estado_epistemico:** `apoiado`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `argumento_teorico`
> - **verificação pendente:** corpo cita 7 artefatos distintos — provável documento de índice/agregação, não claim único; releitura por seção é necessária antes de classificar sub-afirmações

---
# Refino L0 das assinaturas (2,1) e (3,1)

## Autor

Guilherme Farias Lima

## Status

Diagnostico orbital R1. Nao e prova.

## Nivel de Rigor

R1.

## Resumo

Esta nota refina o bloco pendente `L0_soma_quadratica_em_uma_variavel` nas
assinaturas de maior massa do saldo do mapa v2:

```txt
(2,1): 45 masks
(3,1): 60 masks
```

O objetivo e agrupar os 105 masks por orbitas `S_3`, ajustar cada orbita na base

```txt
[p^3, p^2, p, 1, u*p, u, T5],
```

e verificar se algum coeficiente `T5` aparece.

## Hipotese

Se o rotulo `L0_soma_quadratica_em_uma_variavel` esta correto, entao as orbitas
das assinaturas `(2,1)` e `(3,1)` devem ter formulas sem `T5`, explicaveis por
somas quadraticas completas com remocao de bordas.

## Predicao

O refino deve cobrir exatamente 105 masks, sem ajuste falho e sem orbita com
coeficiente `T5`.

## Validacao Computacional

- Arquivo: `validacoes/refino_l0_assinaturas_21_31.py`
- Resultado: `resultados/refino_l0_assinaturas_21_31.txt`
- Status: `PASSOU`

Controles:

```txt
masks_total=105
masks_cobertos_por_orbitas=105
orbitas=21
ajustes_falhos=[]
orbitas_com_T5=[]
```

## Resultado Orbital

```txt
O01  (2,1) size 6 rep  67: 12p-48
O02  (2,1) size 3 rep  69: 6p-24
O03  (2,1) size 6 rep  70: -6p^2+42p-72
O04  (3,1) size 6 rep  71: 12p-48
O05  (2,1) size 3 rep  74: 6p-24
O06  (3,1) size 6 rep  75: 12p-48
O07  (2,1) size 6 rep  81: 6p-42
O08  (2,1) size 6 rep  82: 12p-48
O09  (3,1) size 6 rep  83: 6p-42
O10  (3,1) size 3 rep  85: 6p-24
O11  (3,1) size 6 rep  86: 12p-48
O12  (3,1) size 3 rep  90: -18
O13  (2,1) size 6 rep  97: 12p-48
O14  (2,1) size 6 rep  98: 6p-42
O15  (3,1) size 6 rep  99: 6p-42
O16  (3,1) size 3 rep 101: -18
O17  (3,1) size 6 rep 102: 12p-48
O18  (3,1) size 3 rep 106: 6p-24
O19  (2,1) size 3 rep 112: -18
O20  (3,1) size 6 rep 113: 12p-48
O21  (3,1) size 6 rep 114: 12p-48
```

Agregados por assinatura:

```txt
(2,1): -6p^2 + 102p - 366
(3,1): 96p - 456
```

## Interpretacao

O refino separa duas familias:

- orbitas lineares em `p`: `12p-48`, `6p-24`, `6p-42`;
- orbitas constantes: `-18`;
- uma unica orbita quadratica: O03, formula `-6p^2+42p-72`.

A orbita O03 e a anomalia estrutural do bloco: apesar de estar em `L0`, ela
carrega termo `p^2`. Isso nao contradiz o mapa por assinatura, mas recomenda
prova separada antes de tentar uma formula universal para todo `L0`.

## Criterio de Sucesso

- `masks_total=105`
- `masks_cobertos_por_orbitas=105`
- `ajustes_falhos=[]`
- `orbitas_com_T5=[]`

## Criterio de Fracasso

Rebaixar o roteamento `L0` se aparecer ajuste falho ou coeficiente `T5` em
alguma orbita.

## Red Team

**Risco de ajuste finito:** mesmo se todos os ajustes passarem, isso nao prova
as formulas.

**Risco de simetria mal codificada:** a acao `S_3` precisa preservar as
assinaturas e tratar `x-y`, `x-z`, `y-z` modulo sinal; como `p == 1 mod 4`,
`chi(-1)=1`, entao o sinal nao altera os valores.

**Risco de promocao indevida:** esta nota deve apenas definir alvos formais para
provas locais futuras.

## Proximo Passo

Escolher as orbitas com formulas mais simples e tentar provar primeiro aquelas
reduziveis diretamente ao Lema 0:

```txt
sum_z chi((z-a)(z-b)) = -1, a != b.
```

Prioridade recomendada:

1. Provar as tres orbitas constantes `-18`: O12, O16 e O19.
2. Provar as orbitas `6p-42`, que devem ser análogas aos blocos `p-7`.
3. Tratar O03 separadamente por causa do termo `-6p^2`.

Atualizacao 2026-07-21: as orbitas constantes O12/O16/O19 foram promovidas a
R3 em `teorias/prova_orbitas_constantes_l0_v1.md`, com auditoria em
`validacoes/auditoria_orbitas_constantes_l0.py` e resultado
`resultados/auditoria_orbitas_constantes_l0.txt`. Cada representante vale `-6`
por componentes `[-2,-2,-2]`, e cada orbita vale `-18`.

Atualizacao 2026-07-21: as orbitas `6p-42` O07/O09/O14/O15 foram promovidas a
R3 em `teorias/prova_orbitas_6p42_l0_v1.md`, com auditoria em
`validacoes/auditoria_orbitas_6p42_l0.py` e resultado
`resultados/auditoria_orbitas_6p42_l0.txt`. Cada representante vale `p-7`, e
cada orbita de tamanho 6 vale `6p-42`.

Atualizacao 2026-07-21: as orbitas `6p-24` O02/O05/O10/O18 foram promovidas a
R3 em `teorias/prova_orbitas_6p24_l0_v1.md`, com auditoria em
`validacoes/auditoria_orbitas_6p24_l0.py` e resultado
`resultados/auditoria_orbitas_6p24_l0.txt`. Cada representante vale `2p-8`, e
cada orbita de tamanho 3 vale `6p-24`.

Atualizacao 2026-07-21: as orbitas `12p-48`
O01/O04/O06/O08/O11/O13/O17/O20/O21 foram promovidas a R3 em
`teorias/prova_orbitas_12p48_l0_v1.md`, com auditoria em
`validacoes/auditoria_orbitas_12p48_l0.py` e resultado
`resultados/auditoria_orbitas_12p48_l0.txt`. Cada representante vale `2p-8`, e
cada orbita de tamanho 6 vale `12p-48`.

Com isso, 20 das 21 orbitas do refino L0 `(2,1)/(3,1)` estao provadas em R3.
Resta apenas a orbita quadratica O03, rep `70`, com formula
`-6p^2+42p-72`.

Atualizacao 2026-07-21: a orbita quadratica O03 foi promovida a R3 em
`teorias/prova_orbita_quadratica_l0_o03_v1.md`, com auditoria em
`validacoes/auditoria_orbita_quadratica_l0_o03.py` e resultado
`resultados/auditoria_orbita_quadratica_l0_o03.txt`. O representante `70` vale
`-(p-3)(p-4)` e a orbita vale `-6p^2+42p-72`.

Com isso, as 21 orbitas do refino L0 `(2,1)/(3,1)` estao cobertas por provas
R3 locais.

Atualizacao 2026-07-21: as 21 orbitas foram consolidadas em R3 em
`teorias/prova_agregada_l0_21_31_v1.md`, com auditoria em
`validacoes/auditoria_agregada_l0_21_31.py` e resultado
`resultados/auditoria_agregada_l0_21_31.txt`. A formula agregada e:

```txt
S_L0(2,1)/(3,1) = -6p^2 + 198p - 822.
```
