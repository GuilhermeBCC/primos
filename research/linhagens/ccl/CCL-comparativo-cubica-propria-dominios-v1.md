---
id: CCL-comparativo-cubica-propria-dominios-v1
tipo_documento: avaliacao.relatorio_validacao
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
> - **origem legada:** `obsidian/brain/concluidas/dominios_primoriais_amplos/documentos/20_comparativos_validacoes/comparativo_cubica_propria_dominios_v1.md`
> - **digest da origem:** `ad8636c5f7b9eadd…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `veredito`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: comparar_cubica_propria_dominios.py

---
# Comparativo Cubica Propria por Dominios V1

> Autoria da pesquisa: Guilherme Farias Lima.
> Validacao computacional: `codigos/comparar_cubica_propria_dominios.py`
> Relatorio: `resultados/comparativo_cubica_propria_dominios_MAX10000000_2026-05-08.md`

---

## 1. Pergunta

Dentro da bolha cubica `X^3`, qual dominio separa melhor:

```text
camada herdada zeta(2): Omega=1
camada propria zeta(3): Omega=2
```

A camada propria de `zeta(3)` e:

```text
cubica_propria = sobreviventes da bolha X^3 com Omega=2
```

---

## 2. Dominios comparados

| Dominio | Chave | Tipo |
|---|---|---|
| `quadratico_classe` | `r^2 mod M` | geometrico puro |
| `cubico_classe` | `r^3 mod M` | geometrico puro |
| `quadratico_spf` | `(r^2 mod M, SPF mod M)` | misto/fatorado |
| `cubico_spf` | `(r^3 mod M, SPF mod M)` | misto/fatorado |
| `produto` | `(SPF mod M, cofactor mod M)` | diagnostico fatorado |

O dominio `produto` precisa ser lido com cuidado.
Para primos herdados, `cofactor=1`, então ele separa a camada herdada por informação de fatoração.
Ele e util como limite superior, mas nao deve ser confundido com geometria pura.

---

## 3. Resultado principal

Nos casos medidos, os domínios com `SPF` separaram muito mais a camada propria `Omega=2` do que as classes puras.

### X = 200

| M | melhor dominio sem `produto` | top 10% | bottom 10% | spread |
|---:|---|---:|---:|---:|
| 30 | `cubico_spf` | 1.000000 | 0.057858 | 0.942142 |
| 210 | `cubico_spf` | 1.000000 | 0.018551 | 0.981449 |
| 2310 | `quadratico_spf` | 1.000000 | 0.000000 | 1.000000 |

Classes puras em `X=200`:

| M | `quadratico_classe` spread | `cubico_classe` spread |
|---:|---:|---:|
| 30 | 0.000491 | 0.001200 |
| 210 | 0.000732 | 0.003280 |
| 2310 | 0.003083 | 0.012907 |

---

## 4. Interpretação

### 4.1. Classes puras

As classes puras (`r^2 mod M` e `r^3 mod M`) revelam a geometria da bolha, mas quase nao separam `Omega=2` de `Omega=1`.

Mesmo em `M2310`, onde a granularidade e maior, o spread da classe cubica pura em `X=200` foi `0.012907`.
Isso indica que a Cúbica pura organiza o espaço, mas nao e um seletor forte da camada propria.

### 4.2. Dominios com SPF

Quando `SPF mod M` entra, a separação cresce muito.
Isso acontece porque `SPF` distingue a camada herdada e a camada propria:

```text
primo herdado: SPF(n) = n
semiprimo proprio: SPF(n) = p, com n = p*q e p,q > X
```

Assim, `quadratico_spf` e `cubico_spf` nao medem apenas geometria; eles medem geometria condicionada pela primeira fatoração.

### 4.3. Papel de M2310

`M2310` mostra impacto alto porque tem granularidade maior:

```text
quadratico: 30 classes
cubico: 160 classes
```

Essa granularidade pode revelar estrutura, mas tambem pode saturar o teste quando as celulas ficam pequenas.
Por isso, `M2310 quadratico_spf` deve ser tratado como candidato forte, mas precisa de k-fold entre bolhas antes de virar controle definitivo.

---

## 5. Conclusão

A pergunta "em qual domínio a Elevação tem mais impacto?" agora se divide em duas:

| Pergunta | Resposta atual |
|---|---|
| Impacto geométrico puro | `M2310 cubico_classe` mostra maior impacto entre classes puras. |
| Separação prática da camada `Omega=2` | Domínios com `SPF`, especialmente `M210/M2310`, vencem por grande margem. |
| Domínio estável provável | `M210 cubico_spf` e `M210 quadratico_spf` ainda precisam ser comparados por k-fold de bolhas. |

Formulação atual:

> A Cúbica define a camada propria `Omega=2`; a classe cúbica pura revela pouca separação seletiva; a separação forte aparece quando a camada propria e cruzada com `SPF`.

---

## 6. Próxima validação

Rodar um k-fold por bolhas:

```text
treinar em X pequenos
testar em X maiores
comparar sem produto:
  quadratico_classe
  cubico_classe
  quadratico_spf
  cubico_spf
```

Objetivo:

> Verificar se `M210 cubico_spf`, `M210 quadratico_spf` ou `M2310 quadratico_spf` mantém separação fora da bolha onde foi medido.
