---
id: CCL-q2310-primos-squarefree-v1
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
> - **origem legada:** `obsidian/brain/concluidas/relacao_quadrado_primo/q2310_primos_squarefree_v1.md`
> - **digest da origem:** `0f06526a371e9869…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `veredito`
> - **estado_epistemico:** `nao_testado`
> - **rigor:** `R0`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: testar_q2310_primos_squarefree.py

---
# Q2310 Separando Primos, Squarefree Compostos e Nao-Squarefree

> Autoria da pesquisa: Guilherme Farias Lima, cientista da computacao formado pela Universidade Federal do Para.  
> Contribuicao tecnica do assistente Codex: formulacao do teste, validacao computacional e sintese dos resultados.  
> Versao: `v1`  
> Data: `2026-05-09`

---

## Validacao computacional

Arquivo de validacao:

```text
codigos/testar_q2310_primos_squarefree.py
```

Relatorio gerado:

```text
resultados/q2310_primos_squarefree_2026-05-09.md
```

Comando:

```bash
python3 obsidian/brain/pesquisas/relacao_quadrado_primo/codigos/testar_q2310_primos_squarefree.py
```

---

## Pergunta

A frente anterior mostrou que `Q2310` e o dominio intrinseco mais equilibrado para observar primos apos `24000`.

Agora a pergunta e:

```text
O que em Q2310 vem do fundo 6/pi^2,
e o que sobra como assinatura exclusiva dos primos?
```

Para separar isso, a validacao compara tres camadas dentro de `U2310`:

```text
primos
squarefree compostos
nao-squarefree
```

Todas sao projetadas para:

```text
Q2310 = r^2 mod 2310
```

---

## Protocolo

```text
limite = 10.000.000
corte de estabilidade = 24.000
janela pos-corte = 500.000
modulo = 2310
dominio = Q2310
```

Restricao:

```text
gcd(n, 2310) = 1
```

Isto garante que todas as camadas sejam comparadas dentro da mesma roda primorial.

---

## Resultado principal

Comparacao media pos-`24000`:

| comparacao | TV media | TV max | leitura |
|---|---:|---:|---|
| primos vs squarefree total | 0.006768 | 0.009363 | quanto os primos se afastam do fundo squarefree completo |
| primos vs squarefree compostos | 0.010021 | 0.013688 | assinatura prima apos remover nao-squarefree |
| primos vs nao-squarefree | 0.024334 | 0.030508 | separacao entre camada prima e contaminada por quadrados |
| squarefree compostos vs nao-squarefree | 0.024487 | 0.031484 | separacao entre fundo squarefree e contaminacao quadratica |
| primos vs esperado Q2310 | 0.006723 | 0.009285 | distancia dos primos ao pushforward quadratico ideal |
| squarefree compostos vs esperado Q2310 | 0.003366 | 0.004473 | distancia dos squarefree compostos ao pushforward ideal |
| nao-squarefree vs esperado Q2310 | 0.023405 | 0.029230 | distancia dos contaminados ao pushforward ideal |

Leitura:

- `squarefree compostos` ficam muito perto do esperado de `Q2310`.
- `primos` ficam perto do fundo squarefree, mas um pouco mais afastados que os squarefree compostos.
- `nao-squarefree` e a camada que mais se afasta.
- A separacao forte nao e `primos` contra `squarefree compostos`; a separacao forte e `squarefree` contra `nao-squarefree`.

---

## Fundo `6/pi^2` dentro de `U2310`

| medida pos-24000 | esperado condicionado | erro abs |
|---:|---:|---:|
| 0.977762788 | 0.977756019 | 0.000006770 |

Este resultado mostra que, depois de remover os fatores da base `2*3*5*7*11`, o fundo squarefree restante continua obedecendo ao produto quadratico esperado.

Em termos operacionais:

```text
6/pi^2 define o fundo global.
U2310 remove quadrados dos primos pequenos.
Q2310 mede a distribuicao quadratica dentro do fundo restante.
```

---

## Instabilidade inicial

| janela | primos | squarefree compostos | nao-squarefree | TV primo vs sq comp | TV primo vs nao-sq |
|---|---:|---:|---:|---:|---:|
| pre_24000 | 2663 | 2212 | 111 | 0.026117 | 0.147297 |
| 24000_524000 | 40697 | 60888 | 2312 | 0.006752 | 0.018788 |
| 524000_1024000 | 36900 | 64688 | 2307 | 0.009684 | 0.026321 |
| 1024000_1524000 | 35595 | 65988 | 2314 | 0.006575 | 0.024818 |
| 1524000_2024000 | 34750 | 66842 | 2304 | 0.009659 | 0.022520 |

Leitura:

- Antes de `24000`, `nao-squarefree` tem suporte muito baixo e comportamento mais instavel.
- A partir de `24000`, a comparacao entre primos e squarefree compostos estabiliza em torno de `0.006` a `0.010` nas primeiras janelas.
- A distancia entre primos e nao-squarefree continua maior.

---

## Residuo primo em Q2310

O residuo exclusivo dos primos foi medido como:

```text
distribuicao(primos) - distribuicao(squarefree compostos)
```

Classes com maior residuo primo:

| classe Q2310 | share primos | share sq compostos | diferenca |
|---:|---:|---:|---:|
| 2011 | 0.033476 | 0.033265 | 0.000210 |
| 1171 | 0.033420 | 0.033287 | 0.000133 |
| 1849 | 0.033417 | 0.033288 | 0.000129 |
| 2209 | 0.033418 | 0.033293 | 0.000125 |
| 1369 | 0.033411 | 0.033294 | 0.000117 |
| 961 | 0.033373 | 0.033308 | 0.000065 |
| 169 | 0.033369 | 0.033311 | 0.000058 |
| 289 | 0.033370 | 0.033317 | 0.000053 |

Classes com menor residuo primo:

| classe Q2310 | share primos | share sq compostos | diferenca |
|---:|---:|---:|---:|
| 331 | 0.033184 | 0.033400 | -0.000216 |
| 841 | 0.033244 | 0.033376 | -0.000132 |
| 751 | 0.033251 | 0.033378 | -0.000126 |
| 379 | 0.033257 | 0.033370 | -0.000113 |
| 2269 | 0.033268 | 0.033376 | -0.000108 |
| 361 | 0.033275 | 0.033363 | -0.000088 |
| 991 | 0.033287 | 0.033354 | -0.000066 |
| 1411 | 0.033292 | 0.033351 | -0.000059 |

Leitura:

- A classe `331` tem o maior deficit para primos em relacao aos squarefree compostos nesta escala.
- As classes `2011`, `1171`, `1849` e `2209` concentram o maior excedente relativo de primos nesta escala.
- O residuo existe, mas e pequeno comparado a separacao entre squarefree e nao-squarefree.

---

## Conclusao

A decomposicao mostra:

```text
Q2310 captura principalmente o fundo squarefree.
```

O que vem de `6/pi^2`:

- a densidade global e condicionada dos squarefree;
- a proximidade entre primos e squarefree compostos;
- a estabilidade pos-`24000`;
- a separacao forte entre squarefree e nao-squarefree.

O que parece mais exclusivo dos primos:

- o vetor residual `primos - squarefree compostos`;
- deficit da classe `331`;
- excedente nas classes `2011`, `1171`, `1849`, `2209`;
- pequenas assimetrias persistentes dentro de `Q2310`.

Portanto:

> `Q2310` nao separa primos de squarefree compostos de forma forte; ele revela o fundo quadratico comum. A assinatura propria dos primos esta no residuo pequeno, mas estruturado, sobre esse fundo.

---

## Proxima frente

Medir se o vetor residual:

```text
primos - squarefree compostos
```

permanece estavel em escalas maiores e se projeta de modo coerente:

```text
Q30 <- Q210 <- Q2310 <- Q30030
```

Se o residuo persistir, ele pode ser tratado como uma assinatura intrinseca fraca dos primos dentro do fundo `6/pi^2`.
