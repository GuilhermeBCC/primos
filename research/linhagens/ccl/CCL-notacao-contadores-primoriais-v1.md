---
id: CCL-notacao-contadores-primoriais-v1
tipo_documento: formal.definicoes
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
> - **origem legada:** `obsidian/brain/concluidas/coordenadas_primoriais/resultados/notacao_contadores_primoriais_v1.md`
> - **digest da origem:** `865bcd0d332c19b2…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `definicao`
> - **estado_epistemico:** `nao_testado`
> - **rigor:** `R0`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `demonstracao_formal`
> - **verificação pendente:** nenhum artefato citado no corpo; releitura humana é necessária para nomear o que verificar

---
# Notacao dos Contadores Primoriais v1

> Pesquisa: Contadores Primoriais  
> Autoria da pesquisa: Guilherme Farias Lima  
> Data: 2026-05-10

---

## 1. Problema

Os documentos antigos da pesquisa usam a forma:

$$
N=s+c_1\cdot2+c_2\cdot6+c_3\cdot30+\cdots
$$

Os documentos formais mais recentes usam:

$$
N=\sum_{i=0}^{m}c_iP_i\#.
$$

As duas notacoes sao a mesma representacao. Este arquivo fixa a traducao para evitar ambiguidade.

---

## 2. Traducao

| Notacao historica | Notacao formal | Peso | Radix |
|---|---|---:|---:|
| `s` | `c_0` | `P_0# = 1` | 2 |
| `c_1` | `c_1` | `P_1# = 2` | 3 |
| `c_2` | `c_2` | `P_2# = 6` | 5 |
| `c_3` | `c_3` | `P_3# = 30` | 7 |
| `c_4` | `c_4` | `P_4# = 210` | 11 |
| `c_5` | `c_5` | `P_5# = 2310` | 13 |

Assim:

$$
s=c_0.
$$

O indice do coeficiente coincide nas duas notacoes a partir de `c_1`; a diferenca e apenas que a notacao formal chama a semente de `c_0`.

---

## 3. Regra Geral

Para todo `i>=0`:

$$
0\leq c_i<p_{i+1},
$$

e o peso de `c_i` e

$$
P_i\#.
$$

Portanto:

$$
N=c_0+c_1P_1\#+c_2P_2\#+\cdots+c_mP_m\#.
$$

---

## 4. Endereco e Odometro

Para a roda

$$
W=P_k\#,
$$

o endereco/spoke usa:

$$
c_0,c_1,\ldots,c_{k-1}.
$$

O odometro usa:

$$
c_k,c_{k+1},\ldots.
$$

Exemplo para roda 30:

$$
W=P_3\#=30.
$$

Endereco:

$$
r=c_0+2c_1+6c_2.
$$

Odometro:

$$
t=c_3+7c_4+77c_5+\cdots.
$$

---

## 5. Convencao para Novos Documentos

Usar a notacao formal em teoremas:

```text
c_0, c_1, ..., c_m
```

e citar explicitamente:

```text
c_0 e a semente s da notacao historica.
```

Usar `r` para spoke/endereco e `t` para odometro.
