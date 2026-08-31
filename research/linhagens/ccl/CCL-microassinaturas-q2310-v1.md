---
id: CCL-microassinaturas-q2310-v1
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
> - **origem legada:** `obsidian/brain/concluidas/dominios_primoriais_amplos/documentos/40_estrutura_natural/microassinaturas_q2310_v1.md`
> - **digest da origem:** `316e6578ee98a4c4…`
> - **o original declara:** *"Status:"*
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
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: testar_microassinaturas_q2310.py

---
# Micro-assinaturas em Q2310 apos Fundo Squarefree

> Autoria da pesquisa: Guilherme Farias Lima, cientista da computacao formado pela Universidade Federal do Para.  
> Assistencia tecnica: Codex, apenas organizando, validando e documentando a decisao.  
> Versao: `v1`  
> Data: `2026-05-10`

---

## Validacao computacional

Arquivo de validacao:

```text
../../codigos/testar_microassinaturas_q2310.py
```

Relatorio gerado:

```text
../../resultados/microassinaturas_q2310_2026-05-10.md
```

Comando:

```bash
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/testar_microassinaturas_q2310.py
```

Status:

```text
Passou e gerou relatorio.
```

---

## Pergunta

Depois da prioridade v2, o proximo passo natural foi testar:

```text
Existe uma micro-assinatura estavel dos primos dentro de Q2310
depois de remover o fundo squarefree?
```

O residual medido foi:

```text
R = distribuicao_Q2310(primos) - distribuicao_Q2310(squarefree compostos)
```

O objetivo era verificar se esse vetor residual fica alinhado entre blocos maiores.

---

## Protocolo

```text
limite = 30.000.000
corte = 24.000
bloco = 3.000.000
dominio = Q2310
classes = 30
```

Camadas:

```text
primos;
squarefree compostos;
nao-squarefree.
```

---

## Resultado acumulado

| classes | primos | squarefree compostos | nao-squarefree | TV residual |
|---:|---:|---:|---:|---:|
| 30 | 1855191 | 4235043 | 138545 | 0.000641 |

Leitura:

- o residual acumulado existe;
- sua amplitude e menor que a observada em janelas individuais;
- isso ja sugere cancelamento entre blocos.

---

## Estabilidade por bloco

Resumo dos blocos de `3.000.000`:

| metrica | valor |
|---|---:|
| distancia media ao total | 0.003592 |
| distancia maxima ao total | 0.004756 |
| cosseno medio com total | 0.175362 |
| cosseno minimo com total | -0.125139 |

Leitura:

- a distancia media dos blocos ao vetor acumulado e maior que a propria TV acumulada `0.000641`;
- o cosseno medio `0.175362` indica alinhamento fraco;
- o cosseno minimo negativo mostra que alguns blocos apontam parcialmente contra o vetor acumulado;
- portanto, o residual ainda nao deve ser promovido a assinatura estavel dos primos.

---

## Classes candidatas

Maiores residuos acumulados:

| classe Q2310 | residual total | sinais iguais | primos | sq comps |
|---:|---:|---:|---:|---:|
| 2209 | 0.000153060 | 7/10 | 62036 | 140968 |
| 841 | -0.000106247 | 7/10 | 61703 | 141306 |
| 1549 | -0.000101124 | 7/10 | 61709 | 141298 |
| 2179 | 0.000085047 | 5/10 | 61951 | 141062 |
| 379 | 0.000064420 | 7/10 | 61925 | 141090 |

Classes mais consistentes por sinal:

| classe Q2310 | residual total | razao estabilidade | sinais iguais |
|---:|---:|---:|---:|
| 2209 | 0.000153060 | 0.749390 | 7/10 |
| 841 | -0.000106247 | 0.435948 | 7/10 |
| 1549 | -0.000101124 | 0.432936 | 7/10 |
| 379 | 0.000064420 | 0.194591 | 7/10 |

Leitura:

- `2209`, `841`, `1549` e `379` sao candidatas para lupa local;
- nenhuma delas teve estabilidade suficiente para virar regra;
- o suporte e bom, mas o sinal e pequeno em relacao a variacao entre blocos.

---

## Decisao

O resultado reforca a prioridade v2:

```text
Q2310:
  dominio-base natural para medir fundo.

residual primos - squarefree compostos:
  camada secundaria.

Q30030:
  lupa local para classes candidatas, nao base principal.
```

O teste nao derruba `Q2310`; ele esclarece o papel dele.

```text
Q2310 revela bem o fundo squarefree.
Q2310 ainda nao fornece uma assinatura prima estavel por residual puro.
```

---

## Proxima frente

O proximo teste deve usar `Q30030` apenas sobre as classes candidatas de `Q2310`:

```text
2209;
841;
1549;
379.
```

Pergunta:

```text
Ao abrir essas classes em Q30030, alguma micro-assinatura ganha estabilidade
ou o sinal continua cancelando entre blocos?
```

