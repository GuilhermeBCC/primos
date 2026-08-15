---
id: STV-estrutura-par-residual-grande-wedges-arvores-v1-be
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/estrutura_par_residual_grande_wedges_arvores_v1_beta.md`
> - **digest da origem:** `7b5a2412113f11d6…`
> - **o original declara:** *"Status: Resultado experimental promissor."* · *"Nivel de Rigor: R1."* · *"Status: `PASSOU_COMO_COMPRESSAO`"*

---
# Estrutura Compacta do Par Residual Grande `00bb+00ff`

## Autor

Guilherme Farias Lima

## Status

Resultado experimental promissor.

## Nivel de Rigor

R1.

## Resumo

O par residual grande:

```txt
00bb + 00ff
```

que antes aparecia como 90 monomios, foi comprimido para uma forma simetrica
em 5 vertices:

```txt
K5 * (soma_brooms - 2*soma_wedges).
```

Aqui `K5` e o produto dos 10 fatores de diferencas do 5-conjunto.

## Definicoes

Em `K_5` rotulado com 5 vertices:

- `wedge`: subgrafo de 2 arestas adjacentes, grau `(0,0,1,1,2)`;
- `broom`: arvore de 4 arestas com grau `(1,1,1,2,3)`.

Existem:

```txt
30 wedges
60 brooms
```

O par residual grande, escalado por `256`, fica:

```txt
F(B)
=
K5(B)
*
(
  sum_{T broom} chi(T)
  - 2 sum_{W wedge} chi(W)
).
```

Equivalentemente:

- os 60 termos de grau 6 sao complementos dos `brooms`;
- os 30 termos de grau 8 sao complementos dos `wedges`, com coeficiente `-2`
  na escala comum de denominador `256`.

## Validacao Computacional

- Arquivo: `validacoes/estrutura_par_residual_grande_wedges_arvores.py`
- Resultado: `resultados/estrutura_par_residual_grande_wedges_arvores.txt`
- Status: `PASSOU_COMO_COMPRESSAO`
- Escala direta: `p=13,17,29,37`

Resultado:

```txt
brooms=60
wedges=30
compact_sum=0
```

para todos os primos testados.

## Red Team

- Esta nota nao prova o cancelamento.
- A escala direta foi limitada por custo, pois a soma ainda percorre
  5-conjuntos e 90 subestruturas por conjunto.
- A validacao anterior `analise_monomios_pares_residuais.py` ja conferia a
  combinacao agregada ate `p=53`; esta nota acrescenta interpretacao compacta.

## Proximo Passo

Normalizar por uma coordenada projetiva, como na prova do par pequeno. O teste
minimo e fixar dois vertices em `0,1`, parametrizar os tres restantes por
invariantes de razao cruzada e verificar se a combinacao compacta separa em
orbitas Legendre ou em uma soma degenerada simples.

