---
id: CCL-porque-quadratico-m2310-zeta3-v1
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
> - **origem legada:** `obsidian/brain/concluidas/dominios_primoriais_amplos/documentos/30_fronteira_cofactor/porque_quadratico_m2310_zeta3_v1.md`
> - **digest da origem:** `1905abb97b7105cf…`
> - **o original declara:** *"Status:"*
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
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: investigar_quadratico_m2310_zeta3.py

---
# Por Que o Controle Otimo de zeta(3) e Quadratico em M2310

> Autoria da pesquisa: Guilherme Farias Lima.  
> Assistencia tecnica: Codex, apenas organizando, testando e documentando a hipotese.  
> Versao: `v1`  
> Data: `2026-05-09`

---

## Validacao computacional

Arquivo de validacao:

```text
codigos/investigar_quadratico_m2310_zeta3.py
```

Relatorio gerado:

```text
resultados/investigacao_quadratico_m2310_zeta3_2026-05-09.md
```

Comando:

```bash
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/investigar_quadratico_m2310_zeta3.py
```

Status:

```text
Passou e gerou relatorio.
```

---

## Pergunta investigada

A camada propria de `zeta(3)` e cubica porque o topo natural da bolha e:

```text
X^3
```

e, dentro da filtragem usada nesta pesquisa, a camada propria observada e:

```text
Omega(n) = 2
```

Ou seja, os objetos proprios da camada sao semiprimos `n=p*q`, enquanto os primos aparecem como camada herdada `Omega(n)=1`.

A pergunta desta versao e:

> Por que o controle que melhor extrapola para `zeta(3)` aparece como `M2310 quadratico_spf`, mesmo a camada propria sendo cubica?

---

## Hipotese validada

O controle `quadratico_spf` nao mede apenas `n^2 mod M`. Ele mede `n^2 mod M` junto com `SPF(n) mod M`.

Para um semiprimo proprio:

```text
n = p*q
SPF(n) = p
```

Como a bolha testada usa `X=200` e `M=2310=2*3*5*7*11`, todo `p > X` e coprimo a `M`. Portanto existe inverso modular de `p` em `M`.

Para qualquer expoente `e`:

```text
n^e = (p*q)^e = p^e*q^e          (mod M)
n^e * p^(-e) = q^e              (mod M)
```

Assim, conhecer o par:

```text
(n^e mod M, SPF(n) mod M)
```

permite recuperar a classe:

```text
q^e mod M
```

Para um primo herdado `n=p`, o cofactor apos remover `SPF(n)` e `1`, logo:

```text
n^e * SPF(n)^(-e) = 1            (mod M)
```

Portanto, `quadratico_spf` separa a camada herdada e a camada propria por uma geometria do cofactor:

```text
primo herdado:   cofactor = 1
semiprimo:       cofactor = q
controle e=2:    q^2 mod M
controle e=3:    q^3 mod M
```

---

## Resultado numerico

No treino `X=200`, o dominio `M2310` produz a seguinte estrutura:

| expoente | classes potencia | classes cofactor atingidas | celulas | media/celula | mediana | cobertura sup>=3 | cobertura sup>=20 |
|---:|---:|---:|---:|---:|---:|---:|---:|
| 2 | 30 | 30 | 10009 | 83.47 | 21 | 0.999446 | 0.945554 |
| 3 | 160 | 160 | 48638 | 17.18 | 4 | 0.972879 | 0.702800 |

Leitura:

- A classe quadratica em `M2310` divide os cofatores em `30` classes.
- A classe cubica em `M2310` divide os cofatores em `160` classes.
- A Cubica fragmenta quase `4.86x` mais celulas que a Quadratica.
- A mediana de suporte cai de `21` para `4`.
- Com suporte minimo `20`, a cobertura cai de `0.945554` para `0.702800`.

---

## Extrapolacao externa

Treino:

```text
X=200, topo 200^3 = 8.000.000
```

Teste externo:

```text
(200^3, 220^3]
(220^3, 240^3]
(240^3, 250^3]
```

Melhor score por expoente na varredura desta validacao:

| expoente | suporte | celulas | media spread | min spread | cobertura media | score |
|---:|---:|---:|---:|---:|---:|---:|
| 2 | 1 | 10009 | 0.997802 | 0.997117 | 0.990664 | 0.985637 |
| 3 | 1 | 48638 | 0.999415 | 0.999362 | 0.976447 | 0.975253 |

Com suporte minimo baixo, a Cubica tem spread ligeiramente maior, mas perde cobertura e exige muito mais celulas.

Quando o suporte minimo cresce, a diferenca aparece com mais forca:

| expoente | suporte | celulas | media spread | min spread | cobertura media | score |
|---:|---:|---:|---:|---:|---:|---:|
| 2 | 20 | 5276 | 0.997802 | 0.997117 | 0.893798 | 0.889262 |
| 3 | 20 | 2505 | 0.508188 | 0.395784 | 0.634054 | 0.127529 |

Isso mostra que a Cubica em `M2310` nao falha por falta de separacao local. Ela falha como controle otimo porque sua granulacao e fina demais para manter suporte estavel nas janelas externas.

---

## Conclusao

O resultado nao contradiz a natureza cubica de `zeta(3)`.

A separacao conceitual fica:

```text
zeta(3) / Cubica:
  define o topo X^3 e a camada propria Omega=2.

M2310 quadratico_spf:
  fornece a melhor projecao estavel do cofactor minimo q,
  usando a classe q^2 mod 2310.
```

Em termos curtos:

> A Cubica define a camada; a Quadratica em `M2310 quadratico_spf` organiza melhor a fronteira estavel do cofactor.

O motivo numerico e que, em `M2310`, a Cubica gera `160` classes de cofactor, enquanto a Quadratica gera `30`. As `30` classes quadraticas preservam quase toda a separacao entre herdados e proprios, mas mantem suporte por celula muito maior. A Cubica revela uma geometria mais fina, porem fragmenta demais a amostra quando usada como controle estatistico.

---

## Proxima frente

Mapear internamente as `30` classes quadraticas de cofactor em `M2310`:

- identificar quais classes concentram maior proporcao de `Omega=2`;
- medir estabilidade por cascas `X -> X+h`;
- comparar a mesma projecao `q^2 mod M` em `M30`, `M210`, `M2310` e `M30030`;
- verificar se as classes quadraticas funcionam como fronteira entre camada herdada e camada propria tambem em outros dominios bloqueados.
