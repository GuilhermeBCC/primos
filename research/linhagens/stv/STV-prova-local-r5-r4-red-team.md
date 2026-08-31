---
id: STV-prova-local-r5-r4-red-team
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/red_team/prova_local_r5_r4_red_team.md`
> - **digest da origem:** `320aabb8bf634c15…`
> - **o original declara:** *"Status: Resultado negativo exploratorio."* · *"Nivel de Rigor: R1."*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `veredito`
> - **estado_epistemico:** `inconclusivo`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: red_team_prova_local_r5_r4.py

---
# Red Team: prova local simples de `R5=(p-4)R4`

## Autor

Guilherme Farias Lima

## Status

Resultado negativo exploratorio.

## Nivel de Rigor

R1.

## Hipotese Avaliada

A identidade afim

```txt
R5=(p-4)R4
```

poderia seguir de um cancelamento local simples na soma interna

```txt
Q(u,v)=sum_w chi(w(w-1)(w-u)(w-v)),
```

por exemplo:

1. `Q(u,v)` ser constante igual a `p-4`;
2. haver cancelamento por orbitas anharmonicas de `(u,v)`;
3. haver uma involucao racional simples que preserva `Q(u,v)` e troca o sinal
   do peso

```txt
K4(u,v)=chi(u*v*(u-1)*(v-1)*(u-v)).
```

## Testes Executados

Validacao reproduzivel:

- `validacoes/red_team_prova_local_r5_r4.py`
- `resultados/red_team_prova_local_r5_r4.txt`

### 1. Constancia de `Q(u,v)`

Falhou. Para `p=13`, por exemplo:

```txt
Q(u,v) em {1, -3, 5, -7}
```

Logo `Q(u,v)` nao e constante.

### 2. Cancelamento por orbitas anharmonicas

Foram testadas orbitas geradas por transformacoes padrao:

```txt
x
1-x
1/x
1-1/x
1/(1-x)
x/(x-1)
```

com troca de `u,v`.

Falhou: as somas ponderadas por orbita nao zeram em geral.

### 3. Involucao racional simples

Foi feita busca exploratoria por transformacoes montadas de expressoes simples
em `u,v`, como:

```txt
u, v, 1-u, 1-v, 1/u, 1/v, u/v, v/u,
(1-u)/(1-v), u/(u-1), v/(v-1)
```

O teste procurou pares `(u',v')` com:

```txt
Q(u',v') = Q(u,v)
K4(u',v') = -K4(u,v).
```

Falhou para muitos pares em `p=13,17,29`.

## Conclusao

A prova de `R5=(p-4)R4` provavelmente nao e uma prova por cancelamento local
simples em `(u,v)`.

O caminho mais plausivel e tratar a identidade como uma soma global de
Vandermonde/Selberg finita ou como uma identidade de discriminantes de
polinomios split squarefree.

## Limitacao

Este red team refuta apenas tres mecanismos locais simples testados:
constancia de `Q`, cancelamento por orbitas anharmonicas padrao e busca
exploratoria por candidatos racionais elementares. Ele nao refuta uma
involucao racional mais sofisticada nem uma prova global.

## Proximo Passo

Buscar/provar uma identidade global do tipo:

```txt
sum_{u,v,w} chi(Delta(0,1,u,v,w))
= (p-4) sum_{u,v} chi(Delta(0,1,u,v)).
```

Rotas candidatas:

1. Selberg finita com todos os expoentes `1/2`;
2. relacao de discriminantes de polinomios split;
3. recorrencia de somas de Vandermonde quadraticas.
